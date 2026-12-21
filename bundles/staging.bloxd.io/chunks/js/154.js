export const id = 154;
export const ids = [154];
export const modules = {
  39100: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck
    });
    var rk = jk(1606),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1995),
      Tk = jk(1992),
      ck = jk(2782),
      yk = jk(2571),
      Uk = jk(1413);

    function Ak(kk) {
      return Array.isArray(kk) ? kk.map((kk => "object" === typeof kk && "style" in kk && kk.style ? {
        ...kk,
        style: {
          ...kk.style,
          colour: void 0,
          color: void 0
        }
      } : kk)) : kk
    }

    function Ck(kk) {
      var Rk, jk;
      let {
        title: Yk,
        buttonText: Ck,
        onClick: Ek,
        analyticsClick: Gk,
        touchPressOn: Lk,
        compact: Dk = !1
      } = kk;
      return (0, Uk.jsxs)(rk.b, {
        level: 2,
        className: Qk()("ShopHyperOffer", {
          Compact: Dk
        }),
        "data-pad-focusable": !0,
        ...(0, wk.getAnalyticsClickAttributes)(Gk),
        ...Lk ? (0, Tk.h)(Ek, Lk) : {
          onClick: Ek
        },
        children: [(0, Uk.jsx)(ck.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Uk.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Uk.jsx)(yk.e, {
            text: null !== (Rk = Ak(Yk)) && void 0 !== Rk ? Rk : ""
          })
        }), !Dk && void 0 !== Ck && (0, Uk.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Uk.jsx)(yk.e, {
            text: null !== (jk = Ak(Ck)) && void 0 !== jk ? jk : ""
          })
        })]
      })
    }
  },
  7922: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1413);

    function Tk(kk) {
      let {
        columns: Rk,
        rows: jk,
        getRowKey: Yk,
        renderRow: Tk,
        className: ck
      } = kk;
      return (0, wk.jsxs)("table", {
        className: Qk()("Table", ck),
        children: [(0, wk.jsx)("thead", {
          children: (0, wk.jsx)("tr", {
            children: Rk.map((kk => (0, wk.jsx)("th", {
              children: kk.header
            }, kk.key)))
          })
        }), (0, wk.jsx)("tbody", {
          children: jk.map(((kk, Rk) => (0, wk.jsx)(rk.Fragment, {
            children: Tk(kk, Rk)
          }, Yk(kk))))
        })]
      })
    }
  },
  42042: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      g: () => Qk,
      h: () => Ck,
      l: () => Tk,
      p: () => ck,
      r: () => Ek,
      u: () => yk
    });
    var rk = jk(29),
      Yk = jk(1802);
    const Qk = "clientGameKillfeedChanged";
    let wk = null;

    function Tk() {
      return (0, Yk.i)() ? null : wk
    }

    function ck() {
      rk.l.EA(Qk)
    }

    function yk(kk) {
      return wk = kk, ck(), () => {
        wk === kk && (wk = null, ck())
      }
    }
    const Uk = "clientGameHeldItemLabelChanged";
    let Ak = null;

    function Ck() {
      return (0, Yk.i)() ? null : Ak
    }

    function Ek(kk) {
      return Ak = kk, rk.l.EA(Uk), () => {
        Ak === kk && (Ak = null, rk.l.EA(Uk))
      }
    }
  },
  66241: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      g: () => wk
    });
    var rk = jk(29),
      Yk = jk(1894);
    class Qk {
      constructor(kk, Rk) {
        this.sliceEvent = kk, this.slices = Rk, this.seq = 0
      }
      get(kk) {
        return this.slices[kk]
      }
      set(kk, Rk) {
        this.slices[kk] = Rk, rk.l.EA(this.sliceEvent(kk), Rk, !0)
      }
      entry(kk) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: kk
        }
      }
    }

    function wk(kk, Rk) {
      return (0, Yk.b)(kk.sliceEvent(Rk), (() => kk.get(Rk)))
    }
  },
  66286: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(42236),
      wk = jk(1413);

    function Tk(kk) {
      let {
        place: Rk,
        hidden: jk = !1,
        children: rk
      } = kk;
      return "OverHotbar" !== Rk ? (0, wk.jsx)("div", {
        className: Yk()("ClientGameCentreSlot", Rk, {
          Hidden: jk
        }),
        children: rk
      }) : (0, wk.jsx)(Qk.f, {
        children: (0, wk.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, wk.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: rk
          })
        })
      })
    }
  },
  66217: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      f: () => ck
    });
    var rk = jk(66223),
      Yk = jk(46397),
      Qk = jk(29);
    const wk = "clientGame:mapVote";
    class Tk {
      constructor(kk, Rk) {
        this.EA = kk, this.api = Rk, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = kk => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: kk
          }), this.flush()
        }, this.addMap = (kk, Rk) => {
          this.api.sendMessageToServer(rk.h, {
            lobbyMapKey: kk,
            shownPrice: Rk
          })
        }, this.showAddMap = kk => {
          this.api.sendMessageToServer(rk.l, {
            shown: kk
          })
        }, this.setHidden = kk => {
          this.set({
            ...this.view,
            hidden: kk
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(kk) {
        const Rk = kk.map((kk => kk[0])).join("\n");
        if (Rk !== this.cardsKey) return this.cardsKey = Rk, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const jk = this.view.pending;
        if (null === jk) return;
        const rk = kk.find((kk => kk[0] === jk));
        (!rk || rk[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const kk = this.view.pending;
        this.unsent && null !== kk && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(rk.n, {
          lobbyMapKey: kk
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== kk || this.set({
            ...this.view,
            pending: null
          })
        }), Yk.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(kk) {
        this.view = kk, this.EA(kk)
      }
    }

    function ck(kk) {
      return new Tk((kk => {
        Qk.l.EA(wk, kk, !0)
      }), kk)
    }
  },
  66280: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => YR
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(66223),
      Tk = jk(42236),
      ck = jk(1867),
      yk = jk(39100),
      Uk = jk(2686),
      Ak = jk(2677),
      Ck = jk(7920),
      Ek = jk(1606),
      Gk = jk(4260),
      Lk = jk(2575),
      Dk = jk(6978),
      bk = jk(5331),
      Bk = jk(1963),
      Ik = jk(1650),
      dk = jk(1663),
      lk = jk(21),
      Sk = jk(1386),
      qk = jk(2663),
      nk = jk(1528),
      Kk = jk(1992),
      ak = jk(66217),
      pk = jk(1018),
      zk = jk(163);
    const Fk = {
      [wk.e]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: pk.B
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Hk(kk) {
      var Rk;
      let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fk;
      return null !== (Rk = (0, zk.b)(jk, kk)) && void 0 !== Rk ? Rk : null
    }
    var Zk = jk(46397),
      tk = jk(2287),
      Xk = jk(4721);
    var xk = jk(4277),
      Jk = jk(2604),
      Nk = jk(1760),
      vk = jk(1591),
      fk = jk(4655),
      ik = jk(1413);
    const Vk = 1e4,
      sk = 6e4;
    let uk = null;

    function Pk() {
      var kk, Rk;
      return null !== (kk = null === (Rk = Hk(wk.e)) || void 0 === Rk ? void 0 : Rk.price) && void 0 !== kk ? kk : null
    }

    function mk(kk, Rk, jk, Yk) {
      const {
        t: Qk
      } = (0, nk.D)(), [Tk, ck] = (0, rk.useState)(!1), [yk, Uk] = (0, rk.useState)(!1), Ak = Yk && "open" === (null === kk || void 0 === kk ? void 0 : kk[0]) ? kk[1] : null, Ck = Yk && "pending" === (null === kk || void 0 === kk ? void 0 : kk[0]);
      (0, rk.useEffect)((() => {
        if (!Yk) return;
        Rk.showAddMap(!0);
        const kk = setInterval((() => {
          Rk.showAddMap(!0)
        }), Vk);
        return () => {
          clearInterval(kk), Rk.showAddMap(!1)
        }
      }), [Yk, Rk]), (0, rk.useEffect)((() => {
        if (!yk) return;
        const kk = setTimeout((() => {
          Uk(!1)
        }), Zk.d);
        return () => {
          clearTimeout(kk)
        }
      }), [yk, kk]);
      const Ek = Ck || void 0 !== kk && null !== kk && "open" !== kk[0];
      (0, rk.useEffect)((() => {
        Ek && yk && Uk(!1)
      }), [Ek, yk]), (0, rk.useEffect)((() => {
        null === Ak && ck(!1)
      }), [Ak]);
      return {
        maps: Ak,
        adding: Ck || yk,
        pickerOpen: Tk && null !== Ak,
        pressAdd: () => {
          (0, tk.c)({
            id: "map_vote.add_map"
          }), ck(!0)
        },
        pressBack: () => {
          (0, tk.c)({
            id: "map_vote.add_map_back"
          }), ck(!1)
        },
        buy: kk => {
          const [rk, Yk, Tk] = kk;
          (0, tk.c)({
            id: "map_vote.add_map_pick",
            value: rk
          });
          const yk = function() {
            var kk, Rk;
            const jk = null !== (kk = null === (Rk = fk.premiumCurrencyWalletStore.getState().data) || void 0 === Rk ? void 0 : Rk.balance) && void 0 !== kk ? kk : null,
              rk = Pk();
            if (null === jk || null === rk) return null;
            return jk < rk ? "short" : "decline"
          }();
          (async function(kk, Rk, jk) {
            const rk = Hk(kk);
            return null === rk ? null : await (0, Xk.m)(Rk, jk, rk.price, `inGameItem:${kk}`) ? rk.price : null
          })(wk.e, Qk("mapPick:confirmTitle", {
            map: Yk
          }), (0, ik.jsx)(hk, {
            name: Yk,
            src: `/textures/games/${jk}/${Tk}`
          })).then((kk => {
            (0, tk.c)({
              id: "map_vote.add_map_confirm",
              value: null !== kk ? "buy" : null !== yk && void 0 !== yk ? yk : "unknown"
            }), null !== kk && (ck(!1), Uk(!0), Rk.addMap(rk, kk))
          }))
        }
      }
    }

    function hk(kk) {
      let {
        name: Rk,
        src: jk
      } = kk;
      const {
        t: rk
      } = (0, nk.D)();
      return (0, ik.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, ik.jsx)("img", {
          alt: "",
          src: jk
        }), (0, ik.jsx)("div", {
          className: "MapAddConfirmName",
          children: Rk
        }), (0, ik.jsx)("div", {
          className: "MapAddConfirmText",
          children: rk("mapPick:confirmText")
        })]
      })
    }

    function gk(kk) {
      let {
        price: Rk
      } = kk;
      return (0, ik.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, ik.jsx)(xk.h, {}), Rk]
      })
    }

    function ek(kk) {
      let {
        adding: Rk,
        price: jk,
        onOpen: rk
      } = kk;
      const {
        t: Yk
      } = (0, nk.D)();
      return (0, ik.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: Rk,
        ...(0, Kk.h)(rk, "pointerup"),
        children: [(0, ik.jsx)(ck.e, {
          name: "plus"
        }), Yk(Rk ? "mapPick:adding" : "mapPick:addMapShort"), !Rk && (0, ik.jsx)(gk, {
          price: jk
        })]
      })
    }

    function Wk(kk) {
      let {
        maps: Rk,
        imageDir: jk,
        onPick: rk,
        onBack: Yk
      } = kk;
      const {
        t: Qk
      } = (0, nk.D)();
      return (0, ik.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, ik.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, ik.jsx)("span", {
            className: "MapVoteTitle",
            children: Qk("mapPick:pickTitle")
          }), (0, ik.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Kk.h)(Yk, "pointerup"),
            children: [(0, ik.jsx)(ck.e, {
              name: "arrow-left"
            }), Qk("mapPick:back")]
          })]
        }), (0, ik.jsx)("div", {
          className: "MapAddPickerMaps",
          children: Rk.map((kk => {
            const [Rk, Yk, Qk] = kk;
            return (0, ik.jsx)(Ok, {
              name: Yk,
              src: `/textures/games/${jk}/${Qk}`,
              onPick: () => {
                rk(kk)
              }
            }, Rk)
          }))
        })]
      })
    }

    function Ok(kk) {
      let {
        name: Rk,
        src: jk,
        onPick: Yk
      } = kk;
      const [Qk, wk] = (0, rk.useState)(!1);
      return (0, ik.jsxs)(Ek.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Kk.h)(Yk, "pointerup"),
        children: [(0, ik.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Qk && (0, ik.jsx)("img", {
            alt: "",
            src: jk,
            onError: () => {
              wk(!0)
            }
          })
        }), (0, ik.jsx)("span", {
          className: "MapAddPickerMapName",
          children: Rk
        })]
      })
    }

    function Mk(kk) {
      var Rk;
      let {
        addedBy: jk
      } = kk;
      const {
        t: rk
      } = (0, nk.D)(), Yk = null === (Rk = (0, qk.i)("players").byId[jk]) || void 0 === Rk ? void 0 : Rk.name, Qk = Yk ? rk("mapPick:addedBy", {
        player: (0, vk.e)(Yk, Jk.gameBridge.latest("hiddenPlayerNames"))
      }) : rk("mapPick:addedTag");
      return (0, ik.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, ik.jsx)(ck.e, {
          name: "plus"
        }), (0, ik.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Qk
        })]
      })
    }
    var kR = jk(66278);
    const RR = "mapVoteStrip",
      jR = 8;

    function rR() {
      const kk = (0, Ik.s)();
      return 1 === kk.length && kk[0] === RR && ((0, Ik.t)(RR), !0)
    }

    function YR(kk) {
      var Rk, jk, Yk, Ck, Gk;
      let {
        maps: Ik,
        myVoteWeight: qk,
        votes: zk,
        imageDir: Fk,
        mutationLabel: Hk,
        className: Zk,
        mapAdd: Xk
      } = kk;
      const {
        t: xk
      } = (0, nk.D)(), Jk = qk > 1, vk = (0, Uk.i)(), fk = !Jk && vk, [Vk, hk] = (0, rk.useState)(null), gk = (0, Bk.h)(ak.d, zk.getView()), {
        isTouchScreen: Ok,
        loadingOverlayVisible: Mk
      } = (0, lk.p)(["isTouchScreen", "loadingOverlayVisible"]), jR = (0, Sk.l)().length > 0, YR = (0, kR.d)(Vk, Ok), wR = function() {
        const kk = !1,
          [Rk, jk] = (0, rk.useState)(!0 === uk);
        return (0, rk.useEffect)((() => {
          let kk = !0;
          return (0, Nk.m)(pk.B, {
            maxAgeMs: sk
          }).catch((() => null)).then((Rk => {
            uk = null !== Rk && void 0 !== Rk ? Rk : uk, kk && jk(!0 === uk)
          })), () => {
            kk = !1
          }
        }), [kk]), Rk
      }(), TR = mk(Xk, zk, Fk, wR), cR = Pk(), yR = wR && null !== cR && (null !== TR.maps || TR.adding);
      ! function(kk) {
        const Rk = (0, rk.useRef)(!1);
        (0, rk.useEffect)((() => {
          kk && !Rk.current && (Rk.current = !0, (0, tk.c)({
            id: "map_vote.add_map_shown"
          }))
        }), [kk])
      }(yR && !TR.adding && !gk.hidden && !Mk && !jR);
      const UR = (0, bk.e)(),
        AR = !Ok && !gk.hidden && !jR && !UR;
      (0, Dk.d)(!0, AR, RR, !0);
      const CR = AR && !Mk;
      (0, rk.useEffect)((() => {
        if (!CR) return;
        const kk = kk => {
          var Rk;
          kk.isTrusted && "mouse" === kk.pointerType && kk.target === (null === (Rk = (0, dk.jb)().gameRender()) || void 0 === Rk ? void 0 : Rk.canvas) && rR() && zk.setHidden(!0)
        };
        return window.addEventListener("pointerdown", kk, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", kk, {
            capture: !0
          })
        }
      }), [CR, zk]);
      const ER = fk && !Mk;
      (0, rk.useEffect)((() => {
        ER && (0, Ak.f)()
      }), [ER]);
      const GR = null !== (Rk = null !== (jk = gk.pending) && void 0 !== jk ? jk : null === (Yk = Ik.find((kk => kk[6]))) || void 0 === Yk ? void 0 : Yk[0]) && void 0 !== Rk ? Rk : null,
        LR = null !== (Ck = null === (Gk = Ik.find((kk => kk[0] === GR))) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== Ck ? Ck : null;
      return Mk ? null : gk.hidden ? (0, ik.jsx)(Tk.f, {
        children: (0, ik.jsxs)(Ek.b, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Kk.h)((() => {
            zk.setHidden(!1)
          }), "pointerup"),
          children: [(0, ik.jsx)("span", {
            className: "MapVoteChipLabel",
            children: xk("clientGameLobby:mapVote")
          }), (0, ik.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== LR && void 0 !== LR ? LR : xk("clientGameLobby:notVoted")
          }), !Ok && (0, ik.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [xk("clientGameLobby:voteInShop"), (0, ik.jsx)(Lk.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, ik.jsx)(ck.e, {
            name: "angle-up"
          })]
        })
      }) : (0, ik.jsx)("div", {
        className: Qk()("MapVoteOverlay", {
          Touch: Ok
        }),
        style: null === YR ? void 0 : {
          top: YR.top,
          height: YR.bottom - YR.top
        },
        children: (0, ik.jsxs)(Ek.b, {
          level: 3,
          surface: "hud",
          ref: hk,
          className: Qk()("MapVoteStrip", Zk, {
            Touch: Ok
          }),
          children: [(0, ik.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, ik.jsx)("span", {
              className: "MapVoteTitle",
              children: xk("clientGameLobby:voteTitle")
            }), (0, ik.jsx)("span", {
              className: "MapVoteHint",
              children: xk("clientGameLobby:voteHint")
            }), fk && (0, ik.jsx)(yk.c, {
              title: xk("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Ak.d)("voteStrip")
              }
            }), yR && (0, ik.jsx)(ek, {
              adding: TR.adding,
              price: cR,
              onOpen: () => {
                TR.adding || TR.pressAdd()
              }
            }), (0, ik.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Kk.h)((() => {
                zk.setHidden(!0)
              }), "pointerup"),
              children: [xk("clientGameLobby:hide"), (0, ik.jsx)(ck.e, {
                name: "angle-down"
              })]
            })]
          }), Jk && (0, ik.jsx)("div", {
            className: "MapVoteHyperLine",
            children: xk("hyperMapVote:yourVoteCounts")
          }), TR.pickerOpen && null !== TR.maps && (0, ik.jsx)(Wk, {
            maps: TR.maps,
            imageDir: Fk,
            onPick: TR.buy,
            onBack: TR.pressBack
          }), (0, ik.jsx)("div", {
            className: "MapVoteCards",
            hidden: TR.pickerOpen,
            style: {
              "--map-cards": Ik.length
            },
            children: Ik.map(((kk, Rk) => (0, ik.jsx)(QR, {
              map: kk,
              chance: (0, wk.p)(Ik, Rk),
              mine: GR === kk[0],
              onVote: kk => {
                zk.vote(kk), rR()
              },
              showHeads: !Ok,
              imageDir: Fk,
              mutationLabel: Hk(kk[3]),
              addShown: wR
            }, kk[0])))
          })]
        })
      })
    }

    function QR(kk) {
      let {
        map: Rk,
        chance: jk,
        mine: Yk,
        onVote: wk,
        showHeads: Tk,
        imageDir: yk,
        mutationLabel: Uk,
        addShown: Ak
      } = kk;
      const {
        t: Gk
      } = (0, nk.D)(), [Lk, Dk, bk, , Bk, , , Ik, dk, lk] = Rk, [Sk, qk] = (0, rk.useState)(!1);
      return (0, ik.jsxs)(Ek.b, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: Qk()("MapVoteCard", {
          Mine: Yk
        }),
        "aria-pressed": Yk,
        ...(0, Kk.h)((() => {
          Yk || wk(Lk)
        }), "pointerup"),
        children: [(0, ik.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== dk && (0, ik.jsx)(Ck.b, {
            game: {
              schematicId: dk
            }
          }), null === dk && !Sk && (0, ik.jsx)("img", {
            alt: "",
            src: `/textures/games/${yk}/${bk}`,
            onError: () => {
              qk(!0)
            }
          }), Bk && (0, ik.jsx)("span", {
            className: "MapVoteCardNew",
            children: Gk("clientGameLobby:new")
          }), lk && Ak && (0, ik.jsx)(Mk, {
            addedBy: lk
          }), null !== Uk && (0, ik.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Uk
          }), !Yk && (0, ik.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Gk("clientGameLobby:vote")
          }), Yk && (0, ik.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, ik.jsx)(ck.e, {
              name: "check"
            })
          })]
        }), (0, ik.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, ik.jsx)("span", {
            className: "MapVoteCardName",
            children: Dk
          }), (0, ik.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Ik.length, (0, ik.jsx)(ck.e, {
              name: "user"
            })]
          })]
        }), (0, ik.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, ik.jsx)("i", {
            style: {
              width: `${jk}%`
            }
          })
        }), (0, ik.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Tk && (0, ik.jsx)(wR, {
            voters: Ik
          }), (0, ik.jsx)("span", {
            className: "MapVoteCardChance",
            children: Gk("clientGameLobby:chance", {
              percent: jk
            })
          })]
        })]
      })
    }

    function wR(kk) {
      let {
        voters: Rk
      } = kk;
      const jk = (0, qk.i)("players");
      return (0, ik.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Rk.slice(0, jR).map((kk => {
          var Rk;
          const rk = null === (Rk = jk.byId[kk]) || void 0 === Rk ? void 0 : Rk.cosmetics;
          return rk && (0, ik.jsx)(Gk.d, {
            cosmetics: rk
          }, kk)
        }))
      })
    }
  },
  66226: (kk, Rk, jk) => {
    jk.d(Rk, {
      h: () => Ek,
      d: () => Lk,
      e: () => Gk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1867),
      wk = jk(1606),
      Tk = jk(1970),
      ck = jk(6988),
      yk = jk(7922),
      Uk = jk(4343),
      Ak = jk(66234),
      Ck = jk(1413);

    function Ek(kk) {
      let {
        titleId: Rk,
        title: jk,
        meta: rk,
        leading: yk,
        className: Ak,
        children: Ek,
        footer: Gk
      } = kk;
      return (0, Ck.jsx)(ck.e, {
        close: Uk.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Ck.jsxs)(wk.b, {
          as: "section",
          level: 3,
          surface: "page",
          className: Yk()("MatchBoard", Ak),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Rk,
          children: [(0, Ck.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [yk, (0, Ck.jsxs)("h2", {
              id: Rk,
              className: "SmallTextBold",
              children: [(0, Ck.jsx)(Qk.e, {
                name: "list"
              }), jk]
            }), (0, Ck.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: rk
            }), (0, Ck.jsx)(Tk.f, {
              className: "MatchBoardClose",
              onClick: Uk.p
            })]
          }), (0, Ck.jsx)("div", {
            className: "MatchBoardColumns",
            children: Ek
          }), Gk && (0, Ck.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Gk
          })]
        })
      })
    }

    function Gk(kk) {
      let {
        columns: Rk,
        teamStyle: jk,
        rows: rk,
        getRowKey: Qk,
        renderRow: Tk,
        className: ck,
        card: Uk = !1
      } = kk;
      const Ak = (0, Ck.jsx)(yk.e, {
        className: Yk()("MatchBoardTable", {
          Team: void 0 !== jk
        }),
        columns: Rk,
        rows: rk,
        getRowKey: Qk,
        renderRow: Tk
      });
      return Uk ? (0, Ck.jsx)(wk.b, {
        level: 2,
        surface: "content",
        className: Yk()("MatchBoardColumn", ck),
        style: jk,
        children: Ak
      }) : (0, Ck.jsx)("div", {
        className: Yk()("MatchBoardColumn", ck),
        style: jk,
        children: Ak
      })
    }

    function Lk(kk) {
      let {
        playerId: Rk,
        name: jk,
        mine: rk,
        dead: Qk,
        values: wk,
        lead: Tk,
        note: ck,
        style: yk
      } = kk;
      return (0, Ck.jsxs)("tr", {
        className: Yk()({
          Mine: rk,
          Dead: Qk
        }),
        style: yk,
        children: [(0, Ck.jsx)("td", {
          children: (0, Ck.jsxs)("span", {
            className: "MatchBoardName",
            children: [Tk, (0, Ck.jsx)(Ak.d, {
              playerId: Rk
            }), (0, Ck.jsx)("span", {
              className: "MatchBoardNameText",
              children: jk
            }), ck && (0, Ck.jsx)("small", {
              className: "MatchBoardNote",
              children: ck
            })]
          })
        }), wk.map(((kk, Rk) => (0, Ck.jsx)("td", {
          children: kk
        }, Rk)))]
      })
    }
  },
  66318: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1867),
      wk = jk(1413);
    const Tk = 19,
      ck = 2 * Math.PI * Tk;

    function yk(kk) {
      let {
        secondsLeft: Rk,
        totalSeconds: jk,
        done: rk,
        className: yk
      } = kk;
      const Uk = jk > 0 ? Math.min(1, Rk / jk) : 0;
      return (0, wk.jsxs)("div", {
        className: Yk()("MatchCountdownRing", yk),
        children: [(0, wk.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, wk.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Tk
          }), (0, wk.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Tk,
            strokeDasharray: ck,
            strokeDashoffset: ck * (1 - (rk ? 0 : Uk))
          })]
        }), (0, wk.jsxs)("b", {
          className: "FullyFancyText",
          children: [rk && (0, wk.jsx)(Qk.e, {
            name: "check"
          }), !rk && Rk]
        })]
      })
    }
  },
  66311: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck
    });
    var rk = jk(1867),
      Yk = jk(1606),
      Qk = jk(66318),
      wk = jk(66234),
      Tk = jk(1413);

    function ck(kk) {
      let {
        killerId: Rk,
        eyebrow: jk,
        title: ck,
        detail: yk,
        state: Uk
      } = kk;
      return (0, Tk.jsxs)(Yk.b, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== Rk && (0, Tk.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Tk.jsx)(wk.d, {
            playerId: Rk
          })
        }), null === Rk && (0, Tk.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Tk.jsx)(rk.e, {
            name: "skull"
          })
        }), (0, Tk.jsxs)("div", {
          className: "MatchDeathWho",
          children: [jk && (0, Tk.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: jk
          }), (0, Tk.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: ck
          }), yk && (0, Tk.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: yk
          })]
        }), (0, Tk.jsx)(Qk.c, {
          secondsLeft: Uk.secondsLeft,
          totalSeconds: Uk.totalSeconds,
          done: Uk.alive || Uk.secondsLeft <= 0
        })]
      })
    }
  },
  66302: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk
    });
    var rk = jk(76),
      Yk = jk(4343);

    function Qk(kk) {
      (0, rk.useEffect)((() => {
        if (!kk) return;
        const Rk = (0, Yk.M)(Yk.G);
        return () => {
          Rk(), (0, Yk.o)()
        }
      }), [kk])
    }
  },
  66299: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk
    });
    var rk = jk(76);
    const Yk = 3e3;

    function Qk(kk, Rk) {
      return kk >= Rk - Yk
    }

    function wk(kk, Rk) {
      var jk;
      const Yk = (0, rk.useRef)(performance.now()),
        wk = (0, rk.useRef)(Rk);
      !Rk && wk.current && (Yk.current = performance.now()), wk.current = Rk;
      const Tk = (0, rk.useRef)(null);
      return kk && Qk(kk.at, Yk.current) && (Tk.current = {
        diedAt: Yk.current,
        wire: kk.wire
      }), (null === (jk = Tk.current) || void 0 === jk ? void 0 : jk.diedAt) === Yk.current ? Tk.current.wire : null
    }
  },
  66282: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(66271);
    const Yk = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function Qk(kk, Rk) {
      (0, rk.c)(null === Rk ? null : kk, Rk, Yk)
    }
  },
  66294: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(76);

    function Yk(kk) {
      const [Rk, jk] = (0, rk.useReducer)((kk => kk + 1), 0);
      (0, rk.useEffect)((() => {
        const Rk = kk - performance.now();
        if (0 === kk || Rk <= 0) return;
        const rk = window.setTimeout(jk, Math.ceil(Rk));
        return () => {
          window.clearTimeout(rk)
        }
      }), [kk, Rk])
    }
  },
  66223: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      h: () => Qk,
      l: () => wk,
      n: () => rk,
      p: () => Yk
    });
    const rk = "lobbyMapVote";

    function Yk(kk, Rk) {
      const jk = kk.reduce(((kk, Rk) => kk + Rk[5]), 0);
      return 0 === jk ? 0 === kk.length ? 0 : Math.round(100 / kk.length) : Math.round(kk[Rk][5] / jk * 100)
    }
    const Qk = "lobbyMapAdd",
      wk = "lobbyMapAddShown",
      Tk = "addMapToVote"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);