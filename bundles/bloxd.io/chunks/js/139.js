export const id = 139;
export const ids = [139];
export const modules = {
  41701: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => xY,
      g: () => eY,
      j: () => CY,
      n: () => GY,
      p: () => fY,
      t: () => DY,
      x: () => KY
    });
    var lY = bY(38365),
      HY = bY(4196),
      vY = bY(4204),
      qY = bY(11844),
      BY = bY(1897),
      VY = bY(41315),
      yY = bY(64),
      pY = bY(84),
      ZY = bY(1418);

    function fY() {
      var YY;
      return (0, BY.f)(HY.g, (0, HY.I)()), (0, ZY.jsx)(ZY.Fragment, {
        children: null === (YY = (0, HY.I)()) || void 0 === YY ? void 0 : YY.content
      })
    }

    function CY(YY) {
      var QY;
      let {
        show: bY
      } = YY;
      (0, BY.f)(HY.g, (0, HY.I)());
      const VY = null === (QY = (0, HY.I)()) || void 0 === QY ? void 0 : QY.menu;
      return (0, yY.useEffect)((() => {
        var YY;
        bY || (null === VY || void 0 === VY || null === (YY = VY.onClose) || void 0 === YY || YY.call(VY), (0, vY.l)())
      }), [bY, VY]), (0, yY.useEffect)((() => bY ? (0, qY.f)(vY.v, vY.e) : void 0), [bY]), (0, ZY.jsx)(lY.b, {
        showing: bY,
        globallyUniqueKey: "clientGameMenu",
        children: null === VY || void 0 === VY ? void 0 : VY.content
      })
    }
    const oY = new Map;

    function FY(YY) {
      let QY = oY.get(YY);
      return QY || (QY = new VY.e, oY.set(YY, QY)), QY
    }

    function xY(YY) {
      let {
        placement: QY = "bottom"
      } = YY;
      const bY = (0, yY.useRef)(null);
      return (0, yY.useLayoutEffect)((() => FY(QY).claim(bY.current)), [QY]), (0, ZY.jsx)("div", {
        ref: bY,
        id: `clientGameHud-${QY}`,
        style: {
          display: "contents"
        }
      })
    }

    function KY(YY) {
      return (0, VY.h)(FY(YY))
    }

    function eY(YY) {
      let {
        children: QY,
        placement: bY = "bottom"
      } = YY;
      const lY = KY(bY);
      return lY ? (0, pY.createPortal)(QY, lY) : null
    }
    const DY = new VY.e;

    function GY() {
      const YY = (0, VY.h)(DY);
      return (0, ZY.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === YY ? void 0 : {
          "--top-hud-floor": `${YY}px`
        },
        children: (0, ZY.jsx)(xY, {
          placement: "topCentre"
        })
      })
    }
  },
  38401: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY
    });
    var lY = bY(1587),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1932),
      BY = bY(1929),
      VY = bY(2693),
      yY = bY(2503),
      pY = bY(1418);

    function ZY(YY) {
      return Array.isArray(YY) ? YY.map((YY => "object" === typeof YY && "style" in YY && YY.style ? {
        ...YY,
        style: {
          ...YY.style,
          colour: void 0,
          color: void 0
        }
      } : YY)) : YY
    }

    function fY(YY) {
      var QY, bY;
      let {
        title: HY,
        buttonText: fY,
        onClick: CY,
        analyticsClick: oY,
        touchPressOn: FY,
        compact: xY = !1
      } = YY;
      return (0, pY.jsxs)(lY.c, {
        level: 2,
        className: vY()("ShopHyperOffer", {
          Compact: xY
        }),
        "data-pad-focusable": !0,
        ...(0, qY.getAnalyticsClickAttributes)(oY),
        ...FY ? (0, BY.i)(CY, FY) : {
          onClick: CY
        },
        children: [(0, pY.jsx)(VY.d, {
          className: "ShopHyperOfferLogo"
        }), (0, pY.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, pY.jsx)(yY.b, {
            text: null !== (QY = ZY(HY)) && void 0 !== QY ? QY : ""
          })
        }), !xY && void 0 !== fY && (0, pY.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, pY.jsx)(yY.b, {
            text: null !== (bY = ZY(fY)) && void 0 !== bY ? bY : ""
          })
        })]
      })
    }
  },
  7577: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1418);

    function BY(YY) {
      let {
        columns: QY,
        rows: bY,
        getRowKey: HY,
        renderRow: BY,
        className: VY
      } = YY;
      return (0, qY.jsxs)("table", {
        className: vY()("Table", VY),
        children: [(0, qY.jsx)("thead", {
          children: (0, qY.jsx)("tr", {
            children: QY.map((YY => (0, qY.jsx)("th", {
              children: YY.header
            }, YY.key)))
          })
        }), (0, qY.jsx)("tbody", {
          children: bY.map(((YY, QY) => (0, qY.jsx)(lY.Fragment, {
            children: BY(YY, QY)
          }, HY(YY))))
        })]
      })
    }
  },
  41727: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      e: () => HY,
      f: () => vY
    });
    var lY = bY(64);

    function HY(YY) {
      return BY(YY, VY)
    }

    function vY(YY) {
      return BY(YY, yY)
    }

    function qY(YY) {
      return `${Math.floor(YY/60)}:${String(YY%60).padStart(2,"0")}`
    }

    function BY(YY, QY) {
      const [, bY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        if (0 === YY) return;
        const lY = window.setInterval((() => {
          const lY = QY(YY);
          bY((QY => (null === QY || void 0 === QY ? void 0 : QY.endsAt) === YY && QY.value === lY ? QY : {
            endsAt: YY,
            value: lY
          }))
        }), 250);
        return () => {
          window.clearInterval(lY)
        }
      }), [YY, QY]), QY(YY)
    }

    function VY(YY) {
      return (YY - performance.now()) / 1e3
    }

    function yY(YY) {
      return Math.max(0, Math.ceil(VY(YY)))
    }
  },
  11844: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      f: () => HY
    });
    let lY = null;
    const HY = function(YY) {
        const QY = {
          cycle: YY,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return lY = QY, () => {
          lY === QY && (lY = null)
        }
      },
      vY = () => {
        var YY;
        return null !== (YY = lY) && void 0 !== YY && YY.canCycle() ? lY.cycle : null
      }
  },
  65649: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    const lY = 1e3;

    function HY(YY, QY) {
      const bY = performance.now() + YY;
      return 0 !== QY && Math.abs(bY - QY) < lY ? QY : bY
    }
  },
  41519: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => pY,
      i: () => vY,
      j: () => fY,
      l: () => BY,
      m: () => VY,
      p: () => CY,
      s: () => yY
    });
    var lY = bY(18),
      HY = bY(1765);
    const vY = "clientGameKillfeedChanged";
    let qY = null;

    function BY() {
      return (0, HY.g)() ? null : qY
    }

    function VY() {
      lY.n.Rp(vY)
    }

    function yY(YY) {
      return qY = YY, VY(), () => {
        qY === YY && (qY = null, VY())
      }
    }
    const pY = "clientGameHeldItemLabelChanged";
    let ZY = null;

    function fY() {
      return (0, HY.g)() ? null : ZY
    }

    function CY(YY) {
      return ZY = YY, lY.n.Rp(pY), () => {
        ZY === YY && (ZY = null, lY.n.Rp(pY))
      }
    }
  },
  65646: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => qY
    });
    var lY = bY(18),
      HY = bY(1847);
    class vY {
      constructor(YY, QY) {
        this.sliceEvent = YY, this.slices = QY, this.seq = 0
      }
      get(YY) {
        return this.slices[YY]
      }
      set(YY, QY) {
        this.slices[YY] = QY, lY.n.Rp(this.sliceEvent(YY), QY, !0)
      }
      entry(YY) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: YY
        }
      }
    }

    function qY(YY, QY) {
      return (0, HY.b)(YY.sliceEvent(QY), (() => YY.get(QY)))
    }
  },
  65680: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(41701),
      qY = bY(1418);

    function BY(YY) {
      let {
        place: QY,
        hidden: bY = !1,
        children: lY
      } = YY;
      return "OverHotbar" !== QY ? (0, qY.jsx)("div", {
        className: HY()("ClientGameCentreSlot", QY, {
          Hidden: bY
        }),
        children: lY
      }) : (0, qY.jsx)(vY.g, {
        children: (0, qY.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, qY.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: lY
          })
        })
      })
    }
  },
  65651: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(2596),
      HY = bY(65643),
      vY = bY(1418);

    function qY(YY) {
      let {
        status: QY,
        cards: bY
      } = YY;
      const qY = (0, lY.k)("localPlayerAlive");
      return (0, HY.l)() ? null : (0, vY.jsxs)(vY.Fragment, {
        children: [QY, qY && bY]
      })
    }
  },
  65658: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => xY,
      h: () => eY,
      k: () => oY,
      o: () => KY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1813),
      BY = bY(1587),
      VY = bY(38720),
      yY = bY(41727),
      pY = bY(16),
      ZY = bY(1517),
      fY = bY(1418);
    const CY = 10;

    function oY(YY) {
      let {
        waiting: QY,
        waitingFor: bY,
        startsAt: HY,
        lead: vY,
        children: qY
      } = YY;
      const [yY, pY] = (0, lY.useState)(null), [ZY, CY] = (0, lY.useState)(null), {
        top: oY
      } = (0, VY.N)(yY, ZY);
      return (0, fY.jsx)("div", {
        ref: CY,
        className: "LobbyStatusContainer",
        style: null === oY ? void 0 : {
          top: oY
        },
        children: (0, fY.jsxs)("div", {
          ref: pY,
          className: "LobbyStatus",
          children: [(0, fY.jsx)(FY, {
            waiting: QY,
            waitingFor: bY,
            startsAt: HY,
            lead: vY
          }), void 0 !== qY && (0, fY.jsx)(BY.c, {
            level: 3,
            surface: "hud",
            className: "LobbyStatusRow",
            children: qY
          })]
        })
      })
    }

    function FY(YY) {
      let {
        waiting: QY,
        waitingFor: bY,
        startsAt: lY,
        lead: HY
      } = YY;
      const {
        t: qY
      } = (0, ZY.B)(), VY = (0, yY.f)(QY ? 0 : lY);
      return (0, fY.jsxs)(BY.c, {
        level: 3,
        surface: "hud",
        className: "LobbyCountdown",
        children: [void 0 !== HY && (0, fY.jsx)("span", {
          className: "LobbyCountdownLead",
          children: HY
        }), QY && (0, fY.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === bY ? qY("clientGameLobby:waiting") : qY(1 === bY ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: bY
          })
        }), !QY && (0, fY.jsxs)(fY.Fragment, {
          children: [(0, fY.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: qY("clientGameLobby:startingIn")
          }), (0, fY.jsx)("span", {
            className: vY()("LobbyCountdownTime", {
              Soon: VY < CY
            }),
            children: (0, yY.c)(VY)
          })]
        })]
      })
    }

    function xY(YY) {
      let {
        count: QY,
        cap: bY,
        mine: lY,
        style: HY,
        label: qY,
        className: BY,
        title: VY
      } = YY;
      const {
        t: yY
      } = (0, ZY.B)();
      return (0, fY.jsxs)("span", {
        className: vY()("LobbyPad", BY, {
          Mine: lY,
          Full: QY >= bY
        }),
        style: HY,
        title: VY,
        children: [qY, (0, fY.jsx)("span", {
          className: "LobbyPadCount",
          children: yY("clientGameLobby:teamCount", {
            count: QY,
            cap: bY
          })
        })]
      })
    }

    function KY(YY) {
      let {
        onPad: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), {
        isTouchScreen: lY
      } = (0, pY.o)(["isTouchScreen"]);
      return (0, fY.jsx)("span", {
        className: "LobbyTeamHint",
        children: bY(lY ? "clientGameLobby:teamHintTouch" : QY ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function eY(YY) {
      let {
        count: QY,
        max: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)();
      return (0, fY.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, fY.jsx)(qY.e, {
          name: "user-group"
        }), lY("clientGameLobby:players", {
          count: QY,
          max: bY
        })]
      })
    }
  },
  65626: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      f: () => VY
    });
    var lY = bY(65628),
      HY = bY(45544),
      vY = bY(18);
    const qY = "clientGame:mapVote";
    class BY {
      constructor(YY, QY) {
        this.Rp = YY, this.api = QY, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = YY => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: YY
          }), this.flush()
        }, this.addMap = (YY, QY) => {
          this.api.sendMessageToServer(lY.f, {
            lobbyMapKey: YY,
            shownPrice: QY
          })
        }, this.showAddMap = YY => {
          this.api.sendMessageToServer(lY.i, {
            shown: YY
          })
        }, this.setHidden = YY => {
          this.set({
            ...this.view,
            hidden: YY
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(YY) {
        const QY = YY.map((YY => YY[0])).join("\n");
        if (QY !== this.cardsKey) return this.cardsKey = QY, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const bY = this.view.pending;
        if (null === bY) return;
        const lY = YY.find((YY => YY[0] === bY));
        (!lY || lY[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const YY = this.view.pending;
        this.unsent && null !== YY && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(lY.m, {
          lobbyMapKey: YY
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== YY || this.set({
            ...this.view,
            pending: null
          })
        }), HY.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(YY) {
        this.view = YY, this.Rp(YY)
      }
    }

    function VY(YY) {
      return new BY((YY => {
        vY.n.Rp(qY, YY, !0)
      }), YY)
    }
  },
  65664: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => oQ
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(65628),
      BY = bY(41701),
      VY = bY(1813),
      yY = bY(38401),
      pY = bY(2617),
      ZY = bY(2610),
      fY = bY(7568),
      CY = bY(1587),
      oY = bY(4110),
      FY = bY(2506),
      xY = bY(6673),
      KY = bY(5098),
      eY = bY(1897),
      DY = bY(1626),
      GY = bY(1636),
      AY = bY(16),
      LY = bY(1393),
      mY = bY(2596),
      PY = bY(1517),
      rY = bY(1929),
      jY = bY(65626),
      cY = bY(1011),
      hY = bY(139);
    const wY = {
      [qY.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: cY.w
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function dY(YY) {
      var QY;
      let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wY;
      return null !== (QY = (0, hY.e)(bY, YY)) && void 0 !== QY ? QY : null
    }
    var gY = bY(45544),
      zY = bY(2185),
      iY = bY(4558);
    var uY = bY(4120),
      OY = bY(2547),
      WY = bY(1730),
      tY = bY(1574),
      EY = bY(4492),
      UY = bY(1418);
    const NY = 1e4,
      IY = 6e4;
    let sY = null;

    function nY() {
      var YY, QY;
      return null !== (YY = null === (QY = dY(qY.d)) || void 0 === QY ? void 0 : QY.price) && void 0 !== YY ? YY : null
    }

    function MY(YY, QY, bY, HY) {
      const {
        t: vY
      } = (0, PY.B)(), [BY, VY] = (0, lY.useState)(!1), [yY, pY] = (0, lY.useState)(!1), ZY = HY && "open" === (null === YY || void 0 === YY ? void 0 : YY[0]) ? YY[1] : null, fY = HY && "pending" === (null === YY || void 0 === YY ? void 0 : YY[0]);
      (0, lY.useEffect)((() => {
        if (!HY) return;
        QY.showAddMap(!0);
        const YY = setInterval((() => {
          QY.showAddMap(!0)
        }), NY);
        return () => {
          clearInterval(YY), QY.showAddMap(!1)
        }
      }), [HY, QY]), (0, lY.useEffect)((() => {
        if (!yY) return;
        const YY = setTimeout((() => {
          pY(!1)
        }), gY.c);
        return () => {
          clearTimeout(YY)
        }
      }), [yY, YY]);
      const CY = fY || void 0 !== YY && null !== YY && "open" !== YY[0];
      (0, lY.useEffect)((() => {
        CY && yY && pY(!1)
      }), [CY, yY]), (0, lY.useEffect)((() => {
        null === ZY && VY(!1)
      }), [ZY]);
      return {
        maps: ZY,
        adding: fY || yY,
        pickerOpen: BY && null !== ZY,
        pressAdd: () => {
          (0, zY.g)({
            id: "map_vote.add_map"
          }), VY(!0)
        },
        pressBack: () => {
          (0, zY.g)({
            id: "map_vote.add_map_back"
          }), VY(!1)
        },
        buy: YY => {
          const [lY, HY, BY] = YY;
          (0, zY.g)({
            id: "map_vote.add_map_pick",
            value: lY
          });
          const yY = function() {
            var YY, QY;
            const bY = null !== (YY = null === (QY = EY.premiumCurrencyWalletStore.getState().data) || void 0 === QY ? void 0 : QY.balance) && void 0 !== YY ? YY : null,
              lY = nY();
            if (null === bY || null === lY) return null;
            return bY < lY ? "short" : "decline"
          }();
          (async function(YY, QY, bY) {
            const lY = dY(YY);
            return null === lY ? null : await (0, iY.h)(QY, bY, lY.price, `inGameItem:${YY}`) ? lY.price : null
          })(qY.d, vY("mapPick:confirmTitle", {
            map: HY
          }), (0, UY.jsx)(aY, {
            name: HY,
            src: `/textures/games/${bY}/${BY}`
          })).then((YY => {
            (0, zY.g)({
              id: "map_vote.add_map_confirm",
              value: null !== YY ? "buy" : null !== yY && void 0 !== yY ? yY : "unknown"
            }), null !== YY && (VY(!1), pY(!0), QY.addMap(lY, YY))
          }))
        }
      }
    }

    function aY(YY) {
      let {
        name: QY,
        src: bY
      } = YY;
      const {
        t: lY
      } = (0, PY.B)();
      return (0, UY.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, UY.jsx)("img", {
          alt: "",
          src: bY
        }), (0, UY.jsx)("div", {
          className: "MapAddConfirmName",
          children: QY
        }), (0, UY.jsx)("div", {
          className: "MapAddConfirmText",
          children: lY("mapPick:confirmText")
        })]
      })
    }

    function XY(YY) {
      let {
        price: QY
      } = YY;
      return (0, UY.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, UY.jsx)(uY.g, {}), QY]
      })
    }

    function TY(YY) {
      let {
        adding: QY,
        price: bY,
        onOpen: lY
      } = YY;
      const {
        t: HY
      } = (0, PY.B)();
      return (0, UY.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: QY,
        ...(0, rY.i)(lY, "pointerup"),
        children: [(0, UY.jsx)(VY.e, {
          name: "plus"
        }), HY(QY ? "mapPick:adding" : "mapPick:addMapShort"), !QY && (0, UY.jsx)(XY, {
          price: bY
        })]
      })
    }

    function RY(YY) {
      let {
        maps: QY,
        imageDir: bY,
        onPick: lY,
        onBack: HY
      } = YY;
      const {
        t: vY
      } = (0, PY.B)();
      return (0, UY.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, UY.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, UY.jsx)("span", {
            className: "MapVoteTitle",
            children: vY("mapPick:pickTitle")
          }), (0, UY.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, rY.i)(HY, "pointerup"),
            children: [(0, UY.jsx)(VY.e, {
              name: "arrow-left"
            }), vY("mapPick:back")]
          })]
        }), (0, UY.jsx)("div", {
          className: "MapAddPickerMaps",
          children: QY.map((YY => {
            const [QY, HY, vY] = YY;
            return (0, UY.jsx)(SY, {
              name: HY,
              src: `/textures/games/${bY}/${vY}`,
              onPick: () => {
                lY(YY)
              }
            }, QY)
          }))
        })]
      })
    }

    function SY(YY) {
      let {
        name: QY,
        src: bY,
        onPick: HY
      } = YY;
      const [vY, qY] = (0, lY.useState)(!1);
      return (0, UY.jsxs)(CY.c, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, rY.i)(HY, "pointerup"),
        children: [(0, UY.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !vY && (0, UY.jsx)("img", {
            alt: "",
            src: bY,
            onError: () => {
              qY(!0)
            }
          })
        }), (0, UY.jsx)("span", {
          className: "MapAddPickerMapName",
          children: QY
        })]
      })
    }

    function JY(YY) {
      var QY;
      let {
        addedBy: bY
      } = YY;
      const {
        t: lY
      } = (0, PY.B)(), HY = null === (QY = (0, mY.k)("players").byId[bY]) || void 0 === QY ? void 0 : QY.name, vY = HY ? lY("mapPick:addedBy", {
        player: (0, tY.g)(HY, OY.gameBridge.latest("hiddenPlayerNames"))
      }) : lY("mapPick:addedTag");
      return (0, UY.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, UY.jsx)(VY.e, {
          name: "plus"
        }), (0, UY.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: vY
        })]
      })
    }
    var kY = bY(4293),
      YQ = bY(2688),
      QQ = bY(6046),
      bQ = bY(1436),
      lQ = bY(18);
    const HQ = 4,
      vQ = 1e3,
      qQ = [".LobbyStatus"],
      BQ = [...qQ, ".ChatIconWrapper", ".ChatInputWrapper"],
      VQ = [...BQ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      yQ = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      pQ = [...yQ, ".HotBarContainer.Touch .TouchInventoryKey"];
    const ZQ = "mapVoteStrip",
      fQ = 8;

    function CQ() {
      const YY = (0, DY.r)();
      return 1 === YY.length && YY[0] === ZQ && ((0, DY.u)(ZQ), !0)
    }

    function oQ(YY) {
      var QY, bY, HY, fY, oY;
      let {
        maps: DY,
        myVoteWeight: mY,
        votes: hY,
        imageDir: wY,
        mutationLabel: dY,
        className: gY,
        mapAdd: iY
      } = YY;
      const {
        t: uY
      } = (0, PY.B)(), OY = mY > 1, tY = (0, pY.d)(), EY = !OY && tY, [NY, aY] = (0, lY.useState)(null), XY = (0, eY.f)(jY.e, hY.getView()), {
        isTouchScreen: SY,
        loadingOverlayVisible: JY
      } = (0, AY.o)(["isTouchScreen", "loadingOverlayVisible"]), fQ = (0, LY.h)().length > 0, oQ = function(YY, QY) {
        const [bY, HY] = (0, lY.useState)(null);
        return (0, lY.useLayoutEffect)((() => {
          if (!YY) return;
          const bY = () => {
            const bY = YY.getBoundingClientRect(),
              lY = YY => [...document.querySelectorAll(YY.join(","))].flatMap((YY => {
                const QY = YY.getBoundingClientRect(),
                  lY = (QY.left + QY.right) / 2,
                  HY = (0, YQ.e)(YY) && !YY.closest(".HudPreviewStage");
                return QY.width > 0 && QY.height > 0 && lY > bY.left && lY < bY.right && HY ? [QY] : []
              })),
              vY = QY && matchMedia("(orientation: portrait)").matches,
              qY = QY && ((0, bQ.p)(window.innerWidth, window.innerHeight) || matchMedia(bQ.b).matches);
            let BY = vY ? BQ : qQ;
            qY && (BY = VQ);
            let VY = 0;
            for (const YY of lY(BY)) VY = Math.max(VY, YY.bottom);
            let yY = vY && !qY ? window.innerHeight / 2 : window.innerHeight;
            for (const YY of lY(qY ? yQ : pQ)) yY = Math.min(yY, YY.top);
            const pY = {
              top: VY + HQ,
              bottom: Math.max(VY + HQ, yY - HQ)
            };
            HY((YY => (null === YY || void 0 === YY ? void 0 : YY.top) === pY.top && YY.bottom === pY.bottom ? YY : pY))
          };
          let lY = 0;
          const vY = () => {
            cancelAnimationFrame(lY), lY = requestAnimationFrame(bY)
          };
          bY();
          const qY = setInterval(bY, vQ);
          window.addEventListener("resize", vY);
          const BY = [(0, lQ.p)(kY.f, vY), (0, lQ.p)(QQ.c, vY)];
          return () => {
            clearInterval(qY), cancelAnimationFrame(lY), window.removeEventListener("resize", vY);
            for (const YY of BY) YY()
          }
        }), [YY, QY]), bY
      }(NY, SY), xQ = function() {
        const YY = !1,
          [QY, bY] = (0, lY.useState)(!0 === sY);
        return (0, lY.useEffect)((() => {
          let YY = !0;
          return (0, WY.i)(cY.w, {
            maxAgeMs: IY
          }).catch((() => null)).then((QY => {
            sY = null !== QY && void 0 !== QY ? QY : sY, YY && bY(!0 === sY)
          })), () => {
            YY = !1
          }
        }), [YY]), QY
      }(), KQ = MY(iY, hY, wY, xQ), eQ = nY(), DQ = xQ && null !== eQ && (null !== KQ.maps || KQ.adding);
      ! function(YY) {
        const QY = (0, lY.useRef)(!1);
        (0, lY.useEffect)((() => {
          YY && !QY.current && (QY.current = !0, (0, zY.g)({
            id: "map_vote.add_map_shown"
          }))
        }), [YY])
      }(DQ && !KQ.adding && !XY.hidden && !JY && !fQ);
      const GQ = (0, KY.b)(),
        AQ = !SY && !XY.hidden && !fQ && !GQ;
      (0, xY.d)(!0, AQ, ZQ, !0);
      const LQ = AQ && !JY;
      (0, lY.useEffect)((() => {
        if (!LQ) return;
        const YY = YY => {
          var QY;
          YY.isTrusted && "mouse" === YY.pointerType && YY.target === (null === (QY = (0, GY.Y)().gameRender()) || void 0 === QY ? void 0 : QY.canvas) && CQ() && hY.setHidden(!0)
        };
        return window.addEventListener("pointerdown", YY, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", YY, {
            capture: !0
          })
        }
      }), [LQ, hY]);
      const mQ = EY && !JY;
      (0, lY.useEffect)((() => {
        mQ && (0, ZY.h)()
      }), [mQ]);
      const PQ = null !== (QY = null !== (bY = XY.pending) && void 0 !== bY ? bY : null === (HY = DY.find((YY => YY[6]))) || void 0 === HY ? void 0 : HY[0]) && void 0 !== QY ? QY : null,
        rQ = null !== (fY = null === (oY = DY.find((YY => YY[0] === PQ))) || void 0 === oY ? void 0 : oY[1]) && void 0 !== fY ? fY : null;
      return JY ? null : XY.hidden ? (0, UY.jsx)(BY.g, {
        children: (0, UY.jsxs)(CY.c, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, rY.i)((() => {
            hY.setHidden(!1)
          }), "pointerup"),
          children: [(0, UY.jsx)("span", {
            className: "MapVoteChipLabel",
            children: uY("clientGameLobby:mapVote")
          }), (0, UY.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== rQ && void 0 !== rQ ? rQ : uY("clientGameLobby:notVoted")
          }), !SY && (0, UY.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [uY("clientGameLobby:voteInShop"), (0, UY.jsx)(FY.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, UY.jsx)(VY.e, {
            name: "angle-up"
          })]
        })
      }) : (0, UY.jsx)("div", {
        className: vY()("MapVoteOverlay", {
          Touch: SY
        }),
        style: null === oQ ? void 0 : {
          top: oQ.top,
          height: oQ.bottom - oQ.top
        },
        children: (0, UY.jsxs)(CY.c, {
          level: 3,
          surface: "hud",
          ref: aY,
          className: vY()("MapVoteStrip", gY, {
            Touch: SY
          }),
          children: [(0, UY.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, UY.jsx)("span", {
              className: "MapVoteTitle",
              children: uY("clientGameLobby:voteTitle")
            }), (0, UY.jsx)("span", {
              className: "MapVoteHint",
              children: uY("clientGameLobby:voteHint")
            }), EY && (0, UY.jsx)(yY.b, {
              title: uY("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, ZY.e)("voteStrip")
              }
            }), DQ && (0, UY.jsx)(TY, {
              adding: KQ.adding,
              price: eQ,
              onOpen: () => {
                KQ.adding || KQ.pressAdd()
              }
            }), (0, UY.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, rY.i)((() => {
                hY.setHidden(!0)
              }), "pointerup"),
              children: [uY("clientGameLobby:hide"), (0, UY.jsx)(VY.e, {
                name: "angle-down"
              })]
            })]
          }), OY && (0, UY.jsx)("div", {
            className: "MapVoteHyperLine",
            children: uY("hyperMapVote:yourVoteCounts")
          }), KQ.pickerOpen && null !== KQ.maps && (0, UY.jsx)(RY, {
            maps: KQ.maps,
            imageDir: wY,
            onPick: KQ.buy,
            onBack: KQ.pressBack
          }), (0, UY.jsx)("div", {
            className: "MapVoteCards",
            hidden: KQ.pickerOpen,
            style: {
              "--map-cards": DY.length
            },
            children: DY.map(((YY, QY) => (0, UY.jsx)(FQ, {
              map: YY,
              chance: (0, qY.n)(DY, QY),
              mine: PQ === YY[0],
              onVote: YY => {
                hY.vote(YY), CQ()
              },
              showHeads: !SY,
              imageDir: wY,
              mutationLabel: dY(YY[3]),
              addShown: xQ
            }, YY[0])))
          })]
        })
      })
    }

    function FQ(YY) {
      let {
        map: QY,
        chance: bY,
        mine: HY,
        onVote: qY,
        showHeads: BY,
        imageDir: yY,
        mutationLabel: pY,
        addShown: ZY
      } = YY;
      const {
        t: oY
      } = (0, PY.B)(), [FY, xY, KY, , eY, , , DY, GY, AY] = QY, [LY, mY] = (0, lY.useState)(!1);
      return (0, UY.jsxs)(CY.c, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: vY()("MapVoteCard", {
          Mine: HY
        }),
        "aria-pressed": HY,
        ...(0, rY.i)((() => {
          HY || qY(FY)
        }), "pointerup"),
        children: [(0, UY.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== GY && (0, UY.jsx)(fY.c, {
            game: {
              schematicId: GY
            }
          }), null === GY && !LY && (0, UY.jsx)("img", {
            alt: "",
            src: `/textures/games/${yY}/${KY}`,
            onError: () => {
              mY(!0)
            }
          }), eY && (0, UY.jsx)("span", {
            className: "MapVoteCardNew",
            children: oY("clientGameLobby:new")
          }), AY && ZY && (0, UY.jsx)(JY, {
            addedBy: AY
          }), null !== pY && (0, UY.jsx)("span", {
            className: "MapVoteCardMutation",
            children: pY
          }), !HY && (0, UY.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: oY("clientGameLobby:vote")
          }), HY && (0, UY.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, UY.jsx)(VY.e, {
              name: "check"
            })
          })]
        }), (0, UY.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, UY.jsx)("span", {
            className: "MapVoteCardName",
            children: xY
          }), (0, UY.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [DY.length, (0, UY.jsx)(VY.e, {
              name: "user"
            })]
          })]
        }), (0, UY.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, UY.jsx)("i", {
            style: {
              width: `${bY}%`
            }
          })
        }), (0, UY.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [BY && (0, UY.jsx)(xQ, {
            voters: DY
          }), (0, UY.jsx)("span", {
            className: "MapVoteCardChance",
            children: oY("clientGameLobby:chance", {
              percent: bY
            })
          })]
        })]
      })
    }

    function xQ(YY) {
      let {
        voters: QY
      } = YY;
      const bY = (0, mY.k)("players");
      return (0, UY.jsx)("span", {
        className: "MapVoteCardHeads",
        children: QY.slice(0, fQ).map((YY => {
          var QY;
          const lY = null === (QY = bY.byId[YY]) || void 0 === QY ? void 0 : QY.cosmetics;
          return lY && (0, UY.jsx)(oY.e, {
            cosmetics: lY
          }, YY)
        }))
      })
    }
  },
  65636: (YY, QY, bY) => {
    bY.d(QY, {
      j: () => CY,
      e: () => FY,
      g: () => oY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1813),
      qY = bY(1587),
      BY = bY(1900),
      VY = bY(6682),
      yY = bY(7577),
      pY = bY(4196),
      ZY = bY(65643),
      fY = bY(1418);

    function CY(YY) {
      let {
        titleId: QY,
        title: bY,
        meta: lY,
        leading: yY,
        className: ZY,
        children: CY,
        footer: oY
      } = YY;
      return (0, fY.jsx)(VY.c, {
        close: pY.t,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, fY.jsxs)(qY.c, {
          as: "section",
          level: 3,
          surface: "page",
          className: HY()("MatchBoard", ZY),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": QY,
          children: [(0, fY.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [yY, (0, fY.jsxs)("h2", {
              id: QY,
              className: "SmallTextBold",
              children: [(0, fY.jsx)(vY.e, {
                name: "list"
              }), bY]
            }), (0, fY.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: lY
            }), (0, fY.jsx)(BY.j, {
              className: "MatchBoardClose",
              onClick: pY.t
            })]
          }), (0, fY.jsx)("div", {
            className: "MatchBoardColumns",
            children: CY
          }), oY && (0, fY.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: oY
          })]
        })
      })
    }

    function oY(YY) {
      let {
        columns: QY,
        teamStyle: bY,
        rows: lY,
        getRowKey: vY,
        renderRow: BY,
        className: VY,
        card: pY = !1
      } = YY;
      const ZY = (0, fY.jsx)(yY.e, {
        className: HY()("MatchBoardTable", {
          Team: void 0 !== bY
        }),
        columns: QY,
        rows: lY,
        getRowKey: vY,
        renderRow: BY
      });
      return pY ? (0, fY.jsx)(qY.c, {
        level: 2,
        surface: "content",
        className: HY()("MatchBoardColumn", VY),
        style: bY,
        children: ZY
      }) : (0, fY.jsx)("div", {
        className: HY()("MatchBoardColumn", VY),
        style: bY,
        children: ZY
      })
    }

    function FY(YY) {
      let {
        playerId: QY,
        name: bY,
        mine: lY,
        dead: vY,
        values: qY,
        lead: BY,
        note: VY,
        style: yY
      } = YY;
      return (0, fY.jsxs)("tr", {
        className: HY()({
          Mine: lY,
          Dead: vY
        }),
        style: yY,
        children: [(0, fY.jsx)("td", {
          children: (0, fY.jsxs)("span", {
            className: "MatchBoardName",
            children: [BY, (0, fY.jsx)(ZY.d, {
              playerId: QY
            }), (0, fY.jsx)("span", {
              className: "MatchBoardNameText",
              children: bY
            }), VY && (0, fY.jsx)("small", {
              className: "MatchBoardNote",
              children: VY
            })]
          })
        }), qY.map(((YY, QY) => (0, fY.jsx)("td", {
          children: YY
        }, QY)))]
      })
    }
  },
  65708: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => yY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1813),
      qY = bY(1418);
    const BY = 19,
      VY = 2 * Math.PI * BY;

    function yY(YY) {
      let {
        secondsLeft: QY,
        totalSeconds: bY,
        done: lY,
        className: yY
      } = YY;
      const pY = bY > 0 ? Math.min(1, QY / bY) : 0;
      return (0, qY.jsxs)("div", {
        className: HY()("MatchCountdownRing", yY),
        children: [(0, qY.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, qY.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: BY
          }), (0, qY.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: BY,
            strokeDasharray: VY,
            strokeDashoffset: VY * (1 - (lY ? 0 : pY))
          })]
        }), (0, qY.jsxs)("b", {
          className: "FullyFancyText",
          children: [lY && (0, qY.jsx)(vY.e, {
            name: "check"
          }), !lY && QY]
        })]
      })
    }
  },
  65704: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY
    });
    var lY = bY(1813),
      HY = bY(1587),
      vY = bY(65708),
      qY = bY(65643),
      BY = bY(1418);

    function VY(YY) {
      let {
        killerId: QY,
        eyebrow: bY,
        title: VY,
        detail: yY,
        state: pY
      } = YY;
      return (0, BY.jsxs)(HY.c, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== QY && (0, BY.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, BY.jsx)(qY.d, {
            playerId: QY
          })
        }), null === QY && (0, BY.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, BY.jsx)(lY.e, {
            name: "skull"
          })
        }), (0, BY.jsxs)("div", {
          className: "MatchDeathWho",
          children: [bY && (0, BY.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: bY
          }), (0, BY.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: VY
          }), yY && (0, BY.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: yY
          })]
        }), (0, BY.jsx)(vY.b, {
          secondsLeft: pY.secondsLeft,
          totalSeconds: pY.totalSeconds,
          done: pY.alive || pY.secondsLeft <= 0
        })]
      })
    }
  },
  65643: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY,
      g: () => xY,
      h: () => FY,
      k: () => CY,
      l: () => oY,
      m: () => ZY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(2596),
      BY = bY(4110),
      VY = bY(1587),
      yY = bY(1574),
      pY = bY(1418);

    function ZY() {
      const YY = (0, qY.k)("hiddenPlayerNames");
      return (0, lY.useCallback)((QY => "" === QY ? "" : (0, yY.g)(QY, YY)), [YY])
    }

    function fY(YY) {
      var QY;
      let {
        playerId: bY
      } = YY;
      const lY = null === (QY = (0, qY.k)("players").byId[bY]) || void 0 === QY ? void 0 : QY.cosmetics;
      return (0, pY.jsx)(BY.e, {
        cosmetics: null !== lY && void 0 !== lY ? lY : {}
      })
    }

    function CY() {
      return (0, qY.h)("players", (YY => YY.localId))
    }

    function oY() {
      return (0, qY.h)("connectedGame", (YY => YY.replay))
    }

    function FY(YY) {
      let {
        icon: QY,
        value: bY,
        label: lY,
        gold: HY = !1,
        surface: qY
      } = YY;
      return (0, pY.jsxs)(VY.c, {
        level: 2,
        surface: qY,
        className: "MatchStat",
        children: [(0, pY.jsxs)("b", {
          className: vY()("FullyFancyText", {
            Gold: HY
          }),
          children: [QY, bY]
        }), (0, pY.jsx)("span", {
          className: "SmallTextBold",
          children: lY
        })]
      })
    }

    function xY(YY) {
      let {
        children: QY
      } = YY;
      return (0, pY.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: QY
      })
    }
  },
  65698: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    var lY = bY(64),
      HY = bY(4196);

    function vY(YY) {
      (0, lY.useEffect)((() => {
        if (!YY) return;
        const QY = (0, HY.M)(HY.J);
        return () => {
          QY(), (0, HY.r)()
        }
      }), [YY])
    }
  },
  65694: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      g: () => qY
    });
    var lY = bY(64);
    const HY = 3e3;

    function vY(YY, QY) {
      return YY >= QY - HY
    }

    function qY(YY, QY) {
      var bY;
      const HY = (0, lY.useRef)(performance.now()),
        qY = (0, lY.useRef)(QY);
      !QY && qY.current && (HY.current = performance.now()), qY.current = QY;
      const BY = (0, lY.useRef)(null);
      return YY && vY(YY.at, HY.current) && (BY.current = {
        diedAt: HY.current,
        wire: YY.wire
      }), (null === (bY = BY.current) || void 0 === bY ? void 0 : bY.diedAt) === HY.current ? BY.current.wire : null
    }
  },
  65670: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY
    });
    var lY = bY(65675);
    const HY = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function vY(YY, QY) {
      (0, lY.d)(null === QY ? null : YY, QY, HY)
    }
  },
  65675: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY
    });
    var lY = bY(64),
      HY = bY(38720),
      vY = bY(18),
      qY = bY(2297);

    function BY(YY, QY, bY, BY) {
      const VY = (0, lY.useRef)(BY);
      VY.current = BY, (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const {
          offsetVar: QY,
          gapRem: lY,
          find: BY,
          watch: yY
        } = bY, pY = YY => {
          const bY = null === YY ? "" : `${YY}px`;
          document.body.style.getPropertyValue(QY) !== bY && (document.body.style.setProperty(QY, bY), vY.n.Rp(HY.e))
        }, ZY = new ResizeObserver((() => {
          CY()
        }));
        ZY.observe(YY);
        let fY = [];
        const CY = () => {
          var QY;
          (() => {
            const YY = [HY.h, ...void 0 === yY ? [] : [yY]].map((YY => document.querySelector(YY))).filter((YY => null !== YY));
            fY = (0, HY.B)(ZY, fY, YY)
          })();
          const bY = YY.getBoundingClientRect(),
            vY = BY(bY);
          if (null === (QY = VY.current) || void 0 === QY || QY.call(VY, vY ? {
              part: vY,
              rect: bY
            } : null), !vY) return void pY(null);
          const CY = lY * (0, qY.getRemInPx)(),
            oY = vY.getBoundingClientRect().top - parseFloat(getComputedStyle(vY).marginTop);
          pY(Math.max(Math.ceil(CY), Math.ceil(bY.bottom + HY.p - oY)))
        };
        CY(), window.addEventListener("resize", CY);
        const oY = setInterval(CY, HY.d);
        return () => {
          var YY;
          clearInterval(oY), ZY.disconnect(), window.removeEventListener("resize", CY), pY(null), null === (YY = VY.current) || void 0 === YY || YY.call(VY, null)
        }
      }), [YY, QY, bY])
    }
  },
  65685: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY
    });
    var lY = bY(64);

    function HY(YY) {
      const [QY, bY] = (0, lY.useReducer)((YY => YY + 1), 0);
      (0, lY.useEffect)((() => {
        const QY = YY - performance.now();
        if (0 === YY || QY <= 0) return;
        const lY = window.setTimeout(bY, Math.ceil(QY));
        return () => {
          window.clearTimeout(lY)
        }
      }), [YY, QY])
    }
  },
  41315: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      h: () => vY
    });
    var lY = bY(64);
    class HY {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(YY) {
        if (YY !== this.value) {
          this.value = YY;
          for (const YY of this.listeners) YY()
        }
      }
      claim(YY) {
        return this.set(YY), () => {
          this.value === YY && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
    }

    function vY(YY) {
      const [QY, bY] = (0, lY.useState)((() => YY.get()));
      return (0, lY.useEffect)((() => (bY(YY.get()), YY.subscribe((() => {
        bY(YY.get())
      })))), [YY]), QY
    }
  },
  65628: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY,
      f: () => vY,
      i: () => qY,
      m: () => lY,
      n: () => HY
    });
    const lY = "lobbyMapVote";

    function HY(YY, QY) {
      const bY = YY.reduce(((YY, QY) => YY + QY[5]), 0);
      return 0 === bY ? 0 === YY.length ? 0 : Math.round(100 / YY.length) : Math.round(YY[QY][5] / bY * 100)
    }
    const vY = "lobbyMapAdd",
      qY = "lobbyMapAddShown",
      BY = "addMapToVote"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);