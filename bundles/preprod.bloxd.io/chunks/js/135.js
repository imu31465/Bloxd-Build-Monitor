export const id = 135;
export const ids = [135];
export const modules = {
  40486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur,
      d: () => Dr,
      h: () => Er,
      j: () => Kr,
      k: () => Sr,
      n: () => pr,
      r: () => zr
    });
    var mr = or(37380),
      xr = or(3976),
      Vr = or(3978),
      Zr = or(11231),
      dr = or(1725),
      Rr = or(40055),
      gr = or(68),
      Xr = or(79),
      nr = or(1425);

    function Sr() {
      var rr;
      return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
        children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function Er(rr) {
      var Wr;
      let {
        show: or
      } = rr;
      (0, dr.i)(xr.h, (0, xr.y)());
      const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
      return (0, gr.useEffect)((() => {
        var rr;
        or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
      }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
        showing: or,
        globallyUniqueKey: "clientGameMenu",
        children: null === Rr || void 0 === Rr ? void 0 : Rr.content
      })
    }
    const Br = new Map;

    function Nr(rr) {
      let Wr = Br.get(rr);
      return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
    }

    function Ur(rr) {
      let {
        placement: Wr = "bottom"
      } = rr;
      const or = (0, gr.useRef)(null);
      return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
        ref: or,
        id: `clientGameHud-${Wr}`,
        style: {
          display: "contents"
        }
      })
    }

    function zr(rr) {
      return (0, Rr.h)(Nr(rr))
    }

    function Dr(rr) {
      let {
        children: Wr,
        placement: or = "bottom"
      } = rr;
      const mr = zr(or);
      return mr ? (0, Xr.createPortal)(Wr, mr) : null
    }
    const pr = new Rr.d;

    function Kr() {
      const rr = (0, Rr.h)(pr);
      return (0, nr.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === rr ? void 0 : {
          "--top-hud-floor": `${rr}px`
        },
        children: (0, nr.jsx)(Ur, {
          placement: "topCentre"
        })
      })
    }
  },
  7106: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1644),
      Zr = or(1743),
      dr = or(4717),
      Rr = or(773),
      gr = or(4683),
      Xr = or(5864),
      nr = or(1425);

    function Sr(rr) {
      let {
        game: Wr
      } = rr;
      const or = (0, Rr.is99NightsCrazyGamesBundle)() ? "large" : "small",
        mr = (0, gr.g)(Wr, or),
        Sr = (0, dr.f)(mr),
        Er = void 0 !== Sr.blurhash;
      return (0, nr.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Sr.isLoading && !Er && (0, nr.jsx)(Zr.d, {
          loaderType: "Secondary"
        }), !Sr.failed && (null !== Sr.src || Er) && (0, nr.jsx)("div", {
          className: xr()("SchematicImage", Xr.h, {
            SchematicImageFadeIn: Sr.fadeIn && !Er
          }),
          style: (0, Xr.d)(Sr),
          children: (0, nr.jsx)(Xr.b, {
            image: Sr
          })
        }), Sr.failed && (0, nr.jsx)("div", {
          className: "SchematicImageError",
          children: (0, nr.jsx)(Vr.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  37407: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => nr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1776),
      Zr = or(1767),
      dr = or(2463),
      Rr = or(2286),
      gr = or(1425);

    function Xr(rr) {
      return Array.isArray(rr) ? rr.map((rr => "object" === typeof rr && "style" in rr && rr.style ? {
        ...rr,
        style: {
          ...rr.style,
          colour: void 0,
          color: void 0
        }
      } : rr)) : rr
    }

    function nr(rr) {
      var Wr, or;
      let {
        title: mr,
        buttonText: nr,
        onClick: Sr,
        analyticsClick: Er,
        touchPressOn: Br,
        compact: Nr = !1
      } = rr;
      return (0, gr.jsxs)("div", {
        className: xr()("ShopHyperOffer", {
          Compact: Nr
        }),
        "data-pad-focusable": !0,
        ...(0, Vr.getAnalyticsClickAttributes)(Er),
        ...Br ? (0, Zr.f)(Sr, Br) : {
          onClick: Sr
        },
        children: [(0, gr.jsx)(dr.b, {
          className: "ShopHyperOfferLogo"
        }), (0, gr.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, gr.jsx)(Rr.d, {
            text: null !== (Wr = Xr(mr)) && void 0 !== Wr ? Wr : ""
          })
        }), !Nr && void 0 !== nr && (0, gr.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, gr.jsx)(Rr.d, {
            text: null !== (or = Xr(nr)) && void 0 !== or ? or : ""
          })
        })]
      })
    }
  },
  7112: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1425);

    function dr(rr) {
      let {
        columns: Wr,
        rows: or,
        getRowKey: xr,
        renderRow: dr,
        className: Rr
      } = rr;
      return (0, Zr.jsxs)("table", {
        className: Vr()("Table", Rr),
        children: [(0, Zr.jsx)("thead", {
          children: (0, Zr.jsx)("tr", {
            children: Wr.map((rr => (0, Zr.jsx)("th", {
              children: rr.header
            }, rr.key)))
          })
        }), (0, Zr.jsx)("tbody", {
          children: or.map(((rr, Wr) => (0, Zr.jsx)(mr.Fragment, {
            children: dr(rr, Wr)
          }, xr(rr))))
        })]
      })
    }
  },
  40518: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      g: () => xr,
      i: () => Vr
    });
    var mr = or(68);

    function xr(rr) {
      return dr(rr, Rr)
    }

    function Vr(rr) {
      return dr(rr, gr)
    }

    function Zr(rr) {
      return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
    }

    function dr(rr, Wr) {
      const [, or] = (0, mr.useState)(null);
      return (0, mr.useEffect)((() => {
        if (0 === rr) return;
        const mr = window.setInterval((() => {
          const mr = Wr(rr);
          or((Wr => (null === Wr || void 0 === Wr ? void 0 : Wr.endsAt) === rr && Wr.value === mr ? Wr : {
            endsAt: rr,
            value: mr
          }))
        }), 250);
        return () => {
          window.clearInterval(mr)
        }
      }), [rr, Wr]), Wr(rr)
    }

    function Rr(rr) {
      return (rr - performance.now()) / 1e3
    }

    function gr(rr) {
      return Math.max(0, Math.ceil(Rr(rr)))
    }
  },
  11231: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      f: () => xr
    });
    let mr = null;
    const xr = function(rr) {
        const Wr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return mr = Wr, () => {
          mr === Wr && (mr = null)
        }
      },
      Vr = () => {
        var rr;
        return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
      }
  },
  63976: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr
    });
    const mr = 1e3;

    function xr(rr, Wr) {
      const or = performance.now() + rr;
      return 0 !== Wr && Math.abs(or - Wr) < mr ? Wr : or
    }
  },
  40308: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Xr,
      h: () => Vr,
      k: () => Sr,
      n: () => dr,
      p: () => Rr,
      s: () => Er,
      w: () => gr
    });
    var mr = or(25),
      xr = or(1587);
    const Vr = "clientGameKillfeedChanged";
    let Zr = null;

    function dr() {
      return (0, xr.f)() ? null : Zr
    }

    function Rr() {
      mr.l.Un(Vr)
    }

    function gr(rr) {
      return Zr = rr, Rr(), () => {
        Zr === rr && (Zr = null, Rr())
      }
    }
    const Xr = "clientGameHeldItemLabelChanged";
    let nr = null;

    function Sr() {
      return (0, xr.f)() ? null : nr
    }

    function Er(rr) {
      return nr = rr, mr.l.Un(Xr), () => {
        nr === rr && (nr = null, mr.l.Un(Xr))
      }
    }
  },
  63969: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr,
      h: () => Zr
    });
    var mr = or(25),
      xr = or(1672);
    class Vr {
      constructor(rr, Wr) {
        this.sliceEvent = rr, this.slices = Wr, this.seq = 0
      }
      get(rr) {
        return this.slices[rr]
      }
      set(rr, Wr) {
        this.slices[rr] = Wr, mr.l.Un(this.sliceEvent(rr), Wr, !0)
      }
      entry(rr) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: rr
        }
      }
    }

    function Zr(rr, Wr) {
      return (0, xr.d)(rr.sliceEvent(Wr), (() => rr.get(Wr)))
    }
  },
  64015: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(40486),
      Zr = or(1425);

    function dr(rr) {
      let {
        place: Wr,
        hidden: or = !1,
        children: mr
      } = rr;
      return "OverHotbar" !== Wr ? (0, Zr.jsx)("div", {
        className: xr()("ClientGameCentreSlot", Wr, {
          Hidden: or
        }),
        children: mr
      }) : (0, Zr.jsx)(Vr.d, {
        children: (0, Zr.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Zr.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: mr
          })
        })
      })
    }
  },
  63983: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr
    });
    var mr = or(2376),
      xr = or(63960),
      Vr = or(1425);

    function Zr(rr) {
      let {
        status: Wr,
        cards: or
      } = rr;
      const Zr = (0, mr.j)("localPlayerAlive");
      return (0, xr.o)() ? null : (0, Vr.jsxs)(Vr.Fragment, {
        children: [Wr, Zr && or]
      })
    }
  },
  63986: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Nr,
      f: () => zr,
      g: () => Er,
      j: () => Ur
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(1644),
      dr = or(37595),
      Rr = or(40518),
      gr = or(20),
      Xr = or(1329),
      nr = or(1425);
    const Sr = 10;

    function Er(rr) {
      let {
        waiting: Wr,
        waitingFor: or,
        startsAt: xr,
        lead: Vr,
        children: Zr
      } = rr;
      const [Rr, gr] = (0, mr.useState)(null), [Xr, Sr] = (0, mr.useState)(null), {
        top: Er
      } = (0, dr.G)(Rr, Xr);
      return (0, nr.jsx)("div", {
        ref: Sr,
        className: "LobbyStatusContainer",
        style: null === Er ? void 0 : {
          top: Er
        },
        children: (0, nr.jsxs)("div", {
          ref: gr,
          className: "LobbyStatus",
          children: [(0, nr.jsx)(Br, {
            waiting: Wr,
            waitingFor: or,
            startsAt: xr,
            lead: Vr
          }), void 0 !== Zr && (0, nr.jsx)("div", {
            className: "LobbyStatusRow",
            children: Zr
          })]
        })
      })
    }

    function Br(rr) {
      let {
        waiting: Wr,
        waitingFor: or,
        startsAt: mr,
        lead: xr
      } = rr;
      const {
        t: Zr
      } = (0, Xr.v)(), dr = (0, Rr.i)(Wr ? 0 : mr);
      return (0, nr.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== xr && (0, nr.jsx)("span", {
          className: "LobbyCountdownLead",
          children: xr
        }), Wr && (0, nr.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === or ? Zr("clientGameLobby:waiting") : Zr(1 === or ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: or
          })
        }), !Wr && (0, nr.jsxs)(nr.Fragment, {
          children: [(0, nr.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Zr("clientGameLobby:startingIn")
          }), (0, nr.jsx)("span", {
            className: Vr()("LobbyCountdownTime", {
              Soon: dr < Sr
            }),
            children: (0, Rr.d)(dr)
          })]
        })]
      })
    }

    function Nr(rr) {
      let {
        count: Wr,
        cap: or,
        mine: mr,
        style: xr,
        label: Zr,
        className: dr,
        title: Rr
      } = rr;
      const {
        t: gr
      } = (0, Xr.v)();
      return (0, nr.jsxs)("span", {
        className: Vr()("LobbyPad", dr, {
          Mine: mr,
          Full: Wr >= or
        }),
        style: xr,
        title: Rr,
        children: [Zr, (0, nr.jsx)("span", {
          className: "LobbyPadCount",
          children: gr("clientGameLobby:teamCount", {
            count: Wr,
            cap: or
          })
        })]
      })
    }

    function Ur(rr) {
      let {
        onPad: Wr
      } = rr;
      const {
        t: or
      } = (0, Xr.v)(), {
        isTouchScreen: mr
      } = (0, gr.s)(["isTouchScreen"]);
      return (0, nr.jsx)("span", {
        className: "LobbyTeamHint",
        children: or(mr ? "clientGameLobby:teamHintTouch" : Wr ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function zr(rr) {
      let {
        count: Wr,
        max: or
      } = rr;
      const {
        t: mr
      } = (0, Xr.v)();
      return (0, nr.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, nr.jsx)(Zr.e, {
          name: "user-group"
        }), mr("clientGameLobby:players", {
          count: Wr,
          max: or
        })]
      })
    }
  },
  63940: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      e: () => Rr
    });
    var mr = or(63943),
      xr = or(44183),
      Vr = or(25);
    const Zr = "clientGame:mapVote";
    class dr {
      constructor(rr, Wr) {
        this.Un = rr, this.api = Wr, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = rr => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: rr
          }), this.flush()
        }, this.addMap = (rr, Wr) => {
          this.api.sendMessageToServer(mr.g, {
            lobbyMapKey: rr,
            shownPrice: Wr
          })
        }, this.showAddMap = rr => {
          this.api.sendMessageToServer(mr.k, {
            shown: rr
          })
        }, this.setHidden = rr => {
          this.set({
            ...this.view,
            hidden: rr
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(rr) {
        const Wr = rr.map((rr => rr[0])).join("\n");
        if (Wr !== this.cardsKey) return this.cardsKey = Wr, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const or = this.view.pending;
        if (null === or) return;
        const mr = rr.find((rr => rr[0] === or));
        (!mr || mr[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const rr = this.view.pending;
        this.unsent && null !== rr && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(mr.o, {
          lobbyMapKey: rr
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== rr || this.set({
            ...this.view,
            pending: null
          })
        }), xr.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(rr) {
        this.view = rr, this.Un(rr)
      }
    }

    function Rr(rr) {
      return new dr((rr => {
        Vr.l.Un(Zr, rr, !0)
      }), rr)
    }
  },
  63993: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => SW
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(63943),
      dr = or(40486),
      Rr = or(1644),
      gr = or(37407),
      Xr = or(2402),
      nr = or(2391),
      Sr = or(7106),
      Er = or(3880),
      Br = or(2289),
      Nr = or(6278),
      Ur = or(4869),
      zr = or(1725),
      Dr = or(1432),
      pr = or(1443),
      Kr = or(20),
      Lr = or(2376),
      lr = or(1329),
      Qr = or(1767),
      Fr = or(63940),
      ar = or(936),
      Cr = or(128);
    const Ar = {
      [Zr.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: ar.r
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function fr(rr) {
      var Wr;
      let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ar;
      return null !== (Wr = (0, Cr.d)(or, rr)) && void 0 !== Wr ? Wr : null
    }
    var wr = or(44183),
      Or = or(1992),
      kr = or(4358);
    var hr = or(3894),
      cr = or(2321),
      br = or(1533),
      Gr = or(1392),
      tr = or(4276),
      er = or(1425);
    const Ir = 1e4,
      vr = 6e4;
    let Mr = null;

    function Jr() {
      var rr, Wr;
      return null !== (rr = null === (Wr = fr(Zr.d)) || void 0 === Wr ? void 0 : Wr.price) && void 0 !== rr ? rr : null
    }

    function qr(rr, Wr, or, xr) {
      const {
        t: Vr
      } = (0, lr.v)(), [dr, Rr] = (0, mr.useState)(!1), [gr, Xr] = (0, mr.useState)(!1), nr = xr && "open" === (null === rr || void 0 === rr ? void 0 : rr[0]) ? rr[1] : null, Sr = xr && "pending" === (null === rr || void 0 === rr ? void 0 : rr[0]);
      (0, mr.useEffect)((() => {
        if (!xr) return;
        Wr.showAddMap(!0);
        const rr = setInterval((() => {
          Wr.showAddMap(!0)
        }), Ir);
        return () => {
          clearInterval(rr), Wr.showAddMap(!1)
        }
      }), [xr, Wr]), (0, mr.useEffect)((() => {
        if (!gr) return;
        const rr = setTimeout((() => {
          Xr(!1)
        }), wr.b);
        return () => {
          clearTimeout(rr)
        }
      }), [gr, rr]);
      const Er = Sr || void 0 !== rr && null !== rr && "open" !== rr[0];
      (0, mr.useEffect)((() => {
        Er && gr && Xr(!1)
      }), [Er, gr]), (0, mr.useEffect)((() => {
        null === nr && Rr(!1)
      }), [nr]);
      return {
        maps: nr,
        adding: Sr || gr,
        pickerOpen: dr && null !== nr,
        pressAdd: () => {
          (0, Or.g)({
            id: "map_vote.add_map"
          }), Rr(!0)
        },
        pressBack: () => {
          (0, Or.g)({
            id: "map_vote.add_map_back"
          }), Rr(!1)
        },
        buy: rr => {
          const [mr, xr, dr] = rr;
          (0, Or.g)({
            id: "map_vote.add_map_pick",
            value: mr
          });
          const gr = function() {
            var rr, Wr;
            const or = null !== (rr = null === (Wr = tr.premiumCurrencyWalletStore.getState().data) || void 0 === Wr ? void 0 : Wr.balance) && void 0 !== rr ? rr : null,
              mr = Jr();
            if (null === or || null === mr) return null;
            return or < mr ? "short" : "decline"
          }();
          (async function(rr, Wr, or) {
            const mr = fr(rr);
            return null === mr ? null : await (0, kr.g)(Wr, or, mr.price, `inGameItem:${rr}`) ? mr.price : null
          })(Zr.d, Vr("mapPick:confirmTitle", {
            map: xr
          }), (0, er.jsx)(Hr, {
            name: xr,
            src: `/textures/games/${or}/${dr}`
          })).then((rr => {
            (0, Or.g)({
              id: "map_vote.add_map_confirm",
              value: null !== rr ? "buy" : null !== gr && void 0 !== gr ? gr : "unknown"
            }), null !== rr && (Rr(!1), Xr(!0), Wr.addMap(mr, rr))
          }))
        }
      }
    }

    function Hr(rr) {
      let {
        name: Wr,
        src: or
      } = rr;
      const {
        t: mr
      } = (0, lr.v)();
      return (0, er.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, er.jsx)("img", {
          alt: "",
          src: or
        }), (0, er.jsx)("div", {
          className: "MapAddConfirmName",
          children: Wr
        }), (0, er.jsx)("div", {
          className: "MapAddConfirmText",
          children: mr("mapPick:confirmText")
        })]
      })
    }

    function ur(rr) {
      let {
        price: Wr
      } = rr;
      return (0, er.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, er.jsx)(hr.f, {}), Wr]
      })
    }

    function Tr(rr) {
      let {
        adding: Wr,
        price: or,
        onOpen: mr
      } = rr;
      const {
        t: xr
      } = (0, lr.v)();
      return (0, er.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: Wr,
        ...(0, Qr.f)(mr, "pointerup"),
        children: [(0, er.jsx)(Rr.e, {
          name: "plus"
        }), xr(Wr ? "mapPick:adding" : "mapPick:addMapShort"), !Wr && (0, er.jsx)(ur, {
          price: or
        })]
      })
    }

    function Yr(rr) {
      let {
        maps: Wr,
        imageDir: or,
        onPick: mr,
        onBack: xr
      } = rr;
      const {
        t: Vr
      } = (0, lr.v)();
      return (0, er.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, er.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, er.jsx)("span", {
            className: "MapVoteTitle",
            children: Vr("mapPick:pickTitle")
          }), (0, er.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Qr.f)(xr, "pointerup"),
            children: [(0, er.jsx)(Rr.e, {
              name: "arrow-left"
            }), Vr("mapPick:back")]
          })]
        }), (0, er.jsx)("div", {
          className: "MapAddPickerMaps",
          children: Wr.map((rr => {
            const [Wr, xr, Vr] = rr;
            return (0, er.jsx)(sr, {
              name: xr,
              src: `/textures/games/${or}/${Vr}`,
              onPick: () => {
                mr(rr)
              }
            }, Wr)
          }))
        })]
      })
    }

    function sr(rr) {
      let {
        name: Wr,
        src: or,
        onPick: xr
      } = rr;
      const [Vr, Zr] = (0, mr.useState)(!1);
      return (0, er.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Qr.f)(xr, "pointerup"),
        children: [(0, er.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Vr && (0, er.jsx)("img", {
            alt: "",
            src: or,
            onError: () => {
              Zr(!0)
            }
          })
        }), (0, er.jsx)("span", {
          className: "MapAddPickerMapName",
          children: Wr
        })]
      })
    }

    function yr(rr) {
      var Wr;
      let {
        addedBy: or
      } = rr;
      const {
        t: mr
      } = (0, lr.v)(), xr = null === (Wr = (0, Lr.j)("players").byId[or]) || void 0 === Wr ? void 0 : Wr.name, Vr = xr ? mr("mapPick:addedBy", {
        player: (0, Gr.e)(xr, cr.gameBridge.latest("hiddenPlayerNames"))
      }) : mr("mapPick:addedTag");
      return (0, er.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, er.jsx)(Rr.e, {
          name: "plus"
        }), (0, er.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Vr
        })]
      })
    }
    var ir = or(4074),
      Pr = or(2460),
      jr = or(5728),
      rW = or(1259),
      WW = or(25);
    const oW = 4,
      mW = 1e3,
      xW = [".LobbyStatus"],
      VW = [...xW, ".ChatIconWrapper", ".ChatInputWrapper"],
      ZW = [...VW, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      dW = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      RW = [...dW, ".HotBarContainer.Touch .TouchInventoryKey"];
    const gW = "mapVoteStrip",
      XW = 8;

    function nW() {
      const rr = (0, Dr.p)();
      return 1 === rr.length && rr[0] === gW && ((0, Dr.t)(gW), !0)
    }

    function SW(rr) {
      var Wr, or, xr, Sr, Er;
      let {
        maps: Dr,
        myVoteWeight: Lr,
        votes: Cr,
        imageDir: Ar,
        mutationLabel: fr,
        className: wr,
        mapAdd: kr
      } = rr;
      const {
        t: hr
      } = (0, lr.v)(), cr = Lr > 1, Gr = (0, Xr.d)(), tr = !cr && Gr, [Ir, Hr] = (0, mr.useState)(null), ur = (0, zr.i)(Fr.d, Cr.getView()), {
        isTouchScreen: sr,
        openInGameMenuName: yr,
        openEverythingMenuName: XW,
        loadingOverlayVisible: SW
      } = (0, Kr.s)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), BW = function(rr, Wr) {
        const [or, xr] = (0, mr.useState)(null);
        return (0, mr.useLayoutEffect)((() => {
          if (!rr) return;
          const or = () => {
            const or = rr.getBoundingClientRect(),
              mr = rr => [...document.querySelectorAll(rr.join(","))].flatMap((rr => {
                const Wr = rr.getBoundingClientRect(),
                  mr = (Wr.left + Wr.right) / 2,
                  xr = (0, Pr.e)(rr) && !rr.closest(".HudPreviewStage");
                return Wr.width > 0 && Wr.height > 0 && mr > or.left && mr < or.right && xr ? [Wr] : []
              })),
              Vr = Wr && matchMedia("(orientation: portrait)").matches,
              Zr = Wr && ((0, rW.g)(window.innerWidth, window.innerHeight) || matchMedia(rW.d).matches);
            let dr = Vr ? VW : xW;
            Zr && (dr = ZW);
            let Rr = 0;
            for (const rr of mr(dr)) Rr = Math.max(Rr, rr.bottom);
            let gr = Vr && !Zr ? window.innerHeight / 2 : window.innerHeight;
            for (const rr of mr(Zr ? dW : RW)) gr = Math.min(gr, rr.top);
            const Xr = {
              top: Rr + oW,
              bottom: Math.max(Rr + oW, gr - oW)
            };
            xr((rr => (null === rr || void 0 === rr ? void 0 : rr.top) === Xr.top && rr.bottom === Xr.bottom ? rr : Xr))
          };
          let mr = 0;
          const Vr = () => {
            cancelAnimationFrame(mr), mr = requestAnimationFrame(or)
          };
          or();
          const Zr = setInterval(or, mW);
          window.addEventListener("resize", Vr);
          const dr = [(0, WW.m)(ir.c, Vr), (0, WW.m)(jr.d, Vr)];
          return () => {
            clearInterval(Zr), cancelAnimationFrame(mr), window.removeEventListener("resize", Vr);
            for (const rr of dr) rr()
          }
        }), [rr, Wr]), or
      }(Ir, sr), NW = function() {
        const rr = !1,
          [Wr, or] = (0, mr.useState)(!0 === Mr);
        return (0, mr.useEffect)((() => {
          let rr = !0;
          return (0, br.i)(ar.r, {
            maxAgeMs: vr
          }).catch((() => null)).then((Wr => {
            Mr = null !== Wr && void 0 !== Wr ? Wr : Mr, rr && or(!0 === Mr)
          })), () => {
            rr = !1
          }
        }), [rr]), Wr
      }(), UW = qr(kr, Cr, Ar, NW), zW = Jr(), DW = NW && null !== zW && (null !== UW.maps || UW.adding), pW = null !== yr || null !== XW;
      ! function(rr) {
        const Wr = (0, mr.useRef)(!1);
        (0, mr.useEffect)((() => {
          rr && !Wr.current && (Wr.current = !0, (0, Or.g)({
            id: "map_vote.add_map_shown"
          }))
        }), [rr])
      }(DW && !UW.adding && !ur.hidden && !SW && !pW);
      const KW = (0, Ur.d)(),
        LW = !sr && !ur.hidden && !pW && !KW;
      (0, Nr.b)(!0, LW, gW, !0);
      const lW = LW && !SW;
      (0, mr.useEffect)((() => {
        if (!lW) return;
        const rr = rr => {
          var Wr;
          rr.isTrusted && "mouse" === rr.pointerType && rr.target === (null === (Wr = (0, pr.Y)().gameRender()) || void 0 === Wr ? void 0 : Wr.canvas) && nW() && Cr.setHidden(!0)
        };
        return window.addEventListener("pointerdown", rr, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", rr, {
            capture: !0
          })
        }
      }), [lW, Cr]);
      const QW = tr && !SW;
      (0, mr.useEffect)((() => {
        QW && (0, nr.e)()
      }), [QW]);
      const FW = null !== (Wr = null !== (or = ur.pending) && void 0 !== or ? or : null === (xr = Dr.find((rr => rr[6]))) || void 0 === xr ? void 0 : xr[0]) && void 0 !== Wr ? Wr : null,
        aW = null !== (Sr = null === (Er = Dr.find((rr => rr[0] === FW))) || void 0 === Er ? void 0 : Er[1]) && void 0 !== Sr ? Sr : null;
      return SW ? null : ur.hidden ? (0, er.jsx)(dr.d, {
        children: (0, er.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Qr.f)((() => {
            Cr.setHidden(!1)
          }), "pointerup"),
          children: [(0, er.jsx)("span", {
            className: "MapVoteChipLabel",
            children: hr("clientGameLobby:mapVote")
          }), (0, er.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== aW && void 0 !== aW ? aW : hr("clientGameLobby:notVoted")
          }), !sr && (0, er.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [hr("clientGameLobby:voteInShop"), (0, er.jsx)(Br.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, er.jsx)(Rr.e, {
            name: "angle-up"
          })]
        })
      }) : (0, er.jsx)("div", {
        className: Vr()("MapVoteOverlay", {
          Touch: sr
        }),
        style: null === BW ? void 0 : {
          top: BW.top,
          height: BW.bottom - BW.top
        },
        children: (0, er.jsxs)("div", {
          ref: Hr,
          className: Vr()("MapVoteStrip", wr, {
            Touch: sr
          }),
          children: [(0, er.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, er.jsx)("span", {
              className: "MapVoteTitle",
              children: hr("clientGameLobby:voteTitle")
            }), (0, er.jsx)("span", {
              className: "MapVoteHint",
              children: hr("clientGameLobby:voteHint")
            }), tr && (0, er.jsx)(gr.d, {
              title: hr("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, nr.c)()
              }
            }), DW && (0, er.jsx)(Tr, {
              adding: UW.adding,
              price: zW,
              onOpen: () => {
                UW.adding || UW.pressAdd()
              }
            }), (0, er.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Qr.f)((() => {
                Cr.setHidden(!0)
              }), "pointerup"),
              children: [hr("clientGameLobby:hide"), (0, er.jsx)(Rr.e, {
                name: "angle-down"
              })]
            })]
          }), cr && (0, er.jsx)("div", {
            className: "MapVoteHyperLine",
            children: hr("hyperMapVote:yourVoteCounts")
          }), UW.pickerOpen && null !== UW.maps && (0, er.jsx)(Yr, {
            maps: UW.maps,
            imageDir: Ar,
            onPick: UW.buy,
            onBack: UW.pressBack
          }), (0, er.jsx)("div", {
            className: "MapVoteCards",
            hidden: UW.pickerOpen,
            style: {
              "--map-cards": Dr.length
            },
            children: Dr.map(((rr, Wr) => (0, er.jsx)(EW, {
              map: rr,
              chance: (0, Zr.q)(Dr, Wr),
              mine: FW === rr[0],
              onVote: rr => {
                Cr.vote(rr), nW()
              },
              showHeads: !sr,
              imageDir: Ar,
              mutationLabel: fr(rr[3]),
              addShown: NW
            }, rr[0])))
          })]
        })
      })
    }

    function EW(rr) {
      let {
        map: Wr,
        chance: or,
        mine: xr,
        onVote: Zr,
        showHeads: dr,
        imageDir: gr,
        mutationLabel: Xr,
        addShown: nr
      } = rr;
      const {
        t: Er
      } = (0, lr.v)(), [Br, Nr, Ur, , zr, , , Dr, pr, Kr] = Wr, [Lr, Fr] = (0, mr.useState)(!1);
      return (0, er.jsxs)("button", {
        type: "button",
        className: Vr()("MapVoteCard", {
          Mine: xr
        }),
        "aria-pressed": xr,
        ...(0, Qr.f)((() => {
          xr || Zr(Br)
        }), "pointerup"),
        children: [(0, er.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== pr && (0, er.jsx)(Sr.e, {
            game: {
              schematicId: pr
            }
          }), null === pr && !Lr && (0, er.jsx)("img", {
            alt: "",
            src: `/textures/games/${gr}/${Ur}`,
            onError: () => {
              Fr(!0)
            }
          }), zr && (0, er.jsx)("span", {
            className: "MapVoteCardNew",
            children: Er("clientGameLobby:new")
          }), Kr && nr && (0, er.jsx)(yr, {
            addedBy: Kr
          }), null !== Xr && (0, er.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Xr
          }), !xr && (0, er.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Er("clientGameLobby:vote")
          }), xr && (0, er.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, er.jsx)(Rr.e, {
              name: "check"
            })
          })]
        }), (0, er.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, er.jsx)("span", {
            className: "MapVoteCardName",
            children: Nr
          }), (0, er.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Dr.length, (0, er.jsx)(Rr.e, {
              name: "user"
            })]
          })]
        }), (0, er.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, er.jsx)("i", {
            style: {
              width: `${or}%`
            }
          })
        }), (0, er.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [dr && (0, er.jsx)(BW, {
            voters: Dr
          }), (0, er.jsx)("span", {
            className: "MapVoteCardChance",
            children: Er("clientGameLobby:chance", {
              percent: or
            })
          })]
        })]
      })
    }

    function BW(rr) {
      let {
        voters: Wr
      } = rr;
      const or = (0, Lr.j)("players");
      return (0, er.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Wr.slice(0, XW).map((rr => {
          var Wr;
          const mr = null === (Wr = or.byId[rr]) || void 0 === Wr ? void 0 : Wr.cosmetics;
          return mr && (0, er.jsx)(Er.e, {
            cosmetics: mr
          }, rr)
        }))
      })
    }
  },
  63952: (rr, Wr, or) => {
    or.d(Wr, {
      f: () => Sr,
      d: () => Br,
      e: () => Er
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1644),
      Zr = or(1733),
      dr = or(6268),
      Rr = or(7112),
      gr = or(3976),
      Xr = or(63960),
      nr = or(1425);

    function Sr(rr) {
      let {
        titleId: Wr,
        title: or,
        meta: mr,
        leading: Rr,
        className: Xr,
        children: Sr,
        footer: Er
      } = rr;
      return (0, nr.jsx)(dr.c, {
        close: gr.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, nr.jsxs)("section", {
          className: xr()("MatchBoard", Xr),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Wr,
          children: [(0, nr.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Rr, (0, nr.jsxs)("h2", {
              id: Wr,
              className: "SmallTextBold",
              children: [(0, nr.jsx)(Vr.e, {
                name: "list"
              }), or]
            }), (0, nr.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: mr
            }), (0, nr.jsx)(Zr.k, {
              className: "MatchBoardClose",
              onClick: gr.o
            })]
          }), (0, nr.jsx)("div", {
            className: "MatchBoardColumns",
            children: Sr
          }), Er && (0, nr.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Er
          })]
        })
      })
    }

    function Er(rr) {
      let {
        columns: Wr,
        teamStyle: or,
        rows: mr,
        getRowKey: Vr,
        renderRow: Zr,
        className: dr
      } = rr;
      return (0, nr.jsx)("div", {
        className: xr()("MatchBoardColumn", dr),
        style: or,
        children: (0, nr.jsx)(Rr.e, {
          className: xr()("MatchBoardTable", {
            Team: void 0 !== or
          }),
          columns: Wr,
          rows: mr,
          getRowKey: Vr,
          renderRow: Zr
        })
      })
    }

    function Br(rr) {
      let {
        playerId: Wr,
        name: or,
        mine: mr,
        dead: Vr,
        values: Zr,
        lead: dr,
        note: Rr,
        style: gr
      } = rr;
      return (0, nr.jsxs)("tr", {
        className: xr()({
          Mine: mr,
          Dead: Vr
        }),
        style: gr,
        children: [(0, nr.jsx)("td", {
          children: (0, nr.jsxs)("span", {
            className: "MatchBoardName",
            children: [dr, (0, nr.jsx)(Xr.e, {
              playerId: Wr
            }), (0, nr.jsx)("span", {
              className: "MatchBoardNameText",
              children: or
            }), Rr && (0, nr.jsx)("small", {
              className: "MatchBoardNote",
              children: Rr
            })]
          })
        }), Zr.map(((rr, Wr) => (0, nr.jsx)("td", {
          children: rr
        }, Wr)))]
      })
    }
  },
  64042: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1644),
      Zr = or(1425);
    const dr = 19,
      Rr = 2 * Math.PI * dr;

    function gr(rr) {
      let {
        secondsLeft: Wr,
        totalSeconds: or,
        done: mr,
        className: gr
      } = rr;
      const Xr = or > 0 ? Math.min(1, Wr / or) : 0;
      return (0, Zr.jsxs)("div", {
        className: xr()("MatchCountdownRing", gr),
        children: [(0, Zr.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Zr.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: dr
          }), (0, Zr.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: dr,
            strokeDasharray: Rr,
            strokeDashoffset: Rr * (1 - (mr ? 0 : Xr))
          })]
        }), (0, Zr.jsxs)("b", {
          className: "FullyFancyText",
          children: [mr && (0, Zr.jsx)(Vr.e, {
            name: "check"
          }), !mr && Wr]
        })]
      })
    }
  },
  64040: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => dr
    });
    var mr = or(1644),
      xr = or(64042),
      Vr = or(63960),
      Zr = or(1425);

    function dr(rr) {
      let {
        killerId: Wr,
        eyebrow: or,
        title: dr,
        detail: Rr,
        state: gr
      } = rr;
      return (0, Zr.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Wr && (0, Zr.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Zr.jsx)(Vr.e, {
            playerId: Wr
          })
        }), null === Wr && (0, Zr.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Zr.jsx)(mr.e, {
            name: "skull"
          })
        }), (0, Zr.jsxs)("div", {
          className: "MatchDeathWho",
          children: [or && (0, Zr.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: or
          }), (0, Zr.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: dr
          }), Rr && (0, Zr.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Rr
          })]
        }), (0, Zr.jsx)(xr.e, {
          secondsLeft: gr.secondsLeft,
          totalSeconds: gr.totalSeconds,
          done: gr.alive || gr.secondsLeft <= 0
        })]
      })
    }
  },
  63960: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => nr,
      h: () => Nr,
      j: () => Br,
      k: () => Sr,
      o: () => Er,
      p: () => Xr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(2376),
      dr = or(3880),
      Rr = or(1392),
      gr = or(1425);

    function Xr() {
      const rr = (0, Zr.j)("hiddenPlayerNames");
      return (0, mr.useCallback)((Wr => "" === Wr ? "" : (0, Rr.e)(Wr, rr)), [rr])
    }

    function nr(rr) {
      var Wr;
      let {
        playerId: or
      } = rr;
      const mr = null === (Wr = (0, Zr.j)("players").byId[or]) || void 0 === Wr ? void 0 : Wr.cosmetics;
      return (0, gr.jsx)(dr.e, {
        cosmetics: null !== mr && void 0 !== mr ? mr : {}
      })
    }

    function Sr() {
      return (0, Zr.h)("players", (rr => rr.localId))
    }

    function Er() {
      return (0, Zr.h)("connectedGame", (rr => rr.replay))
    }

    function Br(rr) {
      let {
        icon: Wr,
        value: or,
        label: mr,
        gold: xr = !1
      } = rr;
      return (0, gr.jsxs)("div", {
        className: "MatchStat",
        children: [(0, gr.jsxs)("b", {
          className: Vr()("FullyFancyText", {
            Gold: xr
          }),
          children: [Wr, or]
        }), (0, gr.jsx)("span", {
          className: "SmallTextBold",
          children: mr
        })]
      })
    }

    function Nr(rr) {
      let {
        children: Wr
      } = rr;
      return (0, gr.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Wr
      })
    }
  },
  64033: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr
    });
    var mr = or(68),
      xr = or(3976);

    function Vr(rr) {
      (0, mr.useEffect)((() => {
        if (!rr) return;
        const Wr = (0, xr.I)(xr.C);
        return () => {
          Wr(), (0, xr.l)()
        }
      }), [rr])
    }
  },
  64027: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      g: () => Zr
    });
    var mr = or(68);
    const xr = 3e3;

    function Vr(rr, Wr) {
      return rr >= Wr - xr
    }

    function Zr(rr, Wr) {
      var or;
      const xr = (0, mr.useRef)(performance.now()),
        Zr = (0, mr.useRef)(Wr);
      !Wr && Zr.current && (xr.current = performance.now()), Zr.current = Wr;
      const dr = (0, mr.useRef)(null);
      return rr && Vr(rr.at, xr.current) && (dr.current = {
        diedAt: xr.current,
        wire: rr.wire
      }), (null === (or = dr.current) || void 0 === or ? void 0 : or.diedAt) === xr.current ? dr.current.wire : null
    }
  },
  64002: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    var mr = or(64007);
    const xr = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function Vr(rr, Wr) {
      (0, mr.b)(null === Wr ? null : rr, Wr, xr)
    }
  },
  64007: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr
    });
    var mr = or(68),
      xr = or(37595),
      Vr = or(25),
      Zr = or(2083);

    function dr(rr, Wr, or, dr) {
      const Rr = (0, mr.useRef)(dr);
      Rr.current = dr, (0, mr.useLayoutEffect)((() => {
        if (!rr) return;
        const {
          offsetVar: Wr,
          gapRem: mr,
          find: dr,
          watch: gr
        } = or, Xr = rr => {
          const or = null === rr ? "" : `${rr}px`;
          document.body.style.getPropertyValue(Wr) !== or && (document.body.style.setProperty(Wr, or), Vr.l.Un(xr.h))
        }, nr = new ResizeObserver((() => {
          Er()
        }));
        nr.observe(rr);
        let Sr = [];
        const Er = () => {
          var Wr;
          (() => {
            const rr = [xr.k, ...void 0 === gr ? [] : [gr]].map((rr => document.querySelector(rr))).filter((rr => null !== rr));
            Sr = (0, xr.x)(nr, Sr, rr)
          })();
          const or = rr.getBoundingClientRect(),
            Vr = dr(or);
          if (null === (Wr = Rr.current) || void 0 === Wr || Wr.call(Rr, Vr ? {
              part: Vr,
              rect: or
            } : null), !Vr) return void Xr(null);
          const Er = mr * (0, Zr.getRemInPx)(),
            Br = Vr.getBoundingClientRect().top - parseFloat(getComputedStyle(Vr).marginTop);
          Xr(Math.max(Math.ceil(Er), Math.ceil(or.bottom + xr.p - Br)))
        };
        Er(), window.addEventListener("resize", Er);
        const Br = setInterval(Er, xr.e);
        return () => {
          var rr;
          clearInterval(Br), nr.disconnect(), window.removeEventListener("resize", Er), Xr(null), null === (rr = Rr.current) || void 0 === rr || rr.call(Rr, null)
        }
      }), [rr, Wr, or])
    }
  },
  64018: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr
    });
    var mr = or(68);

    function xr(rr) {
      const [Wr, or] = (0, mr.useReducer)((rr => rr + 1), 0);
      (0, mr.useEffect)((() => {
        const Wr = rr - performance.now();
        if (0 === rr || Wr <= 0) return;
        const mr = window.setTimeout(or, Math.ceil(Wr));
        return () => {
          window.clearTimeout(mr)
        }
      }), [rr, Wr])
    }
  },
  40055: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      h: () => Vr
    });
    var mr = or(68);
    class xr {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(rr) {
        if (rr !== this.value) {
          this.value = rr;
          for (const rr of this.listeners) rr()
        }
      }
      claim(rr) {
        return this.set(rr), () => {
          this.value === rr && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function Vr(rr) {
      const [Wr, or] = (0, mr.useState)((() => rr.get()));
      return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
        or(rr.get())
      })))), [rr]), Wr
    }
  },
  63943: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      g: () => Vr,
      k: () => Zr,
      o: () => mr,
      q: () => xr
    });
    const mr = "lobbyMapVote";

    function xr(rr, Wr) {
      const or = rr.reduce(((rr, Wr) => rr + Wr[5]), 0);
      return 0 === or ? 0 === rr.length ? 0 : Math.round(100 / rr.length) : Math.round(rr[Wr][5] / or * 100)
    }
    const Vr = "lobbyMapAdd",
      Zr = "lobbyMapAddShown",
      dr = "addMapToVote"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);