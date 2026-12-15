export const id = 146;
export const ids = [146];
export const modules = {
  42121: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => rD,
      c: () => BD,
      g: () => eD,
      k: () => SD,
      o: () => tD,
      r: () => LD,
      s: () => GD
    });
    var kD = FD(38704),
      sD = FD(4181),
      UD = FD(4184),
      xD = FD(11924),
      dD = FD(1855),
      uD = FD(41707),
      pD = FD(66),
      zD = FD(84),
      jD = FD(1349);

    function tD() {
      var DD;
      return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
        children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function eD(DD) {
      var JD;
      let {
        show: FD
      } = DD;
      (0, dD.i)(sD.e, (0, sD.y)());
      const uD = null === (JD = (0, sD.y)()) || void 0 === JD ? void 0 : JD.menu;
      return (0, pD.useEffect)((() => {
        var DD;
        FD || (null === uD || void 0 === uD || null === (DD = uD.onClose) || void 0 === DD || DD.call(uD), (0, UD.q)())
      }), [FD, uD]), (0, pD.useEffect)((() => FD ? (0, xD.h)(UD.x, UD.e) : void 0), [FD]), (0, jD.jsx)(kD.d, {
        showing: FD,
        globallyUniqueKey: "clientGameMenu",
        children: null === uD || void 0 === uD ? void 0 : uD.content
      })
    }
    const yD = new Map;

    function hD(DD) {
      let JD = yD.get(DD);
      return JD || (JD = new uD.c, yD.set(DD, JD)), JD
    }

    function rD(DD) {
      let {
        placement: JD = "bottom"
      } = DD;
      const FD = (0, pD.useRef)(null);
      return (0, pD.useLayoutEffect)((() => hD(JD).claim(FD.current)), [JD]), (0, jD.jsx)("div", {
        ref: FD,
        id: `clientGameHud-${JD}`,
        style: {
          display: "contents"
        }
      })
    }

    function GD(DD) {
      return (0, uD.e)(hD(DD))
    }

    function BD(DD) {
      let {
        children: JD,
        placement: FD = "bottom"
      } = DD;
      const kD = GD(FD);
      return kD ? (0, zD.createPortal)(JD, kD) : null
    }
    const LD = new uD.c;

    function SD() {
      const DD = (0, uD.e)(LD);
      return (0, jD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, jD.jsx)(rD, {
          placement: "topCentre"
        })
      })
    }
  },
  38730: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD
    });
    var kD = FD(1530),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1902),
      dD = FD(1896),
      uD = FD(2845),
      pD = FD(2677),
      zD = FD(1349);

    function jD(DD) {
      return Array.isArray(DD) ? DD.map((DD => "object" === typeof DD && "style" in DD && DD.style ? {
        ...DD,
        style: {
          ...DD.style,
          colour: void 0,
          color: void 0
        }
      } : DD)) : DD
    }

    function tD(DD) {
      var JD, FD;
      let {
        title: sD,
        buttonText: tD,
        onClick: eD,
        analyticsClick: yD,
        touchPressOn: hD,
        compact: rD = !1
      } = DD;
      return (0, zD.jsxs)(kD.e, {
        level: 2,
        className: UD()("ShopHyperOffer", {
          Compact: rD
        }),
        "data-pad-focusable": !0,
        ...(0, xD.getAnalyticsClickAttributes)(yD),
        ...hD ? (0, dD.g)(eD, hD) : {
          onClick: eD
        },
        children: [(0, zD.jsx)(uD.e, {
          className: "ShopHyperOfferLogo"
        }), (0, zD.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, zD.jsx)(pD.d, {
            text: null !== (JD = jD(sD)) && void 0 !== JD ? JD : ""
          })
        }), !rD && void 0 !== tD && (0, zD.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, zD.jsx)(pD.d, {
            text: null !== (FD = jD(tD)) && void 0 !== FD ? FD : ""
          })
        })]
      })
    }
  },
  7663: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1349);

    function dD(DD) {
      let {
        columns: JD,
        rows: FD,
        getRowKey: sD,
        renderRow: dD,
        className: uD
      } = DD;
      return (0, xD.jsxs)("table", {
        className: UD()("Table", uD),
        children: [(0, xD.jsx)("thead", {
          children: (0, xD.jsx)("tr", {
            children: JD.map((DD => (0, xD.jsx)("th", {
              children: DD.header
            }, DD.key)))
          })
        }), (0, xD.jsx)("tbody", {
          children: FD.map(((DD, JD) => (0, xD.jsx)(kD.Fragment, {
            children: dD(DD, JD)
          }, sD(DD))))
        })]
      })
    }
  },
  42142: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      e: () => sD,
      f: () => UD
    });
    var kD = FD(66);

    function sD(DD) {
      return dD(DD, uD)
    }

    function UD(DD) {
      return dD(DD, pD)
    }

    function xD(DD) {
      return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
    }

    function dD(DD, JD) {
      const [, FD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        if (0 === DD) return;
        const kD = window.setInterval((() => {
          const kD = JD(DD);
          FD((JD => (null === JD || void 0 === JD ? void 0 : JD.endsAt) === DD && JD.value === kD ? JD : {
            endsAt: DD,
            value: kD
          }))
        }), 250);
        return () => {
          window.clearInterval(kD)
        }
      }), [DD, JD]), JD(DD)
    }

    function uD(DD) {
      return (DD - performance.now()) / 1e3
    }

    function pD(DD) {
      return Math.max(0, Math.ceil(uD(DD)))
    }
  },
  11924: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => sD
    });
    let kD = null;
    const sD = function(DD) {
        const JD = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kD = JD, () => {
          kD === JD && (kD = null)
        }
      },
      UD = () => {
        var DD;
        return null !== (DD = kD) && void 0 !== DD && DD.canCycle() ? kD.cycle : null
      }
  },
  66339: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    const kD = 1e3;

    function sD(DD, JD) {
      const FD = performance.now() + DD;
      return 0 !== JD && Math.abs(FD - JD) < kD ? JD : FD
    }
  },
  41912: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      h: () => UD,
      i: () => tD,
      l: () => dD,
      p: () => uD,
      q: () => eD,
      s: () => pD
    });
    var kD = FD(22),
      sD = FD(1725);
    const UD = "clientGameKillfeedChanged";
    let xD = null;

    function dD() {
      return (0, sD.h)() ? null : xD
    }

    function uD() {
      kD.h.zj(UD)
    }

    function pD(DD) {
      return xD = DD, uD(), () => {
        xD === DD && (xD = null, uD())
      }
    }
    const zD = "clientGameHeldItemLabelChanged";
    let jD = null;

    function tD() {
      return (0, sD.h)() ? null : jD
    }

    function eD(DD) {
      return jD = DD, kD.h.zj(zD), () => {
        jD === DD && (jD = null, kD.h.zj(zD))
      }
    }
  },
  66337: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      f: () => xD
    });
    var kD = FD(22),
      sD = FD(1815);
    class UD {
      constructor(DD, JD) {
        this.sliceEvent = DD, this.slices = JD, this.seq = 0
      }
      get(DD) {
        return this.slices[DD]
      }
      set(DD, JD) {
        this.slices[DD] = JD, kD.h.zj(this.sliceEvent(DD), JD, !0)
      }
      entry(DD) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: DD
        }
      }
    }

    function xD(DD, JD) {
      return (0, sD.b)(DD.sliceEvent(JD), (() => DD.get(JD)))
    }
  },
  66382: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(42121),
      xD = FD(1349);

    function dD(DD) {
      let {
        place: JD,
        hidden: FD = !1,
        children: kD
      } = DD;
      return "OverHotbar" !== JD ? (0, xD.jsx)("div", {
        className: sD()("ClientGameCentreSlot", JD, {
          Hidden: FD
        }),
        children: kD
      }) : (0, xD.jsx)(UD.c, {
        children: (0, xD.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, xD.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: kD
          })
        })
      })
    }
  },
  66346: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD
    });
    var kD = FD(2772),
      sD = FD(66335),
      UD = FD(1349);

    function xD(DD) {
      let {
        status: JD,
        cards: FD
      } = DD;
      const xD = (0, kD.l)("localPlayerAlive");
      return (0, sD.k)() ? null : (0, UD.jsxs)(UD.Fragment, {
        children: [JD, xD && FD]
      })
    }
  },
  66351: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => LD,
      e: () => fD,
      h: () => GD,
      j: () => SD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1788),
      dD = FD(1530),
      uD = FD(39071),
      pD = FD(1377),
      zD = FD(42142),
      jD = FD(1127),
      tD = FD(18),
      eD = FD(1447),
      yD = FD(66356),
      hD = FD(1349);
    const rD = 10;

    function GD(DD) {
      let {
        waiting: JD,
        waitingFor: FD,
        startsAt: sD,
        lead: UD,
        children: xD
      } = DD;
      const [zD, eD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(null), {
        isTouchScreen: LD
      } = (0, tD.p)(["isTouchScreen"]), SD = (0, jD.n)(pD.i) && LD, {
        top: fD,
        belowToasts: nD
      } = (0, uD.G)(zD, rD, !1, SD);
      (0, yD.c)(SD ? null : zD, fD);
      const qD = null === nD ? fD : Math.max(null !== fD && void 0 !== fD ? fD : 0, nD);
      return (0, hD.jsx)("div", {
        ref: GD,
        className: "LobbyStatusContainer",
        style: null === qD ? void 0 : {
          top: qD
        },
        children: (0, hD.jsxs)("div", {
          ref: eD,
          className: "LobbyStatus",
          children: [(0, hD.jsx)(BD, {
            waiting: JD,
            waitingFor: FD,
            startsAt: sD,
            lead: UD
          }), void 0 !== xD && (0, hD.jsx)(dD.e, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: xD
          })]
        })
      })
    }

    function BD(DD) {
      let {
        waiting: JD,
        waitingFor: FD,
        startsAt: kD,
        lead: sD
      } = DD;
      const {
        t: xD
      } = (0, eD.I)(), uD = (0, zD.f)(JD ? 0 : kD);
      return (0, hD.jsxs)(dD.e, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== sD && (0, hD.jsx)("span", {
          className: "LobbyCountdownLead",
          children: sD
        }), JD && (0, hD.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === FD ? xD("clientGameLobby:waiting") : xD(1 === FD ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: FD
          })
        }), !JD && (0, hD.jsxs)(hD.Fragment, {
          children: [(0, hD.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: xD("clientGameLobby:startingIn")
          }), (0, hD.jsx)("span", {
            className: UD()("LobbyCountdownTime", {
              Soon: uD < rD
            }),
            children: (0, zD.b)(uD)
          })]
        })]
      })
    }

    function LD(DD) {
      let {
        count: JD,
        cap: FD,
        mine: kD,
        style: sD,
        label: xD,
        className: dD,
        title: uD
      } = DD;
      const {
        t: pD
      } = (0, eD.I)();
      return (0, hD.jsxs)("span", {
        className: UD()("LobbyPad", dD, {
          Mine: kD,
          Full: JD >= FD
        }),
        style: sD,
        title: uD,
        children: [xD, (0, hD.jsx)("span", {
          className: "LobbyPadCount",
          children: pD("clientGameLobby:teamCount", {
            count: JD,
            cap: FD
          })
        })]
      })
    }

    function SD(DD) {
      let {
        onPad: JD
      } = DD;
      const {
        t: FD
      } = (0, eD.I)(), {
        isTouchScreen: kD
      } = (0, tD.p)(["isTouchScreen"]);
      return (0, hD.jsx)("span", {
        className: "LobbyTeamHint",
        children: FD(kD ? "clientGameLobby:teamHintTouch" : JD ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function fD(DD) {
      let {
        count: JD,
        max: FD
      } = DD;
      const {
        t: kD
      } = (0, eD.I)();
      return (0, hD.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, hD.jsx)(xD.e, {
          name: "user-group"
        }), kD("clientGameLobby:players", {
          count: JD,
          max: FD
        })]
      })
    }
  },
  66323: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      f: () => uD
    });
    var kD = FD(66328),
      sD = FD(46533),
      UD = FD(22);
    const xD = "clientGame:mapVote";
    class dD {
      constructor(DD, JD) {
        this.zj = DD, this.api = JD, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = DD => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: DD
          }), this.flush()
        }, this.addMap = (DD, JD) => {
          this.api.sendMessageToServer(kD.f, {
            lobbyMapKey: DD,
            shownPrice: JD
          })
        }, this.showAddMap = DD => {
          this.api.sendMessageToServer(kD.i, {
            shown: DD
          })
        }, this.setHidden = DD => {
          this.set({
            ...this.view,
            hidden: DD
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(DD) {
        const JD = DD.map((DD => DD[0])).join("\n");
        if (JD !== this.cardsKey) return this.cardsKey = JD, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const FD = this.view.pending;
        if (null === FD) return;
        const kD = DD.find((DD => DD[0] === FD));
        (!kD || kD[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const DD = this.view.pending;
        this.unsent && null !== DD && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(kD.l, {
          lobbyMapKey: DD
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== DD || this.set({
            ...this.view,
            pending: null
          })
        }), sD.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(DD) {
        this.view = DD, this.zj(DD)
      }
    }

    function uD(DD) {
      return new dD((DD => {
        UD.h.zj(xD, DD, !0)
      }), DD)
    }
  },
  66367: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => yJ
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(66328),
      dD = FD(42121),
      uD = FD(1788),
      pD = FD(38730),
      zD = FD(2801),
      jD = FD(2791),
      tD = FD(7660),
      eD = FD(1530),
      yD = FD(4108),
      hD = FD(2679),
      rD = FD(6733),
      GD = FD(5163),
      BD = FD(1855),
      LD = FD(1564),
      SD = FD(1578),
      fD = FD(18),
      nD = FD(1324),
      qD = FD(2772),
      ID = FD(1447),
      cD = FD(1896),
      CD = FD(66323),
      ZD = FD(953),
      VD = FD(132);
    const bD = {
      [xD.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: ZD.v
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function TD(DD) {
      var JD;
      let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bD;
      return null !== (JD = (0, VD.b)(FD, DD)) && void 0 !== JD ? JD : null
    }
    var iD = FD(46533),
      mD = FD(2188),
      KD = FD(4518);
    var ED = FD(2449),
      YD = FD(2711),
      MD = FD(1689),
      ND = FD(1508),
      aD = FD(2326),
      RD = FD(1349);
    const HD = 1e4,
      oD = 6e4;
    let gD = null;

    function vD() {
      var DD, JD;
      return null !== (DD = null === (JD = TD(xD.c)) || void 0 === JD ? void 0 : JD.price) && void 0 !== DD ? DD : null
    }

    function PD(DD, JD, FD, sD) {
      const {
        t: UD
      } = (0, ID.I)(), [dD, uD] = (0, kD.useState)(!1), [pD, zD] = (0, kD.useState)(!1), jD = sD && "open" === (null === DD || void 0 === DD ? void 0 : DD[0]) ? DD[1] : null, tD = sD && "pending" === (null === DD || void 0 === DD ? void 0 : DD[0]);
      (0, kD.useEffect)((() => {
        if (!sD) return;
        JD.showAddMap(!0);
        const DD = setInterval((() => {
          JD.showAddMap(!0)
        }), HD);
        return () => {
          clearInterval(DD), JD.showAddMap(!1)
        }
      }), [sD, JD]), (0, kD.useEffect)((() => {
        if (!pD) return;
        const DD = setTimeout((() => {
          zD(!1)
        }), iD.d);
        return () => {
          clearTimeout(DD)
        }
      }), [pD, DD]);
      const eD = tD || void 0 !== DD && null !== DD && "open" !== DD[0];
      (0, kD.useEffect)((() => {
        eD && pD && zD(!1)
      }), [eD, pD]), (0, kD.useEffect)((() => {
        null === jD && uD(!1)
      }), [jD]);
      return {
        maps: jD,
        adding: tD || pD,
        pickerOpen: dD && null !== jD,
        pressAdd: () => {
          (0, mD.h)({
            id: "map_vote.add_map"
          }), uD(!0)
        },
        pressBack: () => {
          (0, mD.h)({
            id: "map_vote.add_map_back"
          }), uD(!1)
        },
        buy: DD => {
          const [kD, sD, dD] = DD;
          (0, mD.h)({
            id: "map_vote.add_map_pick",
            value: kD
          });
          const pD = function() {
            var DD, JD;
            const FD = null !== (DD = null === (JD = aD.premiumCurrencyWalletStore.getState().data) || void 0 === JD ? void 0 : JD.balance) && void 0 !== DD ? DD : null,
              kD = vD();
            if (null === FD || null === kD) return null;
            return FD < kD ? "short" : "decline"
          }();
          (async function(DD, JD, FD) {
            const kD = TD(DD);
            return null === kD ? null : await (0, KD.j)(JD, FD, kD.price, `inGameItem:${DD}`) ? kD.price : null
          })(xD.c, UD("mapPick:confirmTitle", {
            map: sD
          }), (0, RD.jsx)(lD, {
            name: sD,
            src: `/textures/games/${FD}/${dD}`
          })).then((DD => {
            (0, mD.h)({
              id: "map_vote.add_map_confirm",
              value: null !== DD ? "buy" : null !== pD && void 0 !== pD ? pD : "unknown"
            }), null !== DD && (uD(!1), zD(!0), JD.addMap(kD, DD))
          }))
        }
      }
    }

    function lD(DD) {
      let {
        name: JD,
        src: FD
      } = DD;
      const {
        t: kD
      } = (0, ID.I)();
      return (0, RD.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, RD.jsx)("img", {
          alt: "",
          src: FD
        }), (0, RD.jsx)("div", {
          className: "MapAddConfirmName",
          children: JD
        }), (0, RD.jsx)("div", {
          className: "MapAddConfirmText",
          children: kD("mapPick:confirmText")
        })]
      })
    }

    function OD(DD) {
      let {
        price: JD
      } = DD;
      return (0, RD.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, RD.jsx)(ED.f, {}), JD]
      })
    }

    function QD(DD) {
      let {
        adding: JD,
        price: FD,
        onOpen: kD
      } = DD;
      const {
        t: sD
      } = (0, ID.I)();
      return (0, RD.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: JD,
        ...(0, cD.g)(kD, "pointerup"),
        children: [(0, RD.jsx)(uD.e, {
          name: "plus"
        }), sD(JD ? "mapPick:adding" : "mapPick:addMapShort"), !JD && (0, RD.jsx)(OD, {
          price: FD
        })]
      })
    }

    function XD(DD) {
      let {
        maps: JD,
        imageDir: FD,
        onPick: kD,
        onBack: sD
      } = DD;
      const {
        t: UD
      } = (0, ID.I)();
      return (0, RD.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, RD.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, RD.jsx)("span", {
            className: "MapVoteTitle",
            children: UD("mapPick:pickTitle")
          }), (0, RD.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, cD.g)(sD, "pointerup"),
            children: [(0, RD.jsx)(uD.e, {
              name: "arrow-left"
            }), UD("mapPick:back")]
          })]
        }), (0, RD.jsx)("div", {
          className: "MapAddPickerMaps",
          children: JD.map((DD => {
            const [JD, sD, UD] = DD;
            return (0, RD.jsx)(wD, {
              name: sD,
              src: `/textures/games/${FD}/${UD}`,
              onPick: () => {
                kD(DD)
              }
            }, JD)
          }))
        })]
      })
    }

    function wD(DD) {
      let {
        name: JD,
        src: FD,
        onPick: sD
      } = DD;
      const [UD, xD] = (0, kD.useState)(!1);
      return (0, RD.jsxs)(eD.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, cD.g)(sD, "pointerup"),
        children: [(0, RD.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !UD && (0, RD.jsx)("img", {
            alt: "",
            src: FD,
            onError: () => {
              xD(!0)
            }
          })
        }), (0, RD.jsx)("span", {
          className: "MapAddPickerMapName",
          children: JD
        })]
      })
    }

    function WD(DD) {
      var JD;
      let {
        addedBy: FD
      } = DD;
      const {
        t: kD
      } = (0, ID.I)(), sD = null === (JD = (0, qD.l)("players").byId[FD]) || void 0 === JD ? void 0 : JD.name, UD = sD ? kD("mapPick:addedBy", {
        player: (0, ND.f)(sD, YD.gameBridge.latest("hiddenPlayerNames"))
      }) : kD("mapPick:addedTag");
      return (0, RD.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, RD.jsx)(uD.e, {
          name: "plus"
        }), (0, RD.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: UD
        })]
      })
    }
    var AD = FD(4261),
      DJ = FD(2836),
      JJ = FD(6152),
      FJ = FD(1377),
      kJ = FD(22);
    const sJ = 4,
      UJ = 1e3,
      xJ = [".LobbyStatus"],
      dJ = [...xJ, ".ChatIconWrapper", ".ChatInputWrapper"],
      uJ = [...dJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      pJ = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      zJ = [...pJ, ".HotBarContainer.Touch .TouchInventoryKey"];
    const jJ = "mapVoteStrip",
      tJ = 8;

    function eJ() {
      const DD = (0, LD.w)();
      return 1 === DD.length && DD[0] === jJ && ((0, LD.z)(jJ), !0)
    }

    function yJ(DD) {
      var JD, FD, sD, tD, yD;
      let {
        maps: LD,
        myVoteWeight: qD,
        votes: VD,
        imageDir: bD,
        mutationLabel: TD,
        className: iD,
        mapAdd: KD
      } = DD;
      const {
        t: ED
      } = (0, ID.I)(), YD = qD > 1, ND = (0, zD.g)(), aD = !YD && ND, [HD, lD] = (0, kD.useState)(null), OD = (0, BD.i)(CD.b, VD.getView()), {
        isTouchScreen: wD,
        loadingOverlayVisible: WD
      } = (0, fD.p)(["isTouchScreen", "loadingOverlayVisible"]), tJ = (0, nD.h)().length > 0, yJ = function(DD, JD) {
        const [FD, sD] = (0, kD.useState)(null);
        return (0, kD.useLayoutEffect)((() => {
          if (!DD) return;
          const FD = () => {
            const FD = DD.getBoundingClientRect(),
              kD = DD => [...document.querySelectorAll(DD.join(","))].flatMap((DD => {
                const JD = DD.getBoundingClientRect(),
                  kD = (JD.left + JD.right) / 2,
                  sD = (0, DJ.d)(DD) && !DD.closest(".HudPreviewStage");
                return JD.width > 0 && JD.height > 0 && kD > FD.left && kD < FD.right && sD ? [JD] : []
              })),
              UD = JD && matchMedia("(orientation: portrait)").matches,
              xD = JD && ((0, FJ.i)(window.innerWidth, window.innerHeight) || matchMedia(FJ.b).matches);
            let dD = UD ? dJ : xJ;
            xD && (dD = uJ);
            let uD = 0;
            for (const DD of kD(dD)) uD = Math.max(uD, DD.bottom);
            let pD = UD && !xD ? window.innerHeight / 2 : window.innerHeight;
            for (const DD of kD(xD ? pJ : zJ)) pD = Math.min(pD, DD.top);
            const zD = {
              top: uD + sJ,
              bottom: Math.max(uD + sJ, pD - sJ)
            };
            sD((DD => (null === DD || void 0 === DD ? void 0 : DD.top) === zD.top && DD.bottom === zD.bottom ? DD : zD))
          };
          let kD = 0;
          const UD = () => {
            cancelAnimationFrame(kD), kD = requestAnimationFrame(FD)
          };
          FD();
          const xD = setInterval(FD, UJ);
          window.addEventListener("resize", UD);
          const dD = [(0, kJ.j)(AD.e, UD), (0, kJ.j)(JJ.d, UD)];
          return () => {
            clearInterval(xD), cancelAnimationFrame(kD), window.removeEventListener("resize", UD);
            for (const DD of dD) DD()
          }
        }), [DD, JD]), FD
      }(HD, wD), rJ = function() {
        const DD = !1,
          [JD, FD] = (0, kD.useState)(!0 === gD);
        return (0, kD.useEffect)((() => {
          let DD = !0;
          return (0, MD.i)(ZD.v, {
            maxAgeMs: oD
          }).catch((() => null)).then((JD => {
            gD = null !== JD && void 0 !== JD ? JD : gD, DD && FD(!0 === gD)
          })), () => {
            DD = !1
          }
        }), [DD]), JD
      }(), GJ = PD(KD, VD, bD, rJ), BJ = vD(), LJ = rJ && null !== BJ && (null !== GJ.maps || GJ.adding);
      ! function(DD) {
        const JD = (0, kD.useRef)(!1);
        (0, kD.useEffect)((() => {
          DD && !JD.current && (JD.current = !0, (0, mD.h)({
            id: "map_vote.add_map_shown"
          }))
        }), [DD])
      }(LJ && !GJ.adding && !OD.hidden && !WD && !tJ);
      const SJ = (0, GD.b)(),
        fJ = !wD && !OD.hidden && !tJ && !SJ;
      (0, rD.b)(!0, fJ, jJ, !0);
      const nJ = fJ && !WD;
      (0, kD.useEffect)((() => {
        if (!nJ) return;
        const DD = DD => {
          var JD;
          DD.isTrusted && "mouse" === DD.pointerType && DD.target === (null === (JD = (0, SD.ab)().gameRender()) || void 0 === JD ? void 0 : JD.canvas) && eJ() && VD.setHidden(!0)
        };
        return window.addEventListener("pointerdown", DD, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", DD, {
            capture: !0
          })
        }
      }), [nJ, VD]);
      const qJ = aD && !WD;
      (0, kD.useEffect)((() => {
        qJ && (0, jD.f)()
      }), [qJ]);
      const IJ = null !== (JD = null !== (FD = OD.pending) && void 0 !== FD ? FD : null === (sD = LD.find((DD => DD[6]))) || void 0 === sD ? void 0 : sD[0]) && void 0 !== JD ? JD : null,
        cJ = null !== (tD = null === (yD = LD.find((DD => DD[0] === IJ))) || void 0 === yD ? void 0 : yD[1]) && void 0 !== tD ? tD : null;
      return WD ? null : OD.hidden ? (0, RD.jsx)(dD.c, {
        children: (0, RD.jsxs)(eD.e, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, cD.g)((() => {
            VD.setHidden(!1)
          }), "pointerup"),
          children: [(0, RD.jsx)("span", {
            className: "MapVoteChipLabel",
            children: ED("clientGameLobby:mapVote")
          }), (0, RD.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== cJ && void 0 !== cJ ? cJ : ED("clientGameLobby:notVoted")
          }), !wD && (0, RD.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [ED("clientGameLobby:voteInShop"), (0, RD.jsx)(hD.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, RD.jsx)(uD.e, {
            name: "angle-up"
          })]
        })
      }) : (0, RD.jsx)("div", {
        className: UD()("MapVoteOverlay", {
          Touch: wD
        }),
        style: null === yJ ? void 0 : {
          top: yJ.top,
          height: yJ.bottom - yJ.top
        },
        children: (0, RD.jsxs)(eD.e, {
          level: 3,
          surface: "hud",
          ref: lD,
          className: UD()("MapVoteStrip", iD, {
            Touch: wD
          }),
          children: [(0, RD.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, RD.jsx)("span", {
              className: "MapVoteTitle",
              children: ED("clientGameLobby:voteTitle")
            }), (0, RD.jsx)("span", {
              className: "MapVoteHint",
              children: ED("clientGameLobby:voteHint")
            }), aD && (0, RD.jsx)(pD.b, {
              title: ED("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, jD.c)("voteStrip")
              }
            }), LJ && (0, RD.jsx)(QD, {
              adding: GJ.adding,
              price: BJ,
              onOpen: () => {
                GJ.adding || GJ.pressAdd()
              }
            }), (0, RD.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, cD.g)((() => {
                VD.setHidden(!0)
              }), "pointerup"),
              children: [ED("clientGameLobby:hide"), (0, RD.jsx)(uD.e, {
                name: "angle-down"
              })]
            })]
          }), YD && (0, RD.jsx)("div", {
            className: "MapVoteHyperLine",
            children: ED("hyperMapVote:yourVoteCounts")
          }), GJ.pickerOpen && null !== GJ.maps && (0, RD.jsx)(XD, {
            maps: GJ.maps,
            imageDir: bD,
            onPick: GJ.buy,
            onBack: GJ.pressBack
          }), (0, RD.jsx)("div", {
            className: "MapVoteCards",
            hidden: GJ.pickerOpen,
            style: {
              "--map-cards": LD.length
            },
            children: LD.map(((DD, JD) => (0, RD.jsx)(hJ, {
              map: DD,
              chance: (0, xD.n)(LD, JD),
              mine: IJ === DD[0],
              onVote: DD => {
                VD.vote(DD), eJ()
              },
              showHeads: !wD,
              imageDir: bD,
              mutationLabel: TD(DD[3]),
              addShown: rJ
            }, DD[0])))
          })]
        })
      })
    }

    function hJ(DD) {
      let {
        map: JD,
        chance: FD,
        mine: sD,
        onVote: xD,
        showHeads: dD,
        imageDir: pD,
        mutationLabel: zD,
        addShown: jD
      } = DD;
      const {
        t: yD
      } = (0, ID.I)(), [hD, rD, GD, , BD, , , LD, SD, fD] = JD, [nD, qD] = (0, kD.useState)(!1);
      return (0, RD.jsxs)(eD.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: UD()("MapVoteCard", {
          Mine: sD
        }),
        "aria-pressed": sD,
        ...(0, cD.g)((() => {
          sD || xD(hD)
        }), "pointerup"),
        children: [(0, RD.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== SD && (0, RD.jsx)(tD.b, {
            game: {
              schematicId: SD
            }
          }), null === SD && !nD && (0, RD.jsx)("img", {
            alt: "",
            src: `/textures/games/${pD}/${GD}`,
            onError: () => {
              qD(!0)
            }
          }), BD && (0, RD.jsx)("span", {
            className: "MapVoteCardNew",
            children: yD("clientGameLobby:new")
          }), fD && jD && (0, RD.jsx)(WD, {
            addedBy: fD
          }), null !== zD && (0, RD.jsx)("span", {
            className: "MapVoteCardMutation",
            children: zD
          }), !sD && (0, RD.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: yD("clientGameLobby:vote")
          }), sD && (0, RD.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, RD.jsx)(uD.e, {
              name: "check"
            })
          })]
        }), (0, RD.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, RD.jsx)("span", {
            className: "MapVoteCardName",
            children: rD
          }), (0, RD.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [LD.length, (0, RD.jsx)(uD.e, {
              name: "user"
            })]
          })]
        }), (0, RD.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, RD.jsx)("i", {
            style: {
              width: `${FD}%`
            }
          })
        }), (0, RD.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [dD && (0, RD.jsx)(rJ, {
            voters: LD
          }), (0, RD.jsx)("span", {
            className: "MapVoteCardChance",
            children: yD("clientGameLobby:chance", {
              percent: FD
            })
          })]
        })]
      })
    }

    function rJ(DD) {
      let {
        voters: JD
      } = DD;
      const FD = (0, qD.l)("players");
      return (0, RD.jsx)("span", {
        className: "MapVoteCardHeads",
        children: JD.slice(0, tJ).map((DD => {
          var JD;
          const kD = null === (JD = FD.byId[DD]) || void 0 === JD ? void 0 : JD.cosmetics;
          return kD && (0, RD.jsx)(yD.b, {
            cosmetics: kD
          }, DD)
        }))
      })
    }
  },
  66332: (DD, JD, FD) => {
    FD.d(JD, {
      j: () => eD,
      e: () => hD,
      f: () => yD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1788),
      xD = FD(1530),
      dD = FD(1862),
      uD = FD(6738),
      pD = FD(7663),
      zD = FD(4181),
      jD = FD(66335),
      tD = FD(1349);

    function eD(DD) {
      let {
        titleId: JD,
        title: FD,
        meta: kD,
        leading: pD,
        className: jD,
        children: eD,
        footer: yD
      } = DD;
      return (0, tD.jsx)(uD.d, {
        close: zD.m,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, tD.jsxs)(xD.e, {
          as: "section",
          level: 3,
          surface: "page",
          className: sD()("MatchBoard", jD),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": JD,
          children: [(0, tD.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [pD, (0, tD.jsxs)("h2", {
              id: JD,
              className: "SmallTextBold",
              children: [(0, tD.jsx)(UD.e, {
                name: "list"
              }), FD]
            }), (0, tD.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: kD
            }), (0, tD.jsx)(dD.m, {
              className: "MatchBoardClose",
              onClick: zD.m
            })]
          }), (0, tD.jsx)("div", {
            className: "MatchBoardColumns",
            children: eD
          }), yD && (0, tD.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: yD
          })]
        })
      })
    }

    function yD(DD) {
      let {
        columns: JD,
        teamStyle: FD,
        rows: kD,
        getRowKey: UD,
        renderRow: dD,
        className: uD,
        card: zD = !1
      } = DD;
      const jD = (0, tD.jsx)(pD.b, {
        className: sD()("MatchBoardTable", {
          Team: void 0 !== FD
        }),
        columns: JD,
        rows: kD,
        getRowKey: UD,
        renderRow: dD
      });
      return zD ? (0, tD.jsx)(xD.e, {
        level: 2,
        surface: "content",
        className: sD()("MatchBoardColumn", uD),
        style: FD,
        children: jD
      }) : (0, tD.jsx)("div", {
        className: sD()("MatchBoardColumn", uD),
        style: FD,
        children: jD
      })
    }

    function hD(DD) {
      let {
        playerId: JD,
        name: FD,
        mine: kD,
        dead: UD,
        values: xD,
        lead: dD,
        note: uD,
        style: pD
      } = DD;
      return (0, tD.jsxs)("tr", {
        className: sD()({
          Mine: kD,
          Dead: UD
        }),
        style: pD,
        children: [(0, tD.jsx)("td", {
          children: (0, tD.jsxs)("span", {
            className: "MatchBoardName",
            children: [dD, (0, tD.jsx)(jD.c, {
              playerId: JD
            }), (0, tD.jsx)("span", {
              className: "MatchBoardNameText",
              children: FD
            }), uD && (0, tD.jsx)("small", {
              className: "MatchBoardNote",
              children: uD
            })]
          })
        }), xD.map(((DD, JD) => (0, tD.jsx)("td", {
          children: DD
        }, JD)))]
      })
    }
  },
  66411: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1788),
      xD = FD(1349);
    const dD = 19,
      uD = 2 * Math.PI * dD;

    function pD(DD) {
      let {
        secondsLeft: JD,
        totalSeconds: FD,
        done: kD,
        className: pD
      } = DD;
      const zD = FD > 0 ? Math.min(1, JD / FD) : 0;
      return (0, xD.jsxs)("div", {
        className: sD()("MatchCountdownRing", pD),
        children: [(0, xD.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, xD.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: dD
          }), (0, xD.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: dD,
            strokeDasharray: uD,
            strokeDashoffset: uD * (1 - (kD ? 0 : zD))
          })]
        }), (0, xD.jsxs)("b", {
          className: "FullyFancyText",
          children: [kD && (0, xD.jsx)(UD.e, {
            name: "check"
          }), !kD && JD]
        })]
      })
    }
  },
  66403: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD
    });
    var kD = FD(1788),
      sD = FD(1530),
      UD = FD(66411),
      xD = FD(66335),
      dD = FD(1349);

    function uD(DD) {
      let {
        killerId: JD,
        eyebrow: FD,
        title: uD,
        detail: pD,
        state: zD
      } = DD;
      return (0, dD.jsxs)(sD.e, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== JD && (0, dD.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, dD.jsx)(xD.c, {
            playerId: JD
          })
        }), null === JD && (0, dD.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, dD.jsx)(kD.e, {
            name: "skull"
          })
        }), (0, dD.jsxs)("div", {
          className: "MatchDeathWho",
          children: [FD && (0, dD.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: FD
          }), (0, dD.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: uD
          }), pD && (0, dD.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: pD
          })]
        }), (0, dD.jsx)(UD.d, {
          secondsLeft: zD.secondsLeft,
          totalSeconds: zD.totalSeconds,
          done: zD.alive || zD.secondsLeft <= 0
        })]
      })
    }
  },
  66335: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => tD,
      d: () => rD,
      h: () => hD,
      i: () => eD,
      k: () => yD,
      n: () => jD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(2772),
      dD = FD(4108),
      uD = FD(1530),
      pD = FD(1508),
      zD = FD(1349);

    function jD() {
      const DD = (0, xD.l)("hiddenPlayerNames");
      return (0, kD.useCallback)((JD => "" === JD ? "" : (0, pD.f)(JD, DD)), [DD])
    }

    function tD(DD) {
      var JD;
      let {
        playerId: FD
      } = DD;
      const kD = null === (JD = (0, xD.l)("players").byId[FD]) || void 0 === JD ? void 0 : JD.cosmetics;
      return (0, zD.jsx)(dD.b, {
        cosmetics: null !== kD && void 0 !== kD ? kD : {}
      })
    }

    function eD() {
      return (0, xD.h)("players", (DD => DD.localId))
    }

    function yD() {
      return (0, xD.h)("connectedGame", (DD => DD.replay))
    }

    function hD(DD) {
      let {
        icon: JD,
        value: FD,
        label: kD,
        gold: sD = !1,
        surface: xD
      } = DD;
      return (0, zD.jsxs)(uD.e, {
        level: 2,
        surface: xD,
        className: "MatchStat",
        children: [(0, zD.jsxs)("b", {
          className: UD()("FullyFancyText", {
            Gold: sD
          }),
          children: [JD, FD]
        }), (0, zD.jsx)("span", {
          className: "SmallTextBold",
          children: kD
        })]
      })
    }

    function rD(DD) {
      let {
        children: JD
      } = DD;
      return (0, zD.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: JD
      })
    }
  },
  66395: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD
    });
    var kD = FD(66),
      sD = FD(4181);

    function UD(DD) {
      (0, kD.useEffect)((() => {
        if (!DD) return;
        const JD = (0, sD.E)(sD.B);
        return () => {
          JD(), (0, sD.k)()
        }
      }), [DD])
    }
  },
  66392: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      d: () => xD
    });
    var kD = FD(66);
    const sD = 3e3;

    function UD(DD, JD) {
      return DD >= JD - sD
    }

    function xD(DD, JD) {
      var FD;
      const sD = (0, kD.useRef)(performance.now()),
        xD = (0, kD.useRef)(JD);
      !JD && xD.current && (sD.current = performance.now()), xD.current = JD;
      const dD = (0, kD.useRef)(null);
      return DD && UD(DD.at, sD.current) && (dD.current = {
        diedAt: sD.current,
        wire: DD.wire
      }), (null === (FD = dD.current) || void 0 === FD ? void 0 : FD.diedAt) === sD.current ? dD.current.wire : null
    }
  },
  66375: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD
    });
    var kD = FD(66364);
    const sD = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function UD(DD, JD) {
      (0, kD.e)(null === JD ? null : DD, JD, sD)
    }
  },
  66364: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD
    });
    var kD = FD(66),
      sD = FD(39071),
      UD = FD(22),
      xD = FD(2481);

    function dD(DD, JD, FD, dD) {
      const uD = (0, kD.useRef)(dD);
      uD.current = dD, (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const {
          offsetVar: JD,
          gapRem: kD,
          find: dD,
          watch: pD
        } = FD, zD = DD => {
          const FD = null === DD ? "" : `${DD}px`;
          document.body.style.getPropertyValue(JD) !== FD && (document.body.style.setProperty(JD, FD), UD.h.zj(sD.e))
        }, jD = new ResizeObserver((() => {
          eD()
        }));
        jD.observe(DD);
        let tD = [];
        const eD = () => {
          var JD;
          (() => {
            const DD = [sD.f, ...void 0 === pD ? [] : [pD]].map((DD => document.querySelector(DD))).filter((DD => null !== DD));
            tD = (0, sD.x)(jD, tD, DD)
          })();
          const FD = DD.getBoundingClientRect(),
            UD = dD(FD);
          if (null === (JD = uD.current) || void 0 === JD || JD.call(uD, UD ? {
              part: UD,
              rect: FD
            } : null), !UD) return void zD(null);
          const eD = kD * (0, xD.getRemInPx)(),
            yD = UD.getBoundingClientRect().top - parseFloat(getComputedStyle(UD).marginTop);
          zD(Math.max(Math.ceil(eD), Math.ceil(FD.bottom + sD.k - yD)))
        };
        eD(), window.addEventListener("resize", eD);
        const yD = setInterval(eD, sD.d);
        return () => {
          var DD;
          clearInterval(yD), jD.disconnect(), window.removeEventListener("resize", eD), zD(null), null === (DD = uD.current) || void 0 === DD || DD.call(uD, null)
        }
      }), [DD, JD, FD])
    }
  },
  66389: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(66);

    function sD(DD) {
      const [JD, FD] = (0, kD.useReducer)((DD => DD + 1), 0);
      (0, kD.useEffect)((() => {
        const JD = DD - performance.now();
        if (0 === DD || JD <= 0) return;
        const kD = window.setTimeout(FD, Math.ceil(JD));
        return () => {
          window.clearTimeout(kD)
        }
      }), [DD, JD])
    }
  },
  66356: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(39071),
      sD = FD(66364);
    const UD = {
      offsetVar: "--clientGameToastsOffset",
      gapRem: .6,
      find: DD => {
        const JD = document.querySelector(kD.h);
        return JD && (0, kD.z)(JD, DD) ? JD : null
      },
      watch: kD.h
    };

    function xD(DD, JD, FD) {
      (0, sD.e)(DD, JD, UD, FD && (DD => {
        FD(null !== DD && (0, kD.C)(DD.part, DD.rect))
      }))
    }
  },
  41707: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      e: () => UD
    });
    var kD = FD(66);
    class sD {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(DD) {
        if (DD !== this.value) {
          this.value = DD;
          for (const DD of this.listeners) DD()
        }
      }
      claim(DD) {
        return this.set(DD), () => {
          this.value === DD && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function UD(DD) {
      const [JD, FD] = (0, kD.useState)((() => DD.get()));
      return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
        FD(DD.get())
      })))), [DD]), JD
    }
  },
  66328: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      f: () => UD,
      i: () => xD,
      l: () => kD,
      n: () => sD
    });
    const kD = "lobbyMapVote";

    function sD(DD, JD) {
      const FD = DD.reduce(((DD, JD) => DD + JD[5]), 0);
      return 0 === FD ? 0 === DD.length ? 0 : Math.round(100 / DD.length) : Math.round(DD[JD][5] / FD * 100)
    }
    const UD = "lobbyMapAdd",
      xD = "lobbyMapAddShown",
      dD = "addMapToVote"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);