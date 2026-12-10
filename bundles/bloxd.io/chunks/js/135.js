export const id = 135;
export const ids = [135];
export const modules = {
  40495: (ff, tf, If) => {
    If.d(tf, {
      e: () => Cf,
      i: () => Uf,
      j: () => uf,
      k: () => rf,
      o: () => zf,
      q: () => Jf,
      s: () => wf
    });
    var bf = If(37375),
      ef = If(3982),
      Lf = If(3984),
      nf = If(11211),
      Ef = If(1761),
      af = If(40070),
      df = If(77),
      sf = If(88),
      Df = If(1474);

    function zf() {
      var ff;
      return (0, Ef.f)(ef.h, (0, ef.D)()), (0, Df.jsx)(Df.Fragment, {
        children: null === (ff = (0, ef.D)()) || void 0 === ff ? void 0 : ff.content
      })
    }

    function uf(ff) {
      var tf;
      let {
        show: If
      } = ff;
      (0, Ef.f)(ef.h, (0, ef.D)());
      const af = null === (tf = (0, ef.D)()) || void 0 === tf ? void 0 : tf.menu;
      return (0, df.useEffect)((() => {
        var ff;
        If || (null === af || void 0 === af || null === (ff = af.onClose) || void 0 === ff || ff.call(af), (0, Lf.o)())
      }), [If, af]), (0, df.useEffect)((() => If ? (0, nf.e)(Lf.w, Lf.h) : void 0), [If]), (0, Df.jsx)(bf.c, {
        showing: If,
        globallyUniqueKey: "clientGameMenu",
        children: null === af || void 0 === af ? void 0 : af.content
      })
    }
    const Xf = new Map;

    function of(ff) {
      let tf = Xf.get(ff);
      return tf || (tf = new af.d, Xf.set(ff, tf)), tf
    }

    function Cf(ff) {
      let {
        placement: tf = "bottom"
      } = ff;
      const If = (0, df.useRef)(null);
      return (0, df.useLayoutEffect)((() => of(tf).claim(If.current)), [tf]), (0, Df.jsx)("div", {
        ref: If,
        id: `clientGameHud-${tf}`,
        style: {
          display: "contents"
        }
      })
    }

    function wf(ff) {
      return (0, af.g)(of(ff))
    }

    function Uf(ff) {
      let {
        children: tf,
        placement: If = "bottom"
      } = ff;
      const bf = wf(If);
      return bf ? (0, sf.createPortal)(tf, bf) : null
    }
    const Jf = new af.d;

    function rf() {
      const ff = (0, af.g)(Jf);
      return (0, Df.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ff ? void 0 : {
          "--top-hud-floor": `${ff}px`
        },
        children: (0, Df.jsx)(Cf, {
          placement: "topCentre"
        })
      })
    }
  },
  7069: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1686),
      nf = If(1776),
      Ef = If(4680),
      af = If(799),
      df = If(4649),
      sf = If(5861),
      Df = If(1474);

    function zf(ff) {
      let {
        game: tf
      } = ff;
      const If = (0, af.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bf = (0, df.f)(tf, If),
        zf = (0, Ef.f)(bf),
        uf = void 0 !== zf.blurhash;
      return (0, Df.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [zf.isLoading && !uf && (0, Df.jsx)(nf.d, {
          loaderType: "Secondary"
        }), !zf.failed && (null !== zf.src || uf) && (0, Df.jsx)("div", {
          className: ef()("SchematicImage", sf.g, {
            SchematicImageFadeIn: zf.fadeIn && !uf
          }),
          style: (0, sf.e)(zf),
          children: (0, Df.jsx)(sf.b, {
            image: zf
          })
        }), zf.failed && (0, Df.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Df.jsx)(Lf.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  37403: (ff, tf, If) => {
    If.d(tf, {
      e: () => Df
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1799),
      nf = If(1794),
      Ef = If(2554),
      af = If(2373),
      df = If(1474);

    function sf(ff) {
      return Array.isArray(ff) ? ff.map((ff => "object" === typeof ff && "style" in ff && ff.style ? {
        ...ff,
        style: {
          ...ff.style,
          colour: void 0,
          color: void 0
        }
      } : ff)) : ff
    }

    function Df(ff) {
      var tf, If;
      let {
        title: bf,
        buttonText: Df,
        onClick: zf,
        analyticsClick: uf,
        touchPressOn: Xf,
        compact: of = !1
      } = ff;
      return (0, df.jsxs)("div", {
        className: ef()("ShopHyperOffer", {
          Compact: of
        }),
        "data-pad-focusable": !0,
        ...(0, Lf.getAnalyticsClickAttributes)(uf),
        ...Xf ? (0, nf.d)(zf, Xf) : {
          onClick: zf
        },
        children: [(0, df.jsx)(Ef.c, {
          className: "ShopHyperOfferLogo"
        }), (0, df.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, df.jsx)(af.d, {
            text: null !== (tf = sf(bf)) && void 0 !== tf ? tf : ""
          })
        }), !of && void 0 !== Df && (0, df.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, df.jsx)(af.d, {
            text: null !== (If = sf(Df)) && void 0 !== If ? If : ""
          })
        })]
      })
    }
  },
  7078: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1474);

    function Ef(ff) {
      let {
        columns: tf,
        rows: If,
        getRowKey: ef,
        renderRow: Ef,
        className: af
      } = ff;
      return (0, nf.jsxs)("table", {
        className: Lf()("Table", af),
        children: [(0, nf.jsx)("thead", {
          children: (0, nf.jsx)("tr", {
            children: tf.map((ff => (0, nf.jsx)("th", {
              children: ff.header
            }, ff.key)))
          })
        }), (0, nf.jsx)("tbody", {
          children: If.map(((ff, tf) => (0, nf.jsx)(bf.Fragment, {
            children: Ef(ff, tf)
          }, ef(ff))))
        })]
      })
    }
  },
  40519: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      e: () => ef,
      f: () => Lf
    });
    var bf = If(77);

    function ef(ff) {
      return Ef(ff, af)
    }

    function Lf(ff) {
      return Ef(ff, df)
    }

    function nf(ff) {
      return `${Math.floor(ff/60)}:${String(ff%60).padStart(2,"0")}`
    }

    function Ef(ff, tf) {
      const [, If] = (0, bf.useState)(null);
      return (0, bf.useEffect)((() => {
        if (0 === ff) return;
        const bf = window.setInterval((() => {
          const bf = tf(ff);
          If((tf => (null === tf || void 0 === tf ? void 0 : tf.endsAt) === ff && tf.value === bf ? tf : {
            endsAt: ff,
            value: bf
          }))
        }), 250);
        return () => {
          window.clearInterval(bf)
        }
      }), [ff, tf]), tf(ff)
    }

    function af(ff) {
      return (ff - performance.now()) / 1e3
    }

    function df(ff) {
      return Math.max(0, Math.ceil(af(ff)))
    }
  },
  11211: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      e: () => ef
    });
    let bf = null;
    const ef = function(ff) {
        const tf = {
          cycle: ff,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return bf = tf, () => {
          bf === tf && (bf = null)
        }
      },
      Lf = () => {
        var ff;
        return null !== (ff = bf) && void 0 !== ff && ff.canCycle() ? bf.cycle : null
      }
  },
  64191: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef
    });
    const bf = 1e3;

    function ef(ff, tf) {
      const If = performance.now() + ff;
      return 0 !== tf && Math.abs(If - tf) < bf ? tf : If
    }
  },
  40323: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      e: () => Lf,
      i: () => zf,
      m: () => Ef,
      p: () => af,
      r: () => uf,
      t: () => df
    });
    var bf = If(28),
      ef = If(1628);
    const Lf = "clientGameKillfeedChanged";
    let nf = null;

    function Ef() {
      return (0, ef.g)() ? null : nf
    }

    function af() {
      bf.f.Os(Lf)
    }

    function df(ff) {
      return nf = ff, af(), () => {
        nf === ff && (nf = null, af())
      }
    }
    const sf = "clientGameHeldItemLabelChanged";
    let Df = null;

    function zf() {
      return (0, ef.g)() ? null : Df
    }

    function uf(ff) {
      return Df = ff, bf.f.Os(sf), () => {
        Df === ff && (Df = null, bf.f.Os(sf))
      }
    }
  },
  64185: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      f: () => nf
    });
    var bf = If(28),
      ef = If(1712);
    class Lf {
      constructor(ff, tf) {
        this.sliceEvent = ff, this.slices = tf, this.seq = 0
      }
      get(ff) {
        return this.slices[ff]
      }
      set(ff, tf) {
        this.slices[ff] = tf, bf.f.Os(this.sliceEvent(ff), tf, !0)
      }
      entry(ff) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ff
        }
      }
    }

    function nf(ff, tf) {
      return (0, ef.e)(ff.sliceEvent(tf), (() => ff.get(tf)))
    }
  },
  64228: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(40495),
      nf = If(1474);

    function Ef(ff) {
      let {
        place: tf,
        hidden: If = !1,
        children: bf
      } = ff;
      return "OverHotbar" !== tf ? (0, nf.jsx)("div", {
        className: ef()("ClientGameCentreSlot", tf, {
          Hidden: If
        }),
        children: bf
      }) : (0, nf.jsx)(Lf.i, {
        children: (0, nf.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, nf.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: bf
          })
        })
      })
    }
  },
  64197: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    var bf = If(2455),
      ef = If(64183),
      Lf = If(1474);

    function nf(ff) {
      let {
        status: tf,
        cards: If
      } = ff;
      const nf = (0, bf.i)("localPlayerAlive");
      return (0, ef.p)() ? null : (0, Lf.jsxs)(Lf.Fragment, {
        children: [tf, nf && If]
      })
    }
  },
  64206: (ff, tf, If) => {
    If.d(tf, {
      e: () => of,
      i: () => wf,
      l: () => uf,
      p: () => Cf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1686),
      Ef = If(37571),
      af = If(40519),
      df = If(22),
      sf = If(1379),
      Df = If(1474);
    const zf = 10;

    function uf(ff) {
      let {
        waiting: tf,
        waitingFor: If,
        startsAt: ef,
        lead: Lf,
        children: nf
      } = ff;
      const [af, df] = (0, bf.useState)(null), [sf, zf] = (0, bf.useState)(null), {
        top: uf
      } = (0, Ef.G)(af, sf);
      return (0, Df.jsx)("div", {
        ref: zf,
        className: "LobbyStatusContainer",
        style: null === uf ? void 0 : {
          top: uf
        },
        children: (0, Df.jsxs)("div", {
          ref: df,
          className: "LobbyStatus",
          children: [(0, Df.jsx)(Xf, {
            waiting: tf,
            waitingFor: If,
            startsAt: ef,
            lead: Lf
          }), void 0 !== nf && (0, Df.jsx)("div", {
            className: "LobbyStatusRow",
            children: nf
          })]
        })
      })
    }

    function Xf(ff) {
      let {
        waiting: tf,
        waitingFor: If,
        startsAt: bf,
        lead: ef
      } = ff;
      const {
        t: nf
      } = (0, sf.B)(), Ef = (0, af.f)(tf ? 0 : bf);
      return (0, Df.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== ef && (0, Df.jsx)("span", {
          className: "LobbyCountdownLead",
          children: ef
        }), tf && (0, Df.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === If ? nf("clientGameLobby:waiting") : nf(1 === If ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: If
          })
        }), !tf && (0, Df.jsxs)(Df.Fragment, {
          children: [(0, Df.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: nf("clientGameLobby:startingIn")
          }), (0, Df.jsx)("span", {
            className: Lf()("LobbyCountdownTime", {
              Soon: Ef < zf
            }),
            children: (0, af.b)(Ef)
          })]
        })]
      })
    }

    function of(ff) {
      let {
        count: tf,
        cap: If,
        mine: bf,
        style: ef,
        label: nf,
        className: Ef,
        title: af
      } = ff;
      const {
        t: df
      } = (0, sf.B)();
      return (0, Df.jsxs)("span", {
        className: Lf()("LobbyPad", Ef, {
          Mine: bf,
          Full: tf >= If
        }),
        style: ef,
        title: af,
        children: [nf, (0, Df.jsx)("span", {
          className: "LobbyPadCount",
          children: df("clientGameLobby:teamCount", {
            count: tf,
            cap: If
          })
        })]
      })
    }

    function Cf(ff) {
      let {
        onPad: tf
      } = ff;
      const {
        t: If
      } = (0, sf.B)(), {
        isTouchScreen: bf
      } = (0, df.m)(["isTouchScreen"]);
      return (0, Df.jsx)("span", {
        className: "LobbyTeamHint",
        children: If(bf ? "clientGameLobby:teamHintTouch" : tf ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function wf(ff) {
      let {
        count: tf,
        max: If
      } = ff;
      const {
        t: bf
      } = (0, sf.B)();
      return (0, Df.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Df.jsx)(nf.b, {
          name: "user-group"
        }), bf("clientGameLobby:players", {
          count: tf,
          max: If
        })]
      })
    }
  },
  64164: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      c: () => af
    });
    var bf = If(64173),
      ef = If(44205),
      Lf = If(28);
    const nf = "clientGame:mapVote";
    class Ef {
      constructor(ff, tf) {
        this.Os = ff, this.api = tf, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ff => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ff
          }), this.flush()
        }, this.addMap = (ff, tf) => {
          this.api.sendMessageToServer(bf.f, {
            lobbyMapKey: ff,
            shownPrice: tf
          })
        }, this.showAddMap = ff => {
          this.api.sendMessageToServer(bf.h, {
            shown: ff
          })
        }, this.setHidden = ff => {
          this.set({
            ...this.view,
            hidden: ff
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(ff) {
        const tf = ff.map((ff => ff[0])).join("\n");
        if (tf !== this.cardsKey) return this.cardsKey = tf, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const If = this.view.pending;
        if (null === If) return;
        const bf = ff.find((ff => ff[0] === If));
        (!bf || bf[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ff = this.view.pending;
        this.unsent && null !== ff && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(bf.i, {
          lobbyMapKey: ff
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ff || this.set({
            ...this.view,
            pending: null
          })
        }), ef.e))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ff) {
        this.view = ff, this.Os(ff)
      }
    }

    function af(ff) {
      return new Ef((ff => {
        Lf.f.Os(nf, ff, !0)
      }), ff)
    }
  },
  64208: (ff, tf, If) => {
    If.d(tf, {
      c: () => Xt
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(64173),
      Ef = If(40495),
      af = If(1686),
      df = If(37403),
      sf = If(2482),
      Df = If(2475),
      zf = If(7069),
      uf = If(3914),
      Xf = If(2375),
      of = If(6282),
      Cf = If(4828),
      wf = If(1761),
      Uf = If(1480),
      Jf = If(1490),
      rf = If(22),
      Tf = If(2455),
      Of = If(1379),
      kf = If(1794),
      Kf = If(64164),
      lf = If(977),
      Bf = If(125);
    const Qf = {
      [nf.e]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: lf.t
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Yf(ff) {
      var tf;
      let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qf;
      return null !== (tf = (0, Bf.c)(If, ff)) && void 0 !== tf ? tf : null
    }
    var Af = If(44205),
      Sf = If(2040),
      Vf = If(4348);
    var jf = If(3920),
      Rf = If(2412),
      Pf = If(1578),
      yf = If(1440),
      mf = If(4294),
      hf = If(1474);
    const vf = 1e4,
      Nf = 6e4;
    let Gf = null;

    function Zf() {
      var ff, tf;
      return null !== (ff = null === (tf = Yf(nf.e)) || void 0 === tf ? void 0 : tf.price) && void 0 !== ff ? ff : null
    }

    function xf(ff, tf, If, ef) {
      const {
        t: Lf
      } = (0, Of.B)(), [Ef, af] = (0, bf.useState)(!1), [df, sf] = (0, bf.useState)(!1), Df = ef && "open" === (null === ff || void 0 === ff ? void 0 : ff[0]) ? ff[1] : null, zf = ef && "pending" === (null === ff || void 0 === ff ? void 0 : ff[0]);
      (0, bf.useEffect)((() => {
        if (!ef) return;
        tf.showAddMap(!0);
        const ff = setInterval((() => {
          tf.showAddMap(!0)
        }), vf);
        return () => {
          clearInterval(ff), tf.showAddMap(!1)
        }
      }), [ef, tf]), (0, bf.useEffect)((() => {
        if (!df) return;
        const ff = setTimeout((() => {
          sf(!1)
        }), Af.e);
        return () => {
          clearTimeout(ff)
        }
      }), [df, ff]);
      const uf = zf || void 0 !== ff && null !== ff && "open" !== ff[0];
      (0, bf.useEffect)((() => {
        uf && df && sf(!1)
      }), [uf, df]), (0, bf.useEffect)((() => {
        null === Df && af(!1)
      }), [Df]);
      return {
        maps: Df,
        adding: zf || df,
        pickerOpen: Ef && null !== Df,
        pressAdd: () => {
          (0, Sf.f)({
            id: "map_vote.add_map"
          }), af(!0)
        },
        pressBack: () => {
          (0, Sf.f)({
            id: "map_vote.add_map_back"
          }), af(!1)
        },
        buy: ff => {
          const [bf, ef, Ef] = ff;
          (0, Sf.f)({
            id: "map_vote.add_map_pick",
            value: bf
          });
          const df = function() {
            var ff, tf;
            const If = null !== (ff = null === (tf = mf.premiumCurrencyWalletStore.getState().data) || void 0 === tf ? void 0 : tf.balance) && void 0 !== ff ? ff : null,
              bf = Zf();
            if (null === If || null === bf) return null;
            return If < bf ? "short" : "decline"
          }();
          (async function(ff, tf, If) {
            const bf = Yf(ff);
            return null === bf ? null : await (0, Vf.o)(tf, If, bf.price, `inGameItem:${ff}`) ? bf.price : null
          })(nf.e, Lf("mapPick:confirmTitle", {
            map: ef
          }), (0, hf.jsx)(Mf, {
            name: ef,
            src: `/textures/games/${If}/${Ef}`
          })).then((ff => {
            (0, Sf.f)({
              id: "map_vote.add_map_confirm",
              value: null !== ff ? "buy" : null !== df && void 0 !== df ? df : "unknown"
            }), null !== ff && (af(!1), sf(!0), tf.addMap(bf, ff))
          }))
        }
      }
    }

    function Mf(ff) {
      let {
        name: tf,
        src: If
      } = ff;
      const {
        t: bf
      } = (0, Of.B)();
      return (0, hf.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, hf.jsx)("img", {
          alt: "",
          src: If
        }), (0, hf.jsx)("div", {
          className: "MapAddConfirmName",
          children: tf
        }), (0, hf.jsx)("div", {
          className: "MapAddConfirmText",
          children: bf("mapPick:confirmText")
        })]
      })
    }

    function Wf(ff) {
      let {
        price: tf
      } = ff;
      return (0, hf.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, hf.jsx)(jf.c, {}), tf]
      })
    }

    function qf(ff) {
      let {
        adding: tf,
        price: If,
        onOpen: bf
      } = ff;
      const {
        t: ef
      } = (0, Of.B)();
      return (0, hf.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: tf,
        ...(0, kf.d)(bf, "pointerup"),
        children: [(0, hf.jsx)(af.b, {
          name: "plus"
        }), ef(tf ? "mapPick:adding" : "mapPick:addMapShort"), !tf && (0, hf.jsx)(Wf, {
          price: If
        })]
      })
    }

    function gf(ff) {
      let {
        maps: tf,
        imageDir: If,
        onPick: bf,
        onBack: ef
      } = ff;
      const {
        t: Lf
      } = (0, Of.B)();
      return (0, hf.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, hf.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, hf.jsx)("span", {
            className: "MapVoteTitle",
            children: Lf("mapPick:pickTitle")
          }), (0, hf.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, kf.d)(ef, "pointerup"),
            children: [(0, hf.jsx)(af.b, {
              name: "arrow-left"
            }), Lf("mapPick:back")]
          })]
        }), (0, hf.jsx)("div", {
          className: "MapAddPickerMaps",
          children: tf.map((ff => {
            const [tf, ef, Lf] = ff;
            return (0, hf.jsx)(pf, {
              name: ef,
              src: `/textures/games/${If}/${Lf}`,
              onPick: () => {
                bf(ff)
              }
            }, tf)
          }))
        })]
      })
    }

    function pf(ff) {
      let {
        name: tf,
        src: If,
        onPick: ef
      } = ff;
      const [Lf, nf] = (0, bf.useState)(!1);
      return (0, hf.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, kf.d)(ef, "pointerup"),
        children: [(0, hf.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Lf && (0, hf.jsx)("img", {
            alt: "",
            src: If,
            onError: () => {
              nf(!0)
            }
          })
        }), (0, hf.jsx)("span", {
          className: "MapAddPickerMapName",
          children: tf
        })]
      })
    }

    function Ff(ff) {
      var tf;
      let {
        addedBy: If
      } = ff;
      const {
        t: bf
      } = (0, Of.B)(), ef = null === (tf = (0, Tf.i)("players").byId[If]) || void 0 === tf ? void 0 : tf.name, Lf = ef ? bf("mapPick:addedBy", {
        player: (0, yf.f)(ef, Rf.gameBridge.latest("hiddenPlayerNames"))
      }) : bf("mapPick:addedTag");
      return (0, hf.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, hf.jsx)(af.b, {
          name: "plus"
        }), (0, hf.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Lf
        })]
      })
    }
    var Hf = If(4089),
      ft = If(2550),
      tt = If(5711),
      It = If(1297),
      bt = If(28);
    const et = 4,
      Lt = 1e3,
      nt = [".LobbyStatus"],
      Et = [...nt, ".ChatIconWrapper", ".ChatInputWrapper"],
      dt = [...Et, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ct = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      st = [...ct, ".HotBarContainer.Touch .TouchInventoryKey"];
    const Dt = "mapVoteStrip",
      zt = 8;

    function ut() {
      const ff = (0, Uf.n)();
      return 1 === ff.length && ff[0] === Dt && ((0, Uf.o)(Dt), !0)
    }

    function Xt(ff) {
      var tf, If, ef, zf, uf;
      let {
        maps: Uf,
        myVoteWeight: Tf,
        votes: Bf,
        imageDir: Qf,
        mutationLabel: Yf,
        className: Af,
        mapAdd: Vf
      } = ff;
      const {
        t: jf
      } = (0, Of.B)(), Rf = Tf > 1, yf = (0, sf.e)(), mf = !Rf && yf, [vf, Mf] = (0, bf.useState)(null), Wf = (0, wf.f)(Kf.b, Bf.getView()), {
        isTouchScreen: pf,
        openInGameMenuName: Ff,
        openEverythingMenuName: zt,
        loadingOverlayVisible: Xt
      } = (0, rf.m)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Ct = function(ff, tf) {
        const [If, ef] = (0, bf.useState)(null);
        return (0, bf.useLayoutEffect)((() => {
          if (!ff) return;
          const If = () => {
            const If = ff.getBoundingClientRect(),
              bf = ff => [...document.querySelectorAll(ff.join(","))].flatMap((ff => {
                const tf = ff.getBoundingClientRect(),
                  bf = (tf.left + tf.right) / 2,
                  ef = (0, ft.e)(ff) && !ff.closest(".HudPreviewStage");
                return tf.width > 0 && tf.height > 0 && bf > If.left && bf < If.right && ef ? [tf] : []
              })),
              Lf = tf && matchMedia("(orientation: portrait)").matches,
              nf = tf && ((0, It.l)(window.innerWidth, window.innerHeight) || matchMedia(It.h).matches);
            let Ef = Lf ? Et : nt;
            nf && (Ef = dt);
            let af = 0;
            for (const ff of bf(Ef)) af = Math.max(af, ff.bottom);
            let df = Lf && !nf ? window.innerHeight / 2 : window.innerHeight;
            for (const ff of bf(nf ? ct : st)) df = Math.min(df, ff.top);
            const sf = {
              top: af + et,
              bottom: Math.max(af + et, df - et)
            };
            ef((ff => (null === ff || void 0 === ff ? void 0 : ff.top) === sf.top && ff.bottom === sf.bottom ? ff : sf))
          };
          let bf = 0;
          const Lf = () => {
            cancelAnimationFrame(bf), bf = requestAnimationFrame(If)
          };
          If();
          const nf = setInterval(If, Lt);
          window.addEventListener("resize", Lf);
          const Ef = [(0, bt.g)(Hf.i, Lf), (0, bt.g)(tt.e, Lf)];
          return () => {
            clearInterval(nf), cancelAnimationFrame(bf), window.removeEventListener("resize", Lf);
            for (const ff of Ef) ff()
          }
        }), [ff, tf]), If
      }(vf, pf), wt = function() {
        const ff = !1,
          [tf, If] = (0, bf.useState)(!0 === Gf);
        return (0, bf.useEffect)((() => {
          let ff = !0;
          return (0, Pf.j)(lf.t, {
            maxAgeMs: Nf
          }).catch((() => null)).then((tf => {
            Gf = null !== tf && void 0 !== tf ? tf : Gf, ff && If(!0 === Gf)
          })), () => {
            ff = !1
          }
        }), [ff]), tf
      }(), Ut = xf(Vf, Bf, Qf, wt), Jt = Zf(), rt = wt && null !== Jt && (null !== Ut.maps || Ut.adding), Tt = null !== Ff || null !== zt;
      ! function(ff) {
        const tf = (0, bf.useRef)(!1);
        (0, bf.useEffect)((() => {
          ff && !tf.current && (tf.current = !0, (0, Sf.f)({
            id: "map_vote.add_map_shown"
          }))
        }), [ff])
      }(rt && !Ut.adding && !Wf.hidden && !Xt && !Tt);
      const Ot = (0, Cf.e)(),
        kt = !pf && !Wf.hidden && !Tt && !Ot;
      (0, of.d)(!0, kt, Dt, !0);
      const Kt = kt && !Xt;
      (0, bf.useEffect)((() => {
        if (!Kt) return;
        const ff = ff => {
          var tf;
          ff.isTrusted && "mouse" === ff.pointerType && ff.target === (null === (tf = (0, Jf.R)().gameRender()) || void 0 === tf ? void 0 : tf.canvas) && ut() && Bf.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ff, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ff, {
            capture: !0
          })
        }
      }), [Kt, Bf]);
      const lt = mf && !Xt;
      (0, bf.useEffect)((() => {
        lt && (0, Df.f)()
      }), [lt]);
      const Bt = null !== (tf = null !== (If = Wf.pending) && void 0 !== If ? If : null === (ef = Uf.find((ff => ff[6]))) || void 0 === ef ? void 0 : ef[0]) && void 0 !== tf ? tf : null,
        Qt = null !== (zf = null === (uf = Uf.find((ff => ff[0] === Bt))) || void 0 === uf ? void 0 : uf[1]) && void 0 !== zf ? zf : null;
      return Xt ? null : Wf.hidden ? (0, hf.jsx)(Ef.i, {
        children: (0, hf.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, kf.d)((() => {
            Bf.setHidden(!1)
          }), "pointerup"),
          children: [(0, hf.jsx)("span", {
            className: "MapVoteChipLabel",
            children: jf("clientGameLobby:mapVote")
          }), (0, hf.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Qt && void 0 !== Qt ? Qt : jf("clientGameLobby:notVoted")
          }), !pf && (0, hf.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [jf("clientGameLobby:voteInShop"), (0, hf.jsx)(Xf.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, hf.jsx)(af.b, {
            name: "angle-up"
          })]
        })
      }) : (0, hf.jsx)("div", {
        className: Lf()("MapVoteOverlay", {
          Touch: pf
        }),
        style: null === Ct ? void 0 : {
          top: Ct.top,
          height: Ct.bottom - Ct.top
        },
        children: (0, hf.jsxs)("div", {
          ref: Mf,
          className: Lf()("MapVoteStrip", Af, {
            Touch: pf
          }),
          children: [(0, hf.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, hf.jsx)("span", {
              className: "MapVoteTitle",
              children: jf("clientGameLobby:voteTitle")
            }), (0, hf.jsx)("span", {
              className: "MapVoteHint",
              children: jf("clientGameLobby:voteHint")
            }), mf && (0, hf.jsx)(df.e, {
              title: jf("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Df.c)()
              }
            }), rt && (0, hf.jsx)(qf, {
              adding: Ut.adding,
              price: Jt,
              onOpen: () => {
                Ut.adding || Ut.pressAdd()
              }
            }), (0, hf.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, kf.d)((() => {
                Bf.setHidden(!0)
              }), "pointerup"),
              children: [jf("clientGameLobby:hide"), (0, hf.jsx)(af.b, {
                name: "angle-down"
              })]
            })]
          }), Rf && (0, hf.jsx)("div", {
            className: "MapVoteHyperLine",
            children: jf("hyperMapVote:yourVoteCounts")
          }), Ut.pickerOpen && null !== Ut.maps && (0, hf.jsx)(gf, {
            maps: Ut.maps,
            imageDir: Qf,
            onPick: Ut.buy,
            onBack: Ut.pressBack
          }), (0, hf.jsx)("div", {
            className: "MapVoteCards",
            hidden: Ut.pickerOpen,
            style: {
              "--map-cards": Uf.length
            },
            children: Uf.map(((ff, tf) => (0, hf.jsx)(ot, {
              map: ff,
              chance: (0, nf.l)(Uf, tf),
              mine: Bt === ff[0],
              onVote: ff => {
                Bf.vote(ff), ut()
              },
              showHeads: !pf,
              imageDir: Qf,
              mutationLabel: Yf(ff[3]),
              addShown: wt
            }, ff[0])))
          })]
        })
      })
    }

    function ot(ff) {
      let {
        map: tf,
        chance: If,
        mine: ef,
        onVote: nf,
        showHeads: Ef,
        imageDir: df,
        mutationLabel: sf,
        addShown: Df
      } = ff;
      const {
        t: uf
      } = (0, Of.B)(), [Xf, of, Cf, , wf, , , Uf, Jf, rf] = tf, [Tf, Kf] = (0, bf.useState)(!1);
      return (0, hf.jsxs)("button", {
        type: "button",
        className: Lf()("MapVoteCard", {
          Mine: ef
        }),
        "aria-pressed": ef,
        ...(0, kf.d)((() => {
          ef || nf(Xf)
        }), "pointerup"),
        children: [(0, hf.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== Jf && (0, hf.jsx)(zf.e, {
            game: {
              schematicId: Jf
            }
          }), null === Jf && !Tf && (0, hf.jsx)("img", {
            alt: "",
            src: `/textures/games/${df}/${Cf}`,
            onError: () => {
              Kf(!0)
            }
          }), wf && (0, hf.jsx)("span", {
            className: "MapVoteCardNew",
            children: uf("clientGameLobby:new")
          }), rf && Df && (0, hf.jsx)(Ff, {
            addedBy: rf
          }), null !== sf && (0, hf.jsx)("span", {
            className: "MapVoteCardMutation",
            children: sf
          }), !ef && (0, hf.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: uf("clientGameLobby:vote")
          }), ef && (0, hf.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, hf.jsx)(af.b, {
              name: "check"
            })
          })]
        }), (0, hf.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, hf.jsx)("span", {
            className: "MapVoteCardName",
            children: of
          }), (0, hf.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Uf.length, (0, hf.jsx)(af.b, {
              name: "user"
            })]
          })]
        }), (0, hf.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, hf.jsx)("i", {
            style: {
              width: `${If}%`
            }
          })
        }), (0, hf.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Ef && (0, hf.jsx)(Ct, {
            voters: Uf
          }), (0, hf.jsx)("span", {
            className: "MapVoteCardChance",
            children: uf("clientGameLobby:chance", {
              percent: If
            })
          })]
        })]
      })
    }

    function Ct(ff) {
      let {
        voters: tf
      } = ff;
      const If = (0, Tf.i)("players");
      return (0, hf.jsx)("span", {
        className: "MapVoteCardHeads",
        children: tf.slice(0, zt).map((ff => {
          var tf;
          const bf = null === (tf = If.byId[ff]) || void 0 === tf ? void 0 : tf.cosmetics;
          return bf && (0, hf.jsx)(uf.b, {
            cosmetics: bf
          }, ff)
        }))
      })
    }
  },
  64178: (ff, tf, If) => {
    If.d(tf, {
      i: () => zf,
      d: () => Xf,
      g: () => uf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1686),
      nf = If(1768),
      Ef = If(6271),
      af = If(7078),
      df = If(3982),
      sf = If(64183),
      Df = If(1474);

    function zf(ff) {
      let {
        titleId: tf,
        title: If,
        meta: bf,
        leading: af,
        className: sf,
        children: zf,
        footer: uf
      } = ff;
      return (0, Df.jsx)(Ef.e, {
        close: df.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Df.jsxs)("section", {
          className: ef()("MatchBoard", sf),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": tf,
          children: [(0, Df.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [af, (0, Df.jsxs)("h2", {
              id: tf,
              className: "SmallTextBold",
              children: [(0, Df.jsx)(Lf.b, {
                name: "list"
              }), If]
            }), (0, Df.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: bf
            }), (0, Df.jsx)(nf.o, {
              className: "MatchBoardClose",
              onClick: df.r
            })]
          }), (0, Df.jsx)("div", {
            className: "MatchBoardColumns",
            children: zf
          }), uf && (0, Df.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: uf
          })]
        })
      })
    }

    function uf(ff) {
      let {
        columns: tf,
        teamStyle: If,
        rows: bf,
        getRowKey: Lf,
        renderRow: nf,
        className: Ef
      } = ff;
      return (0, Df.jsx)("div", {
        className: ef()("MatchBoardColumn", Ef),
        style: If,
        children: (0, Df.jsx)(af.d, {
          className: ef()("MatchBoardTable", {
            Team: void 0 !== If
          }),
          columns: tf,
          rows: bf,
          getRowKey: Lf,
          renderRow: nf
        })
      })
    }

    function Xf(ff) {
      let {
        playerId: tf,
        name: If,
        mine: bf,
        dead: Lf,
        values: nf,
        lead: Ef,
        note: af,
        style: df
      } = ff;
      return (0, Df.jsxs)("tr", {
        className: ef()({
          Mine: bf,
          Dead: Lf
        }),
        style: df,
        children: [(0, Df.jsx)("td", {
          children: (0, Df.jsxs)("span", {
            className: "MatchBoardName",
            children: [Ef, (0, Df.jsx)(sf.e, {
              playerId: tf
            }), (0, Df.jsx)("span", {
              className: "MatchBoardNameText",
              children: If
            }), af && (0, Df.jsx)("small", {
              className: "MatchBoardNote",
              children: af
            })]
          })
        }), nf.map(((ff, tf) => (0, Df.jsx)("td", {
          children: ff
        }, tf)))]
      })
    }
  },
  64259: (ff, tf, If) => {
    If.d(tf, {
      d: () => df
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1686),
      nf = If(1474);
    const Ef = 19,
      af = 2 * Math.PI * Ef;

    function df(ff) {
      let {
        secondsLeft: tf,
        totalSeconds: If,
        done: bf,
        className: df
      } = ff;
      const sf = If > 0 ? Math.min(1, tf / If) : 0;
      return (0, nf.jsxs)("div", {
        className: ef()("MatchCountdownRing", df),
        children: [(0, nf.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, nf.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Ef
          }), (0, nf.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Ef,
            strokeDasharray: af,
            strokeDashoffset: af * (1 - (bf ? 0 : sf))
          })]
        }), (0, nf.jsxs)("b", {
          className: "FullyFancyText",
          children: [bf && (0, nf.jsx)(Lf.b, {
            name: "check"
          }), !bf && tf]
        })]
      })
    }
  },
  64254: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef
    });
    var bf = If(1686),
      ef = If(64259),
      Lf = If(64183),
      nf = If(1474);

    function Ef(ff) {
      let {
        killerId: tf,
        eyebrow: If,
        title: Ef,
        detail: af,
        state: df
      } = ff;
      return (0, nf.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== tf && (0, nf.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, nf.jsx)(Lf.e, {
            playerId: tf
          })
        }), null === tf && (0, nf.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, nf.jsx)(bf.b, {
            name: "skull"
          })
        }), (0, nf.jsxs)("div", {
          className: "MatchDeathWho",
          children: [If && (0, nf.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: If
          }), (0, nf.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Ef
          }), af && (0, nf.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: af
          })]
        }), (0, nf.jsx)(ef.d, {
          secondsLeft: df.secondsLeft,
          totalSeconds: df.totalSeconds,
          done: df.alive || df.secondsLeft <= 0
        })]
      })
    }
  },
  64183: (ff, tf, If) => {
    If.d(tf, {
      e: () => Df,
      h: () => of,
      k: () => Xf,
      m: () => zf,
      p: () => uf,
      t: () => sf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(2455),
      Ef = If(3914),
      af = If(1440),
      df = If(1474);

    function sf() {
      const ff = (0, nf.i)("hiddenPlayerNames");
      return (0, bf.useCallback)((tf => "" === tf ? "" : (0, af.f)(tf, ff)), [ff])
    }

    function Df(ff) {
      var tf;
      let {
        playerId: If
      } = ff;
      const bf = null === (tf = (0, nf.i)("players").byId[If]) || void 0 === tf ? void 0 : tf.cosmetics;
      return (0, df.jsx)(Ef.b, {
        cosmetics: null !== bf && void 0 !== bf ? bf : {}
      })
    }

    function zf() {
      return (0, nf.g)("players", (ff => ff.localId))
    }

    function uf() {
      return (0, nf.g)("connectedGame", (ff => ff.replay))
    }

    function Xf(ff) {
      let {
        icon: tf,
        value: If,
        label: bf,
        gold: ef = !1
      } = ff;
      return (0, df.jsxs)("div", {
        className: "MatchStat",
        children: [(0, df.jsxs)("b", {
          className: Lf()("FullyFancyText", {
            Gold: ef
          }),
          children: [tf, If]
        }), (0, df.jsx)("span", {
          className: "SmallTextBold",
          children: bf
        })]
      })
    }

    function of(ff) {
      let {
        children: tf
      } = ff;
      return (0, df.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: tf
      })
    }
  },
  64248: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf
    });
    var bf = If(77),
      ef = If(3982);

    function Lf(ff) {
      (0, bf.useEffect)((() => {
        if (!ff) return;
        const tf = (0, ef.L)(ef.F);
        return () => {
          tf(), (0, ef.o)()
        }
      }), [ff])
    }
  },
  64239: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      g: () => nf
    });
    var bf = If(77);
    const ef = 3e3;

    function Lf(ff, tf) {
      return ff >= tf - ef
    }

    function nf(ff, tf) {
      var If;
      const ef = (0, bf.useRef)(performance.now()),
        nf = (0, bf.useRef)(tf);
      !tf && nf.current && (ef.current = performance.now()), nf.current = tf;
      const Ef = (0, bf.useRef)(null);
      return ff && Lf(ff.at, ef.current) && (Ef.current = {
        diedAt: ef.current,
        wire: ff.wire
      }), (null === (If = Ef.current) || void 0 === If ? void 0 : If.diedAt) === ef.current ? Ef.current.wire : null
    }
  },
  64214: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf
    });
    var bf = If(64222);
    const ef = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function Lf(ff, tf) {
      (0, bf.d)(null === tf ? null : ff, tf, ef)
    }
  },
  64222: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef
    });
    var bf = If(77),
      ef = If(37571),
      Lf = If(28),
      nf = If(2142);

    function Ef(ff, tf, If, Ef) {
      const af = (0, bf.useRef)(Ef);
      af.current = Ef, (0, bf.useLayoutEffect)((() => {
        if (!ff) return;
        const {
          offsetVar: tf,
          gapRem: bf,
          find: Ef,
          watch: df
        } = If, sf = ff => {
          const If = null === ff ? "" : `${ff}px`;
          document.body.style.getPropertyValue(tf) !== If && (document.body.style.setProperty(tf, If), Lf.f.Os(ef.g))
        }, Df = new ResizeObserver((() => {
          uf()
        }));
        Df.observe(ff);
        let zf = [];
        const uf = () => {
          var tf;
          (() => {
            const ff = [ef.k, ...void 0 === df ? [] : [df]].map((ff => document.querySelector(ff))).filter((ff => null !== ff));
            zf = (0, ef.s)(Df, zf, ff)
          })();
          const If = ff.getBoundingClientRect(),
            Lf = Ef(If);
          if (null === (tf = af.current) || void 0 === tf || tf.call(af, Lf ? {
              part: Lf,
              rect: If
            } : null), !Lf) return void sf(null);
          const uf = bf * (0, nf.getRemInPx)(),
            Xf = Lf.getBoundingClientRect().top - parseFloat(getComputedStyle(Lf).marginTop);
          sf(Math.max(Math.ceil(uf), Math.ceil(If.bottom + ef.m - Xf)))
        };
        uf(), window.addEventListener("resize", uf);
        const Xf = setInterval(uf, ef.e);
        return () => {
          var ff;
          clearInterval(Xf), Df.disconnect(), window.removeEventListener("resize", uf), sf(null), null === (ff = af.current) || void 0 === ff || ff.call(af, null)
        }
      }), [ff, tf, If])
    }
  },
  64232: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef
    });
    var bf = If(77);

    function ef(ff) {
      const [tf, If] = (0, bf.useReducer)((ff => ff + 1), 0);
      (0, bf.useEffect)((() => {
        const tf = ff - performance.now();
        if (0 === ff || tf <= 0) return;
        const bf = window.setTimeout(If, Math.ceil(tf));
        return () => {
          window.clearTimeout(bf)
        }
      }), [ff, tf])
    }
  },
  40070: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      g: () => Lf
    });
    var bf = If(77);
    class ef {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ff) {
        if (ff !== this.value) {
          this.value = ff;
          for (const ff of this.listeners) ff()
        }
      }
      claim(ff) {
        return this.set(ff), () => {
          this.value === ff && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
    }

    function Lf(ff) {
      const [tf, If] = (0, bf.useState)((() => ff.get()));
      return (0, bf.useEffect)((() => (If(ff.get()), ff.subscribe((() => {
        If(ff.get())
      })))), [ff]), tf
    }
  },
  64173: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      f: () => Lf,
      h: () => nf,
      i: () => bf,
      l: () => ef
    });
    const bf = "lobbyMapVote";

    function ef(ff, tf) {
      const If = ff.reduce(((ff, tf) => ff + tf[5]), 0);
      return 0 === If ? 0 === ff.length ? 0 : Math.round(100 / ff.length) : Math.round(ff[tf][5] / If * 100)
    }
    const Lf = "lobbyMapAdd",
      nf = "lobbyMapAddShown",
      Ef = "addMapToVote"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);