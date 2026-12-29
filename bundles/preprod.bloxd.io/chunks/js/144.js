export const id = 144;
export const ids = [144];
export const modules = {
  8708: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1917),
      wk = Ck(2019),
      ik = Ck(5812),
      Gk = Ck(814),
      Vk = Ck(5784),
      Yk = Ck(7178),
      dk = Ck(1402);

    function uk(kk) {
      let {
        game: ek,
        defer: Ck = !1
      } = kk;
      const Xk = (0, Gk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uk = (0, Vk.g)(ek, Xk),
        Kk = (0, ik.e)(uk, {
          defer: Ck
        }),
        Qk = void 0 !== Kk.blurhash;
      return (0, dk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Kk.isLoading && !Qk && (0, dk.jsx)(wk.b, {
          loaderType: "Secondary"
        }), !Kk.failed && (null !== Kk.src || Qk) && (0, dk.jsx)("div", {
          className: Sk()("SchematicImage", Yk.j, {
            SchematicImageFadeIn: Kk.fadeIn && !Qk
          }),
          style: (0, Yk.h)(Kk),
          children: (0, dk.jsx)(Yk.d, {
            image: Kk
          })
        }), Kk.failed && (0, dk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dk.jsx)(Tk.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40114: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => uk
    });
    var Xk = Ck(1579),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(2043),
      ik = Ck(2036),
      Gk = Ck(2959),
      Vk = Ck(2721),
      Yk = Ck(1402);

    function dk(kk) {
      return Array.isArray(kk) ? kk.map((kk => "object" === typeof kk && "style" in kk && kk.style ? {
        ...kk,
        style: {
          ...kk.style,
          colour: void 0,
          color: void 0
        }
      } : kk)) : kk
    }

    function uk(kk) {
      var ek, Ck;
      let {
        title: Sk,
        buttonText: uk,
        onClick: Kk,
        analyticsClick: Qk,
        touchPressOn: Jk,
        compact: Pk = !1
      } = kk;
      return (0, Yk.jsxs)(Xk.e, {
        level: 2,
        className: Tk()("ShopHyperOffer", {
          Compact: Pk
        }),
        "data-pad-focusable": !0,
        ...(0, wk.getAnalyticsClickAttributes)(Qk),
        ...Jk ? (0, ik.f)(Kk, Jk) : {
          onClick: Kk
        },
        children: [(0, Yk.jsx)(Gk.d, {
          className: "ShopHyperOfferLogo"
        }), (0, Yk.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Yk.jsx)(Vk.c, {
            text: null !== (ek = dk(Sk)) && void 0 !== ek ? ek : ""
          })
        }), !Pk && void 0 !== uk && (0, Yk.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Yk.jsx)(Vk.c, {
            text: null !== (Ck = dk(uk)) && void 0 !== Ck ? Ck : ""
          })
        })]
      })
    }
  },
  8715: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1402);

    function ik(kk) {
      let {
        columns: ek,
        rows: Ck,
        getRowKey: Sk,
        renderRow: ik,
        className: Gk,
        style: Vk
      } = kk;
      return (0, wk.jsxs)("table", {
        className: Tk()("Table", Gk),
        style: Vk,
        children: [(0, wk.jsx)("thead", {
          children: (0, wk.jsx)("tr", {
            children: ek.map((kk => (0, wk.jsx)("th", {
              children: kk.header
            }, kk.key)))
          })
        }), (0, wk.jsx)("tbody", {
          children: Ck.map(((kk, ek) => (0, wk.jsx)(Xk.Fragment, {
            children: ik(kk, ek)
          }, Sk(kk))))
        })]
      })
    }
  },
  42994: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      f: () => Qk,
      j: () => Tk,
      k: () => Pk,
      l: () => ik,
      n: () => uk,
      p: () => Gk,
      s: () => xk,
      u: () => Vk,
      v: () => Kk
    });
    var Xk = Ck(26),
      Sk = Ck(1808);
    const Tk = "clientGameKillfeedChanged";
    let wk = null;

    function ik() {
      return (0, Sk.d)() ? null : wk
    }

    function Gk() {
      Xk.k.Xd(Tk)
    }

    function Vk(kk) {
      return wk = kk, Gk(), () => {
        wk === kk && (wk = null, Gk())
      }
    }
    const Yk = "clientGameBesideCornerChanged";
    let dk = !1;

    function uk() {
      return !(0, Sk.d)() && dk
    }

    function Kk() {
      return dk = !0, Xk.k.Xd(Yk), () => {
        dk = !1, Xk.k.Xd(Yk)
      }
    }
    const Qk = "clientGameHeldItemLabelChanged";
    let Jk = null;

    function Pk() {
      return (0, Sk.d)() ? null : Jk
    }

    function xk(kk) {
      return Jk = kk, Xk.k.Xd(Qk), () => {
        Jk === kk && (Jk = null, Xk.k.Xd(Qk))
      }
    }
  },
  66239: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      e: () => wk
    });
    var Xk = Ck(26),
      Sk = Ck(1941);
    class Tk {
      constructor(kk, ek) {
        this.sliceEvent = kk, this.slices = ek, this.seq = 0
      }
      get(kk) {
        return this.slices[kk]
      }
      set(kk, ek) {
        this.slices[kk] = ek, Xk.k.Xd(this.sliceEvent(kk), ek, !0)
      }
      entry(kk) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: kk
        }
      }
    }

    function wk(kk, ek) {
      return (0, Sk.d)(kk.sliceEvent(ek), (() => kk.get(ek)))
    }
  },
  66301: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(43062),
      wk = Ck(1402);

    function ik(kk) {
      let {
        place: ek,
        hidden: Ck = !1,
        children: Xk
      } = kk;
      return "OverHotbar" !== ek ? (0, wk.jsx)("div", {
        className: Sk()("ClientGameCentreSlot", ek, {
          Hidden: Ck
        }),
        children: Xk
      }) : (0, wk.jsx)(Tk.f, {
        children: (0, wk.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, wk.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Xk
          })
        })
      })
    }
  },
  66218: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      i: () => Gk
    });
    var Xk = Ck(66222),
      Sk = Ck(46041),
      Tk = Ck(26);
    const wk = "clientGame:mapVote";
    class ik {
      constructor(kk, ek) {
        this.Xd = kk, this.api = ek, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = kk => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: kk
          }), this.flush()
        }, this.addMap = (kk, ek) => {
          this.api.sendMessageToServer(Xk.h, {
            lobbyMapKey: kk,
            shownPrice: ek
          })
        }, this.showAddMap = kk => {
          this.api.sendMessageToServer(Xk.j, {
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
        const ek = kk.map((kk => kk[0])).join("\n");
        if (ek !== this.cardsKey) return this.cardsKey = ek, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Ck = this.view.pending;
        if (null === Ck) return;
        const Xk = kk.find((kk => kk[0] === Ck));
        (!Xk || Xk[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const kk = this.view.pending;
        this.unsent && null !== kk && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Xk.n, {
          lobbyMapKey: kk
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== kk || this.set({
            ...this.view,
            pending: null
          })
        }), Sk.c))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(kk) {
        this.view = kk, this.Xd(kk)
      }
    }

    function Gk(kk) {
      return new ik((kk => {
        Tk.k.Xd(wk, kk, !0)
      }), kk)
    }
  },
  66284: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Se
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(66222),
      ik = Ck(43062),
      Gk = Ck(1917),
      Vk = Ck(40114),
      Yk = Ck(2848),
      dk = Ck(2834),
      uk = Ck(8708),
      Kk = Ck(1579),
      Qk = Ck(4689),
      Jk = Ck(2725),
      Pk = Ck(7706),
      xk = Ck(6002),
      ck = Ck(1994),
      Ak = Ck(1627),
      yk = Ck(1635),
      Uk = Ck(21),
      Rk = Ck(1369),
      lk = Ck(2816),
      pk = Ck(1510),
      nk = Ck(2036),
      fk = Ck(66218),
      Zk = Ck(1788),
      ak = Ck(145);
    const qk = {
      [wk.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Zk.cb
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function bk(kk) {
      var ek;
      let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qk;
      return null !== (ek = (0, ak.e)(Ck, kk)) && void 0 !== ek ? ek : null
    }
    var rk = Ck(46041),
      Mk = Ck(2367),
      jk = Ck(5321);
    var Lk = Ck(4702),
      zk = Ck(2756),
      hk = Ck(1753),
      Dk = Ck(1566),
      Ek = Ck(5246),
      sk = Ck(1402);
    const Ik = 1e4,
      tk = 6e4;
    let Wk = null;

    function Hk() {
      var kk, ek;
      return null !== (kk = null === (ek = bk(wk.d)) || void 0 === ek ? void 0 : ek.price) && void 0 !== kk ? kk : null
    }

    function vk(kk, ek, Ck, Sk) {
      const {
        t: Tk
      } = (0, pk.D)(), [ik, Gk] = (0, Xk.useState)(!1), [Vk, Yk] = (0, Xk.useState)(!1), dk = Sk && "open" === (null === kk || void 0 === kk ? void 0 : kk[0]) ? kk[1] : null, uk = Sk && "pending" === (null === kk || void 0 === kk ? void 0 : kk[0]);
      (0, Xk.useEffect)((() => {
        if (!Sk) return;
        ek.showAddMap(!0);
        const kk = setInterval((() => {
          ek.showAddMap(!0)
        }), Ik);
        return () => {
          clearInterval(kk), ek.showAddMap(!1)
        }
      }), [Sk, ek]), (0, Xk.useEffect)((() => {
        if (!Vk) return;
        const kk = setTimeout((() => {
          Yk(!1)
        }), rk.c);
        return () => {
          clearTimeout(kk)
        }
      }), [Vk, kk]);
      const Kk = uk || void 0 !== kk && null !== kk && "open" !== kk[0];
      (0, Xk.useEffect)((() => {
        Kk && Vk && Yk(!1)
      }), [Kk, Vk]), (0, Xk.useEffect)((() => {
        null === dk && Gk(!1)
      }), [dk]);
      return {
        maps: dk,
        adding: uk || Vk,
        pickerOpen: ik && null !== dk,
        pressAdd: () => {
          (0, Mk.f)({
            id: "map_vote.add_map"
          }), Gk(!0)
        },
        pressBack: () => {
          (0, Mk.f)({
            id: "map_vote.add_map_back"
          }), Gk(!1)
        },
        buy: kk => {
          const [Xk, Sk, ik] = kk;
          (0, Mk.f)({
            id: "map_vote.add_map_pick",
            value: Xk
          });
          const Vk = function() {
            var kk, ek;
            const Ck = null !== (kk = null === (ek = Ek.premiumCurrencyWalletStore.getState().data) || void 0 === ek ? void 0 : ek.balance) && void 0 !== kk ? kk : null,
              Xk = Hk();
            if (null === Ck || null === Xk) return null;
            return Ck < Xk ? "short" : "decline"
          }();
          (async function(kk, ek, Ck) {
            const Xk = bk(kk);
            return null === Xk ? null : await (0, jk.l)(ek, Ck, Xk.price, `inGameItem:${kk}`) ? Xk.price : null
          })(wk.d, Tk("mapPick:confirmTitle", {
            map: Sk
          }), (0, sk.jsx)(mk, {
            name: Sk,
            src: `/textures/games/${Ck}/${ik}`
          })).then((kk => {
            (0, Mk.f)({
              id: "map_vote.add_map_confirm",
              value: null !== kk ? "buy" : null !== Vk && void 0 !== Vk ? Vk : "unknown"
            }), null !== kk && (Gk(!1), Yk(!0), ek.addMap(Xk, kk))
          }))
        }
      }
    }

    function mk(kk) {
      let {
        name: ek,
        src: Ck
      } = kk;
      const {
        t: Xk
      } = (0, pk.D)();
      return (0, sk.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, sk.jsx)("img", {
          alt: "",
          src: Ck
        }), (0, sk.jsx)("div", {
          className: "MapAddConfirmName",
          children: ek
        }), (0, sk.jsx)("div", {
          className: "MapAddConfirmText",
          children: Xk("mapPick:confirmText")
        })]
      })
    }

    function Ok(kk) {
      let {
        price: ek
      } = kk;
      return (0, sk.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, sk.jsx)(Lk.f, {}), ek]
      })
    }

    function gk(kk) {
      let {
        adding: ek,
        price: Ck,
        onOpen: Xk
      } = kk;
      const {
        t: Sk
      } = (0, pk.D)();
      return (0, sk.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: ek,
        ...(0, nk.f)(Xk, "pointerup"),
        children: [(0, sk.jsx)(Gk.c, {
          name: "plus"
        }), Sk(ek ? "mapPick:adding" : "mapPick:addMapShort"), !ek && (0, sk.jsx)(Ok, {
          price: Ck
        })]
      })
    }

    function Nk(kk) {
      let {
        maps: ek,
        imageDir: Ck,
        onPick: Xk,
        onBack: Sk
      } = kk;
      const {
        t: Tk
      } = (0, pk.D)();
      return (0, sk.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, sk.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, sk.jsx)("span", {
            className: "MapVoteTitle",
            children: Tk("mapPick:pickTitle")
          }), (0, sk.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, nk.f)(Sk, "pointerup"),
            children: [(0, sk.jsx)(Gk.c, {
              name: "arrow-left"
            }), Tk("mapPick:back")]
          })]
        }), (0, sk.jsx)("div", {
          className: "MapAddPickerMaps",
          children: ek.map((kk => {
            const [ek, Sk, Tk] = kk;
            return (0, sk.jsx)(Bk, {
              name: Sk,
              src: `/textures/games/${Ck}/${Tk}`,
              onPick: () => {
                Xk(kk)
              }
            }, ek)
          }))
        })]
      })
    }

    function Bk(kk) {
      let {
        name: ek,
        src: Ck,
        onPick: Sk
      } = kk;
      const [Tk, wk] = (0, Xk.useState)(!1);
      return (0, sk.jsxs)(Kk.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, nk.f)(Sk, "pointerup"),
        children: [(0, sk.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Tk && (0, sk.jsx)("img", {
            alt: "",
            src: Ck,
            onError: () => {
              wk(!0)
            }
          })
        }), (0, sk.jsx)("span", {
          className: "MapAddPickerMapName",
          children: ek
        })]
      })
    }

    function Fk(kk) {
      var ek;
      let {
        addedBy: Ck
      } = kk;
      const {
        t: Xk
      } = (0, pk.D)(), Sk = null === (ek = (0, lk.i)("players").byId[Ck]) || void 0 === ek ? void 0 : ek.name, Tk = Sk ? Xk("mapPick:addedBy", {
        player: (0, Dk.e)(Sk, zk.gameBridge.latest("hiddenPlayerNames"))
      }) : Xk("mapPick:addedTag");
      return (0, sk.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, sk.jsx)(Gk.c, {
          name: "plus"
        }), (0, sk.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Tk
        })]
      })
    }
    var ke = Ck(66282);
    const ee = "mapVoteStrip",
      Ce = 8;

    function Xe() {
      const kk = (0, Ak.m)();
      return 1 === kk.length && kk[0] === ee && ((0, Ak.n)(ee), !0)
    }

    function Se(kk) {
      var ek, Ck, Sk, uk, Qk;
      let {
        maps: Ak,
        myVoteWeight: lk,
        votes: ak,
        imageDir: qk,
        mutationLabel: bk,
        className: rk,
        mapAdd: jk
      } = kk;
      const {
        t: Lk
      } = (0, pk.D)(), zk = lk > 1, Dk = (0, Yk.c)(), Ek = !zk && Dk, [Ik, mk] = (0, Xk.useState)(null), Ok = (0, ck.i)(fk.e, ak.getView()), {
        isTouchScreen: Bk,
        loadingOverlayVisible: Fk
      } = (0, Uk.r)(["isTouchScreen", "loadingOverlayVisible"]), Ce = (0, Rk.m)().length > 0, Se = (0, ke.d)(Ik, Bk), Te = function() {
        const kk = !1,
          [ek, Ck] = (0, Xk.useState)(!0 === Wk);
        return (0, Xk.useEffect)((() => {
          let kk = !0;
          return (0, hk.r)(Zk.cb, {
            maxAgeMs: tk
          }).catch((() => null)).then((ek => {
            Wk = null !== ek && void 0 !== ek ? ek : Wk, kk && Ck(!0 === Wk)
          })), () => {
            kk = !1
          }
        }), [kk]), ek
      }(), we = vk(jk, ak, qk, Te), ie = Hk(), Ge = Te && null !== ie && (null !== we.maps || we.adding);
      ! function(kk) {
        const ek = (0, Xk.useRef)(!1);
        (0, Xk.useEffect)((() => {
          kk && !ek.current && (ek.current = !0, (0, Mk.f)({
            id: "map_vote.add_map_shown"
          }))
        }), [kk])
      }(Ge && !we.adding && !Ok.hidden && !Fk && !Ce);
      const Ve = (0, xk.d)(),
        Ye = !Bk && !Ok.hidden && !Ce && !Ve;
      (0, Pk.e)(!0, Ye, ee, !0);
      const de = Ye && !Fk;
      (0, Xk.useEffect)((() => {
        if (!de) return;
        const kk = kk => {
          var ek;
          kk.isTrusted && "mouse" === kk.pointerType && kk.target === (null === (ek = (0, yk.sb)().gameRender()) || void 0 === ek ? void 0 : ek.canvas) && Xe() && ak.setHidden(!0)
        };
        return window.addEventListener("pointerdown", kk, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", kk, {
            capture: !0
          })
        }
      }), [de, ak]);
      const ue = Ek && !Fk;
      (0, Xk.useEffect)((() => {
        ue && (0, dk.g)()
      }), [ue]);
      const Ke = null !== (ek = null !== (Ck = Ok.pending) && void 0 !== Ck ? Ck : null === (Sk = Ak.find((kk => kk[6]))) || void 0 === Sk ? void 0 : Sk[0]) && void 0 !== ek ? ek : null,
        Qe = null !== (uk = null === (Qk = Ak.find((kk => kk[0] === Ke))) || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== uk ? uk : null;
      return Fk ? null : Ok.hidden ? (0, sk.jsx)(ik.f, {
        children: (0, sk.jsxs)(Kk.e, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, nk.f)((() => {
            ak.setHidden(!1)
          }), "pointerup"),
          children: [(0, sk.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Lk("clientGameLobby:mapVote")
          }), (0, sk.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Qe && void 0 !== Qe ? Qe : Lk("clientGameLobby:notVoted")
          }), !Bk && (0, sk.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Lk("clientGameLobby:voteInShop"), (0, sk.jsx)(Jk.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, sk.jsx)(Gk.c, {
            name: "angle-up"
          })]
        })
      }) : (0, sk.jsx)("div", {
        className: Tk()("MapVoteOverlay", {
          Touch: Bk
        }),
        style: null === Se ? void 0 : {
          top: Se.top,
          height: Se.bottom - Se.top
        },
        children: (0, sk.jsxs)(Kk.e, {
          level: 3,
          surface: "hud",
          ref: mk,
          className: Tk()("MapVoteStrip", rk, {
            Touch: Bk
          }),
          children: [(0, sk.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, sk.jsx)("span", {
              className: "MapVoteTitle",
              children: Lk("clientGameLobby:voteTitle")
            }), (0, sk.jsx)("span", {
              className: "MapVoteHint",
              children: Lk("clientGameLobby:voteHint")
            }), Ek && (0, sk.jsx)(Vk.b, {
              title: Lk("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, dk.e)("voteStrip")
              }
            }), Ge && (0, sk.jsx)(gk, {
              adding: we.adding,
              price: ie,
              onOpen: () => {
                we.adding || we.pressAdd()
              }
            }), (0, sk.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, nk.f)((() => {
                ak.setHidden(!0)
              }), "pointerup"),
              children: [Lk("clientGameLobby:hide"), (0, sk.jsx)(Gk.c, {
                name: "angle-down"
              })]
            })]
          }), zk && (0, sk.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Lk("hyperMapVote:yourVoteCounts")
          }), we.pickerOpen && null !== we.maps && (0, sk.jsx)(Nk, {
            maps: we.maps,
            imageDir: qk,
            onPick: we.buy,
            onBack: we.pressBack
          }), (0, sk.jsx)("div", {
            className: "MapVoteCards",
            hidden: we.pickerOpen,
            style: {
              "--map-cards": Ak.length
            },
            children: Ak.map(((kk, ek) => (0, sk.jsx)(oe, {
              map: kk,
              chance: (0, wk.p)(Ak, ek),
              mine: Ke === kk[0],
              onVote: kk => {
                ak.vote(kk), Xe()
              },
              showHeads: !Bk,
              imageDir: qk,
              mutationLabel: bk(kk[3]),
              addShown: Te
            }, kk[0])))
          })]
        })
      })
    }

    function oe(kk) {
      let {
        map: ek,
        chance: Ck,
        mine: Sk,
        onVote: wk,
        showHeads: ik,
        imageDir: Vk,
        mutationLabel: Yk,
        addShown: dk
      } = kk;
      const {
        t: Qk
      } = (0, pk.D)(), [Jk, Pk, xk, , ck, , , Ak, yk, Uk] = ek, [Rk, lk] = (0, Xk.useState)(!1);
      return (0, sk.jsxs)(Kk.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: Tk()("MapVoteCard", {
          Mine: Sk
        }),
        "aria-pressed": Sk,
        ...(0, nk.f)((() => {
          Sk || wk(Jk)
        }), "pointerup"),
        children: [(0, sk.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== yk && (0, sk.jsx)(uk.e, {
            game: {
              schematicId: yk
            }
          }), null === yk && !Rk && (0, sk.jsx)("img", {
            alt: "",
            src: `/textures/games/${Vk}/${xk}`,
            onError: () => {
              lk(!0)
            }
          }), ck && (0, sk.jsx)("span", {
            className: "MapVoteCardNew",
            children: Qk("clientGameLobby:new")
          }), Uk && dk && (0, sk.jsx)(Fk, {
            addedBy: Uk
          }), null !== Yk && (0, sk.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Yk
          }), !Sk && (0, sk.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Qk("clientGameLobby:vote")
          }), Sk && (0, sk.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, sk.jsx)(Gk.c, {
              name: "check"
            })
          })]
        }), (0, sk.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, sk.jsx)("span", {
            className: "MapVoteCardName",
            children: Pk
          }), (0, sk.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Ak.length, (0, sk.jsx)(Gk.c, {
              name: "user"
            })]
          })]
        }), (0, sk.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, sk.jsx)("i", {
            style: {
              width: `${Ck}%`
            }
          })
        }), (0, sk.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [ik && (0, sk.jsx)(Te, {
            voters: Ak
          }), (0, sk.jsx)("span", {
            className: "MapVoteCardChance",
            children: Qk("clientGameLobby:chance", {
              percent: Ck
            })
          })]
        })]
      })
    }

    function Te(kk) {
      let {
        voters: ek
      } = kk;
      const Ck = (0, lk.i)("players");
      return (0, sk.jsx)("span", {
        className: "MapVoteCardHeads",
        children: ek.slice(0, Ce).map((kk => {
          var ek;
          const Xk = null === (ek = Ck.byId[kk]) || void 0 === ek ? void 0 : ek.cosmetics;
          return Xk && (0, sk.jsx)(Qk.e, {
            cosmetics: Xk
          }, kk)
        }))
      })
    }
  },
  66230: (kk, ek, Ck) => {
    Ck.d(ek, {
      k: () => Kk,
      c: () => Jk,
      g: () => Qk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1917),
      wk = Ck(1579),
      ik = Ck(2007),
      Gk = Ck(7714),
      Vk = Ck(8715),
      Yk = Ck(4791),
      dk = Ck(66235),
      uk = Ck(1402);

    function Kk(kk) {
      let {
        titleId: ek,
        title: Ck,
        meta: Xk,
        leading: Vk,
        className: dk,
        children: Kk,
        footer: Qk
      } = kk;
      return (0, uk.jsx)(Gk.e, {
        close: Yk.p,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, uk.jsxs)(wk.e, {
          as: "section",
          level: 3,
          surface: "page",
          className: Sk()("MatchBoard", dk),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ek,
          children: [(0, uk.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Vk, (0, uk.jsxs)("h2", {
              id: ek,
              className: "SmallTextBold",
              children: [(0, uk.jsx)(Tk.c, {
                name: "list"
              }), Ck]
            }), (0, uk.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Xk
            }), (0, uk.jsx)(ik.h, {
              className: "MatchBoardClose",
              onClick: Yk.p
            })]
          }), (0, uk.jsx)("div", {
            className: "MatchBoardColumns",
            children: Kk
          }), Qk && (0, uk.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Qk
          })]
        })
      })
    }

    function Qk(kk) {
      let {
        columns: ek,
        teamStyle: Ck,
        rows: Xk,
        getRowKey: Tk,
        renderRow: ik,
        className: Gk,
        card: Yk = !1
      } = kk;
      const dk = (0, uk.jsx)(Vk.d, {
        className: Sk()("MatchBoardTable", {
          Team: void 0 !== Ck
        }),
        columns: ek,
        rows: Xk,
        getRowKey: Tk,
        renderRow: ik
      });
      return Yk ? (0, uk.jsx)(wk.e, {
        level: 2,
        surface: "content",
        className: Sk()("MatchBoardColumn", Gk),
        style: Ck,
        children: dk
      }) : (0, uk.jsx)("div", {
        className: Sk()("MatchBoardColumn", Gk),
        style: Ck,
        children: dk
      })
    }

    function Jk(kk) {
      let {
        playerId: ek,
        name: Ck,
        mine: Xk,
        dead: Tk,
        values: wk,
        lead: ik,
        note: Gk,
        style: Vk
      } = kk;
      return (0, uk.jsxs)("tr", {
        className: Sk()({
          Mine: Xk,
          Dead: Tk
        }),
        style: Vk,
        children: [(0, uk.jsx)("td", {
          children: (0, uk.jsxs)("span", {
            className: "MatchBoardName",
            children: [ik, (0, uk.jsx)(dk.b, {
              playerId: ek
            }), (0, uk.jsx)("span", {
              className: "MatchBoardNameText",
              children: Ck
            }), Gk && (0, uk.jsx)("small", {
              className: "MatchBoardNote",
              children: Gk
            })]
          })
        }), wk.map(((kk, ek) => (0, uk.jsx)("td", {
          children: kk
        }, ek)))]
      })
    }
  },
  66324: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Vk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1917),
      wk = Ck(1402);
    const ik = 19,
      Gk = 2 * Math.PI * ik;

    function Vk(kk) {
      let {
        secondsLeft: ek,
        totalSeconds: Ck,
        done: Xk,
        className: Vk
      } = kk;
      const Yk = Ck > 0 ? Math.min(1, ek / Ck) : 0;
      return (0, wk.jsxs)("div", {
        className: Sk()("MatchCountdownRing", Vk),
        children: [(0, wk.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, wk.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: ik
          }), (0, wk.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: ik,
            strokeDasharray: Gk,
            strokeDashoffset: Gk * (1 - (Xk ? 0 : Yk))
          })]
        }), (0, wk.jsxs)("b", {
          className: "FullyFancyText",
          children: [Xk && (0, wk.jsx)(Tk.c, {
            name: "check"
          }), !Xk && ek]
        })]
      })
    }
  },
  66322: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk
    });
    var Xk = Ck(1917),
      Sk = Ck(1579),
      Tk = Ck(66324),
      wk = Ck(66235),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        killerId: ek,
        eyebrow: Ck,
        title: Gk,
        detail: Vk,
        state: Yk
      } = kk;
      return (0, ik.jsxs)(Sk.e, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== ek && (0, ik.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, ik.jsx)(wk.b, {
            playerId: ek
          })
        }), null === ek && (0, ik.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, ik.jsx)(Xk.c, {
            name: "skull"
          })
        }), (0, ik.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Ck && (0, ik.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Ck
          }), (0, ik.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Gk
          }), Vk && (0, ik.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Vk
          })]
        }), (0, ik.jsx)(Tk.b, {
          secondsLeft: Yk.secondsLeft,
          totalSeconds: Yk.totalSeconds,
          done: Yk.alive || Yk.secondsLeft <= 0
        })]
      })
    }
  },
  66319: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk
    });
    var Xk = Ck(62),
      Sk = Ck(4791);

    function Tk(kk) {
      (0, Xk.useEffect)((() => {
        if (!kk) return;
        const ek = (0, Sk.G)(Sk.A);
        return () => {
          ek(), (0, Sk.m)()
        }
      }), [kk])
    }
  },
  66314: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => wk
    });
    var Xk = Ck(62);
    const Sk = 3e3;

    function Tk(kk, ek) {
      return kk >= ek - Sk
    }

    function wk(kk, ek) {
      var Ck;
      const Sk = (0, Xk.useRef)(performance.now()),
        wk = (0, Xk.useRef)(ek);
      !ek && wk.current && (Sk.current = performance.now()), wk.current = ek;
      const ik = (0, Xk.useRef)(null);
      return kk && Tk(kk.at, Sk.current) && (ik.current = {
        diedAt: Sk.current,
        wire: kk.wire
      }), (null === (Ck = ik.current) || void 0 === Ck ? void 0 : Ck.diedAt) === Sk.current ? ik.current.wire : null
    }
  },
  66293: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk
    });
    var Xk = Ck(66274);
    const Sk = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function Tk(kk, ek) {
      (0, Xk.c)(null === ek ? null : kk, ek, Sk)
    }
  },
  66306: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(62);

    function Sk(kk) {
      const [ek, Ck] = (0, Xk.useReducer)((kk => kk + 1), 0);
      (0, Xk.useEffect)((() => {
        const ek = kk - performance.now();
        if (0 === kk || ek <= 0) return;
        const Xk = window.setTimeout(Ck, Math.ceil(ek));
        return () => {
          window.clearTimeout(Xk)
        }
      }), [kk, ek])
    }
  },
  66222: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      h: () => Tk,
      j: () => wk,
      n: () => Xk,
      p: () => Sk
    });
    const Xk = "lobbyMapVote";

    function Sk(kk, ek) {
      const Ck = kk.reduce(((kk, ek) => kk + ek[5]), 0);
      return 0 === Ck ? 0 === kk.length ? 0 : Math.round(100 / kk.length) : Math.round(kk[ek][5] / Ck * 100)
    }
    const Tk = "lobbyMapAdd",
      wk = "lobbyMapAddShown",
      ik = "addMapToVote"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);