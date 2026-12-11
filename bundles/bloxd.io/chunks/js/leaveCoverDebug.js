export const id = 51;
export const ids = [51];
export const modules = {
  7019: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      HOTBAR_SELECTOR: () => Ax,
      POINTER_MARGIN_PX: () => Rx,
      RECHECK_MS: () => ax,
      iframeHost: () => Qx,
      isNear: () => qx,
      leaveCoverLine: () => Dx,
      overlaps: () => Xx,
      resetLeaveCoverDebugForTest: () => Ix,
      startLeaveCoverDebug: () => yx,
      startLeaveCoverProbe: () => lx,
      whereIs: () => wx
    });
    var Kx = Hx(7024),
      rx = Hx(2888),
      vx = Hx(7026),
      Bx = Hx(2162);
    const ox = 80;

    function fx(xx) {
      const Ex = xx.trim().replace(/[\s=]+/g, ".").slice(0, ox);
      return "" === Ex ? "-" : Ex
    }

    function cx(xx) {
      const Ex = Number.parseFloat(xx.opacity);
      return Number.isNaN(Ex) ? 1 : Ex
    }

    function Tx(xx, Ex) {
      return String(Number(xx.toFixed(Ex)))
    }
    const px = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function hx(xx, Ex) {
      const Hx = Ex.getComputedStyle(xx);
      let Kx = cx(Hx);
      for (let rx = xx.parentElement; null !== rx; rx = rx.parentElement) Kx *= cx(Ex.getComputedStyle(rx));
      return {
        opacity: `${fx(Hx.opacity)}/${Tx(Kx,2)}`,
        visibility: fx(Hx.visibility),
        display: fx(Hx.display)
      }
    }

    function Px(xx) {
      const Ex = xx.getBoundingClientRect();
      return `${Math.round(Ex.width)}x${Math.round(Ex.height)}`
    }

    function Zx() {
      if ((0, Bx.f)()) return "showing";
      const xx = (0, Bx.e)();
      return null === xx ? "-" : Yx(xx.endedAt)
    }

    function jx() {
      const xx = (0, Bx.l)();
      return null === xx ? "-" : Tx(xx / 1e3, 1)
    }

    function Yx(xx) {
      return Tx(Math.max(0, performance.now() - xx) / 1e3, 1)
    }

    function Sx() {
      const {
        waiting: xx,
        newest: Ex
      } = (0, vx.g)();
      if (xx) return "waiting";
      if (null === Ex || null === Ex.opened) return "-";
      const Hx = `${Ex.opened.why}.${Yx(Ex.opened.at)}`;
      return null === Ex.shown ? Hx : `${Hx}>${Ex.shown.why}.${Yx(Ex.shown.at)}`
    }
    const dx = 3;

    function Gx() {
      const xx = (0, vx.o)();
      if (null === xx) return "-";
      if (0 === xx.length) return "none";
      const Ex = xx.slice(0, dx).map((xx => `${xx.width}x${xx.height}.${xx.state}.${Tx(xx.playedS,1)}`)),
        Hx = xx.length - Ex.length;
      return Ex.join("+") + (Hx > 0 ? `+${Hx}more` : "")
    }

    function ux(xx) {
      const Ex = xx.getElementById(vx.k),
        Hx = xx.defaultView;
      if (null === Ex || null === Hx) return "-";
      const Kx = hx(Ex, Hx),
        rx = fx(Hx.getComputedStyle(Ex).pointerEvents || "auto"),
        Bx = Ex.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${Px(Ex)}.${Kx.display}.${Kx.visibility}.${Kx.opacity}.${rx}${Bx}`
    }
    const ax = 2e3,
      Rx = 32,
      tx = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      Ax = ".HotBarContainer",
      bx = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function Qx(xx, Ex) {
      const Hx = xx.getAttribute("src");
      if (null === Hx || "" === Hx.trim()) return "none";
      try {
        const xx = new URL(Hx, Ex);
        return "http:" === xx.protocol || "https:" === xx.protocol ? xx.hostname : xx.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function nx(xx) {
      const Ex = xx.closest(`#${vx.k}`);
      return null === Ex ? "no" : Ex === xx ? "self" : "inside"
    }

    function wx(xx, Ex) {
      return null !== xx.closest(tx) ? "banner" : null !== Ex && Ex.contains(xx) ? "app" : "body"
    }

    function Dx(xx, Ex, Hx, Kx, rx) {
      var vx, Bx, ox;
      if (null === xx || function(xx, Ex, Hx) {
          return xx === Ex || Ex.contains(xx) || "hotbar" === Hx && null !== xx.closest(bx)
        }(xx, Ex, rx)) return null;
      const cx = xx.ownerDocument.defaultView,
        Tx = null === cx || void 0 === cx ? void 0 : cx.getComputedStyle(xx),
        Yx = null === cx ? px : hx(xx, cx),
        dx = "IFRAME" === xx.tagName ? xx : xx.contains(Ex) ? null : xx.querySelector("iframe"),
        ax = null === dx || null === cx ? px : hx(dx, cx);
      var Rx;
      return `${rx} covered ${[["trigger",Kx],["where",wx(xx,Hx)],["tag",xx.tagName.toLowerCase()],["id",fx(xx.id)],["class",fx(null!==(vx=xx.getAttribute("class"))&&void 0!==vx?vx:"")],["z",fx(null!==(Bx=null===Tx||void 0===Tx?void 0:Tx.zIndex)&&void 0!==Bx?Bx:"")],["position",fx(null!==(ox=null===Tx||void 0===Tx?void 0:Tx.position)&&void 0!==ox?ox:"")],["size",Px(xx)],["iframe",null===dx?"-":fx(Qx(dx,xx.ownerDocument.baseURI))],["preroll",nx(xx)],["opacity",Yx.opacity],["visibility",Yx.visibility],["display",Yx.display],["frameSize",null===dx?"-":Px(dx)],["frameOpacity",ax.opacity],["frameVisibility",ax.visibility],["frameDisplay",ax.display],...(Rx=xx.ownerDocument,[["adEndedAgo",Zx()],["adRequestedAgo",jx()],["gate",Sx()],["adVideo",Gx()],["prerollLayer",ux(Rx)]])].map((xx=>{let[Ex,Hx]=xx;return`${Ex}=${Hx}`})).join(" ")}`
    }

    function Fx(xx) {
      const Ex = xx.getBoundingClientRect();
      return 0 === Ex.width || 0 === Ex.height ? null : {
        x: Ex.left + Ex.width / 2,
        y: Ex.top + Ex.height / 2
      }
    }

    function Xx(xx, Ex) {
      const Hx = xx.getBoundingClientRect(),
        Kx = Ex.getBoundingClientRect();
      return Math.max(Hx.left, Kx.left) < Math.min(Hx.right, Kx.right) && Math.max(Hx.top, Kx.top) < Math.min(Hx.bottom, Kx.bottom)
    }

    function qx(xx, Ex, Hx, Kx) {
      const rx = xx.getBoundingClientRect();
      return Ex >= rx.left - Kx && Ex <= rx.right + Kx && Hx >= rx.top - Kx && Hx <= rx.bottom + Kx
    }

    function gx(xx) {
      (0, rx.m)("leavecover", xx)
    }
    const Vx = new Set;

    function Ix() {
      Vx.clear()
    }

    function lx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gx;
      const Kx = xx.ownerDocument,
        rx = Kx.defaultView;
      if (null === rx) return () => {};
      const vx = (xx, Ex, rx, vx) => {
          if (null === xx) return;
          const Bx = Kx.getElementById("root"),
            ox = `${vx}.${wx(xx,Bx)}`,
            fx = Dx(xx, Ex, Bx, rx, vx);
          null === fx || Vx.has(ox) || (Vx.add(ox), Hx(fx))
        },
        Bx = Hx => {
          const rx = xx.isConnected ? Fx(xx) : null;
          null !== rx && vx(Kx.elementFromPoint(rx.x, rx.y), xx, Hx, Ex)
        };
      let ox = null;
      const fx = xx => {
          ox = {
            x: xx.clientX,
            y: xx.clientY
          }
        },
        cx = "inventory" === Ex || "chest" === Ex,
        Tx = (xx, Ex, Hx) => {
          const Kx = Fx(Ex),
            rx = null !== Kx && qx(xx, Kx.x, Kx.y, 0),
            Bx = ox,
            fx = null !== Bx && qx(Ex, Bx.x, Bx.y, Rx);
          Xx(xx, Ex) && (rx || fx) && vx(xx, Ex, "blurIframe", Hx)
        };
      let px = null;
      const hx = () => {
          px = setTimeout((() => {
            px = null;
            const Hx = Kx.activeElement;
            if ("IFRAME" !== (null === Hx || void 0 === Hx ? void 0 : Hx.tagName) || !xx.isConnected) return;
            Tx(Hx, xx, Ex);
            const rx = cx ? Kx.querySelector(Ax) : null;
            null !== rx && Tx(Hx, rx, "hotbar")
          }), 0)
        },
        Px = rx.requestAnimationFrame((() => {
          Bx("open")
        })),
        Zx = setTimeout((() => {
          Bx("recheck")
        }), ax),
        jx = cx ? xx => {
          fx(xx);
          const Ex = Kx.querySelector(Ax);
          null !== Ex && qx(Ex, xx.clientX, xx.clientY, 0) && vx(Kx.elementFromPoint(xx.clientX, xx.clientY), Ex, "pointerup" === xx.type ? "pointerup" : "pointerdown", "hotbar")
        } : fx;
      return rx.addEventListener("pointermove", fx, {
        capture: !0,
        passive: !0
      }), rx.addEventListener("pointerdown", jx, {
        capture: !0,
        passive: !0
      }), rx.addEventListener("pointerup", jx, {
        capture: !0,
        passive: !0
      }), rx.addEventListener("blur", hx), () => {
        rx.cancelAnimationFrame(Px), clearTimeout(Zx), null !== px && clearTimeout(px), rx.removeEventListener("pointermove", fx, {
          capture: !0
        }), rx.removeEventListener("pointerdown", jx, {
          capture: !0
        }), rx.removeEventListener("pointerup", jx, {
          capture: !0
        }), rx.removeEventListener("blur", hx)
      }
    }

    function yx() {
      (0, Kx.d)(((xx, Ex) => lx(xx, Ex)))
    }
  },
  7024: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      d: () => rx
    });
    let Kx = null;

    function rx(xx) {
      Kx = xx
    }

    function vx() {
      return Kx
    }
  },
  7026: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Gx,
      g: () => px,
      k: () => rx,
      o: () => hx,
      s: () => Yx
    });
    var Kx = Hx(7032);
    const rx = "preroll",
      vx = "PrerollWaiting",
      Bx = 1e4,
      ox = /click the play icon/i,
      fx = 200;
    let cx = 0,
      Tx = null;

    function px() {
      return {
        waiting: cx > 0,
        newest: Tx
      }
    }

    function hx() {
      const xx = document.getElementById(rx);
      return null === xx ? null : Px(xx).filter(Zx).map((xx => ({
        width: xx.clientWidth,
        height: xx.clientHeight,
        state: xx.ended ? "ended" : jx(xx) ? "playing" : "paused",
        playedS: xx.currentTime
      })))
    }

    function Px(xx) {
      const Ex = [...xx.querySelectorAll("video")];
      for (const Hx of xx.querySelectorAll("iframe")) {
        let xx = null;
        try {
          xx = Hx.contentDocument
        } catch {}
        null !== xx && Ex.push(...Px(xx))
      }
      return Ex
    }

    function Zx(xx) {
      return xx.clientWidth > 1 && xx.clientHeight > 1
    }

    function jx(xx) {
      return !xx.paused && xx.currentTime > 0
    }
    const Yx = 6e4,
      Sx = 1e3,
      dx = 5e3;

    function Gx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yx;
      const px = document.getElementById(rx);
      if (null === px) return xx(!0), () => {};
      const hx = {
        opened: null,
        shown: null
      };
      Tx = hx;
      let Gx = !1;
      const ux = xx => {
        Gx || (Gx = !0, hx.opened = {
          why: xx,
          at: performance.now()
        }, clearTimeout(kx), cx--, 0 === cx && px.classList.remove(vx))
      };
      let ax = !1;
      const Rx = Ex => {
          if (ax) return;
          ax = !0, clearInterval(qx), clearTimeout(Mx), Xx.disconnect(), bx.clear();
          for (const xx of Ix) xx.removeEventListener("resize", Vx);
          window.removeEventListener("orientationchange", Vx), wx.abort();
          const Hx = Gx;
          ux(Ex), "ended" !== Ex && (Hx && (hx.shown = {
            why: Ex,
            at: performance.now()
          }), xx(!0))
        },
        tx = new WeakSet,
        Ax = new WeakSet,
        bx = new Set,
        Qx = xx => {
          Xx.observe(xx, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        nx = new WeakSet,
        wx = new AbortController,
        Dx = xx => {
          if (ax) return;
          nx.has(xx) || (nx.add(xx), xx.addEventListener("load", (() => {
            Dx(xx)
          }), {
            signal: wx.signal
          }));
          let Ex = null;
          try {
            Ex = xx.contentDocument
          } catch {}
          if (null !== Ex && !bx.has(Ex)) {
            bx.add(Ex), Qx(Ex);
            for (const xx of Ex.querySelectorAll("iframe")) Dx(xx)
          }
        },
        Fx = xx => {
          let Ex = !1;
          for (const rx of xx) {
            var Hx;
            "characterData" === rx.type && ox.test(null !== (Hx = rx.target.textContent) && void 0 !== Hx ? Hx : "") && (Ex = !0), "attributes" === rx.type && (null === rx.oldValue || rx.target.hasAttribute("autoplay") || tx.add(rx.target));
            for (const xx of rx.addedNodes) {
              var Kx;
              if (ox.test(null !== (Kx = xx.textContent) && void 0 !== Kx ? Kx : "") && (Ex = !0), "IFRAME" === xx.nodeName) Dx(xx);
              else if (xx.nodeType === Node.ELEMENT_NODE)
                for (const Ex of xx.querySelectorAll("iframe")) Dx(Ex)
            }
          }
          Ex && Rx("clickToPlay")
        },
        Xx = new MutationObserver(Fx);
      Qx(px);
      for (const Kx of px.querySelectorAll("iframe")) Dx(Kx);
      cx++, px.classList.add(vx);
      const qx = setInterval((() => {
        if (Fx(Xx.takeRecords()), !ax) {
          for (const xx of px.querySelectorAll("iframe")) Dx(xx);
          if ((0, Kx.b)(px)) Rx("frame");
          else
            for (const xx of Px(px))
              if (xx.autoplay ? Ax.add(xx) : Ax.has(xx) && tx.add(xx), Zx(xx) && (jx(xx) || tx.has(xx) && !xx.autoplay)) return void Rx("video")
        }
      }), fx);
      let gx = -1 / 0;
      const Vx = () => {
          gx = Date.now()
        },
        Ix = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Kx of Ix) Kx.addEventListener("resize", Vx);
      window.addEventListener("orientationchange", Vx);
      const lx = Date.now(),
        yx = lx + Ex + dx,
        Ux = () => {
          const Ex = gx + Sx - Date.now();
          Ex > 0 && Date.now() < yx ? kx = setTimeout(Ux, Math.min(Ex, yx - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-lx)/1e3}s, letting it take clicks`), ux("bound"), xx(!1))
        };
      let kx = setTimeout(Ux, Ex);
      const Mx = setTimeout((() => {
        Rx("ended")
      }), Math.max(Ex, Hx));
      return () => {
        Rx("ended")
      }
    }
  },
  7032: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox,
      f: () => vx,
      i: () => Kx
    });
    const Kx = .05,
      rx = .25;

    function vx(xx, Ex) {
      const Hx = Number.parseFloat(Ex.getComputedStyle(xx).opacity);
      return Number.isNaN(Hx) ? 1 : Hx
    }

    function Bx(xx, Ex, Hx) {
      let Kx = 1,
        rx = xx;
      for (; null !== rx;) Kx *= vx(rx, Hx), rx = rx === Ex ? null : rx.parentElement;
      return Kx
    }

    function ox(xx) {
      const Ex = xx.ownerDocument.defaultView;
      if (null === Ex) return !1;
      const Hx = Ex.innerWidth * Ex.innerHeight * rx;
      for (const rx of xx.querySelectorAll("iframe")) {
        var vx;
        if (!(rx.clientWidth * rx.clientHeight < Hx || !1 === (null === (vx = rx.checkVisibility) || void 0 === vx ? void 0 : vx.call(rx, {
            visibilityProperty: !0
          }))) && Bx(rx, xx, Ex) >= Kx) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);