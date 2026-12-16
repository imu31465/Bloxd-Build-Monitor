export const id = 150;
export const ids = [150];
export const modules = {
  38699: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew
    });
    var Fw = Uw(1597),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1972),
      pw = Uw(1966),
      ow = Uw(2808),
      Lw = Uw(2581),
      Kw = Uw(1428);

    function tw(ww) {
      return Array.isArray(ww) ? ww.map((ww => "object" === typeof ww && "style" in ww && ww.style ? {
        ...ww,
        style: {
          ...ww.style,
          colour: void 0,
          color: void 0
        }
      } : ww)) : ww
    }

    function ew(ww) {
      var Pw, Uw;
      let {
        title: Dw,
        buttonText: ew,
        onClick: Qw,
        analyticsClick: hw,
        touchPressOn: Ew,
        compact: Zw = !1
      } = ww;
      return (0, Kw.jsxs)(Fw.d, {
        level: 2,
        className: uw()("ShopHyperOffer", {
          Compact: Zw
        }),
        "data-pad-focusable": !0,
        ...(0, jw.getAnalyticsClickAttributes)(hw),
        ...Ew ? (0, pw.f)(Qw, Ew) : {
          onClick: Qw
        },
        children: [(0, Kw.jsx)(ow.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Kw.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Kw.jsx)(Lw.d, {
            text: null !== (Pw = tw(Dw)) && void 0 !== Pw ? Pw : ""
          })
        }), !Zw && void 0 !== ew && (0, Kw.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Kw.jsx)(Lw.d, {
            text: null !== (Uw = tw(ew)) && void 0 !== Uw ? Uw : ""
          })
        })]
      })
    }
  },
  7910: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1428);

    function pw(ww) {
      let {
        columns: Pw,
        rows: Uw,
        getRowKey: Dw,
        renderRow: pw,
        className: ow
      } = ww;
      return (0, jw.jsxs)("table", {
        className: uw()("Table", ow),
        children: [(0, jw.jsx)("thead", {
          children: (0, jw.jsx)("tr", {
            children: Pw.map((ww => (0, jw.jsx)("th", {
              children: ww.header
            }, ww.key)))
          })
        }), (0, jw.jsx)("tbody", {
          children: Uw.map(((ww, Pw) => (0, jw.jsx)(Fw.Fragment, {
            children: pw(ww, Pw)
          }, Dw(ww))))
        })]
      })
    }
  },
  41801: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      d: () => uw,
      e: () => ew,
      g: () => pw,
      j: () => ow,
      n: () => Qw,
      o: () => Lw
    });
    var Fw = Uw(25),
      Dw = Uw(1784);
    const uw = "clientGameKillfeedChanged";
    let jw = null;

    function pw() {
      return (0, Dw.g)() ? null : jw
    }

    function ow() {
      Fw.l.Kt(uw)
    }

    function Lw(ww) {
      return jw = ww, ow(), () => {
        jw === ww && (jw = null, ow())
      }
    }
    const Kw = "clientGameHeldItemLabelChanged";
    let tw = null;

    function ew() {
      return (0, Dw.g)() ? null : tw
    }

    function Qw(ww) {
      return tw = ww, Fw.l.Kt(Kw), () => {
        tw === ww && (tw = null, Fw.l.Kt(Kw))
      }
    }
  },
  66311: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      f: () => jw
    });
    var Fw = Uw(25),
      Dw = Uw(1874);
    class uw {
      constructor(ww, Pw) {
        this.sliceEvent = ww, this.slices = Pw, this.seq = 0
      }
      get(ww) {
        return this.slices[ww]
      }
      set(ww, Pw) {
        this.slices[ww] = Pw, Fw.l.Kt(this.sliceEvent(ww), Pw, !0)
      }
      entry(ww) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ww
        }
      }
    }

    function jw(ww, Pw) {
      return (0, Dw.b)(ww.sliceEvent(Pw), (() => ww.get(Pw)))
    }
  },
  66351: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(41992),
      jw = Uw(1428);

    function pw(ww) {
      let {
        place: Pw,
        hidden: Uw = !1,
        children: Fw
      } = ww;
      return "OverHotbar" !== Pw ? (0, jw.jsx)("div", {
        className: Dw()("ClientGameCentreSlot", Pw, {
          Hidden: Uw
        }),
        children: Fw
      }) : (0, jw.jsx)(uw.f, {
        children: (0, jw.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, jw.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Fw
          })
        })
      })
    }
  },
  66297: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      h: () => ow
    });
    var Fw = Uw(66300),
      Dw = Uw(46428),
      uw = Uw(25);
    const jw = "clientGame:mapVote";
    class pw {
      constructor(ww, Pw) {
        this.Kt = ww, this.api = Pw, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ww => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ww
          }), this.flush()
        }, this.addMap = (ww, Pw) => {
          this.api.sendMessageToServer(Fw.f, {
            lobbyMapKey: ww,
            shownPrice: Pw
          })
        }, this.showAddMap = ww => {
          this.api.sendMessageToServer(Fw.g, {
            shown: ww
          })
        }, this.setHidden = ww => {
          this.set({
            ...this.view,
            hidden: ww
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(ww) {
        const Pw = ww.map((ww => ww[0])).join("\n");
        if (Pw !== this.cardsKey) return this.cardsKey = Pw, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Uw = this.view.pending;
        if (null === Uw) return;
        const Fw = ww.find((ww => ww[0] === Uw));
        (!Fw || Fw[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ww = this.view.pending;
        this.unsent && null !== ww && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Fw.h, {
          lobbyMapKey: ww
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ww || this.set({
            ...this.view,
            pending: null
          })
        }), Dw.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ww) {
        this.view = ww, this.Kt(ww)
      }
    }

    function ow(ww) {
      return new pw((ww => {
        uw.l.Kt(jw, ww, !0)
      }), ww)
    }
  },
  66343: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => EP
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(66300),
      pw = Uw(41992),
      ow = Uw(1853),
      Lw = Uw(38699),
      Kw = Uw(2718),
      tw = Uw(2704),
      ew = Uw(7903),
      Qw = Uw(1597),
      hw = Uw(4290),
      Ew = Uw(2590),
      Zw = Uw(6968),
      gw = Uw(5328),
      Ww = Uw(1938),
      nw = Uw(1632),
      sw = Uw(1644),
      aw = Uw(18),
      Aw = Uw(1392),
      lw = Uw(2683),
      dw = Uw(1527),
      Hw = Uw(1966),
      qw = Uw(66297),
      Mw = Uw(1020),
      mw = Uw(166);
    const fw = {
      [jw.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Mw.u
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Bw(ww) {
      var Pw;
      let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fw;
      return null !== (Pw = (0, mw.e)(Uw, ww)) && void 0 !== Pw ? Pw : null
    }
    var zw = Uw(46428),
      Yw = Uw(2265),
      Sw = Uw(4742);
    var iw = Uw(4297),
      kw = Uw(2629),
      xw = Uw(1739),
      Gw = Uw(1587),
      vw = Uw(4670),
      Cw = Uw(1428);
    const yw = 1e4,
      Rw = 6e4;
    let Ow = null;

    function Tw() {
      var ww, Pw;
      return null !== (ww = null === (Pw = Bw(jw.d)) || void 0 === Pw ? void 0 : Pw.price) && void 0 !== ww ? ww : null
    }

    function Jw(ww, Pw, Uw, Dw) {
      const {
        t: uw
      } = (0, dw.F)(), [pw, ow] = (0, Fw.useState)(!1), [Lw, Kw] = (0, Fw.useState)(!1), tw = Dw && "open" === (null === ww || void 0 === ww ? void 0 : ww[0]) ? ww[1] : null, ew = Dw && "pending" === (null === ww || void 0 === ww ? void 0 : ww[0]);
      (0, Fw.useEffect)((() => {
        if (!Dw) return;
        Pw.showAddMap(!0);
        const ww = setInterval((() => {
          Pw.showAddMap(!0)
        }), yw);
        return () => {
          clearInterval(ww), Pw.showAddMap(!1)
        }
      }), [Dw, Pw]), (0, Fw.useEffect)((() => {
        if (!Lw) return;
        const ww = setTimeout((() => {
          Kw(!1)
        }), zw.b);
        return () => {
          clearTimeout(ww)
        }
      }), [Lw, ww]);
      const Qw = ew || void 0 !== ww && null !== ww && "open" !== ww[0];
      (0, Fw.useEffect)((() => {
        Qw && Lw && Kw(!1)
      }), [Qw, Lw]), (0, Fw.useEffect)((() => {
        null === tw && ow(!1)
      }), [tw]);
      return {
        maps: tw,
        adding: ew || Lw,
        pickerOpen: pw && null !== tw,
        pressAdd: () => {
          (0, Yw.g)({
            id: "map_vote.add_map"
          }), ow(!0)
        },
        pressBack: () => {
          (0, Yw.g)({
            id: "map_vote.add_map_back"
          }), ow(!1)
        },
        buy: ww => {
          const [Fw, Dw, pw] = ww;
          (0, Yw.g)({
            id: "map_vote.add_map_pick",
            value: Fw
          });
          const Lw = function() {
            var ww, Pw;
            const Uw = null !== (ww = null === (Pw = vw.premiumCurrencyWalletStore.getState().data) || void 0 === Pw ? void 0 : Pw.balance) && void 0 !== ww ? ww : null,
              Fw = Tw();
            if (null === Uw || null === Fw) return null;
            return Uw < Fw ? "short" : "decline"
          }();
          (async function(ww, Pw, Uw) {
            const Fw = Bw(ww);
            return null === Fw ? null : await (0, Sw.j)(Pw, Uw, Fw.price, `inGameItem:${ww}`) ? Fw.price : null
          })(jw.d, uw("mapPick:confirmTitle", {
            map: Dw
          }), (0, Cw.jsx)(Vw, {
            name: Dw,
            src: `/textures/games/${Uw}/${pw}`
          })).then((ww => {
            (0, Yw.g)({
              id: "map_vote.add_map_confirm",
              value: null !== ww ? "buy" : null !== Lw && void 0 !== Lw ? Lw : "unknown"
            }), null !== ww && (ow(!1), Kw(!0), Pw.addMap(Fw, ww))
          }))
        }
      }
    }

    function Vw(ww) {
      let {
        name: Pw,
        src: Uw
      } = ww;
      const {
        t: Fw
      } = (0, dw.F)();
      return (0, Cw.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, Cw.jsx)("img", {
          alt: "",
          src: Uw
        }), (0, Cw.jsx)("div", {
          className: "MapAddConfirmName",
          children: Pw
        }), (0, Cw.jsx)("div", {
          className: "MapAddConfirmText",
          children: Fw("mapPick:confirmText")
        })]
      })
    }

    function rw(ww) {
      let {
        price: Pw
      } = ww;
      return (0, Cw.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, Cw.jsx)(iw.i, {}), Pw]
      })
    }

    function Iw(ww) {
      let {
        adding: Pw,
        price: Uw,
        onOpen: Fw
      } = ww;
      const {
        t: Dw
      } = (0, dw.F)();
      return (0, Cw.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: Pw,
        ...(0, Hw.f)(Fw, "pointerup"),
        children: [(0, Cw.jsx)(ow.b, {
          name: "plus"
        }), Dw(Pw ? "mapPick:adding" : "mapPick:addMapShort"), !Pw && (0, Cw.jsx)(rw, {
          price: Uw
        })]
      })
    }

    function Xw(ww) {
      let {
        maps: Pw,
        imageDir: Uw,
        onPick: Fw,
        onBack: Dw
      } = ww;
      const {
        t: uw
      } = (0, dw.F)();
      return (0, Cw.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, Cw.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, Cw.jsx)("span", {
            className: "MapVoteTitle",
            children: uw("mapPick:pickTitle")
          }), (0, Cw.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Hw.f)(Dw, "pointerup"),
            children: [(0, Cw.jsx)(ow.b, {
              name: "arrow-left"
            }), uw("mapPick:back")]
          })]
        }), (0, Cw.jsx)("div", {
          className: "MapAddPickerMaps",
          children: Pw.map((ww => {
            const [Pw, Dw, uw] = ww;
            return (0, Cw.jsx)(Nw, {
              name: Dw,
              src: `/textures/games/${Uw}/${uw}`,
              onPick: () => {
                Fw(ww)
              }
            }, Pw)
          }))
        })]
      })
    }

    function Nw(ww) {
      let {
        name: Pw,
        src: Uw,
        onPick: Dw
      } = ww;
      const [uw, jw] = (0, Fw.useState)(!1);
      return (0, Cw.jsxs)(Qw.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Hw.f)(Dw, "pointerup"),
        children: [(0, Cw.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !uw && (0, Cw.jsx)("img", {
            alt: "",
            src: Uw,
            onError: () => {
              jw(!0)
            }
          })
        }), (0, Cw.jsx)("span", {
          className: "MapAddPickerMapName",
          children: Pw
        })]
      })
    }

    function bw(ww) {
      var Pw;
      let {
        addedBy: Uw
      } = ww;
      const {
        t: Fw
      } = (0, dw.F)(), Dw = null === (Pw = (0, lw.i)("players").byId[Uw]) || void 0 === Pw ? void 0 : Pw.name, uw = Dw ? Fw("mapPick:addedBy", {
        player: (0, Gw.g)(Dw, kw.gameBridge.latest("hiddenPlayerNames"))
      }) : Fw("mapPick:addedTag");
      return (0, Cw.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, Cw.jsx)(ow.b, {
          name: "plus"
        }), (0, Cw.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: uw
        })]
      })
    }
    var wP = Uw(4447),
      PP = Uw(2799),
      UP = Uw(6312),
      FP = Uw(1448),
      DP = Uw(25);
    const uP = 4,
      jP = 1e3,
      pP = [".LobbyStatus"],
      oP = [...pP, ".ChatIconWrapper", ".ChatInputWrapper"],
      LP = [...oP, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      KP = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      tP = [...KP, ".HotBarContainer.Touch .TouchInventoryKey"];
    const eP = "mapVoteStrip",
      QP = 8;

    function hP() {
      const ww = (0, nw.s)();
      return 1 === ww.length && ww[0] === eP && ((0, nw.w)(eP), !0)
    }

    function EP(ww) {
      var Pw, Uw, Dw, ew, hw;
      let {
        maps: nw,
        myVoteWeight: lw,
        votes: mw,
        imageDir: fw,
        mutationLabel: Bw,
        className: zw,
        mapAdd: Sw
      } = ww;
      const {
        t: iw
      } = (0, dw.F)(), kw = lw > 1, Gw = (0, Kw.e)(), vw = !kw && Gw, [yw, Vw] = (0, Fw.useState)(null), rw = (0, Ww.m)(qw.d, mw.getView()), {
        isTouchScreen: Nw,
        loadingOverlayVisible: bw
      } = (0, aw.p)(["isTouchScreen", "loadingOverlayVisible"]), QP = (0, Aw.i)().length > 0, EP = function(ww, Pw) {
        const [Uw, Dw] = (0, Fw.useState)(null);
        return (0, Fw.useLayoutEffect)((() => {
          if (!ww) return;
          const Uw = () => {
            const Uw = ww.getBoundingClientRect(),
              Fw = ww => [...document.querySelectorAll(ww.join(","))].flatMap((ww => {
                const Pw = ww.getBoundingClientRect(),
                  Fw = (Pw.left + Pw.right) / 2,
                  Dw = (0, PP.c)(ww) && !ww.closest(".HudPreviewStage");
                return Pw.width > 0 && Pw.height > 0 && Fw > Uw.left && Fw < Uw.right && Dw ? [Pw] : []
              })),
              uw = Pw && matchMedia("(orientation: portrait)").matches,
              jw = Pw && ((0, FP.s)(window.innerWidth, window.innerHeight) || matchMedia(FP.c).matches);
            let pw = uw ? oP : pP;
            jw && (pw = LP);
            let ow = 0;
            for (const ww of Fw(pw)) ow = Math.max(ow, ww.bottom);
            let Lw = uw && !jw ? window.innerHeight / 2 : window.innerHeight;
            for (const ww of Fw(jw ? KP : tP)) Lw = Math.min(Lw, ww.top);
            const Kw = {
              top: ow + uP,
              bottom: Math.max(ow + uP, Lw - uP)
            };
            Dw((ww => (null === ww || void 0 === ww ? void 0 : ww.top) === Kw.top && ww.bottom === Kw.bottom ? ww : Kw))
          };
          let Fw = 0;
          const uw = () => {
            cancelAnimationFrame(Fw), Fw = requestAnimationFrame(Uw)
          };
          Uw();
          const jw = setInterval(Uw, jP);
          window.addEventListener("resize", uw);
          const pw = [(0, DP.o)(wP.f, uw), (0, DP.o)(UP.b, uw)];
          return () => {
            clearInterval(jw), cancelAnimationFrame(Fw), window.removeEventListener("resize", uw);
            for (const ww of pw) ww()
          }
        }), [ww, Pw]), Uw
      }(yw, Nw), gP = function() {
        const ww = !1,
          [Pw, Uw] = (0, Fw.useState)(!0 === Ow);
        return (0, Fw.useEffect)((() => {
          let ww = !0;
          return (0, xw.f)(Mw.u, {
            maxAgeMs: Rw
          }).catch((() => null)).then((Pw => {
            Ow = null !== Pw && void 0 !== Pw ? Pw : Ow, ww && Uw(!0 === Ow)
          })), () => {
            ww = !1
          }
        }), [ww]), Pw
      }(), WP = Jw(Sw, mw, fw, gP), nP = Tw(), sP = gP && null !== nP && (null !== WP.maps || WP.adding);
      ! function(ww) {
        const Pw = (0, Fw.useRef)(!1);
        (0, Fw.useEffect)((() => {
          ww && !Pw.current && (Pw.current = !0, (0, Yw.g)({
            id: "map_vote.add_map_shown"
          }))
        }), [ww])
      }(sP && !WP.adding && !rw.hidden && !bw && !QP);
      const aP = (0, gw.d)(),
        AP = !Nw && !rw.hidden && !QP && !aP;
      (0, Zw.d)(!0, AP, eP, !0);
      const lP = AP && !bw;
      (0, Fw.useEffect)((() => {
        if (!lP) return;
        const ww = ww => {
          var Pw;
          ww.isTrusted && "mouse" === ww.pointerType && ww.target === (null === (Pw = (0, sw.eb)().gameRender()) || void 0 === Pw ? void 0 : Pw.canvas) && hP() && mw.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ww, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ww, {
            capture: !0
          })
        }
      }), [lP, mw]);
      const dP = vw && !bw;
      (0, Fw.useEffect)((() => {
        dP && (0, tw.e)()
      }), [dP]);
      const HP = null !== (Pw = null !== (Uw = rw.pending) && void 0 !== Uw ? Uw : null === (Dw = nw.find((ww => ww[6]))) || void 0 === Dw ? void 0 : Dw[0]) && void 0 !== Pw ? Pw : null,
        qP = null !== (ew = null === (hw = nw.find((ww => ww[0] === HP))) || void 0 === hw ? void 0 : hw[1]) && void 0 !== ew ? ew : null;
      return bw ? null : rw.hidden ? (0, Cw.jsx)(pw.f, {
        children: (0, Cw.jsxs)(Qw.d, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Hw.f)((() => {
            mw.setHidden(!1)
          }), "pointerup"),
          children: [(0, Cw.jsx)("span", {
            className: "MapVoteChipLabel",
            children: iw("clientGameLobby:mapVote")
          }), (0, Cw.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== qP && void 0 !== qP ? qP : iw("clientGameLobby:notVoted")
          }), !Nw && (0, Cw.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [iw("clientGameLobby:voteInShop"), (0, Cw.jsx)(Ew.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Cw.jsx)(ow.b, {
            name: "angle-up"
          })]
        })
      }) : (0, Cw.jsx)("div", {
        className: uw()("MapVoteOverlay", {
          Touch: Nw
        }),
        style: null === EP ? void 0 : {
          top: EP.top,
          height: EP.bottom - EP.top
        },
        children: (0, Cw.jsxs)(Qw.d, {
          level: 3,
          surface: "hud",
          ref: Vw,
          className: uw()("MapVoteStrip", zw, {
            Touch: Nw
          }),
          children: [(0, Cw.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Cw.jsx)("span", {
              className: "MapVoteTitle",
              children: iw("clientGameLobby:voteTitle")
            }), (0, Cw.jsx)("span", {
              className: "MapVoteHint",
              children: iw("clientGameLobby:voteHint")
            }), vw && (0, Cw.jsx)(Lw.d, {
              title: iw("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, tw.b)("voteStrip")
              }
            }), sP && (0, Cw.jsx)(Iw, {
              adding: WP.adding,
              price: nP,
              onOpen: () => {
                WP.adding || WP.pressAdd()
              }
            }), (0, Cw.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Hw.f)((() => {
                mw.setHidden(!0)
              }), "pointerup"),
              children: [iw("clientGameLobby:hide"), (0, Cw.jsx)(ow.b, {
                name: "angle-down"
              })]
            })]
          }), kw && (0, Cw.jsx)("div", {
            className: "MapVoteHyperLine",
            children: iw("hyperMapVote:yourVoteCounts")
          }), WP.pickerOpen && null !== WP.maps && (0, Cw.jsx)(Xw, {
            maps: WP.maps,
            imageDir: fw,
            onPick: WP.buy,
            onBack: WP.pressBack
          }), (0, Cw.jsx)("div", {
            className: "MapVoteCards",
            hidden: WP.pickerOpen,
            style: {
              "--map-cards": nw.length
            },
            children: nw.map(((ww, Pw) => (0, Cw.jsx)(ZP, {
              map: ww,
              chance: (0, jw.l)(nw, Pw),
              mine: HP === ww[0],
              onVote: ww => {
                mw.vote(ww), hP()
              },
              showHeads: !Nw,
              imageDir: fw,
              mutationLabel: Bw(ww[3]),
              addShown: gP
            }, ww[0])))
          })]
        })
      })
    }

    function ZP(ww) {
      let {
        map: Pw,
        chance: Uw,
        mine: Dw,
        onVote: jw,
        showHeads: pw,
        imageDir: Lw,
        mutationLabel: Kw,
        addShown: tw
      } = ww;
      const {
        t: hw
      } = (0, dw.F)(), [Ew, Zw, gw, , Ww, , , nw, sw, aw] = Pw, [Aw, lw] = (0, Fw.useState)(!1);
      return (0, Cw.jsxs)(Qw.d, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: uw()("MapVoteCard", {
          Mine: Dw
        }),
        "aria-pressed": Dw,
        ...(0, Hw.f)((() => {
          Dw || jw(Ew)
        }), "pointerup"),
        children: [(0, Cw.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== sw && (0, Cw.jsx)(ew.e, {
            game: {
              schematicId: sw
            }
          }), null === sw && !Aw && (0, Cw.jsx)("img", {
            alt: "",
            src: `/textures/games/${Lw}/${gw}`,
            onError: () => {
              lw(!0)
            }
          }), Ww && (0, Cw.jsx)("span", {
            className: "MapVoteCardNew",
            children: hw("clientGameLobby:new")
          }), aw && tw && (0, Cw.jsx)(bw, {
            addedBy: aw
          }), null !== Kw && (0, Cw.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Kw
          }), !Dw && (0, Cw.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: hw("clientGameLobby:vote")
          }), Dw && (0, Cw.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Cw.jsx)(ow.b, {
              name: "check"
            })
          })]
        }), (0, Cw.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Cw.jsx)("span", {
            className: "MapVoteCardName",
            children: Zw
          }), (0, Cw.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [nw.length, (0, Cw.jsx)(ow.b, {
              name: "user"
            })]
          })]
        }), (0, Cw.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Cw.jsx)("i", {
            style: {
              width: `${Uw}%`
            }
          })
        }), (0, Cw.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [pw && (0, Cw.jsx)(gP, {
            voters: nw
          }), (0, Cw.jsx)("span", {
            className: "MapVoteCardChance",
            children: hw("clientGameLobby:chance", {
              percent: Uw
            })
          })]
        })]
      })
    }

    function gP(ww) {
      let {
        voters: Pw
      } = ww;
      const Uw = (0, lw.i)("players");
      return (0, Cw.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Pw.slice(0, QP).map((ww => {
          var Pw;
          const Fw = null === (Pw = Uw.byId[ww]) || void 0 === Pw ? void 0 : Pw.cosmetics;
          return Fw && (0, Cw.jsx)(hw.d, {
            cosmetics: Fw
          }, ww)
        }))
      })
    }
  },
  66303: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      l: () => Qw,
      e: () => Ew,
      i: () => hw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1853),
      jw = Uw(1597),
      pw = Uw(1943),
      ow = Uw(6985),
      Lw = Uw(7910),
      Kw = Uw(4349),
      tw = Uw(66309),
      ew = Uw(1428);

    function Qw(ww) {
      let {
        titleId: Pw,
        title: Uw,
        meta: Fw,
        leading: Lw,
        className: tw,
        children: Qw,
        footer: hw
      } = ww;
      return (0, ew.jsx)(ow.e, {
        close: Kw.s,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, ew.jsxs)(jw.d, {
          as: "section",
          level: 3,
          surface: "page",
          className: Dw()("MatchBoard", tw),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Pw,
          children: [(0, ew.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Lw, (0, ew.jsxs)("h2", {
              id: Pw,
              className: "SmallTextBold",
              children: [(0, ew.jsx)(uw.b, {
                name: "list"
              }), Uw]
            }), (0, ew.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Fw
            }), (0, ew.jsx)(pw.l, {
              className: "MatchBoardClose",
              onClick: Kw.s
            })]
          }), (0, ew.jsx)("div", {
            className: "MatchBoardColumns",
            children: Qw
          }), hw && (0, ew.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: hw
          })]
        })
      })
    }

    function hw(ww) {
      let {
        columns: Pw,
        teamStyle: Uw,
        rows: Fw,
        getRowKey: uw,
        renderRow: pw,
        className: ow,
        card: Kw = !1
      } = ww;
      const tw = (0, ew.jsx)(Lw.e, {
        className: Dw()("MatchBoardTable", {
          Team: void 0 !== Uw
        }),
        columns: Pw,
        rows: Fw,
        getRowKey: uw,
        renderRow: pw
      });
      return Kw ? (0, ew.jsx)(jw.d, {
        level: 2,
        surface: "content",
        className: Dw()("MatchBoardColumn", ow),
        style: Uw,
        children: tw
      }) : (0, ew.jsx)("div", {
        className: Dw()("MatchBoardColumn", ow),
        style: Uw,
        children: tw
      })
    }

    function Ew(ww) {
      let {
        playerId: Pw,
        name: Uw,
        mine: Fw,
        dead: uw,
        values: jw,
        lead: pw,
        note: ow,
        style: Lw
      } = ww;
      return (0, ew.jsxs)("tr", {
        className: Dw()({
          Mine: Fw,
          Dead: uw
        }),
        style: Lw,
        children: [(0, ew.jsx)("td", {
          children: (0, ew.jsxs)("span", {
            className: "MatchBoardName",
            children: [pw, (0, ew.jsx)(tw.c, {
              playerId: Pw
            }), (0, ew.jsx)("span", {
              className: "MatchBoardNameText",
              children: Uw
            }), ow && (0, ew.jsx)("small", {
              className: "MatchBoardNote",
              children: ow
            })]
          })
        }), jw.map(((ww, Pw) => (0, ew.jsx)("td", {
          children: ww
        }, Pw)))]
      })
    }
  },
  66378: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1853),
      jw = Uw(1428);
    const pw = 19,
      ow = 2 * Math.PI * pw;

    function Lw(ww) {
      let {
        secondsLeft: Pw,
        totalSeconds: Uw,
        done: Fw,
        className: Lw
      } = ww;
      const Kw = Uw > 0 ? Math.min(1, Pw / Uw) : 0;
      return (0, jw.jsxs)("div", {
        className: Dw()("MatchCountdownRing", Lw),
        children: [(0, jw.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, jw.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: pw
          }), (0, jw.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: pw,
            strokeDasharray: ow,
            strokeDashoffset: ow * (1 - (Fw ? 0 : Kw))
          })]
        }), (0, jw.jsxs)("b", {
          className: "FullyFancyText",
          children: [Fw && (0, jw.jsx)(uw.b, {
            name: "check"
          }), !Fw && Pw]
        })]
      })
    }
  },
  66376: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow
    });
    var Fw = Uw(1853),
      Dw = Uw(1597),
      uw = Uw(66378),
      jw = Uw(66309),
      pw = Uw(1428);

    function ow(ww) {
      let {
        killerId: Pw,
        eyebrow: Uw,
        title: ow,
        detail: Lw,
        state: Kw
      } = ww;
      return (0, pw.jsxs)(Dw.d, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== Pw && (0, pw.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, pw.jsx)(jw.c, {
            playerId: Pw
          })
        }), null === Pw && (0, pw.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, pw.jsx)(Fw.b, {
            name: "skull"
          })
        }), (0, pw.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Uw && (0, pw.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Uw
          }), (0, pw.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: ow
          }), Lw && (0, pw.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Lw
          })]
        }), (0, pw.jsx)(uw.c, {
          secondsLeft: Kw.secondsLeft,
          totalSeconds: Kw.totalSeconds,
          done: Kw.alive || Kw.secondsLeft <= 0
        })]
      })
    }
  },
  66369: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(4349);

    function uw(ww) {
      (0, Fw.useEffect)((() => {
        if (!ww) return;
        const Pw = (0, Dw.P)(Dw.K);
        return () => {
          Pw(), (0, Dw.o)()
        }
      }), [ww])
    }
  },
  66364: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      f: () => jw
    });
    var Fw = Uw(76);
    const Dw = 3e3;

    function uw(ww, Pw) {
      return ww >= Pw - Dw
    }

    function jw(ww, Pw) {
      var Uw;
      const Dw = (0, Fw.useRef)(performance.now()),
        jw = (0, Fw.useRef)(Pw);
      !Pw && jw.current && (Dw.current = performance.now()), jw.current = Pw;
      const pw = (0, Fw.useRef)(null);
      return ww && uw(ww.at, Dw.current) && (pw.current = {
        diedAt: Dw.current,
        wire: ww.wire
      }), (null === (Uw = pw.current) || void 0 === Uw ? void 0 : Uw.diedAt) === Dw.current ? pw.current.wire : null
    }
  },
  66345: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(66341);
    const Dw = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function uw(ww, Pw) {
      (0, Fw.e)(null === Pw ? null : ww, Pw, Dw)
    }
  },
  66357: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(76);

    function Dw(ww) {
      const [Pw, Uw] = (0, Fw.useReducer)((ww => ww + 1), 0);
      (0, Fw.useEffect)((() => {
        const Pw = ww - performance.now();
        if (0 === ww || Pw <= 0) return;
        const Fw = window.setTimeout(Uw, Math.ceil(Pw));
        return () => {
          window.clearTimeout(Fw)
        }
      }), [ww, Pw])
    }
  },
  66300: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      f: () => uw,
      g: () => jw,
      h: () => Fw,
      l: () => Dw
    });
    const Fw = "lobbyMapVote";

    function Dw(ww, Pw) {
      const Uw = ww.reduce(((ww, Pw) => ww + Pw[5]), 0);
      return 0 === Uw ? 0 === ww.length ? 0 : Math.round(100 / ww.length) : Math.round(ww[Pw][5] / Uw * 100)
    }
    const uw = "lobbyMapAdd",
      jw = "lobbyMapAddShown",
      pw = "addMapToVote"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);