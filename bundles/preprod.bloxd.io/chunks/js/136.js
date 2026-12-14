export const id = 136;
export const ids = [136];
export const modules = {
  40474: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => RT,
      g: () => AT,
      k: () => WT,
      m: () => MT,
      o: () => mT,
      r: () => DT,
      t: () => ST
    });
    var dT = NT(37346),
      yT = NT(4103),
      rT = NT(4105),
      xT = NT(11384),
      YT = NT(1826),
      GT = NT(40089),
      oT = NT(78),
      VT = NT(93),
      hT = NT(1513);

    function mT() {
      var TT;
      return (0, YT.j)(yT.h, (0, yT.D)()), (0, hT.jsx)(hT.Fragment, {
        children: null === (TT = (0, yT.D)()) || void 0 === TT ? void 0 : TT.content
      })
    }

    function WT(TT) {
      var wT;
      let {
        show: NT
      } = TT;
      (0, YT.j)(yT.h, (0, yT.D)());
      const GT = null === (wT = (0, yT.D)()) || void 0 === wT ? void 0 : wT.menu;
      return (0, oT.useEffect)((() => {
        var TT;
        NT || (null === GT || void 0 === GT || null === (TT = GT.onClose) || void 0 === TT || TT.call(GT), (0, rT.o)())
      }), [NT, GT]), (0, oT.useEffect)((() => NT ? (0, xT.f)(rT.u, rT.f) : void 0), [NT]), (0, hT.jsx)(dT.e, {
        showing: NT,
        globallyUniqueKey: "clientGameMenu",
        children: null === GT || void 0 === GT ? void 0 : GT.content
      })
    }
    const BT = new Map;

    function FT(TT) {
      let wT = BT.get(TT);
      return wT || (wT = new GT.e, BT.set(TT, wT)), wT
    }

    function RT(TT) {
      let {
        placement: wT = "bottom"
      } = TT;
      const NT = (0, oT.useRef)(null);
      return (0, oT.useLayoutEffect)((() => FT(wT).claim(NT.current)), [wT]), (0, hT.jsx)("div", {
        ref: NT,
        id: `clientGameHud-${wT}`,
        style: {
          display: "contents"
        }
      })
    }

    function ST(TT) {
      return (0, GT.h)(FT(TT))
    }

    function AT(TT) {
      let {
        children: wT,
        placement: NT = "bottom"
      } = TT;
      const dT = ST(NT);
      return dT ? (0, VT.createPortal)(wT, dT) : null
    }
    const DT = new GT.e;

    function MT() {
      const TT = (0, GT.h)(DT);
      return (0, hT.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === TT ? void 0 : {
          "--top-hud-floor": `${TT}px`
        },
        children: (0, hT.jsx)(RT, {
          placement: "topCentre"
        })
      })
    }
  },
  7349: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1763),
      xT = NT(1842),
      YT = NT(4863),
      GT = NT(792),
      oT = NT(4825),
      VT = NT(6070),
      hT = NT(1513);

    function mT(TT) {
      let {
        game: wT
      } = TT;
      const NT = (0, GT.is99NightsCrazyGamesBundle)() ? "large" : "small",
        dT = (0, oT.e)(wT, NT),
        mT = (0, YT.f)(dT),
        WT = void 0 !== mT.blurhash;
      return (0, hT.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mT.isLoading && !WT && (0, hT.jsx)(xT.b, {
          loaderType: "Secondary"
        }), !mT.failed && (null !== mT.src || WT) && (0, hT.jsx)("div", {
          className: yT()("SchematicImage", VT.h, {
            SchematicImageFadeIn: mT.fadeIn && !WT
          }),
          style: (0, VT.e)(mT),
          children: (0, hT.jsx)(VT.c, {
            image: mT
          })
        }), mT.failed && (0, hT.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hT.jsx)(rT.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  37362: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT
    });
    var dT = NT(1501),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1860),
      YT = NT(1852),
      GT = NT(2646),
      oT = NT(2445),
      VT = NT(1513);

    function hT(TT) {
      return Array.isArray(TT) ? TT.map((TT => "object" === typeof TT && "style" in TT && TT.style ? {
        ...TT,
        style: {
          ...TT.style,
          colour: void 0,
          color: void 0
        }
      } : TT)) : TT
    }

    function mT(TT) {
      var wT, NT;
      let {
        title: yT,
        buttonText: mT,
        onClick: WT,
        analyticsClick: BT,
        touchPressOn: FT,
        compact: RT = !1
      } = TT;
      return (0, VT.jsxs)(dT.d, {
        level: 2,
        className: rT()("ShopHyperOffer", {
          Compact: RT
        }),
        "data-pad-focusable": !0,
        ...(0, xT.getAnalyticsClickAttributes)(BT),
        ...FT ? (0, YT.h)(WT, FT) : {
          onClick: WT
        },
        children: [(0, VT.jsx)(GT.c, {
          className: "ShopHyperOfferLogo"
        }), (0, VT.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, VT.jsx)(oT.d, {
            text: null !== (wT = hT(yT)) && void 0 !== wT ? wT : ""
          })
        }), !RT && void 0 !== mT && (0, VT.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, VT.jsx)(oT.d, {
            text: null !== (NT = hT(mT)) && void 0 !== NT ? NT : ""
          })
        })]
      })
    }
  },
  7354: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1513);

    function YT(TT) {
      let {
        columns: wT,
        rows: NT,
        getRowKey: yT,
        renderRow: YT,
        className: GT
      } = TT;
      return (0, xT.jsxs)("table", {
        className: rT()("Table", GT),
        children: [(0, xT.jsx)("thead", {
          children: (0, xT.jsx)("tr", {
            children: wT.map((TT => (0, xT.jsx)("th", {
              children: TT.header
            }, TT.key)))
          })
        }), (0, xT.jsx)("tbody", {
          children: NT.map(((TT, wT) => (0, xT.jsx)(dT.Fragment, {
            children: YT(TT, wT)
          }, yT(TT))))
        })]
      })
    }
  },
  40498: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      e: () => yT,
      i: () => rT
    });
    var dT = NT(78);

    function yT(TT) {
      return YT(TT, GT)
    }

    function rT(TT) {
      return YT(TT, oT)
    }

    function xT(TT) {
      return `${Math.floor(TT/60)}:${String(TT%60).padStart(2,"0")}`
    }

    function YT(TT, wT) {
      const [, NT] = (0, dT.useState)(null);
      return (0, dT.useEffect)((() => {
        if (0 === TT) return;
        const dT = window.setInterval((() => {
          const dT = wT(TT);
          NT((wT => (null === wT || void 0 === wT ? void 0 : wT.endsAt) === TT && wT.value === dT ? wT : {
            endsAt: TT,
            value: dT
          }))
        }), 250);
        return () => {
          window.clearInterval(dT)
        }
      }), [TT, wT]), wT(TT)
    }

    function GT(TT) {
      return (TT - performance.now()) / 1e3
    }

    function oT(TT) {
      return Math.max(0, Math.ceil(GT(TT)))
    }
  },
  11384: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => yT
    });
    let dT = null;
    const yT = function(TT) {
        const wT = {
          cycle: TT,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dT = wT, () => {
          dT === wT && (dT = null)
        }
      },
      rT = () => {
        var TT;
        return null !== (TT = dT) && void 0 !== TT && TT.canCycle() ? dT.cycle : null
      }
  },
  64163: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => yT
    });
    const dT = 1e3;

    function yT(TT, wT) {
      const NT = performance.now() + TT;
      return 0 !== wT && Math.abs(NT - wT) < dT ? wT : NT
    }
  },
  40270: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT,
      f: () => rT,
      g: () => mT,
      k: () => YT,
      o: () => GT,
      p: () => WT,
      s: () => oT
    });
    var dT = NT(32),
      yT = NT(1706);
    const rT = "clientGameKillfeedChanged";
    let xT = null;

    function YT() {
      return (0, yT.i)() ? null : xT
    }

    function GT() {
      dT.h.Xh(rT)
    }

    function oT(TT) {
      return xT = TT, GT(), () => {
        xT === TT && (xT = null, GT())
      }
    }
    const VT = "clientGameHeldItemLabelChanged";
    let hT = null;

    function mT() {
      return (0, yT.i)() ? null : hT
    }

    function WT(TT) {
      return hT = TT, dT.h.Xh(VT), () => {
        hT === TT && (hT = null, dT.h.Xh(VT))
      }
    }
  },
  64154: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      d: () => xT
    });
    var dT = NT(32),
      yT = NT(1780);
    class rT {
      constructor(TT, wT) {
        this.sliceEvent = TT, this.slices = wT, this.seq = 0
      }
      get(TT) {
        return this.slices[TT]
      }
      set(TT, wT) {
        this.slices[TT] = wT, dT.h.Xh(this.sliceEvent(TT), wT, !0)
      }
      entry(TT) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: TT
        }
      }
    }

    function xT(TT, wT) {
      return (0, yT.c)(TT.sliceEvent(wT), (() => TT.get(wT)))
    }
  },
  64202: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(40474),
      xT = NT(1513);

    function YT(TT) {
      let {
        place: wT,
        hidden: NT = !1,
        children: dT
      } = TT;
      return "OverHotbar" !== wT ? (0, xT.jsx)("div", {
        className: yT()("ClientGameCentreSlot", wT, {
          Hidden: NT
        }),
        children: dT
      }) : (0, xT.jsx)(rT.g, {
        children: (0, xT.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, xT.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: dT
          })
        })
      })
    }
  },
  64172: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(2541),
      yT = NT(64150),
      rT = NT(1513);

    function xT(TT) {
      let {
        status: wT,
        cards: NT
      } = TT;
      const xT = (0, dT.m)("localPlayerAlive");
      return (0, yT.j)() ? null : (0, rT.jsxs)(rT.Fragment, {
        children: [wT, xT && NT]
      })
    }
  },
  64177: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => RT,
      e: () => AT,
      g: () => BT,
      h: () => ST
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1763),
      YT = NT(1501),
      GT = NT(37589),
      oT = NT(40498),
      VT = NT(26),
      hT = NT(1414),
      mT = NT(1513);
    const WT = 10;

    function BT(TT) {
      let {
        waiting: wT,
        waitingFor: NT,
        startsAt: yT,
        lead: rT,
        children: xT
      } = TT;
      const [oT, VT] = (0, dT.useState)(null), [hT, WT] = (0, dT.useState)(null), {
        top: BT
      } = (0, GT.F)(oT, hT);
      return (0, mT.jsx)("div", {
        ref: WT,
        className: "LobbyStatusContainer",
        style: null === BT ? void 0 : {
          top: BT
        },
        children: (0, mT.jsxs)("div", {
          ref: VT,
          className: "LobbyStatus",
          children: [(0, mT.jsx)(FT, {
            waiting: wT,
            waitingFor: NT,
            startsAt: yT,
            lead: rT
          }), void 0 !== xT && (0, mT.jsx)(YT.d, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: xT
          })]
        })
      })
    }

    function FT(TT) {
      let {
        waiting: wT,
        waitingFor: NT,
        startsAt: dT,
        lead: yT
      } = TT;
      const {
        t: xT
      } = (0, hT.G)(), GT = (0, oT.i)(wT ? 0 : dT);
      return (0, mT.jsxs)(YT.d, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== yT && (0, mT.jsx)("span", {
          className: "LobbyCountdownLead",
          children: yT
        }), wT && (0, mT.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === NT ? xT("clientGameLobby:waiting") : xT(1 === NT ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: NT
          })
        }), !wT && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: xT("clientGameLobby:startingIn")
          }), (0, mT.jsx)("span", {
            className: rT()("LobbyCountdownTime", {
              Soon: GT < WT
            }),
            children: (0, oT.b)(GT)
          })]
        })]
      })
    }

    function RT(TT) {
      let {
        count: wT,
        cap: NT,
        mine: dT,
        style: yT,
        label: xT,
        className: YT,
        title: GT
      } = TT;
      const {
        t: oT
      } = (0, hT.G)();
      return (0, mT.jsxs)("span", {
        className: rT()("LobbyPad", YT, {
          Mine: dT,
          Full: wT >= NT
        }),
        style: yT,
        title: GT,
        children: [xT, (0, mT.jsx)("span", {
          className: "LobbyPadCount",
          children: oT("clientGameLobby:teamCount", {
            count: wT,
            cap: NT
          })
        })]
      })
    }

    function ST(TT) {
      let {
        onPad: wT
      } = TT;
      const {
        t: NT
      } = (0, hT.G)(), {
        isTouchScreen: dT
      } = (0, VT.i)(["isTouchScreen"]);
      return (0, mT.jsx)("span", {
        className: "LobbyTeamHint",
        children: NT(dT ? "clientGameLobby:teamHintTouch" : wT ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function AT(TT) {
      let {
        count: wT,
        max: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)();
      return (0, mT.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, mT.jsx)(xT.d, {
          name: "user-group"
        }), dT("clientGameLobby:players", {
          count: wT,
          max: NT
        })]
      })
    }
  },
  64140: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      h: () => GT
    });
    var dT = NT(64143),
      yT = NT(44061),
      rT = NT(32);
    const xT = "clientGame:mapVote";
    class YT {
      constructor(TT, wT) {
        this.Xh = TT, this.api = wT, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = TT => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: TT
          }), this.flush()
        }, this.addMap = (TT, wT) => {
          this.api.sendMessageToServer(dT.f, {
            lobbyMapKey: TT,
            shownPrice: wT
          })
        }, this.showAddMap = TT => {
          this.api.sendMessageToServer(dT.h, {
            shown: TT
          })
        }, this.setHidden = TT => {
          this.set({
            ...this.view,
            hidden: TT
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(TT) {
        const wT = TT.map((TT => TT[0])).join("\n");
        if (wT !== this.cardsKey) return this.cardsKey = wT, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const NT = this.view.pending;
        if (null === NT) return;
        const dT = TT.find((TT => TT[0] === NT));
        (!dT || dT[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const TT = this.view.pending;
        this.unsent && null !== TT && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(dT.k, {
          lobbyMapKey: TT
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== TT || this.set({
            ...this.view,
            pending: null
          })
        }), yT.e))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(TT) {
        this.view = TT, this.Xh(TT)
      }
    }

    function GT(TT) {
      return new YT((TT => {
        rT.h.Xh(xT, TT, !0)
      }), TT)
    }
  },
  64185: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => Ww
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(64143),
      YT = NT(40474),
      GT = NT(1763),
      oT = NT(37362),
      VT = NT(2573),
      hT = NT(2562),
      mT = NT(7349),
      WT = NT(1501),
      BT = NT(4026),
      FT = NT(2454),
      RT = NT(6485),
      ST = NT(5002),
      AT = NT(1826),
      DT = NT(1538),
      MT = NT(1553),
      uT = NT(26),
      fT = NT(2541),
      kT = NT(1414),
      XT = NT(1852),
      UT = NT(64140),
      lT = NT(978),
      bT = NT(147);
    const gT = {
      [xT.e]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: lT.w
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function eT(TT) {
      var wT;
      let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gT;
      return null !== (wT = (0, bT.b)(NT, TT)) && void 0 !== wT ? wT : null
    }
    var LT = NT(44061),
      ET = NT(2111),
      iT = NT(4474);
    var cT = NT(4044),
      KT = NT(2496),
      jT = NT(1661),
      PT = NT(1487),
      qT = NT(4393),
      zT = NT(1513);
    const sT = 1e4,
      aT = 6e4;
    let pT = null;

    function nT() {
      var TT, wT;
      return null !== (TT = null === (wT = eT(xT.e)) || void 0 === wT ? void 0 : wT.price) && void 0 !== TT ? TT : null
    }

    function vT(TT, wT, NT, yT) {
      const {
        t: rT
      } = (0, kT.G)(), [YT, GT] = (0, dT.useState)(!1), [oT, VT] = (0, dT.useState)(!1), hT = yT && "open" === (null === TT || void 0 === TT ? void 0 : TT[0]) ? TT[1] : null, mT = yT && "pending" === (null === TT || void 0 === TT ? void 0 : TT[0]);
      (0, dT.useEffect)((() => {
        if (!yT) return;
        wT.showAddMap(!0);
        const TT = setInterval((() => {
          wT.showAddMap(!0)
        }), sT);
        return () => {
          clearInterval(TT), wT.showAddMap(!1)
        }
      }), [yT, wT]), (0, dT.useEffect)((() => {
        if (!oT) return;
        const TT = setTimeout((() => {
          VT(!1)
        }), LT.e);
        return () => {
          clearTimeout(TT)
        }
      }), [oT, TT]);
      const WT = mT || void 0 !== TT && null !== TT && "open" !== TT[0];
      (0, dT.useEffect)((() => {
        WT && oT && VT(!1)
      }), [WT, oT]), (0, dT.useEffect)((() => {
        null === hT && GT(!1)
      }), [hT]);
      return {
        maps: hT,
        adding: mT || oT,
        pickerOpen: YT && null !== hT,
        pressAdd: () => {
          (0, ET.f)({
            id: "map_vote.add_map"
          }), GT(!0)
        },
        pressBack: () => {
          (0, ET.f)({
            id: "map_vote.add_map_back"
          }), GT(!1)
        },
        buy: TT => {
          const [dT, yT, YT] = TT;
          (0, ET.f)({
            id: "map_vote.add_map_pick",
            value: dT
          });
          const oT = function() {
            var TT, wT;
            const NT = null !== (TT = null === (wT = qT.premiumCurrencyWalletStore.getState().data) || void 0 === wT ? void 0 : wT.balance) && void 0 !== TT ? TT : null,
              dT = nT();
            if (null === NT || null === dT) return null;
            return NT < dT ? "short" : "decline"
          }();
          (async function(TT, wT, NT) {
            const dT = eT(TT);
            return null === dT ? null : await (0, iT.g)(wT, NT, dT.price, `inGameItem:${TT}`) ? dT.price : null
          })(xT.e, rT("mapPick:confirmTitle", {
            map: yT
          }), (0, zT.jsx)(JT, {
            name: yT,
            src: `/textures/games/${NT}/${YT}`
          })).then((TT => {
            (0, ET.f)({
              id: "map_vote.add_map_confirm",
              value: null !== TT ? "buy" : null !== oT && void 0 !== oT ? oT : "unknown"
            }), null !== TT && (GT(!1), VT(!0), wT.addMap(dT, TT))
          }))
        }
      }
    }

    function JT(TT) {
      let {
        name: wT,
        src: NT
      } = TT;
      const {
        t: dT
      } = (0, kT.G)();
      return (0, zT.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, zT.jsx)("img", {
          alt: "",
          src: NT
        }), (0, zT.jsx)("div", {
          className: "MapAddConfirmName",
          children: wT
        }), (0, zT.jsx)("div", {
          className: "MapAddConfirmText",
          children: dT("mapPick:confirmText")
        })]
      })
    }

    function OT(TT) {
      let {
        price: wT
      } = TT;
      return (0, zT.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, zT.jsx)(cT.e, {}), wT]
      })
    }

    function CT(TT) {
      let {
        adding: wT,
        price: NT,
        onOpen: dT
      } = TT;
      const {
        t: yT
      } = (0, kT.G)();
      return (0, zT.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: wT,
        ...(0, XT.h)(dT, "pointerup"),
        children: [(0, zT.jsx)(GT.d, {
          name: "plus"
        }), yT(wT ? "mapPick:adding" : "mapPick:addMapShort"), !wT && (0, zT.jsx)(OT, {
          price: NT
        })]
      })
    }

    function ZT(TT) {
      let {
        maps: wT,
        imageDir: NT,
        onPick: dT,
        onBack: yT
      } = TT;
      const {
        t: rT
      } = (0, kT.G)();
      return (0, zT.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, zT.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, zT.jsx)("span", {
            className: "MapVoteTitle",
            children: rT("mapPick:pickTitle")
          }), (0, zT.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, XT.h)(yT, "pointerup"),
            children: [(0, zT.jsx)(GT.d, {
              name: "arrow-left"
            }), rT("mapPick:back")]
          })]
        }), (0, zT.jsx)("div", {
          className: "MapAddPickerMaps",
          children: wT.map((TT => {
            const [wT, yT, rT] = TT;
            return (0, zT.jsx)(IT, {
              name: yT,
              src: `/textures/games/${NT}/${rT}`,
              onPick: () => {
                dT(TT)
              }
            }, wT)
          }))
        })]
      })
    }

    function IT(TT) {
      let {
        name: wT,
        src: NT,
        onPick: yT
      } = TT;
      const [rT, xT] = (0, dT.useState)(!1);
      return (0, zT.jsxs)(WT.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, XT.h)(yT, "pointerup"),
        children: [(0, zT.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !rT && (0, zT.jsx)("img", {
            alt: "",
            src: NT,
            onError: () => {
              xT(!0)
            }
          })
        }), (0, zT.jsx)("span", {
          className: "MapAddPickerMapName",
          children: wT
        })]
      })
    }

    function tT(TT) {
      var wT;
      let {
        addedBy: NT
      } = TT;
      const {
        t: dT
      } = (0, kT.G)(), yT = null === (wT = (0, fT.m)("players").byId[NT]) || void 0 === wT ? void 0 : wT.name, rT = yT ? dT("mapPick:addedBy", {
        player: (0, PT.f)(yT, KT.gameBridge.latest("hiddenPlayerNames"))
      }) : dT("mapPick:addedTag");
      return (0, zT.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, zT.jsx)(GT.d, {
          name: "plus"
        }), (0, zT.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: rT
        })]
      })
    }
    var QT = NT(4203),
      HT = NT(2643),
      Tw = NT(5936),
      ww = NT(1332),
      Nw = NT(32);
    const dw = 4,
      yw = 1e3,
      rw = [".LobbyStatus"],
      xw = [...rw, ".ChatIconWrapper", ".ChatInputWrapper"],
      Yw = [...xw, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Gw = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      ow = [...Gw, ".HotBarContainer.Touch .TouchInventoryKey"];
    const Vw = "mapVoteStrip",
      hw = 8;

    function mw() {
      const TT = (0, DT.j)();
      return 1 === TT.length && TT[0] === Vw && ((0, DT.l)(Vw), !0)
    }

    function Ww(TT) {
      var wT, NT, yT, mT, BT;
      let {
        maps: DT,
        myVoteWeight: fT,
        votes: bT,
        imageDir: gT,
        mutationLabel: eT,
        className: LT,
        mapAdd: iT
      } = TT;
      const {
        t: cT
      } = (0, kT.G)(), KT = fT > 1, PT = (0, VT.e)(), qT = !KT && PT, [sT, JT] = (0, dT.useState)(null), OT = (0, AT.j)(UT.e, bT.getView()), {
        isTouchScreen: IT,
        openInGameMenuName: tT,
        openEverythingMenuName: hw,
        loadingOverlayVisible: Ww
      } = (0, uT.i)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Fw = function(TT, wT) {
        const [NT, yT] = (0, dT.useState)(null);
        return (0, dT.useLayoutEffect)((() => {
          if (!TT) return;
          const NT = () => {
            const NT = TT.getBoundingClientRect(),
              dT = TT => [...document.querySelectorAll(TT.join(","))].flatMap((TT => {
                const wT = TT.getBoundingClientRect(),
                  dT = (wT.left + wT.right) / 2,
                  yT = (0, HT.c)(TT) && !TT.closest(".HudPreviewStage");
                return wT.width > 0 && wT.height > 0 && dT > NT.left && dT < NT.right && yT ? [wT] : []
              })),
              rT = wT && matchMedia("(orientation: portrait)").matches,
              xT = wT && ((0, ww.k)(window.innerWidth, window.innerHeight) || matchMedia(ww.b).matches);
            let YT = rT ? xw : rw;
            xT && (YT = Yw);
            let GT = 0;
            for (const TT of dT(YT)) GT = Math.max(GT, TT.bottom);
            let oT = rT && !xT ? window.innerHeight / 2 : window.innerHeight;
            for (const TT of dT(xT ? Gw : ow)) oT = Math.min(oT, TT.top);
            const VT = {
              top: GT + dw,
              bottom: Math.max(GT + dw, oT - dw)
            };
            yT((TT => (null === TT || void 0 === TT ? void 0 : TT.top) === VT.top && TT.bottom === VT.bottom ? TT : VT))
          };
          let dT = 0;
          const rT = () => {
            cancelAnimationFrame(dT), dT = requestAnimationFrame(NT)
          };
          NT();
          const xT = setInterval(NT, yw);
          window.addEventListener("resize", rT);
          const YT = [(0, Nw.i)(QT.f, rT), (0, Nw.i)(Tw.e, rT)];
          return () => {
            clearInterval(xT), cancelAnimationFrame(dT), window.removeEventListener("resize", rT);
            for (const TT of YT) TT()
          }
        }), [TT, wT]), NT
      }(sT, IT), Rw = function() {
        const TT = !1,
          [wT, NT] = (0, dT.useState)(!0 === pT);
        return (0, dT.useEffect)((() => {
          let TT = !0;
          return (0, jT.p)(lT.w, {
            maxAgeMs: aT
          }).catch((() => null)).then((wT => {
            pT = null !== wT && void 0 !== wT ? wT : pT, TT && NT(!0 === pT)
          })), () => {
            TT = !1
          }
        }), [TT]), wT
      }(), Sw = vT(iT, bT, gT, Rw), Aw = nT(), Dw = Rw && null !== Aw && (null !== Sw.maps || Sw.adding), Mw = null !== tT || null !== hw;
      ! function(TT) {
        const wT = (0, dT.useRef)(!1);
        (0, dT.useEffect)((() => {
          TT && !wT.current && (wT.current = !0, (0, ET.f)({
            id: "map_vote.add_map_shown"
          }))
        }), [TT])
      }(Dw && !Sw.adding && !OT.hidden && !Ww && !Mw);
      const uw = (0, ST.c)(),
        fw = !IT && !OT.hidden && !Mw && !uw;
      (0, RT.b)(!0, fw, Vw, !0);
      const kw = fw && !Ww;
      (0, dT.useEffect)((() => {
        if (!kw) return;
        const TT = TT => {
          var wT;
          TT.isTrusted && "mouse" === TT.pointerType && TT.target === (null === (wT = (0, MT.$)().gameRender()) || void 0 === wT ? void 0 : wT.canvas) && mw() && bT.setHidden(!0)
        };
        return window.addEventListener("pointerdown", TT, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", TT, {
            capture: !0
          })
        }
      }), [kw, bT]);
      const Xw = qT && !Ww;
      (0, dT.useEffect)((() => {
        Xw && (0, hT.i)()
      }), [Xw]);
      const Uw = null !== (wT = null !== (NT = OT.pending) && void 0 !== NT ? NT : null === (yT = DT.find((TT => TT[6]))) || void 0 === yT ? void 0 : yT[0]) && void 0 !== wT ? wT : null,
        lw = null !== (mT = null === (BT = DT.find((TT => TT[0] === Uw))) || void 0 === BT ? void 0 : BT[1]) && void 0 !== mT ? mT : null;
      return Ww ? null : OT.hidden ? (0, zT.jsx)(YT.g, {
        children: (0, zT.jsxs)(WT.d, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, XT.h)((() => {
            bT.setHidden(!1)
          }), "pointerup"),
          children: [(0, zT.jsx)("span", {
            className: "MapVoteChipLabel",
            children: cT("clientGameLobby:mapVote")
          }), (0, zT.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== lw && void 0 !== lw ? lw : cT("clientGameLobby:notVoted")
          }), !IT && (0, zT.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [cT("clientGameLobby:voteInShop"), (0, zT.jsx)(FT.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, zT.jsx)(GT.d, {
            name: "angle-up"
          })]
        })
      }) : (0, zT.jsx)("div", {
        className: rT()("MapVoteOverlay", {
          Touch: IT
        }),
        style: null === Fw ? void 0 : {
          top: Fw.top,
          height: Fw.bottom - Fw.top
        },
        children: (0, zT.jsxs)(WT.d, {
          level: 3,
          surface: "hud",
          ref: JT,
          className: rT()("MapVoteStrip", LT, {
            Touch: IT
          }),
          children: [(0, zT.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, zT.jsx)("span", {
              className: "MapVoteTitle",
              children: cT("clientGameLobby:voteTitle")
            }), (0, zT.jsx)("span", {
              className: "MapVoteHint",
              children: cT("clientGameLobby:voteHint")
            }), qT && (0, zT.jsx)(oT.c, {
              title: cT("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, hT.e)()
              }
            }), Dw && (0, zT.jsx)(CT, {
              adding: Sw.adding,
              price: Aw,
              onOpen: () => {
                Sw.adding || Sw.pressAdd()
              }
            }), (0, zT.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, XT.h)((() => {
                bT.setHidden(!0)
              }), "pointerup"),
              children: [cT("clientGameLobby:hide"), (0, zT.jsx)(GT.d, {
                name: "angle-down"
              })]
            })]
          }), KT && (0, zT.jsx)("div", {
            className: "MapVoteHyperLine",
            children: cT("hyperMapVote:yourVoteCounts")
          }), Sw.pickerOpen && null !== Sw.maps && (0, zT.jsx)(ZT, {
            maps: Sw.maps,
            imageDir: gT,
            onPick: Sw.buy,
            onBack: Sw.pressBack
          }), (0, zT.jsx)("div", {
            className: "MapVoteCards",
            hidden: Sw.pickerOpen,
            style: {
              "--map-cards": DT.length
            },
            children: DT.map(((TT, wT) => (0, zT.jsx)(Bw, {
              map: TT,
              chance: (0, xT.n)(DT, wT),
              mine: Uw === TT[0],
              onVote: TT => {
                bT.vote(TT), mw()
              },
              showHeads: !IT,
              imageDir: gT,
              mutationLabel: eT(TT[3]),
              addShown: Rw
            }, TT[0])))
          })]
        })
      })
    }

    function Bw(TT) {
      let {
        map: wT,
        chance: NT,
        mine: yT,
        onVote: xT,
        showHeads: YT,
        imageDir: oT,
        mutationLabel: VT,
        addShown: hT
      } = TT;
      const {
        t: BT
      } = (0, kT.G)(), [FT, RT, ST, , AT, , , DT, MT, uT] = wT, [fT, UT] = (0, dT.useState)(!1);
      return (0, zT.jsxs)(WT.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: rT()("MapVoteCard", {
          Mine: yT
        }),
        "aria-pressed": yT,
        ...(0, XT.h)((() => {
          yT || xT(FT)
        }), "pointerup"),
        children: [(0, zT.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== MT && (0, zT.jsx)(mT.e, {
            game: {
              schematicId: MT
            }
          }), null === MT && !fT && (0, zT.jsx)("img", {
            alt: "",
            src: `/textures/games/${oT}/${ST}`,
            onError: () => {
              UT(!0)
            }
          }), AT && (0, zT.jsx)("span", {
            className: "MapVoteCardNew",
            children: BT("clientGameLobby:new")
          }), uT && hT && (0, zT.jsx)(tT, {
            addedBy: uT
          }), null !== VT && (0, zT.jsx)("span", {
            className: "MapVoteCardMutation",
            children: VT
          }), !yT && (0, zT.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: BT("clientGameLobby:vote")
          }), yT && (0, zT.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, zT.jsx)(GT.d, {
              name: "check"
            })
          })]
        }), (0, zT.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, zT.jsx)("span", {
            className: "MapVoteCardName",
            children: RT
          }), (0, zT.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [DT.length, (0, zT.jsx)(GT.d, {
              name: "user"
            })]
          })]
        }), (0, zT.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, zT.jsx)("i", {
            style: {
              width: `${NT}%`
            }
          })
        }), (0, zT.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [YT && (0, zT.jsx)(Fw, {
            voters: DT
          }), (0, zT.jsx)("span", {
            className: "MapVoteCardChance",
            children: BT("clientGameLobby:chance", {
              percent: NT
            })
          })]
        })]
      })
    }

    function Fw(TT) {
      let {
        voters: wT
      } = TT;
      const NT = (0, fT.m)("players");
      return (0, zT.jsx)("span", {
        className: "MapVoteCardHeads",
        children: wT.slice(0, hw).map((TT => {
          var wT;
          const dT = null === (wT = NT.byId[TT]) || void 0 === wT ? void 0 : wT.cosmetics;
          return dT && (0, zT.jsx)(BT.d, {
            cosmetics: dT
          }, TT)
        }))
      })
    }
  },
  64148: (TT, wT, NT) => {
    NT.d(wT, {
      g: () => WT,
      d: () => FT,
      e: () => BT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1763),
      xT = NT(1501),
      YT = NT(1828),
      GT = NT(6490),
      oT = NT(7354),
      VT = NT(4103),
      hT = NT(64150),
      mT = NT(1513);

    function WT(TT) {
      let {
        titleId: wT,
        title: NT,
        meta: dT,
        leading: oT,
        className: hT,
        children: WT,
        footer: BT
      } = TT;
      return (0, mT.jsx)(GT.e, {
        close: VT.n,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, mT.jsxs)(xT.d, {
          as: "section",
          level: 3,
          surface: "page",
          className: yT()("MatchBoard", hT),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": wT,
          children: [(0, mT.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [oT, (0, mT.jsxs)("h2", {
              id: wT,
              className: "SmallTextBold",
              children: [(0, mT.jsx)(rT.d, {
                name: "list"
              }), NT]
            }), (0, mT.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: dT
            }), (0, mT.jsx)(YT.k, {
              className: "MatchBoardClose",
              onClick: VT.n
            })]
          }), (0, mT.jsx)("div", {
            className: "MatchBoardColumns",
            children: WT
          }), BT && (0, mT.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: BT
          })]
        })
      })
    }

    function BT(TT) {
      let {
        columns: wT,
        teamStyle: NT,
        rows: dT,
        getRowKey: rT,
        renderRow: YT,
        className: GT,
        card: VT = !1
      } = TT;
      const hT = (0, mT.jsx)(oT.d, {
        className: yT()("MatchBoardTable", {
          Team: void 0 !== NT
        }),
        columns: wT,
        rows: dT,
        getRowKey: rT,
        renderRow: YT
      });
      return VT ? (0, mT.jsx)(xT.d, {
        level: 2,
        surface: "content",
        className: yT()("MatchBoardColumn", GT),
        style: NT,
        children: hT
      }) : (0, mT.jsx)("div", {
        className: yT()("MatchBoardColumn", GT),
        style: NT,
        children: hT
      })
    }

    function FT(TT) {
      let {
        playerId: wT,
        name: NT,
        mine: dT,
        dead: rT,
        values: xT,
        lead: YT,
        note: GT,
        style: oT
      } = TT;
      return (0, mT.jsxs)("tr", {
        className: yT()({
          Mine: dT,
          Dead: rT
        }),
        style: oT,
        children: [(0, mT.jsx)("td", {
          children: (0, mT.jsxs)("span", {
            className: "MatchBoardName",
            children: [YT, (0, mT.jsx)(hT.b, {
              playerId: wT
            }), (0, mT.jsx)("span", {
              className: "MatchBoardNameText",
              children: NT
            }), GT && (0, mT.jsx)("small", {
              className: "MatchBoardNote",
              children: GT
            })]
          })
        }), xT.map(((TT, wT) => (0, mT.jsx)("td", {
          children: TT
        }, wT)))]
      })
    }
  },
  64232: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1763),
      xT = NT(1513);
    const YT = 19,
      GT = 2 * Math.PI * YT;

    function oT(TT) {
      let {
        secondsLeft: wT,
        totalSeconds: NT,
        done: dT,
        className: oT
      } = TT;
      const VT = NT > 0 ? Math.min(1, wT / NT) : 0;
      return (0, xT.jsxs)("div", {
        className: yT()("MatchCountdownRing", oT),
        children: [(0, xT.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, xT.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: YT
          }), (0, xT.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: YT,
            strokeDasharray: GT,
            strokeDashoffset: GT * (1 - (dT ? 0 : VT))
          })]
        }), (0, xT.jsxs)("b", {
          className: "FullyFancyText",
          children: [dT && (0, xT.jsx)(rT.d, {
            name: "check"
          }), !dT && wT]
        })]
      })
    }
  },
  64224: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT
    });
    var dT = NT(1763),
      yT = NT(1501),
      rT = NT(64232),
      xT = NT(64150),
      YT = NT(1513);

    function GT(TT) {
      let {
        killerId: wT,
        eyebrow: NT,
        title: GT,
        detail: oT,
        state: VT
      } = TT;
      return (0, YT.jsxs)(yT.d, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== wT && (0, YT.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, YT.jsx)(xT.b, {
            playerId: wT
          })
        }), null === wT && (0, YT.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, YT.jsx)(dT.d, {
            name: "skull"
          })
        }), (0, YT.jsxs)("div", {
          className: "MatchDeathWho",
          children: [NT && (0, YT.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: NT
          }), (0, YT.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: GT
          }), oT && (0, YT.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: oT
          })]
        }), (0, YT.jsx)(rT.b, {
          secondsLeft: VT.secondsLeft,
          totalSeconds: VT.totalSeconds,
          done: VT.alive || VT.secondsLeft <= 0
        })]
      })
    }
  },
  64150: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => mT,
      c: () => RT,
      e: () => FT,
      g: () => WT,
      j: () => BT,
      l: () => hT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(2541),
      YT = NT(4026),
      GT = NT(1501),
      oT = NT(1487),
      VT = NT(1513);

    function hT() {
      const TT = (0, xT.m)("hiddenPlayerNames");
      return (0, dT.useCallback)((wT => "" === wT ? "" : (0, oT.f)(wT, TT)), [TT])
    }

    function mT(TT) {
      var wT;
      let {
        playerId: NT
      } = TT;
      const dT = null === (wT = (0, xT.m)("players").byId[NT]) || void 0 === wT ? void 0 : wT.cosmetics;
      return (0, VT.jsx)(YT.d, {
        cosmetics: null !== dT && void 0 !== dT ? dT : {}
      })
    }

    function WT() {
      return (0, xT.i)("players", (TT => TT.localId))
    }

    function BT() {
      return (0, xT.i)("connectedGame", (TT => TT.replay))
    }

    function FT(TT) {
      let {
        icon: wT,
        value: NT,
        label: dT,
        gold: yT = !1,
        surface: xT
      } = TT;
      return (0, VT.jsxs)(GT.d, {
        level: 2,
        surface: xT,
        className: "MatchStat",
        children: [(0, VT.jsxs)("b", {
          className: rT()("FullyFancyText", {
            Gold: yT
          }),
          children: [wT, NT]
        }), (0, VT.jsx)("span", {
          className: "SmallTextBold",
          children: dT
        })]
      })
    }

    function RT(TT) {
      let {
        children: wT
      } = TT;
      return (0, VT.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: wT
      })
    }
  },
  64216: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT
    });
    var dT = NT(78),
      yT = NT(4103);

    function rT(TT) {
      (0, dT.useEffect)((() => {
        if (!TT) return;
        const wT = (0, yT.N)(yT.F);
        return () => {
          wT(), (0, yT.m)()
        }
      }), [TT])
    }
  },
  64211: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      f: () => xT
    });
    var dT = NT(78);
    const yT = 3e3;

    function rT(TT, wT) {
      return TT >= wT - yT
    }

    function xT(TT, wT) {
      var NT;
      const yT = (0, dT.useRef)(performance.now()),
        xT = (0, dT.useRef)(wT);
      !wT && xT.current && (yT.current = performance.now()), xT.current = wT;
      const YT = (0, dT.useRef)(null);
      return TT && rT(TT.at, yT.current) && (YT.current = {
        diedAt: yT.current,
        wire: TT.wire
      }), (null === (NT = YT.current) || void 0 === NT ? void 0 : NT.diedAt) === yT.current ? YT.current.wire : null
    }
  },
  64193: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(64195);
    const yT = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function rT(TT, wT) {
      (0, dT.c)(null === wT ? null : TT, wT, yT)
    }
  },
  64195: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT
    });
    var dT = NT(78),
      yT = NT(37589),
      rT = NT(32),
      xT = NT(2230);

    function YT(TT, wT, NT, YT) {
      const GT = (0, dT.useRef)(YT);
      GT.current = YT, (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const {
          offsetVar: wT,
          gapRem: dT,
          find: YT,
          watch: oT
        } = NT, VT = TT => {
          const NT = null === TT ? "" : `${TT}px`;
          document.body.style.getPropertyValue(wT) !== NT && (document.body.style.setProperty(wT, NT), rT.h.Xh(yT.e))
        }, hT = new ResizeObserver((() => {
          WT()
        }));
        hT.observe(TT);
        let mT = [];
        const WT = () => {
          var wT;
          (() => {
            const TT = [yT.g, ...void 0 === oT ? [] : [oT]].map((TT => document.querySelector(TT))).filter((TT => null !== TT));
            mT = (0, yT.w)(hT, mT, TT)
          })();
          const NT = TT.getBoundingClientRect(),
            rT = YT(NT);
          if (null === (wT = GT.current) || void 0 === wT || wT.call(GT, rT ? {
              part: rT,
              rect: NT
            } : null), !rT) return void VT(null);
          const WT = dT * (0, xT.getRemInPx)(),
            BT = rT.getBoundingClientRect().top - parseFloat(getComputedStyle(rT).marginTop);
          VT(Math.max(Math.ceil(WT), Math.ceil(NT.bottom + yT.m - BT)))
        };
        WT(), window.addEventListener("resize", WT);
        const BT = setInterval(WT, yT.c);
        return () => {
          var TT;
          clearInterval(BT), hT.disconnect(), window.removeEventListener("resize", WT), VT(null), null === (TT = GT.current) || void 0 === TT || TT.call(GT, null)
        }
      }), [TT, wT, NT])
    }
  },
  64207: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(78);

    function yT(TT) {
      const [wT, NT] = (0, dT.useReducer)((TT => TT + 1), 0);
      (0, dT.useEffect)((() => {
        const wT = TT - performance.now();
        if (0 === TT || wT <= 0) return;
        const dT = window.setTimeout(NT, Math.ceil(wT));
        return () => {
          window.clearTimeout(dT)
        }
      }), [TT, wT])
    }
  },
  40089: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      h: () => rT
    });
    var dT = NT(78);
    class yT {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(TT) {
        if (TT !== this.value) {
          this.value = TT;
          for (const TT of this.listeners) TT()
        }
      }
      claim(TT) {
        return this.set(TT), () => {
          this.value === TT && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
    }

    function rT(TT) {
      const [wT, NT] = (0, dT.useState)((() => TT.get()));
      return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
        NT(TT.get())
      })))), [TT]), wT
    }
  },
  64143: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT,
      f: () => rT,
      h: () => xT,
      k: () => dT,
      n: () => yT
    });
    const dT = "lobbyMapVote";

    function yT(TT, wT) {
      const NT = TT.reduce(((TT, wT) => TT + wT[5]), 0);
      return 0 === NT ? 0 === TT.length ? 0 : Math.round(100 / TT.length) : Math.round(TT[wT][5] / NT * 100)
    }
    const rT = "lobbyMapAdd",
      xT = "lobbyMapAddShown",
      YT = "addMapToVote"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);