export const id = 50;
export const ids = [50];
export const modules = {
  6684: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      LEAVE_POINTER_MARGIN_PX: () => fx,
      RECHECK_MS: () => Fx,
      iframeHost: () => ax,
      isNear: () => ox,
      leaveCoverLine: () => qx,
      overlaps: () => nx,
      resetLeaveCoverDebugForTest: () => Cx,
      startLeaveCoverDebug: () => Bx,
      startLeaveCoverProbe: () => Hx,
      whereIs: () => Yx
    });
    var Zx = gx(6692),
      Px = gx(4468),
      Ux = gx(2126),
      bx = gx(6699);
    const Fx = 2e3,
      fx = 32,
      zx = 80,
      kx = ".EverythingMenuBannerDiv";

    function sx(xx) {
      const px = xx.trim().replace(/[\s=]+/g, ".").slice(0, zx);
      return "" === px ? "-" : px
    }

    function ax(xx, px) {
      const gx = xx.getAttribute("src");
      if (null === gx || "" === gx.trim()) return "none";
      try {
        const xx = new URL(gx, px);
        return "http:" === xx.protocol || "https:" === xx.protocol ? xx.hostname : xx.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function wx(xx) {
      const px = xx.closest(`#${bx.i}`);
      return null === px ? "no" : px === xx ? "self" : "inside"
    }

    function Nx(xx) {
      const px = Number.parseFloat(xx.opacity);
      return Number.isNaN(px) ? 1 : px
    }

    function lx(xx, px) {
      return String(Number(xx.toFixed(px)))
    }
    const Ix = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function cx(xx, px) {
      const gx = px.getComputedStyle(xx);
      let Zx = Nx(gx);
      for (let Px = xx.parentElement; null !== Px; Px = Px.parentElement) Zx *= Nx(px.getComputedStyle(Px));
      return {
        opacity: `${sx(gx.opacity)}/${lx(Zx,2)}`,
        visibility: sx(gx.visibility),
        display: sx(gx.display)
      }
    }

    function vx(xx) {
      const px = xx.getBoundingClientRect();
      return `${Math.round(px.width)}x${Math.round(px.height)}`
    }

    function dx() {
      if ((0, Ux.h)()) return "showing";
      const xx = (0, Ux.d)();
      return null === xx ? "-" : lx(Math.max(0, performance.now() - xx.endedAt) / 1e3, 1)
    }

    function Yx(xx, px) {
      return null !== xx.closest(kx) ? "banner" : null !== px && px.contains(xx) ? "app" : "body"
    }

    function qx(xx, px, gx, Zx) {
      var Px, Ux, bx;
      if (null === xx || xx === px || px.contains(xx)) return null;
      const Fx = xx.ownerDocument.defaultView,
        fx = null === Fx || void 0 === Fx ? void 0 : Fx.getComputedStyle(xx),
        zx = null === Fx ? Ix : cx(xx, Fx),
        kx = "IFRAME" === xx.tagName ? xx : xx.contains(px) ? null : xx.querySelector("iframe"),
        Nx = null === kx || null === Fx ? Ix : cx(kx, Fx);
      return `leave covered ${[["trigger",Zx],["where",Yx(xx,gx)],["tag",xx.tagName.toLowerCase()],["id",sx(xx.id)],["class",sx(null!==(Px=xx.getAttribute("class"))&&void 0!==Px?Px:"")],["z",sx(null!==(Ux=null===fx||void 0===fx?void 0:fx.zIndex)&&void 0!==Ux?Ux:"")],["position",sx(null!==(bx=null===fx||void 0===fx?void 0:fx.position)&&void 0!==bx?bx:"")],["size",vx(xx)],["iframe",null===kx?"-":sx(ax(kx,xx.ownerDocument.baseURI))],["preroll",wx(xx)],["opacity",zx.opacity],["visibility",zx.visibility],["display",zx.display],["frameSize",null===kx?"-":vx(kx)],["frameOpacity",Nx.opacity],["frameVisibility",Nx.visibility],["frameDisplay",Nx.display],["adEndedAgo",dx()]].map((xx=>{let[px,gx]=xx;return`${px}=${gx}`})).join(" ")}`
    }

    function hx(xx) {
      const px = xx.getBoundingClientRect();
      return 0 === px.width || 0 === px.height ? null : {
        x: px.left + px.width / 2,
        y: px.top + px.height / 2
      }
    }

    function nx(xx, px) {
      const gx = xx.getBoundingClientRect(),
        Zx = px.getBoundingClientRect();
      return Math.max(gx.left, Zx.left) < Math.min(gx.right, Zx.right) && Math.max(gx.top, Zx.top) < Math.min(gx.bottom, Zx.bottom)
    }

    function ox(xx, px, gx, Zx) {
      const Px = xx.getBoundingClientRect();
      return px >= Px.left - Zx && px <= Px.right + Zx && gx >= Px.top - Zx && gx <= Px.bottom + Zx
    }

    function Lx(xx) {
      (0, Px.i)("leavecover", xx)
    }
    const Tx = new Set;

    function Cx() {
      Tx.clear()
    }

    function Hx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lx;
      const gx = xx.ownerDocument,
        Zx = gx.defaultView;
      if (null === Zx) return () => {};
      const Px = (xx, gx) => {
          null === xx || Tx.has(gx) || (Tx.add(gx), px(xx))
        },
        Ux = px => {
          const Zx = xx.isConnected ? hx(xx) : null;
          if (null === Zx) return;
          const Ux = gx.elementFromPoint(Zx.x, Zx.y);
          if (null !== Ux) {
            const Zx = gx.getElementById("root");
            Px(qx(Ux, xx, Zx, px), Yx(Ux, Zx))
          }
        };
      let bx = null;
      const zx = xx => {
        bx = {
          x: xx.clientX,
          y: xx.clientY
        }
      };
      let kx = null;
      const sx = () => {
          kx = setTimeout((() => {
            kx = null;
            const px = gx.activeElement;
            if ("IFRAME" !== (null === px || void 0 === px ? void 0 : px.tagName) || !xx.isConnected) return;
            const Zx = hx(xx),
              Ux = null !== Zx && ox(px, Zx.x, Zx.y, 0),
              Fx = bx,
              zx = null !== Fx && ox(xx, Fx.x, Fx.y, fx);
            if (nx(px, xx) && (Ux || zx)) {
              const Zx = gx.getElementById("root");
              Px(qx(px, xx, Zx, "blurIframe"), Yx(px, Zx))
            }
          }), 0)
        },
        ax = Zx.requestAnimationFrame((() => {
          Ux("open")
        })),
        wx = setTimeout((() => {
          Ux("recheck")
        }), Fx);
      return Zx.addEventListener("pointermove", zx, {
        capture: !0,
        passive: !0
      }), Zx.addEventListener("pointerdown", zx, {
        capture: !0,
        passive: !0
      }), Zx.addEventListener("blur", sx), () => {
        Zx.cancelAnimationFrame(ax), clearTimeout(wx), null !== kx && clearTimeout(kx), Zx.removeEventListener("pointermove", zx, {
          capture: !0
        }), Zx.removeEventListener("pointerdown", zx, {
          capture: !0
        }), Zx.removeEventListener("blur", sx)
      }
    }

    function Bx() {
      (0, Zx.k)(Hx)
    }
  },
  6692: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      h: () => Ux,
      k: () => Px
    });
    let Zx = null;

    function Px(xx) {
      Zx = xx
    }

    function Ux() {
      return Zx
    }

    function bx(xx) {
      return "bloxd" === xx.site && !xx.isMobileApp && !xx.isTouchScreen
    }
  },
  6699: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax,
      i: () => Zx
    });
    const Zx = "preroll",
      Px = "PrerollWaiting",
      Ux = 1e4,
      bx = /click the play icon/i,
      Fx = 200;
    let fx = 0;

    function zx(xx) {
      const px = [...xx.querySelectorAll("video")];
      for (const gx of xx.querySelectorAll("iframe")) {
        let xx = null;
        try {
          xx = gx.contentDocument
        } catch {}
        null !== xx && px.push(...zx(xx))
      }
      return px
    }

    function kx(xx) {
      return xx.clientWidth > 1 && xx.clientHeight > 1
    }

    function sx(xx) {
      return !xx.paused && xx.currentTime > 0
    }

    function ax(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ux;
      const gx = document.getElementById(Zx);
      if (null === gx) return xx(), () => {};
      let ax = !1;
      const wx = px => {
          ax || (ax = !0, clearInterval(nx), clearTimeout(ox), hx.disconnect(), Ix.clear(), dx.abort(), fx--, 0 === fx && gx.classList.remove(Px), px && xx())
        },
        Nx = new WeakSet,
        lx = new WeakSet,
        Ix = new Set,
        cx = xx => {
          hx.observe(xx, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        vx = new WeakSet,
        dx = new AbortController,
        Yx = xx => {
          if (ax) return;
          vx.has(xx) || (vx.add(xx), xx.addEventListener("load", (() => {
            Yx(xx)
          }), {
            signal: dx.signal
          }));
          let px = null;
          try {
            px = xx.contentDocument
          } catch {}
          if (null !== px && !Ix.has(px)) {
            Ix.add(px), cx(px);
            for (const xx of px.querySelectorAll("iframe")) Yx(xx)
          }
        },
        qx = xx => {
          let px = !1;
          for (const Px of xx) {
            var gx;
            "characterData" === Px.type && bx.test(null !== (gx = Px.target.textContent) && void 0 !== gx ? gx : "") && (px = !0), "attributes" === Px.type && (null === Px.oldValue || Px.target.hasAttribute("autoplay") || Nx.add(Px.target));
            for (const xx of Px.addedNodes) {
              var Zx;
              if (bx.test(null !== (Zx = xx.textContent) && void 0 !== Zx ? Zx : "") && (px = !0), "IFRAME" === xx.nodeName) Yx(xx);
              else if (xx.nodeType === Node.ELEMENT_NODE)
                for (const px of xx.querySelectorAll("iframe")) Yx(px)
            }
          }
          px && wx(!0)
        },
        hx = new MutationObserver(qx);
      cx(gx);
      for (const Zx of gx.querySelectorAll("iframe")) Yx(Zx);
      fx++, gx.classList.add(Px);
      const nx = setInterval((() => {
          if (qx(hx.takeRecords()), !ax) {
            for (const xx of gx.querySelectorAll("iframe")) Yx(xx);
            for (const xx of zx(gx))
              if (xx.autoplay ? lx.add(xx) : lx.has(xx) && Nx.add(xx), kx(xx) && (sx(xx) || Nx.has(xx) && !xx.autoplay)) return void wx(!0)
          }
        }), Fx),
        ox = setTimeout((() => {
          console.warn(`AD: no ad video played in #preroll within ${px/1e3}s, letting it take clicks`), wx(!0)
        }), px);
      return () => {
        wx(!1)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);