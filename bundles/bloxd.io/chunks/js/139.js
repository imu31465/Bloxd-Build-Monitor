export const id = 139;
export const ids = [139];
export const modules = {
  41363: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => bO,
      d: () => UO,
      g: () => tO,
      j: () => KO,
      n: () => VO,
      o: () => RO,
      r: () => DO
    });
    var kO = EO(38069),
      LO = EO(4114),
      zO = EO(4119),
      nO = EO(11585),
      dO = EO(1759),
      BO = EO(40989),
      HO = EO(58),
      QO = EO(74),
      hO = EO(1265);

    function VO() {
      var OO;
      return (0, dO.k)(LO.f, (0, LO.z)()), (0, hO.jsx)(hO.Fragment, {
        children: null === (OO = (0, LO.z)()) || void 0 === OO ? void 0 : OO.content
      })
    }

    function tO(OO) {
      var yO;
      let {
        show: EO
      } = OO;
      (0, dO.k)(LO.f, (0, LO.z)());
      const BO = null === (yO = (0, LO.z)()) || void 0 === yO ? void 0 : yO.menu;
      return (0, HO.useEffect)((() => {
        var OO;
        EO || (null === BO || void 0 === BO || null === (OO = BO.onClose) || void 0 === OO || OO.call(BO), (0, zO.m)())
      }), [EO, BO]), (0, HO.useEffect)((() => EO ? (0, nO.f)(zO.s, zO.c) : void 0), [EO]), (0, hO.jsx)(kO.c, {
        showing: EO,
        globallyUniqueKey: "clientGameMenu",
        children: null === BO || void 0 === BO ? void 0 : BO.content
      })
    }
    const gO = new Map;

    function wO(OO) {
      let yO = gO.get(OO);
      return yO || (yO = new BO.c, gO.set(OO, yO)), yO
    }

    function bO(OO) {
      let {
        placement: yO = "bottom"
      } = OO;
      const EO = (0, HO.useRef)(null);
      return (0, HO.useLayoutEffect)((() => wO(yO).claim(EO.current)), [yO]), (0, hO.jsx)("div", {
        ref: EO,
        id: `clientGameHud-${yO}`,
        style: {
          display: "contents"
        }
      })
    }

    function DO(OO) {
      return (0, BO.f)(wO(OO))
    }

    function UO(OO) {
      let {
        children: yO,
        placement: EO = "bottom"
      } = OO;
      const kO = DO(EO);
      return kO ? (0, QO.createPortal)(yO, kO) : null
    }
    const RO = new BO.c;

    function KO() {
      const OO = (0, BO.f)(RO);
      return (0, hO.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === OO ? void 0 : {
          "--top-hud-floor": `${OO}px`
        },
        children: (0, hO.jsx)(bO, {
          placement: "topCentre"
        })
      })
    }
  },
  38089: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => VO
    });
    var kO = EO(1431),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1787),
      dO = EO(1784),
      BO = EO(2593),
      HO = EO(2391),
      QO = EO(1265);

    function hO(OO) {
      return Array.isArray(OO) ? OO.map((OO => "object" === typeof OO && "style" in OO && OO.style ? {
        ...OO,
        style: {
          ...OO.style,
          colour: void 0,
          color: void 0
        }
      } : OO)) : OO
    }

    function VO(OO) {
      var yO, EO;
      let {
        title: LO,
        buttonText: VO,
        onClick: tO,
        analyticsClick: gO,
        touchPressOn: wO,
        compact: bO = !1
      } = OO;
      return (0, QO.jsxs)(kO.b, {
        level: 2,
        className: zO()("ShopHyperOffer", {
          Compact: bO
        }),
        "data-pad-focusable": !0,
        ...(0, nO.getAnalyticsClickAttributes)(gO),
        ...wO ? (0, dO.h)(tO, wO) : {
          onClick: tO
        },
        children: [(0, QO.jsx)(BO.b, {
          className: "ShopHyperOfferLogo"
        }), (0, QO.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, QO.jsx)(HO.b, {
            text: null !== (yO = hO(LO)) && void 0 !== yO ? yO : ""
          })
        }), !bO && void 0 !== VO && (0, QO.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, QO.jsx)(HO.b, {
            text: null !== (EO = hO(VO)) && void 0 !== EO ? EO : ""
          })
        })]
      })
    }
  },
  7380: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1265);

    function dO(OO) {
      let {
        columns: yO,
        rows: EO,
        getRowKey: LO,
        renderRow: dO,
        className: BO
      } = OO;
      return (0, nO.jsxs)("table", {
        className: zO()("Table", BO),
        children: [(0, nO.jsx)("thead", {
          children: (0, nO.jsx)("tr", {
            children: yO.map((OO => (0, nO.jsx)("th", {
              children: OO.header
            }, OO.key)))
          })
        }), (0, nO.jsx)("tbody", {
          children: EO.map(((OO, yO) => (0, nO.jsx)(kO.Fragment, {
            children: dO(OO, yO)
          }, LO(OO))))
        })]
      })
    }
  },
  41397: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      h: () => LO,
      j: () => zO
    });
    var kO = EO(58);

    function LO(OO) {
      return dO(OO, BO)
    }

    function zO(OO) {
      return dO(OO, HO)
    }

    function nO(OO) {
      return `${Math.floor(OO/60)}:${String(OO%60).padStart(2,"0")}`
    }

    function dO(OO, yO) {
      const [, EO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        if (0 === OO) return;
        const kO = window.setInterval((() => {
          const kO = yO(OO);
          EO((yO => (null === yO || void 0 === yO ? void 0 : yO.endsAt) === OO && yO.value === kO ? yO : {
            endsAt: OO,
            value: kO
          }))
        }), 250);
        return () => {
          window.clearInterval(kO)
        }
      }), [OO, yO]), yO(OO)
    }

    function BO(OO) {
      return (OO - performance.now()) / 1e3
    }

    function HO(OO) {
      return Math.max(0, Math.ceil(BO(OO)))
    }
  },
  11585: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      f: () => LO
    });
    let kO = null;
    const LO = function(OO) {
        const yO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kO = yO, () => {
          kO === yO && (kO = null)
        }
      },
      zO = () => {
        var OO;
        return null !== (OO = kO) && void 0 !== OO && OO.canCycle() ? kO.cycle : null
      }
  },
  65224: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    const kO = 1e3;

    function LO(OO, yO) {
      const EO = performance.now() + OO;
      return 0 !== yO && Math.abs(EO - yO) < kO ? yO : EO
    }
  },
  41170: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => QO,
      f: () => zO,
      j: () => VO,
      m: () => dO,
      p: () => BO,
      q: () => tO,
      s: () => HO
    });
    var kO = EO(24),
      LO = EO(1611);
    const zO = "clientGameKillfeedChanged";
    let nO = null;

    function dO() {
      return (0, LO.f)() ? null : nO
    }

    function BO() {
      kO.l.Bh(zO)
    }

    function HO(OO) {
      return nO = OO, BO(), () => {
        nO === OO && (nO = null, BO())
      }
    }
    const QO = "clientGameHeldItemLabelChanged";
    let hO = null;

    function VO() {
      return (0, LO.f)() ? null : hO
    }

    function tO(OO) {
      return hO = OO, kO.l.Bh(QO), () => {
        hO === OO && (hO = null, kO.l.Bh(QO))
      }
    }
  },
  65219: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      h: () => nO
    });
    var kO = EO(24),
      LO = EO(1700);
    class zO {
      constructor(OO, yO) {
        this.sliceEvent = OO, this.slices = yO, this.seq = 0
      }
      get(OO) {
        return this.slices[OO]
      }
      set(OO, yO) {
        this.slices[OO] = yO, kO.l.Bh(this.sliceEvent(OO), yO, !0)
      }
      entry(OO) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: OO
        }
      }
    }

    function nO(OO, yO) {
      return (0, LO.d)(OO.sliceEvent(yO), (() => OO.get(yO)))
    }
  },
  65251: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(41363),
      nO = EO(1265);

    function dO(OO) {
      let {
        place: yO,
        hidden: EO = !1,
        children: kO
      } = OO;
      return "OverHotbar" !== yO ? (0, nO.jsx)("div", {
        className: LO()("ClientGameCentreSlot", yO, {
          Hidden: EO
        }),
        children: kO
      }) : (0, nO.jsx)(zO.d, {
        children: (0, nO.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, nO.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: kO
          })
        })
      })
    }
  },
  65227: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(2498),
      LO = EO(65211),
      zO = EO(1265);

    function nO(OO) {
      let {
        status: yO,
        cards: EO
      } = OO;
      const nO = (0, kO.k)("localPlayerAlive");
      return (0, LO.l)() ? null : (0, zO.jsxs)(zO.Fragment, {
        children: [yO, nO && EO]
      })
    }
  },
  65234: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => bO,
      h: () => UO,
      j: () => gO,
      l: () => DO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1674),
      dO = EO(1431),
      BO = EO(38415),
      HO = EO(41397),
      QO = EO(21),
      hO = EO(1358),
      VO = EO(1265);
    const tO = 10;

    function gO(OO) {
      let {
        waiting: yO,
        waitingFor: EO,
        startsAt: LO,
        lead: zO,
        children: nO
      } = OO;
      const [HO, QO] = (0, kO.useState)(null), [hO, tO] = (0, kO.useState)(null), {
        top: gO
      } = (0, BO.F)(HO, hO);
      return (0, VO.jsx)("div", {
        ref: tO,
        className: "LobbyStatusContainer",
        style: null === gO ? void 0 : {
          top: gO
        },
        children: (0, VO.jsxs)("div", {
          ref: QO,
          className: "LobbyStatus",
          children: [(0, VO.jsx)(wO, {
            waiting: yO,
            waitingFor: EO,
            startsAt: LO,
            lead: zO
          }), void 0 !== nO && (0, VO.jsx)(dO.b, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: nO
          })]
        })
      })
    }

    function wO(OO) {
      let {
        waiting: yO,
        waitingFor: EO,
        startsAt: kO,
        lead: LO
      } = OO;
      const {
        t: nO
      } = (0, hO.B)(), BO = (0, HO.j)(yO ? 0 : kO);
      return (0, VO.jsxs)(dO.b, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== LO && (0, VO.jsx)("span", {
          className: "LobbyCountdownLead",
          children: LO
        }), yO && (0, VO.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === EO ? nO("clientGameLobby:waiting") : nO(1 === EO ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: EO
          })
        }), !yO && (0, VO.jsxs)(VO.Fragment, {
          children: [(0, VO.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: nO("clientGameLobby:startingIn")
          }), (0, VO.jsx)("span", {
            className: zO()("LobbyCountdownTime", {
              Soon: BO < tO
            }),
            children: (0, HO.e)(BO)
          })]
        })]
      })
    }

    function bO(OO) {
      let {
        count: yO,
        cap: EO,
        mine: kO,
        style: LO,
        label: nO,
        className: dO,
        title: BO
      } = OO;
      const {
        t: HO
      } = (0, hO.B)();
      return (0, VO.jsxs)("span", {
        className: zO()("LobbyPad", dO, {
          Mine: kO,
          Full: yO >= EO
        }),
        style: LO,
        title: BO,
        children: [nO, (0, VO.jsx)("span", {
          className: "LobbyPadCount",
          children: HO("clientGameLobby:teamCount", {
            count: yO,
            cap: EO
          })
        })]
      })
    }

    function DO(OO) {
      let {
        onPad: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), {
        isTouchScreen: kO
      } = (0, QO.r)(["isTouchScreen"]);
      return (0, VO.jsx)("span", {
        className: "LobbyTeamHint",
        children: EO(kO ? "clientGameLobby:teamHintTouch" : yO ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function UO(OO) {
      let {
        count: yO,
        max: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)();
      return (0, VO.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, VO.jsx)(nO.c, {
          name: "user-group"
        }), kO("clientGameLobby:players", {
          count: yO,
          max: EO
        })]
      })
    }
  },
  65196: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      g: () => BO
    });
    var kO = EO(65205),
      LO = EO(45172),
      zO = EO(24);
    const nO = "clientGame:mapVote";
    class dO {
      constructor(OO, yO) {
        this.Bh = OO, this.api = yO, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = OO => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: OO
          }), this.flush()
        }, this.addMap = (OO, yO) => {
          this.api.sendMessageToServer(kO.e, {
            lobbyMapKey: OO,
            shownPrice: yO
          })
        }, this.showAddMap = OO => {
          this.api.sendMessageToServer(kO.g, {
            shown: OO
          })
        }, this.setHidden = OO => {
          this.set({
            ...this.view,
            hidden: OO
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(OO) {
        const yO = OO.map((OO => OO[0])).join("\n");
        if (yO !== this.cardsKey) return this.cardsKey = yO, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const EO = this.view.pending;
        if (null === EO) return;
        const kO = OO.find((OO => OO[0] === EO));
        (!kO || kO[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const OO = this.view.pending;
        this.unsent && null !== OO && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(kO.j, {
          lobbyMapKey: OO
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== OO || this.set({
            ...this.view,
            pending: null
          })
        }), LO.e))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(OO) {
        this.view = OO, this.Bh(OO)
      }
    }

    function BO(OO) {
      return new dO((OO => {
        zO.l.Bh(nO, OO, !0)
      }), OO)
    }
  },
  65242: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => gy
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(65205),
      dO = EO(41363),
      BO = EO(1674),
      HO = EO(38089),
      QO = EO(2523),
      hO = EO(2514),
      VO = EO(7374),
      tO = EO(1431),
      gO = EO(4028),
      wO = EO(2400),
      bO = EO(6496),
      DO = EO(4988),
      UO = EO(1759),
      RO = EO(1468),
      KO = EO(1478),
      cO = EO(21),
      FO = EO(1235),
      fO = EO(2498),
      GO = EO(1358),
      ZO = EO(1784),
      vO = EO(65196),
      JO = EO(892),
      pO = EO(118);
    const mO = {
      [nO.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: JO.y
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function jO(OO) {
      var yO;
      let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mO;
      return null !== (yO = (0, pO.e)(EO, OO)) && void 0 !== yO ? yO : null
    }
    var sO = EO(45172),
      oO = EO(2061),
      iO = EO(4455);
    var lO = EO(4038),
      TO = EO(2436),
      uO = EO(1571),
      qO = EO(1409),
      xO = EO(4374),
      NO = EO(1265);
    const IO = 1e4,
      YO = 6e4;
    let XO = null;

    function aO() {
      var OO, yO;
      return null !== (OO = null === (yO = jO(nO.c)) || void 0 === yO ? void 0 : yO.price) && void 0 !== OO ? OO : null
    }

    function CO(OO, yO, EO, LO) {
      const {
        t: zO
      } = (0, GO.B)(), [dO, BO] = (0, kO.useState)(!1), [HO, QO] = (0, kO.useState)(!1), hO = LO && "open" === (null === OO || void 0 === OO ? void 0 : OO[0]) ? OO[1] : null, VO = LO && "pending" === (null === OO || void 0 === OO ? void 0 : OO[0]);
      (0, kO.useEffect)((() => {
        if (!LO) return;
        yO.showAddMap(!0);
        const OO = setInterval((() => {
          yO.showAddMap(!0)
        }), IO);
        return () => {
          clearInterval(OO), yO.showAddMap(!1)
        }
      }), [LO, yO]), (0, kO.useEffect)((() => {
        if (!HO) return;
        const OO = setTimeout((() => {
          QO(!1)
        }), sO.e);
        return () => {
          clearTimeout(OO)
        }
      }), [HO, OO]);
      const tO = VO || void 0 !== OO && null !== OO && "open" !== OO[0];
      (0, kO.useEffect)((() => {
        tO && HO && QO(!1)
      }), [tO, HO]), (0, kO.useEffect)((() => {
        null === hO && BO(!1)
      }), [hO]);
      return {
        maps: hO,
        adding: VO || HO,
        pickerOpen: dO && null !== hO,
        pressAdd: () => {
          (0, oO.g)({
            id: "map_vote.add_map"
          }), BO(!0)
        },
        pressBack: () => {
          (0, oO.g)({
            id: "map_vote.add_map_back"
          }), BO(!1)
        },
        buy: OO => {
          const [kO, LO, dO] = OO;
          (0, oO.g)({
            id: "map_vote.add_map_pick",
            value: kO
          });
          const HO = function() {
            var OO, yO;
            const EO = null !== (OO = null === (yO = xO.premiumCurrencyWalletStore.getState().data) || void 0 === yO ? void 0 : yO.balance) && void 0 !== OO ? OO : null,
              kO = aO();
            if (null === EO || null === kO) return null;
            return EO < kO ? "short" : "decline"
          }();
          (async function(OO, yO, EO) {
            const kO = jO(OO);
            return null === kO ? null : await (0, iO.l)(yO, EO, kO.price, `inGameItem:${OO}`) ? kO.price : null
          })(nO.c, zO("mapPick:confirmTitle", {
            map: LO
          }), (0, NO.jsx)(PO, {
            name: LO,
            src: `/textures/games/${EO}/${dO}`
          })).then((OO => {
            (0, oO.g)({
              id: "map_vote.add_map_confirm",
              value: null !== OO ? "buy" : null !== HO && void 0 !== HO ? HO : "unknown"
            }), null !== OO && (BO(!1), QO(!0), yO.addMap(kO, OO))
          }))
        }
      }
    }

    function PO(OO) {
      let {
        name: yO,
        src: EO
      } = OO;
      const {
        t: kO
      } = (0, GO.B)();
      return (0, NO.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, NO.jsx)("img", {
          alt: "",
          src: EO
        }), (0, NO.jsx)("div", {
          className: "MapAddConfirmName",
          children: yO
        }), (0, NO.jsx)("div", {
          className: "MapAddConfirmText",
          children: kO("mapPick:confirmText")
        })]
      })
    }

    function rO(OO) {
      let {
        price: yO
      } = OO;
      return (0, NO.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, NO.jsx)(lO.d, {}), yO]
      })
    }

    function WO(OO) {
      let {
        adding: yO,
        price: EO,
        onOpen: kO
      } = OO;
      const {
        t: LO
      } = (0, GO.B)();
      return (0, NO.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: yO,
        ...(0, ZO.h)(kO, "pointerup"),
        children: [(0, NO.jsx)(BO.c, {
          name: "plus"
        }), LO(yO ? "mapPick:adding" : "mapPick:addMapShort"), !yO && (0, NO.jsx)(rO, {
          price: EO
        })]
      })
    }

    function AO(OO) {
      let {
        maps: yO,
        imageDir: EO,
        onPick: kO,
        onBack: LO
      } = OO;
      const {
        t: zO
      } = (0, GO.B)();
      return (0, NO.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, NO.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, NO.jsx)("span", {
            className: "MapVoteTitle",
            children: zO("mapPick:pickTitle")
          }), (0, NO.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, ZO.h)(LO, "pointerup"),
            children: [(0, NO.jsx)(BO.c, {
              name: "arrow-left"
            }), zO("mapPick:back")]
          })]
        }), (0, NO.jsx)("div", {
          className: "MapAddPickerMaps",
          children: yO.map((OO => {
            const [yO, LO, zO] = OO;
            return (0, NO.jsx)(eO, {
              name: LO,
              src: `/textures/games/${EO}/${zO}`,
              onPick: () => {
                kO(OO)
              }
            }, yO)
          }))
        })]
      })
    }

    function eO(OO) {
      let {
        name: yO,
        src: EO,
        onPick: LO
      } = OO;
      const [zO, nO] = (0, kO.useState)(!1);
      return (0, NO.jsxs)(tO.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, ZO.h)(LO, "pointerup"),
        children: [(0, NO.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !zO && (0, NO.jsx)("img", {
            alt: "",
            src: EO,
            onError: () => {
              nO(!0)
            }
          })
        }), (0, NO.jsx)("span", {
          className: "MapAddPickerMapName",
          children: yO
        })]
      })
    }

    function SO(OO) {
      var yO;
      let {
        addedBy: EO
      } = OO;
      const {
        t: kO
      } = (0, GO.B)(), LO = null === (yO = (0, fO.k)("players").byId[EO]) || void 0 === yO ? void 0 : yO.name, zO = LO ? kO("mapPick:addedBy", {
        player: (0, qO.h)(LO, TO.gameBridge.latest("hiddenPlayerNames"))
      }) : kO("mapPick:addedTag");
      return (0, NO.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, NO.jsx)(BO.c, {
          name: "plus"
        }), (0, NO.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: zO
        })]
      })
    }
    var MO = EO(4185),
      Oy = EO(2586),
      yy = EO(5910),
      Ey = EO(1280),
      ky = EO(24);
    const Ly = 4,
      zy = 1e3,
      ny = [".LobbyStatus"],
      dy = [...ny, ".ChatIconWrapper", ".ChatInputWrapper"],
      By = [...dy, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Hy = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Qy = [...Hy, ".HotBarContainer.Touch .TouchInventoryKey"];
    const hy = "mapVoteStrip",
      Vy = 8;

    function ty() {
      const OO = (0, RO.u)();
      return 1 === OO.length && OO[0] === hy && ((0, RO.y)(hy), !0)
    }

    function gy(OO) {
      var yO, EO, LO, VO, gO;
      let {
        maps: RO,
        myVoteWeight: fO,
        votes: pO,
        imageDir: mO,
        mutationLabel: jO,
        className: sO,
        mapAdd: iO
      } = OO;
      const {
        t: lO
      } = (0, GO.B)(), TO = fO > 1, qO = (0, QO.h)(), xO = !TO && qO, [IO, PO] = (0, kO.useState)(null), rO = (0, UO.k)(vO.d, pO.getView()), {
        isTouchScreen: eO,
        loadingOverlayVisible: SO
      } = (0, cO.r)(["isTouchScreen", "loadingOverlayVisible"]), Vy = (0, FO.h)().length > 0, gy = function(OO, yO) {
        const [EO, LO] = (0, kO.useState)(null);
        return (0, kO.useLayoutEffect)((() => {
          if (!OO) return;
          const EO = () => {
            const EO = OO.getBoundingClientRect(),
              kO = OO => [...document.querySelectorAll(OO.join(","))].flatMap((OO => {
                const yO = OO.getBoundingClientRect(),
                  kO = (yO.left + yO.right) / 2,
                  LO = (0, Oy.e)(OO) && !OO.closest(".HudPreviewStage");
                return yO.width > 0 && yO.height > 0 && kO > EO.left && kO < EO.right && LO ? [yO] : []
              })),
              zO = yO && matchMedia("(orientation: portrait)").matches,
              nO = yO && ((0, Ey.j)(window.innerWidth, window.innerHeight) || matchMedia(Ey.b).matches);
            let dO = zO ? dy : ny;
            nO && (dO = By);
            let BO = 0;
            for (const OO of kO(dO)) BO = Math.max(BO, OO.bottom);
            let HO = zO && !nO ? window.innerHeight / 2 : window.innerHeight;
            for (const OO of kO(nO ? Hy : Qy)) HO = Math.min(HO, OO.top);
            const QO = {
              top: BO + Ly,
              bottom: Math.max(BO + Ly, HO - Ly)
            };
            LO((OO => (null === OO || void 0 === OO ? void 0 : OO.top) === QO.top && OO.bottom === QO.bottom ? OO : QO))
          };
          let kO = 0;
          const zO = () => {
            cancelAnimationFrame(kO), kO = requestAnimationFrame(EO)
          };
          EO();
          const nO = setInterval(EO, zy);
          window.addEventListener("resize", zO);
          const dO = [(0, ky.n)(MO.c, zO), (0, ky.n)(yy.e, zO)];
          return () => {
            clearInterval(nO), cancelAnimationFrame(kO), window.removeEventListener("resize", zO);
            for (const OO of dO) OO()
          }
        }), [OO, yO]), EO
      }(IO, eO), by = function() {
        const OO = !1,
          [yO, EO] = (0, kO.useState)(!0 === XO);
        return (0, kO.useEffect)((() => {
          let OO = !0;
          return (0, uO.n)(JO.y, {
            maxAgeMs: YO
          }).catch((() => null)).then((yO => {
            XO = null !== yO && void 0 !== yO ? yO : XO, OO && EO(!0 === XO)
          })), () => {
            OO = !1
          }
        }), [OO]), yO
      }(), Dy = CO(iO, pO, mO, by), Uy = aO(), Ry = by && null !== Uy && (null !== Dy.maps || Dy.adding);
      ! function(OO) {
        const yO = (0, kO.useRef)(!1);
        (0, kO.useEffect)((() => {
          OO && !yO.current && (yO.current = !0, (0, oO.g)({
            id: "map_vote.add_map_shown"
          }))
        }), [OO])
      }(Ry && !Dy.adding && !rO.hidden && !SO && !Vy);
      const Ky = (0, DO.e)(),
        cy = !eO && !rO.hidden && !Vy && !Ky;
      (0, bO.b)(!0, cy, hy, !0);
      const Fy = cy && !SO;
      (0, kO.useEffect)((() => {
        if (!Fy) return;
        const OO = OO => {
          var yO;
          OO.isTrusted && "mouse" === OO.pointerType && OO.target === (null === (yO = (0, KO.T)().gameRender()) || void 0 === yO ? void 0 : yO.canvas) && ty() && pO.setHidden(!0)
        };
        return window.addEventListener("pointerdown", OO, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", OO, {
            capture: !0
          })
        }
      }), [Fy, pO]);
      const fy = xO && !SO;
      (0, kO.useEffect)((() => {
        fy && (0, hO.c)()
      }), [fy]);
      const Gy = null !== (yO = null !== (EO = rO.pending) && void 0 !== EO ? EO : null === (LO = RO.find((OO => OO[6]))) || void 0 === LO ? void 0 : LO[0]) && void 0 !== yO ? yO : null,
        Zy = null !== (VO = null === (gO = RO.find((OO => OO[0] === Gy))) || void 0 === gO ? void 0 : gO[1]) && void 0 !== VO ? VO : null;
      return SO ? null : rO.hidden ? (0, NO.jsx)(dO.d, {
        children: (0, NO.jsxs)(tO.b, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, ZO.h)((() => {
            pO.setHidden(!1)
          }), "pointerup"),
          children: [(0, NO.jsx)("span", {
            className: "MapVoteChipLabel",
            children: lO("clientGameLobby:mapVote")
          }), (0, NO.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Zy && void 0 !== Zy ? Zy : lO("clientGameLobby:notVoted")
          }), !eO && (0, NO.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [lO("clientGameLobby:voteInShop"), (0, NO.jsx)(wO.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, NO.jsx)(BO.c, {
            name: "angle-up"
          })]
        })
      }) : (0, NO.jsx)("div", {
        className: zO()("MapVoteOverlay", {
          Touch: eO
        }),
        style: null === gy ? void 0 : {
          top: gy.top,
          height: gy.bottom - gy.top
        },
        children: (0, NO.jsxs)(tO.b, {
          level: 3,
          surface: "hud",
          ref: PO,
          className: zO()("MapVoteStrip", sO, {
            Touch: eO
          }),
          children: [(0, NO.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, NO.jsx)("span", {
              className: "MapVoteTitle",
              children: lO("clientGameLobby:voteTitle")
            }), (0, NO.jsx)("span", {
              className: "MapVoteHint",
              children: lO("clientGameLobby:voteHint")
            }), xO && (0, NO.jsx)(HO.b, {
              title: lO("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, hO.b)("voteStrip")
              }
            }), Ry && (0, NO.jsx)(WO, {
              adding: Dy.adding,
              price: Uy,
              onOpen: () => {
                Dy.adding || Dy.pressAdd()
              }
            }), (0, NO.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, ZO.h)((() => {
                pO.setHidden(!0)
              }), "pointerup"),
              children: [lO("clientGameLobby:hide"), (0, NO.jsx)(BO.c, {
                name: "angle-down"
              })]
            })]
          }), TO && (0, NO.jsx)("div", {
            className: "MapVoteHyperLine",
            children: lO("hyperMapVote:yourVoteCounts")
          }), Dy.pickerOpen && null !== Dy.maps && (0, NO.jsx)(AO, {
            maps: Dy.maps,
            imageDir: mO,
            onPick: Dy.buy,
            onBack: Dy.pressBack
          }), (0, NO.jsx)("div", {
            className: "MapVoteCards",
            hidden: Dy.pickerOpen,
            style: {
              "--map-cards": RO.length
            },
            children: RO.map(((OO, yO) => (0, NO.jsx)(wy, {
              map: OO,
              chance: (0, nO.n)(RO, yO),
              mine: Gy === OO[0],
              onVote: OO => {
                pO.vote(OO), ty()
              },
              showHeads: !eO,
              imageDir: mO,
              mutationLabel: jO(OO[3]),
              addShown: by
            }, OO[0])))
          })]
        })
      })
    }

    function wy(OO) {
      let {
        map: yO,
        chance: EO,
        mine: LO,
        onVote: nO,
        showHeads: dO,
        imageDir: HO,
        mutationLabel: QO,
        addShown: hO
      } = OO;
      const {
        t: gO
      } = (0, GO.B)(), [wO, bO, DO, , UO, , , RO, KO, cO] = yO, [FO, fO] = (0, kO.useState)(!1);
      return (0, NO.jsxs)(tO.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: zO()("MapVoteCard", {
          Mine: LO
        }),
        "aria-pressed": LO,
        ...(0, ZO.h)((() => {
          LO || nO(wO)
        }), "pointerup"),
        children: [(0, NO.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== KO && (0, NO.jsx)(VO.b, {
            game: {
              schematicId: KO
            }
          }), null === KO && !FO && (0, NO.jsx)("img", {
            alt: "",
            src: `/textures/games/${HO}/${DO}`,
            onError: () => {
              fO(!0)
            }
          }), UO && (0, NO.jsx)("span", {
            className: "MapVoteCardNew",
            children: gO("clientGameLobby:new")
          }), cO && hO && (0, NO.jsx)(SO, {
            addedBy: cO
          }), null !== QO && (0, NO.jsx)("span", {
            className: "MapVoteCardMutation",
            children: QO
          }), !LO && (0, NO.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: gO("clientGameLobby:vote")
          }), LO && (0, NO.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, NO.jsx)(BO.c, {
              name: "check"
            })
          })]
        }), (0, NO.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, NO.jsx)("span", {
            className: "MapVoteCardName",
            children: bO
          }), (0, NO.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [RO.length, (0, NO.jsx)(BO.c, {
              name: "user"
            })]
          })]
        }), (0, NO.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, NO.jsx)("i", {
            style: {
              width: `${EO}%`
            }
          })
        }), (0, NO.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [dO && (0, NO.jsx)(by, {
            voters: RO
          }), (0, NO.jsx)("span", {
            className: "MapVoteCardChance",
            children: gO("clientGameLobby:chance", {
              percent: EO
            })
          })]
        })]
      })
    }

    function by(OO) {
      let {
        voters: yO
      } = OO;
      const EO = (0, fO.k)("players");
      return (0, NO.jsx)("span", {
        className: "MapVoteCardHeads",
        children: yO.slice(0, Vy).map((OO => {
          var yO;
          const kO = null === (yO = EO.byId[OO]) || void 0 === yO ? void 0 : yO.cosmetics;
          return kO && (0, NO.jsx)(gO.d, {
            cosmetics: kO
          }, OO)
        }))
      })
    }
  },
  65209: (OO, yO, EO) => {
    EO.d(yO, {
      j: () => tO,
      c: () => wO,
      f: () => gO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1674),
      nO = EO(1431),
      dO = EO(1768),
      BO = EO(6501),
      HO = EO(7380),
      QO = EO(4114),
      hO = EO(65211),
      VO = EO(1265);

    function tO(OO) {
      let {
        titleId: yO,
        title: EO,
        meta: kO,
        leading: HO,
        className: hO,
        children: tO,
        footer: gO
      } = OO;
      return (0, VO.jsx)(BO.e, {
        close: QO.l,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, VO.jsxs)(nO.b, {
          as: "section",
          level: 3,
          surface: "page",
          className: LO()("MatchBoard", hO),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": yO,
          children: [(0, VO.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [HO, (0, VO.jsxs)("h2", {
              id: yO,
              className: "SmallTextBold",
              children: [(0, VO.jsx)(zO.c, {
                name: "list"
              }), EO]
            }), (0, VO.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: kO
            }), (0, VO.jsx)(dO.h, {
              className: "MatchBoardClose",
              onClick: QO.l
            })]
          }), (0, VO.jsx)("div", {
            className: "MatchBoardColumns",
            children: tO
          }), gO && (0, VO.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: gO
          })]
        })
      })
    }

    function gO(OO) {
      let {
        columns: yO,
        teamStyle: EO,
        rows: kO,
        getRowKey: zO,
        renderRow: dO,
        className: BO,
        card: QO = !1
      } = OO;
      const hO = (0, VO.jsx)(HO.c, {
        className: LO()("MatchBoardTable", {
          Team: void 0 !== EO
        }),
        columns: yO,
        rows: kO,
        getRowKey: zO,
        renderRow: dO
      });
      return QO ? (0, VO.jsx)(nO.b, {
        level: 2,
        surface: "content",
        className: LO()("MatchBoardColumn", BO),
        style: EO,
        children: hO
      }) : (0, VO.jsx)("div", {
        className: LO()("MatchBoardColumn", BO),
        style: EO,
        children: hO
      })
    }

    function wO(OO) {
      let {
        playerId: yO,
        name: EO,
        mine: kO,
        dead: zO,
        values: nO,
        lead: dO,
        note: BO,
        style: HO
      } = OO;
      return (0, VO.jsxs)("tr", {
        className: LO()({
          Mine: kO,
          Dead: zO
        }),
        style: HO,
        children: [(0, VO.jsx)("td", {
          children: (0, VO.jsxs)("span", {
            className: "MatchBoardName",
            children: [dO, (0, VO.jsx)(hO.c, {
              playerId: yO
            }), (0, VO.jsx)("span", {
              className: "MatchBoardNameText",
              children: EO
            }), BO && (0, VO.jsx)("small", {
              className: "MatchBoardNote",
              children: BO
            })]
          })
        }), nO.map(((OO, yO) => (0, VO.jsx)("td", {
          children: OO
        }, yO)))]
      })
    }
  },
  65284: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1674),
      nO = EO(1265);
    const dO = 19,
      BO = 2 * Math.PI * dO;

    function HO(OO) {
      let {
        secondsLeft: yO,
        totalSeconds: EO,
        done: kO,
        className: HO
      } = OO;
      const QO = EO > 0 ? Math.min(1, yO / EO) : 0;
      return (0, nO.jsxs)("div", {
        className: LO()("MatchCountdownRing", HO),
        children: [(0, nO.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, nO.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: dO
          }), (0, nO.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: dO,
            strokeDasharray: BO,
            strokeDashoffset: BO * (1 - (kO ? 0 : QO))
          })]
        }), (0, nO.jsxs)("b", {
          className: "FullyFancyText",
          children: [kO && (0, nO.jsx)(zO.c, {
            name: "check"
          }), !kO && yO]
        })]
      })
    }
  },
  65280: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO
    });
    var kO = EO(1674),
      LO = EO(1431),
      zO = EO(65284),
      nO = EO(65211),
      dO = EO(1265);

    function BO(OO) {
      let {
        killerId: yO,
        eyebrow: EO,
        title: BO,
        detail: HO,
        state: QO
      } = OO;
      return (0, dO.jsxs)(LO.b, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== yO && (0, dO.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, dO.jsx)(nO.c, {
            playerId: yO
          })
        }), null === yO && (0, dO.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, dO.jsx)(kO.c, {
            name: "skull"
          })
        }), (0, dO.jsxs)("div", {
          className: "MatchDeathWho",
          children: [EO && (0, dO.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: EO
          }), (0, dO.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: BO
          }), HO && (0, dO.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: HO
          })]
        }), (0, dO.jsx)(zO.e, {
          secondsLeft: QO.secondsLeft,
          totalSeconds: QO.totalSeconds,
          done: QO.alive || QO.secondsLeft <= 0
        })]
      })
    }
  },
  65211: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      g: () => bO,
      h: () => wO,
      j: () => tO,
      l: () => gO,
      m: () => hO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(2498),
      dO = EO(4028),
      BO = EO(1431),
      HO = EO(1409),
      QO = EO(1265);

    function hO() {
      const OO = (0, nO.k)("hiddenPlayerNames");
      return (0, kO.useCallback)((yO => "" === yO ? "" : (0, HO.h)(yO, OO)), [OO])
    }

    function VO(OO) {
      var yO;
      let {
        playerId: EO
      } = OO;
      const kO = null === (yO = (0, nO.k)("players").byId[EO]) || void 0 === yO ? void 0 : yO.cosmetics;
      return (0, QO.jsx)(dO.d, {
        cosmetics: null !== kO && void 0 !== kO ? kO : {}
      })
    }

    function tO() {
      return (0, nO.h)("players", (OO => OO.localId))
    }

    function gO() {
      return (0, nO.h)("connectedGame", (OO => OO.replay))
    }

    function wO(OO) {
      let {
        icon: yO,
        value: EO,
        label: kO,
        gold: LO = !1,
        surface: nO
      } = OO;
      return (0, QO.jsxs)(BO.b, {
        level: 2,
        surface: nO,
        className: "MatchStat",
        children: [(0, QO.jsxs)("b", {
          className: zO()("FullyFancyText", {
            Gold: LO
          }),
          children: [yO, EO]
        }), (0, QO.jsx)("span", {
          className: "SmallTextBold",
          children: kO
        })]
      })
    }

    function bO(OO) {
      let {
        children: yO
      } = OO;
      return (0, QO.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: yO
      })
    }
  },
  65273: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    var kO = EO(58),
      LO = EO(4114);

    function zO(OO) {
      (0, kO.useEffect)((() => {
        if (!OO) return;
        const yO = (0, LO.I)(LO.D);
        return () => {
          yO(), (0, LO.k)()
        }
      }), [OO])
    }
  },
  65264: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      d: () => nO
    });
    var kO = EO(58);
    const LO = 3e3;

    function zO(OO, yO) {
      return OO >= yO - LO
    }

    function nO(OO, yO) {
      var EO;
      const LO = (0, kO.useRef)(performance.now()),
        nO = (0, kO.useRef)(yO);
      !yO && nO.current && (LO.current = performance.now()), nO.current = yO;
      const dO = (0, kO.useRef)(null);
      return OO && zO(OO.at, LO.current) && (dO.current = {
        diedAt: LO.current,
        wire: OO.wire
      }), (null === (EO = dO.current) || void 0 === EO ? void 0 : EO.diedAt) === LO.current ? dO.current.wire : null
    }
  },
  65247: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(65249);
    const LO = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function zO(OO, yO) {
      (0, kO.e)(null === yO ? null : OO, yO, LO)
    }
  },
  65249: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO
    });
    var kO = EO(58),
      LO = EO(38415),
      zO = EO(24),
      nO = EO(2158);

    function dO(OO, yO, EO, dO) {
      const BO = (0, kO.useRef)(dO);
      BO.current = dO, (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const {
          offsetVar: yO,
          gapRem: kO,
          find: dO,
          watch: HO
        } = EO, QO = OO => {
          const EO = null === OO ? "" : `${OO}px`;
          document.body.style.getPropertyValue(yO) !== EO && (document.body.style.setProperty(yO, EO), zO.l.Bh(LO.e))
        }, hO = new ResizeObserver((() => {
          tO()
        }));
        hO.observe(OO);
        let VO = [];
        const tO = () => {
          var yO;
          (() => {
            const OO = [LO.h, ...void 0 === HO ? [] : [HO]].map((OO => document.querySelector(OO))).filter((OO => null !== OO));
            VO = (0, LO.w)(hO, VO, OO)
          })();
          const EO = OO.getBoundingClientRect(),
            zO = dO(EO);
          if (null === (yO = BO.current) || void 0 === yO || yO.call(BO, zO ? {
              part: zO,
              rect: EO
            } : null), !zO) return void QO(null);
          const tO = kO * (0, nO.getRemInPx)(),
            gO = zO.getBoundingClientRect().top - parseFloat(getComputedStyle(zO).marginTop);
          QO(Math.max(Math.ceil(tO), Math.ceil(EO.bottom + LO.n - gO)))
        };
        tO(), window.addEventListener("resize", tO);
        const gO = setInterval(tO, LO.d);
        return () => {
          var OO;
          clearInterval(gO), hO.disconnect(), window.removeEventListener("resize", tO), QO(null), null === (OO = BO.current) || void 0 === OO || OO.call(BO, null)
        }
      }), [OO, yO, EO])
    }
  },
  65259: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    var kO = EO(58);

    function LO(OO) {
      const [yO, EO] = (0, kO.useReducer)((OO => OO + 1), 0);
      (0, kO.useEffect)((() => {
        const yO = OO - performance.now();
        if (0 === OO || yO <= 0) return;
        const kO = window.setTimeout(EO, Math.ceil(yO));
        return () => {
          window.clearTimeout(kO)
        }
      }), [OO, yO])
    }
  },
  40989: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      f: () => zO
    });
    var kO = EO(58);
    class LO {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(OO) {
        if (OO !== this.value) {
          this.value = OO;
          for (const OO of this.listeners) OO()
        }
      }
      claim(OO) {
        return this.set(OO), () => {
          this.value === OO && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function zO(OO) {
      const [yO, EO] = (0, kO.useState)((() => OO.get()));
      return (0, kO.useEffect)((() => (EO(OO.get()), OO.subscribe((() => {
        EO(OO.get())
      })))), [OO]), yO
    }
  },
  65205: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      e: () => zO,
      g: () => nO,
      j: () => kO,
      n: () => LO
    });
    const kO = "lobbyMapVote";

    function LO(OO, yO) {
      const EO = OO.reduce(((OO, yO) => OO + yO[5]), 0);
      return 0 === EO ? 0 === OO.length ? 0 : Math.round(100 / OO.length) : Math.round(OO[yO][5] / EO * 100)
    }
    const zO = "lobbyMapAdd",
      nO = "lobbyMapAddShown",
      dO = "addMapToVote"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);