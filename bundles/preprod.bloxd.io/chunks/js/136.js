export const id = 136;
export const ids = [136];
export const modules = {
  40687: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx,
      g: () => dx,
      h: () => Px,
      i: () => ux,
      l: () => hx,
      n: () => Gx,
      p: () => Sx
    });
    var Kx = Hx(37471),
      rx = Hx(4058),
      vx = Hx(4066),
      Bx = Hx(11376),
      ox = Hx(1766),
      fx = Hx(40256),
      cx = Hx(76),
      Tx = Hx(89),
      px = Hx(1482);

    function hx() {
      var xx;
      return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
        children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function Px(xx) {
      var Ex;
      let {
        show: Hx
      } = xx;
      (0, ox.j)(rx.i, (0, rx.C)());
      const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
      return (0, cx.useEffect)((() => {
        var xx;
        Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
      }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
        showing: Hx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Zx = new Map;

    function jx(xx) {
      let Ex = Zx.get(xx);
      return Ex || (Ex = new fx.e, Zx.set(xx, Ex)), Ex
    }

    function Yx(xx) {
      let {
        placement: Ex = "bottom"
      } = xx;
      const Hx = (0, cx.useRef)(null);
      return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
        ref: Hx,
        id: `clientGameHud-${Ex}`,
        style: {
          display: "contents"
        }
      })
    }

    function Sx(xx) {
      return (0, fx.i)(jx(xx))
    }

    function dx(xx) {
      let {
        children: Ex,
        placement: Hx = "bottom"
      } = xx;
      const Kx = Sx(Hx);
      return Kx ? (0, Tx.createPortal)(Ex, Kx) : null
    }
    const Gx = new fx.e;

    function ux() {
      const xx = (0, fx.i)(Gx);
      return (0, px.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, px.jsx)(Yx, {
          placement: "topCentre"
        })
      })
    }
  },
  7273: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1700),
      Bx = Hx(1781),
      ox = Hx(4761),
      fx = Hx(799),
      cx = Hx(4718),
      Tx = Hx(6012),
      px = Hx(1482);

    function hx(xx) {
      let {
        game: Ex
      } = xx;
      const Hx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Kx = (0, cx.g)(Ex, Hx),
        hx = (0, ox.g)(Kx),
        Px = void 0 !== hx.blurhash;
      return (0, px.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hx.isLoading && !Px && (0, px.jsx)(Bx.d, {
          loaderType: "Secondary"
        }), !hx.failed && (null !== hx.src || Px) && (0, px.jsx)("div", {
          className: rx()("SchematicImage", Tx.f, {
            SchematicImageFadeIn: hx.fadeIn && !Px
          }),
          style: (0, Tx.d)(hx),
          children: (0, px.jsx)(Tx.b, {
            image: hx
          })
        }), hx.failed && (0, px.jsx)("div", {
          className: "SchematicImageError",
          children: (0, px.jsx)(vx.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  37489: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx
    });
    var Kx = Hx(1475),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1811),
      ox = Hx(1803),
      fx = Hx(2589),
      cx = Hx(2395),
      Tx = Hx(1482);

    function px(xx) {
      return Array.isArray(xx) ? xx.map((xx => "object" === typeof xx && "style" in xx && xx.style ? {
        ...xx,
        style: {
          ...xx.style,
          colour: void 0,
          color: void 0
        }
      } : xx)) : xx
    }

    function hx(xx) {
      var Ex, Hx;
      let {
        title: rx,
        buttonText: hx,
        onClick: Px,
        analyticsClick: Zx,
        touchPressOn: jx,
        compact: Yx = !1
      } = xx;
      return (0, Tx.jsxs)(Kx.b, {
        level: 2,
        className: vx()("ShopHyperOffer", {
          Compact: Yx
        }),
        "data-pad-focusable": !0,
        ...(0, Bx.getAnalyticsClickAttributes)(Zx),
        ...jx ? (0, ox.f)(Px, jx) : {
          onClick: Px
        },
        children: [(0, Tx.jsx)(fx.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Tx.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Tx.jsx)(cx.c, {
            text: null !== (Ex = px(rx)) && void 0 !== Ex ? Ex : ""
          })
        }), !Yx && void 0 !== hx && (0, Tx.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Tx.jsx)(cx.c, {
            text: null !== (Hx = px(hx)) && void 0 !== Hx ? Hx : ""
          })
        })]
      })
    }
  },
  7280: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        columns: Ex,
        rows: Hx,
        getRowKey: rx,
        renderRow: ox,
        className: fx
      } = xx;
      return (0, Bx.jsxs)("table", {
        className: vx()("Table", fx),
        children: [(0, Bx.jsx)("thead", {
          children: (0, Bx.jsx)("tr", {
            children: Ex.map((xx => (0, Bx.jsx)("th", {
              children: xx.header
            }, xx.key)))
          })
        }), (0, Bx.jsx)("tbody", {
          children: Hx.map(((xx, Ex) => (0, Bx.jsx)(Kx.Fragment, {
            children: ox(xx, Ex)
          }, rx(xx))))
        })]
      })
    }
  },
  40722: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      f: () => rx,
      i: () => vx
    });
    var Kx = Hx(76);

    function rx(xx) {
      return ox(xx, fx)
    }

    function vx(xx) {
      return ox(xx, cx)
    }

    function Bx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function ox(xx, Ex) {
      const [, Hx] = (0, Kx.useState)(null);
      return (0, Kx.useEffect)((() => {
        if (0 === xx) return;
        const Kx = window.setInterval((() => {
          const Kx = Ex(xx);
          Hx((Ex => (null === Ex || void 0 === Ex ? void 0 : Ex.endsAt) === xx && Ex.value === Kx ? Ex : {
            endsAt: xx,
            value: Kx
          }))
        }), 250);
        return () => {
          window.clearInterval(Kx)
        }
      }), [xx, Ex]), Ex(xx)
    }

    function fx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function cx(xx) {
      return Math.max(0, Math.ceil(fx(xx)))
    }
  },
  11376: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      f: () => rx
    });
    let Kx = null;
    const rx = function(xx) {
        const Ex = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Kx = Ex, () => {
          Kx === Ex && (Kx = null)
        }
      },
      vx = () => {
        var xx;
        return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
      }
  },
  64211: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx
    });
    const Kx = 1e3;

    function rx(xx, Ex) {
      const Hx = performance.now() + xx;
      return 0 !== Ex && Math.abs(Hx - Ex) < Kx ? Ex : Hx
    }
  },
  40505: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Tx,
      e: () => vx,
      h: () => hx,
      k: () => ox,
      l: () => fx,
      o: () => Px,
      r: () => cx
    });
    var Kx = Hx(30),
      rx = Hx(1646);
    const vx = "clientGameKillfeedChanged";
    let Bx = null;

    function ox() {
      return (0, rx.e)() ? null : Bx
    }

    function fx() {
      Kx.l.ap(vx)
    }

    function cx(xx) {
      return Bx = xx, fx(), () => {
        Bx === xx && (Bx = null, fx())
      }
    }
    const Tx = "clientGameHeldItemLabelChanged";
    let px = null;

    function hx() {
      return (0, rx.e)() ? null : px
    }

    function Px(xx) {
      return px = xx, Kx.l.ap(Tx), () => {
        px === xx && (px = null, Kx.l.ap(Tx))
      }
    }
  },
  64202: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      g: () => Bx
    });
    var Kx = Hx(30),
      rx = Hx(1724);
    class vx {
      constructor(xx, Ex) {
        this.sliceEvent = xx, this.slices = Ex, this.seq = 0
      }
      get(xx) {
        return this.slices[xx]
      }
      set(xx, Ex) {
        this.slices[xx] = Ex, Kx.l.ap(this.sliceEvent(xx), Ex, !0)
      }
      entry(xx) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: xx
        }
      }
    }

    function Bx(xx, Ex) {
      return (0, rx.c)(xx.sliceEvent(Ex), (() => xx.get(Ex)))
    }
  },
  64231: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(40687),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        place: Ex,
        hidden: Hx = !1,
        children: Kx
      } = xx;
      return "OverHotbar" !== Ex ? (0, Bx.jsx)("div", {
        className: rx()("ClientGameCentreSlot", Ex, {
          Hidden: Hx
        }),
        children: Kx
      }) : (0, Bx.jsx)(vx.g, {
        children: (0, Bx.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Bx.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Kx
          })
        })
      })
    }
  },
  64214: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx
    });
    var Kx = Hx(2487),
      rx = Hx(64200),
      vx = Hx(1482);

    function Bx(xx) {
      let {
        status: Ex,
        cards: Hx
      } = xx;
      const Bx = (0, Kx.m)("localPlayerAlive");
      return (0, rx.j)() ? null : (0, vx.jsxs)(vx.Fragment, {
        children: [Ex, Bx && Hx]
      })
    }
  },
  64216: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx,
      h: () => dx,
      l: () => Zx,
      p: () => Sx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1700),
      ox = Hx(1475),
      fx = Hx(37679),
      cx = Hx(40722),
      Tx = Hx(25),
      px = Hx(1391),
      hx = Hx(1482);
    const Px = 10;

    function Zx(xx) {
      let {
        waiting: Ex,
        waitingFor: Hx,
        startsAt: rx,
        lead: vx,
        children: Bx
      } = xx;
      const [cx, Tx] = (0, Kx.useState)(null), [px, Px] = (0, Kx.useState)(null), {
        top: Zx
      } = (0, fx.B)(cx, px);
      return (0, hx.jsx)("div", {
        ref: Px,
        className: "LobbyStatusContainer",
        style: null === Zx ? void 0 : {
          top: Zx
        },
        children: (0, hx.jsxs)("div", {
          ref: Tx,
          className: "LobbyStatus",
          children: [(0, hx.jsx)(jx, {
            waiting: Ex,
            waitingFor: Hx,
            startsAt: rx,
            lead: vx
          }), void 0 !== Bx && (0, hx.jsx)(ox.b, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: Bx
          })]
        })
      })
    }

    function jx(xx) {
      let {
        waiting: Ex,
        waitingFor: Hx,
        startsAt: Kx,
        lead: rx
      } = xx;
      const {
        t: Bx
      } = (0, px.J)(), fx = (0, cx.i)(Ex ? 0 : Kx);
      return (0, hx.jsxs)(ox.b, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== rx && (0, hx.jsx)("span", {
          className: "LobbyCountdownLead",
          children: rx
        }), Ex && (0, hx.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Hx ? Bx("clientGameLobby:waiting") : Bx(1 === Hx ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Hx
          })
        }), !Ex && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Bx("clientGameLobby:startingIn")
          }), (0, hx.jsx)("span", {
            className: vx()("LobbyCountdownTime", {
              Soon: fx < Px
            }),
            children: (0, cx.d)(fx)
          })]
        })]
      })
    }

    function Yx(xx) {
      let {
        count: Ex,
        cap: Hx,
        mine: Kx,
        style: rx,
        label: Bx,
        className: ox,
        title: fx
      } = xx;
      const {
        t: cx
      } = (0, px.J)();
      return (0, hx.jsxs)("span", {
        className: vx()("LobbyPad", ox, {
          Mine: Kx,
          Full: Ex >= Hx
        }),
        style: rx,
        title: fx,
        children: [Bx, (0, hx.jsx)("span", {
          className: "LobbyPadCount",
          children: cx("clientGameLobby:teamCount", {
            count: Ex,
            cap: Hx
          })
        })]
      })
    }

    function Sx(xx) {
      let {
        onPad: Ex
      } = xx;
      const {
        t: Hx
      } = (0, px.J)(), {
        isTouchScreen: Kx
      } = (0, Tx.j)(["isTouchScreen"]);
      return (0, hx.jsx)("span", {
        className: "LobbyTeamHint",
        children: Hx(Kx ? "clientGameLobby:teamHintTouch" : Ex ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function dx(xx) {
      let {
        count: Ex,
        max: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)();
      return (0, hx.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, hx.jsx)(Bx.c, {
          name: "user-group"
        }), Kx("clientGameLobby:players", {
          count: Ex,
          max: Hx
        })]
      })
    }
  },
  64180: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx,
      g: () => fx
    });
    var Kx = Hx(64186),
      rx = Hx(44395),
      vx = Hx(30);
    const Bx = "clientGame:mapVote";
    class ox {
      constructor(xx, Ex) {
        this.ap = xx, this.api = Ex, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = xx => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: xx
          }), this.flush()
        }, this.addMap = (xx, Ex) => {
          this.api.sendMessageToServer(Kx.e, {
            lobbyMapKey: xx,
            shownPrice: Ex
          })
        }, this.showAddMap = xx => {
          this.api.sendMessageToServer(Kx.i, {
            shown: xx
          })
        }, this.setHidden = xx => {
          this.set({
            ...this.view,
            hidden: xx
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(xx) {
        const Ex = xx.map((xx => xx[0])).join("\n");
        if (Ex !== this.cardsKey) return this.cardsKey = Ex, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Hx = this.view.pending;
        if (null === Hx) return;
        const Kx = xx.find((xx => xx[0] === Hx));
        (!Kx || Kx[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const xx = this.view.pending;
        this.unsent && null !== xx && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Kx.m, {
          lobbyMapKey: xx
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== xx || this.set({
            ...this.view,
            pending: null
          })
        }), rx.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(xx) {
        this.view = xx, this.ap(xx)
      }
    }

    function fx(xx) {
      return new ox((xx => {
        vx.l.ap(Bx, xx, !0)
      }), xx)
    }
  },
  64218: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => PE
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(64186),
      ox = Hx(40687),
      fx = Hx(1700),
      cx = Hx(37489),
      Tx = Hx(2511),
      px = Hx(2504),
      hx = Hx(7273),
      Px = Hx(1475),
      Zx = Hx(3978),
      jx = Hx(2398),
      Yx = Hx(6404),
      Sx = Hx(4921),
      dx = Hx(1766),
      Gx = Hx(1513),
      ux = Hx(1520),
      ax = Hx(25),
      Rx = Hx(2487),
      tx = Hx(1391),
      Ax = Hx(1803),
      bx = Hx(64180),
      Qx = Hx(960),
      nx = Hx(142);
    const wx = {
      [Bx.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Qx.t
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Dx(xx) {
      var Ex;
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wx;
      return null !== (Ex = (0, nx.b)(Hx, xx)) && void 0 !== Ex ? Ex : null
    }
    var Fx = Hx(44395),
      Xx = Hx(2087),
      qx = Hx(4416);
    var gx = Hx(3992),
      Vx = Hx(2437),
      Ix = Hx(1595),
      lx = Hx(1452),
      yx = Hx(4353),
      Ux = Hx(1482);
    const kx = 1e4,
      Mx = 6e4;
    let Jx = null;

    function ex() {
      var xx, Ex;
      return null !== (xx = null === (Ex = Dx(Bx.d)) || void 0 === Ex ? void 0 : Ex.price) && void 0 !== xx ? xx : null
    }

    function mx(xx, Ex, Hx, rx) {
      const {
        t: vx
      } = (0, tx.J)(), [ox, fx] = (0, Kx.useState)(!1), [cx, Tx] = (0, Kx.useState)(!1), px = rx && "open" === (null === xx || void 0 === xx ? void 0 : xx[0]) ? xx[1] : null, hx = rx && "pending" === (null === xx || void 0 === xx ? void 0 : xx[0]);
      (0, Kx.useEffect)((() => {
        if (!rx) return;
        Ex.showAddMap(!0);
        const xx = setInterval((() => {
          Ex.showAddMap(!0)
        }), kx);
        return () => {
          clearInterval(xx), Ex.showAddMap(!1)
        }
      }), [rx, Ex]), (0, Kx.useEffect)((() => {
        if (!cx) return;
        const xx = setTimeout((() => {
          Tx(!1)
        }), Fx.c);
        return () => {
          clearTimeout(xx)
        }
      }), [cx, xx]);
      const Px = hx || void 0 !== xx && null !== xx && "open" !== xx[0];
      (0, Kx.useEffect)((() => {
        Px && cx && Tx(!1)
      }), [Px, cx]), (0, Kx.useEffect)((() => {
        null === px && fx(!1)
      }), [px]);
      return {
        maps: px,
        adding: hx || cx,
        pickerOpen: ox && null !== px,
        pressAdd: () => {
          (0, Xx.i)({
            id: "map_vote.add_map"
          }), fx(!0)
        },
        pressBack: () => {
          (0, Xx.i)({
            id: "map_vote.add_map_back"
          }), fx(!1)
        },
        buy: xx => {
          const [Kx, rx, ox] = xx;
          (0, Xx.i)({
            id: "map_vote.add_map_pick",
            value: Kx
          });
          const cx = function() {
            var xx, Ex;
            const Hx = null !== (xx = null === (Ex = yx.premiumCurrencyWalletStore.getState().data) || void 0 === Ex ? void 0 : Ex.balance) && void 0 !== xx ? xx : null,
              Kx = ex();
            if (null === Hx || null === Kx) return null;
            return Hx < Kx ? "short" : "decline"
          }();
          (async function(xx, Ex, Hx) {
            const Kx = Dx(xx);
            return null === Kx ? null : await (0, qx.j)(Ex, Hx, Kx.price, `inGameItem:${xx}`) ? Kx.price : null
          })(Bx.d, vx("mapPick:confirmTitle", {
            map: rx
          }), (0, Ux.jsx)(Lx, {
            name: rx,
            src: `/textures/games/${Hx}/${ox}`
          })).then((xx => {
            (0, Xx.i)({
              id: "map_vote.add_map_confirm",
              value: null !== xx ? "buy" : null !== cx && void 0 !== cx ? cx : "unknown"
            }), null !== xx && (fx(!1), Tx(!0), Ex.addMap(Kx, xx))
          }))
        }
      }
    }

    function Lx(xx) {
      let {
        name: Ex,
        src: Hx
      } = xx;
      const {
        t: Kx
      } = (0, tx.J)();
      return (0, Ux.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, Ux.jsx)("img", {
          alt: "",
          src: Hx
        }), (0, Ux.jsx)("div", {
          className: "MapAddConfirmName",
          children: Ex
        }), (0, Ux.jsx)("div", {
          className: "MapAddConfirmText",
          children: Kx("mapPick:confirmText")
        })]
      })
    }

    function Ox(xx) {
      let {
        price: Ex
      } = xx;
      return (0, Ux.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, Ux.jsx)(gx.f, {}), Ex]
      })
    }

    function Wx(xx) {
      let {
        adding: Ex,
        price: Hx,
        onOpen: Kx
      } = xx;
      const {
        t: rx
      } = (0, tx.J)();
      return (0, Ux.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: Ex,
        ...(0, Ax.f)(Kx, "pointerup"),
        children: [(0, Ux.jsx)(fx.c, {
          name: "plus"
        }), rx(Ex ? "mapPick:adding" : "mapPick:addMapShort"), !Ex && (0, Ux.jsx)(Ox, {
          price: Hx
        })]
      })
    }

    function ix(xx) {
      let {
        maps: Ex,
        imageDir: Hx,
        onPick: Kx,
        onBack: rx
      } = xx;
      const {
        t: vx
      } = (0, tx.J)();
      return (0, Ux.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, Ux.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, Ux.jsx)("span", {
            className: "MapVoteTitle",
            children: vx("mapPick:pickTitle")
          }), (0, Ux.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Ax.f)(rx, "pointerup"),
            children: [(0, Ux.jsx)(fx.c, {
              name: "arrow-left"
            }), vx("mapPick:back")]
          })]
        }), (0, Ux.jsx)("div", {
          className: "MapAddPickerMaps",
          children: Ex.map((xx => {
            const [Ex, rx, vx] = xx;
            return (0, Ux.jsx)(zx, {
              name: rx,
              src: `/textures/games/${Hx}/${vx}`,
              onPick: () => {
                Kx(xx)
              }
            }, Ex)
          }))
        })]
      })
    }

    function zx(xx) {
      let {
        name: Ex,
        src: Hx,
        onPick: rx
      } = xx;
      const [vx, Bx] = (0, Kx.useState)(!1);
      return (0, Ux.jsxs)(Px.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Ax.f)(rx, "pointerup"),
        children: [(0, Ux.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !vx && (0, Ux.jsx)("img", {
            alt: "",
            src: Hx,
            onError: () => {
              Bx(!0)
            }
          })
        }), (0, Ux.jsx)("span", {
          className: "MapAddPickerMapName",
          children: Ex
        })]
      })
    }

    function Nx(xx) {
      var Ex;
      let {
        addedBy: Hx
      } = xx;
      const {
        t: Kx
      } = (0, tx.J)(), rx = null === (Ex = (0, Rx.m)("players").byId[Hx]) || void 0 === Ex ? void 0 : Ex.name, vx = rx ? Kx("mapPick:addedBy", {
        player: (0, lx.f)(rx, Vx.gameBridge.latest("hiddenPlayerNames"))
      }) : Kx("mapPick:addedTag");
      return (0, Ux.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, Ux.jsx)(fx.c, {
          name: "plus"
        }), (0, Ux.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: vx
        })]
      })
    }
    var Cx = Hx(4149),
      sx = Hx(2580),
      xE = Hx(5866),
      EE = Hx(1319),
      HE = Hx(30);
    const KE = 4,
      rE = 1e3,
      vE = [".LobbyStatus"],
      BE = [...vE, ".ChatIconWrapper", ".ChatInputWrapper"],
      oE = [...BE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      fE = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      cE = [...fE, ".HotBarContainer.Touch .TouchInventoryKey"];
    const TE = "mapVoteStrip",
      pE = 8;

    function hE() {
      const xx = (0, Gx.n)();
      return 1 === xx.length && xx[0] === TE && ((0, Gx.o)(TE), !0)
    }

    function PE(xx) {
      var Ex, Hx, rx, hx, Zx;
      let {
        maps: Gx,
        myVoteWeight: Rx,
        votes: nx,
        imageDir: wx,
        mutationLabel: Dx,
        className: Fx,
        mapAdd: qx
      } = xx;
      const {
        t: gx
      } = (0, tx.J)(), Vx = Rx > 1, lx = (0, Tx.f)(), yx = !Vx && lx, [kx, Lx] = (0, Kx.useState)(null), Ox = (0, dx.j)(bx.c, nx.getView()), {
        isTouchScreen: zx,
        openInGameMenuName: Nx,
        openEverythingMenuName: pE,
        loadingOverlayVisible: PE
      } = (0, ax.j)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), jE = function(xx, Ex) {
        const [Hx, rx] = (0, Kx.useState)(null);
        return (0, Kx.useLayoutEffect)((() => {
          if (!xx) return;
          const Hx = () => {
            const Hx = xx.getBoundingClientRect(),
              Kx = xx => [...document.querySelectorAll(xx.join(","))].flatMap((xx => {
                const Ex = xx.getBoundingClientRect(),
                  Kx = (Ex.left + Ex.right) / 2,
                  rx = (0, sx.c)(xx) && !xx.closest(".HudPreviewStage");
                return Ex.width > 0 && Ex.height > 0 && Kx > Hx.left && Kx < Hx.right && rx ? [Ex] : []
              })),
              vx = Ex && matchMedia("(orientation: portrait)").matches,
              Bx = Ex && ((0, EE.j)(window.innerWidth, window.innerHeight) || matchMedia(EE.d).matches);
            let ox = vx ? BE : vE;
            Bx && (ox = oE);
            let fx = 0;
            for (const xx of Kx(ox)) fx = Math.max(fx, xx.bottom);
            let cx = vx && !Bx ? window.innerHeight / 2 : window.innerHeight;
            for (const xx of Kx(Bx ? fE : cE)) cx = Math.min(cx, xx.top);
            const Tx = {
              top: fx + KE,
              bottom: Math.max(fx + KE, cx - KE)
            };
            rx((xx => (null === xx || void 0 === xx ? void 0 : xx.top) === Tx.top && xx.bottom === Tx.bottom ? xx : Tx))
          };
          let Kx = 0;
          const vx = () => {
            cancelAnimationFrame(Kx), Kx = requestAnimationFrame(Hx)
          };
          Hx();
          const Bx = setInterval(Hx, rE);
          window.addEventListener("resize", vx);
          const ox = [(0, HE.p)(Cx.h, vx), (0, HE.p)(xE.c, vx)];
          return () => {
            clearInterval(Bx), cancelAnimationFrame(Kx), window.removeEventListener("resize", vx);
            for (const xx of ox) xx()
          }
        }), [xx, Ex]), Hx
      }(kx, zx), YE = function() {
        const xx = !1,
          [Ex, Hx] = (0, Kx.useState)(!0 === Jx);
        return (0, Kx.useEffect)((() => {
          let xx = !0;
          return (0, Ix.j)(Qx.t, {
            maxAgeMs: Mx
          }).catch((() => null)).then((Ex => {
            Jx = null !== Ex && void 0 !== Ex ? Ex : Jx, xx && Hx(!0 === Jx)
          })), () => {
            xx = !1
          }
        }), [xx]), Ex
      }(), SE = mx(qx, nx, wx, YE), dE = ex(), GE = YE && null !== dE && (null !== SE.maps || SE.adding), uE = null !== Nx || null !== pE;
      ! function(xx) {
        const Ex = (0, Kx.useRef)(!1);
        (0, Kx.useEffect)((() => {
          xx && !Ex.current && (Ex.current = !0, (0, Xx.i)({
            id: "map_vote.add_map_shown"
          }))
        }), [xx])
      }(GE && !SE.adding && !Ox.hidden && !PE && !uE);
      const aE = (0, Sx.b)(),
        RE = !zx && !Ox.hidden && !uE && !aE;
      (0, Yx.b)(!0, RE, TE, !0);
      const tE = RE && !PE;
      (0, Kx.useEffect)((() => {
        if (!tE) return;
        const xx = xx => {
          var Ex;
          xx.isTrusted && "mouse" === xx.pointerType && xx.target === (null === (Ex = (0, ux.W)().gameRender()) || void 0 === Ex ? void 0 : Ex.canvas) && hE() && nx.setHidden(!0)
        };
        return window.addEventListener("pointerdown", xx, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", xx, {
            capture: !0
          })
        }
      }), [tE, nx]);
      const AE = yx && !PE;
      (0, Kx.useEffect)((() => {
        AE && (0, px.d)()
      }), [AE]);
      const bE = null !== (Ex = null !== (Hx = Ox.pending) && void 0 !== Hx ? Hx : null === (rx = Gx.find((xx => xx[6]))) || void 0 === rx ? void 0 : rx[0]) && void 0 !== Ex ? Ex : null,
        QE = null !== (hx = null === (Zx = Gx.find((xx => xx[0] === bE))) || void 0 === Zx ? void 0 : Zx[1]) && void 0 !== hx ? hx : null;
      return PE ? null : Ox.hidden ? (0, Ux.jsx)(ox.g, {
        children: (0, Ux.jsxs)(Px.b, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Ax.f)((() => {
            nx.setHidden(!1)
          }), "pointerup"),
          children: [(0, Ux.jsx)("span", {
            className: "MapVoteChipLabel",
            children: gx("clientGameLobby:mapVote")
          }), (0, Ux.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== QE && void 0 !== QE ? QE : gx("clientGameLobby:notVoted")
          }), !zx && (0, Ux.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [gx("clientGameLobby:voteInShop"), (0, Ux.jsx)(jx.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Ux.jsx)(fx.c, {
            name: "angle-up"
          })]
        })
      }) : (0, Ux.jsx)("div", {
        className: vx()("MapVoteOverlay", {
          Touch: zx
        }),
        style: null === jE ? void 0 : {
          top: jE.top,
          height: jE.bottom - jE.top
        },
        children: (0, Ux.jsxs)(Px.b, {
          level: 3,
          surface: "hud",
          ref: Lx,
          className: vx()("MapVoteStrip", Fx, {
            Touch: zx
          }),
          children: [(0, Ux.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Ux.jsx)("span", {
              className: "MapVoteTitle",
              children: gx("clientGameLobby:voteTitle")
            }), (0, Ux.jsx)("span", {
              className: "MapVoteHint",
              children: gx("clientGameLobby:voteHint")
            }), yx && (0, Ux.jsx)(cx.c, {
              title: gx("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, px.c)()
              }
            }), GE && (0, Ux.jsx)(Wx, {
              adding: SE.adding,
              price: dE,
              onOpen: () => {
                SE.adding || SE.pressAdd()
              }
            }), (0, Ux.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Ax.f)((() => {
                nx.setHidden(!0)
              }), "pointerup"),
              children: [gx("clientGameLobby:hide"), (0, Ux.jsx)(fx.c, {
                name: "angle-down"
              })]
            })]
          }), Vx && (0, Ux.jsx)("div", {
            className: "MapVoteHyperLine",
            children: gx("hyperMapVote:yourVoteCounts")
          }), SE.pickerOpen && null !== SE.maps && (0, Ux.jsx)(ix, {
            maps: SE.maps,
            imageDir: wx,
            onPick: SE.buy,
            onBack: SE.pressBack
          }), (0, Ux.jsx)("div", {
            className: "MapVoteCards",
            hidden: SE.pickerOpen,
            style: {
              "--map-cards": Gx.length
            },
            children: Gx.map(((xx, Ex) => (0, Ux.jsx)(ZE, {
              map: xx,
              chance: (0, Bx.n)(Gx, Ex),
              mine: bE === xx[0],
              onVote: xx => {
                nx.vote(xx), hE()
              },
              showHeads: !zx,
              imageDir: wx,
              mutationLabel: Dx(xx[3]),
              addShown: YE
            }, xx[0])))
          })]
        })
      })
    }

    function ZE(xx) {
      let {
        map: Ex,
        chance: Hx,
        mine: rx,
        onVote: Bx,
        showHeads: ox,
        imageDir: cx,
        mutationLabel: Tx,
        addShown: px
      } = xx;
      const {
        t: Zx
      } = (0, tx.J)(), [jx, Yx, Sx, , dx, , , Gx, ux, ax] = Ex, [Rx, bx] = (0, Kx.useState)(!1);
      return (0, Ux.jsxs)(Px.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: vx()("MapVoteCard", {
          Mine: rx
        }),
        "aria-pressed": rx,
        ...(0, Ax.f)((() => {
          rx || Bx(jx)
        }), "pointerup"),
        children: [(0, Ux.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== ux && (0, Ux.jsx)(hx.c, {
            game: {
              schematicId: ux
            }
          }), null === ux && !Rx && (0, Ux.jsx)("img", {
            alt: "",
            src: `/textures/games/${cx}/${Sx}`,
            onError: () => {
              bx(!0)
            }
          }), dx && (0, Ux.jsx)("span", {
            className: "MapVoteCardNew",
            children: Zx("clientGameLobby:new")
          }), ax && px && (0, Ux.jsx)(Nx, {
            addedBy: ax
          }), null !== Tx && (0, Ux.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Tx
          }), !rx && (0, Ux.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Zx("clientGameLobby:vote")
          }), rx && (0, Ux.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Ux.jsx)(fx.c, {
              name: "check"
            })
          })]
        }), (0, Ux.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Ux.jsx)("span", {
            className: "MapVoteCardName",
            children: Yx
          }), (0, Ux.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Gx.length, (0, Ux.jsx)(fx.c, {
              name: "user"
            })]
          })]
        }), (0, Ux.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Ux.jsx)("i", {
            style: {
              width: `${Hx}%`
            }
          })
        }), (0, Ux.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [ox && (0, Ux.jsx)(jE, {
            voters: Gx
          }), (0, Ux.jsx)("span", {
            className: "MapVoteCardChance",
            children: Zx("clientGameLobby:chance", {
              percent: Hx
            })
          })]
        })]
      })
    }

    function jE(xx) {
      let {
        voters: Ex
      } = xx;
      const Hx = (0, Rx.m)("players");
      return (0, Ux.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Ex.slice(0, pE).map((xx => {
          var Ex;
          const Kx = null === (Ex = Hx.byId[xx]) || void 0 === Ex ? void 0 : Ex.cosmetics;
          return Kx && (0, Ux.jsx)(Zx.b, {
            cosmetics: Kx
          }, xx)
        }))
      })
    }
  },
  64195: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      j: () => Px,
      e: () => jx,
      f: () => Zx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1700),
      Bx = Hx(1475),
      ox = Hx(1772),
      fx = Hx(6412),
      cx = Hx(7280),
      Tx = Hx(4058),
      px = Hx(64200),
      hx = Hx(1482);

    function Px(xx) {
      let {
        titleId: Ex,
        title: Hx,
        meta: Kx,
        leading: cx,
        className: px,
        children: Px,
        footer: Zx
      } = xx;
      return (0, hx.jsx)(fx.b, {
        close: Tx.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, hx.jsxs)(Bx.b, {
          as: "section",
          level: 3,
          surface: "page",
          className: rx()("MatchBoard", px),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Ex,
          children: [(0, hx.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [cx, (0, hx.jsxs)("h2", {
              id: Ex,
              className: "SmallTextBold",
              children: [(0, hx.jsx)(vx.c, {
                name: "list"
              }), Hx]
            }), (0, hx.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Kx
            }), (0, hx.jsx)(ox.k, {
              className: "MatchBoardClose",
              onClick: Tx.r
            })]
          }), (0, hx.jsx)("div", {
            className: "MatchBoardColumns",
            children: Px
          }), Zx && (0, hx.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Zx
          })]
        })
      })
    }

    function Zx(xx) {
      let {
        columns: Ex,
        teamStyle: Hx,
        rows: Kx,
        getRowKey: vx,
        renderRow: ox,
        className: fx,
        card: Tx = !1
      } = xx;
      const px = (0, hx.jsx)(cx.b, {
        className: rx()("MatchBoardTable", {
          Team: void 0 !== Hx
        }),
        columns: Ex,
        rows: Kx,
        getRowKey: vx,
        renderRow: ox
      });
      return Tx ? (0, hx.jsx)(Bx.b, {
        level: 2,
        surface: "content",
        className: rx()("MatchBoardColumn", fx),
        style: Hx,
        children: px
      }) : (0, hx.jsx)("div", {
        className: rx()("MatchBoardColumn", fx),
        style: Hx,
        children: px
      })
    }

    function jx(xx) {
      let {
        playerId: Ex,
        name: Hx,
        mine: Kx,
        dead: vx,
        values: Bx,
        lead: ox,
        note: fx,
        style: cx
      } = xx;
      return (0, hx.jsxs)("tr", {
        className: rx()({
          Mine: Kx,
          Dead: vx
        }),
        style: cx,
        children: [(0, hx.jsx)("td", {
          children: (0, hx.jsxs)("span", {
            className: "MatchBoardName",
            children: [ox, (0, hx.jsx)(px.c, {
              playerId: Ex
            }), (0, hx.jsx)("span", {
              className: "MatchBoardNameText",
              children: Hx
            }), fx && (0, hx.jsx)("small", {
              className: "MatchBoardNote",
              children: fx
            })]
          })
        }), Bx.map(((xx, Ex) => (0, hx.jsx)("td", {
          children: xx
        }, Ex)))]
      })
    }
  },
  64258: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => cx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1700),
      Bx = Hx(1482);
    const ox = 19,
      fx = 2 * Math.PI * ox;

    function cx(xx) {
      let {
        secondsLeft: Ex,
        totalSeconds: Hx,
        done: Kx,
        className: cx
      } = xx;
      const Tx = Hx > 0 ? Math.min(1, Ex / Hx) : 0;
      return (0, Bx.jsxs)("div", {
        className: rx()("MatchCountdownRing", cx),
        children: [(0, Bx.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Bx.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: ox
          }), (0, Bx.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: ox,
            strokeDasharray: fx,
            strokeDashoffset: fx * (1 - (Kx ? 0 : Tx))
          })]
        }), (0, Bx.jsxs)("b", {
          className: "FullyFancyText",
          children: [Kx && (0, Bx.jsx)(vx.c, {
            name: "check"
          }), !Kx && Ex]
        })]
      })
    }
  },
  64251: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx
    });
    var Kx = Hx(1700),
      rx = Hx(1475),
      vx = Hx(64258),
      Bx = Hx(64200),
      ox = Hx(1482);

    function fx(xx) {
      let {
        killerId: Ex,
        eyebrow: Hx,
        title: fx,
        detail: cx,
        state: Tx
      } = xx;
      return (0, ox.jsxs)(rx.b, {
        level: 2,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== Ex && (0, ox.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, ox.jsx)(Bx.c, {
            playerId: Ex
          })
        }), null === Ex && (0, ox.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, ox.jsx)(Kx.c, {
            name: "skull"
          })
        }), (0, ox.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Hx && (0, ox.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Hx
          }), (0, ox.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: fx
          }), cx && (0, ox.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: cx
          })]
        }), (0, ox.jsx)(vx.b, {
          secondsLeft: Tx.secondsLeft,
          totalSeconds: Tx.totalSeconds,
          done: Tx.alive || Tx.secondsLeft <= 0
        })]
      })
    }
  },
  64200: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx,
      f: () => Yx,
      h: () => jx,
      i: () => Px,
      j: () => Zx,
      l: () => px
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(2487),
      ox = Hx(3978),
      fx = Hx(1475),
      cx = Hx(1452),
      Tx = Hx(1482);

    function px() {
      const xx = (0, Bx.m)("hiddenPlayerNames");
      return (0, Kx.useCallback)((Ex => "" === Ex ? "" : (0, cx.f)(Ex, xx)), [xx])
    }

    function hx(xx) {
      var Ex;
      let {
        playerId: Hx
      } = xx;
      const Kx = null === (Ex = (0, Bx.m)("players").byId[Hx]) || void 0 === Ex ? void 0 : Ex.cosmetics;
      return (0, Tx.jsx)(ox.b, {
        cosmetics: null !== Kx && void 0 !== Kx ? Kx : {}
      })
    }

    function Px() {
      return (0, Bx.l)("players", (xx => xx.localId))
    }

    function Zx() {
      return (0, Bx.l)("connectedGame", (xx => xx.replay))
    }

    function jx(xx) {
      let {
        icon: Ex,
        value: Hx,
        label: Kx,
        gold: rx = !1,
        surface: Bx
      } = xx;
      return (0, Tx.jsxs)(fx.b, {
        level: 2,
        surface: Bx,
        className: "MatchStat",
        children: [(0, Tx.jsxs)("b", {
          className: vx()("FullyFancyText", {
            Gold: rx
          }),
          children: [Ex, Hx]
        }), (0, Tx.jsx)("span", {
          className: "SmallTextBold",
          children: Kx
        })]
      })
    }

    function Yx(xx) {
      let {
        children: Ex
      } = xx;
      return (0, Tx.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Ex
      })
    }
  },
  64247: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    var Kx = Hx(76),
      rx = Hx(4058);

    function vx(xx) {
      (0, Kx.useEffect)((() => {
        if (!xx) return;
        const Ex = (0, rx.H)(rx.D);
        return () => {
          Ex(), (0, rx.n)()
        }
      }), [xx])
    }
  },
  64243: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => Bx
    });
    var Kx = Hx(76);
    const rx = 3e3;

    function vx(xx, Ex) {
      return xx >= Ex - rx
    }

    function Bx(xx, Ex) {
      var Hx;
      const rx = (0, Kx.useRef)(performance.now()),
        Bx = (0, Kx.useRef)(Ex);
      !Ex && Bx.current && (rx.current = performance.now()), Bx.current = Ex;
      const ox = (0, Kx.useRef)(null);
      return xx && vx(xx.at, rx.current) && (ox.current = {
        diedAt: rx.current,
        wire: xx.wire
      }), (null === (Hx = ox.current) || void 0 === Hx ? void 0 : Hx.diedAt) === rx.current ? ox.current.wire : null
    }
  },
  64224: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx
    });
    var Kx = Hx(64226);
    const rx = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function vx(xx, Ex) {
      (0, Kx.d)(null === Ex ? null : xx, Ex, rx)
    }
  },
  64226: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox
    });
    var Kx = Hx(76),
      rx = Hx(37679),
      vx = Hx(30),
      Bx = Hx(2185);

    function ox(xx, Ex, Hx, ox) {
      const fx = (0, Kx.useRef)(ox);
      fx.current = ox, (0, Kx.useLayoutEffect)((() => {
        if (!xx) return;
        const {
          offsetVar: Ex,
          gapRem: Kx,
          find: ox,
          watch: cx
        } = Hx, Tx = xx => {
          const Hx = null === xx ? "" : `${xx}px`;
          document.body.style.getPropertyValue(Ex) !== Hx && (document.body.style.setProperty(Ex, Hx), vx.l.ap(rx.f))
        }, px = new ResizeObserver((() => {
          Px()
        }));
        px.observe(xx);
        let hx = [];
        const Px = () => {
          var Ex;
          (() => {
            const xx = [rx.g, ...void 0 === cx ? [] : [cx]].map((xx => document.querySelector(xx))).filter((xx => null !== xx));
            hx = (0, rx.t)(px, hx, xx)
          })();
          const Hx = xx.getBoundingClientRect(),
            vx = ox(Hx);
          if (null === (Ex = fx.current) || void 0 === Ex || Ex.call(fx, vx ? {
              part: vx,
              rect: Hx
            } : null), !vx) return void Tx(null);
          const Px = Kx * (0, Bx.getRemInPx)(),
            Zx = vx.getBoundingClientRect().top - parseFloat(getComputedStyle(vx).marginTop);
          Tx(Math.max(Math.ceil(Px), Math.ceil(Hx.bottom + rx.j - Zx)))
        };
        Px(), window.addEventListener("resize", Px);
        const Zx = setInterval(Px, rx.c);
        return () => {
          var xx;
          clearInterval(Zx), px.disconnect(), window.removeEventListener("resize", Px), Tx(null), null === (xx = fx.current) || void 0 === xx || xx.call(fx, null)
        }
      }), [xx, Ex, Hx])
    }
  },
  64236: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rx
    });
    var Kx = Hx(76);

    function rx(xx) {
      const [Ex, Hx] = (0, Kx.useReducer)((xx => xx + 1), 0);
      (0, Kx.useEffect)((() => {
        const Ex = xx - performance.now();
        if (0 === xx || Ex <= 0) return;
        const Kx = window.setTimeout(Hx, Math.ceil(Ex));
        return () => {
          window.clearTimeout(Kx)
        }
      }), [xx, Ex])
    }
  },
  40256: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      i: () => vx
    });
    var Kx = Hx(76);
    class rx {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function vx(xx) {
      const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
      return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
        Hx(xx.get())
      })))), [xx]), Ex
    }
  },
  64186: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      e: () => vx,
      i: () => Bx,
      m: () => Kx,
      n: () => rx
    });
    const Kx = "lobbyMapVote";

    function rx(xx, Ex) {
      const Hx = xx.reduce(((xx, Ex) => xx + Ex[5]), 0);
      return 0 === Hx ? 0 === xx.length ? 0 : Math.round(100 / xx.length) : Math.round(xx[Ex][5] / Hx * 100)
    }
    const vx = "lobbyMapAdd",
      Bx = "lobbyMapAddShown",
      ox = "addMapToVote"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);