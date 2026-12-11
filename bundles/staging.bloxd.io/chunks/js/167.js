export const id = 167;
export const ids = [167];
export const modules = {
  8960: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => hx
    });
    var Kx = Hx(1781),
      rx = Hx(76),
      vx = Hx(127),
      Bx = Hx(1857),
      ox = Hx(450),
      fx = Hx(452),
      cx = Hx(2275);
    const Tx = new URL(ox.q[fx.c.PRODUCTION]).origin;
    var px = Hx(1482);

    function hx() {
      const xx = (0, Bx.w)();
      return (0, rx.useEffect)((() => {
        const Ex = vx.currentUrl.getSearchParam("code");
        vx.currentUrl.removeSearchParam("code"), null === Ex && (console.error("No authorization code found in the URL"), window.close());
        const Hx = {
          type: `oauth_authentication_${xx.providerName}`,
          code: Ex
        };
        for (const xx of (rx = window.location.origin) === Tx ? [rx, `https://${cx.e}`] : [rx]) {
          var Kx;
          null === (Kx = window.opener) || void 0 === Kx || Kx.postMessage(Hx, xx)
        }
        var rx;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, px.jsx)("div", {
        className: "AuthCallback",
        children: (0, px.jsx)(Kx.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);