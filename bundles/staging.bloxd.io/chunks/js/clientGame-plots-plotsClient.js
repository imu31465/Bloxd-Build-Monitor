export const id = 29;
export const ids = [29];
export const modules = {
  37310: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Ax,
      f: () => Rx,
      j: () => tx,
      l: () => Zx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(89),
      ox = Hx(1676),
      fx = Hx(1772),
      cx = Hx(1670),
      Tx = Hx(1497),
      px = Hx(1391),
      hx = Hx(37319),
      Px = Hx(1482);

    function Zx(xx) {
      const [Ex, Hx] = (0, vx.useState)((() => (0, hx.l)(xx)));
      return (0, vx.useEffect)((() => (Hx((0, hx.l)(xx)), (0, hx.D)((() => {
        Hx((0, hx.l)(xx))
      })))), [xx]), Ex
    }

    function jx(xx, Ex) {
      "function" === typeof xx ? xx(Ex) : xx && (xx.current = Ex)
    }

    function Yx(xx) {
      let {
        tutorial: Ex,
        step: Hx,
        enabled: Kx = !0
      } = xx;
      const rx = Zx(Ex);
      return Kx && rx === Hx
    }

    function Sx(xx, Ex) {
      const Hx = (0, hx.o)(xx),
        Kx = Hx.indexOf(Ex);
      return !Hx.slice(Kx + 1).some((Ex => (0, hx.r)(xx, Ex)))
    }

    function dx(xx, Ex, Hx, Kx) {
      let {
        tutorial: rx,
        step: vx,
        waitForClick: Bx = !1,
        onPrevious: ox
      } = xx;
      const fx = Ex && (0, hx.q)(rx, vx),
        cx = Ex && !Sx(rx, vx),
        px = Bx ? Kx : Hx;
      let Px = null;
      fx ? Px = () => {
        null === ox || void 0 === ox || ox(), (0, hx.p)(rx, vx)
      } : cx && (Px = () => {
        (0, hx.j)(rx)
      }), (0, Tx.t)("popup", null !== px && void 0 !== px ? px : Hx, Px, Ex && null !== px, null, fx ? void 0 : "controller:menusSkipTutorial")
    }

    function Gx(xx) {
      let {
        tutorial: Ex,
        step: Hx,
        text: Kx,
        waitForClick: rx = !1,
        onPrevious: vx
      } = xx;
      const {
        t: Bx
      } = (0, px.J)(), ox = Sx(Ex, Hx);
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, Px.jsx)("div", {
          className: "TutorialStepText",
          children: Kx
        }), (0, Px.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, hx.q)(Ex, Hx) && (0, Px.jsx)(fx.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === vx || void 0 === vx || vx(), (0, hx.p)(Ex, Hx)
            },
            children: Bx("tutorial:back")
          }), !rx && (0, Px.jsx)(fx.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hx.e)(Hx)
            },
            padDefaultFocus: !0,
            children: Bx(ox ? "tutorial:done" : "tutorial:next")
          }), !ox && (0, Px.jsx)(fx.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hx.j)(Ex)
            },
            children: Bx("tutorial:skip")
          })]
        })]
      })
    }
    const ux = 6;

    function ax(xx) {
      let {
        rect: Ex,
        margin: Hx
      } = xx;
      const Kx = Math.max(0, Ex.top - Hx),
        rx = Ex.bottom + Hx,
        vx = Math.max(0, Ex.left - Hx),
        Bx = Ex.right + Hx;
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Kx
          }
        }), (0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rx,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kx,
            left: 0,
            width: vx,
            height: rx - Kx
          }
        }), (0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kx,
            left: Bx,
            right: 0,
            height: rx - Kx
          }
        })]
      })
    }

    function Rx(xx) {
      let {
        target: Ex,
        placement: Hx,
        boxRef: Kx,
        className: fx,
        spotlight: Tx = !0,
        spotlightMargin: px = ux,
        children: hx
      } = xx;
      const {
        getArrowProps: Zx,
        getTooltipProps: jx,
        setTooltipRef: Yx,
        setTriggerRef: Sx,
        update: dx
      } = (0, ox.c)({
        placement: Hx,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, px]
      });
      (0, vx.useLayoutEffect)((() => {
        Sx(Ex)
      }), [Ex, Sx]);
      const Gx = function(xx, Ex) {
        const [Hx, Kx] = (0, vx.useState)(null);
        return (0, vx.useEffect)((() => {
          if (!Ex || !xx) return void Kx(null);
          let Hx = 0,
            rx = null;
          const vx = () => {
            const Ex = xx.getBoundingClientRect();
            rx && Ex.left === rx.left && Ex.top === rx.top && Ex.width === rx.width && Ex.height === rx.height || (rx = Ex, Kx(Ex)), Hx = requestAnimationFrame(vx)
          };
          return vx(), () => {
            cancelAnimationFrame(Hx)
          }
        }), [xx, Ex]), Hx
      }(Ex, Tx);
      (0, vx.useEffect)((() => {
        null === dx || void 0 === dx || dx()
      }), [Gx, dx]), (0, vx.useEffect)((() => {
        if (Tx || !Ex || !dx) return;
        const xx = new ResizeObserver((() => {
          dx()
        }));
        return xx.observe(Ex), Ex.parentElement && xx.observe(Ex.parentElement), () => {
          xx.disconnect()
        }
      }), [Ex, Tx, dx]), (0, vx.useEffect)((() => {
        Tx && (null === Ex || void 0 === Ex || Ex.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Ex, Tx]);
      const Rx = (0, vx.useCallback)((xx => {
        Yx(xx), Kx && (Kx.current = xx)
      }), [Yx, Kx]);
      return (0, Bx.createPortal)((0, Px.jsxs)(Px.Fragment, {
        children: [Gx && (0, Px.jsx)(ax, {
          rect: Gx,
          margin: px
        }), (0, Px.jsxs)("div", {
          ref: Rx,
          ...jx({
            className: rx()("tooltip-container SmallTextLight TutorialStep", fx)
          }),
          children: [hx, (0, Px.jsx)("div", {
            ...Zx({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, cx.l)())
    }
    const tx = (0, vx.forwardRef)((function(xx, Ex) {
      let {
        placement: Hx = "right",
        children: Kx,
        ...rx
      } = xx;
      const Bx = Yx(rx),
        ox = (0, vx.useRef)(null),
        fx = (0, vx.useRef)(null);
      dx(rx, Bx, ox, fx);
      const [cx, Tx] = (0, vx.useState)(null), px = Kx.ref, hx = (0, vx.useCallback)((xx => {
        fx.current = xx, Tx(xx), jx(Ex, xx), jx(px, xx)
      }), [Ex, px]);
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, vx.cloneElement)(Kx, {
          ref: hx
        }), Bx && (0, Px.jsx)(Rx, {
          target: cx,
          placement: Hx,
          boxRef: ox,
          children: (0, Px.jsx)(Gx, {
            ...rx
          })
        })]
      })
    }));

    function Ax(xx) {
      const Ex = Yx(xx),
        Hx = (0, vx.useRef)(null);
      return dx(xx, Ex, Hx, null), Ex ? (0, Bx.createPortal)((0, Px.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Px.jsx)("div", {
          ref: Hx,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Px.jsx)(Gx, {
            ...xx
          })
        })
      }), (0, cx.l)()) : null
    }
  },
  64643: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      g: () => fx,
      i: () => Bx,
      j: () => cx,
      l: () => Tx
    });
    var Kx = Hx(64645),
      rx = Hx(64141);
    const vx = .35,
      Bx = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      ox = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      fx = [.95, .2, .15];
    class cx {
      constructor() {
        this.groups = []
      }
      add(xx, Ex, Hx, rx, vx) {
        let Bx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Kx.d;
        for (const Kx of this.groups)
          if (hx(Kx, rx, vx)) return Kx.cells.push(xx, Ex, Hx), void Kx.boxes.push(Bx);
        this.groups.push({
          rgb: rx,
          look: vx,
          cells: [xx, Ex, Hx],
          boxes: [Bx]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Tx {
      constructor(xx) {
        this.api = xx, this.shown = []
      }
      show(xx) {
        const Ex = [];
        for (const Hx of xx) {
          const xx = this.shown.findIndex((xx => {
            let {
              group: Ex
            } = xx;
            return hx(Ex, Hx.rgb, Hx.look) && Px(Ex, Hx)
          })); - 1 === xx ? Ex.push(this.build(Hx)) : (Ex.push(this.shown[xx]), this.shown.splice(xx, 1))
        }
        this.dispose(), this.shown = Ex
      }
      dispose() {
        for (const {
            meshes: xx
          }
          of this.shown)
          for (const Ex of xx) this.api.disposeGameMesh(Ex);
        this.shown = []
      }
      build(xx) {
        const {
          rgb: Ex,
          look: Hx,
          boxes: Kx
        } = xx, Bx = [Ex[0] + (1 - Ex[0]) * vx, Ex[1] + (1 - Ex[1]) * vx, Ex[2] + (1 - Ex[2]) * vx], ox = [this.buildMesh(xx.cells, Ex, Hx.alpha, ((xx, Ex, rx, vx) => {
          px(xx, Ex, rx, Kx[vx], Hx.size, !1)
        })), this.buildMesh(xx.cells, Bx, Hx.alpha, ((xx, Ex, rx, vx) => {
          px(xx, Ex, rx, Kx[vx], Hx.size, !0)
        }))];
        return Hx.crossed && ox.push(this.buildMesh(xx.cells, Ex, .9, ((xx, Ex, Kx) => {
          (0, rx.l)(xx, Ex, Kx, Hx.size + .01, .12)
        }))), {
          group: xx,
          meshes: ox
        }
      }
      buildMesh(xx, Ex, Hx, Kx) {
        const rx = [xx[0], xx[1], xx[2]],
          vx = [],
          Bx = [];
        for (let ox = 0; ox < xx.length; ox += 3) Kx(vx, Bx, [xx[ox] - rx[0] + .5, xx[ox + 1] - rx[1] + .5, xx[ox + 2] - rx[2] + .5], ox / 3);
        return this.api.createGameMesh({
          positions: vx,
          indices: Bx
        }, {
          rgb: [Ex[0], Ex[1], Ex[2]],
          alpha: Hx
        }, rx)
      }
    }

    function px(xx, Ex, Hx, Kx, vx, Bx) {
      for (let ox = 0; ox < Kx.length; ox += 6) {
        const fx = [0, 0, 0],
          cx = [0, 0, 0];
        for (let xx = 0; xx < 3; xx++) fx[xx] = Hx[xx] + ((Kx[ox + xx] + Kx[ox + xx + 3]) / 2 - .5) * vx, cx[xx] = (Kx[ox + xx + 3] - Kx[ox + xx]) * vx;
        (0, rx.f)(xx, Ex, fx, cx, Bx)
      }
    }

    function hx(xx, Ex, Hx) {
      return xx.rgb[0] === Ex[0] && xx.rgb[1] === Ex[1] && xx.rgb[2] === Ex[2] && xx.look === Hx
    }

    function Px(xx, Ex) {
      if (xx.cells.length !== Ex.cells.length) return !1;
      for (let Hx = 0; Hx < xx.cells.length; Hx++)
        if (xx.cells[Hx] !== Ex.cells[Hx]) return !1;
      return xx.boxes.every(((xx, Hx) => xx === Ex.boxes[Hx]))
    }
  },
  64647: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => ZK
    });
    const Kx = [0, 90, 180, 270],
      rx = "plotsBlueprintRequest";
    var vx = Hx(76),
      Bx = Hx(4058),
      ox = Hx(25),
      fx = Hx(1766),
      cx = Hx(2407),
      Tx = Hx(1391),
      px = Hx(1311),
      hx = Hx.n(px),
      Px = Hx(1987),
      Zx = Hx(41114),
      jx = Hx(40687),
      Yx = Hx(1700),
      Sx = Hx(2557),
      dx = Hx(2398),
      Gx = Hx(5873),
      ux = Hx(2185);

    function ax() {}
    const Rx = (0, vx.createContext)({
      hint: null,
      journalRef: ax,
      placementCardRef: ax,
      buildRef: ax
    });
    var tx = Hx(30);
    const Ax = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      bx = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      Qx = ["small", "medium", "large"].flatMap((xx => Ax.flat().filter((Ex => bx[Ex].tier === xx))));

    function nx(xx) {
      return bx[xx]
    }
    const wx = new Map(Ax.flatMap((xx => xx.slice(1).map(((Ex, Hx) => [Ex, xx[Hx]])))));

    function Dx(xx) {
      var Ex;
      return null !== (Ex = wx.get(xx)) && void 0 !== Ex ? Ex : null
    }
    const Fx = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function Xx(xx, Ex) {
      const Hx = new Set(xx),
        Kx = function(xx) {
          const Ex = new Set(xx);
          return new Set(Qx.filter((xx => {
            const Hx = Dx(xx);
            return null === Hx || Ex.has(Hx)
          })))
        }(Hx);
      return Qx.map((xx => {
        const rx = xx === Ex;
        if (Hx.has(xx)) return {
          id: xx,
          active: rx,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const vx = Fx[xx],
          Bx = void 0 === vx || vx.firstBuild && Hx.size > 0 ? null : vx.key;
        return Kx.has(xx) ? {
          id: xx,
          active: rx,
          note: Bx,
          state: "open",
          unlockedBy: null
        } : {
          id: xx,
          active: rx,
          note: Bx,
          state: "locked",
          unlockedBy: Dx(xx)
        }
      }))
    }
    const qx = "plotsJournalChanged";
    class gx {
      constructor(xx, Ex) {
        this.api = xx, this.placement = Ex, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Dp(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = xx => {
          this.placement.start(xx), (0, Bx.n)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(rx, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Lp(xx) {
        let [, Ex, Hx] = xx;
        this.pages = Xx(Ex, Hx), tx.l.ap(qx, this.pages, !0)
      }
      openFromServer(xx) {
        let [, Ex] = xx;
        this.openRequested = Ex, this.zp()
      }
      zp() {
        const xx = this.openRequested;
        null === xx || ox.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Px.r)() || (0, ux.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = xx, (0, Bx.D)()))
      }
      Dp(xx) {
        this.reported.has(xx) || (this.reported.add(xx), this.api.sendMessageToServer(rx, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: xx
        }))
      }
    }
    var Vx = Hx(1482);
    const Ix = "KeyJ";

    function lx(xx) {
      let {
        journal: Ex
      } = xx;
      const Hx = (0, fx.j)(qx, Ex.getPages()),
        {
          isTouchScreen: Kx
        } = (0, ox.j)(["isTouchScreen"]),
        {
          t: rx
        } = (0, Tx.J)(),
        cx = (0, vx.useContext)(Rx),
        px = null !== Hx;
      return (0, vx.useEffect)((() => px ? (0, Zx.c)(Ix) : void 0), [px]), (0, Gx.c)((xx => px && xx.code === Ix && !xx.repeat && !(0, ux.isTypingInInput)()), (xx => {
        (0, Px.R)(xx, !0, Bx.D)
      })), null === Hx ? null : (0, Vx.jsx)(jx.g, {
        placement: "topRight",
        children: (0, Vx.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Vx.jsxs)("button", {
            ref: cx.journalRef,
            type: "button",
            className: hx()("PlotsJournalButton SmallTextBold", {
              Touch: Kx
            }),
            onClick: Bx.D,
            children: [(0, Vx.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Vx.jsx)(Sx.e, {
                itemName: "Book",
                amount: 0
              })
            }), rx("plotsGame:journalButton"), !Kx && (0, Vx.jsx)(dx.c, {
              className: "PlotsJournalButtonKey",
              keyCode: Ix
            }), "openJournal" === cx.hint && (0, Vx.jsx)(Yx.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var yx = Hx(12047);
    const Ux = [0, 90, 180, 270],
      kx = /^(meta\|rot\d)\|([lrud]+)$/,
      Mx = "nesw",
      Jx = /^meta\|([nesw]*)\|?(Stacked)?$/,
      ex = function(xx) {
        const Ex = new WeakMap;
        return (Hx, Kx) => {
          let rx = Ex.get(Hx);
          return void 0 === rx && (rx = xx(Hx, Kx), Ex.set(Hx, rx)), rx
        }
      }((xx => new mx(xx)));
    class mx {
      constructor(xx) {
        this.blockMetadata = xx, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Ex = new Set(Object.keys(xx).map((Ex => xx[Ex].id)));
        Ex.add(0), this.maxBlockId = Math.max(...Ex)
      }
      static
      for (xx) {
        return ex(xx)
      }
      getBlockIdMapping(xx, Ex) {
        const Hx = this.getBlockIdMappingKey(xx, Ex);
        let Kx = this.blockIdMappings.get(Hx);
        return void 0 === Kx && Ux.includes(xx) && (Kx = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, xx, Ex), this.blockIdMappings.set(Hx, Kx)), Kx
      }
      turnBlockId(xx, Ex, Hx) {
        return this.mapBlockId(this.blockMetadata[xx], Ex, this.getRotationMapping(Ex, Hx), Hx)
      }
      getBlockIdMappingKey(xx, Ex) {
        return `r${xx}|m${Number(Ex)}`
      }
      createBlockIdMapping(xx, Ex, Hx, Kx) {
        const rx = new Uint16Array(Ex + 1),
          vx = this.getRotationMapping(Hx, Kx);
        for (const Bx in xx) {
          const Ex = xx[Bx];
          rx[Ex.id] = this.mapBlockId(Ex, Hx, vx, Kx)
        }
        return rx
      }
      getRotationMapping(xx, Ex) {
        const Hx = Math.round(xx / 90),
          Kx = new Uint8Array(4);
        for (let rx = 0; rx < 4; rx++) Kx[rx] = (4 + rx - Hx) % 4;
        if (Ex) {
          let xx = Kx[0];
          Kx[0] = Kx[1], Kx[1] = xx, xx = Kx[2], Kx[2] = Kx[3], Kx[3] = xx
        }
        return Kx
      }
      mapBlockId(xx, Ex, Hx, Kx) {
        var rx;
        const {
          blockMetadata: vx
        } = this, Bx = Math.round(Ex / 90), {
          id: ox,
          meta: fx
        } = xx, {
          rot: cx,
          rootName: Tx,
          metaStr: px
        } = fx;
        let hx;
        const [, Px, Zx] = null !== (rx = Jx.exec(px)) && void 0 !== rx ? rx : [];
        if (void 0 !== Px) {
          var jx, Yx;
          hx = null !== (jx = null === (Yx = vx[`${Tx}|meta|${[Mx.split("").filter(((xx,Ex)=>Px.split("").some((xx=>{const Hx=Mx.indexOf(xx);return((Kx?3-Hx:Hx)+Bx)%4===Ex})))).join(""),Zx].filter(Boolean).join("|")}`]) || void 0 === Yx ? void 0 : Yx.id) && void 0 !== jx ? jx : ox
        } else if (null === cx) hx = ox;
        else {
          var Sx, dx;
          const xx = Hx[cx - 1] + 1;
          let Ex = px.replace(`rot${cx}`, `rot${xx}`);
          Kx && fx.stairsCorner && (Ex = Ex.replace(/(Left|Right)$/, (xx => "Left" === xx ? "Right" : "Left"))), Kx && "Chest" === Tx && (Ex = Ex.replace(/\|(left|right)$/, ((xx, Ex) => "left" === Ex ? "|right" : "|left")));
          const rx = kx.exec(Ex);
          if (Kx && null !== rx) {
            const xx = "lrud".split("").filter((xx => rx[2].includes("l" === xx ? "r" : "r" === xx ? "l" : xx)));
            Ex = `${rx[1]}|${xx.join("")}`
          }
          const Bx = `${Tx}|${Ex}`;
          if (hx = null !== (Sx = null === (dx = vx[Bx]) || void 0 === dx ? void 0 : dx.id) && void 0 !== Sx ? Sx : null, null === hx) {
            const xx = vx[Tx];
            hx = xx.rootMetaDesc === Bx ? xx.id : ox
          }
        }
        return hx
      }
    }

    function Lx(xx, Ex, Hx) {
      let {
        xRotationMappedOrigin: Kx,
        shouldSwapXZ: rx
      } = Hx;
      const vx = rx ? Ex : xx;
      return null === Kx ? vx : Kx - vx
    }

    function Ox(xx, Ex, Hx) {
      let {
        zRotationMappedOrigin: Kx,
        shouldSwapXZ: rx
      } = Hx;
      const vx = rx ? xx : Ex;
      return null === Kx ? vx : Kx - vx
    }
    const Wx = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      ix = new Map;

    function zx(xx, Ex) {
      const Hx = `${xx}|${Ex}`;
      let Kx = ix.get(Hx);
      if (void 0 === Kx) {
        const {
          size: rx,
          palette: vx,
          layers: Bx
        } = Wx[xx], ox = 90 === Ex || 270 === Ex, [fx, cx] = ox ? [rx[2], rx[0]] : [rx[0], rx[2]], Tx = function(xx, Ex, Hx) {
          let Kx = null,
            rx = null,
            vx = !1;
          switch (xx) {
            case 0:
              break;
            case 90:
              Kx = Ex - 1, vx = !0;
              break;
            case 180:
              Kx = Ex - 1, rx = Hx - 1;
              break;
            case 270:
              rx = Hx - 1, vx = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${xx}`)
          }
          return {
            xRotationMappedOrigin: Kx,
            zRotationMappedOrigin: rx,
            shouldSwapXZ: vx
          }
        }(Ex, fx, cx), px = mx.for(yx.h), hx = vx.map((xx => (0, yx.e)(px.turnBlockId((0, yx.l)(xx), Ex, !1)))), Px = [];
        Bx.forEach(((xx, Ex) => {
          xx.split(" ").forEach(((xx, Hx) => {
            for (let Kx = 0; Kx < xx.length; Kx++)
              if ("." !== xx[Kx]) {
                const rx = [Lx(Kx, Hx, Tx), Ex, Ox(Kx, Hx, Tx)];
                Px.push({
                  offset: rx,
                  block: hx[xx.charCodeAt(Kx) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Kx = {
          size: [fx, rx[1], cx],
          cells: Px
        }, ix.set(Hx, Kx)
      }
      return Kx
    }
    const Nx = "plotsBuildProgressChanged",
      Cx = new Map;

    function sx(xx, Ex, Hx) {
      let Kx = 0,
        rx = 0;
      return function(xx) {
        let Ex = Cx.get(xx);
        if (void 0 === Ex) {
          const Kx = [];
          for (const {
              offset: Ex
            }
            of zx(xx, 0).cells) {
            var Hx;
            Kx[Ex[1]] = (null !== (Hx = Kx[Ex[1]]) && void 0 !== Hx ? Hx : 0) + 1
          }
          Ex = Kx, Cx.set(xx, Ex)
        }
        return Ex
      }(xx).forEach(((xx, Hx) => {
        Kx += xx, Hx > Ex && (rx += xx)
      })), {
        id: xx,
        filled: Kx - rx - Hx,
        total: Kx
      }
    }
    class xE {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(xx) {
        this.shown = xx, this.topOpen = 0, null === xx && this.ap(null)
      }
      update(xx, Ex, Hx) {
        const Kx = this.shown;
        null !== Kx && (xx >= Ex && (this.topOpen = Hx), this.ap(sx(Kx.id, Ex - Kx.y, xx >= Ex ? Hx : this.topOpen + Hx)))
      }
      ap(xx) {
        const Ex = this.progress;
        (null === xx || void 0 === xx ? void 0 : xx.id) === (null === Ex || void 0 === Ex ? void 0 : Ex.id) && (null === xx || void 0 === xx ? void 0 : xx.filled) === (null === Ex || void 0 === Ex ? void 0 : Ex.filled) && (null === xx || void 0 === xx ? void 0 : xx.total) === (null === Ex || void 0 === Ex ? void 0 : Ex.total) || (this.progress = xx, tx.l.ap(Nx, xx, !0))
      }
    }
    const EE = "plotsPlotChanged",
      HE = "plotsGuideChanged",
      KE = "plotsGuideDone";
    class rE {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(xx) {
        this.plot = xx, tx.l.ap(EE, xx, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(xx) {
        this.guide = xx, tx.l.ap(HE, xx, !0)
      }
      receiveGuideDone() {
        tx.l.ap(KE, void 0, !0)
      }
    }
    var vE = Hx(1497),
      BE = Hx(64578),
      oE = Hx(37310),
      fE = Hx(1803);

    function cE(xx) {
      let {
        onSkip: Ex,
        className: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tx.J)();
      return (0, Vx.jsx)("button", {
        type: "button",
        className: hx()("PlotsGuideSkipButton", Hx),
        ...(0, fE.f)(Ex, "pointerup"),
        children: Kx("tutorial:skip")
      })
    }

    function TE(xx) {
      let {
        target: Ex,
        placement: Hx,
        spotlight: Kx = null,
        children: rx
      } = xx;
      const {
        t: Bx
      } = (0, Tx.J)(), ox = (0, vx.useRef)(Ex);
      return ox.current = Ex, (0, vE.t)("popup", ox, null === Kx ? null : Kx.onSkip, null !== Kx, null, "controller:menusSkipTutorial"), (0, Vx.jsxs)(oE.f, {
        target: Ex,
        placement: Hx,
        className: hx()("PlotsGuideBubble", {
          Passive: null === Kx
        }),
        spotlight: null !== Kx,
        spotlightMargin: 30,
        children: [(0, Vx.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Vx.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: BE,
            alt: "",
            draggable: !1
          }), (0, Vx.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Bx("plotsGame:maverickName")
          }), null !== Kx && (0, Vx.jsx)(cE, {
            onSkip: Kx.onSkip
          })]
        }), (0, Vx.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: rx
        })]
      })
    }

    function pE(xx) {
      let {
        className: Ex,
        icon: Hx,
        title: Kx,
        children: rx
      } = xx;
      return (0, Vx.jsxs)("div", {
        className: hx()("PlotsCard", Ex),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Vx.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Vx.jsx)(Yx.c, {
            name: Hx
          })
        }), (0, Vx.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Vx.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Kx
          }), rx]
        })]
      })
    }

    function hE(xx) {
      let {
        progress: Ex,
        goal: Hx
      } = xx;
      const Kx = Math.min(Ex, Hx);
      return (0, Vx.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Vx.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Hx,
          "aria-valuenow": Kx,
          children: (0, Vx.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Kx/Hx})`
            }
          })
        }), (0, Vx.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Kx, "/", Hx]
        })]
      })
    }

    function PE(xx) {
      let {
        progress: Ex,
        guide: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Tx.J)(), {
        isTouchScreen: rx
      } = (0, ox.j)(["isTouchScreen"]), vx = Ex.filled < 5;
      return (0, Vx.jsxs)(Vx.Fragment, {
        children: [(vx || Ex.total - Ex.filled <= 5) && (0, Vx.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Vx.jsx)("div", {
            ref: Hx.bindHand,
            className: "PlotsGuideHand",
            children: (0, Vx.jsx)(Yx.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Vx.jsx)(jx.g, {
          placement: "bottom",
          children: (0, Vx.jsxs)(pE, {
            icon: "hammer",
            title: Kx(nx(Ex.id).displayName.translationKey),
            children: [vx && (0, Vx.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: rx ? Kx("plotsGame:guideBuildTouch") : ZE(Kx)
            }), (0, Vx.jsx)(hE, {
              progress: Ex.filled,
              goal: Ex.total
            })]
          })
        })]
      })
    }

    function ZE(xx) {
      const Ex = cx.v["alt-fire"][0];
      return "Mouse3" === Ex ? xx("plotsGame:guideBuildRightClick") : xx("plotsGame:guideBuildKeys", {
        key: (0, cx.l)(Ex)
      })
    }

    function jE() {
      return (0, Vx.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Vx.jsx)(Yx.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var YE = Hx(1513),
      SE = Hx(4921),
      dE = Hx(44395),
      GE = Hx(43483),
      uE = Hx(43255),
      aE = Hx(40932),
      RE = Hx(12090),
      tE = Hx(12104),
      AE = Hx(468),
      bE = Hx(43160);
    const QE = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      nE = [...aE.b.blockRemoveActionRoots, ...uE.d, ...RE.h, "Board", "Code Block", "Custom Lobby Block"],
      wE = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let DE = null;

    function FE() {
      return DE ??= function() {
        const xx = XE(),
          Ex = Math.max(...xx.map((xx => yx.h[xx].id))) + 1,
          Hx = new Int32Array(Ex),
          Kx = new Int32Array(Ex),
          rx = new Uint8Array(Ex).fill(1),
          vx = new Uint8Array(Ex),
          Bx = new Uint8Array(Ex),
          ox = new Array(Ex).fill("Air"),
          fx = new Map,
          cx = xx => {
            let Ex = fx.get(xx);
            return void 0 === Ex && (Ex = fx.size + 1, fx.set(xx, Ex)), Ex
          },
          Tx = new Set(nE);
        for (const hx of xx) {
          var px;
          const {
            id: xx,
            meta: Ex,
            altActionable: fx,
            canBePlacedOver: Px
          } = yx.h[hx];
          Hx[xx] = cx(qE(hx));
          const Zx = Ex.stairsCorner;
          if (null === Zx) Kx[xx] = Hx[xx];
          else {
            const Hx = Zx.endsWith("Right");
            Kx[xx] = cx(`${Ex.rootName}|rot${Hx?Ex.rot%4+1:Ex.rot}|${Ex.halfblockPlacement}|${Zx.replace("Right","Left")}`)
          }
          rx[xx] = Px ? 1 : 0, vx[xx] = fx || null !== Ex.open || hx in bE.e || Tx.has(Ex.rootName) || void 0 !== (0, uE.e)(Ex.rootName) ? 1 : 0;
          const {
            rootName: jx
          } = Ex;
          Bx[xx] = null !== Ex.open || uE.d.includes(jx) || jx.includes("Bookshelf") || jx.includes("Mailbox") ? 1 : 0, ox[xx] = null !== (px = (0, GE.f)(xx)) && void 0 !== px ? px : jx
        }
        return {
          kinds: Hx,
          shapes: Kx,
          empty: rx,
          inUse: vx,
          ownAltActionMessage: Bx,
          placingItems: ox
        }
      }(), DE
    }

    function XE() {
      return Object.keys(yx.h).filter((xx => yx.h[xx].name === xx))
    }

    function qE(xx) {
      var Ex;
      const Hx = yx.h[xx],
        {
          rootName: Kx,
          rot: rx
        } = Hx.meta,
        [, ...vx] = (null !== (Ex = Hx.rootMetaDesc) && void 0 !== Ex ? Ex : xx).split("|"),
        Bx = vx.filter((xx => !("meta" === xx || wE.test(xx) || (0, tE.v)(Hx) && /^[nesw]+$/.test(xx) || "single" === xx && !0 === yx.h[Kx].connectedTexture || RE.h.includes(Kx) && /^[lrud]+$/.test(xx) || AE.y.includes(Kx) && /^(left|right)$/.test(xx))));
      return [Kx, ...Bx].map((xx => "fenceGate" === Hx.model && xx === `rot${rx}` ? "rot" + ((rx - 1) % 2 + 1) : xx)).join("|")
    }

    function gE(xx, Ex) {
      const {
        kinds: Hx,
        shapes: Kx
      } = FE();
      return Hx[xx] === Hx[Ex] || Kx[xx] === Kx[Ex]
    }

    function VE(xx) {
      return 1 === FE().empty[xx]
    }

    function IE(xx) {
      return FE().placingItems[xx]
    }

    function lE(xx) {
      return QE.get(yx.h[xx].meta.rootName)
    }
    var yE = Hx(64645),
      UE = Hx(873);
    class kE {
      constructor(xx) {
        this.api = xx, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(xx) {
        const Ex = UE.f.lp;
        this.chunks = [];
        for (let Hx = 0; Hx < xx.length; Hx += 3) {
          const Kx = Math.floor(xx[Hx] / Ex),
            rx = Math.floor(xx[Hx + 1] / Ex),
            vx = Math.floor(xx[Hx + 2] / Ex);
          this.watches(Kx, rx, vx) || this.chunks.push(Kx, rx, vx)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const xx = performance.now();
        if (xx - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = xx;
        let Ex = !1;
        for (let Hx = 0; Hx < this.chunks.length; Hx += 3) {
          const xx = this.api.getChunkVersion(this.chunks[Hx], this.chunks[Hx + 1], this.chunks[Hx + 2]);
          this.versions[Hx / 3] !== xx && (this.versions[Hx / 3] = xx, Ex = !0)
        }
        return Ex
      }
      watches(xx, Ex, Hx) {
        for (let Kx = 0; Kx < this.chunks.length; Kx += 3)
          if (this.chunks[Kx] === xx && this.chunks[Kx + 1] === Ex && this.chunks[Kx + 2] === Hx) return !0;
        return !1
      }
    }
    var ME = Hx(64643);

    function JE(xx, Ex, Hx, Kx, rx) {
      if (!xx.isBlockInLoadedChunk(Ex, Kx - 6, Hx) || !xx.isBlockInLoadedChunk(Ex, Kx + 6 + rx, Hx) || !xx.canModifyBlockAt(Ex, Kx, Hx)) return NaN;
      let vx = Kx - 1;
      if (0 !== xx.getBlockId(Ex, vx, Hx)) {
        for (; vx < Kx + 6 && 0 !== xx.getBlockId(Ex, vx + 1, Hx);) vx++;
        return vx
      }
      for (; vx > Kx - 6;)
        if (vx--, 0 !== xx.getBlockId(Ex, vx, Hx)) return vx;
      return NaN
    }

    function eE(xx, Ex, Hx, Kx, rx) {
      let vx = 0;
      for (let Bx = Kx + 1; Bx <= Kx + rx; Bx++) 0 !== xx.getBlockId(Ex, Bx, Hx) && vx++;
      return vx
    }

    function mE(xx) {
      const Ex = new Map;
      for (const Bx of xx) {
        var Hx;
        if (Number.isNaN(Bx)) return null;
        Ex.set(Bx, (null !== (Hx = Ex.get(Bx)) && void 0 !== Hx ? Hx : 0) + 1)
      }
      let Kx = NaN,
        rx = 0;
      for (const [Bx, ox] of Ex)(ox > rx || ox === rx && Bx < Kx) && (Kx = Bx, rx = ox);
      let vx = 0;
      for (const Bx of xx) vx += Math.abs(Bx - Kx);
      return vx
    }

    function LE(xx, Ex, Hx, Kx) {
      const {
        eye: rx,
        forward: vx,
        tanHalfFovX: Bx,
        tanHalfFovY: ox
      } = xx, [fx, cx] = function(xx) {
        let [Ex, Hx, Kx] = xx;
        const rx = Math.hypot(Ex, Kx),
          [vx, Bx] = [Kx / rx, -Ex / rx];
        return [
          [vx, 0, Bx],
          [Hx * Bx, Kx * vx - Ex * Bx, -Hx * vx]
        ]
      }(vx), [Tx, px] = [Ex * Bx, Hx * ox], hx = vx[0] + Tx * fx[0] + px * cx[0], Px = vx[1] + px * cx[1], Zx = vx[2] + Tx * fx[2] + px * cx[2], jx = (Kx - rx[1]) / Px;
      return jx > 0 && jx < 1 / 0 ? [rx[0] + jx * hx, rx[2] + jx * Zx] : null
    }
    const OE = "plotsBlueprintPlacementChanged",
      WE = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class iE {
      constructor(xx, Ex) {
        this.api = xx, this.localPlayerId = Ex, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = xx => {
          var Ex, Hx, Kx, vx;
          const Bx = null !== (Ex = null === (Hx = this.placing) || void 0 === Hx ? void 0 : Hx.rotation) && void 0 !== Ex ? Ex : 0,
            {
              size: ox
            } = zx(xx, Bx),
            fx = this.api.kG(this.localPlayerId),
            [cx, Tx] = null !== (Kx = null !== (vx = function(xx, Ex, Hx, Kx) {
              const [rx, vx, Bx] = Ex, [ox, fx, cx] = [Math.floor(Hx[0]), Math.floor(Hx[1]), Math.floor(Hx[2])], Tx = 6 + Math.max(rx, Bx) / 2, [px, hx] = [Math.ceil(Tx + rx / 2), Math.ceil(Tx + Bx / 2)], [Px, Zx] = [ox - px, cx - hx], [jx, Yx] = [2 * px + 1, 2 * hx + 1], Sx = new Float64Array(jx * Yx), dx = new Uint16Array(jx * Yx);
              for (let tx = 0; tx < jx; tx++)
                for (let Ex = 0; Ex < Yx; Ex++) {
                  const Hx = JE(xx, Px + tx, Zx + Ex, fx, vx);
                  Sx[tx * Yx + Ex] = Hx, Number.isNaN(Hx) || (dx[tx * Yx + Ex] = eE(xx, Px + tx, Zx + Ex, Hx, vx))
                }
              const Gx = Math.hypot(Kx[0], Kx[2]),
                ux = [];
              let ax = null,
                Rx = 1 / 0;
              for (let tx = 0; tx + rx <= jx; tx++)
                for (let xx = 0; xx + Bx <= Yx; xx++) {
                  const [Ex, vx] = [Px + tx, Zx + xx], [fx, px] = [Ex + rx / 2 - Hx[0], vx + Bx / 2 - Hx[2]], hx = Math.hypot(fx, px);
                  if (hx > Tx || ox >= Ex - 2 && ox < Ex + rx + 2 && cx >= vx - 2 && cx < vx + Bx + 2) continue;
                  ux.length = 0;
                  let jx = 0;
                  for (let Hx = 0; Hx < rx; Hx++)
                    for (let Ex = 0; Ex < Bx; Ex++) ux.push(Sx[(tx + Hx) * Yx + xx + Ex]), jx += dx[(tx + Hx) * Yx + xx + Ex];
                  const Ax = mE(ux);
                  if (null === Ax) continue;
                  const bx = hx + 3 * (Ax + jx) + (1 - (0 === Gx ? 1 : (fx * Kx[0] + px * Kx[2]) / (hx * Gx))) / 2 * 6;
                  bx < Rx && (Rx = bx, ax = [Ex, vx])
                }
              return ax
            }(this.api, ox, fx, this.camera.forward)) && void 0 !== vx ? vx : this.cornerOnTarget(ox)) && void 0 !== Kx ? Kx : [Math.floor(fx[0]) + 2, Math.floor(fx[2])];
          this.placing = {
            id: xx,
            rotation: Bx,
            corner: [cx, this.playerLevel(), Tx],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(rx, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: xx,
            rotation: Ex,
            corner: Hx
          } = this.placing, rx = Kx[(Kx.indexOf(Ex) + 1) % Kx.length], [vx, , Bx] = zx(xx, Ex).size, [ox, , fx] = zx(xx, rx).size;
          this.moveTo(Hx[0] + Math.floor(vx / 2) - Math.floor(ox / 2), Hx[2] + Math.floor(Bx / 2) - Math.floor(fx / 2), rx)
        }, this.hoverAt = (xx, Ex) => {
          this.placing.hover = [xx, Ex], this.moveCentreTo(this.camera, xx, Ex)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (xx, Ex) => {
          const Hx = this.placing,
            {
              eye: Kx,
              forward: rx,
              tanHalfFovX: vx,
              tanHalfFovY: Bx
            } = this.camera,
            ox = {
              eye: [Kx[0], Kx[1], Kx[2]],
              forward: [rx[0], rx[1], rx[2]],
              tanHalfFovX: vx,
              tanHalfFovY: Bx
            },
            fx = Hx.corner[1],
            cx = LE(ox, xx, Ex, fx);
          Hx.hover = null, Hx.drag = cx && {
            view: ox,
            ground: cx,
            corner: [Hx.corner[0], Hx.corner[2]],
            level: fx
          }
        }, this.dragTo = (xx, Ex) => {
          const Hx = this.placing.drag,
            Kx = Hx && LE(Hx.view, xx, Ex, Hx.level);
          null !== Hx && null !== Kx && this.moveTo(Hx.corner[0] + Math.round(Kx[0] - Hx.ground[0]), Hx.corner[1] + Math.round(Kx[1] - Hx.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const xx = this.view;
          xx.waiting || (xx.blocked ? this.ap({
            ...xx,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const xx = this.placing,
            {
              id: Ex,
              rotation: Hx,
              corner: Kx
            } = xx;
          this.api.sendMessageToServer(rx, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: Ex,
            plotsCornerX: Kx[0],
            plotsCornerY: Kx[1],
            plotsCornerZ: Kx[2],
            plotsRotation: Hx
          }), xx.sent = {
            atMs: performance.now(),
            corner: [...Kx],
            rotation: Hx,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(rx, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new kE(xx), this.meshes = new ME.l(xx)
      }
      getView() {
        return this.view
      }
      zp() {
        const xx = this.placing;
        null !== xx && (null !== xx.sent && !xx.sent.timedOut && performance.now() - xx.sent.atMs > dE.c ? (xx.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(xx) || this.chunkWatch.changed() || this.view.settled !== zE(xx, this.view.blocked)) && this.update())
      }
      afterRender(xx) {
        ! function(xx, Ex) {
          for (let Hx = 0; Hx < 3; Hx++) Ex.eye[Hx] = xx.cameraPosition[Hx], Ex.forward[Hx] = xx.cameraDirection[Hx];
          Ex.tanHalfFovX = xx.tanHalfFovX, Ex.tanHalfFovY = xx.tanHalfFovY
        }(xx, this.camera);
        const Ex = this.placing;
        null !== Ex && null !== Ex.hover && this.moveCentreTo(this.camera, Ex.hover[0], Ex.hover[1])
      }
      Lp(xx) {
        const Ex = this.placing;
        if (null === Ex || null === Ex.sent || "active" !== xx[0]) return;
        const {
          sent: Hx
        } = Ex, [, Kx, rx, vx, Bx, ox, fx] = xx;
        rx && Kx === Ex.id && fx === Hx.rotation && vx === Hx.corner[0] && Bx === Hx.corner[1] && ox === Hx.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(xx) {
        let [Ex, , Hx] = xx;
        const Kx = this.api.getTargetedBlock();
        if (null === Kx) return null;
        const [rx, , vx] = Kx.position;
        return [rx - Math.floor(Ex / 2), vx - Math.floor(Hx / 2)]
      }
      playerLevel() {
        var xx;
        const [Ex, Hx, Kx] = this.api.kG(this.localPlayerId);
        if (null !== (xx = this.api.getLocalPlayerMovement()) && void 0 !== xx && xx.onGround) return Math.ceil(Hx - .01);
        const [rx, vx, Bx] = [Math.floor(Ex), Math.floor(Hx), Math.floor(Kx)];
        for (let ox = vx; ox >= vx - 2; ox--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(rx, ox, Bx))) return ox + 1;
        return vx
      }
      followPlayerLevel(xx) {
        if (NE(xx)) return !1;
        const Ex = this.playerLevel();
        return Ex !== xx.corner[1] && (xx.corner[1] = Ex, !0)
      }
      moveCentreTo(xx, Ex, Hx) {
        const Kx = this.placing,
          rx = LE(xx, Ex, Hx, Kx.corner[1]);
        if (null !== rx) {
          const [xx, , Ex] = zx(Kx.id, Kx.rotation).size;
          this.moveTo(Math.round(rx[0] - xx / 2), Math.round(rx[1] - Ex / 2))
        }
      }
      moveTo(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Kx = this.placing;
        if (NE(Kx)) return;
        const [rx, vx, Bx] = Kx.corner;
        if (this.centreOnPlot(rx, Bx) && !this.centreOnPlot(xx, Ex, Hx))
          if (this.centreOnPlot(xx, Bx, Hx)) Ex = Bx;
          else {
            if (!this.centreOnPlot(rx, Ex, Hx)) return;
            xx = rx
          } xx === rx && Ex === Bx && Hx === Kx.rotation || (Kx.rotation = Hx, Kx.corner = [xx, vx, Ex], Kx.moved = !0, Kx.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Kx,
          corner: rx
        } = this.placing, [vx, , Bx] = zx(Kx, Hx).size;
        return this.api.canModifyBlockAt(xx + Math.floor(vx / 2), rx[1], Ex + Math.floor(Bx / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.ap(null)
      }
      update() {
        const {
          id: xx,
          rotation: Ex,
          corner: Hx,
          refusals: Kx
        } = this.placing, rx = new ME.j, vx = [];
        let Bx = !1,
          ox = 0;
        for (const {
            offset: px,
            block: hx
          }
          of zx(xx, Ex).cells) {
          const [xx, Ex, Kx] = [Hx[0] + px[0], Hx[1] + px[1], Hx[2] + px[2]];
          vx.push(xx, Ex, Kx);
          const fx = !this.api.canModifyBlockAt(xx, Ex, Kx),
            cx = this.api.getBlockId(xx, Ex, Kx),
            Tx = !VE(cx) && !gE(this.api.blockNameToBlockId(hx), cx);
          Bx ||= fx, ox += Tx ? 1 : 0, fx || Tx ? rx.add(xx, Ex, Kx, ME.g, ME.d) : rx.add(xx, Ex, Kx, lE(hx), WE, (0, yE.g)(hx))
        }
        this.chunkWatch.watch(vx), this.meshes.show(rx.toArray());
        const fx = this.view,
          cx = NE(this.placing),
          Tx = zE(this.placing, Bx);
        (null === fx || void 0 === fx ? void 0 : fx.id) === xx && fx.blocked === Bx && fx.toClear === ox && fx.waiting === cx && fx.refusals === Kx && fx.settled === Tx || this.ap({
          id: xx,
          blocked: Bx,
          toClear: ox,
          waiting: cx,
          refusals: Kx,
          settled: Tx
        })
      }
      ap(xx) {
        this.view = xx, tx.l.ap(OE, xx, !0)
      }
    }

    function zE(xx, Ex) {
      let {
        moved: Hx,
        stillSinceMs: Kx
      } = xx;
      return !Ex && performance.now() - Kx >= (Hx ? 1500 : 6e3)
    }

    function NE(xx) {
      let {
        sent: Ex
      } = xx;
      return null !== Ex && !Ex.timedOut
    }
    var CE = Hx(6404);
    class sE {
      constructor(xx) {
        this.placement = xx, this.press = null
      }
      down(xx) {
        if (null !== this.press) return !1;
        const {
          id: Ex,
          mouse: Hx,
          x: Kx,
          y: rx,
          atMs: vx
        } = xx;
        return this.press = {
          id: Ex,
          mouse: Hx,
          x: Kx,
          y: rx,
          atMs: vx,
          moved: !1
        }, Hx || this.placement.beginDrag(xx.ndcX, xx.ndcY), !0
      }
      move(xx) {
        const Ex = this.press;
        null !== Ex && Ex.id === xx.id && (Ex.moved ||= Math.hypot(xx.x - Ex.x, xx.y - Ex.y) > 8), xx.mouse ? this.placement.hoverAt(xx.ndcX, xx.ndcY) : (null === Ex || void 0 === Ex ? void 0 : Ex.id) === xx.id && this.placement.dragTo(xx.ndcX, xx.ndcY)
      }
      up(xx) {
        const Ex = this.press;
        (null === Ex || void 0 === Ex ? void 0 : Ex.id) === xx.id && (this.move(xx), this.end(), !Ex.moved && (Ex.mouse || xx.atMs - Ex.atMs <= 250) && this.placement.tap())
      }
      cancel(xx) {
        var Ex;
        (null === (Ex = this.press) || void 0 === Ex ? void 0 : Ex.id) === xx && this.end()
      }
      leave(xx) {
        let {
          id: Ex,
          mouse: Hx
        } = xx;
        Hx && this.placement.endHover(), this.cancel(Ex)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const xH = "PlotsPlacementLayer";

    function EH(xx) {
      let {
        placement: Ex
      } = xx;
      return null === (0, fx.j)(OE, Ex.getView()) ? null : (0, Vx.jsx)(HH, {
        placement: Ex
      })
    }

    function HH(xx) {
      let {
        placement: Ex
      } = xx;
      (0, CE.b)(!0, !0, xH);
      const Hx = (0, vx.useMemo)((() => new sE(Ex)), [Ex]);
      return (0, Vx.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: xx => {
          "mouse" === xx.pointerType && 0 !== xx.button || !Hx.down(KH(xx)) || xx.currentTarget.setPointerCapture(xx.pointerId)
        },
        onPointerMove: xx => {
          Hx.move(KH(xx))
        },
        onPointerUp: xx => {
          Hx.up(KH(xx))
        },
        onPointerCancel: xx => {
          Hx.cancel(xx.pointerId)
        },
        onLostPointerCapture: xx => {
          Hx.cancel(xx.pointerId)
        },
        onPointerLeave: xx => {
          Hx.leave(KH(xx))
        },
        "aria-hidden": !0
      })
    }

    function KH(xx) {
      const {
        left: Ex,
        top: Hx,
        width: Kx,
        height: rx
      } = xx.currentTarget.getBoundingClientRect();
      return {
        id: xx.pointerId,
        mouse: "mouse" === xx.pointerType,
        x: xx.clientX,
        y: xx.clientY,
        ndcX: (xx.clientX - Ex) / Kx * 2 - 1,
        ndcY: 1 - (xx.clientY - Hx) / rx * 2,
        atMs: xx.timeStamp
      }
    }

    function rH() {
      return (0, YE.n)().some((xx => xx !== YE.b && xx !== xH))
    }
    const vH = 2500;

    function BH(xx) {
      let {
        hud: Ex,
        guide: Hx,
        tracker: Kx,
        placement: rx,
        children: Bx
      } = xx;
      const {
        t: px
      } = (0, Tx.J)(), {
        isTouchScreen: hx
      } = (0, ox.j)(["isTouchScreen"]), Px = (0, fx.j)(HE, Ex.getGuide()), Zx = (0, fx.j)(EE, Ex.getPlot()), jx = (0, fx.j)(Nx, Kx.get()), Yx = function(xx) {
        const {
          openInGameMenuName: Ex,
          openEverythingMenuName: Hx,
          loadingOverlayVisible: Kx
        } = (0, ox.j)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), rx = (0, SE.b)(), [Bx, cx] = (0, vx.useState)(rH);
        (0, vx.useEffect)((() => {
          const xx = () => {
            cx(rH())
          };
          xx();
          const Ex = (0, YE.j)(xx),
            Hx = (0, YE.i)(xx);
          return () => {
            Ex(), Hx()
          }
        }), []);
        const Tx = (0, fx.j)(OE, xx.getView()),
          px = "clientGame" === Ex;
        return {
          hudHidden: rx || Kx,
          journalOpen: px,
          covered: Bx || null !== Hx || null !== Ex && !px,
          placing: null === Tx ? null : Tx.settled ? "placeBuild" : "placeSpot"
        }
      }(rx), Sx = function(xx, Ex, Hx) {
        return "none" === xx[0] || Hx.hudHidden || Hx.journalOpen || Hx.covered ? null : null !== Hx.placing ? Hx.placing : null !== Ex ? "build" : "choose" === xx[1] ? "openJournal" : null
      }(Px, null === jx ? null : jx.id, Yx), dx = function() {
        const [xx, Ex] = (0, vx.useState)(null), [Hx, Kx] = (0, vx.useState)(!1);
        return (0, fx.g)(KE, (() => {
          Ex(performance.now())
        })), (0, vx.useEffect)((() => {
          if (null === xx) return;
          const Ex = window.setTimeout((() => {
              Kx(!0)
            }), vH),
            Hx = window.setTimeout((() => {
              Kx(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Ex), window.clearTimeout(Hx)
          }
        }), [xx]), Hx
      }() && !Yx.hudHidden && !Yx.covered && !Yx.journalOpen && null === Yx.placing, [Gx, ux] = (0, vx.useState)(!1);
      (0, vx.useEffect)((() => {
        Yx.journalOpen && ux(!0)
      }), [Yx.journalOpen]);
      const [ax, tx] = (0, vx.useState)(null), [Ax, bx] = (0, vx.useState)(null), [Qx, nx] = (0, vx.useState)(null), wx = (0, vx.useMemo)((() => ({
        hint: Sx,
        journalRef: tx,
        placementCardRef: bx,
        buildRef: nx
      })), [Sx]), Dx = "plot" === Zx[0] && "own" === Zx[5], Fx = hx && !Gx && Dx ? {
        onSkip: Hx.skip
      } : null;
      return (0, Vx.jsxs)(Rx.Provider, {
        value: wx,
        children: [Bx, "openJournal" === Sx && null !== ax && (0, Vx.jsx)(TE, {
          target: ax,
          placement: "left",
          spotlight: Fx,
          children: hx ? px("plotsGame:guideOpenJournal") : px("plotsGame:guideOpenJournalKeys", {
            key: (0, cx.l)(Ix)
          })
        }), "placeSpot" === Sx && null !== Ax && (0, Vx.jsxs)(Vx.Fragment, {
          children: [hx && (0, Vx.jsx)(jE, {}), (0, Vx.jsx)(TE, {
            target: Ax,
            placement: "top",
            children: px(hx ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Sx && null !== Qx && null !== Ax && (0, Vx.jsx)(TE, {
          target: hx ? Qx : Ax,
          placement: "top",
          children: px(hx ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Sx && null !== jx && (0, Vx.jsx)(PE, {
          progress: jx,
          guide: Hx
        }), dx && null !== ax && (0, Vx.jsx)(TE, {
          target: ax,
          placement: "left",
          children: px("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var oH = Hx(64284),
      fH = Hx(64291);
    class cH {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.localPlayerId = Ex, this.nextCell = Hx, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = xx => {
          this.hand = xx
        }
      }
      afterRender(xx) {
        const Ex = this.hand;
        if (null === Ex) return;
        const Hx = this.nextCell.get();
        if (null === Hx) return void(0, oH.d)(Ex, !0);
        const Kx = (0, fH.c)(Ex, xx, this.api.getPositionView(this.localPlayerId), Hx, 1, 40);
        null !== Kx && (0, oH.b)(Ex, Math.round(100 * Kx.x) / 100, Math.round(100 * Kx.y) / 100)
      }
    }
    var TH = Hx(1772),
      pH = Hx(6412),
      hH = Hx(1124);
    const PH = {
        farm_hut: Hx.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Hx.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Hx.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Hx.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Hx.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Hx.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Hx.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Hx.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Hx.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Hx.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Hx.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Hx.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      ZH = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      jH = ["market_stand", "rusticHome_tent", "farm_hut"].map((xx => ({
        id: xx,
        blocks: zx(xx, 0).cells.length
      }))).sort(((xx, Ex) => xx.blocks - Ex.blocks)).map(((xx, Ex) => ({
        ...xx,
        effortKey: ZH[Ex]
      })));

    function YH(xx) {
      let {
        onBuild: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Tx.J)();
      return (0, Vx.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Vx.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Vx.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Hx("plotsGame:guidePickTitle")
          }), (0, Vx.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Vx.jsx)("img", {
              src: BE,
              alt: "",
              draggable: !1
            }), Hx("plotsGame:guidePickNote")]
          }), (0, Vx.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: jH.map((xx => {
              let {
                id: Kx,
                blocks: rx,
                effortKey: vx
              } = xx;
              return (0, Vx.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Vx.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Ex(Kx)
                  },
                  children: (0, Vx.jsx)("img", {
                    src: PH[Kx],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Vx.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Vx.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Vx.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Hx(nx(Kx).displayName.translationKey)
                    }), (0, Vx.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Hx(vx)
                    }), (0, Vx.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Hx("plotsGame:journalBlocks", {
                        blocks: String(rx)
                      })
                    })]
                  }), (0, Vx.jsx)(TH.m, {
                    onClick: () => {
                      Ex(Kx)
                    },
                    children: Hx("plotsGame:placementBuild")
                  })]
                })]
              }, Kx)
            }))
          })]
        })
      })
    }

    function SH(xx) {
      let {
        direction: Ex,
        disabled: Hx,
        onTurn: Kx
      } = xx;
      const {
        t: rx
      } = (0, Tx.J)();
      return (0, Vx.jsx)("div", {
        className: hx()("PlotsJournalArrow", Ex),
        children: (0, Vx.jsx)(TH.f, {
          disabled: Hx,
          ariaLabel: rx("Forward" === Ex ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Kx(Ex)
          },
          children: (0, Vx.jsx)(Yx.c, {
            name: "angle-up"
          })
        })
      })
    }
    var dH = Hx(5239);
    const GH = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function uH(xx) {
      let {
        page: Ex,
        building: Hx,
        onBuild: Kx,
        onPutAway: rx
      } = xx;
      const {
        t: vx
      } = (0, Tx.J)(), {
        displayName: Bx,
        tier: ox
      } = nx(Ex.id), fx = zx(Ex.id, 0).cells.length, cx = "locked" === Ex.state, px = Hx ? TH.f : TH.m;
      return (0, Vx.jsxs)("article", {
        className: hx()("PlotsJournalPage", {
          Locked: cx
        }),
        children: [(0, Vx.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: vx(Bx.translationKey)
        }), (0, Vx.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [vx(GH[ox]), " \xb7 ", vx("plotsGame:journalBlocks", {
            blocks: String(fx)
          })]
        }), (0, Vx.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Qx.map((xx => (0, Vx.jsx)("img", {
            className: hx()({
              Shown: xx === Ex.id
            }),
            src: PH[xx],
            alt: "",
            draggable: !1
          }, xx))), "completed" === Ex.state && (0, Vx.jsx)("span", {
            className: "PlotsJournalStamp",
            children: vx("plotsGame:journalBuilt")
          }), cx && (0, Vx.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Vx.jsx)(Yx.c, {
              name: "lock"
            })
          })]
        }), null !== Ex.note && (0, Vx.jsx)("p", {
          className: "PlotsJournalNote",
          children: vx(Ex.note)
        }), (0, Vx.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Ex.state && (0, Vx.jsx)("p", {
            className: "PlotsJournalHint",
            children: vx("plotsGame:journalLocked", {
              name: vx(nx(Ex.unlockedBy).displayName.translationKey)
            })
          }), Ex.active && (0, Vx.jsxs)(Vx.Fragment, {
            children: [(0, Vx.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: vx("plotsGame:journalBuilding")
            }), (0, Vx.jsx)(TH.i, {
              onClick: rx,
              children: vx("plotsGame:journalPutAway")
            })]
          }), !cx && !Ex.active && (0, Vx.jsx)(px, {
            onClick: () => {
              Kx(Ex.id)
            },
            children: vx("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function aH(xx) {
      let {
        className: Ex,
        page: Hx,
        hidden: Kx,
        building: rx,
        journal: Bx
      } = xx;
      const ox = (0, vx.useRef)(null);
      return (0, dH.e)(ox, Kx), (0, Vx.jsxs)("div", {
        ref: ox,
        className: hx()("PlotsJournalSide", Ex),
        children: [void 0 !== Hx && (0, Vx.jsx)(uH, {
          page: Hx,
          building: rx,
          onBuild: Bx.build,
          onPutAway: Bx.putAway
        }), void 0 === Hx && (0, Vx.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var RH = Hx(2391);

    function tH(xx) {
      return Math.cos((0, RH.l)(xx))
    }

    function AH(xx) {
      return (0, RH.w)(Math.acos(AE.e.clamp(xx, -1, 1)))
    }

    function bH(xx, Ex, Hx, Kx, rx) {
      const vx = Math.abs(Ex - xx),
        Bx = (0, RH.w)(rx / (Hx * Math.abs(Math.sin((0, RH.l)(xx))))),
        ox = 450 * Math.min(1, vx / Kx),
        fx = Bx > 0 ? 3 * vx / Bx : 1 / 0;
      return Math.round(Math.max(120, Math.min(ox, fx)))
    }
    class QH {
      constructor() {
        this.samples = []
      }
      add(xx, Ex) {
        for (this.samples.push({
            x: xx,
            at: Ex
          }); Ex - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const xx = this.samples[0],
          Ex = this.samples[this.samples.length - 1];
        return Ex.at > xx.at ? (Ex.x - xx.x) / (Ex.at - xx.at) : 0
      }
    }
    var nH = Hx(4631);

    function wH(xx) {
      return AH(new DOMMatrixReadOnly(getComputedStyle(xx).transform).m11)
    }

    function DH(xx, Ex) {
      xx.style.transform = `rotateY(${-Ex}deg)`, xx.classList.add("Turning")
    }

    function FH(xx, Ex, Hx) {
      const [Kx, rx] = (0, vx.useState)(Hx), Bx = (0, vx.useRef)(null), ox = (0, vx.useRef)(null), fx = (0, vx.useRef)({
        Forward: null,
        Back: null
      }), cx = Ex ? 2 : 1, Tx = Ex ? 180 : 90, px = Kx - Kx % cx, hx = px > 0, Px = px + cx < xx, Zx = (0, vx.useCallback)((() => {
        const xx = ox.current;
        return null === xx ? px : (ox.current = null, xx.animation.cancel(), (Ex = fx.current[xx.direction]).style.transform = "", Ex.classList.remove("Turning"), null === xx.next ? px : (rx(xx.next), xx.next));
        var Ex
      }), [px]), jx = (0, vx.useCallback)(((xx, Ex, Hx, Kx) => {
        const rx = fx.current[xx],
          vx = wH(rx),
          Bx = Ex === ("Forward" === xx) ? Tx : 0;
        DH(rx, Bx);
        const px = rx.animate([{
          transform: `rotateY(${-vx}deg)`
        }, {
          transform: `rotateY(${-Bx}deg)`
        }], {
          duration: (0, nH.b)() ? 0 : bH(vx, Bx, rx.offsetWidth, Tx, Bx > vx ? -Hx : Hx),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        ox.current = {
          direction: xx,
          animation: px,
          next: Ex ? Kx + ("Forward" === xx ? cx : -cx) : null
        }, px.onfinish = () => {
          var xx;
          (null === (xx = ox.current) || void 0 === xx ? void 0 : xx.animation) === px && Zx()
        }
      }), [cx, Tx, Zx]), Yx = (0, vx.useCallback)((Ex => {
        if (null !== Bx.current) return;
        const Hx = Zx();
        ("Forward" === Ex ? Hx + cx < xx : Hx > 0) && jx(Ex, !0, 0, Hx)
      }), [Zx, jx, cx, xx]);
      (0, vx.useEffect)((() => () => {
        var xx;
        null === (xx = ox.current) || void 0 === xx || xx.animation.cancel()
      }), []), (0, vx.useEffect)((() => {
        const xx = xx => {
          var Ex;
          xx.pointerId !== (null === (Ex = Bx.current) || void 0 === Ex ? void 0 : Ex.pointerId) || Bx.current.following || (Bx.current = null)
        };
        return window.addEventListener("pointerup", xx), () => {
          window.removeEventListener("pointerup", xx)
        }
      }), []);
      const Sx = (xx, Ex, Hx) => {
          const Kx = function(xx, Ex, Hx, Kx) {
            return (xx < 0 ? Hx : Kx) ? AE.e.clampAbs(xx, Ex) : Math.sign(xx) * Ex * (1 - 1 / (.55 * Math.abs(xx) / Ex + 1))
          }(xx.base + Hx, cx * xx.width, Px, hx);
          return "Forward" === Ex ? Math.min(Kx, 0) : Math.max(Kx, 0)
        },
        dx = (xx, Ex) => {
          const Hx = Bx.current;
          if (Bx.current = null, null === Hx.direction) return;
          Hx.speed.add(xx, Ex);
          const Kx = Hx.speed.get(),
            rx = Sx(Hx, Hx.direction, xx - Hx.x);
          jx(Hx.direction, null !== function(xx, Ex, Hx, Kx, rx) {
            if (Math.abs(Ex) >= .3 ? Math.sign(Ex) !== Math.sign(xx) : Math.abs(xx) < .5 * Hx) return null;
            const vx = xx < 0 ? "Forward" : "Back";
            return ("Forward" === vx ? Kx : rx) ? vx : null
          }(rx, Kx, cx * Hx.width, Px, hx), Kx, px)
        },
        Gx = {
          onPointerDown: xx => {
            var Ex;
            if (!xx.isPrimary || 0 !== xx.button || null !== ox.current && null !== xx.target.closest("button")) return;
            const Hx = new QH;
            Hx.add(xx.clientX, xx.timeStamp);
            const Kx = fx.current.Forward.offsetWidth,
              rx = ox.current;
            ox.current = null;
            let vx = 0;
            if (null !== rx) {
              const Ex = fx.current[rx.direction],
                Hx = wH(Ex);
              rx.animation.cancel(), DH(Ex, Hx), vx = function(xx, Ex, Hx, Kx) {
                return (xx < 0 ? Hx : Kx) ? xx : Math.sign(xx) * Ex * (1 / (1 - Math.min(Math.abs(xx) / Ex, .99)) - 1) / .55
              }(function(xx, Ex, Hx, Kx) {
                return Hx * (tH(Ex) - tH("Forward" === xx ? 0 : Kx))
              }(rx.direction, Hx, Kx, Tx), cx * Kx, Px, hx), xx.currentTarget.setPointerCapture(xx.pointerId)
            }
            Bx.current = {
              pointerId: xx.pointerId,
              x: xx.clientX,
              y: xx.clientY,
              base: vx,
              width: Kx,
              following: null !== rx,
              direction: null !== (Ex = null === rx || void 0 === rx ? void 0 : rx.direction) && void 0 !== Ex ? Ex : null,
              speed: Hx
            }
          },
          onPointerMove: xx => {
            const Ex = Bx.current;
            if (null === Ex || xx.pointerId !== Ex.pointerId) return;
            if (0 === xx.buttons) return void dx(xx.clientX, xx.timeStamp);
            const Hx = xx.clientX - Ex.x;
            !Ex.following && function(xx, Ex) {
              return Math.abs(xx) > 8 && Math.abs(xx) > Math.abs(Ex)
            }(Hx, xx.clientY - Ex.y) && (Ex.following = !0, Ex.direction = Hx < 0 ? "Forward" : "Back", xx.currentTarget.setPointerCapture(xx.pointerId)), null !== Ex.direction && (Ex.speed.add(xx.clientX, xx.timeStamp), DH(fx.current[Ex.direction], function(xx, Ex, Hx, Kx) {
              const rx = Hx * tH("Forward" === xx ? 0 : Kx) + Ex;
              return AE.e.clamp(AH(rx / Hx), 0, Kx)
            }(Ex.direction, Sx(Ex, Ex.direction, Hx), Ex.width, Tx)))
          },
          onPointerUp: xx => {
            var Ex;
            xx.pointerId === (null === (Ex = Bx.current) || void 0 === Ex ? void 0 : Ex.pointerId) && dx(xx.clientX, xx.timeStamp)
          },
          onPointerCancel: xx => {
            const Ex = Bx.current;
            xx.pointerId === (null === Ex || void 0 === Ex ? void 0 : Ex.pointerId) && (Bx.current = null, null !== Ex.direction && jx(Ex.direction, !1, 0, px))
          }
        };
      return {
        first: px,
        step: cx,
        canGoBack: hx,
        canGoForward: Px,
        turnPage: Yx,
        leaves: fx,
        pagesHandlers: Gx
      }
    }

    function XH(xx, Ex) {
      return xx > Ex && xx >= 600
    }

    function qH(xx) {
      let {
        journal: Ex,
        hud: Hx,
        guide: Kx
      } = xx;
      const {
        t: rx
      } = (0, Tx.J)(), ox = (0, fx.j)(qx, Ex.getPages()), cx = (0, fx.j)(HE, Hx.getGuide()), px = ox.find((xx => xx.active)), Px = (Zx = cx, jx = void 0 === px ? null : px.id, "active" === Zx[0] && null === jx);
      var Zx, jx;
      const Yx = (0, hH.o)(XH),
        {
          first: Sx,
          step: dx,
          canGoBack: ax,
          canGoForward: Rx,
          turnPage: tx,
          leaves: Ax,
          pagesHandlers: bx
        } = FH(ox.length, Yx, (() => function(xx) {
          const Ex = xx.findIndex((xx => xx.active));
          return -1 !== Ex ? Ex : Math.max(0, xx.findIndex((xx => "open" === xx.state)))
        }(ox)));
      (0, vx.useEffect)((() => {
        Ex.onOpened()
      }), [Ex]), (0, Gx.c)((xx => !Px && ("ArrowLeft" === xx.code || "ArrowRight" === xx.code) && !(0, ux.isTypingInInput)()), (xx => {
        xx.stopPropagation(), tx("ArrowLeft" === xx.code ? "Back" : "Forward")
      }));
      const Qx = void 0 !== px,
        nx = (xx, Hx, Kx) => (0, Vx.jsx)(aH, {
          className: xx,
          page: Hx >= 0 && Hx < ox.length ? ox[Hx] : void 0,
          hidden: Kx,
          building: Qx,
          journal: Ex
        });
      return (0, Vx.jsx)(pH.b, {
        close: Bx.r,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Vx.jsxs)("section", {
          className: hx()("PlotsJournal", {
            Spread: Yx
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": rx("plotsGame:journalTitle"),
          children: [(0, Vx.jsx)(TH.k, {
            className: "PlotsJournalClose",
            onClick: Bx.r
          }), "active" === cx[0] && (0, Vx.jsx)(cE, {
            className: "PlotsJournalGuideSkip",
            onSkip: Kx.skip
          }), Px && (0, Vx.jsx)(YH, {
            onBuild: Ex.build
          }), !Px && (0, Vx.jsx)(SH, {
            direction: "Back",
            disabled: !ax,
            onTurn: tx
          }), (0, Vx.jsx)("div", {
            hidden: Px,
            className: "PlotsJournalBookPages",
            ...bx,
            children: (0, Vx.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Yx && nx("Left", Sx - 2, !0), nx("Right", Sx + 2 * dx - 1, !0), (0, Vx.jsxs)("div", {
                ref: xx => {
                  Ax.current.Back = xx
                },
                className: "PlotsJournalLeaf Back",
                children: [nx("Recto", Sx - 1, !0), Yx && nx("Verso", Sx, !1)]
              }), (0, Vx.jsxs)("div", {
                ref: xx => {
                  Ax.current.Forward = xx
                },
                className: "PlotsJournalLeaf Forward",
                children: [nx("Recto", Sx + dx - 1, !1), Yx && nx("Verso", Sx + dx, !0)]
              })]
            })
          }), !Px && (0, Vx.jsx)(SH, {
            direction: "Forward",
            disabled: !Rx,
            onTurn: tx
          })]
        })
      })
    }

    function gH(xx, Ex, Hx, Kx, rx) {
      const vx = Math.hypot(...Ex.dir);
      if (!Number.isFinite(vx) || 0 === vx) return -1;
      const {
        from: Bx,
        reach: ox,
        solid: fx
      } = Ex, cx = [Ex.dir[0] / vx, Ex.dir[1] / vx, Ex.dir[2] / vx], Tx = null === fx ? ox : Math.min(ox, function(xx, Ex, Hx) {
        const Kx = VH(xx, Ex, Hx);
        if (Kx !== 1 / 0) return Kx;
        return (Hx[0] + .5 - xx[0]) * Ex[0] + (Hx[1] + .5 - xx[1]) * Ex[1] + (Hx[2] + .5 - xx[2]) * Ex[2]
      }(Bx, cx, fx) + .75);
      let px = -1,
        hx = 1 / 0,
        Px = 1 / 0;
      for (let Zx = 0; Zx < xx.length; Zx += 4) {
        const Ex = [xx[Zx], xx[Zx + 1], xx[Zx + 2]],
          vx = rx(Zx) ? ox : Tx;
        let fx = -1,
          jx = VH(Bx, cx, Ex);
        if (jx > vx) {
          const xx = [Ex[0] + .5 - Bx[0], Ex[1] + .5 - Bx[1], Ex[2] + .5 - Bx[2]];
          if (jx = xx[0] * cx[0] + xx[1] * cx[1] + xx[2] * cx[2], jx <= 0 || jx > vx) continue;
          if (fx = Math.hypot(xx[0] - jx * cx[0], xx[1] - jx * cx[1], xx[2] - jx * cx[2]), fx > .7 || !Kx(Zx)) continue
        }(fx < hx || fx === hx && jx < Px) && Hx(Zx) && (px = Zx, hx = fx, Px = jx)
      }
      return px
    }

    function VH(xx, Ex, Hx) {
      let Kx = 0,
        rx = 1 / 0;
      for (let vx = 0; vx < 3; vx++) {
        const Bx = Hx[vx] - xx[vx];
        if (0 === Ex[vx]) {
          if (Bx > 0 || Bx + 1 < 0) return 1 / 0;
          continue
        }
        const ox = Bx / Ex[vx],
          fx = (Bx + 1) / Ex[vx];
        Kx = Math.max(Kx, Math.min(ox, fx)), rx = Math.min(rx, Math.max(ox, fx))
      }
      return Kx <= rx ? Kx : 1 / 0
    }
    var IH = Hx(40909),
      lH = Hx(43457),
      yH = Hx(64141);
    const UH = [1, 1, 1];
    class kH {
      constructor(xx) {
        this.api = xx, this.meshes = null, this.shown = null
      }
      show(xx) {
        if (!(0, IH.i)(xx, this.shown))
          if (this.shown = null === xx ? null : [xx[0], xx[1], xx[2]], null !== this.meshes)
            for (const Ex of this.meshes) this.api.setGameMesh(Ex, null === xx ? {
              visible: !1
            } : {
              anchor: xx,
              visible: !0
            });
          else if (null !== xx) {
          const Ex = [lH.f, lH.f, lH.f, 0, 0, 0];
          this.meshes = [this.build([Ex], lH.j, xx), this.build((0, lH.c)(), lH.o, xx)]
        }
      }
      dispose() {
        for (const Ex of null !== (xx = this.meshes) && void 0 !== xx ? xx : []) {
          var xx;
          this.api.disposeGameMesh(Ex)
        }
        this.meshes = null, this.shown = null
      }
      build(xx, Ex, Hx) {
        return (0, yH.n)(this.api, xx, {
          rgb: UH,
          alpha: Ex,
          onTop: !0
        }, Hx)
      }
    }

    function MH(xx, Ex) {
      const Hx = UE.f.BP / 2;
      return xx[0] < Ex[0] + Hx && xx[0] + 1 > Ex[0] - Hx && xx[1] < Ex[1] + UE.f.oP && xx[1] + 1 > Ex[1] && xx[2] < Ex[2] + Hx && xx[2] + 1 > Ex[2] - Hx
    }

    function JH(xx, Ex) {
      return xx.getClientOption(Ex, "blockReach") + 1
    }
    class eH {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.localPlayerId = Ex, this.foreseen = Hx, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(xx) {
        this.cells = xx
      }
      playerMoved() {
        return mH(this.api.getPositionView(this.localPlayerId)).some(((xx, Ex) => xx !== this.playerCells[Ex]))
      }
      PP(xx) {
        const Ex = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...mH(Ex)), this.next = this.pickFrom(null === xx ? [Ex[0], Ex[1] + 1, Ex[2]] : (0, IH.e)(xx), (() => !1)), this.next
      }
      pickFrom(xx, Ex) {
        const Hx = this.api.getPositionView(this.localPlayerId),
          Kx = [Hx[0], Hx[1] + UE.f.oP * UE.f.playerEyeToHeightRatio, Hx[2]],
          rx = JH(this.api, this.localPlayerId),
          {
            cells: vx
          } = this,
          Bx = xx => [vx[xx], vx[xx + 1], vx[xx + 2]],
          ox = function(xx, Ex, Hx, Kx, rx, vx) {
            let Bx = -1,
              ox = -1,
              fx = 1 / 0;
            for (let cx = 0; cx < xx.length; cx += Ex) {
              const Ex = (vx(cx) ? 2 : 0) + (Kx(cx) ? 1 : 0);
              if (Ex < ox || rx(cx)) continue;
              const Tx = (xx[cx] + .5 - Hx[0]) ** 2 + (xx[cx + 1] + .5 - Hx[1]) ** 2 + (xx[cx + 2] + .5 - Hx[2]) ** 2;
              (Ex > ox || Tx < fx) && (Bx = cx, ox = Ex, fx = Tx)
            }
            return Bx
          }(vx, 4, xx, (xx => 1 === vx[xx + 3]), (xx => {
            const Kx = Bx(xx);
            return MH(Kx, Hx) || this.foreseen.has(Kx.join()) || Ex(Kx)
          }), (xx => function(xx, Ex, Hx) {
            return (Ex[0] + .5 - xx[0]) ** 2 + (Ex[1] + .5 - xx[1]) ** 2 + (Ex[2] + .5 - xx[2]) ** 2 <= Hx ** 2
          }(Kx, Bx(xx), rx)));
        return -1 === ox ? null : Bx(ox)
      }
    }

    function mH(xx) {
      let [Ex, Hx, Kx] = xx;
      const rx = UE.f.BP / 2;
      return [Math.floor(Ex), Math.floor(Hx), Math.floor(Kx), Math.floor(Ex - rx), Math.floor(Ex + rx), Math.floor(Hx + UE.f.oP), Math.floor(Kx - rx), Math.floor(Kx + rx)]
    }
    class LH {
      constructor(xx, Ex, Hx) {
        this.api = xx, this.localPlayerId = Ex, this.pickNext = Hx, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(xx) {
        const [Ex, , Hx] = xx.cameraDirection, Kx = Math.hypot(Ex, Hx);
        Kx > .001 && (this.heading = [Ex / Kx, Hx / Kx])
      }
      tapped(xx, Ex, Hx) {
        const Kx = JH(this.api, this.localPlayerId),
          {
            origin: rx,
            direction: vx
          } = this.api.getActionRay(),
          Bx = [...rx],
          ox = [
            [Bx, [Bx[0] + vx[0] * Kx, Bx[1] + vx[1] * Kx, Bx[2] + vx[2] * Kx]]
          ];
        null !== xx && ox.push([Bx, (0, IH.e)(xx)]), this.tap = {
          lines: ox,
          next: Ex,
          ms: Hx
        }
      }
      filled(xx, Ex) {
        this.tap = null, this.turnFrom(xx, Ex), this.retry(Ex)
      }
      arrived(xx, Ex) {
        const {
          tap: Hx
        } = this;
        if (null === Hx || Ex - Hx.ms > 1500) return null;
        const Kx = (0, IH.e)(xx);
        return (0, IH.i)(Hx.next, xx) || Hx.lines.some((xx => {
          let [Ex, Hx] = xx;
          return function(xx, Ex, Hx) {
            const Kx = [Hx[0] - Ex[0], Hx[1] - Ex[1], Hx[2] - Ex[2]],
              rx = [xx[0] - Ex[0], xx[1] - Ex[1], xx[2] - Ex[2]],
              vx = Kx[0] ** 2 + Kx[1] ** 2 + Kx[2] ** 2,
              Bx = 0 === vx ? 0 : Math.min(1, Math.max(0, (rx[0] * Kx[0] + rx[1] * Kx[1] + rx[2] * Kx[2]) / vx));
            return Math.hypot(rx[0] - Kx[0] * Bx, rx[1] - Kx[1] * Bx, rx[2] - Kx[2] * Bx)
          }(Kx, Ex, Hx) <= .9
        })) ? (this.tap = null, this.turnFrom(xx, Ex), Hx.ms) : null
      }
      turnFrom(xx, Ex) {
        this.pending = {
          from: xx,
          ms: Ex,
          turnMs: Math.max(50, Math.min(250, Ex - this.lastFillMs))
        }, this.lastFillMs = Ex
      }
      retry(xx) {
        const {
          pending: Ex
        } = this;
        if (null === Ex) return;
        if (xx - Ex.ms > 1500) return void(this.pending = null);
        const Hx = this.pickNext((0, IH.e)(Ex.from), (xx => (0, IH.i)(xx, Ex.from)));
        if (null === Hx) return;
        this.pending = null;
        const {
          turning: Kx
        } = this;
        if (null !== Kx && xx < Kx.endMs && (0, IH.i)(Kx.to, Hx)) return;
        const rx = this.api.getActionRay().origin,
          vx = [Hx[0] + .5 - rx[0], Hx[1] + .5 - rx[1], Hx[2] + .5 - rx[2]],
          Bx = Math.hypot(vx[0], vx[2]);
        if (Bx < .3) {
          const xx = Math.max(Bx, .001);
          vx[0] = this.heading[0] * xx, vx[2] = this.heading[1] * xx
        }
        this.api.turnCamera(vx, Ex.turnMs), this.turning = {
          to: Hx,
          endMs: xx + Ex.turnMs
        }
      }
    }
    class OH {
      constructor(xx, Ex, Hx, Kx) {
        this.api = xx, this.localPlayerId = Ex, this.juice = Hx, this.tracker = Kx, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new kE(xx), this.meshes = new ME.l(xx), this.outline = new kH(xx), this.nextCell = new eH(xx, Ex, this.foreseen), this.turn = new LH(xx, Ex, ((xx, Ex) => this.nextCell.pickFrom(xx, Ex)))
      }
      Lp(xx) {
        const Ex = "active" === xx[0] ? `${xx[1]}|${xx[3]}|${xx[4]}|${xx[5]}|${xx[6]}` : "";
        if ("active" !== xx[0]) "built" === xx[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Hx, Kx, rx, vx] = xx;
          Ex !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Hx) : Hx === this.layerY ? this.burstUnlisted(Kx) : Hx > this.layerY && this.finishLayer(Hx), this.layerY = Hx, this.layerCells.has(Hx) || this.layerCells.set(Hx, Kx.filter(WH)), this.ghostCells = Kx, this.palette = rx, this.occupiedCells = vx
        }
        Ex !== this.blueprint && (this.tracker.show("active" === xx[0] && xx[2] ? {
          id: xx[1],
          y: xx[4]
        } : null), this.blueprint = Ex, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((xx => this.api.blockNameToBlockId(xx))), this.chunkWatch.watch([...this.ghostCells.filter(WH), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(xx) {
        this.burstUnlisted([]), xx > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = xx)
      }
      zp() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const xx = performance.now();
        let Ex = !1;
        for (const [Kx, rx] of this.foreseen) {
          var Hx;
          if (xx - rx > 1e3) this.foreseen.delete(Kx), Ex = !0, (null === (Hx = this.lastFilled) || void 0 === Hx ? void 0 : Hx.join()) === Kx && (this.lastFilled = this.lastSeenFilled)
        }(Ex || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(xx) {
        const Ex = new Set;
        for (let rx = 0; rx < xx.length; rx += 4) Ex.add(`${xx[rx]},${xx[rx+1]},${xx[rx+2]}`);
        const Hx = [],
          {
            ghostCells: Kx
          } = this;
        for (let rx = 0; rx < Kx.length; rx += 4) {
          const xx = `${Kx[rx]},${Kx[rx+1]},${Kx[rx+2]}`;
          !Ex.has(xx) && this.open.delete(xx) && Hx.push(this.filledCell(rx))
        }
        this.burst(Hx)
      }
      refresh() {
        const {
          ghostCells: xx,
          palette: Ex,
          occupiedCells: Hx
        } = this, Kx = new ME.j, rx = new Set, vx = [], Bx = [];
        let ox = 0;
        for (let fx = 0; fx < xx.length; fx += 4) {
          const [Hx, cx, Tx, px] = [xx[fx], xx[fx + 1], xx[fx + 2], xx[fx + 3]], hx = this.api.getBlockId(Hx, cx, Tx), Px = `${Hx},${cx},${Tx}`, Zx = gE(this.blockIds[px], hx);
          !Zx && VE(hx) ? Kx.add(Hx, cx, Tx, lE(Ex[px]), ME.i, (0, yE.g)(Ex[px])) : Zx ? this.open.has(Px) && vx.push(this.filledCell(fx)) : Kx.add(Hx, cx, Tx, ME.g, ME.d), Zx || ox++, !Zx && this.api.isBlockInLoadedChunk(Hx, cx, Tx) && (rx.add(Px), Bx.push(Hx, cx, Tx, VE(hx) ? 0 : 1))
        }
        this.open = rx, this.nextCell.setCells(Bx), this.tracker.update(this.layerY, this.topLayerY, ox);
        for (let fx = 0; fx < Hx.length; fx += 3) {
          const [xx, Ex, rx] = [Hx[fx], Hx[fx + 1], Hx[fx + 2]];
          VE(this.api.getBlockId(xx, Ex, rx)) || Kx.add(xx, Ex, rx, ME.g, ME.d)
        }
        this.meshes.show(Kx.toArray()), this.burst(vx), this.showNext(), this.turn.retry(performance.now())
      }
      burst(xx) {
        const Ex = performance.now(),
          Hx = [];
        for (const [rx, vx, Bx] of xx) {
          const xx = [rx, vx, Bx];
          this.lastSeenFilled = xx, this.foreseen.delete(xx.join()) || Hx.push(xx)
        }
        const Kx = this.isHolding(Ex);
        for (const rx of Hx) {
          if (this.lastFilled = rx, Kx && this.pressFilled) {
            this.turn.filled(rx, Ex);
            continue
          }
          const xx = this.turn.arrived(rx, Ex);
          if (null !== xx) {
            this.pressFilled = Kx;
            for (const [Ex, Hx] of this.foreseen) Hx <= xx && this.foreseen.delete(Ex)
          }
        }
        this.juice.filled(xx)
      }
      showNext() {
        var xx;
        this.outline.show(null !== (xx = this.aimed) && void 0 !== xx ? xx : this.nextCell.PP(this.lastFilled))
      }
      afterRender(xx) {
        var Ex;
        this.turn.look(xx);
        const Hx = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Hx ? null : Hx.position), this.outline.show(null !== (Ex = this.aimed) && void 0 !== Ex ? Ex : this.nextCell.get())
      }
      isHolding(xx) {
        return null !== this.altMs && xx - this.altMs <= 500
      }
      attemptAltAction(xx) {
        const Ex = performance.now();
        if (this.isHolding(Ex) || (this.pressFilled = !1), this.altMs = Ex, this.pressFilled) return "preventPlacement";
        const Hx = this.findAimed(xx);
        if (null !== Hx) return this.foreseen.set(Hx.join(), Ex), this.lastFilled = Hx, this.aimed = null, this.showNext(), this.turn.filled(Hx, Ex), this.pressFilled = !0, "preventPlacement";
        {
          const Hx = this.nextCell.get();
          null !== Hx && this.turn.tapped(xx, Hx, Ex)
        }
      }
      holdPressOnEntity() {
        const xx = performance.now();
        this.pressFilled && this.isHolding(xx) && (this.altMs = xx)
      }
      findAimed(xx) {
        return function(xx, Ex, Hx, Kx, rx, vx, Bx) {
          const ox = xx.Tm(Ex),
            fx = null === ox || null === xx.blockNameToBlockId(ox.name, !0) ? null : ox.name,
            cx = xx.getPositionView(Ex),
            {
              origin: Tx,
              direction: px
            } = xx.getActionRay(),
            hx = gH(Kx, {
              from: Tx,
              dir: px,
              reach: JH(xx, Ex),
              solid: Hx
            }, (Ex => {
              const Hx = [Kx[Ex], Kx[Ex + 1], Kx[Ex + 2]];
              return !gE(rx[Kx[Ex + 3]], xx.getBlockId(...Hx)) && !Bx.has(Hx.join()) && xx.isBlockInLoadedChunk(...Hx) && !MH(Hx, cx)
            }), (xx => null === fx || fx === IE(rx[Kx[xx + 3]])), (xx => null !== vx && Kx[xx] === vx[0] && Kx[xx + 1] === vx[1] && Kx[xx + 2] === vx[2]));
          return -1 === hx ? null : [Kx[hx], Kx[hx + 1], Kx[hx + 2]]
        }(this.api, this.localPlayerId, xx, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(xx) {
        const {
          ghostCells: Ex
        } = this, [Hx, Kx, rx] = lE(this.palette[Ex[xx + 3]]);
        return [Ex[xx], Ex[xx + 1], Ex[xx + 2], Hx, Kx, rx]
      }
    }

    function WH(xx, Ex) {
      return Ex % 4 !== 3
    }
    class iH {
      constructor(xx) {
        this.api = xx, this.sent = !1
      }
      zp() {
        this.sent || ox.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var zH = Hx(3722),
      NH = Hx(64128);

    function CH(xx, Ex, Hx) {
      const Kx = [255 * xx, 255 * Ex, 255 * Hx],
        [rx, vx, Bx] = Kx.map((xx => xx + .4 * (255 - xx)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / NH.b,
        maxLifeTime: .55 / NH.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * NH.b * NH.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Kx, 1],
          maxColor: [rx, vx, Bx, 1]
        }, {
          timeFraction: 1,
          minColor: [...Kx, 0],
          maxColor: [rx, vx, Bx, 0]
        }],
        blendMode: zH.f.Standard
      }
    }
    const sH = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / NH.b,
      maxLifeTime: .9 / NH.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * NH.b * NH.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: zH.f.OneOne
    };
    class xK {
      constructor(xx, Ex) {
        this.api = xx, this.localPlayerId = Ex, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(xx) {
        if (this.api.particlesEnabled())
          for (const [Ex, Hx, Kx, rx, vx, Bx] of xx.slice(0, 3)) {
            const xx = `${rx},${vx},${Bx}`;
            let ox = this.chips.get(xx);
            void 0 === ox && (ox = this.api.createParticles(CH(rx, vx, Bx), {
              pos: [Ex + .5, Hx + .5, Kx + .5]
            }), this.chips.set(xx, ox));
            for (let Ex = 0; Ex < 8; Ex++) this.setPoint(Ex, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            ox.emitPoints([Ex + .5, Hx + .5, Kx + .5], this.points, 8)
          }
      }
      layerDone(xx) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Ex = xx.length / 3;
        if (0 === Ex || !this.api.particlesEnabled()) return;
        const Hx = Math.min(Ex, 48),
          [Kx, rx, vx] = [xx[0] + .5, xx[1] + 1, xx[2] + .5];
        let Bx = 0;
        for (let ox = 0; ox < Hx; ox++) {
          const fx = 3 * Math.floor(ox * Ex / Hx);
          for (let Ex = 0; Ex < 2; Ex++) this.setPoint(Bx++, xx[fx] + Math.random() - Kx, xx[fx + 1] + 1 - rx, xx[fx + 2] + Math.random() - vx, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(sH, {
          pos: [Kx, rx, vx]
        }), this.sparkles.emitPoints([Kx, rx, vx], this.points, Bx)
      }
      dispose() {
        var xx;
        for (const Ex of this.chips.values()) Ex.stop();
        this.chips.clear(), null === (xx = this.sparkles) || void 0 === xx || xx.stop(), this.sparkles = null
      }
      setPoint(xx, Ex, Hx, Kx, rx) {
        const vx = 4 * xx;
        this.points[vx] = Ex, this.points[vx + 1] = Hx, this.points[vx + 2] = Kx, this.points[vx + 3] = rx
      }
    }
    const EK = "SpecialAction1",
      HK = "KeyY",
      KK = "KeyX";

    function rK(xx) {
      let {
        placement: Ex
      } = xx;
      const Hx = (0, fx.j)(OE, Ex.getView()),
        {
          t: Kx
        } = (0, Tx.J)(),
        {
          isTouchScreen: rx
        } = (0, ox.j)(["isTouchScreen"]),
        Bx = (0, vx.useContext)(Rx),
        px = null !== Hx,
        Zx = px && !Hx.blocked && !Hx.waiting;
      if ((0, Gx.c)((xx => px && !xx.repeat && !(0, ux.isTypingInInput)() && !(0, Px.r)() && !rx), (xx => {
          const Hx = function(xx, Ex, Hx) {
            if (xx === KK) return Ex.stop;
            if (xx === HK) return Hx ? Ex.build : BK;
            return cx.v[EK].includes(xx) ? Ex.rotate : null
          }(xx.code, Ex, Zx);
          null !== Hx && (xx.stopPropagation(), Hx())
        })), !px) return null;
      let Yx = rx ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Hx.blocked ? Yx = "plotsGame:placementOffPlot" : Hx.toClear > 0 ? Yx = "plotsGame:placementClear" : "placeSpot" !== Bx.hint && "placeBuild" !== Bx.hint || (Yx = null), (0, Vx.jsx)(jx.g, {
        placement: "bottom",
        children: (0, Vx.jsxs)("div", {
          ref: Bx.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Vx.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Kx(nx(Hx.id).displayName.translationKey)
          }), null !== Yx && (0, Vx.jsx)("div", {
            className: hx()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Hx.refusals > 0
            }),
            children: Kx(Yx)
          }, Hx.refusals), (0, Vx.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Vx.jsxs)(TH.f, {
              onClick: Ex.rotate,
              children: [(0, Vx.jsx)(vK, {
                noaAction: EK
              }), Kx("plotsGame:placementRotate")]
            }), (0, Vx.jsxs)(TH.W, {
              onClick: Ex.stop,
              children: [(0, Vx.jsx)(vK, {
                keyCode: KK
              }), Kx("general:cancel")]
            }), (0, Vx.jsx)("span", {
              ref: Bx.buildRef,
              className: hx()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Bx.hint && Zx && rx
              }),
              children: (0, Vx.jsxs)(TH.m, {
                disabled: !Zx,
                onClick: Ex.build,
                children: [(0, Vx.jsx)(vK, {
                  keyCode: HK
                }), Kx("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function vK(xx) {
      return (0, Vx.jsx)(dx.c, {
        className: "PlotsPlacementKey",
        ...xx
      })
    }

    function BK() {}
    var oK = Hx(3978),
      fK = Hx(37679),
      cK = Hx(2487),
      TK = Hx(1452);
    const pK = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function hK(xx) {
      let {
        hud: Ex
      } = xx;
      const Hx = (0, fx.j)(EE, Ex.getPlot()),
        [Kx, rx] = (0, vx.useState)(null),
        Bx = (0, fK.z)(Kx);
      if ("none" === Hx[0]) return null;
      const [, ox, cx, Tx, px, Px] = Hx;
      return (0, Vx.jsx)("div", {
        className: hx()("PlotsPlotBannerContainer", {
          Below: Bx
        }),
        children: (0, Vx.jsx)(PK, {
          plotX: ox,
          plotZ: cx,
          ownerName: Tx,
          ownerId: px,
          relation: Px,
          plaqueRef: rx
        }, `${ox},${cx}`)
      })
    }

    function PK(xx) {
      var Ex, Hx;
      let {
        plotX: Kx,
        plotZ: rx,
        ownerName: vx,
        ownerId: Bx,
        relation: ox,
        plaqueRef: fx
      } = xx;
      const {
        t: cx
      } = (0, Tx.J)(), px = (0, cK.m)("hiddenPlayerNames"), Px = (0, cK.m)("players"), Zx = null === Bx ? null : null !== (Ex = null === (Hx = Px.byId[Bx]) || void 0 === Hx ? void 0 : Hx.cosmetics) && void 0 !== Ex ? Ex : null, jx = cx("plotsGame:plotBannerCoords", {
        x: Kx,
        z: rx
      }), Sx = "own" === ox || null !== vx;
      return (0, Vx.jsxs)("div", {
        ref: fx,
        className: hx()("PlotsPlotBanner", {
          Own: "own" === ox,
          Shared: "shared" === ox
        }),
        role: "status",
        children: [(0, Vx.jsxs)("span", {
          className: hx()("PlotsPlotBannerSeal", {
            Face: null !== Zx
          }),
          children: [null !== Zx && (0, Vx.jsx)(oK.b, {
            cosmetics: Zx
          }), null === Zx && (0, Vx.jsx)(Yx.c, {
            name: pK[ox]
          })]
        }), (0, Vx.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Vx.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === ox && cx("plotsGame:plotBannerYours"), "own" !== ox && null !== vx && cx("plotsGame:plotBannerOwner", {
              name: (0, TK.f)(vx, px)
            }), !Sx && jx]
          }), Sx && (0, Vx.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [jx, "shared" === ox && (0, Vx.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: cx("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const ZK = function(xx, Ex, Hx, Kx) {
      let {
        localPlayerId: rx
      } = Kx;
      const ox = new rE;
      let fx = null,
        cx = null,
        Tx = null,
        px = null,
        hx = null,
        Px = null;
      const Zx = [];
      return {
        onCreate: xx => {
          fx = new xK(xx, rx);
          const Ex = new xE;
          cx = new OH(xx, rx, fx, Ex), Tx = new iE(xx, rx), px = new gx(xx, Tx), hx = new cH(xx, rx, cx.nextCell), Px = new iH(xx), Zx.push((0, Bx.O)((0, vx.createElement)(BH, {
            hud: ox,
            guide: hx,
            tracker: Ex,
            placement: Tx
          }, (0, vx.createElement)(hK, {
            hud: ox
          }), (0, vx.createElement)(lx, {
            journal: px
          }), (0, vx.createElement)(EH, {
            placement: Tx
          }), (0, vx.createElement)(rK, {
            placement: Tx
          })), {
            content: (0, vx.createElement)(qH, {
              journal: px,
              hud: ox,
              guide: hx
            })
          }))
        },
        zp: () => {
          Px.zp(), cx.zp(), Tx.zp(), px.zp()
        },
        onPlayerAttemptAltAction: (xx, Ex, Hx, Kx, rx, vx) => {
          if (null !== vx) return void cx.holdPressOnEntity();
          const Bx = void 0 === Ex ? null : [Ex, Hx, Kx];
          return cx.attemptAltAction(Bx)
        },
        onPlayerClickUp: () => {
          cx.endPress()
        },
        onAfterRender: (xx, Ex) => {
          Tx.afterRender(Ex), cx.afterRender(Ex), hx.afterRender(Ex)
        },
        onClose: () => {
          for (const xx of Zx) xx();
          fx.dispose(), cx.dispose(), Tx.dispose(), fx = null, cx = null, Tx = null, px = null, hx = null, Px = null
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          if ("plotsPlot" === xx) ox.receivePlot(Ex);
          else if ("plotsBlueprint" === xx) {
            const xx = Ex;
            cx.Lp(xx), Tx.Lp(xx)
          } else "plotsJournal" === xx ? px.Lp(Ex) : "plotsJournalOpen" === xx ? px.openFromServer(Ex) : "plotsPreviewEnd" === xx ? Tx.endFromServer() : "plotsGuide" === xx ? ox.receiveGuide(Ex) : "plotsGuideDone" === xx && ox.receiveGuideDone()
        }
      }
    }
  },
  64128: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      c: () => vx
    });
    const Kx = 1 / .6,
      rx = {
        kind: "smokePuff"
      };
    class vx {
      constructor(xx, Ex, Hx) {
        this.style = xx, this.capacity = Ex, this.half = Hx, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(xx, Ex, Hx) {
        var Kx;
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Hx === this.lastFrame) return !1;
        if (this.lastFrame = Hx, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const vx = null !== (Kx = this.particles) && void 0 !== Kx ? Kx : this.make(xx, Ex, Hx);
        return vx && (vx.moveTo(Ex, this.half), vx.emit(rx)), !0
      }
      make(xx, Ex, Hx) {
        if (Hx - this.failedFrame < this.retryFrames && Hx >= this.failedFrame) return null;
        const vx = xx.createParticles(function(xx, Ex) {
          var Hx;
          const [
            [vx, Bx, ox],
            [fx, cx, Tx]
          ] = xx.colours, [px, hx] = "number" === typeof xx.alpha ? [xx.alpha, xx.alpha] : xx.alpha;
          return {
            texture: null !== (Hx = xx.texture) && void 0 !== Hx ? Hx : xx.soft ? rx : "square_particle",
            capacity: Ex,
            minLifeTime: xx.life[0] / Kx,
            maxLifeTime: xx.life[1] / Kx,
            minEmitPower: xx.power[0] * Kx,
            maxEmitPower: xx.power[1] * Kx,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            emitRate: 0,
            gravity: [0, xx.lift * Kx * Kx, 0],
            dir1: [-xx.spread, 1, -xx.spread],
            dir2: [xx.spread, 1, xx.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [vx, Bx, ox, px],
              maxColor: [fx, cx, Tx, hx]
            }, {
              timeFraction: 1,
              minColor: [vx, Bx, ox, 0],
              maxColor: [fx, cx, Tx, 0]
            }],
            blendMode: xx.blendMode
          }
        }(this.style, this.capacity), {
          pos: Ex,
          half: this.half
        });
        return vx.isLive() ? (this.retryFrames = 0, this.particles = vx, vx) : (vx.dispose(), this.failedFrame = Hx, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  41114: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      g: () => ox,
      j: () => fx
    });
    const Kx = new Map,
      rx = [];

    function vx() {
      for (const xx of rx) xx()
    }

    function Bx(xx) {
      var Ex;
      return Kx.set(xx, (null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : 0) + 1), vx(), () => {
        const Ex = Kx.get(xx) - 1;
        0 === Ex ? Kx.delete(xx) : Kx.set(xx, Ex), vx()
      }
    }

    function ox() {
      return [...Kx.keys()]
    }

    function fx(xx) {
      rx.push(xx)
    }
  },
  37319: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => gx,
      D: () => yx,
      d: () => fx,
      e: () => wx,
      f: () => ox,
      j: () => qx,
      l: () => Qx,
      o: () => Rx,
      p: () => Xx,
      q: () => Fx,
      r: () => bx,
      v: () => Vx,
      x: () => Ix,
      y: () => lx
    });
    var Kx = Hx(42);
    const rx = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      vx = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Bx = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ox = vx.filter((xx => "docsButton" !== xx)),
      fx = Bx.filter((xx => "aiHelperButton" !== xx)),
      cx = "codeEditorTutorials",
      Tx = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      px = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let hx = null,
      Px = null;
    const Zx = new Set,
      jx = new Set;
    let Yx = null;
    const Sx = new Set,
      dx = new Set;

    function Gx() {
      dx.forEach((xx => {
        xx()
      }))
    }

    function ux() {
      if (!hx) {
        const xx = Kx.j.getItem(cx);
        hx = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof xx && null !== xx ? xx : {}
        }
      }
      return hx
    }

    function ax(xx) {
      const Ex = ux();
      Ex[xx] || (hx = {
        ...Ex,
        [xx]: !0
      }, Kx.j.setItem(cx, hx))
    }

    function Rx(xx) {
      return "docsOverview" === xx ? vx : "aiHelperOverview" === xx ? Bx : Px ? rx[Px] : []
    }

    function tx(xx) {
      return ("worldCodeButton" !== xx || !ux().worldCodeIntroShown) && !Sx.has(xx)
    }

    function Ax(xx) {
      var Ex;
      return (null === (Ex = Yx) || void 0 === Ex ? void 0 : Ex.name) === xx ? Yx.stepsDone : Zx
    }

    function bx(xx, Ex) {
      if (! function(xx) {
          return Yx ? Yx.name === xx : "welcome" === xx
        }(xx) || !tx(Ex) || Ax(xx).has(Ex)) return !1;
      if (Yx) return !0;
      const Hx = Tx[Ex];
      return Hx ? !ux()[Hx] || jx.has(Ex) : !ux()[px[xx]]
    }

    function Qx(xx) {
      var Ex;
      return null !== (Ex = Rx(xx).find((Ex => bx(xx, Ex)))) && void 0 !== Ex ? Ex : null
    }

    function nx(xx) {
      var Ex;
      ax(px[xx]), (null === (Ex = Yx) || void 0 === Ex ? void 0 : Ex.name) === xx && (Yx = null)
    }

    function wx(xx) {
      const Ex = (Yx ? [Yx.name] : ["welcome", "docsOverview"]).find((Ex => Qx(Ex) === xx));
      if (!Ex) return;
      Ax(Ex).add(xx);
      const Hx = Tx[xx];
      Hx && (ax(Hx), Yx || jx.add(xx)), null === Qx(Ex) && nx(Ex), Gx()
    }

    function Dx(xx, Ex) {
      const Hx = Rx(xx),
        Kx = Ax(xx);
      for (let rx = Hx.indexOf(Ex) - 1; rx >= 0; rx--)
        if (Kx.has(Hx[rx]) && tx(Hx[rx])) return Hx[rx];
      return null
    }

    function Fx(xx, Ex) {
      return null !== Dx(xx, Ex)
    }

    function Xx(xx, Ex) {
      const Hx = Dx(xx, Ex);
      Hx && (Ax(xx).delete(Hx), Gx())
    }

    function qx(xx) {
      nx(xx), "welcome" === xx && Rx("welcome").forEach((xx => {
        const Ex = Tx[xx];
        Ex && ax(Ex)
      })), Gx()
    }

    function gx(xx) {
      Yx = {
        name: xx,
        stepsDone: new Set
      }, Gx()
    }

    function Vx() {
      (Yx || 0 !== Zx.size || 0 !== jx.size) && (Yx = null, Zx.clear(), jx.clear(), Gx())
    }

    function Ix(xx, Ex) {
      const Hx = Ex ? xx : Px === xx ? null : Px;
      Hx !== Px && (Px = Hx, Gx())
    }

    function lx(xx, Ex) {
      Sx.has(xx) === Ex && (Ex ? Sx.delete(xx) : Sx.add(xx), Gx())
    }

    function yx(xx) {
      return dx.add(xx), () => {
        dx.delete(xx)
      }
    }
  },
  64645: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      g: () => px
    });
    var Kx = Hx(12047),
      rx = Hx(12082),
      vx = Hx(12101);
    const Bx = [0, 0, 0, 1, 1, 1],
      ox = (0, rx.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      fx = (0, rx.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      cx = (0, rx.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Tx = [0, 1, 2, 3].map((xx => (0, rx.d)((0, rx.l)([
        [3, 2, 0, 5, 7, 3]
      ], xx))));

    function px(xx) {
      const {
        sj: Ex,
        model: Hx,
        blockModel: rx,
        meta: px
      } = Kx.h[xx];
      return void 0 !== Ex ? Ex : "CentreCross" === Hx ? ox : null !== rx && void 0 !== rx && rx.startsWith("torch") ? px.halfblockPlacement === vx.e.side ? Tx[px.rot - 1] : px.halfblockPlacement === vx.e.top ? cx : fx : Bx
    }
  },
  40909: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return null === xx || null === Ex ? xx === Ex : xx[0] === Ex[0] && xx[1] === Ex[1] && xx[2] === Ex[2]
    }

    function rx(xx) {
      return [xx[0] + .5, xx[1] + .5, xx[2] + .5]
    }
    Hx.d(Ex, {
      e: () => rx,
      i: () => Kx
    })
  },
  40937: (xx, Ex, Hx) => {
    function Kx(xx) {
      return xx.includes("Leaf Bed")
    }

    function rx(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !Kx(xx)
    }

    function vx(xx) {
      return xx.includes(" Strongbed")
    }

    function Bx(xx) {
      return Kx(xx) || rx(xx) || vx(xx)
    }
    Hx.d(Ex, {
      d: () => Bx,
      h: () => Kx,
      k: () => vx,
      n: () => rx
    })
  },
  40932: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox
    });
    var Kx = Hx(40937),
      rx = Hx(12047);
    let vx = null;

    function Bx() {
      if (null !== vx) return vx;
      const xx = [],
        Ex = [],
        Hx = [],
        Bx = [];
      for (const vx of Object.keys(rx.o))(0, Kx.h)(vx) ? xx.push(vx) : (0, Kx.n)(vx) && Ex.push(vx), (0, Kx.k)(vx) && Hx.push(vx), (vx.includes(" Bed Head") || vx.includes(" Strongbed Head")) && Bx.push(vx);
      return vx = {
        leafBeds: xx,
        woolBeds: Ex,
        strongBeds: Hx,
        beds: [...xx, ...Ex, ...Hx],
        bedHeads: Bx
      }, vx
    }
    const ox = {
      get leafBeds() {
        return Bx().leafBeds
      },
      get woolBeds() {
        return Bx().woolBeds
      },
      get strongBeds() {
        return Bx().strongBeds
      },
      get beds() {
        return Bx().beds
      },
      get bedHeads() {
        return Bx().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  64578: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);