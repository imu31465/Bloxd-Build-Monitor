export const id = 154;
export const ids = [154];
export const modules = {
  38911: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re
    });
    var Me = Ne(1623),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1993),
      te = Ne(1989),
      le = Ne(2842),
      se = Ne(2610),
      Qe = Ne(1411);

    function xe(ee) {
      return Array.isArray(ee) ? ee.map((ee => "object" === typeof ee && "style" in ee && ee.style ? {
        ...ee,
        style: {
          ...ee.style,
          colour: void 0,
          color: void 0
        }
      } : ee)) : ee
    }

    function Re(ee) {
      var Pe, Ne;
      let {
        title: qe,
        buttonText: Re,
        onClick: Le,
        analyticsClick: me,
        touchPressOn: he,
        compact: ue = !1
      } = ee;
      return (0, Qe.jsxs)(Me.e, {
        level: 2,
        className: ye()("ShopHyperOffer", {
          Compact: ue
        }),
        "data-pad-focusable": !0,
        ...(0, Ye.getAnalyticsClickAttributes)(me),
        ...he ? (0, te.h)(Le, he) : {
          onClick: Le
        },
        children: [(0, Qe.jsx)(le.b, {
          className: "ShopHyperOfferLogo"
        }), (0, Qe.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Qe.jsx)(se.b, {
            text: null !== (Pe = xe(qe)) && void 0 !== Pe ? Pe : ""
          })
        }), !ue && void 0 !== Re && (0, Qe.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Qe.jsx)(se.b, {
            text: null !== (Ne = xe(Re)) && void 0 !== Ne ? Ne : ""
          })
        })]
      })
    }
  },
  7982: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1411);

    function te(ee) {
      let {
        columns: Pe,
        rows: Ne,
        getRowKey: qe,
        renderRow: te,
        className: le
      } = ee;
      return (0, Ye.jsxs)("table", {
        className: ye()("Table", le),
        children: [(0, Ye.jsx)("thead", {
          children: (0, Ye.jsx)("tr", {
            children: Pe.map((ee => (0, Ye.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Ye.jsx)("tbody", {
          children: Ne.map(((ee, Pe) => (0, Ye.jsx)(Me.Fragment, {
            children: te(ee, Pe)
          }, qe(ee))))
        })]
      })
    }
  },
  41820: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Qe,
      f: () => ye,
      i: () => Re,
      m: () => te,
      p: () => le,
      t: () => Le,
      w: () => se
    });
    var Me = Ne(29),
      qe = Ne(1818);
    const ye = "clientGameKillfeedChanged";
    let Ye = null;

    function te() {
      return (0, qe.f)() ? null : Ye
    }

    function le() {
      Me.l.Dx(ye)
    }

    function se(ee) {
      return Ye = ee, le(), () => {
        Ye === ee && (Ye = null, le())
      }
    }
    const Qe = "clientGameHeldItemLabelChanged";
    let xe = null;

    function Re() {
      return (0, qe.f)() ? null : xe
    }

    function Le(ee) {
      return xe = ee, Me.l.Dx(Qe), () => {
        xe === ee && (xe = null, Me.l.Dx(Qe))
      }
    }
  },
  65917: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      f: () => Ye
    });
    var Me = Ne(29),
      qe = Ne(1895);
    class ye {
      constructor(ee, Pe) {
        this.sliceEvent = ee, this.slices = Pe, this.seq = 0
      }
      get(ee) {
        return this.slices[ee]
      }
      set(ee, Pe) {
        this.slices[ee] = Pe, Me.l.Dx(this.sliceEvent(ee), Pe, !0)
      }
      entry(ee) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ee
        }
      }
    }

    function Ye(ee, Pe) {
      return (0, qe.c)(ee.sliceEvent(Pe), (() => ee.get(Pe)))
    }
  },
  65967: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(41984),
      Ye = Ne(1411);

    function te(ee) {
      let {
        place: Pe,
        hidden: Ne = !1,
        children: Me
      } = ee;
      return "OverHotbar" !== Pe ? (0, Ye.jsx)("div", {
        className: qe()("ClientGameCentreSlot", Pe, {
          Hidden: Ne
        }),
        children: Me
      }) : (0, Ye.jsx)(ye.f, {
        children: (0, Ye.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Ye.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Me
          })
        })
      })
    }
  },
  65899: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      f: () => le
    });
    var Me = Ne(65903),
      qe = Ne(46244),
      ye = Ne(29);
    const Ye = "clientGame:mapVote";
    class te {
      constructor(ee, Pe) {
        this.Dx = ee, this.api = Pe, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ee => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ee
          }), this.flush()
        }, this.addMap = (ee, Pe) => {
          this.api.sendMessageToServer(Me.f, {
            lobbyMapKey: ee,
            shownPrice: Pe
          })
        }, this.showAddMap = ee => {
          this.api.sendMessageToServer(Me.h, {
            shown: ee
          })
        }, this.setHidden = ee => {
          this.set({
            ...this.view,
            hidden: ee
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(ee) {
        const Pe = ee.map((ee => ee[0])).join("\n");
        if (Pe !== this.cardsKey) return this.cardsKey = Pe, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Ne = this.view.pending;
        if (null === Ne) return;
        const Me = ee.find((ee => ee[0] === Ne));
        (!Me || Me[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ee = this.view.pending;
        this.unsent && null !== ee && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Me.j, {
          lobbyMapKey: ee
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ee || this.set({
            ...this.view,
            pending: null
          })
        }), qe.e))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ee) {
        this.view = ee, this.Dx(ee)
      }
    }

    function le(ee) {
      return new te((ee => {
        ye.l.Dx(Ye, ee, !0)
      }), ee)
    }
  },
  65956: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => MP
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(65903),
      te = Ne(41984),
      le = Ne(1874),
      se = Ne(38911),
      Qe = Ne(2734),
      xe = Ne(2723),
      Re = Ne(7976),
      Le = Ne(1623),
      me = Ne(4205),
      he = Ne(2614),
      ue = Ne(7020),
      He = Ne(5353),
      Xe = Ne(1966),
      de = Ne(1663),
      Ve = Ne(1668),
      Fe = Ne(23),
      Se = Ne(1381),
      Ze = Ne(2705),
      je = Ne(1535),
      Ke = Ne(1989),
      ze = Ne(65899),
      We = Ne(1005),
      ke = Ne(141);
    const De = {
      [Ye.e]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: We.w
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Je(ee) {
      var Pe;
      let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : De;
      return null !== (Pe = (0, ke.e)(Ne, ee)) && void 0 !== Pe ? Pe : null
    }
    var ve = Ne(46244),
      pe = Ne(2308),
      Ae = Ne(4706);
    var ne = Ne(4217),
      Ue = Ne(2640),
      we = Ne(1775),
      Ee = Ne(1600),
      Te = Ne(4620),
      oe = Ne(1411);
    const ge = 1e4,
      Ge = 6e4;
    let re = null;

    function Be() {
      var ee, Pe;
      return null !== (ee = null === (Pe = Je(Ye.e)) || void 0 === Pe ? void 0 : Pe.price) && void 0 !== ee ? ee : null
    }

    function Ce(ee, Pe, Ne, qe) {
      const {
        t: ye
      } = (0, je.D)(), [te, le] = (0, Me.useState)(!1), [se, Qe] = (0, Me.useState)(!1), xe = qe && "open" === (null === ee || void 0 === ee ? void 0 : ee[0]) ? ee[1] : null, Re = qe && "pending" === (null === ee || void 0 === ee ? void 0 : ee[0]);
      (0, Me.useEffect)((() => {
        if (!qe) return;
        Pe.showAddMap(!0);
        const ee = setInterval((() => {
          Pe.showAddMap(!0)
        }), ge);
        return () => {
          clearInterval(ee), Pe.showAddMap(!1)
        }
      }), [qe, Pe]), (0, Me.useEffect)((() => {
        if (!se) return;
        const ee = setTimeout((() => {
          Qe(!1)
        }), ve.e);
        return () => {
          clearTimeout(ee)
        }
      }), [se, ee]);
      const Le = Re || void 0 !== ee && null !== ee && "open" !== ee[0];
      (0, Me.useEffect)((() => {
        Le && se && Qe(!1)
      }), [Le, se]), (0, Me.useEffect)((() => {
        null === xe && le(!1)
      }), [xe]);
      return {
        maps: xe,
        adding: Re || se,
        pickerOpen: te && null !== xe,
        pressAdd: () => {
          (0, pe.h)({
            id: "map_vote.add_map"
          }), le(!0)
        },
        pressBack: () => {
          (0, pe.h)({
            id: "map_vote.add_map_back"
          }), le(!1)
        },
        buy: ee => {
          const [Me, qe, te] = ee;
          (0, pe.h)({
            id: "map_vote.add_map_pick",
            value: Me
          });
          const se = function() {
            var ee, Pe;
            const Ne = null !== (ee = null === (Pe = Te.premiumCurrencyWalletStore.getState().data) || void 0 === Pe ? void 0 : Pe.balance) && void 0 !== ee ? ee : null,
              Me = Be();
            if (null === Ne || null === Me) return null;
            return Ne < Me ? "short" : "decline"
          }();
          (async function(ee, Pe, Ne) {
            const Me = Je(ee);
            return null === Me ? null : await (0, Ae.k)(Pe, Ne, Me.price, `inGameItem:${ee}`) ? Me.price : null
          })(Ye.e, ye("mapPick:confirmTitle", {
            map: qe
          }), (0, oe.jsx)(fe, {
            name: qe,
            src: `/textures/games/${Ne}/${te}`
          })).then((ee => {
            (0, pe.h)({
              id: "map_vote.add_map_confirm",
              value: null !== ee ? "buy" : null !== se && void 0 !== se ? se : "unknown"
            }), null !== ee && (le(!1), Qe(!0), Pe.addMap(Me, ee))
          }))
        }
      }
    }

    function fe(ee) {
      let {
        name: Pe,
        src: Ne
      } = ee;
      const {
        t: Me
      } = (0, je.D)();
      return (0, oe.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, oe.jsx)("img", {
          alt: "",
          src: Ne
        }), (0, oe.jsx)("div", {
          className: "MapAddConfirmName",
          children: Pe
        }), (0, oe.jsx)("div", {
          className: "MapAddConfirmText",
          children: Me("mapPick:confirmText")
        })]
      })
    }

    function Ie(ee) {
      let {
        price: Pe
      } = ee;
      return (0, oe.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, oe.jsx)(ne.h, {}), Pe]
      })
    }

    function ie(ee) {
      let {
        adding: Pe,
        price: Ne,
        onOpen: Me
      } = ee;
      const {
        t: qe
      } = (0, je.D)();
      return (0, oe.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: Pe,
        ...(0, Ke.h)(Me, "pointerup"),
        children: [(0, oe.jsx)(le.b, {
          name: "plus"
        }), qe(Pe ? "mapPick:adding" : "mapPick:addMapShort"), !Pe && (0, oe.jsx)(Ie, {
          price: Ne
        })]
      })
    }

    function Oe(ee) {
      let {
        maps: Pe,
        imageDir: Ne,
        onPick: Me,
        onBack: qe
      } = ee;
      const {
        t: ye
      } = (0, je.D)();
      return (0, oe.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, oe.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, oe.jsx)("span", {
            className: "MapVoteTitle",
            children: ye("mapPick:pickTitle")
          }), (0, oe.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Ke.h)(qe, "pointerup"),
            children: [(0, oe.jsx)(le.b, {
              name: "arrow-left"
            }), ye("mapPick:back")]
          })]
        }), (0, oe.jsx)("div", {
          className: "MapAddPickerMaps",
          children: Pe.map((ee => {
            const [Pe, qe, ye] = ee;
            return (0, oe.jsx)(ce, {
              name: qe,
              src: `/textures/games/${Ne}/${ye}`,
              onPick: () => {
                Me(ee)
              }
            }, Pe)
          }))
        })]
      })
    }

    function ce(ee) {
      let {
        name: Pe,
        src: Ne,
        onPick: qe
      } = ee;
      const [ye, Ye] = (0, Me.useState)(!1);
      return (0, oe.jsxs)(Le.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Ke.h)(qe, "pointerup"),
        children: [(0, oe.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !ye && (0, oe.jsx)("img", {
            alt: "",
            src: Ne,
            onError: () => {
              Ye(!0)
            }
          })
        }), (0, oe.jsx)("span", {
          className: "MapAddPickerMapName",
          children: Pe
        })]
      })
    }

    function ae(ee) {
      var Pe;
      let {
        addedBy: Ne
      } = ee;
      const {
        t: Me
      } = (0, je.D)(), qe = null === (Pe = (0, Ze.m)("players").byId[Ne]) || void 0 === Pe ? void 0 : Pe.name, ye = qe ? Me("mapPick:addedBy", {
        player: (0, Ee.g)(qe, Ue.gameBridge.latest("hiddenPlayerNames"))
      }) : Me("mapPick:addedTag");
      return (0, oe.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, oe.jsx)(le.b, {
          name: "plus"
        }), (0, oe.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: ye
        })]
      })
    }
    var be = Ne(65950);
    const eP = "mapVoteStrip",
      PP = 8;

    function NP() {
      const ee = (0, de.v)();
      return 1 === ee.length && ee[0] === eP && ((0, de.w)(eP), !0)
    }

    function MP(ee) {
      var Pe, Ne, qe, Re, me;
      let {
        maps: de,
        myVoteWeight: Ze,
        votes: ke,
        imageDir: De,
        mutationLabel: Je,
        className: ve,
        mapAdd: Ae
      } = ee;
      const {
        t: ne
      } = (0, je.D)(), Ue = Ze > 1, Ee = (0, Qe.e)(), Te = !Ue && Ee, [ge, fe] = (0, Me.useState)(null), Ie = (0, Xe.k)(ze.e, ke.getView()), {
        isTouchScreen: ce,
        loadingOverlayVisible: ae
      } = (0, Fe.m)(["isTouchScreen", "loadingOverlayVisible"]), PP = (0, Se.n)().length > 0, MP = (0, be.g)(ge, ce), yP = function() {
        const ee = !1,
          [Pe, Ne] = (0, Me.useState)(!0 === re);
        return (0, Me.useEffect)((() => {
          let ee = !0;
          return (0, we.m)(We.w, {
            maxAgeMs: Ge
          }).catch((() => null)).then((Pe => {
            re = null !== Pe && void 0 !== Pe ? Pe : re, ee && Ne(!0 === re)
          })), () => {
            ee = !1
          }
        }), [ee]), Pe
      }(), YP = Ce(Ae, ke, De, yP), tP = Be(), lP = yP && null !== tP && (null !== YP.maps || YP.adding);
      ! function(ee) {
        const Pe = (0, Me.useRef)(!1);
        (0, Me.useEffect)((() => {
          ee && !Pe.current && (Pe.current = !0, (0, pe.h)({
            id: "map_vote.add_map_shown"
          }))
        }), [ee])
      }(lP && !YP.adding && !Ie.hidden && !ae && !PP);
      const sP = (0, He.b)(),
        QP = !ce && !Ie.hidden && !PP && !sP;
      (0, ue.e)(!0, QP, eP, !0);
      const xP = QP && !ae;
      (0, Me.useEffect)((() => {
        if (!xP) return;
        const ee = ee => {
          var Pe;
          ee.isTrusted && "mouse" === ee.pointerType && ee.target === (null === (Pe = (0, Ve.eb)().gameRender()) || void 0 === Pe ? void 0 : Pe.canvas) && NP() && ke.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ee, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ee, {
            capture: !0
          })
        }
      }), [xP, ke]);
      const RP = Te && !ae;
      (0, Me.useEffect)((() => {
        RP && (0, xe.d)()
      }), [RP]);
      const LP = null !== (Pe = null !== (Ne = Ie.pending) && void 0 !== Ne ? Ne : null === (qe = de.find((ee => ee[6]))) || void 0 === qe ? void 0 : qe[0]) && void 0 !== Pe ? Pe : null,
        mP = null !== (Re = null === (me = de.find((ee => ee[0] === LP))) || void 0 === me ? void 0 : me[1]) && void 0 !== Re ? Re : null;
      return ae ? null : Ie.hidden ? (0, oe.jsx)(te.f, {
        children: (0, oe.jsxs)(Le.e, {
          as: "button",
          level: 3,
          surface: "hud",
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Ke.h)((() => {
            ke.setHidden(!1)
          }), "pointerup"),
          children: [(0, oe.jsx)("span", {
            className: "MapVoteChipLabel",
            children: ne("clientGameLobby:mapVote")
          }), (0, oe.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== mP && void 0 !== mP ? mP : ne("clientGameLobby:notVoted")
          }), !ce && (0, oe.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [ne("clientGameLobby:voteInShop"), (0, oe.jsx)(he.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, oe.jsx)(le.b, {
            name: "angle-up"
          })]
        })
      }) : (0, oe.jsx)("div", {
        className: ye()("MapVoteOverlay", {
          Touch: ce
        }),
        style: null === MP ? void 0 : {
          top: MP.top,
          height: MP.bottom - MP.top
        },
        children: (0, oe.jsxs)(Le.e, {
          level: 3,
          surface: "hud",
          ref: fe,
          className: ye()("MapVoteStrip", ve, {
            Touch: ce
          }),
          children: [(0, oe.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, oe.jsx)("span", {
              className: "MapVoteTitle",
              children: ne("clientGameLobby:voteTitle")
            }), (0, oe.jsx)("span", {
              className: "MapVoteHint",
              children: ne("clientGameLobby:voteHint")
            }), Te && (0, oe.jsx)(se.c, {
              title: ne("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, xe.c)("voteStrip")
              }
            }), lP && (0, oe.jsx)(ie, {
              adding: YP.adding,
              price: tP,
              onOpen: () => {
                YP.adding || YP.pressAdd()
              }
            }), (0, oe.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Ke.h)((() => {
                ke.setHidden(!0)
              }), "pointerup"),
              children: [ne("clientGameLobby:hide"), (0, oe.jsx)(le.b, {
                name: "angle-down"
              })]
            })]
          }), Ue && (0, oe.jsx)("div", {
            className: "MapVoteHyperLine",
            children: ne("hyperMapVote:yourVoteCounts")
          }), YP.pickerOpen && null !== YP.maps && (0, oe.jsx)(Oe, {
            maps: YP.maps,
            imageDir: De,
            onPick: YP.buy,
            onBack: YP.pressBack
          }), (0, oe.jsx)("div", {
            className: "MapVoteCards",
            hidden: YP.pickerOpen,
            style: {
              "--map-cards": de.length
            },
            children: de.map(((ee, Pe) => (0, oe.jsx)(qP, {
              map: ee,
              chance: (0, Ye.m)(de, Pe),
              mine: LP === ee[0],
              onVote: ee => {
                ke.vote(ee), NP()
              },
              showHeads: !ce,
              imageDir: De,
              mutationLabel: Je(ee[3]),
              addShown: yP
            }, ee[0])))
          })]
        })
      })
    }

    function qP(ee) {
      let {
        map: Pe,
        chance: Ne,
        mine: qe,
        onVote: Ye,
        showHeads: te,
        imageDir: se,
        mutationLabel: Qe,
        addShown: xe
      } = ee;
      const {
        t: me
      } = (0, je.D)(), [he, ue, He, , Xe, , , de, Ve, Fe] = Pe, [Se, Ze] = (0, Me.useState)(!1);
      return (0, oe.jsxs)(Le.e, {
        as: "button",
        level: 2,
        surface: "tint",
        type: "button",
        className: ye()("MapVoteCard", {
          Mine: qe
        }),
        "aria-pressed": qe,
        ...(0, Ke.h)((() => {
          qe || Ye(he)
        }), "pointerup"),
        children: [(0, oe.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== Ve && (0, oe.jsx)(Re.d, {
            game: {
              schematicId: Ve
            }
          }), null === Ve && !Se && (0, oe.jsx)("img", {
            alt: "",
            src: `/textures/games/${se}/${He}`,
            onError: () => {
              Ze(!0)
            }
          }), Xe && (0, oe.jsx)("span", {
            className: "MapVoteCardNew",
            children: me("clientGameLobby:new")
          }), Fe && xe && (0, oe.jsx)(ae, {
            addedBy: Fe
          }), null !== Qe && (0, oe.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Qe
          }), !qe && (0, oe.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: me("clientGameLobby:vote")
          }), qe && (0, oe.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, oe.jsx)(le.b, {
              name: "check"
            })
          })]
        }), (0, oe.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, oe.jsx)("span", {
            className: "MapVoteCardName",
            children: ue
          }), (0, oe.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [de.length, (0, oe.jsx)(le.b, {
              name: "user"
            })]
          })]
        }), (0, oe.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, oe.jsx)("i", {
            style: {
              width: `${Ne}%`
            }
          })
        }), (0, oe.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [te && (0, oe.jsx)(yP, {
            voters: de
          }), (0, oe.jsx)("span", {
            className: "MapVoteCardChance",
            children: me("clientGameLobby:chance", {
              percent: Ne
            })
          })]
        })]
      })
    }

    function yP(ee) {
      let {
        voters: Pe
      } = ee;
      const Ne = (0, Ze.m)("players");
      return (0, oe.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Pe.slice(0, PP).map((ee => {
          var Pe;
          const Me = null === (Pe = Ne.byId[ee]) || void 0 === Pe ? void 0 : Pe.cosmetics;
          return Me && (0, oe.jsx)(me.e, {
            cosmetics: Me
          }, ee)
        }))
      })
    }
  },
  65905: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      h: () => Le,
      c: () => he,
      e: () => me
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1874),
      Ye = Ne(1623),
      te = Ne(1974),
      le = Ne(7031),
      se = Ne(7982),
      Qe = Ne(4286),
      xe = Ne(65913),
      Re = Ne(1411);

    function Le(ee) {
      let {
        titleId: Pe,
        title: Ne,
        meta: Me,
        leading: se,
        className: xe,
        children: Le,
        footer: me
      } = ee;
      return (0, Re.jsx)(le.c, {
        close: Qe.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Re.jsxs)(Ye.e, {
          as: "section",
          level: 3,
          surface: "page",
          className: qe()("MatchBoard", xe),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Pe,
          children: [(0, Re.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [se, (0, Re.jsxs)("h2", {
              id: Pe,
              className: "SmallTextBold",
              children: [(0, Re.jsx)(ye.b, {
                name: "list"
              }), Ne]
            }), (0, Re.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Me
            }), (0, Re.jsx)(te.l, {
              className: "MatchBoardClose",
              onClick: Qe.o
            })]
          }), (0, Re.jsx)("div", {
            className: "MatchBoardColumns",
            children: Le
          }), me && (0, Re.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: me
          })]
        })
      })
    }

    function me(ee) {
      let {
        columns: Pe,
        teamStyle: Ne,
        rows: Me,
        getRowKey: ye,
        renderRow: te,
        className: le,
        card: Qe = !1
      } = ee;
      const xe = (0, Re.jsx)(se.b, {
        className: qe()("MatchBoardTable", {
          Team: void 0 !== Ne
        }),
        columns: Pe,
        rows: Me,
        getRowKey: ye,
        renderRow: te
      });
      return Qe ? (0, Re.jsx)(Ye.e, {
        level: 2,
        surface: "content",
        className: qe()("MatchBoardColumn", le),
        style: Ne,
        children: xe
      }) : (0, Re.jsx)("div", {
        className: qe()("MatchBoardColumn", le),
        style: Ne,
        children: xe
      })
    }

    function he(ee) {
      let {
        playerId: Pe,
        name: Ne,
        mine: Me,
        dead: ye,
        values: Ye,
        lead: te,
        note: le,
        style: se
      } = ee;
      return (0, Re.jsxs)("tr", {
        className: qe()({
          Mine: Me,
          Dead: ye
        }),
        style: se,
        children: [(0, Re.jsx)("td", {
          children: (0, Re.jsxs)("span", {
            className: "MatchBoardName",
            children: [te, (0, Re.jsx)(xe.b, {
              playerId: Pe
            }), (0, Re.jsx)("span", {
              className: "MatchBoardNameText",
              children: Ne
            }), le && (0, Re.jsx)("small", {
              className: "MatchBoardNote",
              children: le
            })]
          })
        }), Ye.map(((ee, Pe) => (0, Re.jsx)("td", {
          children: ee
        }, Pe)))]
      })
    }
  },
  66e3: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => se
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1874),
      Ye = Ne(1411);
    const te = 19,
      le = 2 * Math.PI * te;

    function se(ee) {
      let {
        secondsLeft: Pe,
        totalSeconds: Ne,
        done: Me,
        className: se
      } = ee;
      const Qe = Ne > 0 ? Math.min(1, Pe / Ne) : 0;
      return (0, Ye.jsxs)("div", {
        className: qe()("MatchCountdownRing", se),
        children: [(0, Ye.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Ye.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: te
          }), (0, Ye.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: te,
            strokeDasharray: le,
            strokeDashoffset: le * (1 - (Me ? 0 : Qe))
          })]
        }), (0, Ye.jsxs)("b", {
          className: "FullyFancyText",
          children: [Me && (0, Ye.jsx)(ye.b, {
            name: "check"
          }), !Me && Pe]
        })]
      })
    }
  },
  65993: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le
    });
    var Me = Ne(1874),
      qe = Ne(1623),
      ye = Ne(66e3),
      Ye = Ne(65913),
      te = Ne(1411);

    function le(ee) {
      let {
        killerId: Pe,
        eyebrow: Ne,
        title: le,
        detail: se,
        state: Qe
      } = ee;
      return (0, te.jsxs)(qe.e, {
        level: 3,
        surface: "panel",
        className: "MatchDeathKiller",
        children: [null !== Pe && (0, te.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, te.jsx)(Ye.b, {
            playerId: Pe
          })
        }), null === Pe && (0, te.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, te.jsx)(Me.b, {
            name: "skull"
          })
        }), (0, te.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Ne && (0, te.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Ne
          }), (0, te.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: le
          }), se && (0, te.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: se
          })]
        }), (0, te.jsx)(ye.d, {
          secondsLeft: Qe.secondsLeft,
          totalSeconds: Qe.totalSeconds,
          done: Qe.alive || Qe.secondsLeft <= 0
        })]
      })
    }
  },
  65988: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye
    });
    var Me = Ne(64),
      qe = Ne(4286);

    function ye(ee) {
      (0, Me.useEffect)((() => {
        if (!ee) return;
        const Pe = (0, qe.J)(qe.B);
        return () => {
          Pe(), (0, qe.n)()
        }
      }), [ee])
    }
  },
  65979: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      f: () => Ye
    });
    var Me = Ne(64);
    const qe = 3e3;

    function ye(ee, Pe) {
      return ee >= Pe - qe
    }

    function Ye(ee, Pe) {
      var Ne;
      const qe = (0, Me.useRef)(performance.now()),
        Ye = (0, Me.useRef)(Pe);
      !Pe && Ye.current && (qe.current = performance.now()), Ye.current = Pe;
      const te = (0, Me.useRef)(null);
      return ee && ye(ee.at, qe.current) && (te.current = {
        diedAt: qe.current,
        wire: ee.wire
      }), (null === (Ne = te.current) || void 0 === Ne ? void 0 : Ne.diedAt) === qe.current ? te.current.wire : null
    }
  },
  65964: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye
    });
    var Me = Ne(65944);
    const qe = {
      offsetVar: "--clientGameKillfeedOffset",
      gapRem: .3,
      find: () => document.querySelector(".InGameUi .Killfeed")
    };

    function ye(ee, Pe) {
      (0, Me.b)(null === Pe ? null : ee, Pe, qe)
    }
  },
  65973: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(64);

    function qe(ee) {
      const [Pe, Ne] = (0, Me.useReducer)((ee => ee + 1), 0);
      (0, Me.useEffect)((() => {
        const Pe = ee - performance.now();
        if (0 === ee || Pe <= 0) return;
        const Me = window.setTimeout(Ne, Math.ceil(Pe));
        return () => {
          window.clearTimeout(Me)
        }
      }), [ee, Pe])
    }
  },
  65903: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      f: () => ye,
      h: () => Ye,
      j: () => Me,
      m: () => qe
    });
    const Me = "lobbyMapVote";

    function qe(ee, Pe) {
      const Ne = ee.reduce(((ee, Pe) => ee + Pe[5]), 0);
      return 0 === Ne ? 0 === ee.length ? 0 : Math.round(100 / ee.length) : Math.round(ee[Pe][5] / Ne * 100)
    }
    const ye = "lobbyMapAdd",
      Ye = "lobbyMapAddShown",
      te = "addMapToVote"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);