export const id = 154;
export const ids = [154];
export const modules = {
  39400: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU
    });
    var nU = eU(1621),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(2004),
      KU = eU(1995),
      TU = eU(2869),
      wU = eU(2648),
      qU = eU(1435);

    function uU(UU) {
      return Array.isArray(UU) ? UU.map((UU => "object" === typeof UU && "style" in UU && UU.style ? {
        ...UU,
        style: {
          ...UU.style,
          colour: void 0,
          color: void 0
        }
      } : UU)) : UU
    }

    function AU(UU) {
      var jU, eU;
      let {
        title: FU,
        buttonText: AU,
        onClick: lU,
        analyticsClick: JU,
        touchPressOn: WU,
        compact: aU = !1
      } = UU;
      return (0, qU.jsxs)(nU.c, {
        level: 2,
        className: OU()("ShopHyperOffer", {
          Compact: aU
        }),
        "data-pad-focusable": !0,
        ...(0, pU.getAnalyticsClickAttributes)(JU),
        ...WU ? (0, KU.h)(lU, WU) : {
          onClick: lU
        },
        children: [(0, qU.jsx)(TU.d, {
          className: "ShopHyperOfferLogo"
        }), (0, qU.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, qU.jsx)(wU.c, {
            text: null !== (jU = uU(FU)) && void 0 !== jU ? jU : ""
          })
        }), !aU && void 0 !== AU && (0, qU.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, qU.jsx)(wU.c, {
            text: null !== (eU = uU(AU)) && void 0 !== eU ? eU : ""
          })
        })]
      })
    }
  },
  8114: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1435);

    function KU(UU) {
      let {
        columns: jU,
        rows: eU,
        getRowKey: FU,
        renderRow: KU,
        className: TU
      } = UU;
      return (0, pU.jsxs)("table", {
        className: OU()("Table", TU),
        children: [(0, pU.jsx)("thead", {
          children: (0, pU.jsx)("tr", {
            children: jU.map((UU => (0, pU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, pU.jsx)("tbody", {
          children: eU.map(((UU, jU) => (0, pU.jsx)(nU.Fragment, {
            children: KU(UU, jU)
          }, FU(UU))))
        })]
      })
    }
  },
  42257: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU,
      f: () => OU,
      i: () => AU,
      k: () => KU,
      l: () => TU,
      o: () => lU,
      q: () => wU
    });
    var nU = eU(22),
      FU = eU(1827);
    const OU = "clientGameKillfeedChanged";
    let pU = null;

    function KU() {
      return (0, FU.f)() ? null : pU
    }

    function TU() {
      nU.m.Au(OU)
    }

    function wU(UU) {
      return pU = UU, TU(), () => {
        pU === UU && (pU = null, TU())
      }
    }
    const qU = "clientGameHeldItemLabelChanged";
    let uU = null;

    function AU() {
      return (0, FU.f)() ? null : uU
    }

    function lU(UU) {
      return uU = UU, nU.m.Au(qU), () => {
        uU === UU && (uU = null, nU.m.Au(qU))
      }
    }
  },
  66457: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      h: () => pU
    });
    var nU = eU(22),
      FU = eU(1911);
    class OU {
      constructor(UU, jU) {
        this.sliceEvent = UU, this.slices = jU, this.seq = 0
      }
      get(UU) {
        return this.slices[UU]
      }
      set(UU, jU) {
        this.slices[UU] = jU, nU.m.Au(this.sliceEvent(UU), jU, !0)
      }
      entry(UU) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: UU
        }
      }
    }

    function pU(UU, jU) {
      return (0, FU.b)(UU.sliceEvent(jU), (() => UU.get(jU)))
    }
  },
  66514: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(42433),
      pU = eU(1435);

    function KU(UU) {
      let {
        place: jU,
        hidden: eU = !1,
        children: nU
      } = UU;
      return "OverHotbar" !== jU ? (0, pU.jsx)("div", {
        className: FU()("ClientGameCentreSlot", jU, {
          Hidden: eU
        }),
        children: nU
      }) : (0, pU.jsx)(OU.g, {
        children: (0, pU.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, pU.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: nU
          })
        })
      })
    }
  },
  66436: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => TU
    });
    var nU = eU(66441),
      FU = eU(46763),
      OU = eU(22);
    const pU = "clientGame:mapVote";
    class KU {
      constructor(UU, jU) {
        this.Au = UU, this.api = jU, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = UU => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: UU
          }), this.flush()
        }, this.addMap = (UU, jU) => {
          this.api.sendMessageToServer(nU.e, {
            lobbyMapKey: UU,
            shownPrice: jU
          })
        }, this.showAddMap = UU => {
          this.api.sendMessageToServer(nU.g, {
            shown: UU
          })
        }, this.setHidden = UU => {
          this.set({
            ...this.view,
            hidden: UU
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(UU) {
        const jU = UU.map((UU => UU[0])).join("\n");
        if (jU !== this.cardsKey) return this.cardsKey = jU, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const eU = this.view.pending;
        if (null === eU) return;
        const nU = UU.find((UU => UU[0] === eU));
        (!nU || nU[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const UU = this.view.pending;
        this.unsent && null !== UU && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(nU.h, {
          lobbyMapKey: UU
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== UU || this.set({
            ...this.view,
            pending: null
          })
        }), FU.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(UU) {
        this.view = UU, this.Au(UU)
      }
    }

    function TU(UU) {
      return new KU((UU => {
        OU.m.Au(pU, UU, !0)
      }), UU)
    }
  },
  66497: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nj
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(66441),
      KU = eU(42433),
      TU = eU(1899),
      wU = eU(39400),
      qU = eU(2767),
      uU = eU(2757),
      AU = eU(8109),
      lU = eU(1621),
      JU = eU(4290),
      WU = eU(2650),
      aU = eU(7132),
      zU = eU(5438),
      fU = eU(1970),
      tU = eU(1666),
      HU = eU(1679),
      DU = eU(15),
      RU = eU(1414),
      LU = eU(2742),
      SU = eU(1527),
      cU = eU(1995),
      NU = eU(66436),
      XU = eU(1010),
      oU = eU(144);
    const EU = {
      [pU.b]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: XU.y
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function BU(UU) {
      var jU;
      let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU;
      return null !== (jU = (0, oU.c)(eU, UU)) && void 0 !== jU ? jU : null
    }
    var ZU = eU(46763),
      rU = eU(2323),
      YU = eU(4772);
    var IU = eU(4297),
      GU = eU(2690),
      hU = eU(1780),
      VU = eU(1600),
      yU = eU(4702),
      iU = eU(1435);
    const gU = 1e4,
      QU = 6e4;
    let CU = null;

    function mU() {
      var UU, jU;
      return null !== (UU = null === (jU = BU(pU.b)) || void 0 === jU ? void 0 : jU.price) && void 0 !== UU ? UU : null
    }

    function kU(UU, jU, eU, FU) {
      const {
        t: OU
      } = (0, SU.P)(), [KU, TU] = (0, nU.useState)(!1), [wU, qU] = (0, nU.useState)(!1), uU = FU && "open" === (null === UU || void 0 === UU ? void 0 : UU[0]) ? UU[1] : null, AU = FU && "pending" === (null === UU || void 0 === UU ? void 0 : UU[0]);
      (0, nU.useEffect)((() => {
        if (!FU) return;
        jU.showAddMap(!0);
        const UU = setInterval((() => {
          jU.showAddMap(!0)
        }), gU);
        return () => {
          clearInterval(UU), jU.showAddMap(!1)
        }
      }), [FU, jU]), (0, nU.useEffect)((() => {
        if (!wU) return;
        const UU = setTimeout((() => {
          qU(!1)
        }), ZU.c);
        return () => {
          clearTimeout(UU)
        }
      }), [wU, UU]);
      const lU = AU || void 0 !== UU && null !== UU && "open" !== UU[0];
      (0, nU.useEffect)((() => {
        lU && wU && qU(!1)
      }), [lU, wU]), (0, nU.useEffect)((() => {
        null === uU && TU(!1)
      }), [uU]);
      return {
        maps: uU,
        adding: AU || wU,
        pickerOpen: KU && null !== uU,
        pressAdd: () => {
          (0, rU.e)({
            id: "map_vote.add_map"
          }), TU(!0)
        },
        pressBack: () => {
          (0, rU.e)({
            id: "map_vote.add_map_back"
          }), TU(!1)
        },
        buy: UU => {
          const [nU, FU, KU] = UU;
          (0, rU.e)({
            id: "map_vote.add_map_pick",
            value: nU
          });
          const wU = function() {
            var UU, jU;
            const eU = null !== (UU = null === (jU = yU.premiumCurrencyWalletStore.getState().data) || void 0 === jU ? void 0 : jU.balance) && void 0 !== UU ? UU : null,
              nU = mU();
            if (null === eU || null === nU) return null;
            return eU < nU ? "short" : "decline"
          }();
          (async function(UU, jU, eU) {
            const nU = BU(UU);
            return null === nU ? null : await (0, YU.n)(jU, eU, nU.price, `inGameItem:${UU}`) ? nU.price : null
          })(pU.b, OU("mapPick:confirmTitle", {
            map: FU
          }), (0, iU.jsx)(sU, {
            name: FU,
            src: `/textures/games/${eU}/${KU}`
          })).then((UU => {
            (0, rU.e)({
              id: "map_vote.add_map_confirm",
              value: null !== UU ? "buy" : null !== wU && void 0 !== wU ? wU : "unknown"
            }), null !== UU && (TU(!1), qU(!0), jU.addMap(nU, UU))
          }))
        }
      }
    }

    function sU(UU) {
      let {
        name: jU,
        src: eU
      } = UU;
      const {
        t: nU
      } = (0, SU.P)();
      return (0, iU.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, iU.jsx)("img", {
          alt: "",
          src: eU
        }), (0, iU.jsx)("div", {
          className: "MapAddConfirmName",
          children: jU
        }), (0, iU.jsx)("div", {
          className: "MapAddConfirmText",
          children: nU("mapPick:confirmText")
        })]
      })
    }

    function bU(UU) {
      let {
        price: jU
      } = UU;
      return (0, iU.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, iU.jsx)(IU.h, {}), jU]
      })
    }

    function MU(UU) {
      let {
        adding: jU,
        price: eU,
        onOpen: nU
      } = UU;
      const {
        t: FU
      } = (0, SU.P)();
      return (0, iU.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: jU,
        ...(0, cU.h)(nU, "pointerup"),
        children: [(0, iU.jsx)(TU.c, {
          name: "plus"
        }), FU(jU ? "mapPick:adding" : "mapPick:addMapShort"), !jU && (0, iU.jsx)(bU, {
          price: eU
        })]
      })
    }

    function xU(UU) {
      let {
        maps: jU,
        imageDir: eU,
        onPick: nU,
        onBack: FU
      } = UU;
      const {
        t: OU
      } = (0, SU.P)();
      return (0, iU.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, iU.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, iU.jsx)("span", {
            className: "MapVoteTitle",
            children: OU("mapPick:pickTitle")
          }), (0, iU.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, cU.h)(FU, "pointerup"),
            children: [(0, iU.jsx)(TU.c, {
              name: "arrow-left"
            }), OU("mapPick:back")]
          })]
        }), (0, iU.jsx)("div", {
          className: "MapAddPickerMaps",
          children: jU.map((UU => {
            const [jU, FU, OU] = UU;
            return (0, iU.jsx)(vU, {
              name: FU,
              src: `/textures/games/${eU}/${OU}`,
              onPick: () => {
                nU(UU)
              }
            }, jU)
          }))
        })]
      })
    }

    function vU(UU) {
      let {
        name: jU,
        src: eU,
        onPick: FU
      } = UU;
      const [OU, pU] = (0, nU.useState)(!1);
      return (0, iU.jsxs)(lU.c, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, cU.h)(FU, "pointerup"),
        children: [(0, iU.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !OU && (0, iU.jsx)("img", {
            alt: "",
            src: eU,
            onError: () => {
              pU(!0)
            }
          })
        }), (0, iU.jsx)("span", {
          className: "MapAddPickerMapName",
          children: jU
        })]
      })
    }

    function PU(UU) {
      var jU;
      let {
        addedBy: eU
      } = UU;
      const {
        t: nU
      } = (0, SU.P)(), FU = null === (jU = (0, LU.j)("players").byId[eU]) || void 0 === jU ? void 0 : jU.name, OU = FU ? nU("mapPick:addedBy", {
        player: (0, VU.d)(FU, GU.gameBridge.latest("hiddenPlayerNames"))
      }) : nU("mapPick:addedTag");
      return (0, iU.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, iU.jsx)(TU.c, {
          name: "plus"
        }), (0, iU.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: OU
        })]
      })
    }
    var dU = eU(66495);
    const Uj = "mapVoteStrip",
      jj = 8;

    function ej() {
      const UU = (0, tU.w)();
      return 1 === UU.length && UU[0] === Uj && ((0, tU.z)(Uj), !0)
    }

    function nj(UU) {
      var jU, eU, FU, AU, JU;
      let {
        maps: tU,
        myVoteWeight: LU,
        votes: oU,
        imageDir: EU,
        mutationLabel: BU,
        className: ZU,
        mapAdd: YU
      } = UU;
      const {
        t: IU
      } = (0, SU.P)(), GU = LU > 1, VU = (0, qU.c)(), yU = !GU && VU, [gU, sU] = (0, nU.useState)(null), bU = (0, fU.i)(NU.e, oU.getView()), {
        isTouchScreen: vU,
        loadingOverlayVisible: PU
      } = (0, DU.p)(["isTouchScreen", "loadingOverlayVisible"]), jj = (0, RU.i)().length > 0, nj = (0, dU.f)(gU, vU), Oj = function() {
        const UU = !1,
          [jU, eU] = (0, nU.useState)(!0 === CU);
        return (0, nU.useEffect)((() => {
          let UU = !0;
          return (0, hU.l)(XU.y, {
            maxAgeMs: QU
          }).catch((() => null)).then((jU => {
            CU = null !== jU && void 0 !== jU ? jU : CU, UU && eU(!0 === CU)
          })), () => {
            UU = !1
          }
        }), [UU]), jU
      }(), pj = kU(YU, oU, EU, Oj), Kj = mU(), Tj = Oj && null !== Kj && (null !== pj.maps || pj.adding);
      ! function(UU) {
        const jU = (0, nU.useRef)(!1);
        (0, nU.useEffect)((() => {
          UU && !jU.current && (jU.current = !0, (0, rU.e)({
            id: "map_vote.add_map_shown"
          }))
        }), [UU])
      }(Tj && !pj.adding && !bU.hidden && !PU && !jj);
      const wj = (0, zU.e)(),
        qj = !vU && !bU.hidden && !jj && !wj;
      (0, aU.c)(!0, qj, Uj, !0);
      const uj = qj && !PU;
      (0, nU.useEffect)((() => {
        if (!uj) return;
        const UU = UU => {
          var jU;
          UU.isTrusted && "mouse" === UU.pointerType && UU.target === (null === (jU = (0, HU._)().gameRender()) || void 0 === jU ? void 0 : jU.canvas) && ej() && oU.setHidden(!0)
        };
        return window.addEventListener("pointerdown", UU, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", UU, {
            capture: !0
          })
        }
      }), [uj, oU]);
      const Aj = yU && !PU;
      (0, nU.useEffect)((() => {
        Aj && (0, uU.c)()
      }), [Aj]);
      const lj = null !== (jU = null !== (eU = bU.pending) && void 0 !== eU ? eU : null === (FU = tU.find((UU => UU[6]))) || void 0 === FU ? void 0 : FU[0]) && void 0 !== jU ? jU : null,
        Jj = null !== (AU = null === (JU = tU.find((UU => UU[0] === lj))) || void 0 === JU ? void 0 : JU[1]) && void 0 !== AU ? AU : null;
      return PU ? null : bU.hidden ? (0, iU.jsx)(KU.g, {
        children: (0, iU.jsxs)(lU.c, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, cU.h)((() => {
            oU.setHidden(!1)
          }), "pointerup"),
          children: [(0, iU.jsx)("span", {
            className: "MapVoteChipLabel",
            children: IU("clientGameLobby:mapVote")
          }), (0, iU.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Jj && void 0 !== Jj ? Jj : IU("clientGameLobby:notVoted")
          }), !vU && (0, iU.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [IU("clientGameLobby:voteInShop"), (0, iU.jsx)(WU.d, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, iU.jsx)(TU.c, {
            name: "angle-up"
          })]
        })
      }) : (0, iU.jsx)("div", {
        className: OU()("MapVoteOverlay", {
          Touch: vU
        }),
        style: null === nj ? void 0 : {
          top: nj.top,
          height: nj.bottom - nj.top
        },
        children: (0, iU.jsxs)(lU.c, {
          level: 3,
          surface: "hud",
          ref: sU,
          className: OU()("MapVoteStrip", ZU, {
            Touch: vU
          }),
          children: [(0, iU.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, iU.jsx)("span", {
              className: "MapVoteTitle",
              children: IU("clientGameLobby:voteTitle")
            }), (0, iU.jsx)("span", {
              className: "MapVoteHint",
              children: IU("clientGameLobby:voteHint")
            }), yU && (0, iU.jsx)(wU.c, {
              title: IU("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, uU.b)("voteStrip")
              }
            }), Tj && (0, iU.jsx)(MU, {
              adding: pj.adding,
              price: Kj,
              onOpen: () => {
                pj.adding || pj.pressAdd()
              }
            }), (0, iU.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, cU.h)((() => {
                oU.setHidden(!0)
              }), "pointerup"),
              children: [IU("clientGameLobby:hide"), (0, iU.jsx)(TU.c, {
                name: "angle-down"
              })]
            })]
          }), GU && (0, iU.jsx)("div", {
            className: "MapVoteHyperLine",
            children: IU("hyperMapVote:yourVoteCounts")
          }), pj.pickerOpen && null !== pj.maps && (0, iU.jsx)(xU, {
            maps: pj.maps,
            imageDir: EU,
            onPick: pj.buy,
            onBack: pj.pressBack
          }), (0, iU.jsx)("div", {
            className: "MapVoteCards",
            hidden: pj.pickerOpen,
            style: {
              "--map-cards": tU.length
            },
            children: tU.map(((UU, jU) => (0, iU.jsx)(Fj, {
              map: UU,
              chance: (0, pU.k)(tU, jU),
              mine: lj === UU[0],
              onVote: UU => {
                oU.vote(UU), ej()
              },
              showHeads: !vU,
              imageDir: EU,
              mutationLabel: BU(UU[3]),
              addShown: Oj
            }, UU[0])))
          })]
        })
      })
    }

    function Fj(UU) {
      let {
        map: jU,
        chance: eU,
        mine: FU,
        onVote: pU,
        showHeads: KU,
        imageDir: wU,
        mutationLabel: qU,
        addShown: uU
      } = UU;
      const {
        t: JU
      } = (0, SU.P)(), [WU, aU, zU, , fU, , , tU, HU, DU] = jU, [RU, LU] = (0, nU.useState)(!1);
      return (0, iU.jsxs)(lU.c, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: OU()("MapVoteCard", {
          Mine: FU
        }),
        "aria-pressed": FU,
        ...(0, cU.h)((() => {
          FU || pU(WU)
        }), "pointerup"),
        children: [(0, iU.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== HU && (0, iU.jsx)(AU.d, {
            game: {
              schematicId: HU
            }
          }), null === HU && !RU && (0, iU.jsx)("img", {
            alt: "",
            src: `/textures/games/${wU}/${zU}`,
            onError: () => {
              LU(!0)
            }
          }), fU && (0, iU.jsx)("span", {
            className: "MapVoteCardNew",
            children: JU("clientGameLobby:new")
          }), DU && uU && (0, iU.jsx)(PU, {
            addedBy: DU
          }), null !== qU && (0, iU.jsx)("span", {
            className: "MapVoteCardMutation",
            children: qU
          }), !FU && (0, iU.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: JU("clientGameLobby:vote")
          }), FU && (0, iU.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, iU.jsx)(TU.c, {
              name: "check"
            })
          })]
        }), (0, iU.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, iU.jsx)("span", {
            className: "MapVoteCardName",
            children: aU
          }), (0, iU.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [tU.length, (0, iU.jsx)(TU.c, {
              name: "user"
            })]
          })]
        }), (0, iU.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, iU.jsx)("i", {
            style: {
              width: `${eU}%`
            }
          })
        }), (0, iU.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [KU && (0, iU.jsx)(Oj, {
            voters: tU
          }), (0, iU.jsx)("span", {
            className: "MapVoteCardChance",
            children: JU("clientGameLobby:chance", {
              percent: eU
            })
          })]
        })]
      })
    }

    function Oj(UU) {
      let {
        voters: jU
      } = UU;
      const eU = (0, LU.j)("players");
      return (0, iU.jsx)("span", {
        className: "MapVoteCardHeads",
        children: jU.slice(0, jj).map((UU => {
          var jU;
          const nU = null === (jU = eU.byId[UU]) || void 0 === jU ? void 0 : jU.cosmetics;
          return nU && (0, iU.jsx)(JU.b, {
            cosmetics: nU
          }, UU)
        }))
      })
    }
  },
  66445: (UU, jU, eU) => {
    eU.d(jU, {
      g: () => lU,
      e: () => WU,
      f: () => JU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1899),
      pU = eU(1621),
      KU = eU(1979),
      TU = eU(7146),
      wU = eU(8114),
      qU = eU(4375),
      uU = eU(66451),
      AU = eU(1435);

    function lU(UU) {
      let {
        titleId: jU,
        title: eU,
        meta: nU,
        leading: wU,
        className: uU,
        children: lU,
        footer: JU
      } = UU;
      return (0, AU.jsx)(TU.d, {
        close: qU.n,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, AU.jsxs)(pU.c, {
          as: "section",
          level: 3,
          surface: "page",
          className: FU()("MatchBoard", uU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": jU,
          children: [(0, AU.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [wU, (0, AU.jsxs)("h2", {
              id: jU,
              className: "SmallTextBold",
              children: [(0, AU.jsx)(OU.c, {
                name: "list"
              }), eU]
            }), (0, AU.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: nU
            }), (0, AU.jsx)(KU.l, {
              className: "MatchBoardClose",
              onClick: qU.n
            })]
          }), (0, AU.jsx)("div", {
            className: "MatchBoardColumns",
            children: lU
          }), JU && (0, AU.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: JU
          })]
        })
      })
    }

    function JU(UU) {
      let {
        columns: jU,
        teamStyle: eU,
        rows: nU,
        getRowKey: OU,
        renderRow: KU,
        className: TU,
        card: qU = !1
      } = UU;
      const uU = (0, AU.jsx)(wU.b, {
        className: FU()("MatchBoardTable", {
          Team: void 0 !== eU
        }),
        columns: jU,
        rows: nU,
        getRowKey: OU,
        renderRow: KU
      });
      return qU ? (0, AU.jsx)(pU.c, {
        level: 2,
        surface: "content",
        className: FU()("MatchBoardColumn", TU),
        style: eU,
        children: uU
      }) : (0, AU.jsx)("div", {
        className: FU()("MatchBoardColumn", TU),
        style: eU,
        children: uU
      })
    }

    function WU(UU) {
      let {
        playerId: jU,
        name: eU,
        mine: nU,
        dead: OU,
        values: pU,
        lead: KU,
        note: TU,
        style: wU
      } = UU;
      return (0, AU.jsxs)("tr", {
        className: FU()({
          Mine: nU,
          Dead: OU
        }),
        style: wU,
        children: [(0, AU.jsx)("td", {
          children: (0, AU.jsxs)("span", {
            className: "MatchBoardName",
            children: [KU, (0, AU.jsx)(uU.e, {
              playerId: jU
            }), (0, AU.jsx)("span", {
              className: "MatchBoardNameText",
              children: eU
            }), TU && (0, AU.jsx)("small", {
              className: "MatchBoardNote",
              children: TU
            })]
          })
        }), pU.map(((UU, jU) => (0, AU.jsx)("td", {
          children: UU
        }, jU)))]
      })
    }
  },
  66542: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1899),
      pU = eU(1435);
    const KU = 19,
      TU = 2 * Math.PI * KU;

    function wU(UU) {
      let {
        secondsLeft: jU,
        totalSeconds: eU,
        done: nU,
        className: wU
      } = UU;
      const qU = eU > 0 ? Math.min(1, jU / eU) : 0;
      return (0, pU.jsxs)("div", {
        className: FU()("MatchCountdownRing", wU),
        children: [(0, pU.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, pU.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: KU
          }), (0, pU.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: KU,
            strokeDasharray: TU,
            strokeDashoffset: TU * (1 - (nU ? 0 : qU))
          })]
        }), (0, pU.jsxs)("b", {
          className: "FullyFancyText",
          children: [nU && (0, pU.jsx)(OU.c, {
            name: "check"
          }), !nU && jU]
        })]
      })
    }
  },
  66538: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU
    });
    var nU = eU(1899),
      FU = eU(1621),
      OU = eU(66542),
      pU = eU(66451),
      KU = eU(1435);

    function TU(UU) {
      let {
        killerId: jU,
        eyebrow: eU,
        title: TU,
        detail: wU,
        state: qU
      } = UU;
      return (0, KU.jsxs)(FU.c, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== jU && (0, KU.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, KU.jsx)(pU.e, {
            playerId: jU
          })
        }), null === jU && (0, KU.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, KU.jsx)(nU.c, {
            name: "skull"
          })
        }), (0, KU.jsxs)("div", {
          className: "MatchDeathWho",
          children: [eU && (0, KU.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: eU
          }), (0, KU.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: TU
          }), wU && (0, KU.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: wU
          })]
        }), (0, KU.jsx)(OU.d, {
          secondsLeft: qU.secondsLeft,
          totalSeconds: qU.totalSeconds,
          done: qU.alive || qU.secondsLeft <= 0
        })]
      })
    }
  },
  66532: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU
    });
    var nU = eU(70),
      FU = eU(4375);

    function OU(UU) {
      (0, nU.useEffect)((() => {
        if (!UU) return;
        const jU = (0, FU.E)(FU.A);
        return () => {
          jU(), (0, FU.m)()
        }
      }), [UU])
    }
  },
  66528: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      h: () => pU
    });
    var nU = eU(70);
    const FU = 3e3;

    function OU(UU, jU) {
      return UU >= jU - FU
    }

    function pU(UU, jU) {
      var eU;
      const FU = (0, nU.useRef)(performance.now()),
        pU = (0, nU.useRef)(jU);
      !jU && pU.current && (FU.current = performance.now()), pU.current = jU;
      const KU = (0, nU.useRef)(null);
      return UU && OU(UU.at, FU.current) && (KU.current = {
        diedAt: FU.current,
        wire: UU.wire
      }), (null === (eU = KU.current) || void 0 === eU ? void 0 : eU.diedAt) === FU.current ? KU.current.wire : null
    }
  },
  66505: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU
    });
    var nU = eU(66486);
    const FU = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function OU(UU, jU) {
      (0, nU.c)(null === jU ? null : UU, jU, FU)
    }
  },
  66520: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU
    });
    var nU = eU(70);

    function FU(UU) {
      const [jU, eU] = (0, nU.useReducer)((UU => UU + 1), 0);
      (0, nU.useEffect)((() => {
        const jU = UU - performance.now();
        if (0 === UU || jU <= 0) return;
        const nU = window.setTimeout(eU, Math.ceil(jU));
        return () => {
          window.clearTimeout(nU)
        }
      }), [UU, jU])
    }
  },
  66441: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      e: () => OU,
      g: () => pU,
      h: () => nU,
      k: () => FU
    });
    const nU = "lobbyMapVote";

    function FU(UU, jU) {
      const eU = UU.reduce(((UU, jU) => UU + jU[5]), 0);
      return 0 === eU ? 0 === UU.length ? 0 : Math.round(100 / UU.length) : Math.round(UU[jU][5] / eU * 100)
    }
    const OU = "lobbyMapAdd",
      pU = "lobbyMapAddShown",
      KU = "addMapToVote"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);