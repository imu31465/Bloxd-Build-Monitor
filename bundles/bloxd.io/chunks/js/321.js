export const id = 321;
export const ids = [321];
export const modules = {
  44100: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => Pn
    });
    let tN = function(NN) {
      return NN[NN.Info = 0] = "Info", NN[NN.Own = 1] = "Own", NN[NN.Present = 2] = "Present", NN[NN.Urgent = 3] = "Urgent", NN
    }({});
    const ON = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      VN = 2.5,
      uN = 1500,
      KN = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var HN = eN(77),
      FN = eN(4036),
      fN = eN(43934),
      rN = eN(43942),
      dN = eN(1354),
      LN = eN.n(dN),
      BN = eN(40798),
      jN = eN(1441),
      TN = eN(37602),
      hN = eN(1791);

    function RN(NN, nN) {
      (0, HN.useLayoutEffect)((() => {
        if (!nN) return;
        const eN = document.documentElement.classList;
        return eN.add(NN), () => {
          eN.remove(NN)
        }
      }), [NN, nN])
    }
    var XN = eN(40824),
      YN = eN(27),
      gN = eN(40),
      JN = eN(43656);
    const iN = 180,
      wN = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function ZN(NN, nN, eN) {
      const [, , ...tN] = NN;
      return [nN, eN, ...tN]
    }

    function bN(NN, nN, eN) {
      const tN = JSON.stringify(nN.wire[1]),
        ON = NN.waiting.filter((NN => JSON.stringify(NN.wire[1]) !== tN)),
        VN = nN.wire[5],
        uN = ON.findIndex((NN => NN.wire[5] < VN)),
        KN = -1 === uN ? [...ON, nN] : [...ON.slice(0, uN), nN, ...ON.slice(uN)];
      if (KN.length > 4) {
        const NN = KN[KN.length - 1].wire[5];
        KN.splice(KN.findIndex((nN => nN.wire[5] === NN)), 1)
      }
      const {
        plate: HN
      } = NN, FN = null !== HN && HN.until > eN ? {
        ...HN,
        until: Math.max(eN, Math.min(HN.until, NN.plateShownAt + 1800))
      } : HN;
      return {
        ...NN,
        plate: FN,
        waiting: KN
      }
    }

    function GN(NN, nN) {
      let eN = NN;
      if (eN.big && nN >= eN.big.until + iN && (eN = {
          ...eN,
          big: null
        }), eN.plate && nN < eN.plate.until + iN) return eN;
      const tN = eN.waiting.filter((NN => nN - NN.at < 8e3));
      if (0 === tN.length) return null === eN.plate && 0 === eN.waiting.length ? eN : {
        ...eN,
        plate: null,
        waiting: []
      };
      const [ON, ...VN] = tN, uN = VN.length > 0 ? Math.min(ON.wire[3], 1800) : ON.wire[3];
      return {
        ...eN,
        plate: {
          ...ON,
          until: nN + uN
        },
        plateShownAt: nN,
        waiting: VN
      }
    }
    const sN = "fortsRoundChanged",
      cN = "fortsSelfChanged",
      oN = "fortsToastChanged",
      yN = "fortsMarkersChanged",
      CN = "fortsRoundEndChanged",
      MN = "fortsFrozenByChanged",
      DN = "fortsItemChanged",
      pN = "fortsBoardChanged",
      vN = "fortsIntroChanged",
      IN = ["", !1, 0, 0, []],
      SN = "snowballFortsHintsSeen";

    function kN() {
      var NN;
      return null !== (NN = gN.h.getItem(SN)) && void 0 !== NN ? NN : []
    }

    function UN(NN) {
      var nN;
      const eN = NN[1][0];
      return null !== (nN = ON.find((NN => NN === eN))) && void 0 !== nN ? nN : null
    }
    class QN {
      constructor() {
        this.round = {
          wire: ["none"],
          endsAt: 0
        }, this.self = {
          reloadEndsAt: 0,
          reloadMs: 1,
          frozenEndsAt: 0,
          frozenMs: 1,
          thawing: !1,
          protectedEndsAt: 0
        }, this.toasts = wN, this.intro = {
          map: "",
          isNew: !1,
          modifier: "",
          key: 0,
          until: 0
        }, this.markers = [], this.markersAt = 0, this.roundEnd = {
          wire: ["none"],
          key: 0,
          closesAt: 0
        }, this.frozenBy = ["", 0, 0], this.item = {
          item: "",
          charges: 0,
          endsAt: 0,
          ms: 1
        }, this.board = {
          wire: IN,
          startsAt: 0
        }, this.toastKey = 0, this.toastTimer = 0
      }
      receiveRound(NN) {
        const nN = "round" === NN[0] && "starting" !== NN[5] ? (0, JN.b)(NN[4], this.round.endsAt) : 0;
        this.round = {
          wire: NN,
          endsAt: nN
        }, "round" === NN[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === NN[0] && this.receiveBoard(IN), YN.k.dr(sN, this.round, !0)
      }
      receiveSelf(NN) {
        let [nN, eN, tN, ON, VN] = NN;
        const uN = performance.now(),
          KN = this.self.frozenEndsAt > uN;
        this.self = {
          reloadEndsAt: uN + nN,
          reloadMs: Math.max(1, eN),
          frozenEndsAt: tN > 0 ? uN + tN : 0,
          frozenMs: tN > 0 ? KN ? this.self.frozenMs : tN : 1,
          thawing: ON,
          protectedEndsAt: VN > 0 ? uN + VN : 0
        }, YN.k.dr(cN, this.self, !0)
      }
      receiveToast(NN) {
        const nN = this.unseenOnly(NN);
        nN && this.setToasts(function(NN, nN, eN, ON) {
          const VN = {
            wire: nN,
            key: eN,
            at: ON,
            until: ON + nN[3]
          };
          if ("big" === nN[0]) {
            if (nN[5] === tN.Urgent || ON - NN.lastBigAt >= 15e3) {
              const {
                big: nN
              } = NN;
              return GN({
                ...null !== nN && nN.until - ON > nN.wire[3] / 2 && nN.wire[5] !== tN.Urgent ? bN(NN, {
                  ...nN,
                  at: ON,
                  wire: ZN(nN.wire, "plate", nN.wire[1])
                }, ON) : NN,
                big: VN,
                lastBigAt: ON
              }, ON)
            }
            return GN(bN(NN, {
              ...VN,
              wire: ZN(nN, "plate", nN[1])
            }, ON), ON)
          }
          return GN(bN(NN, VN, ON), ON)
        }(this.toasts, nN, ++this.toastKey, performance.now()))
      }
      receiveIntro(NN) {
        let [nN, eN, tN, ON] = NN;
        this.intro = {
          map: nN,
          isNew: eN,
          modifier: tN,
          key: this.intro.key + 1,
          until: performance.now() + ON
        }, YN.k.dr(vN, this.intro, !0)
      }
      receiveMarkers(NN) {
        this.markers = NN, this.markersAt = performance.now(), YN.k.dr(yN, this.markers, !0)
      }
      receiveRoundEnd(NN) {
        const nN = "roundEnd" === NN[0] ? performance.now() + NN[6] : 0;
        this.roundEnd = {
          wire: NN,
          key: this.roundEnd.key + 1,
          closesAt: nN
        }, YN.k.dr(CN, this.roundEnd, !0)
      }
      receiveItem(NN) {
        let [nN, eN, tN, ON] = NN;
        this.item = {
          item: nN,
          charges: eN,
          endsAt: performance.now() + tN,
          ms: Math.max(1, ON)
        }, YN.k.dr(DN, this.item, !0)
      }
      receiveBoard(NN) {
        this.board = {
          wire: NN,
          startsAt: (0, JN.b)(NN[2], this.board.startsAt)
        }, YN.k.dr(pN, this.board, !0)
      }
      receiveFrozenBy(NN) {
        this.frozenBy = NN, YN.k.dr(MN, this.frozenBy, !0)
      }
      unseenOnly(NN) {
        const nN = UN(NN);
        return nN && kN().includes(nN) ? "warmGot" === nN ? ZN(NN, NN[0], ["warmReady"]) : null : NN
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(NN) {
        var nN;
        window.clearTimeout(this.toastTimer);
        const {
          plate: eN
        } = NN;
        eN && eN.key !== (null === (nN = this.toasts.plate) || void 0 === nN ? void 0 : nN.key) && function(NN) {
          const nN = UN(NN),
            eN = kN();
          nN && !eN.includes(nN) && gN.h.setItem(SN, [...eN, nN])
        }(eN.wire), NN !== this.toasts && (this.toasts = NN, YN.k.dr(oN, this.toasts, !0));
        const tN = function(NN) {
          const nN = [NN.big, NN.plate].filter((NN => null !== NN)).map((NN => NN.until + iN));
          return nN.length > 0 ? Math.min(...nN) : null
        }(NN);
        null !== tN && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(GN(this.toasts, performance.now()))
        }), Math.max(0, tN - performance.now())))
      }
    }
    const lN = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      xN = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      aN = {
        elfSpeed: {
          name: "snowballFortsHud:modifierElfSpeed",
          detail: "snowballFortsHud:modifierElfSpeedDetail"
        },
        moonJump: {
          name: "snowballFortsHud:modifierMoonJump",
          detail: "snowballFortsHud:modifierMoonJumpDetail"
        },
        crateParty: {
          name: "snowballFortsHud:modifierCrateParty",
          detail: "snowballFortsHud:modifierCratePartyDetail"
        }
      },
      PN = {
        snowdrift: {
          title: "snowballFortsHud:momentSnowdrift",
          detail: "snowballFortsHud:momentSnowdriftDetail"
        },
        crumble: {
          title: "snowballFortsHud:momentCrumble",
          detail: "snowballFortsHud:momentCrumbleDetail"
        },
        avalanche: {
          title: "snowballFortsHud:momentAvalanche",
          detail: "snowballFortsHud:momentAvalancheDetail"
        },
        sleighRun: {
          title: "snowballFortsHud:momentSleighRun",
          detail: "snowballFortsHud:momentSleighRunDetail"
        },
        hayDrop: {
          title: "snowballFortsHud:momentHayDrop",
          detail: "snowballFortsHud:momentHayDropDetail"
        },
        iceCracks: {
          title: "snowballFortsHud:momentIceCracks",
          detail: "snowballFortsHud:momentIceCracksDetail"
        },
        giftRun: {
          title: "snowballFortsHud:momentGiftRun",
          detail: "snowballFortsHud:momentGiftRunDetail"
        },
        sugarRush: {
          title: "snowballFortsHud:momentSugarRush",
          detail: "snowballFortsHud:momentRushDetail"
        },
        toyDelivery: {
          title: "snowballFortsHud:momentToyDelivery",
          detail: "snowballFortsHud:momentToyDeliveryDetail"
        },
        luggageDrop: {
          title: "snowballFortsHud:momentLuggageDrop",
          detail: "snowballFortsHud:momentLuggageDropDetail"
        },
        shake: {
          title: "snowballFortsHud:momentShake",
          detail: "snowballFortsHud:momentShakeDetail"
        },
        auroraRush: {
          title: "snowballFortsHud:momentAuroraRush",
          detail: "snowballFortsHud:momentRushDetail"
        },
        yetiStomp: {
          title: "snowballFortsHud:momentYetiStomp",
          detail: "snowballFortsHud:momentYetiStompDetail"
        },
        cookieDrop: {
          title: "snowballFortsHud:momentCookieDrop",
          detail: "snowballFortsHud:momentSleighRunDetail"
        },
        timber: {
          title: "snowballFortsHud:momentTimber",
          detail: "snowballFortsHud:momentTimberDetail"
        },
        mailRun: {
          title: "snowballFortsHud:momentMailRun",
          detail: "snowballFortsHud:momentMailRunDetail"
        },
        iceberg: {
          title: "snowballFortsHud:momentIceberg",
          detail: "snowballFortsHud:momentIcebergDetail"
        }
      },
      EN = {
        throw: ["snowballFortsHud:toastThrow", ""],
        blizzard: ["snowballFortsHud:toastBlizzard", "snowballFortsHud:toastBlizzardDetail"],
        suddenDeath: ["snowballFortsHud:toastSuddenDeath", "snowballFortsHud:toastSuddenDeathDetail"],
        buildHint: ["snowballFortsHud:toastBuildHint", "snowballFortsHud:toastBuildHintDetail"],
        hutThrow: ["snowballFortsHud:toastHutThrow", "snowballFortsHud:toastHutThrowDetail"],
        cantCross: ["snowballFortsHud:toastCantCross", "snowballFortsHud:toastCantCrossDetail"],
        buildOnYourSide: ["snowballFortsHud:toastBuildOnYourSide", "snowballFortsHud:toastBuildOnYourSideDetail"],
        friendFrozen: ["snowballFortsHud:toastFriendFrozen", "snowballFortsHud:toastFriendFrozenDetail"],
        warmGot: ["snowballFortsHud:toastWarmGot", "snowballFortsHud:toastWarmGotDetail"],
        fortDanger: ["snowballFortsHud:toastFortDanger", "snowballFortsHud:toastFortDangerDetail"],
        lobbyStar: ["snowballFortsHud:toastLobbyStar", "snowballFortsHud:toastLobbyStarDetail"],
        mvp: ["snowballFortsHud:toastMvp", "snowballFortsHud:toastMvpDetail"],
        teamNeedsYou: ["snowballFortsHud:toastTeamNeedsYou", "snowballFortsHud:toastTeamNeedsYouDetail"],
        warmReady: ["snowballFortsHud:toastWarmReady", "snowballFortsHud:toastInYourHotbar"],
        warmWhere: ["snowballFortsHud:toastWarmWhere", "snowballFortsHud:toastWarmWhereDetail"],
        nextRoundSoon: ["snowballFortsHud:toastNextRoundSoon", "snowballFortsHud:toastNextRoundSoonDetail"]
      },
      mN = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      WN = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function zN(NN) {
      return NN.length > 12 ? `${NN.slice(0,12)}\u2026` : NN
    }
    var qN = eN(1521);

    function AN(NN) {
      let {
        className: nN
      } = NN;
      return (0, qN.jsx)("svg", {
        className: nN,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, qN.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((NN => (0, qN.jsxs)("g", {
            transform: `rotate(${NN})`,
            children: [(0, qN.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, qN.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, qN.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, NN)))
        })
      })
    }

    function Nn(NN) {
      let {
        className: nN
      } = NN;
      return (0, qN.jsxs)("svg", {
        className: nN,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, qN.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, qN.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, qN.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, qN.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, qN.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, qN.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, qN.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function nn(NN) {
      let {
        className: nN
      } = NN;
      return (0, qN.jsxs)("svg", {
        className: nN,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, qN.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, qN.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, qN.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, qN.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function en(NN) {
      let {
        className: nN
      } = NN;
      return (0, qN.jsx)("svg", {
        className: nN,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, qN.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const tn = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      On = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      Vn = (0, HN.memo)((function(NN) {
        let {
          store: nN
        } = NN;
        const {
          t: eN
        } = (0, jN.D)(), tN = (0, hN.f)(CN, nN.roundEnd), ON = Math.max(0, Math.ceil((0, XN.h)(tN.closesAt))), VN = "roundEnd" === tN.wire[0];
        if (RN("FortsStateRoundOver", VN), !VN) return null;
        const [, uN, KN, HN, FN, fN, , rN, dN, BN] = tN.wire;
        return (0, qN.jsxs)("div", {
          className: LN()("FortsRoundEnd", `Result-${uN}`, KN && `Winner-${KN}`),
          children: [(0, qN.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, qN.jsx)("div", {
              className: "FortsRibbon",
              children: (0, qN.jsx)("span", {
                children: eN(tn[uN])
              })
            })
          }), KN && (0, qN.jsx)("div", {
            className: "FortsRoundEndSub",
            children: eN("snowballFortsHud:teamWins", {
              team: eN(lN[KN])
            })
          }), (0, qN.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, qN.jsx)(AN, {
              className: "FortsRoundEndCrest Ice"
            }), (0, qN.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, qN.jsx)("i", {
                style: {
                  width: HN / FN * 100 + "%"
                }
              }), (0, qN.jsx)("b", {
                style: {
                  left: HN / FN * 100 + "%"
                }
              })]
            }), (0, qN.jsx)(Nn, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, qN.jsx)("div", {
            className: "FortsRoundEndYou",
            children: eN("snowballFortsHud:youStats", {
              freezes: dN,
              thaws: BN
            })
          }), fN.length > 0 && (0, qN.jsx)("div", {
            className: "FortsAwards",
            children: fN.map((NN => {
              let [nN, tN, ON, VN] = NN;
              return (0, qN.jsxs)("div", {
                className: LN()("FortsAward", `Team-${VN}`),
                children: [(0, qN.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: eN(On[nN].title)
                }), (0, qN.jsx)("div", {
                  className: LN()("FortsAwardName", {
                    Long: tN.length > 14
                  }),
                  children: tN
                }), (0, qN.jsx)("div", {
                  className: "FortsAwardValue",
                  children: eN(On[nN].count, {
                    count: ON
                  })
                })]
              }, nN)
            }))
          }), (0, qN.jsxs)("div", {
            className: "FortsNextRound",
            children: [eN("snowballFortsHud:toLobby", {
              seconds: ON
            }), rN && (0, qN.jsx)("b", {
              children: eN("snowballFortsHud:nextMap", {
                map: rN
              })
            })]
          })]
        }, tN.key)
      }));
    var un = eN(21),
      Kn = eN(1729);
    const Hn = {
      gift: {
        Icon: nn,
        fill: "Gold"
      },
      crate: {
        Icon: function(NN) {
          let {
            className: nN
          } = NN;
          return (0, qN.jsxs)("svg", {
            className: nN,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, qN.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, qN.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, qN.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, qN.jsx)("rect", {
              x: "10.5",
              y: "4",
              width: "3",
              height: "16",
              fill: "#c8102e"
            })]
          })
        },
        fill: "Gold"
      },
      jingle: {
        Icon: function(NN) {
          let {
            className: nN
          } = NN;
          return (0, qN.jsxs)("svg", {
            className: nN,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, qN.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, qN.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, qN.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, qN.jsx)("path", {
              d: "M8.5 3.5 L12 1.5 L15.5 3.5",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round",
              fill: "none"
            })]
          })
        },
        fill: "Berry"
      },
      scatter: {
        Icon: function(NN) {
          let {
            className: nN
          } = NN;
          return (0, qN.jsxs)("svg", {
            className: nN,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, qN.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, qN.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, qN.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#c8102e",
              strokeWidth: "3.4",
              strokeDasharray: "2.2 2.2",
              fill: "none"
            })]
          })
        },
        fill: "Candy"
      },
      reindeer: {
        Icon: function(NN) {
          let {
            className: nN
          } = NN;
          return (0, qN.jsxs)("svg", {
            className: nN,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, qN.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, qN.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, qN.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, qN.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, qN.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, qN.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, qN.jsx)("circle", {
              cx: "13.7",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            })]
          })
        },
        fill: "Brown"
      },
      mistletoe: {
        Icon: function(NN) {
          let {
            className: nN
          } = NN;
          return (0, qN.jsxs)("svg", {
            className: nN,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, qN.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, qN.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, qN.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, qN.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, qN.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, qN.jsx)("circle", {
              cx: "14.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            })]
          })
        },
        fill: "Pine"
      },
      warm: {
        Icon: function(NN) {
          let {
            className: nN
          } = NN;
          return (0, qN.jsxs)("svg", {
            className: nN,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, qN.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, qN.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: AN,
        fill: "Ice"
      },
      snowman: {
        Icon: Nn,
        fill: "Ice"
      },
      star: {
        Icon: en,
        fill: "Pine"
      },
      wall: {
        Icon: function(NN) {
          let {
            className: nN
          } = NN;
          return (0, qN.jsxs)("svg", {
            className: nN,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, qN.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, qN.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Fn(NN) {
      let {
        icon: nN,
        className: eN
      } = NN;
      if (!nN || !(nN in Hn)) return null;
      const {
        Icon: tN,
        fill: ON
      } = Hn[nN];
      return (0, qN.jsx)("div", {
        className: `FortsBadge Fill-${ON}${eN?` ${eN}`:""}`,
        children: (0, qN.jsx)(tN, {})
      })
    }
    const fn = "snowballFortsIntroShown";

    function rn(NN) {
      var nN;
      const eN = (0, hN.f)(vN, NN.intro),
        [tN, ON] = (0, HN.useState)(null);
      (0, HN.useEffect)((() => {
        var NN;
        const nN = performance.now();
        if (eN.until <= nN) return;
        const tN = null !== (NN = gN.h.getItem(fn)) && void 0 !== NN ? NN : 0;
        gN.h.setItem(fn, tN + 1);
        const VN = tN < 3;
        ON({
          view: eN,
          card: VN,
          until: VN ? nN + 11e3 : eN.until,
          closableAt: nN + 1e3
        })
      }), [eN]);
      return {
        shown: function(NN) {
          const [, nN] = (0, HN.useState)(0);
          return (0, HN.useEffect)((() => {
            const eN = NN - performance.now();
            if (eN <= 0) return;
            const tN = window.setTimeout((() => {
              nN((NN => NN + 1))
            }), eN);
            return () => {
              window.clearTimeout(tN)
            }
          }), [NN]), NN > performance.now()
        }(null !== (nN = null === tN || void 0 === tN ? void 0 : tN.until) && void 0 !== nN ? nN : 0) ? tN : null,
        close: (0, HN.useCallback)((() => {
          ON(null)
        }), [])
      }
    }

    function dn(NN) {
      let {
        view: nN
      } = NN;
      const {
        t: eN
      } = (0, jN.D)();
      return (0, qN.jsxs)(qN.Fragment, {
        children: [nN.map, nN.isNew && (0, qN.jsx)("span", {
          className: "FortsNewMap",
          children: eN("clientGameLobby:new")
        }), nN.modifier && `${nN.map?" \xb7 ":""}${eN(aN[nN.modifier].name)}`]
      })
    }

    function Ln(NN) {
      var nN, eN;
      let {
        shown: tN,
        team: ON,
        close: VN
      } = NN;
      const {
        t: uN
      } = (0, jN.D)(), {
        isTouchScreen: KN
      } = (0, un.s)(["isTouchScreen"]), FN = (0, Kn.x)(), [fN, rN] = (0, HN.useState)(null), {
        top: dN
      } = (0, TN.s)(fN), BN = null !== (nN = null === tN || void 0 === tN ? void 0 : tN.card) && void 0 !== nN && nN;
      RN("FortsStateIntro", BN);
      const hN = null !== (eN = null === tN || void 0 === tN ? void 0 : tN.closableAt) && void 0 !== eN ? eN : 0;
      if ((0, HN.useEffect)((() => {
          if (!BN) return;
          const NN = () => {
            performance.now() >= hN && VN()
          };
          return window.addEventListener("pointerdown", NN, !0), () => {
            window.removeEventListener("pointerdown", NN, !0)
          }
        }), [BN, hN, VN]), !BN || !tN) return null;
      const XN = Boolean(tN.view.map || tN.view.modifier);
      return (0, qN.jsxs)("div", {
        ref: rN,
        className: LN()("FortsIntro", `Team-${ON}`),
        style: null === dN ? void 0 : {
          top: `max(${dN}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [XN && (0, qN.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, qN.jsx)(dn, {
            view: tN.view
          })
        }), (0, qN.jsx)("div", {
          className: "FortsIntroLead",
          children: uN("snowballFortsHud:youreOn")
        }), (0, qN.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === ON ? (0, qN.jsx)(AN, {
            className: "FortsIntroCrest"
          }) : (0, qN.jsx)(Nn, {
            className: "FortsIntroCrest"
          }), uN(lN[ON])]
        }), (0, qN.jsx)("div", {
          className: "FortsIntroGoal",
          children: uN("snowballFortsHud:introGoal")
        }), (0, qN.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, qN.jsx)(jn, {
            icon: "snowflake",
            text: uN("snowballFortsHud:stepThrow")
          }), (0, qN.jsx)(jn, {
            icon: "wall",
            text: uN("snowballFortsHud:stepBuild")
          }), (0, qN.jsx)(jn, {
            icon: "snowman",
            text: uN("snowballFortsHud:stepThaw")
          })]
        }), !FN && (0, qN.jsx)("div", {
          className: "FortsIntroClose",
          children: uN(KN ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, tN.view.key)
    }

    function Bn(NN) {
      let {
        shown: nN,
        team: eN
      } = NN;
      const {
        t: tN
      } = (0, jN.D)();
      if (!nN || nN.card) return null;
      const ON = Boolean(nN.view.map || nN.view.modifier);
      return (0, qN.jsxs)("div", {
        className: LN()("FortsTeamChip", `Team-${eN}`),
        children: ["Ice" === eN ? (0, qN.jsx)(AN, {
          className: "FortsTeamChipCrest"
        }) : (0, qN.jsx)(Nn, {
          className: "FortsTeamChipCrest"
        }), (0, qN.jsx)("b", {
          children: tN(lN[eN])
        }), ON && (0, qN.jsx)("span", {
          children: (0, qN.jsx)(dn, {
            view: nN.view
          })
        })]
      }, nN.view.key)
    }

    function jn(NN) {
      let {
        icon: nN,
        text: eN
      } = NN;
      return (0, qN.jsxs)("div", {
        className: "FortsStep",
        children: [(0, qN.jsx)(Fn, {
          icon: nN,
          className: "FortsStepBadge"
        }), (0, qN.jsx)("span", {
          children: eN
        })]
      })
    }
    var Tn = eN(43660),
      hn = eN(43668);

    function Rn(NN) {
      let {
        store: nN,
        roundOver: eN
      } = NN;
      const {
        t: tN
      } = (0, jN.D)(), {
        wire: ON,
        startsAt: VN
      } = (0, hN.f)(pN, nN.board), [uN, KN, , HN] = ON, FN = HN > 0;
      return !uN || eN && !FN ? null : (0, qN.jsx)(Tn.c, {
        status: (0, qN.jsx)(hn.j, {
          waiting: FN,
          waitingFor: HN,
          startsAt: VN,
          lead: (0, qN.jsxs)(qN.Fragment, {
            children: [uN, KN && (0, qN.jsx)("span", {
              className: "FortsNewMap",
              children: tN("clientGameLobby:new")
            })]
          })
        }),
        cards: null
      })
    }

    function Xn(NN) {
      let {
        store: nN
      } = NN;
      const {
        t: eN
      } = (0, jN.D)(), tN = (0, hN.f)(pN, nN.board).wire[4];
      return 0 === tN.length ? null : (0, qN.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, qN.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, qN.jsx)(en, {
            className: "FortsStarBoardIcon"
          }), eN("snowballFortsHud:starBoard")]
        }), tN.map(((NN, nN) => {
          let [eN, tN] = NN;
          return (0, qN.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, qN.jsx)("b", {
              children: nN + 1
            }), (0, qN.jsx)("span", {
              children: eN
            }), (0, qN.jsxs)("em", {
              children: ["\u2b50 ", tN]
            })]
          }, eN)
        })), (0, qN.jsx)("div", {
          className: "FortsStarBoardHint",
          children: eN("snowballFortsHud:starBoardHint")
        })]
      })
    }
    const Yn = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function gn(NN) {
      let {
        store: nN
      } = NN;
      const {
        t: eN
      } = (0, jN.D)(), tN = (0, hN.f)(DN, nN.item), ON = (0, XN.h)(tN.endsAt);
      if (!tN.item || ON <= 0) return null;
      const VN = KN[tN.item];
      return (0, qN.jsxs)("div", {
        className: LN()("FortsItemChip", `Item-${tN.item}`),
        children: [(0, qN.jsx)(Fn, {
          icon: tN.item,
          className: "FortsItemBadge"
        }), (0, qN.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, qN.jsxs)("div", {
            className: "FortsItemName",
            children: [eN(xN[tN.item]), VN > 0 && (0, qN.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: VN
              }, ((NN, nN) => (0, qN.jsx)("i", {
                className: LN()({
                  Spent: nN >= tN.charges
                })
              }, nN)))
            })]
          }), (0, qN.jsx)("div", {
            className: "FortsItemHint",
            children: eN(Yn[tN.item])
          }), (0, qN.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, qN.jsx)("i", {
              style: {
                animationDuration: `${tN.ms}ms`,
                animationDelay: `${Math.round(1e3*ON-tN.ms)}ms`
              }
            })
          })]
        })]
      }, `${tN.item}${tN.endsAt}`)
    }
    const Jn = (0, HN.forwardRef)((function(NN, nN) {
        let {
          item: eN
        } = NN;
        const {
          t: tN
        } = (0, jN.D)(), {
          Icon: ON,
          fill: VN
        } = Hn[eN && eN in Hn ? eN : "crate"];
        return (0, qN.jsxs)("div", {
          ref: nN,
          className: "FortsMarker Kind-crate",
          children: [(0, qN.jsx)("div", {
            className: `FortsCrateBadge Fill-${VN}`,
            children: (0, qN.jsx)(ON, {
              className: "FortsMarkerIcon"
            })
          }), (0, qN.jsx)("span", {
            children: tN(eN && eN in xN ? xN[eN] : "snowballFortsHud:grab")
          })]
        })
      })),
      wn = "--fortsTopBarBottom",
      Zn = 2 * Math.PI * 15;

    function bn(NN) {
      let {
        store: nN,
        reticle: eN,
        markers: tN
      } = NN;
      const ON = (0, hN.f)(sN, nN.round),
        VN = (0, hN.f)(cN, nN.self),
        uN = (0, hN.f)(oN, nN.toasts),
        KN = (0, hN.f)(yN, nN.markers),
        HN = (0, hN.f)(MN, nN.frozenBy),
        FN = "roundEnd" === (0, hN.f)(CN, nN.roundEnd).wire[0],
        fN = "round" === ON.wire[0] ? ON.wire[1] : null,
        rN = rn(nN);
      return (0, qN.jsxs)(qN.Fragment, {
        children: [(0, qN.jsx)(Cn, {
          wire: KN,
          markers: tN
        }), (0, qN.jsx)(yn, {
          self: VN,
          frozenByName: HN[0],
          markers: tN
        }), (0, qN.jsx)(cn, {
          reticle: eN
        }), fN && (0, qN.jsx)(Ln, {
          shown: rN.shown,
          team: fN,
          close: rN.close
        }), (0, qN.jsx)(Vn, {
          store: nN
        }), (0, qN.jsx)(Mn, {
          toast: uN.big,
          className: "FortsBig"
        }), !FN && (0, qN.jsx)(Gn, {
          round: ON,
          markers: tN,
          intro: rN.shown
        }), !fN && (0, qN.jsx)(Rn, {
          store: nN,
          roundOver: FN
        }), !fN && !FN && (0, qN.jsx)(Xn, {
          store: nN
        }), (0, qN.jsxs)(BN.g, {
          children: [(0, qN.jsx)(gn, {
            store: nN
          }), (0, qN.jsx)(Mn, {
            toast: uN.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Gn = (0, HN.memo)((function(NN) {
      let {
        round: nN,
        markers: eN,
        intro: tN
      } = NN;
      const {
        t: ON
      } = (0, jN.D)(), [VN, uN] = (0, HN.useState)(null), {
        top: KN
      } = (0, TN.s)(VN), FN = "round" === nN.wire[0] ? nN.wire[5] : null;
      if ((0, HN.useLayoutEffect)((() => {
          if (!VN) return;
          const NN = VN.querySelector(".FortsClock"),
            nN = () => {
              var nN, tN;
              const ON = (null !== NN && void 0 !== NN ? NN : VN).getBoundingClientRect().bottom;
              eN.setTopBarBottom(ON), eN.refreshRootFont();
              const uN = null !== (nN = null === (tN = VN.offsetParent) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== nN ? nN : 0;
              document.documentElement.style.setProperty(wn, `${Math.ceil(ON-uN)}px`)
            };
          nN();
          const tN = new ResizeObserver(nN);
          return tN.observe(VN), null === NN || void 0 === NN || NN.addEventListener("transitionend", nN), NN && tN.observe(NN), () => {
            tN.disconnect(), null === NN || void 0 === NN || NN.removeEventListener("transitionend", nN), eN.setTopBarBottom(0), document.documentElement.style.removeProperty(wn)
          }
        }), [VN, KN, FN, eN]), "round" !== nN.wire[0]) return null;
      const [, fN, rN, dN, , BN] = nN.wire, hN = rN / dN * 100;
      return (0, qN.jsxs)("div", {
        ref: uN,
        className: LN()("FortsTopBar", `You-${fN}`, `Phase-${BN}`),
        style: null === KN ? void 0 : {
          top: KN
        },
        children: [(0, qN.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, qN.jsx)(AN, {
            className: "FortsCrestIcon"
          }), (0, qN.jsx)("span", {
            children: ON("snowballFortsHud:ice")
          }), "Ice" === fN && (0, qN.jsx)("em", {
            children: ON("snowballFortsHud:you")
          })]
        }), (0, qN.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, qN.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${hN}%`
            }
          }), (0, qN.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${hN}%`
            }
          }, rN)]
        }), (0, qN.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, qN.jsx)(Nn, {
            className: "FortsCrestIcon"
          }), (0, qN.jsx)("span", {
            children: ON("snowballFortsHud:snow")
          }), "Snow" === fN && (0, qN.jsx)("em", {
            children: ON("snowballFortsHud:you")
          })]
        }), (0, qN.jsx)(sn, {
          round: nN
        }), (0, qN.jsx)(Bn, {
          shown: tN,
          team: fN
        })]
      })
    }));

    function sn(NN) {
      let {
        round: nN
      } = NN;
      const {
        t: eN
      } = (0, jN.D)(), tN = Math.max(0, Math.ceil((0, XN.h)(nN.endsAt)));
      if ("round" !== nN.wire[0]) return null;
      const ON = nN.wire[5],
        VN = "starting" === ON ? Math.ceil(nN.wire[4] / 1e3) : tN,
        uN = "starting" !== ON && tN <= 10;
      return (0, qN.jsxs)("div", {
        className: LN()("FortsClock", {
          Urgent: uN
        }),
        children: ["blizzard" === ON && (0, qN.jsx)("span", {
          className: "FortsClockTag",
          children: eN("snowballFortsHud:blizzard")
        }), "suddenDeath" === ON && (0, qN.jsx)("span", {
          className: "FortsClockTag",
          children: eN("snowballFortsHud:suddenDeath")
        }), (0, qN.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(VN / 60), ":", String(VN % 60).padStart(2, "0")]
        }, uN ? VN : "time")]
      })
    }
    const cn = (0, HN.memo)((function(NN) {
      let {
        reticle: nN
      } = NN;
      return (0, qN.jsxs)("div", {
        className: "FortsReticle",
        ref: nN.bindElement,
        children: [(0, qN.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, qN.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, qN.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Zn
            }
          }), (0, qN.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, qN.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, qN.jsx)(AN, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function yn(NN) {
      let {
        self: nN,
        frozenByName: eN,
        markers: tN
      } = NN;
      const {
        t: ON
      } = (0, jN.D)(), VN = (0, XN.h)(nN.frozenEndsAt), uN = 0 !== nN.frozenEndsAt && VN > 0, KN = (0, XN.h)(nN.protectedEndsAt) > 0 && 0 !== nN.protectedEndsAt;
      return RN("FortsStateFrozen", uN), uN ? (0, qN.jsxs)("div", {
        className: LN()("FortsFrozen", {
          Thawing: nN.thawing
        }),
        children: [(0, qN.jsx)("div", {
          className: "FortsFrost"
        }), (0, qN.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, qN.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, qN.jsx)(AN, {
              className: "FortsFrozenIcon"
            }), ON("snowballFortsHud:frozen")]
          }), eN && (0, qN.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, qN.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: tN.bindArrow,
              children: "\u25b2"
            }), ON("snowballFortsHud:frozenBy", {
              name: zN(eN)
            })]
          }), (0, qN.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, qN.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, qN.jsx)("i", {
                style: {
                  animationDuration: `${nN.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*VN-nN.frozenMs)}ms`
                }
              }, nN.frozenEndsAt)
            }), (0, qN.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(VN)
            })]
          }), (0, qN.jsx)("div", {
            className: "FortsFrozenHint",
            children: nN.thawing ? ON("snowballFortsHud:thawing") : ON("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : KN ? (0, qN.jsx)("div", {
        className: "FortsSafe",
        children: ON("snowballFortsHud:safe")
      }) : null
    }
    const Cn = (0, HN.memo)((function(NN) {
      let {
        wire: nN,
        markers: eN
      } = NN;
      const {
        t: tN
      } = (0, jN.D)();
      return (0, qN.jsxs)("div", {
        ref: eN.bindRoot,
        className: "FortsMarkers",
        children: [(0, qN.jsxs)("div", {
          ref: eN.bindThawBar,
          className: "FortsThawBar",
          children: [(0, qN.jsx)("span", {
            children: tN("snowballFortsHud:thawingFriend")
          }), (0, qN.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, qN.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, qN.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, qN.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: nN.map(((NN, nN) => {
            let [tN] = NN;
            return "frozenFriend" === tN ? (0, qN.jsxs)("g", {
              ref: eN.bindRing(nN),
              children: [(0, qN.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, qN.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${tN}${nN}`) : null
          }))
        }), nN.map(((NN, nN) => {
          let [ON, , , , VN, , uN] = NN;
          return "streak" === ON ? (0, qN.jsxs)("div", {
            ref: eN.bindMarker(nN),
            className: "FortsMarker Kind-streak",
            children: [(0, qN.jsx)(en, {
              className: "FortsMarkerIcon"
            }), (0, qN.jsx)("span", {
              children: tN("snowballFortsHud:streak", {
                count: VN
              })
            })]
          }, `${ON}${nN}`) : "crate" === ON ? (0, qN.jsx)(Jn, {
            ref: eN.bindMarker(nN),
            item: null !== uN && void 0 !== uN ? uN : ""
          }, `${ON}${nN}`) : "present" === ON ? (0, qN.jsxs)("div", {
            ref: eN.bindMarker(nN),
            className: "FortsMarker Kind-present",
            children: [(0, qN.jsx)(nn, {
              className: "FortsMarkerIcon"
            }), (0, qN.jsx)("span", {
              children: tN("snowballFortsHud:grab")
            })]
          }, `${ON}${nN}`) : (0, qN.jsxs)("div", {
            ref: eN.bindMarker(nN),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, qN.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, qN.jsx)(AN, {
                className: "FortsMarkerIcon"
              }), (0, qN.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, qN.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, qN.jsx)("span", {
              className: "FortsThawOut",
              children: tN("snowballFortsHud:thaw")
            }), (0, qN.jsx)("span", {
              className: "FortsThawBlocked",
              children: tN("snowballFortsHud:thawBlocked")
            }), (0, qN.jsxs)("span", {
              className: "FortsThawIn",
              children: [tN("snowballFortsHud:thawStay"), " ", (0, qN.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${ON}${nN}`)
        }))]
      })
    }));

    function Mn(NN) {
      let {
        toast: nN,
        className: eN
      } = NN;
      const {
        t: tN
      } = (0, jN.D)(), ON = function(NN) {
        const [, nN] = (0, HN.useState)(0);
        (0, HN.useEffect)((() => {
          if (!NN) return;
          const eN = [NN.until, NN.until + iN].map((NN => window.setTimeout((() => {
            nN((NN => NN + 1))
          }), Math.max(0, NN - performance.now()))));
          return () => {
            for (const NN of eN) window.clearTimeout(NN)
          }
        }), [NN]);
        const eN = performance.now();
        if (!NN || eN >= NN.until + iN) return "hidden";
        return eN >= NN.until ? "leaving" : "shown"
      }(nN);
      if ("hidden" === ON || !nN) return null;
      const [, VN, uN, , KN] = nN.wire, {
        title: FN,
        detail: fN
      } = function(NN, nN) {
        switch (nN[0]) {
          case "countdown":
            return {
              title: String(nN[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: NN(PN[nN[1]].title), detail: NN("snowballFortsHud:toastMomentSoon", {
                seconds: nN[2]
              })
            };
          case "moment":
            return {
              title: NN(PN[nN[1]].title), detail: NN(PN[nN[1]].detail)
            };
          case "modifier": {
            const eN = aN[nN[1]];
            return {
              title: NN("snowballFortsHud:toastModifier", {
                name: NN(eN.name)
              }),
              detail: NN(eN.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: NN("streakLost" === nN[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: NN("snowballFortsHud:toastStreakEnded", {
                by: zN(nN[1]),
                name: zN(nN[2]),
                rows: nN[3]
              })
            };
          case "streakYou":
            return {
              title: NN("snowballFortsHud:toastStreakYou", {
                count: nN[1]
              }), detail: NN("snowballFortsHud:toastStreakYouDetail")
            };
          case "streakEnemy":
            return {
              title: NN("snowballFortsHud:toastStreakEnemy", {
                name: zN(nN[1])
              }), detail: NN("snowballFortsHud:toastStreakEnemyDetail", {
                rows: nN[2]
              })
            };
          case "crateDrop":
            return {
              title: nN[1] ? NN("snowballFortsHud:toastCrateFor", {
                team: NN(lN[nN[1]])
              }) : NN("snowballFortsHud:toastCrateDrop"), detail: NN(nN[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: NN("snowballFortsHud:toastAlreadyHaveItem", {
                item: NN(xN[nN[1]])
              }), detail: NN("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: NN(mN[nN[0]], {
                item: NN(xN[nN[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: NN("snowballFortsHud:toastEnemyHasItem", {
                name: zN(nN[1]),
                item: NN(xN[nN[2]])
              }), detail: NN("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === nN[1] ? NN("snowballFortsHud:toastMistletoeThawedOne") : NN("snowballFortsHud:toastMistletoeThawedMany", {
                count: nN[1]
              }), detail: NN("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return nN[2] ? {
              title: NN("snowballFortsHud:toastPresentForYou"),
              detail: NN("snowballFortsHud:toastPresentGrab", {
                rows: nN[3]
              })
            } : {
              title: NN("snowballFortsHud:toastPresentFor", {
                team: NN(lN[nN[1]])
              }),
              detail: NN("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: NN("snowballFortsHud:toastGotPresent"), detail: NN("snowballFortsHud:toastPresentMoves", {
                rows: nN[1]
              })
            };
          case "almostThere":
            return {
              title: NN("snowballFortsHud:toastAlmostThere"), detail: NN("snowballFortsHud:toastPushInto", {
                team: NN(lN[nN[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [eN, tN] = WN[nN[0]];
            return {
              title: NN(eN, {
                name: zN(nN[1])
              }),
              detail: NN(tN)
            }
          }
          default: {
            const [eN, tN] = EN[nN[0]];
            return {
              title: NN(eN),
              detail: tN ? NN(tN) : ""
            }
          }
        }
      }(tN, VN), rN = (0, qN.jsxs)("div", {
        className: LN()(eN, `Tone-${uN}`, {
          Leaving: "leaving" === ON,
          HasIcon: !!KN
        }),
        children: [(0, qN.jsx)(Fn, {
          icon: KN,
          className: `${eN}Badge`
        }), (0, qN.jsxs)("div", {
          className: `${eN}Text`,
          children: [(0, qN.jsx)("div", {
            className: `${eN}Title`,
            children: FN
          }), fN && (0, qN.jsx)("div", {
            className: `${eN}Detail`,
            children: fN
          })]
        })]
      }, nN.key);
      return "FortsPlate" === eN ? (0, qN.jsx)("div", {
        className: LN()("FortsPlateWrap", {
          Leaving: "leaving" === ON
        }),
        children: rN
      }, nN.key) : rN
    }
    var Dn = eN(42727),
      pn = eN(42796);
    const vn = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class In {
      constructor(NN, nN, eN) {
        this.api = NN, this.localPlayerId = nN, this.store = eN, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Sn(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = NN => {
          this.bar = NN ? {
            root: NN,
            fill: NN.querySelector(".FortsThawBarFill"),
            seconds: NN.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = NN => {
          this.root = NN, this.shownSelfFrozen = !1
        }, this.bindArrow = NN => {
          this.arrow = NN, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.ZY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Sn()
        }, window.addEventListener("resize", this.ZY)
      }
      bindMarker(NN) {
        let nN = this.refs.get(NN);
        return nN || (nN = nN => {
          this.shownFlags.delete(NN), this.shownEdgeDeg.delete(NN), nN ? this.markers.set(NN, {
            marker: nN,
            meter: nN.querySelector(".FortsThawMeterFill"),
            seconds: nN.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(NN)
        }, this.refs.set(NN, nN)), nN
      }
      bindRing(NN) {
        let nN = this.ringRefs.get(NN);
        return nN || (nN = nN => {
          nN ? this.rings.set(NN, {
            group: nN,
            paths: [...nN.querySelectorAll("path")]
          }) : this.rings.delete(NN)
        }, this.ringRefs.set(NN, nN)), nN
      }
      setTopBarBottom(NN) {
        this.topBarBottom = NN
      }
      refreshRootFont() {
        this.rootFontPx = Sn()
      }
      frame(NN) {
        const nN = (50 - NN.screenBandPct.y) / 100 * this.viewport.height,
          eN = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + nN
          },
          tN = this.api.checkValid(this.localPlayerId) ? this.api.EY(this.localPlayerId) : null,
          ON = performance.now(),
          uN = this.store.self.frozenEndsAt > ON;
        this.root && uN !== this.shownSelfFrozen && (this.shownSelfFrozen = uN, this.root.classList.toggle("SelfFrozen", uN)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((NN => {
          let [nN] = NN;
          return "frozenFriend" === nN
        })).length));
        let KN = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const HN = (this.touch ? 3 : 2.5) * this.rootFontPx,
          FN = this.store.markers.map(((NN, nN) => nN)).sort(((NN, nN) => {
            var eN, tN;
            return (null !== (eN = vn[this.store.markers[NN][0]]) && void 0 !== eN ? eN : 9) - (null !== (tN = vn[this.store.markers[nN][0]]) && void 0 !== tN ? tN : 9)
          }));
        for (const fN of FN) {
          const [nN, FN, rN, dN, LN, BN] = this.store.markers[fN], jN = this.markers.get(fN);
          if (!jN) continue;
          this.target[0] = FN, this.target[1] = rN + 3.3, this.target[2] = dN;
          const TN = NN.projectWorldPosToViewport(this.target),
            hN = null !== TN && void 0 !== TN ? TN : NN.projectWorldPosToScreenPos(this.target),
            RN = (0, pn.d)({
              x: hN.x,
              y: hN.y,
              text: TN
            }, eN, this.viewport),
            XN = !TN || RN.x !== hN.x || RN.y !== hN.y;
          if (XN && this.touch && RN.y > 55 && (RN.x = Math.min(RN.x, 78)), XN) {
            this.spreadOnEdge(RN);
            const NN = Math.round(180 * Math.atan2((RN.y - 50) / 100 * this.viewport.height, (RN.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(fN) !== NN && (this.shownEdgeDeg.set(fN, NN), jN.marker.style.setProperty("--edgeDeg", 5 * NN + "deg"))
          }
          XN || this.spreadOnScreen(RN);
          const YN = !XN && Math.hypot((RN.x - 50) / 100 * this.viewport.width, (RN.y - 50) / 100 * this.viewport.height) < HN;
          if (this.showFlags(fN, jN.marker, XN, YN), (0, Dn.e)(jN.marker, Math.round(100 * RN.x) / 100, Math.round(100 * RN.y) / 100), "frozenFriend" === nN) {
            const nN = tN && !uN ? Math.hypot(tN[0] - FN, tN[2] - dN) : 1 / 0,
              eN = this.runThaw(fN, jN, nN <= VN, LN, BN, ON);
            nN <= VN && (KN = Math.max(KN, eN)), this.drawRing(fN, NN, FN, rN, dN, nN)
          }
        }
        this.showBar(KN), this.turnArrow(NN.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.ZY), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(NN, nN, eN, tN, ON, VN) {
        let KN = this.thaw.get(NN);
        KN || (KN = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(NN, KN)), eN && !KN.inRange && (KN.enteredAt = VN);
        let HN = 0;
        var FN;
        (ON && (HN = tN + (VN - this.store.markersAt) / uN * 100), eN && (HN = Math.max(HN, (VN - KN.enteredAt) / uN * 100)), HN = eN || ON ? Math.min(100, Math.max(HN, KN.shownPct)) : 0, eN !== KN.inRange && (KN.inRange = eN, nN.marker.classList.toggle("InRange", eN)), Math.round(HN) !== Math.round(KN.shownPct)) && (null === (FN = nN.meter) || void 0 === FN || FN.style.setProperty("stroke-dashoffset", String(100 - Math.round(HN))));
        KN.shownPct = HN;
        const fN = kn(HN);
        return nN.seconds && fN !== KN.seconds && (KN.seconds = fN, nN.seconds.textContent = fN), HN
      }
      showFlags(NN, nN, eN, tN) {
        const ON = (eN ? 1 : 0) | (tN ? 2 : 0);
        this.shownFlags.get(NN) === ON && this.shownMarkerEls.get(NN) === nN || (this.shownFlags.set(NN, ON), this.shownMarkerEls.set(NN, nN), nN.classList.toggle("AtEdge", eN), nN.classList.toggle("NearCentre", tN))
      }
      spreadOnScreen(NN) {
        const {
          width: nN,
          height: eN
        } = this.viewport;
        for (let tN = 0; tN < 4; tN++) {
          const tN = this.screenPlaced.find((tN => Math.hypot((tN.x - NN.x) / 100 * nN, (tN.y - NN.y) / 100 * eN) < 52));
          if (!tN) break;
          const ON = NN.x >= tN.x ? 1 : -1;
          NN.x = Math.max(2, Math.min(98, tN.x + ON * (60 / nN) * 100))
        }
        this.screenPlaced.push({
          x: NN.x,
          y: NN.y
        })
      }
      spreadOnEdge(NN) {
        const {
          width: nN,
          height: eN
        } = this.viewport, tN = Math.abs(NN.x - 50) / 100 >= Math.abs(NN.y - 50) / 100 - .001 && (NN.x < 10 || NN.x > 90);
        for (let ON = 0; ON < 6; ON++) {
          if (!this.edgePlaced.some((tN => Math.hypot((tN.x - NN.x) / 100 * nN, (tN.y - NN.y) / 100 * eN) < 48))) break;
          tN ? NN.y = Math.min(90, NN.y + 48 / eN * 100) : NN.x = Math.min(90, NN.x + 48 / nN * 100)
        }
        this.edgePlaced.push({
          x: NN.x,
          y: NN.y
        })
      }
      showBar(NN) {
        var nN;
        if (!this.bar) return;
        const eN = Math.round(NN);
        if (eN === this.barShownPct) return;
        const tN = eN >= 0;
        if (tN !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", tN), this.barShownPct = eN, eN < 0) return;
        null === (nN = this.bar.fill) || void 0 === nN || nN.style.setProperty("transform", `scaleX(${eN/100})`);
        const ON = kn(NN);
        this.bar.seconds && ON !== this.barSeconds && (this.barSeconds = ON, this.bar.seconds.textContent = ON)
      }
      keepThawFor(NN) {
        NN !== this.shownCount && (this.shownCount = NN, this.thaw.clear())
      }
      drawRing(NN, nN, eN, tN, ON, uN) {
        var KN;
        const HN = this.rings.get(NN);
        if (!HN) return;
        const FN = uN <= VN;
        HN.group.classList.contains("InRange") !== FN && HN.group.classList.toggle("InRange", FN);
        let fN = "";
        if (uN <= 24) {
          let NN = !1;
          for (let uN = 0; uN <= 40; uN++) {
            const KN = uN / 40 * Math.PI * 2;
            this.target[0] = eN + Math.cos(KN) * VN, this.target[1] = tN + .06, this.target[2] = ON + Math.sin(KN) * VN;
            const HN = nN.projectWorldPosToViewport(this.target);
            HN ? (fN += `${NN?"L":"M"}${HN.x.toFixed(2)} ${HN.y.toFixed(2)}`, NN = !0) : NN = !1
          }
        }
        if ((null === (KN = HN.paths[0]) || void 0 === KN ? void 0 : KN.getAttribute("d")) !== fN)
          for (const VN of HN.paths) VN.setAttribute("d", fN)
      }
      turnArrow(NN) {
        const [nN, eN, tN] = this.store.frozenBy;
        if (!this.arrow || !nN || !this.api.checkValid(this.localPlayerId)) return;
        const ON = this.api.EY(this.localPlayerId),
          VN = Math.round(180 * (Math.atan2(eN - ON[0], tN - ON[2]) - NN) / Math.PI);
        VN !== this.shownArrowDeg && (this.shownArrowDeg = VN, this.arrow.style.transform = `rotate(${VN}deg)`)
      }
    }
    const Sn = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      kn = NN => `${Math.max(0,(100-NN)/100*1.5).toFixed(1)}s`,
      Un = "FortsHudActive";
    class Qn {
      constructor(NN, nN, eN) {
        this.api = NN, this.localPlayerId = nN, this.store = eN, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = NN => {
          this.element = NN, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, document.body.classList.add(Un)
      }
      frame() {
        const NN = this.element;
        if (!NN) return;
        const nN = performance.now(),
          {
            reloadEndsAt: eN,
            reloadMs: tN,
            frozenEndsAt: ON
          } = this.store.self,
          VN = ON > nN,
          uN = Math.max(0, eN - nN),
          KN = Math.round(48 * (1 - Math.min(1, uN / tN))) / 48;
        KN !== this.shownFill && (this.shownFill = KN, NN.style.setProperty("--fortsReload", String(KN)));
        const HN = 0 === uN;
        HN !== this.shownReady && (HN && !1 === this.shownReady && !VN && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = HN, NN.classList.toggle("Ready", HN)), VN !== this.shownFrozen && (this.shownFrozen = VN, NN.classList.toggle("Frozen", VN))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      tapped() {
        const {
          reloadEndsAt: NN,
          frozenEndsAt: nN
        } = this.store.self, eN = performance.now();
        NN <= eN || nN > eN || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const NN of this.timers.values()) window.clearTimeout(NN);
        document.body.classList.remove(Un), this.element = null
      }
      flash(NN, nN) {
        const eN = this.element;
        eN && (eN.classList.remove(NN), eN.offsetWidth, eN.classList.add(NN), window.clearTimeout(this.timers.get(NN)), this.timers.set(NN, window.setTimeout((() => {
          eN.classList.remove(NN)
        }), nN)))
      }
    }
    class xn {
      constructor(NN) {
        this.api = NN, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(NN, nN) {
        const eN = document.createElement("div");
        eN.className = "FortsSplat Froze", eN.hidden = !0;
        for (let ON = 0; ON < 8; ON++) {
          const NN = document.createElement("i");
          NN.style.rotate = 45 * ON + "deg", eN.append(NN)
        }
        const tN = document.createElement("b");
        tN.textContent = "FROZEN!", eN.append(tN), this.root.append(eN), this.splats.push({
          element: eN,
          victimId: NN,
          feet: nN,
          until: performance.now() + 800
        })
      }
      frame(NN) {
        if (0 === this.splats.length) return;
        const nN = performance.now();
        this.splats = this.splats.filter((eN => {
          var tN;
          if (nN >= eN.until) return eN.element.remove(), !1;
          const ON = null !== (tN = this.api.getPositionView(eN.victimId)) && void 0 !== tN ? tN : eN.feet;
          this.target[0] = ON[0], this.target[1] = ON[1] + 1.1, this.target[2] = ON[2];
          const VN = NN.projectWorldPosToViewport(this.target);
          return (0, Dn.g)(eN.element, !VN), VN && (0, Dn.e)(eN.element, VN.x, VN.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const an = {
      ...rN.g,
      desktop: {
        capacity: 1400,
        perS: 120
      },
      touch: {
        capacity: 600,
        perS: 50
      },
      roofThickness: 1
    };
    const Pn = function(NN, nN, eN, tN) {
      let {
        localPlayerId: ON
      } = tN;
      const VN = new QN;
      let uN = null,
        KN = null,
        rN = null,
        dN = null,
        LN = null;
      return {
        onCreate: NN => {
          uN = new Qn(NN, ON, VN), KN = new In(NN, ON, VN), rN = new xn(NN), dN = new fN.e(NN, an), LN = (0, FN.R)((0, HN.createElement)(bn, {
            store: VN,
            reticle: uN,
            markers: KN
          }))
        },
        onClose: () => {
          var NN, nN, eN, tN, ON;
          null === (NN = LN) || void 0 === NN || NN(), null === (nN = uN) || void 0 === nN || nN.dispose(), uN = null, null === (eN = KN) || void 0 === eN || eN.dispose(), KN = null, null === (tN = rN) || void 0 === tN || tN.dispose(), rN = null, null === (ON = dN) || void 0 === ON || ON.dispose(), dN = null, VN.dispose()
        },
        onAfterRender: (NN, nN) => {
          var eN, tN, ON, HN;
          null === (eN = uN) || void 0 === eN || eN.frame(), null === (tN = KN) || void 0 === tN || tN.frame(nN), null === (ON = rN) || void 0 === ON || ON.frame(nN), null === (HN = dN) || void 0 === HN || HN.onAfterRender(nN.cameraPosition, function(NN) {
            const nN = NN.round.wire;
            return "round" !== nN[0] ? 0 : "blizzard" === nN[5] || "suddenDeath" === nN[5] ? 1 : .25
          }(VN))
        },
        onPlayerClick: NN => {
          var nN;
          NN === ON && (null === (nN = uN) || void 0 === nN || nN.tapped())
        },
        onReceivedMessageFromServer: (NN, nN) => {
          switch (NN) {
            case "fortsRound":
              VN.receiveRound(nN);
              break;
            case "fortsSelf":
              VN.receiveSelf(nN);
              break;
            case "fortsToast":
              VN.receiveToast(nN);
              break;
            case "fortsIntro":
              VN.receiveIntro(nN);
              break;
            case "fortsHit": {
              var eN, tN;
              const [NN, ON, VN, KN] = nN;
              null === (eN = uN) || void 0 === eN || eN.hit(), null === (tN = rN) || void 0 === tN || tN.add(NN, [ON, VN, KN]);
              break
            }
            case "fortsFrozenBy":
              VN.receiveFrozenBy(nN);
              break;
            case "fortsMarkers":
              VN.receiveMarkers(nN);
              break;
            case "fortsBoard":
              VN.receiveBoard(nN);
              break;
            case "fortsItem":
              VN.receiveItem(nN);
              break;
            case "fortsRoundEnd":
              VN.receiveRoundEnd(nN)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);