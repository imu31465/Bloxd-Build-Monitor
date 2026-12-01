export const id = 47;
export const ids = [47];
export const modules = {
  5859: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      LEAVE_POINTER_MARGIN_PX: () => cx,
      RECHECK_MS: () => hx,
      iframeHost: () => Dx,
      isNear: () => jx,
      leaveCoverLine: () => ix,
      overlaps: () => Ix,
      resetLeaveCoverDebugForTest: () => fx,
      startLeaveCoverDebug: () => ax,
      startLeaveCoverProbe: () => Tx,
      whereIs: () => ox
    });
    var rx = Ox(5863),
      Kx = Ox(4160);
    const hx = 2e3,
      cx = 32,
      Jx = 80,
      tx = ".EverythingMenuBannerDiv";

    function Sx(xx) {
      const Hx = xx.trim().replace(/[\s=]+/g, ".").slice(0, Jx);
      return "" === Hx ? "-" : Hx
    }

    function Dx(xx, Hx) {
      const Ox = xx.getAttribute("src");
      if (null === Ox || "" === Ox.trim()) return "none";
      try {
        const xx = new URL(Ox, Hx);
        return "http:" === xx.protocol || "https:" === xx.protocol ? xx.hostname : xx.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function ox(xx, Hx) {
      return null !== xx.closest(tx) ? "banner" : null !== Hx && Hx.contains(xx) ? "app" : "body"
    }

    function ix(xx, Hx, Ox, rx) {
      var Kx, hx, cx, Jx;
      if (null === xx || xx === Hx || Hx.contains(xx)) return null;
      const tx = null === (Kx = xx.ownerDocument.defaultView) || void 0 === Kx ? void 0 : Kx.getComputedStyle(xx),
        ix = xx.getBoundingClientRect();
      return `leave covered ${[["trigger",rx],["where",ox(xx,Ox)],["tag",xx.tagName.toLowerCase()],["id",Sx(xx.id)],["class",Sx(null!==(hx=xx.getAttribute("class"))&&void 0!==hx?hx:"")],["z",Sx(null!==(cx=null===tx||void 0===tx?void 0:tx.zIndex)&&void 0!==cx?cx:"")],["position",Sx(null!==(Jx=null===tx||void 0===tx?void 0:tx.position)&&void 0!==Jx?Jx:"")],["size",`${Math.round(ix.width)}x${Math.round(ix.height)}`],["iframe","IFRAME"===xx.tagName?Sx(Dx(xx,xx.ownerDocument.baseURI)):"-"]].map((xx=>{let[Hx,Ox]=xx;return`${Hx}=${Ox}`})).join(" ")}`
    }

    function Xx(xx) {
      const Hx = xx.getBoundingClientRect();
      return 0 === Hx.width || 0 === Hx.height ? null : {
        x: Hx.left + Hx.width / 2,
        y: Hx.top + Hx.height / 2
      }
    }

    function Ix(xx, Hx) {
      const Ox = xx.getBoundingClientRect(),
        rx = Hx.getBoundingClientRect();
      return Math.max(Ox.left, rx.left) < Math.min(Ox.right, rx.right) && Math.max(Ox.top, rx.top) < Math.min(Ox.bottom, rx.bottom)
    }

    function jx(xx, Hx, Ox, rx) {
      const Kx = xx.getBoundingClientRect();
      return Hx >= Kx.left - rx && Hx <= Kx.right + rx && Ox >= Kx.top - rx && Ox <= Kx.bottom + rx
    }

    function Nx(xx) {
      (0, Kx.j)("leavecover", xx)
    }
    const Ax = new Set;

    function fx() {
      Ax.clear()
    }

    function Tx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nx;
      const Ox = xx.ownerDocument,
        rx = Ox.defaultView;
      if (null === rx) return () => {};
      const Kx = (xx, Ox) => {
          null === xx || Ax.has(Ox) || (Ax.add(Ox), Hx(xx))
        },
        Jx = Hx => {
          const rx = xx.isConnected ? Xx(xx) : null;
          if (null === rx) return;
          const hx = Ox.elementFromPoint(rx.x, rx.y);
          if (null !== hx) {
            const rx = Ox.getElementById("root");
            Kx(ix(hx, xx, rx, Hx), ox(hx, rx))
          }
        };
      let tx = null;
      const Sx = xx => {
        tx = {
          x: xx.clientX,
          y: xx.clientY
        }
      };
      let Dx = null;
      const fx = () => {
          Dx = setTimeout((() => {
            Dx = null;
            const Hx = Ox.activeElement;
            if ("IFRAME" !== (null === Hx || void 0 === Hx ? void 0 : Hx.tagName) || !xx.isConnected) return;
            const rx = Xx(xx),
              hx = null !== rx && jx(Hx, rx.x, rx.y, 0),
              Jx = tx,
              Sx = null !== Jx && jx(xx, Jx.x, Jx.y, cx);
            if (Ix(Hx, xx) && (hx || Sx)) {
              const rx = Ox.getElementById("root");
              Kx(ix(Hx, xx, rx, "blurIframe"), ox(Hx, rx))
            }
          }), 0)
        },
        Tx = rx.requestAnimationFrame((() => {
          Jx("open")
        })),
        ax = setTimeout((() => {
          Jx("recheck")
        }), hx);
      return rx.addEventListener("pointermove", Sx, {
        capture: !0,
        passive: !0
      }), rx.addEventListener("pointerdown", Sx, {
        capture: !0,
        passive: !0
      }), rx.addEventListener("blur", fx), () => {
        rx.cancelAnimationFrame(Tx), clearTimeout(ax), null !== Dx && clearTimeout(Dx), rx.removeEventListener("pointermove", Sx, {
          capture: !0
        }), rx.removeEventListener("pointerdown", Sx, {
          capture: !0
        }), rx.removeEventListener("blur", fx)
      }
    }

    function ax() {
      (0, rx.h)(Tx)
    }
  },
  5863: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => cx,
      d: () => hx,
      h: () => Kx
    });
    let rx = null;

    function Kx(xx) {
      rx = xx
    }

    function hx() {
      return rx
    }

    function cx(xx) {
      return "bloxd" === xx.site && !xx.isMobileApp && !xx.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);