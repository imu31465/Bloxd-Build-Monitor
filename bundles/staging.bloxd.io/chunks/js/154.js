export const id = 154;
export const ids = [154];
export const modules = {
  38970: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO
    });
    var TO = MO(1564),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1960),
      uO = MO(1957),
      kO = MO(2768),
      aO = MO(2558),
      QO = MO(1386);

    function LO(OO) {
      return Array.isArray(OO) ? OO.map((OO => "object" === typeof OO && "style" in OO && OO.style ? {
        ...OO,
        style: {
          ...OO.style,
          colour: void 0,
          color: void 0
        }
      } : OO)) : OO
    }

    function gO(OO) {
      var DO, MO;
      let {
        title: SO,
        buttonText: gO,
        onClick: zO,
        analyticsClick: EO,
        touchPressOn: PO,
        compact: xO = !1
      } = OO;
      return (0, QO.jsxs)(TO.b, {
        level: 2,
        className: HO()("ShopHyperOffer", {
          Compact: xO
        }),
        "data-pad-focusable": !0,
        ...(0, IO.getAnalyticsClickAttributes)(EO),
        ...PO ? (0, uO.d)(zO, PO) : {
          onClick: zO
        },
        children: [(0, QO.jsx)(kO.e, {
          className: "ShopHyperOfferLogo"
        }), (0, QO.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, QO.jsx)(aO.d, {
            text: null !== (DO = LO(SO)) && void 0 !== DO ? DO : ""
          })
        }), !xO && void 0 !== gO && (0, QO.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, QO.jsx)(aO.d, {
            text: null !== (MO = LO(gO)) && void 0 !== MO ? MO : ""
          })
        })]
      })
    }
  },
  7851: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1386);

    function uO(OO) {
      let {
        columns: DO,
        rows: MO,
        getRowKey: SO,
        renderRow: uO,
        className: kO
      } = OO;
      return (0, IO.jsxs)("table", {
        className: HO()("Table", kO),
        children: [(0, IO.jsx)("thead", {
          children: (0, IO.jsx)("tr", {
            children: DO.map((OO => (0, IO.jsx)("th", {
              children: OO.header
            }, OO.key)))
          })
        }), (0, IO.jsx)("tbody", {
          children: MO.map(((OO, DO) => (0, IO.jsx)(TO.Fragment, {
            children: uO(OO, DO)
          }, SO(OO))))
        })]
      })
    }
  },
  41864: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      e: () => HO,
      i: () => gO,
      m: () => uO,
      p: () => kO,
      r: () => zO,
      t: () => aO
    });
    var TO = MO(18),
      SO = MO(1779);
    const HO = "clientGameKillfeedChanged";
    let IO = null;

    function uO() {
      return (0, SO.c)() ? null : IO
    }

    function kO() {
      TO.k.kL(HO)
    }

    function aO(OO) {
      return IO = OO, kO(), () => {
        IO === OO && (IO = null, kO())
      }
    }
    const QO = "clientGameHeldItemLabelChanged";
    let LO = null;

    function gO() {
      return (0, SO.c)() ? null : LO
    }

    function zO(OO) {
      return LO = OO, TO.k.kL(QO), () => {
        LO === OO && (LO = null, TO.k.kL(QO))
      }
    }
  },
  66511: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      e: () => IO
    });
    var TO = MO(18),
      SO = MO(1864);
    class HO {
      constructor(OO, DO) {
        this.sliceEvent = OO, this.slices = DO, this.seq = 0
      }
      get(OO) {
        return this.slices[OO]
      }
      set(OO, DO) {
        this.slices[OO] = DO, TO.k.kL(this.sliceEvent(OO), DO, !0)
      }
      entry(OO) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: OO
        }
      }
    }

    function IO(OO, DO) {
      return (0, SO.c)(OO.sliceEvent(DO), (() => OO.get(DO)))
    }
  },
  66562: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(42057),
      IO = MO(1386);

    function uO(OO) {
      let {
        place: DO,
        hidden: MO = !1,
        children: TO
      } = OO;
      return "OverHotbar" !== DO ? (0, IO.jsx)("div", {
        className: SO()("ClientGameCentreSlot", DO, {
          Hidden: MO
        }),
        children: TO
      }) : (0, IO.jsx)(HO.h, {
        children: (0, IO.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, IO.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: TO
          })
        })
      })
    }
  },
  66484: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      c: () => kO
    });
    var TO = MO(66493),
      SO = MO(46444),
      HO = MO(18);
    const IO = "clientGame:mapVote";
    class uO {
      constructor(OO, DO) {
        this.kL = OO, this.api = DO, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = OO => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: OO
          }), this.flush()
        }, this.addMap = (OO, DO) => {
          this.api.sendMessageToServer(TO.f, {
            lobbyMapKey: OO,
            shownPrice: DO
          })
        }, this.showAddMap = OO => {
          this.api.sendMessageToServer(TO.j, {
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
        const DO = OO.map((OO => OO[0])).join("\n");
        if (DO !== this.cardsKey) return this.cardsKey = DO, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const MO = this.view.pending;
        if (null === MO) return;
        const TO = OO.find((OO => OO[0] === MO));
        (!TO || TO[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const OO = this.view.pending;
        this.unsent && null !== OO && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(TO.n, {
          lobbyMapKey: OO
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== OO || this.set({
            ...this.view,
            pending: null
          })
        }), SO.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(OO) {
        this.view = OO, this.kL(OO)
      }
    }

    function kO(OO) {
      return new uO((OO => {
        HO.k.kL(IO, OO, !0)
      }), OO)
    }
  },
  66554: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TD
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(66493),
      uO = MO(42057),
      kO = MO(1844),
      aO = MO(38970),
      QO = MO(2680),
      LO = MO(2669),
      gO = MO(7848),
      zO = MO(1564),
      EO = MO(4189),
      PO = MO(2564),
      xO = MO(6963),
      XO = MO(5266),
      pO = MO(1926),
      wO = MO(1609),
      CO = MO(1624),
      ZO = MO(13),
      KO = MO(1357),
      UO = MO(2654),
      sO = MO(1489),
      AO = MO(1957),
      RO = MO(66484),
      jO = MO(937),
      eO = MO(115);
    const yO = {
      [IO.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: jO.C
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function iO(OO) {
      var DO;
      let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yO;
      return null !== (DO = (0, eO.e)(MO, OO)) && void 0 !== DO ? DO : null
    }
    var YO = MO(46444),
      WO = MO(2218),
      fO = MO(4645);
    var NO = MO(4203),
      lO = MO(2601),
      dO = MO(1748),
      qO = MO(1548),
      hO = MO(4571),
      rO = MO(1386);
    const cO = 1e4,
      JO = 6e4;
    let BO = null;

    function mO() {
      var OO, DO;
      return null !== (OO = null === (DO = iO(IO.d)) || void 0 === DO ? void 0 : DO.price) && void 0 !== OO ? OO : null
    }

    function FO(OO, DO, MO, SO) {
      const {
        t: HO
      } = (0, sO.E)(), [uO, kO] = (0, TO.useState)(!1), [aO, QO] = (0, TO.useState)(!1), LO = SO && "open" === (null === OO || void 0 === OO ? void 0 : OO[0]) ? OO[1] : null, gO = SO && "pending" === (null === OO || void 0 === OO ? void 0 : OO[0]);
      (0, TO.useEffect)((() => {
        if (!SO) return;
        DO.showAddMap(!0);
        const OO = setInterval((() => {
          DO.showAddMap(!0)
        }), cO);
        return () => {
          clearInterval(OO), DO.showAddMap(!1)
        }
      }), [SO, DO]), (0, TO.useEffect)((() => {
        if (!aO) return;
        const OO = setTimeout((() => {
          QO(!1)
        }), YO.d);
        return () => {
          clearTimeout(OO)
        }
      }), [aO, OO]);
      const zO = gO || void 0 !== OO && null !== OO && "open" !== OO[0];
      (0, TO.useEffect)((() => {
        zO && aO && QO(!1)
      }), [zO, aO]), (0, TO.useEffect)((() => {
        null === LO && kO(!1)
      }), [LO]);
      return {
        maps: LO,
        adding: gO || aO,
        pickerOpen: uO && null !== LO,
        pressAdd: () => {
          (0, WO.e)({
            id: "map_vote.add_map"
          }), kO(!0)
        },
        pressBack: () => {
          (0, WO.e)({
            id: "map_vote.add_map_back"
          }), kO(!1)
        },
        buy: OO => {
          const [TO, SO, uO] = OO;
          (0, WO.e)({
            id: "map_vote.add_map_pick",
            value: TO
          });
          const aO = function() {
            var OO, DO;
            const MO = null !== (OO = null === (DO = hO.premiumCurrencyWalletStore.getState().data) || void 0 === DO ? void 0 : DO.balance) && void 0 !== OO ? OO : null,
              TO = mO();
            if (null === MO || null === TO) return null;
            return MO < TO ? "short" : "decline"
          }();
          (async function(OO, DO, MO) {
            const TO = iO(OO);
            return null === TO ? null : await (0, fO.j)(DO, MO, TO.price, `inGameItem:${OO}`) ? TO.price : null
          })(IO.d, HO("mapPick:confirmTitle", {
            map: SO
          }), (0, rO.jsx)(tO, {
            name: SO,
            src: `/textures/games/${MO}/${uO}`
          })).then((OO => {
            (0, WO.e)({
              id: "map_vote.add_map_confirm",
              value: null !== OO ? "buy" : null !== aO && void 0 !== aO ? aO : "unknown"
            }), null !== OO && (kO(!1), QO(!0), DO.addMap(TO, OO))
          }))
        }
      }
    }

    function tO(OO) {
      let {
        name: DO,
        src: MO
      } = OO;
      const {
        t: TO
      } = (0, sO.E)();
      return (0, rO.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, rO.jsx)("img", {
          alt: "",
          src: MO
        }), (0, rO.jsx)("div", {
          className: "MapAddConfirmName",
          children: DO
        }), (0, rO.jsx)("div", {
          className: "MapAddConfirmText",
          children: TO("mapPick:confirmText")
        })]
      })
    }

    function oO(OO) {
      let {
        price: DO
      } = OO;
      return (0, rO.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, rO.jsx)(NO.k, {}), DO]
      })
    }

    function vO(OO) {
      let {
        adding: DO,
        price: MO,
        onOpen: TO
      } = OO;
      const {
        t: SO
      } = (0, sO.E)();
      return (0, rO.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: DO,
        ...(0, AO.d)(TO, "pointerup"),
        children: [(0, rO.jsx)(kO.b, {
          name: "plus"
        }), SO(DO ? "mapPick:adding" : "mapPick:addMapShort"), !DO && (0, rO.jsx)(oO, {
          price: MO
        })]
      })
    }

    function VO(OO) {
      let {
        maps: DO,
        imageDir: MO,
        onPick: TO,
        onBack: SO
      } = OO;
      const {
        t: HO
      } = (0, sO.E)();
      return (0, rO.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, rO.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, rO.jsx)("span", {
            className: "MapVoteTitle",
            children: HO("mapPick:pickTitle")
          }), (0, rO.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, AO.d)(SO, "pointerup"),
            children: [(0, rO.jsx)(kO.b, {
              name: "arrow-left"
            }), HO("mapPick:back")]
          })]
        }), (0, rO.jsx)("div", {
          className: "MapAddPickerMaps",
          children: DO.map((OO => {
            const [DO, SO, HO] = OO;
            return (0, rO.jsx)(bO, {
              name: SO,
              src: `/textures/games/${MO}/${HO}`,
              onPick: () => {
                TO(OO)
              }
            }, DO)
          }))
        })]
      })
    }

    function bO(OO) {
      let {
        name: DO,
        src: MO,
        onPick: SO
      } = OO;
      const [HO, IO] = (0, TO.useState)(!1);
      return (0, rO.jsxs)(zO.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, AO.d)(SO, "pointerup"),
        children: [(0, rO.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !HO && (0, rO.jsx)("img", {
            alt: "",
            src: MO,
            onError: () => {
              IO(!0)
            }
          })
        }), (0, rO.jsx)("span", {
          className: "MapAddPickerMapName",
          children: DO
        })]
      })
    }

    function GO(OO) {
      var DO;
      let {
        addedBy: MO
      } = OO;
      const {
        t: TO
      } = (0, sO.E)(), SO = null === (DO = (0, UO.i)("players").byId[MO]) || void 0 === DO ? void 0 : DO.name, HO = SO ? TO("mapPick:addedBy", {
        player: (0, qO.h)(SO, lO.gameBridge.latest("hiddenPlayerNames"))
      }) : TO("mapPick:addedTag");
      return (0, rO.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, rO.jsx)(kO.b, {
          name: "plus"
        }), (0, rO.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: HO
        })]
      })
    }
    var nO = MO(66546);
    const OD = "mapVoteStrip",
      DD = 8;

    function MD() {
      const OO = (0, wO.o)();
      return 1 === OO.length && OO[0] === OD && ((0, wO.p)(OD), !0)
    }

    function TD(OO) {
      var DO, MO, SO, gO, EO;
      let {
        maps: wO,
        myVoteWeight: UO,
        votes: eO,
        imageDir: yO,
        mutationLabel: iO,
        className: YO,
        mapAdd: fO
      } = OO;
      const {
        t: NO
      } = (0, sO.E)(), lO = UO > 1, qO = (0, QO.f)(), hO = !lO && qO, [cO, tO] = (0, TO.useState)(null), oO = (0, pO.g)(RO.b, eO.getView()), {
        isTouchScreen: bO,
        loadingOverlayVisible: GO
      } = (0, ZO.n)(["isTouchScreen", "loadingOverlayVisible"]), DD = (0, KO.n)().length > 0, TD = (0, nO.f)(cO, bO), HD = function() {
        const OO = !1,
          [DO, MO] = (0, TO.useState)(!0 === BO);
        return (0, TO.useEffect)((() => {
          let OO = !0;
          return (0, dO.l)(jO.C, {
            maxAgeMs: JO
          }).catch((() => null)).then((DO => {
            BO = null !== DO && void 0 !== DO ? DO : BO, OO && MO(!0 === BO)
          })), () => {
            OO = !1
          }
        }), [OO]), DO
      }(), ID = FO(fO, eO, yO, HD), uD = mO(), kD = HD && null !== uD && (null !== ID.maps || ID.adding);
      ! function(OO) {
        const DO = (0, TO.useRef)(!1);
        (0, TO.useEffect)((() => {
          OO && !DO.current && (DO.current = !0, (0, WO.e)({
            id: "map_vote.add_map_shown"
          }))
        }), [OO])
      }(kD && !ID.adding && !oO.hidden && !GO && !DD);
      const aD = (0, XO.c)(),
        QD = !bO && !oO.hidden && !DD && !aD;
      (0, xO.e)(!0, QD, OD, !0);
      const LD = QD && !GO;
      (0, TO.useEffect)((() => {
        if (!LD) return;
        const OO = OO => {
          var DO;
          OO.isTrusted && "mouse" === OO.pointerType && OO.target === (null === (DO = (0, CO.fb)().gameRender()) || void 0 === DO ? void 0 : DO.canvas) && MD() && eO.setHidden(!0)
        };
        return window.addEventListener("pointerdown", OO, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", OO, {
            capture: !0
          })
        }
      }), [LD, eO]);
      const gD = hO && !GO;
      (0, TO.useEffect)((() => {
        gD && (0, LO.h)()
      }), [gD]);
      const zD = null !== (DO = null !== (MO = oO.pending) && void 0 !== MO ? MO : null === (SO = wO.find((OO => OO[6]))) || void 0 === SO ? void 0 : SO[0]) && void 0 !== DO ? DO : null,
        ED = null !== (gO = null === (EO = wO.find((OO => OO[0] === zD))) || void 0 === EO ? void 0 : EO[1]) && void 0 !== gO ? gO : null;
      return GO ? null : oO.hidden ? (0, rO.jsx)(uO.h, {
        children: (0, rO.jsxs)(zO.b, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, AO.d)((() => {
            eO.setHidden(!1)
          }), "pointerup"),
          children: [(0, rO.jsx)("span", {
            className: "MapVoteChipLabel",
            children: NO("clientGameLobby:mapVote")
          }), (0, rO.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== ED && void 0 !== ED ? ED : NO("clientGameLobby:notVoted")
          }), !bO && (0, rO.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [NO("clientGameLobby:voteInShop"), (0, rO.jsx)(PO.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, rO.jsx)(kO.b, {
            name: "angle-up"
          })]
        })
      }) : (0, rO.jsx)("div", {
        className: HO()("MapVoteOverlay", {
          Touch: bO
        }),
        style: null === TD ? void 0 : {
          top: TD.top,
          height: TD.bottom - TD.top
        },
        children: (0, rO.jsxs)(zO.b, {
          level: 3,
          surface: "hud",
          ref: tO,
          className: HO()("MapVoteStrip", YO, {
            Touch: bO
          }),
          children: [(0, rO.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, rO.jsx)("span", {
              className: "MapVoteTitle",
              children: NO("clientGameLobby:voteTitle")
            }), (0, rO.jsx)("span", {
              className: "MapVoteHint",
              children: NO("clientGameLobby:voteHint")
            }), hO && (0, rO.jsx)(aO.e, {
              title: NO("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, LO.e)("voteStrip")
              }
            }), kD && (0, rO.jsx)(vO, {
              adding: ID.adding,
              price: uD,
              onOpen: () => {
                ID.adding || ID.pressAdd()
              }
            }), (0, rO.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, AO.d)((() => {
                eO.setHidden(!0)
              }), "pointerup"),
              children: [NO("clientGameLobby:hide"), (0, rO.jsx)(kO.b, {
                name: "angle-down"
              })]
            })]
          }), lO && (0, rO.jsx)("div", {
            className: "MapVoteHyperLine",
            children: NO("hyperMapVote:yourVoteCounts")
          }), ID.pickerOpen && null !== ID.maps && (0, rO.jsx)(VO, {
            maps: ID.maps,
            imageDir: yO,
            onPick: ID.buy,
            onBack: ID.pressBack
          }), (0, rO.jsx)("div", {
            className: "MapVoteCards",
            hidden: ID.pickerOpen,
            style: {
              "--map-cards": wO.length
            },
            children: wO.map(((OO, DO) => (0, rO.jsx)(SD, {
              map: OO,
              chance: (0, IO.r)(wO, DO),
              mine: zD === OO[0],
              onVote: OO => {
                eO.vote(OO), MD()
              },
              showHeads: !bO,
              imageDir: yO,
              mutationLabel: iO(OO[3]),
              addShown: HD
            }, OO[0])))
          })]
        })
      })
    }

    function SD(OO) {
      let {
        map: DO,
        chance: MO,
        mine: SO,
        onVote: IO,
        showHeads: uO,
        imageDir: aO,
        mutationLabel: QO,
        addShown: LO
      } = OO;
      const {
        t: EO
      } = (0, sO.E)(), [PO, xO, XO, , pO, , , wO, CO, ZO] = DO, [KO, UO] = (0, TO.useState)(!1);
      return (0, rO.jsxs)(zO.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: HO()("MapVoteCard", {
          Mine: SO
        }),
        "aria-pressed": SO,
        ...(0, AO.d)((() => {
          SO || IO(PO)
        }), "pointerup"),
        children: [(0, rO.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== CO && (0, rO.jsx)(gO.e, {
            game: {
              schematicId: CO
            }
          }), null === CO && !KO && (0, rO.jsx)("img", {
            alt: "",
            src: `/textures/games/${aO}/${XO}`,
            onError: () => {
              UO(!0)
            }
          }), pO && (0, rO.jsx)("span", {
            className: "MapVoteCardNew",
            children: EO("clientGameLobby:new")
          }), ZO && LO && (0, rO.jsx)(GO, {
            addedBy: ZO
          }), null !== QO && (0, rO.jsx)("span", {
            className: "MapVoteCardMutation",
            children: QO
          }), !SO && (0, rO.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: EO("clientGameLobby:vote")
          }), SO && (0, rO.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, rO.jsx)(kO.b, {
              name: "check"
            })
          })]
        }), (0, rO.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, rO.jsx)("span", {
            className: "MapVoteCardName",
            children: xO
          }), (0, rO.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [wO.length, (0, rO.jsx)(kO.b, {
              name: "user"
            })]
          })]
        }), (0, rO.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, rO.jsx)("i", {
            style: {
              width: `${MO}%`
            }
          })
        }), (0, rO.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [uO && (0, rO.jsx)(HD, {
            voters: wO
          }), (0, rO.jsx)("span", {
            className: "MapVoteCardChance",
            children: EO("clientGameLobby:chance", {
              percent: MO
            })
          })]
        })]
      })
    }

    function HD(OO) {
      let {
        voters: DO
      } = OO;
      const MO = (0, UO.i)("players");
      return (0, rO.jsx)("span", {
        className: "MapVoteCardHeads",
        children: DO.slice(0, DD).map((OO => {
          var DO;
          const TO = null === (DO = MO.byId[OO]) || void 0 === DO ? void 0 : DO.cosmetics;
          return TO && (0, rO.jsx)(EO.e, {
            cosmetics: TO
          }, OO)
        }))
      })
    }
  },
  66500: (OO, DO, MO) => {
    MO.d(DO, {
      j: () => zO,
      e: () => PO,
      g: () => EO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1844),
      IO = MO(1564),
      uO = MO(1940),
      kO = MO(6974),
      aO = MO(7851),
      QO = MO(4260),
      LO = MO(66509),
      gO = MO(1386);

    function zO(OO) {
      let {
        titleId: DO,
        title: MO,
        meta: TO,
        leading: aO,
        className: LO,
        children: zO,
        footer: EO
      } = OO;
      return (0, gO.jsx)(kO.b, {
        close: QO.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, gO.jsxs)(IO.b, {
          as: "section",
          level: 3,
          surface: "page",
          className: SO()("MatchBoard", LO),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": DO,
          children: [(0, gO.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [aO, (0, gO.jsxs)("h2", {
              id: DO,
              className: "SmallTextBold",
              children: [(0, gO.jsx)(HO.b, {
                name: "list"
              }), MO]
            }), (0, gO.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: TO
            }), (0, gO.jsx)(uO.k, {
              className: "MatchBoardClose",
              onClick: QO.o
            })]
          }), (0, gO.jsx)("div", {
            className: "MatchBoardColumns",
            children: zO
          }), EO && (0, gO.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: EO
          })]
        })
      })
    }

    function EO(OO) {
      let {
        columns: DO,
        teamStyle: MO,
        rows: TO,
        getRowKey: HO,
        renderRow: uO,
        className: kO,
        card: QO = !1
      } = OO;
      const LO = (0, gO.jsx)(aO.b, {
        className: SO()("MatchBoardTable", {
          Team: void 0 !== MO
        }),
        columns: DO,
        rows: TO,
        getRowKey: HO,
        renderRow: uO
      });
      return QO ? (0, gO.jsx)(IO.b, {
        level: 2,
        surface: "content",
        className: SO()("MatchBoardColumn", kO),
        style: MO,
        children: LO
      }) : (0, gO.jsx)("div", {
        className: SO()("MatchBoardColumn", kO),
        style: MO,
        children: LO
      })
    }

    function PO(OO) {
      let {
        playerId: DO,
        name: MO,
        mine: TO,
        dead: HO,
        values: IO,
        lead: uO,
        note: kO,
        style: aO
      } = OO;
      return (0, gO.jsxs)("tr", {
        className: SO()({
          Mine: TO,
          Dead: HO
        }),
        style: aO,
        children: [(0, gO.jsx)("td", {
          children: (0, gO.jsxs)("span", {
            className: "MatchBoardName",
            children: [uO, (0, gO.jsx)(LO.e, {
              playerId: DO
            }), (0, gO.jsx)("span", {
              className: "MatchBoardNameText",
              children: MO
            }), kO && (0, gO.jsx)("small", {
              className: "MatchBoardNote",
              children: kO
            })]
          })
        }), IO.map(((OO, DO) => (0, gO.jsx)("td", {
          children: OO
        }, DO)))]
      })
    }
  },
  66583: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1844),
      IO = MO(1386);
    const uO = 19,
      kO = 2 * Math.PI * uO;

    function aO(OO) {
      let {
        secondsLeft: DO,
        totalSeconds: MO,
        done: TO,
        className: aO
      } = OO;
      const QO = MO > 0 ? Math.min(1, DO / MO) : 0;
      return (0, IO.jsxs)("div", {
        className: SO()("MatchCountdownRing", aO),
        children: [(0, IO.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, IO.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: uO
          }), (0, IO.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: uO,
            strokeDasharray: kO,
            strokeDashoffset: kO * (1 - (TO ? 0 : QO))
          })]
        }), (0, IO.jsxs)("b", {
          className: "FullyFancyText",
          children: [TO && (0, IO.jsx)(HO.b, {
            name: "check"
          }), !TO && DO]
        })]
      })
    }
  },
  66580: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO
    });
    var TO = MO(1844),
      SO = MO(1564),
      HO = MO(66583),
      IO = MO(66509),
      uO = MO(1386);

    function kO(OO) {
      let {
        killerId: DO,
        eyebrow: MO,
        title: kO,
        detail: aO,
        state: QO
      } = OO;
      return (0, uO.jsxs)(SO.b, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== DO && (0, uO.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, uO.jsx)(IO.e, {
            playerId: DO
          })
        }), null === DO && (0, uO.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, uO.jsx)(TO.b, {
            name: "skull"
          })
        }), (0, uO.jsxs)("div", {
          className: "MatchDeathWho",
          children: [MO && (0, uO.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: MO
          }), (0, uO.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: kO
          }), aO && (0, uO.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: aO
          })]
        }), (0, uO.jsx)(HO.b, {
          secondsLeft: QO.secondsLeft,
          totalSeconds: QO.totalSeconds,
          done: QO.alive || QO.secondsLeft <= 0
        })]
      })
    }
  },
  66572: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(63),
      SO = MO(4260);

    function HO(OO) {
      (0, TO.useEffect)((() => {
        if (!OO) return;
        const DO = (0, SO.G)(SO.D);
        return () => {
          DO(), (0, SO.l)()
        }
      }), [OO])
    }
  },
  66570: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      f: () => IO
    });
    var TO = MO(63);
    const SO = 3e3;

    function HO(OO, DO) {
      return OO >= DO - SO
    }

    function IO(OO, DO) {
      var MO;
      const SO = (0, TO.useRef)(performance.now()),
        IO = (0, TO.useRef)(DO);
      !DO && IO.current && (SO.current = performance.now()), IO.current = DO;
      const uO = (0, TO.useRef)(null);
      return OO && HO(OO.at, SO.current) && (uO.current = {
        diedAt: SO.current,
        wire: OO.wire
      }), (null === (MO = uO.current) || void 0 === MO ? void 0 : MO.diedAt) === SO.current ? uO.current.wire : null
    }
  },
  66558: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(66537);
    const SO = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function HO(OO, DO) {
      (0, TO.b)(null === DO ? null : OO, DO, SO)
    }
  },
  66568: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    var TO = MO(63);

    function SO(OO) {
      const [DO, MO] = (0, TO.useReducer)((OO => OO + 1), 0);
      (0, TO.useEffect)((() => {
        const DO = OO - performance.now();
        if (0 === OO || DO <= 0) return;
        const TO = window.setTimeout(MO, Math.ceil(DO));
        return () => {
          window.clearTimeout(TO)
        }
      }), [OO, DO])
    }
  },
  66493: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      f: () => HO,
      j: () => IO,
      n: () => TO,
      r: () => SO
    });
    const TO = "lobbyMapVote";

    function SO(OO, DO) {
      const MO = OO.reduce(((OO, DO) => OO + DO[5]), 0);
      return 0 === MO ? 0 === OO.length ? 0 : Math.round(100 / OO.length) : Math.round(OO[DO][5] / MO * 100)
    }
    const HO = "lobbyMapAdd",
      IO = "lobbyMapAddShown",
      uO = "addMapToVote"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);