export const id = 150;
export const ids = [150];
export const modules = {
  39070: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI
    });
    var pI = iI(1639),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(2048),
      gI = iI(2046),
      wI = iI(2845),
      MI = iI(2640),
      uI = iI(1453);

    function xI(II) {
      return Array.isArray(II) ? II.map((II => "object" === typeof II && "style" in II && II.style ? {
        ...II,
        style: {
          ...II.style,
          colour: void 0,
          color: void 0
        }
      } : II)) : II
    }

    function kI(II) {
      var JI, iI;
      let {
        title: rI,
        buttonText: kI,
        onClick: eI,
        analyticsClick: PI,
        touchPressOn: DI,
        compact: LI = !1
      } = II;
      return (0, uI.jsxs)(pI.d, {
        level: 2,
        className: mI()("ShopHyperOffer", {
          Compact: LI
        }),
        "data-pad-focusable": !0,
        ...(0, EI.getAnalyticsClickAttributes)(PI),
        ...DI ? (0, gI.h)(eI, DI) : {
          onClick: eI
        },
        children: [(0, uI.jsx)(wI.c, {
          className: "ShopHyperOfferLogo"
        }), (0, uI.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, uI.jsx)(MI.c, {
            text: null !== (JI = xI(rI)) && void 0 !== JI ? JI : ""
          })
        }), !LI && void 0 !== kI && (0, uI.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, uI.jsx)(MI.c, {
            text: null !== (iI = xI(kI)) && void 0 !== iI ? iI : ""
          })
        })]
      })
    }
  },
  7976: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1453);

    function gI(II) {
      let {
        columns: JI,
        rows: iI,
        getRowKey: rI,
        renderRow: gI,
        className: wI
      } = II;
      return (0, EI.jsxs)("table", {
        className: mI()("Table", wI),
        children: [(0, EI.jsx)("thead", {
          children: (0, EI.jsx)("tr", {
            children: JI.map((II => (0, EI.jsx)("th", {
              children: II.header
            }, II.key)))
          })
        }), (0, EI.jsx)("tbody", {
          children: iI.map(((II, JI) => (0, EI.jsx)(pI.Fragment, {
            children: gI(II, JI)
          }, rI(II))))
        })]
      })
    }
  },
  42262: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      e: () => mI,
      h: () => kI,
      j: () => gI,
      l: () => wI,
      p: () => eI,
      s: () => MI
    });
    var pI = iI(19),
      rI = iI(1829);
    const mI = "clientGameKillfeedChanged";
    let EI = null;

    function gI() {
      return (0, rI.f)() ? null : EI
    }

    function wI() {
      pI.p.Mx(mI)
    }

    function MI(II) {
      return EI = II, wI(), () => {
        EI === II && (EI = null, wI())
      }
    }
    const uI = "clientGameHeldItemLabelChanged";
    let xI = null;

    function kI() {
      return (0, rI.f)() ? null : xI
    }

    function eI(II) {
      return xI = II, pI.p.Mx(uI), () => {
        xI === II && (xI = null, pI.p.Mx(uI))
      }
    }
  },
  66823: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => EI
    });
    var pI = iI(19),
      rI = iI(1937);
    class mI {
      constructor(II, JI) {
        this.sliceEvent = II, this.slices = JI, this.seq = 0
      }
      get(II) {
        return this.slices[II]
      }
      set(II, JI) {
        this.slices[II] = JI, pI.p.Mx(this.sliceEvent(II), JI, !0)
      }
      entry(II) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: II
        }
      }
    }

    function EI(II, JI) {
      return (0, rI.e)(II.sliceEvent(JI), (() => II.get(JI)))
    }
  },
  66856: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(42458),
      EI = iI(1453);

    function gI(II) {
      let {
        place: JI,
        hidden: iI = !1,
        children: pI
      } = II;
      return "OverHotbar" !== JI ? (0, EI.jsx)("div", {
        className: rI()("ClientGameCentreSlot", JI, {
          Hidden: iI
        }),
        children: pI
      }) : (0, EI.jsx)(mI.f, {
        children: (0, EI.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, EI.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: pI
          })
        })
      })
    }
  },
  66808: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => wI
    });
    var pI = iI(66811),
      rI = iI(47009),
      mI = iI(19);
    const EI = "clientGame:mapVote";
    class gI {
      constructor(II, JI) {
        this.Mx = II, this.api = JI, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = II => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: II
          }), this.flush()
        }, this.addMap = (II, JI) => {
          this.api.sendMessageToServer(pI.g, {
            lobbyMapKey: II,
            shownPrice: JI
          })
        }, this.showAddMap = II => {
          this.api.sendMessageToServer(pI.j, {
            shown: II
          })
        }, this.setHidden = II => {
          this.set({
            ...this.view,
            hidden: II
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(II) {
        const JI = II.map((II => II[0])).join("\n");
        if (JI !== this.cardsKey) return this.cardsKey = JI, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const iI = this.view.pending;
        if (null === iI) return;
        const pI = II.find((II => II[0] === iI));
        (!pI || pI[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const II = this.view.pending;
        this.unsent && null !== II && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(pI.l, {
          lobbyMapKey: II
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== II || this.set({
            ...this.view,
            pending: null
          })
        }), rI.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(II) {
        this.view = II, this.Mx(II)
      }
    }

    function wI(II) {
      return new gI((II => {
        mI.p.Mx(EI, II, !0)
      }), II)
    }
  },
  66852: (II, JI, iI) => {
    iI.d(JI, {
      b: () => PJ
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(66811),
      gI = iI(42458),
      wI = iI(1908),
      MI = iI(39070),
      uI = iI(2764),
      xI = iI(2753),
      kI = iI(7969),
      eI = iI(1639),
      PI = iI(4325),
      DI = iI(2648),
      LI = iI(7064),
      XI = iI(5438),
      HI = iI(2002),
      qI = iI(1680),
      hI = iI(1689),
      ZI = iI(12),
      KI = iI(1429),
      yI = iI(2734),
      cI = iI(1566),
      nI = iI(2046),
      CI = iI(66808),
      FI = iI(1015),
      NI = iI(139);
    const AI = {
      [EI.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: FI.z
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function VI(II) {
      var JI;
      let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AI;
      return null !== (JI = (0, NI.b)(iI, II)) && void 0 !== JI ? JI : null
    }
    var bI = iI(47009),
      WI = iI(2322),
      GI = iI(4832);
    var jI = iI(4334),
      oI = iI(2679),
      fI = iI(1795),
      sI = iI(1622),
      tI = iI(4752),
      SI = iI(1453);
    const TI = 1e4,
      dI = 6e4;
    let aI = null;

    function OI() {
      var II, JI;
      return null !== (II = null === (JI = VI(EI.c)) || void 0 === JI ? void 0 : JI.price) && void 0 !== II ? II : null
    }

    function YI(II, JI, iI, rI) {
      const {
        t: mI
      } = (0, cI.D)(), [gI, wI] = (0, pI.useState)(!1), [MI, uI] = (0, pI.useState)(!1), xI = rI && "open" === (null === II || void 0 === II ? void 0 : II[0]) ? II[1] : null, kI = rI && "pending" === (null === II || void 0 === II ? void 0 : II[0]);
      (0, pI.useEffect)((() => {
        if (!rI) return;
        JI.showAddMap(!0);
        const II = setInterval((() => {
          JI.showAddMap(!0)
        }), TI);
        return () => {
          clearInterval(II), JI.showAddMap(!1)
        }
      }), [rI, JI]), (0, pI.useEffect)((() => {
        if (!MI) return;
        const II = setTimeout((() => {
          uI(!1)
        }), bI.b);
        return () => {
          clearTimeout(II)
        }
      }), [MI, II]);
      const eI = kI || void 0 !== II && null !== II && "open" !== II[0];
      (0, pI.useEffect)((() => {
        eI && MI && uI(!1)
      }), [eI, MI]), (0, pI.useEffect)((() => {
        null === xI && wI(!1)
      }), [xI]);
      return {
        maps: xI,
        adding: kI || MI,
        pickerOpen: gI && null !== xI,
        pressAdd: () => {
          (0, WI.c)({
            id: "map_vote.add_map"
          }), wI(!0)
        },
        pressBack: () => {
          (0, WI.c)({
            id: "map_vote.add_map_back"
          }), wI(!1)
        },
        buy: II => {
          const [pI, rI, gI] = II;
          (0, WI.c)({
            id: "map_vote.add_map_pick",
            value: pI
          });
          const MI = function() {
            var II, JI;
            const iI = null !== (II = null === (JI = tI.premiumCurrencyWalletStore.getState().data) || void 0 === JI ? void 0 : JI.balance) && void 0 !== II ? II : null,
              pI = OI();
            if (null === iI || null === pI) return null;
            return iI < pI ? "short" : "decline"
          }();
          (async function(II, JI, iI) {
            const pI = VI(II);
            return null === pI ? null : await (0, GI.i)(JI, iI, pI.price, `inGameItem:${II}`) ? pI.price : null
          })(EI.c, mI("mapPick:confirmTitle", {
            map: rI
          }), (0, SI.jsx)(RI, {
            name: rI,
            src: `/textures/games/${iI}/${gI}`
          })).then((II => {
            (0, WI.c)({
              id: "map_vote.add_map_confirm",
              value: null !== II ? "buy" : null !== MI && void 0 !== MI ? MI : "unknown"
            }), null !== II && (wI(!1), uI(!0), JI.addMap(pI, II))
          }))
        }
      }
    }

    function RI(II) {
      let {
        name: JI,
        src: iI
      } = II;
      const {
        t: pI
      } = (0, cI.D)();
      return (0, SI.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, SI.jsx)("img", {
          alt: "",
          src: iI
        }), (0, SI.jsx)("div", {
          className: "MapAddConfirmName",
          children: JI
        }), (0, SI.jsx)("div", {
          className: "MapAddConfirmText",
          children: pI("mapPick:confirmText")
        })]
      })
    }

    function QI(II) {
      let {
        price: JI
      } = II;
      return (0, SI.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, SI.jsx)(jI.f, {}), JI]
      })
    }

    function UI(II) {
      let {
        adding: JI,
        price: iI,
        onOpen: pI
      } = II;
      const {
        t: rI
      } = (0, cI.D)();
      return (0, SI.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: JI,
        ...(0, nI.h)(pI, "pointerup"),
        children: [(0, SI.jsx)(wI.d, {
          name: "plus"
        }), rI(JI ? "mapPick:adding" : "mapPick:addMapShort"), !JI && (0, SI.jsx)(QI, {
          price: iI
        })]
      })
    }

    function lI(II) {
      let {
        maps: JI,
        imageDir: iI,
        onPick: pI,
        onBack: rI
      } = II;
      const {
        t: mI
      } = (0, cI.D)();
      return (0, SI.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, SI.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, SI.jsx)("span", {
            className: "MapVoteTitle",
            children: mI("mapPick:pickTitle")
          }), (0, SI.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, nI.h)(rI, "pointerup"),
            children: [(0, SI.jsx)(wI.d, {
              name: "arrow-left"
            }), mI("mapPick:back")]
          })]
        }), (0, SI.jsx)("div", {
          className: "MapAddPickerMaps",
          children: JI.map((II => {
            const [JI, rI, mI] = II;
            return (0, SI.jsx)(vI, {
              name: rI,
              src: `/textures/games/${iI}/${mI}`,
              onPick: () => {
                pI(II)
              }
            }, JI)
          }))
        })]
      })
    }

    function vI(II) {
      let {
        name: JI,
        src: iI,
        onPick: rI
      } = II;
      const [mI, EI] = (0, pI.useState)(!1);
      return (0, SI.jsxs)(eI.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, nI.h)(rI, "pointerup"),
        children: [(0, SI.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !mI && (0, SI.jsx)("img", {
            alt: "",
            src: iI,
            onError: () => {
              EI(!0)
            }
          })
        }), (0, SI.jsx)("span", {
          className: "MapAddPickerMapName",
          children: JI
        })]
      })
    }

    function zI(II) {
      var JI;
      let {
        addedBy: iI
      } = II;
      const {
        t: pI
      } = (0, cI.D)(), rI = null === (JI = (0, yI.n)("players").byId[iI]) || void 0 === JI ? void 0 : JI.name, mI = rI ? pI("mapPick:addedBy", {
        player: (0, sI.d)(rI, oI.gameBridge.latest("hiddenPlayerNames"))
      }) : pI("mapPick:addedTag");
      return (0, SI.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, SI.jsx)(wI.d, {
          name: "plus"
        }), (0, SI.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: mI
        })]
      })
    }
    var BI = iI(4523),
      IJ = iI(2836),
      JJ = iI(6446),
      iJ = iI(1477),
      pJ = iI(19);
    const rJ = 4,
      mJ = 1e3,
      EJ = [".LobbyStatus"],
      gJ = [...EJ, ".ChatIconWrapper", ".ChatInputWrapper"],
      wJ = [...gJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      MJ = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      uJ = [...MJ, ".HotBarContainer.Touch .TouchInventoryKey"];
    const xJ = "mapVoteStrip",
      kJ = 8;

    function eJ() {
      const II = (0, qI.p)();
      return 1 === II.length && II[0] === xJ && ((0, qI.r)(xJ), !0)
    }

    function PJ(II) {
      var JI, iI, rI, kI, PI;
      let {
        maps: qI,
        myVoteWeight: yI,
        votes: NI,
        imageDir: AI,
        mutationLabel: VI,
        className: bI,
        mapAdd: GI
      } = II;
      const {
        t: jI
      } = (0, cI.D)(), oI = yI > 1, sI = (0, uI.i)(), tI = !oI && sI, [TI, RI] = (0, pI.useState)(null), QI = (0, HI.h)(CI.c, NI.getView()), {
        isTouchScreen: vI,
        loadingOverlayVisible: zI
      } = (0, ZI.o)(["isTouchScreen", "loadingOverlayVisible"]), kJ = (0, KI.f)().length > 0, PJ = function(II, JI) {
        const [iI, rI] = (0, pI.useState)(null);
        return (0, pI.useLayoutEffect)((() => {
          if (!II) return;
          const iI = () => {
            const iI = II.getBoundingClientRect(),
              pI = II => [...document.querySelectorAll(II.join(","))].flatMap((II => {
                const JI = II.getBoundingClientRect(),
                  pI = (JI.left + JI.right) / 2,
                  rI = (0, IJ.e)(II) && !II.closest(".HudPreviewStage");
                return JI.width > 0 && JI.height > 0 && pI > iI.left && pI < iI.right && rI ? [JI] : []
              })),
              mI = JI && matchMedia("(orientation: portrait)").matches,
              EI = JI && ((0, iJ.t)(window.innerWidth, window.innerHeight) || matchMedia(iJ.d).matches);
            let gI = mI ? gJ : EJ;
            EI && (gI = wJ);
            let wI = 0;
            for (const II of pI(gI)) wI = Math.max(wI, II.bottom);
            let MI = mI && !EI ? window.innerHeight / 2 : window.innerHeight;
            for (const II of pI(EI ? MJ : uJ)) MI = Math.min(MI, II.top);
            const uI = {
              top: wI + rJ,
              bottom: Math.max(wI + rJ, MI - rJ)
            };
            rI((II => (null === II || void 0 === II ? void 0 : II.top) === uI.top && II.bottom === uI.bottom ? II : uI))
          };
          let pI = 0;
          const mI = () => {
            cancelAnimationFrame(pI), pI = requestAnimationFrame(iI)
          };
          iI();
          const EI = setInterval(iI, mJ);
          window.addEventListener("resize", mI);
          const gI = [(0, pJ.r)(BI.g, mI), (0, pJ.r)(JJ.e, mI)];
          return () => {
            clearInterval(EI), cancelAnimationFrame(pI), window.removeEventListener("resize", mI);
            for (const II of gI) II()
          }
        }), [II, JI]), iI
      }(TI, vI), LJ = function() {
        const II = !1,
          [JI, iI] = (0, pI.useState)(!0 === aI);
        return (0, pI.useEffect)((() => {
          let II = !0;
          return (0, fI.j)(FI.z, {
            maxAgeMs: dI
          }).catch((() => null)).then((JI => {
            aI = null !== JI && void 0 !== JI ? JI : aI, II && iI(!0 === aI)
          })), () => {
            II = !1
          }
        }), [II]), JI
      }(), XJ = YI(GI, NI, AI, LJ), HJ = OI(), qJ = LJ && null !== HJ && (null !== XJ.maps || XJ.adding);
      ! function(II) {
        const JI = (0, pI.useRef)(!1);
        (0, pI.useEffect)((() => {
          II && !JI.current && (JI.current = !0, (0, WI.c)({
            id: "map_vote.add_map_shown"
          }))
        }), [II])
      }(qJ && !XJ.adding && !QI.hidden && !zI && !kJ);
      const hJ = (0, XI.c)(),
        ZJ = !vI && !QI.hidden && !kJ && !hJ;
      (0, LI.e)(!0, ZJ, xJ, !0);
      const KJ = ZJ && !zI;
      (0, pI.useEffect)((() => {
        if (!KJ) return;
        const II = II => {
          var JI;
          II.isTrusted && "mouse" === II.pointerType && II.target === (null === (JI = (0, hI.$)().gameRender()) || void 0 === JI ? void 0 : JI.canvas) && eJ() && NI.setHidden(!0)
        };
        return window.addEventListener("pointerdown", II, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", II, {
            capture: !0
          })
        }
      }), [KJ, NI]);
      const yJ = tI && !zI;
      (0, pI.useEffect)((() => {
        yJ && (0, xI.h)()
      }), [yJ]);
      const cJ = null !== (JI = null !== (iI = QI.pending) && void 0 !== iI ? iI : null === (rI = qI.find((II => II[6]))) || void 0 === rI ? void 0 : rI[0]) && void 0 !== JI ? JI : null,
        nJ = null !== (kI = null === (PI = qI.find((II => II[0] === cJ))) || void 0 === PI ? void 0 : PI[1]) && void 0 !== kI ? kI : null;
      return zI ? null : QI.hidden ? (0, SI.jsx)(gI.f, {
        children: (0, SI.jsxs)(eI.d, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, nI.h)((() => {
            NI.setHidden(!1)
          }), "pointerup"),
          children: [(0, SI.jsx)("span", {
            className: "MapVoteChipLabel",
            children: jI("clientGameLobby:mapVote")
          }), (0, SI.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== nJ && void 0 !== nJ ? nJ : jI("clientGameLobby:notVoted")
          }), !vI && (0, SI.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [jI("clientGameLobby:voteInShop"), (0, SI.jsx)(DI.d, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, SI.jsx)(wI.d, {
            name: "angle-up"
          })]
        })
      }) : (0, SI.jsx)("div", {
        className: mI()("MapVoteOverlay", {
          Touch: vI
        }),
        style: null === PJ ? void 0 : {
          top: PJ.top,
          height: PJ.bottom - PJ.top
        },
        children: (0, SI.jsxs)(eI.d, {
          level: 3,
          surface: "hud",
          ref: RI,
          className: mI()("MapVoteStrip", bI, {
            Touch: vI
          }),
          children: [(0, SI.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, SI.jsx)("span", {
              className: "MapVoteTitle",
              children: jI("clientGameLobby:voteTitle")
            }), (0, SI.jsx)("span", {
              className: "MapVoteHint",
              children: jI("clientGameLobby:voteHint")
            }), tI && (0, SI.jsx)(MI.b, {
              title: jI("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, xI.d)("voteStrip")
              }
            }), qJ && (0, SI.jsx)(UI, {
              adding: XJ.adding,
              price: HJ,
              onOpen: () => {
                XJ.adding || XJ.pressAdd()
              }
            }), (0, SI.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, nI.h)((() => {
                NI.setHidden(!0)
              }), "pointerup"),
              children: [jI("clientGameLobby:hide"), (0, SI.jsx)(wI.d, {
                name: "angle-down"
              })]
            })]
          }), oI && (0, SI.jsx)("div", {
            className: "MapVoteHyperLine",
            children: jI("hyperMapVote:yourVoteCounts")
          }), XJ.pickerOpen && null !== XJ.maps && (0, SI.jsx)(lI, {
            maps: XJ.maps,
            imageDir: AI,
            onPick: XJ.buy,
            onBack: XJ.pressBack
          }), (0, SI.jsx)("div", {
            className: "MapVoteCards",
            hidden: XJ.pickerOpen,
            style: {
              "--map-cards": qI.length
            },
            children: qI.map(((II, JI) => (0, SI.jsx)(DJ, {
              map: II,
              chance: (0, EI.p)(qI, JI),
              mine: cJ === II[0],
              onVote: II => {
                NI.vote(II), eJ()
              },
              showHeads: !vI,
              imageDir: AI,
              mutationLabel: VI(II[3]),
              addShown: LJ
            }, II[0])))
          })]
        })
      })
    }

    function DJ(II) {
      let {
        map: JI,
        chance: iI,
        mine: rI,
        onVote: EI,
        showHeads: gI,
        imageDir: MI,
        mutationLabel: uI,
        addShown: xI
      } = II;
      const {
        t: PI
      } = (0, cI.D)(), [DI, LI, XI, , HI, , , qI, hI, ZI] = JI, [KI, yI] = (0, pI.useState)(!1);
      return (0, SI.jsxs)(eI.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: mI()("MapVoteCard", {
          Mine: rI
        }),
        "aria-pressed": rI,
        ...(0, nI.h)((() => {
          rI || EI(DI)
        }), "pointerup"),
        children: [(0, SI.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== hI && (0, SI.jsx)(kI.d, {
            game: {
              schematicId: hI
            }
          }), null === hI && !KI && (0, SI.jsx)("img", {
            alt: "",
            src: `/textures/games/${MI}/${XI}`,
            onError: () => {
              yI(!0)
            }
          }), HI && (0, SI.jsx)("span", {
            className: "MapVoteCardNew",
            children: PI("clientGameLobby:new")
          }), ZI && xI && (0, SI.jsx)(zI, {
            addedBy: ZI
          }), null !== uI && (0, SI.jsx)("span", {
            className: "MapVoteCardMutation",
            children: uI
          }), !rI && (0, SI.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: PI("clientGameLobby:vote")
          }), rI && (0, SI.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, SI.jsx)(wI.d, {
              name: "check"
            })
          })]
        }), (0, SI.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, SI.jsx)("span", {
            className: "MapVoteCardName",
            children: LI
          }), (0, SI.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [qI.length, (0, SI.jsx)(wI.d, {
              name: "user"
            })]
          })]
        }), (0, SI.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, SI.jsx)("i", {
            style: {
              width: `${iI}%`
            }
          })
        }), (0, SI.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [gI && (0, SI.jsx)(LJ, {
            voters: qI
          }), (0, SI.jsx)("span", {
            className: "MapVoteCardChance",
            children: PI("clientGameLobby:chance", {
              percent: iI
            })
          })]
        })]
      })
    }

    function LJ(II) {
      let {
        voters: JI
      } = II;
      const iI = (0, yI.n)("players");
      return (0, SI.jsx)("span", {
        className: "MapVoteCardHeads",
        children: JI.slice(0, kJ).map((II => {
          var JI;
          const pI = null === (JI = iI.byId[II]) || void 0 === JI ? void 0 : JI.cosmetics;
          return pI && (0, SI.jsx)(PI.b, {
            cosmetics: pI
          }, II)
        }))
      })
    }
  },
  66815: (II, JI, iI) => {
    iI.d(JI, {
      g: () => eI,
      c: () => DI,
      f: () => PI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1908),
      EI = iI(1639),
      gI = iI(2008),
      wI = iI(7080),
      MI = iI(7976),
      uI = iI(4411),
      xI = iI(66818),
      kI = iI(1453);

    function eI(II) {
      let {
        titleId: JI,
        title: iI,
        meta: pI,
        leading: MI,
        className: xI,
        children: eI,
        footer: PI
      } = II;
      return (0, kI.jsx)(wI.c, {
        close: uI.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, kI.jsxs)(EI.d, {
          as: "section",
          level: 3,
          surface: "page",
          className: rI()("MatchBoard", xI),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": JI,
          children: [(0, kI.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [MI, (0, kI.jsxs)("h2", {
              id: JI,
              className: "SmallTextBold",
              children: [(0, kI.jsx)(mI.d, {
                name: "list"
              }), iI]
            }), (0, kI.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: pI
            }), (0, kI.jsx)(gI.l, {
              className: "MatchBoardClose",
              onClick: uI.p
            })]
          }), (0, kI.jsx)("div", {
            className: "MatchBoardColumns",
            children: eI
          }), PI && (0, kI.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: PI
          })]
        })
      })
    }

    function PI(II) {
      let {
        columns: JI,
        teamStyle: iI,
        rows: pI,
        getRowKey: mI,
        renderRow: gI,
        className: wI,
        card: uI = !1
      } = II;
      const xI = (0, kI.jsx)(MI.d, {
        className: rI()("MatchBoardTable", {
          Team: void 0 !== iI
        }),
        columns: JI,
        rows: pI,
        getRowKey: mI,
        renderRow: gI
      });
      return uI ? (0, kI.jsx)(EI.d, {
        level: 2,
        surface: "content",
        className: rI()("MatchBoardColumn", wI),
        style: iI,
        children: xI
      }) : (0, kI.jsx)("div", {
        className: rI()("MatchBoardColumn", wI),
        style: iI,
        children: xI
      })
    }

    function DI(II) {
      let {
        playerId: JI,
        name: iI,
        mine: pI,
        dead: mI,
        values: EI,
        lead: gI,
        note: wI,
        style: MI
      } = II;
      return (0, kI.jsxs)("tr", {
        className: rI()({
          Mine: pI,
          Dead: mI
        }),
        style: MI,
        children: [(0, kI.jsx)("td", {
          children: (0, kI.jsxs)("span", {
            className: "MatchBoardName",
            children: [gI, (0, kI.jsx)(xI.b, {
              playerId: JI
            }), (0, kI.jsx)("span", {
              className: "MatchBoardNameText",
              children: iI
            }), wI && (0, kI.jsx)("small", {
              className: "MatchBoardNote",
              children: wI
            })]
          })
        }), EI.map(((II, JI) => (0, kI.jsx)("td", {
          children: II
        }, JI)))]
      })
    }
  },
  66886: (II, JI, iI) => {
    iI.d(JI, {
      d: () => MI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1908),
      EI = iI(1453);
    const gI = 19,
      wI = 2 * Math.PI * gI;

    function MI(II) {
      let {
        secondsLeft: JI,
        totalSeconds: iI,
        done: pI,
        className: MI
      } = II;
      const uI = iI > 0 ? Math.min(1, JI / iI) : 0;
      return (0, EI.jsxs)("div", {
        className: rI()("MatchCountdownRing", MI),
        children: [(0, EI.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, EI.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: gI
          }), (0, EI.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: gI,
            strokeDasharray: wI,
            strokeDashoffset: wI * (1 - (pI ? 0 : uI))
          })]
        }), (0, EI.jsxs)("b", {
          className: "FullyFancyText",
          children: [pI && (0, EI.jsx)(mI.d, {
            name: "check"
          }), !pI && JI]
        })]
      })
    }
  },
  66880: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI
    });
    var pI = iI(1908),
      rI = iI(1639),
      mI = iI(66886),
      EI = iI(66818),
      gI = iI(1453);

    function wI(II) {
      let {
        killerId: JI,
        eyebrow: iI,
        title: wI,
        detail: MI,
        state: uI
      } = II;
      return (0, gI.jsxs)(rI.d, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== JI && (0, gI.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, gI.jsx)(EI.b, {
            playerId: JI
          })
        }), null === JI && (0, gI.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, gI.jsx)(pI.d, {
            name: "skull"
          })
        }), (0, gI.jsxs)("div", {
          className: "MatchDeathWho",
          children: [iI && (0, gI.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: iI
          }), (0, gI.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: wI
          }), MI && (0, gI.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: MI
          })]
        }), (0, gI.jsx)(mI.d, {
          secondsLeft: uI.secondsLeft,
          totalSeconds: uI.totalSeconds,
          done: uI.alive || uI.secondsLeft <= 0
        })]
      })
    }
  },
  66872: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(66),
      rI = iI(4411);

    function mI(II) {
      (0, pI.useEffect)((() => {
        if (!II) return;
        const JI = (0, rI.K)(rI.G);
        return () => {
          JI(), (0, rI.n)()
        }
      }), [II])
    }
  },
  66868: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      i: () => EI
    });
    var pI = iI(66);
    const rI = 3e3;

    function mI(II, JI) {
      return II >= JI - rI
    }

    function EI(II, JI) {
      var iI;
      const rI = (0, pI.useRef)(performance.now()),
        EI = (0, pI.useRef)(JI);
      !JI && EI.current && (rI.current = performance.now()), EI.current = JI;
      const gI = (0, pI.useRef)(null);
      return II && mI(II.at, rI.current) && (gI.current = {
        diedAt: rI.current,
        wire: II.wire
      }), (null === (iI = gI.current) || void 0 === iI ? void 0 : iI.diedAt) === rI.current ? gI.current.wire : null
    }
  },
  66854: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI
    });
    var pI = iI(66845);
    const rI = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function mI(II, JI) {
      (0, pI.b)(null === JI ? null : II, JI, rI)
    }
  },
  66865: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(66);

    function rI(II) {
      const [JI, iI] = (0, pI.useReducer)((II => II + 1), 0);
      (0, pI.useEffect)((() => {
        const JI = II - performance.now();
        if (0 === II || JI <= 0) return;
        const pI = window.setTimeout(iI, Math.ceil(JI));
        return () => {
          window.clearTimeout(pI)
        }
      }), [II, JI])
    }
  },
  66811: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      g: () => mI,
      j: () => EI,
      l: () => pI,
      p: () => rI
    });
    const pI = "lobbyMapVote";

    function rI(II, JI) {
      const iI = II.reduce(((II, JI) => II + JI[5]), 0);
      return 0 === iI ? 0 === II.length ? 0 : Math.round(100 / II.length) : Math.round(II[JI][5] / iI * 100)
    }
    const mI = "lobbyMapAdd",
      EI = "lobbyMapAddShown",
      gI = "addMapToVote"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);