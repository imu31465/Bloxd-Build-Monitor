export const id = 17;
export const ids = [17];
export const modules = {
  40446: (xx, px, gx) => {
    gx.d(px, {
      e: () => ox,
      f: () => hx,
      j: () => nx,
      n: () => Nx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(74),
      bx = gx(92),
      Fx = gx(1666),
      fx = gx(1770),
      zx = gx(1662),
      kx = gx(1511),
      sx = gx(1429),
      ax = gx(40455),
      wx = gx(1526);

    function Nx(xx) {
      const [px, gx] = (0, Ux.useState)((() => (0, ax.m)(xx)));
      return (0, Ux.useEffect)((() => (gx((0, ax.m)(xx)), (0, ax.P)((() => {
        gx((0, ax.m)(xx))
      })))), [xx]), px
    }

    function lx(xx, px) {
      "function" === typeof xx ? xx(px) : xx && (xx.current = px)
    }

    function Ix(xx) {
      let {
        tutorial: px,
        step: gx,
        enabled: Zx = !0
      } = xx;
      const Px = Nx(px);
      return Zx && Px === gx
    }

    function cx(xx, px) {
      const gx = (0, ax.q)(xx),
        Zx = gx.indexOf(px);
      return !gx.slice(Zx + 1).some((px => (0, ax.z)(xx, px)))
    }

    function vx(xx, px, gx, Zx) {
      let {
        tutorial: Px,
        step: Ux,
        waitForClick: bx = !1,
        onPrevious: Fx
      } = xx;
      const fx = px && (0, ax.v)(Px, Ux),
        zx = px && !cx(Px, Ux),
        sx = bx ? Zx : gx;
      let wx = null;
      fx ? wx = () => {
        null === Fx || void 0 === Fx || Fx(), (0, ax.u)(Px, Ux)
      } : zx && (wx = () => {
        (0, ax.i)(Px)
      }), (0, kx.s)("popup", null !== sx && void 0 !== sx ? sx : gx, wx, px && null !== sx, null, fx ? void 0 : "controller:menusSkipTutorial")
    }

    function dx(xx) {
      let {
        tutorial: px,
        step: gx,
        text: Zx,
        waitForClick: Px = !1,
        onPrevious: Ux
      } = xx;
      const {
        t: bx
      } = (0, sx.D)(), Fx = cx(px, gx);
      return (0, wx.jsxs)(wx.Fragment, {
        children: [(0, wx.jsx)("div", {
          className: "TutorialStepText",
          children: Zx
        }), (0, wx.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ax.v)(px, gx) && (0, wx.jsx)(fx.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Ux || void 0 === Ux || Ux(), (0, ax.u)(px, gx)
            },
            children: bx("tutorial:back")
          }), !Px && (0, wx.jsx)(fx.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ax.f)(gx)
            },
            padDefaultFocus: !0,
            children: bx(Fx ? "tutorial:done" : "tutorial:next")
          }), !Fx && (0, wx.jsx)(fx.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ax.i)(px)
            },
            children: bx("tutorial:skip")
          })]
        })]
      })
    }
    const Yx = 6;

    function qx(xx) {
      let {
        rect: px,
        margin: gx
      } = xx;
      const Zx = Math.max(0, px.top - gx),
        Px = px.bottom + gx,
        Ux = Math.max(0, px.left - gx),
        bx = px.right + gx;
      return (0, wx.jsxs)(wx.Fragment, {
        children: [(0, wx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Zx
          }
        }), (0, wx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Px,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, wx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zx,
            left: 0,
            width: Ux,
            height: Px - Zx
          }
        }), (0, wx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zx,
            left: bx,
            right: 0,
            height: Px - Zx
          }
        })]
      })
    }

    function hx(xx) {
      let {
        target: px,
        placement: gx,
        boxRef: Zx,
        className: fx,
        spotlight: kx = !0,
        spotlightMargin: sx = Yx,
        children: ax
      } = xx;
      const {
        getArrowProps: Nx,
        getTooltipProps: lx,
        setTooltipRef: Ix,
        setTriggerRef: cx,
        update: vx
      } = (0, Fx.e)({
        placement: gx,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, sx]
      });
      (0, Ux.useLayoutEffect)((() => {
        cx(px)
      }), [px, cx]);
      const dx = function(xx, px) {
        const [gx, Zx] = (0, Ux.useState)(null);
        return (0, Ux.useEffect)((() => {
          if (!px || !xx) return void Zx(null);
          let gx = 0,
            Px = null;
          const Ux = () => {
            const px = xx.getBoundingClientRect();
            Px && px.left === Px.left && px.top === Px.top && px.width === Px.width && px.height === Px.height || (Px = px, Zx(px)), gx = requestAnimationFrame(Ux)
          };
          return Ux(), () => {
            cancelAnimationFrame(gx)
          }
        }), [xx, px]), gx
      }(px, kx);
      (0, Ux.useEffect)((() => {
        null === vx || void 0 === vx || vx()
      }), [dx, vx]), (0, Ux.useEffect)((() => {
        if (kx || !px || !vx) return;
        const xx = new ResizeObserver((() => {
          vx()
        }));
        return xx.observe(px), px.parentElement && xx.observe(px.parentElement), () => {
          xx.disconnect()
        }
      }), [px, kx, vx]), (0, Ux.useEffect)((() => {
        kx && (null === px || void 0 === px || px.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [px, kx]);
      const hx = (0, Ux.useCallback)((xx => {
        Ix(xx), Zx && (Zx.current = xx)
      }), [Ix, Zx]);
      return (0, bx.createPortal)((0, wx.jsxs)(wx.Fragment, {
        children: [dx && (0, wx.jsx)(qx, {
          rect: dx,
          margin: sx
        }), (0, wx.jsxs)("div", {
          ref: hx,
          ...lx({
            className: Px()("tooltip-container SmallTextLight TutorialStep", fx)
          }),
          children: [ax, (0, wx.jsx)("div", {
            ...Nx({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, zx.k)())
    }
    const nx = (0, Ux.forwardRef)((function(xx, px) {
      let {
        placement: gx = "right",
        children: Zx,
        ...Px
      } = xx;
      const bx = Ix(Px),
        Fx = (0, Ux.useRef)(null),
        fx = (0, Ux.useRef)(null);
      vx(Px, bx, Fx, fx);
      const [zx, kx] = (0, Ux.useState)(null), sx = Zx.ref, ax = (0, Ux.useCallback)((xx => {
        fx.current = xx, kx(xx), lx(px, xx), lx(sx, xx)
      }), [px, sx]);
      return (0, wx.jsxs)(wx.Fragment, {
        children: [(0, Ux.cloneElement)(Zx, {
          ref: ax
        }), bx && (0, wx.jsx)(hx, {
          target: zx,
          placement: gx,
          boxRef: Fx,
          children: (0, wx.jsx)(dx, {
            ...Px
          })
        })]
      })
    }));

    function ox(xx) {
      const px = Ix(xx),
        gx = (0, Ux.useRef)(null);
      return vx(xx, px, gx, null), px ? (0, bx.createPortal)((0, wx.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, wx.jsx)("div", {
          ref: gx,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, wx.jsx)(dx, {
            ...xx
          })
        })
      }), (0, zx.k)()) : null
    }
  },
  42201: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx {
      constructor(xx, px, gx) {
        this.Ak = xx, this.beforeOpen = px, this.afterClose = gx, this.open = !1, this.DN = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.DN && (this.open = !0, this.beforeOpen(this), this.emit())
        }, this.close = () => {
          this.closePanel(!1)
        }, this.dismiss = () => {
          this.closePanel(!0)
        }
      }
      isOpen() {
        return this.open
      }
      showOrRefresh() {
        this.open ? this.emit() : this.show()
      }
      closePanel(xx) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(xx)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.DN = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.DN || (this.snapshot = this.buildSnapshot(), this.Ak(this.snapshot))
      }
    }
  },
  40455: (xx, px, gx) => {
    gx.d(px, {
      C: () => Jx,
      F: () => Qx,
      J: () => Kx,
      L: () => Dx,
      P: () => Wx,
      d: () => fx,
      f: () => Hx,
      h: () => Fx,
      i: () => yx,
      m: () => Tx,
      q: () => hx,
      u: () => Xx,
      v: () => ex,
      z: () => Lx
    });
    var Zx = gx(47);
    const Px = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Ux = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      bx = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Fx = Ux.filter((xx => "docsButton" !== xx)),
      fx = bx.filter((xx => "aiHelperButton" !== xx)),
      zx = "codeEditorTutorials",
      kx = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      sx = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ax = null,
      wx = null;
    const Nx = new Set,
      lx = new Set;
    let Ix = null;
    const cx = new Set,
      vx = new Set;

    function dx() {
      vx.forEach((xx => {
        xx()
      }))
    }

    function Yx() {
      if (!ax) {
        const xx = Zx.e.getItem(zx);
        ax = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof xx && null !== xx ? xx : {}
        }
      }
      return ax
    }

    function qx(xx) {
      const px = Yx();
      px[xx] || (ax = {
        ...px,
        [xx]: !0
      }, Zx.e.setItem(zx, ax))
    }

    function hx(xx) {
      return "docsOverview" === xx ? Ux : "aiHelperOverview" === xx ? bx : wx ? Px[wx] : []
    }

    function nx(xx) {
      return ("worldCodeButton" !== xx || !Yx().worldCodeIntroShown) && !cx.has(xx)
    }

    function ox(xx) {
      var px;
      return (null === (px = Ix) || void 0 === px ? void 0 : px.name) === xx ? Ix.stepsDone : Nx
    }

    function Lx(xx, px) {
      if (! function(xx) {
          return Ix ? Ix.name === xx : "welcome" === xx
        }(xx) || !nx(px) || ox(xx).has(px)) return !1;
      if (Ix) return !0;
      const gx = kx[px];
      return gx ? !Yx()[gx] || lx.has(px) : !Yx()[sx[xx]]
    }

    function Tx(xx) {
      var px;
      return null !== (px = hx(xx).find((px => Lx(xx, px)))) && void 0 !== px ? px : null
    }

    function Cx(xx) {
      var px;
      qx(sx[xx]), (null === (px = Ix) || void 0 === px ? void 0 : px.name) === xx && (Ix = null)
    }

    function Hx(xx) {
      const px = (Ix ? [Ix.name] : ["welcome", "docsOverview"]).find((px => Tx(px) === xx));
      if (!px) return;
      ox(px).add(xx);
      const gx = kx[xx];
      gx && (qx(gx), Ix || lx.add(xx)), null === Tx(px) && Cx(px), dx()
    }

    function Bx(xx, px) {
      const gx = hx(xx),
        Zx = ox(xx);
      for (let Px = gx.indexOf(px) - 1; Px >= 0; Px--)
        if (Zx.has(gx[Px]) && nx(gx[Px])) return gx[Px];
      return null
    }

    function ex(xx, px) {
      return null !== Bx(xx, px)
    }

    function Xx(xx, px) {
      const gx = Bx(xx, px);
      gx && (ox(xx).delete(gx), dx())
    }

    function yx(xx) {
      Cx(xx), "welcome" === xx && hx("welcome").forEach((xx => {
        const px = kx[xx];
        px && qx(px)
      })), dx()
    }

    function Dx(xx) {
      Ix = {
        name: xx,
        stepsDone: new Set
      }, dx()
    }

    function Jx() {
      (Ix || 0 !== Nx.size || 0 !== lx.size) && (Ix = null, Nx.clear(), lx.clear(), dx())
    }

    function Qx(xx, px) {
      const gx = px ? xx : wx === xx ? null : wx;
      gx !== wx && (wx = gx, dx())
    }

    function Kx(xx, px) {
      cx.has(xx) === px && (px ? cx.delete(xx) : cx.add(xx), dx())
    }

    function Wx(xx) {
      return vx.add(xx), () => {
        vx.delete(xx)
      }
    }
  },
  42237: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);