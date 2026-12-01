export const id = 145;
export const ids = [145];
export const modules = {
  7868: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => ix
    });
    var rx = Ox(1636),
      Kx = Ox(64),
      hx = Ox(107),
      cx = Ox(1857),
      Jx = Ox(1408),
      tx = Ox(390),
      Sx = Ox(769);
    const Dx = new URL(Jx.o[tx.b.PRODUCTION]).origin;
    var ox = Ox(1484);

    function ix() {
      const xx = (0, cx.C)();
      return (0, Kx.useEffect)((() => {
        const Hx = hx.currentUrl.getSearchParam("code");
        hx.currentUrl.removeSearchParam("code"), null === Hx && (console.error("No authorization code found in the URL"), window.close());
        const Ox = {
          type: `oauth_authentication_${xx.providerName}`,
          code: Hx
        };
        for (const xx of (Kx = window.location.origin) === Dx ? [Kx, `https://${Sx.c}`] : [Kx]) {
          var rx;
          null === (rx = window.opener) || void 0 === rx || rx.postMessage(Ox, xx)
        }
        var Kx;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, ox.jsx)("div", {
        className: "AuthCallback",
        children: (0, ox.jsx)(rx.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);