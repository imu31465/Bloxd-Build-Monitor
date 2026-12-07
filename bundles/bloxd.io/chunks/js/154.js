export const id = 154;
export const ids = [154];
export const modules = {
  8633: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => ax
    });
    var Zx = gx(1780),
      Px = gx(74),
      Ux = gx(127),
      bx = gx(1855),
      Fx = gx(468),
      fx = gx(475),
      zx = gx(1046);
    const kx = new URL(Fx.l[fx.c.PRODUCTION]).origin;
    var sx = gx(1526);

    function ax() {
      const xx = (0, bx.y)();
      return (0, Px.useEffect)((() => {
        const px = Ux.currentUrl.getSearchParam("code");
        Ux.currentUrl.removeSearchParam("code"), null === px && (console.error("No authorization code found in the URL"), window.close());
        const gx = {
          type: `oauth_authentication_${xx.providerName}`,
          code: px
        };
        for (const xx of (Px = window.location.origin) === kx ? [Px, `https://${zx.c}`] : [Px]) {
          var Zx;
          null === (Zx = window.opener) || void 0 === Zx || Zx.postMessage(gx, xx)
        }
        var Px;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, sx.jsx)("div", {
        className: "AuthCallback",
        children: (0, sx.jsx)(Zx.e, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);