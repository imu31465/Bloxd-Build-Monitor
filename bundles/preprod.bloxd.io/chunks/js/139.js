export const id = 139;
export const ids = [139];
export const modules = {
  41491: (pp, op, gp) => {
    gp.d(op, {
      c: () => ip,
      f: () => rp,
      h: () => jp,
      k: () => Vp,
      m: () => bp,
      n: () => dp,
      q: () => Up
    });
    var Zp = gp(38201),
      Tp = gp(4273),
      zp = gp(4281),
      Op = gp(11654),
      Dp = gp(1946),
      ap = gp(41109),
      Bp = gp(64),
      Ip = gp(79),
      lp = gp(1620);

    function bp() {
      var pp;
      return (0, Dp.h)(Tp.c, (0, Tp.C)()), (0, lp.jsx)(lp.Fragment, {
        children: null === (pp = (0, Tp.C)()) || void 0 === pp ? void 0 : pp.content
      })
    }

    function jp(pp) {
      var op;
      let {
        show: gp
      } = pp;
      (0, Dp.h)(Tp.c, (0, Tp.C)());
      const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
      return (0, Bp.useEffect)((() => {
        var pp;
        gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
      }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
        showing: gp,
        globallyUniqueKey: "clientGameMenu",
        children: null === ap || void 0 === ap ? void 0 : ap.content
      })
    }
    const qp = new Map;

    function Cp(pp) {
      let op = qp.get(pp);
      return op || (op = new ap.d, qp.set(pp, op)), op
    }

    function ip(pp) {
      let {
        placement: op = "bottom"
      } = pp;
      const gp = (0, Bp.useRef)(null);
      return (0, Bp.useLayoutEffect)((() => Cp(op).claim(gp.current)), [op]), (0, lp.jsx)("div", {
        ref: gp,
        id: `clientGameHud-${op}`,
        style: {
          display: "contents"
        }
      })
    }

    function Up(pp) {
      return (0, ap.e)(Cp(pp))
    }

    function rp(pp) {
      let {
        children: op,
        placement: gp = "bottom"
      } = pp;
      const Zp = Up(gp);
      return Zp ? (0, Ip.createPortal)(op, Zp) : null
    }
    const dp = new ap.d;

    function Vp() {
      const pp = (0, ap.e)(dp);
      return (0, lp.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === pp ? void 0 : {
          "--top-hud-floor": `${pp}px`
        },
        children: (0, lp.jsx)(ip, {
          placement: "topCentre"
        })
      })
    }
  },
  38237: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp
    });
    var Zp = gp(1607),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1981),
      Dp = gp(1977),
      ap = gp(2784),
      Bp = gp(2552),
      Ip = gp(1620);

    function lp(pp) {
      return Array.isArray(pp) ? pp.map((pp => "object" === typeof pp && "style" in pp && pp.style ? {
        ...pp,
        style: {
          ...pp.style,
          colour: void 0,
          color: void 0
        }
      } : pp)) : pp
    }

    function bp(pp) {
      var op, gp;
      let {
        title: Tp,
        buttonText: bp,
        onClick: jp,
        analyticsClick: qp,
        touchPressOn: Cp,
        compact: ip = !1
      } = pp;
      return (0, Ip.jsxs)(Zp.b, {
        level: 2,
        className: zp()("ShopHyperOffer", {
          Compact: ip
        }),
        "data-pad-focusable": !0,
        ...(0, Op.getAnalyticsClickAttributes)(qp),
        ...Cp ? (0, Dp.h)(jp, Cp) : {
          onClick: jp
        },
        children: [(0, Ip.jsx)(ap.b, {
          className: "ShopHyperOfferLogo"
        }), (0, Ip.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Ip.jsx)(Bp.d, {
            text: null !== (op = lp(Tp)) && void 0 !== op ? op : ""
          })
        }), !ip && void 0 !== bp && (0, Ip.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Ip.jsx)(Bp.d, {
            text: null !== (gp = lp(bp)) && void 0 !== gp ? gp : ""
          })
        })]
      })
    }
  },
  7539: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1620);

    function Dp(pp) {
      let {
        columns: op,
        rows: gp,
        getRowKey: Tp,
        renderRow: Dp,
        className: ap
      } = pp;
      return (0, Op.jsxs)("table", {
        className: zp()("Table", ap),
        children: [(0, Op.jsx)("thead", {
          children: (0, Op.jsx)("tr", {
            children: op.map((pp => (0, Op.jsx)("th", {
              children: pp.header
            }, pp.key)))
          })
        }), (0, Op.jsx)("tbody", {
          children: gp.map(((pp, op) => (0, Op.jsx)(Zp.Fragment, {
            children: Dp(pp, op)
          }, Tp(pp))))
        })]
      })
    }
  },
  41516: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      e: () => Tp,
      i: () => zp
    });
    var Zp = gp(64);

    function Tp(pp) {
      return Dp(pp, ap)
    }

    function zp(pp) {
      return Dp(pp, Bp)
    }

    function Op(pp) {
      return `${Math.floor(pp/60)}:${String(pp%60).padStart(2,"0")}`
    }

    function Dp(pp, op) {
      const [, gp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        if (0 === pp) return;
        const Zp = window.setInterval((() => {
          const Zp = op(pp);
          gp((op => (null === op || void 0 === op ? void 0 : op.endsAt) === pp && op.value === Zp ? op : {
            endsAt: pp,
            value: Zp
          }))
        }), 250);
        return () => {
          window.clearInterval(Zp)
        }
      }), [pp, op]), op(pp)
    }

    function ap(pp) {
      return (pp - performance.now()) / 1e3
    }

    function Bp(pp) {
      return Math.max(0, Math.ceil(ap(pp)))
    }
  },
  11654: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      d: () => Tp
    });
    let Zp = null;
    const Tp = function(pp) {
        const op = {
          cycle: pp,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zp = op, () => {
          Zp === op && (Zp = null)
        }
      },
      zp = () => {
        var pp;
        return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
      }
  },
  65367: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp
    });
    const Zp = 1e3;

    function Tp(pp, op) {
      const gp = performance.now() + pp;
      return 0 !== op && Math.abs(gp - op) < Zp ? op : gp
    }
  },
  41290: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip,
      f: () => zp,
      g: () => bp,
      i: () => Dp,
      m: () => ap,
      p: () => jp,
      r: () => Bp
    });
    var Zp = gp(20),
      Tp = gp(1817);
    const zp = "clientGameKillfeedChanged";
    let Op = null;

    function Dp() {
      return (0, Tp.f)() ? null : Op
    }

    function ap() {
      Zp.e.Zl(zp)
    }

    function Bp(pp) {
      return Op = pp, ap(), () => {
        Op === pp && (Op = null, ap())
      }
    }
    const Ip = "clientGameHeldItemLabelChanged";
    let lp = null;

    function bp() {
      return (0, Tp.f)() ? null : lp
    }

    function jp(pp) {
      return lp = pp, Zp.e.Zl(Ip), () => {
        lp === pp && (lp = null, Zp.e.Zl(Ip))
      }
    }
  },
  65362: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      e: () => Op
    });
    var Zp = gp(20),
      Tp = gp(1901);
    class zp {
      constructor(pp, op) {
        this.sliceEvent = pp, this.slices = op, this.seq = 0
      }
      get(pp) {
        return this.slices[pp]
      }
      set(pp, op) {
        this.slices[pp] = op, Zp.e.Zl(this.sliceEvent(pp), op, !0)
      }
      entry(pp) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: pp
        }
      }
    }

    function Op(pp, op) {
      return (0, Tp.b)(pp.sliceEvent(op), (() => pp.get(op)))
    }
  },
  65396: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(41491),
      Op = gp(1620);

    function Dp(pp) {
      let {
        place: op,
        hidden: gp = !1,
        children: Zp
      } = pp;
      return "OverHotbar" !== op ? (0, Op.jsx)("div", {
        className: Tp()("ClientGameCentreSlot", op, {
          Hidden: gp
        }),
        children: Zp
      }) : (0, Op.jsx)(zp.f, {
        children: (0, Op.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Op.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Zp
          })
        })
      })
    }
  },
  65375: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(2670),
      Tp = gp(65353),
      zp = gp(1620);

    function Op(pp) {
      let {
        status: op,
        cards: gp
      } = pp;
      const Op = (0, Zp.i)("localPlayerAlive");
      return (0, Tp.l)() ? null : (0, zp.jsxs)(zp.Fragment, {
        children: [op, Op && gp]
      })
    }
  },
  65379: (pp, op, gp) => {
    gp.d(op, {
      d: () => ip,
      g: () => rp,
      i: () => qp,
      k: () => Up
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1875),
      Dp = gp(1607),
      ap = gp(38592),
      Bp = gp(41516),
      Ip = gp(18),
      lp = gp(1521),
      bp = gp(1620);
    const jp = 10;

    function qp(pp) {
      let {
        waiting: op,
        waitingFor: gp,
        startsAt: Tp,
        lead: zp,
        children: Op
      } = pp;
      const [Bp, Ip] = (0, Zp.useState)(null), [lp, jp] = (0, Zp.useState)(null), {
        top: qp
      } = (0, ap.I)(Bp, lp);
      return (0, bp.jsx)("div", {
        ref: jp,
        className: "LobbyStatusContainer",
        style: null === qp ? void 0 : {
          top: qp
        },
        children: (0, bp.jsxs)("div", {
          ref: Ip,
          className: "LobbyStatus",
          children: [(0, bp.jsx)(Cp, {
            waiting: op,
            waitingFor: gp,
            startsAt: Tp,
            lead: zp
          }), void 0 !== Op && (0, bp.jsx)(Dp.b, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: Op
          })]
        })
      })
    }

    function Cp(pp) {
      let {
        waiting: op,
        waitingFor: gp,
        startsAt: Zp,
        lead: Tp
      } = pp;
      const {
        t: Op
      } = (0, lp.D)(), ap = (0, Bp.i)(op ? 0 : Zp);
      return (0, bp.jsxs)(Dp.b, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== Tp && (0, bp.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Tp
        }), op && (0, bp.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === gp ? Op("clientGameLobby:waiting") : Op(1 === gp ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: gp
          })
        }), !op && (0, bp.jsxs)(bp.Fragment, {
          children: [(0, bp.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Op("clientGameLobby:startingIn")
          }), (0, bp.jsx)("span", {
            className: zp()("LobbyCountdownTime", {
              Soon: ap < jp
            }),
            children: (0, Bp.d)(ap)
          })]
        })]
      })
    }

    function ip(pp) {
      let {
        count: op,
        cap: gp,
        mine: Zp,
        style: Tp,
        label: Op,
        className: Dp,
        title: ap
      } = pp;
      const {
        t: Bp
      } = (0, lp.D)();
      return (0, bp.jsxs)("span", {
        className: zp()("LobbyPad", Dp, {
          Mine: Zp,
          Full: op >= gp
        }),
        style: Tp,
        title: ap,
        children: [Op, (0, bp.jsx)("span", {
          className: "LobbyPadCount",
          children: Bp("clientGameLobby:teamCount", {
            count: op,
            cap: gp
          })
        })]
      })
    }

    function Up(pp) {
      let {
        onPad: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), {
        isTouchScreen: Zp
      } = (0, Ip.m)(["isTouchScreen"]);
      return (0, bp.jsx)("span", {
        className: "LobbyTeamHint",
        children: gp(Zp ? "clientGameLobby:teamHintTouch" : op ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function rp(pp) {
      let {
        count: op,
        max: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)();
      return (0, bp.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, bp.jsx)(Op.e, {
          name: "user-group"
        }), Zp("clientGameLobby:players", {
          count: op,
          max: gp
        })]
      })
    }
  },
  65341: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      d: () => ap
    });
    var Zp = gp(65346),
      Tp = gp(45343),
      zp = gp(20);
    const Op = "clientGame:mapVote";
    class Dp {
      constructor(pp, op) {
        this.Zl = pp, this.api = op, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = pp => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: pp
          }), this.flush()
        }, this.addMap = (pp, op) => {
          this.api.sendMessageToServer(Zp.e, {
            lobbyMapKey: pp,
            shownPrice: op
          })
        }, this.showAddMap = pp => {
          this.api.sendMessageToServer(Zp.h, {
            shown: pp
          })
        }, this.setHidden = pp => {
          this.set({
            ...this.view,
            hidden: pp
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(pp) {
        const op = pp.map((pp => pp[0])).join("\n");
        if (op !== this.cardsKey) return this.cardsKey = op, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const gp = this.view.pending;
        if (null === gp) return;
        const Zp = pp.find((pp => pp[0] === gp));
        (!Zp || Zp[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const pp = this.view.pending;
        this.unsent && null !== pp && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Zp.l, {
          lobbyMapKey: pp
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== pp || this.set({
            ...this.view,
            pending: null
          })
        }), Tp.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(pp) {
        this.view = pp, this.Zl(pp)
      }
    }

    function ap(pp) {
      return new Dp((pp => {
        zp.e.Zl(Op, pp, !0)
      }), pp)
    }
  },
  65383: (pp, op, gp) => {
    gp.d(op, {
      c: () => io
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(65346),
      Dp = gp(41491),
      ap = gp(1875),
      Bp = gp(38237),
      Ip = gp(2699),
      lp = gp(2682),
      bp = gp(7537),
      jp = gp(1607),
      qp = gp(4191),
      Cp = gp(2561),
      ip = gp(6651),
      Up = gp(5196),
      rp = gp(1946),
      dp = gp(1662),
      Vp = gp(1678),
      vp = gp(18),
      Sp = gp(1401),
      Rp = gp(2670),
      Fp = gp(1521),
      Ap = gp(1977),
      yp = gp(65341),
      sp = gp(1036),
      Jp = gp(133);
    const Lp = {
      [Op.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: sp.t
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function kp(pp) {
      var op;
      let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lp;
      return null !== (op = (0, Jp.b)(gp, pp)) && void 0 !== op ? op : null
    }
    var Mp = gp(45343),
      np = gp(2246),
      Xp = gp(4604);
    var mp = gp(4208),
      Wp = gp(2611),
      cp = gp(1780),
      Gp = gp(1591),
      wp = gp(4544),
      Pp = gp(1620);
    const Hp = 1e4,
      Yp = 6e4;
    let xp = null;

    function Qp() {
      var pp, op;
      return null !== (pp = null === (op = kp(Op.d)) || void 0 === op ? void 0 : op.price) && void 0 !== pp ? pp : null
    }

    function Ep(pp, op, gp, Tp) {
      const {
        t: zp
      } = (0, Fp.D)(), [Dp, ap] = (0, Zp.useState)(!1), [Bp, Ip] = (0, Zp.useState)(!1), lp = Tp && "open" === (null === pp || void 0 === pp ? void 0 : pp[0]) ? pp[1] : null, bp = Tp && "pending" === (null === pp || void 0 === pp ? void 0 : pp[0]);
      (0, Zp.useEffect)((() => {
        if (!Tp) return;
        op.showAddMap(!0);
        const pp = setInterval((() => {
          op.showAddMap(!0)
        }), Hp);
        return () => {
          clearInterval(pp), op.showAddMap(!1)
        }
      }), [Tp, op]), (0, Zp.useEffect)((() => {
        if (!Bp) return;
        const pp = setTimeout((() => {
          Ip(!1)
        }), Mp.b);
        return () => {
          clearTimeout(pp)
        }
      }), [Bp, pp]);
      const jp = bp || void 0 !== pp && null !== pp && "open" !== pp[0];
      (0, Zp.useEffect)((() => {
        jp && Bp && Ip(!1)
      }), [jp, Bp]), (0, Zp.useEffect)((() => {
        null === lp && ap(!1)
      }), [lp]);
      return {
        maps: lp,
        adding: bp || Bp,
        pickerOpen: Dp && null !== lp,
        pressAdd: () => {
          (0, np.f)({
            id: "map_vote.add_map"
          }), ap(!0)
        },
        pressBack: () => {
          (0, np.f)({
            id: "map_vote.add_map_back"
          }), ap(!1)
        },
        buy: pp => {
          const [Zp, Tp, Dp] = pp;
          (0, np.f)({
            id: "map_vote.add_map_pick",
            value: Zp
          });
          const Bp = function() {
            var pp, op;
            const gp = null !== (pp = null === (op = wp.premiumCurrencyWalletStore.getState().data) || void 0 === op ? void 0 : op.balance) && void 0 !== pp ? pp : null,
              Zp = Qp();
            if (null === gp || null === Zp) return null;
            return gp < Zp ? "short" : "decline"
          }();
          (async function(pp, op, gp) {
            const Zp = kp(pp);
            return null === Zp ? null : await (0, Xp.k)(op, gp, Zp.price, `inGameItem:${pp}`) ? Zp.price : null
          })(Op.d, zp("mapPick:confirmTitle", {
            map: Tp
          }), (0, Pp.jsx)(hp, {
            name: Tp,
            src: `/textures/games/${gp}/${Dp}`
          })).then((pp => {
            (0, np.f)({
              id: "map_vote.add_map_confirm",
              value: null !== pp ? "buy" : null !== Bp && void 0 !== Bp ? Bp : "unknown"
            }), null !== pp && (ap(!1), Ip(!0), op.addMap(Zp, pp))
          }))
        }
      }
    }

    function hp(pp) {
      let {
        name: op,
        src: gp
      } = pp;
      const {
        t: Zp
      } = (0, Fp.D)();
      return (0, Pp.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, Pp.jsx)("img", {
          alt: "",
          src: gp
        }), (0, Pp.jsx)("div", {
          className: "MapAddConfirmName",
          children: op
        }), (0, Pp.jsx)("div", {
          className: "MapAddConfirmText",
          children: Zp("mapPick:confirmText")
        })]
      })
    }

    function tp(pp) {
      let {
        price: op
      } = pp;
      return (0, Pp.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, Pp.jsx)(mp.e, {}), op]
      })
    }

    function ep(pp) {
      let {
        adding: op,
        price: gp,
        onOpen: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Fp.D)();
      return (0, Pp.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: op,
        ...(0, Ap.h)(Zp, "pointerup"),
        children: [(0, Pp.jsx)(ap.e, {
          name: "plus"
        }), Tp(op ? "mapPick:adding" : "mapPick:addMapShort"), !op && (0, Pp.jsx)(tp, {
          price: gp
        })]
      })
    }

    function fp(pp) {
      let {
        maps: op,
        imageDir: gp,
        onPick: Zp,
        onBack: Tp
      } = pp;
      const {
        t: zp
      } = (0, Fp.D)();
      return (0, Pp.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, Pp.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, Pp.jsx)("span", {
            className: "MapVoteTitle",
            children: zp("mapPick:pickTitle")
          }), (0, Pp.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Ap.h)(Tp, "pointerup"),
            children: [(0, Pp.jsx)(ap.e, {
              name: "arrow-left"
            }), zp("mapPick:back")]
          })]
        }), (0, Pp.jsx)("div", {
          className: "MapAddPickerMaps",
          children: op.map((pp => {
            const [op, Tp, zp] = pp;
            return (0, Pp.jsx)(Kp, {
              name: Tp,
              src: `/textures/games/${gp}/${zp}`,
              onPick: () => {
                Zp(pp)
              }
            }, op)
          }))
        })]
      })
    }

    function Kp(pp) {
      let {
        name: op,
        src: gp,
        onPick: Tp
      } = pp;
      const [zp, Op] = (0, Zp.useState)(!1);
      return (0, Pp.jsxs)(jp.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Ap.h)(Tp, "pointerup"),
        children: [(0, Pp.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !zp && (0, Pp.jsx)("img", {
            alt: "",
            src: gp,
            onError: () => {
              Op(!0)
            }
          })
        }), (0, Pp.jsx)("span", {
          className: "MapAddPickerMapName",
          children: op
        })]
      })
    }

    function Np(pp) {
      var op;
      let {
        addedBy: gp
      } = pp;
      const {
        t: Zp
      } = (0, Fp.D)(), Tp = null === (op = (0, Rp.i)("players").byId[gp]) || void 0 === op ? void 0 : op.name, zp = Tp ? Zp("mapPick:addedBy", {
        player: (0, Gp.d)(Tp, Wp.gameBridge.latest("hiddenPlayerNames"))
      }) : Zp("mapPick:addedTag");
      return (0, Pp.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, Pp.jsx)(ap.e, {
          name: "plus"
        }), (0, Pp.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: zp
        })]
      })
    }
    var po = gp(4344),
      oo = gp(2777),
      go = gp(6167),
      Zo = gp(1432),
      To = gp(20);
    const zo = 4,
      Oo = 1e3,
      Do = [".LobbyStatus"],
      ao = [...Do, ".ChatIconWrapper", ".ChatInputWrapper"],
      Bo = [...ao, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Io = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      bo = [...Io, ".HotBarContainer.Touch .TouchInventoryKey"];
    const jo = "mapVoteStrip",
      qo = 8;

    function Co() {
      const pp = (0, dp.w)();
      return 1 === pp.length && pp[0] === jo && ((0, dp.x)(jo), !0)
    }

    function io(pp) {
      var op, gp, Tp, bp, qp;
      let {
        maps: dp,
        myVoteWeight: Rp,
        votes: Jp,
        imageDir: Lp,
        mutationLabel: kp,
        className: Mp,
        mapAdd: Xp
      } = pp;
      const {
        t: mp
      } = (0, Fp.D)(), Wp = Rp > 1, Gp = (0, Ip.f)(), wp = !Wp && Gp, [Hp, hp] = (0, Zp.useState)(null), tp = (0, rp.h)(yp.b, Jp.getView()), {
        isTouchScreen: Kp,
        loadingOverlayVisible: Np
      } = (0, vp.m)(["isTouchScreen", "loadingOverlayVisible"]), qo = (0, Sp.h)().length > 0, io = function(pp, op) {
        const [gp, Tp] = (0, Zp.useState)(null);
        return (0, Zp.useLayoutEffect)((() => {
          if (!pp) return;
          const gp = () => {
            const gp = pp.getBoundingClientRect(),
              Zp = pp => [...document.querySelectorAll(pp.join(","))].flatMap((pp => {
                const op = pp.getBoundingClientRect(),
                  Zp = (op.left + op.right) / 2,
                  Tp = (0, oo.e)(pp) && !pp.closest(".HudPreviewStage");
                return op.width > 0 && op.height > 0 && Zp > gp.left && Zp < gp.right && Tp ? [op] : []
              })),
              zp = op && matchMedia("(orientation: portrait)").matches,
              Op = op && ((0, Zo.g)(window.innerWidth, window.innerHeight) || matchMedia(Zo.b).matches);
            let Dp = zp ? ao : Do;
            Op && (Dp = Bo);
            let ap = 0;
            for (const pp of Zp(Dp)) ap = Math.max(ap, pp.bottom);
            let Bp = zp && !Op ? window.innerHeight / 2 : window.innerHeight;
            for (const pp of Zp(Op ? Io : bo)) Bp = Math.min(Bp, pp.top);
            const Ip = {
              top: ap + zo,
              bottom: Math.max(ap + zo, Bp - zo)
            };
            Tp((pp => (null === pp || void 0 === pp ? void 0 : pp.top) === Ip.top && pp.bottom === Ip.bottom ? pp : Ip))
          };
          let Zp = 0;
          const zp = () => {
            cancelAnimationFrame(Zp), Zp = requestAnimationFrame(gp)
          };
          gp();
          const Op = setInterval(gp, Oo);
          window.addEventListener("resize", zp);
          const Dp = [(0, To.f)(po.f, zp), (0, To.f)(go.c, zp)];
          return () => {
            clearInterval(Op), cancelAnimationFrame(Zp), window.removeEventListener("resize", zp);
            for (const pp of Dp) pp()
          }
        }), [pp, op]), gp
      }(Hp, Kp), ro = function() {
        const pp = !1,
          [op, gp] = (0, Zp.useState)(!0 === xp);
        return (0, Zp.useEffect)((() => {
          let pp = !0;
          return (0, cp.i)(sp.t, {
            maxAgeMs: Yp
          }).catch((() => null)).then((op => {
            xp = null !== op && void 0 !== op ? op : xp, pp && gp(!0 === xp)
          })), () => {
            pp = !1
          }
        }), [pp]), op
      }(), Vo = Ep(Xp, Jp, Lp, ro), vo = Qp(), So = ro && null !== vo && (null !== Vo.maps || Vo.adding);
      ! function(pp) {
        const op = (0, Zp.useRef)(!1);
        (0, Zp.useEffect)((() => {
          pp && !op.current && (op.current = !0, (0, np.f)({
            id: "map_vote.add_map_shown"
          }))
        }), [pp])
      }(So && !Vo.adding && !tp.hidden && !Np && !qo);
      const Ro = (0, Up.c)(),
        Fo = !Kp && !tp.hidden && !qo && !Ro;
      (0, ip.d)(!0, Fo, jo, !0);
      const Ao = Fo && !Np;
      (0, Zp.useEffect)((() => {
        if (!Ao) return;
        const pp = pp => {
          var op;
          pp.isTrusted && "mouse" === pp.pointerType && pp.target === (null === (op = (0, Vp.N)().gameRender()) || void 0 === op ? void 0 : op.canvas) && Co() && Jp.setHidden(!0)
        };
        return window.addEventListener("pointerdown", pp, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", pp, {
            capture: !0
          })
        }
      }), [Ao, Jp]);
      const yo = wp && !Np;
      (0, Zp.useEffect)((() => {
        yo && (0, lp.f)()
      }), [yo]);
      const so = null !== (op = null !== (gp = tp.pending) && void 0 !== gp ? gp : null === (Tp = dp.find((pp => pp[6]))) || void 0 === Tp ? void 0 : Tp[0]) && void 0 !== op ? op : null,
        Jo = null !== (bp = null === (qp = dp.find((pp => pp[0] === so))) || void 0 === qp ? void 0 : qp[1]) && void 0 !== bp ? bp : null;
      return Np ? null : tp.hidden ? (0, Pp.jsx)(Dp.f, {
        children: (0, Pp.jsxs)(jp.b, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Ap.h)((() => {
            Jp.setHidden(!1)
          }), "pointerup"),
          children: [(0, Pp.jsx)("span", {
            className: "MapVoteChipLabel",
            children: mp("clientGameLobby:mapVote")
          }), (0, Pp.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Jo && void 0 !== Jo ? Jo : mp("clientGameLobby:notVoted")
          }), !Kp && (0, Pp.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [mp("clientGameLobby:voteInShop"), (0, Pp.jsx)(Cp.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Pp.jsx)(ap.e, {
            name: "angle-up"
          })]
        })
      }) : (0, Pp.jsx)("div", {
        className: zp()("MapVoteOverlay", {
          Touch: Kp
        }),
        style: null === io ? void 0 : {
          top: io.top,
          height: io.bottom - io.top
        },
        children: (0, Pp.jsxs)(jp.b, {
          level: 3,
          surface: "hud",
          ref: hp,
          className: zp()("MapVoteStrip", Mp, {
            Touch: Kp
          }),
          children: [(0, Pp.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Pp.jsx)("span", {
              className: "MapVoteTitle",
              children: mp("clientGameLobby:voteTitle")
            }), (0, Pp.jsx)("span", {
              className: "MapVoteHint",
              children: mp("clientGameLobby:voteHint")
            }), wp && (0, Pp.jsx)(Bp.d, {
              title: mp("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, lp.d)("voteStrip")
              }
            }), So && (0, Pp.jsx)(ep, {
              adding: Vo.adding,
              price: vo,
              onOpen: () => {
                Vo.adding || Vo.pressAdd()
              }
            }), (0, Pp.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Ap.h)((() => {
                Jp.setHidden(!0)
              }), "pointerup"),
              children: [mp("clientGameLobby:hide"), (0, Pp.jsx)(ap.e, {
                name: "angle-down"
              })]
            })]
          }), Wp && (0, Pp.jsx)("div", {
            className: "MapVoteHyperLine",
            children: mp("hyperMapVote:yourVoteCounts")
          }), Vo.pickerOpen && null !== Vo.maps && (0, Pp.jsx)(fp, {
            maps: Vo.maps,
            imageDir: Lp,
            onPick: Vo.buy,
            onBack: Vo.pressBack
          }), (0, Pp.jsx)("div", {
            className: "MapVoteCards",
            hidden: Vo.pickerOpen,
            style: {
              "--map-cards": dp.length
            },
            children: dp.map(((pp, op) => (0, Pp.jsx)(Uo, {
              map: pp,
              chance: (0, Op.p)(dp, op),
              mine: so === pp[0],
              onVote: pp => {
                Jp.vote(pp), Co()
              },
              showHeads: !Kp,
              imageDir: Lp,
              mutationLabel: kp(pp[3]),
              addShown: ro
            }, pp[0])))
          })]
        })
      })
    }

    function Uo(pp) {
      let {
        map: op,
        chance: gp,
        mine: Tp,
        onVote: Op,
        showHeads: Dp,
        imageDir: Bp,
        mutationLabel: Ip,
        addShown: lp
      } = pp;
      const {
        t: qp
      } = (0, Fp.D)(), [Cp, ip, Up, , rp, , , dp, Vp, vp] = op, [Sp, Rp] = (0, Zp.useState)(!1);
      return (0, Pp.jsxs)(jp.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: zp()("MapVoteCard", {
          Mine: Tp
        }),
        "aria-pressed": Tp,
        ...(0, Ap.h)((() => {
          Tp || Op(Cp)
        }), "pointerup"),
        children: [(0, Pp.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== Vp && (0, Pp.jsx)(bp.e, {
            game: {
              schematicId: Vp
            }
          }), null === Vp && !Sp && (0, Pp.jsx)("img", {
            alt: "",
            src: `/textures/games/${Bp}/${Up}`,
            onError: () => {
              Rp(!0)
            }
          }), rp && (0, Pp.jsx)("span", {
            className: "MapVoteCardNew",
            children: qp("clientGameLobby:new")
          }), vp && lp && (0, Pp.jsx)(Np, {
            addedBy: vp
          }), null !== Ip && (0, Pp.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Ip
          }), !Tp && (0, Pp.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: qp("clientGameLobby:vote")
          }), Tp && (0, Pp.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Pp.jsx)(ap.e, {
              name: "check"
            })
          })]
        }), (0, Pp.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Pp.jsx)("span", {
            className: "MapVoteCardName",
            children: ip
          }), (0, Pp.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [dp.length, (0, Pp.jsx)(ap.e, {
              name: "user"
            })]
          })]
        }), (0, Pp.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Pp.jsx)("i", {
            style: {
              width: `${gp}%`
            }
          })
        }), (0, Pp.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Dp && (0, Pp.jsx)(ro, {
            voters: dp
          }), (0, Pp.jsx)("span", {
            className: "MapVoteCardChance",
            children: qp("clientGameLobby:chance", {
              percent: gp
            })
          })]
        })]
      })
    }

    function ro(pp) {
      let {
        voters: op
      } = pp;
      const gp = (0, Rp.i)("players");
      return (0, Pp.jsx)("span", {
        className: "MapVoteCardHeads",
        children: op.slice(0, qo).map((pp => {
          var op;
          const Zp = null === (op = gp.byId[pp]) || void 0 === op ? void 0 : op.cosmetics;
          return Zp && (0, Pp.jsx)(qp.d, {
            cosmetics: Zp
          }, pp)
        }))
      })
    }
  },
  65349: (pp, op, gp) => {
    gp.d(op, {
      j: () => jp,
      e: () => Cp,
      h: () => qp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1875),
      Op = gp(1607),
      Dp = gp(1954),
      ap = gp(6654),
      Bp = gp(7539),
      Ip = gp(4273),
      lp = gp(65353),
      bp = gp(1620);

    function jp(pp) {
      let {
        titleId: op,
        title: gp,
        meta: Zp,
        leading: Bp,
        className: lp,
        children: jp,
        footer: qp
      } = pp;
      return (0, bp.jsx)(ap.c, {
        close: Ip.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, bp.jsxs)(Op.b, {
          as: "section",
          level: 3,
          surface: "page",
          className: Tp()("MatchBoard", lp),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": op,
          children: [(0, bp.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Bp, (0, bp.jsxs)("h2", {
              id: op,
              className: "SmallTextBold",
              children: [(0, bp.jsx)(zp.e, {
                name: "list"
              }), gp]
            }), (0, bp.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Zp
            }), (0, bp.jsx)(Dp.i, {
              className: "MatchBoardClose",
              onClick: Ip.p
            })]
          }), (0, bp.jsx)("div", {
            className: "MatchBoardColumns",
            children: jp
          }), qp && (0, bp.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: qp
          })]
        })
      })
    }

    function qp(pp) {
      let {
        columns: op,
        teamStyle: gp,
        rows: Zp,
        getRowKey: zp,
        renderRow: Dp,
        className: ap,
        card: Ip = !1
      } = pp;
      const lp = (0, bp.jsx)(Bp.b, {
        className: Tp()("MatchBoardTable", {
          Team: void 0 !== gp
        }),
        columns: op,
        rows: Zp,
        getRowKey: zp,
        renderRow: Dp
      });
      return Ip ? (0, bp.jsx)(Op.b, {
        level: 2,
        surface: "content",
        className: Tp()("MatchBoardColumn", ap),
        style: gp,
        children: lp
      }) : (0, bp.jsx)("div", {
        className: Tp()("MatchBoardColumn", ap),
        style: gp,
        children: lp
      })
    }

    function Cp(pp) {
      let {
        playerId: op,
        name: gp,
        mine: Zp,
        dead: zp,
        values: Op,
        lead: Dp,
        note: ap,
        style: Bp
      } = pp;
      return (0, bp.jsxs)("tr", {
        className: Tp()({
          Mine: Zp,
          Dead: zp
        }),
        style: Bp,
        children: [(0, bp.jsx)("td", {
          children: (0, bp.jsxs)("span", {
            className: "MatchBoardName",
            children: [Dp, (0, bp.jsx)(lp.c, {
              playerId: op
            }), (0, bp.jsx)("span", {
              className: "MatchBoardNameText",
              children: gp
            }), ap && (0, bp.jsx)("small", {
              className: "MatchBoardNote",
              children: ap
            })]
          })
        }), Op.map(((pp, op) => (0, bp.jsx)("td", {
          children: pp
        }, op)))]
      })
    }
  },
  65424: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1875),
      Op = gp(1620);
    const Dp = 19,
      ap = 2 * Math.PI * Dp;

    function Bp(pp) {
      let {
        secondsLeft: op,
        totalSeconds: gp,
        done: Zp,
        className: Bp
      } = pp;
      const Ip = gp > 0 ? Math.min(1, op / gp) : 0;
      return (0, Op.jsxs)("div", {
        className: Tp()("MatchCountdownRing", Bp),
        children: [(0, Op.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Op.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Dp
          }), (0, Op.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Dp,
            strokeDasharray: ap,
            strokeDashoffset: ap * (1 - (Zp ? 0 : Ip))
          })]
        }), (0, Op.jsxs)("b", {
          className: "FullyFancyText",
          children: [Zp && (0, Op.jsx)(zp.e, {
            name: "check"
          }), !Zp && op]
        })]
      })
    }
  },
  65422: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap
    });
    var Zp = gp(1875),
      Tp = gp(1607),
      zp = gp(65424),
      Op = gp(65353),
      Dp = gp(1620);

    function ap(pp) {
      let {
        killerId: op,
        eyebrow: gp,
        title: ap,
        detail: Bp,
        state: Ip
      } = pp;
      return (0, Dp.jsxs)(Tp.b, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== op && (0, Dp.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Dp.jsx)(Op.c, {
            playerId: op
          })
        }), null === op && (0, Dp.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Dp.jsx)(Zp.e, {
            name: "skull"
          })
        }), (0, Dp.jsxs)("div", {
          className: "MatchDeathWho",
          children: [gp && (0, Dp.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: gp
          }), (0, Dp.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: ap
          }), Bp && (0, Dp.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Bp
          })]
        }), (0, Dp.jsx)(zp.d, {
          secondsLeft: Ip.secondsLeft,
          totalSeconds: Ip.totalSeconds,
          done: Ip.alive || Ip.secondsLeft <= 0
        })]
      })
    }
  },
  65353: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      e: () => ip,
      g: () => Cp,
      j: () => jp,
      l: () => qp,
      n: () => lp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(2670),
      Dp = gp(4191),
      ap = gp(1607),
      Bp = gp(1591),
      Ip = gp(1620);

    function lp() {
      const pp = (0, Op.i)("hiddenPlayerNames");
      return (0, Zp.useCallback)((op => "" === op ? "" : (0, Bp.d)(op, pp)), [pp])
    }

    function bp(pp) {
      var op;
      let {
        playerId: gp
      } = pp;
      const Zp = null === (op = (0, Op.i)("players").byId[gp]) || void 0 === op ? void 0 : op.cosmetics;
      return (0, Ip.jsx)(Dp.d, {
        cosmetics: null !== Zp && void 0 !== Zp ? Zp : {}
      })
    }

    function jp() {
      return (0, Op.h)("players", (pp => pp.localId))
    }

    function qp() {
      return (0, Op.h)("connectedGame", (pp => pp.replay))
    }

    function Cp(pp) {
      let {
        icon: op,
        value: gp,
        label: Zp,
        gold: Tp = !1,
        surface: Op
      } = pp;
      return (0, Ip.jsxs)(ap.b, {
        level: 2,
        surface: Op,
        className: "MatchStat",
        children: [(0, Ip.jsxs)("b", {
          className: zp()("FullyFancyText", {
            Gold: Tp
          }),
          children: [op, gp]
        }), (0, Ip.jsx)("span", {
          className: "SmallTextBold",
          children: Zp
        })]
      })
    }

    function ip(pp) {
      let {
        children: op
      } = pp;
      return (0, Ip.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: op
      })
    }
  },
  65417: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp
    });
    var Zp = gp(64),
      Tp = gp(4273);

    function zp(pp) {
      (0, Zp.useEffect)((() => {
        if (!pp) return;
        const op = (0, Tp.J)(Tp.E);
        return () => {
          op(), (0, Tp.l)()
        }
      }), [pp])
    }
  },
  65410: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp,
      d: () => Op
    });
    var Zp = gp(64);
    const Tp = 3e3;

    function zp(pp, op) {
      return pp >= op - Tp
    }

    function Op(pp, op) {
      var gp;
      const Tp = (0, Zp.useRef)(performance.now()),
        Op = (0, Zp.useRef)(op);
      !op && Op.current && (Tp.current = performance.now()), Op.current = op;
      const Dp = (0, Zp.useRef)(null);
      return pp && zp(pp.at, Tp.current) && (Dp.current = {
        diedAt: Tp.current,
        wire: pp.wire
      }), (null === (gp = Dp.current) || void 0 === gp ? void 0 : gp.diedAt) === Tp.current ? Dp.current.wire : null
    }
  },
  65385: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp
    });
    var Zp = gp(65391);
    const Tp = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function zp(pp, op) {
      (0, Zp.d)(null === op ? null : pp, op, Tp)
    }
  },
  65391: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(38592),
      zp = gp(20),
      Op = gp(2348);

    function Dp(pp, op, gp, Dp) {
      const ap = (0, Zp.useRef)(Dp);
      ap.current = Dp, (0, Zp.useLayoutEffect)((() => {
        if (!pp) return;
        const {
          offsetVar: op,
          gapRem: Zp,
          find: Dp,
          watch: Bp
        } = gp, Ip = pp => {
          const gp = null === pp ? "" : `${pp}px`;
          document.body.style.getPropertyValue(op) !== gp && (document.body.style.setProperty(op, gp), zp.e.Zl(Tp.e))
        }, lp = new ResizeObserver((() => {
          jp()
        }));
        lp.observe(pp);
        let bp = [];
        const jp = () => {
          var op;
          (() => {
            const pp = [Tp.i, ...void 0 === Bp ? [] : [Bp]].map((pp => document.querySelector(pp))).filter((pp => null !== pp));
            bp = (0, Tp.y)(lp, bp, pp)
          })();
          const gp = pp.getBoundingClientRect(),
            zp = Dp(gp);
          if (null === (op = ap.current) || void 0 === op || op.call(ap, zp ? {
              part: zp,
              rect: gp
            } : null), !zp) return void Ip(null);
          const jp = Zp * (0, Op.getRemInPx)(),
            qp = zp.getBoundingClientRect().top - parseFloat(getComputedStyle(zp).marginTop);
          Ip(Math.max(Math.ceil(jp), Math.ceil(gp.bottom + Tp.n - qp)))
        };
        jp(), window.addEventListener("resize", jp);
        const qp = setInterval(jp, Tp.d);
        return () => {
          var pp;
          clearInterval(qp), lp.disconnect(), window.removeEventListener("resize", jp), Ip(null), null === (pp = ap.current) || void 0 === pp || pp.call(ap, null)
        }
      }), [pp, op, gp])
    }
  },
  65402: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(64);

    function Tp(pp) {
      const [op, gp] = (0, Zp.useReducer)((pp => pp + 1), 0);
      (0, Zp.useEffect)((() => {
        const op = pp - performance.now();
        if (0 === pp || op <= 0) return;
        const Zp = window.setTimeout(gp, Math.ceil(op));
        return () => {
          window.clearTimeout(Zp)
        }
      }), [pp, op])
    }
  },
  41109: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      e: () => zp
    });
    var Zp = gp(64);
    class Tp {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(pp) {
        if (pp !== this.value) {
          this.value = pp;
          for (const pp of this.listeners) pp()
        }
      }
      claim(pp) {
        return this.set(pp), () => {
          this.value === pp && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    }

    function zp(pp) {
      const [op, gp] = (0, Zp.useState)((() => pp.get()));
      return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
        gp(pp.get())
      })))), [pp]), op
    }
  },
  65346: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      e: () => zp,
      h: () => Op,
      l: () => Zp,
      p: () => Tp
    });
    const Zp = "lobbyMapVote";

    function Tp(pp, op) {
      const gp = pp.reduce(((pp, op) => pp + op[5]), 0);
      return 0 === gp ? 0 === pp.length ? 0 : Math.round(100 / pp.length) : Math.round(pp[op][5] / gp * 100)
    }
    const zp = "lobbyMapAdd",
      Op = "lobbyMapAddShown",
      Dp = "addMapToVote"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);