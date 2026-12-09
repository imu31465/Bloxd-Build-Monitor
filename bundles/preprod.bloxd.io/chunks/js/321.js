export const id = 321;
export const ids = [321];
export const modules = {
  44129: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Hp
    });
    let Lt = function(tt) {
      return tt[tt.Info = 0] = "Info", tt[tt.Own = 1] = "Own", tt[tt.Present = 2] = "Present", tt[tt.Urgent = 3] = "Urgent", tt
    }({});
    const Rt = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      At = 2.5,
      bt = 1500,
      Ut = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Gt = ht(64),
      et = ht(3981),
      kt = ht(43968),
      mt = ht(43974),
      Tt = ht(1330),
      Ot = ht.n(Tt),
      rt = ht(40774),
      ft = ht(1418),
      Kt = ht(37614),
      it = ht(1760);

    function qt(tt, pt) {
      (0, Gt.useLayoutEffect)((() => {
        if (!pt) return;
        const ht = document.documentElement.classList;
        return ht.add(tt), () => {
          ht.remove(tt)
        }
      }), [tt, pt])
    }
    var ot = ht(40803),
      It = ht(26),
      Qt = ht(39),
      Yt = ht(43669);
    const Bt = 180,
      Dt = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function Mt(tt, pt, ht) {
      const [, , ...Lt] = tt;
      return [pt, ht, ...Lt]
    }

    function Ct(tt, pt, ht) {
      const Lt = JSON.stringify(pt.wire[1]),
        Rt = tt.waiting.filter((tt => JSON.stringify(tt.wire[1]) !== Lt)),
        At = pt.wire[5],
        bt = Rt.findIndex((tt => tt.wire[5] < At)),
        Ut = -1 === bt ? [...Rt, pt] : [...Rt.slice(0, bt), pt, ...Rt.slice(bt)];
      if (Ut.length > 4) {
        const tt = Ut[Ut.length - 1].wire[5];
        Ut.splice(Ut.findIndex((pt => pt.wire[5] === tt)), 1)
      }
      const {
        plate: Gt
      } = tt, et = null !== Gt && Gt.until > ht ? {
        ...Gt,
        until: Math.max(ht, Math.min(Gt.until, tt.plateShownAt + 1800))
      } : Gt;
      return {
        ...tt,
        plate: et,
        waiting: Ut
      }
    }

    function jt(tt, pt) {
      let ht = tt;
      if (ht.big && pt >= ht.big.until + Bt && (ht = {
          ...ht,
          big: null
        }), ht.plate && pt < ht.plate.until + Bt) return ht;
      const Lt = ht.waiting.filter((tt => pt - tt.at < 8e3));
      if (0 === Lt.length) return null === ht.plate && 0 === ht.waiting.length ? ht : {
        ...ht,
        plate: null,
        waiting: []
      };
      const [Rt, ...At] = Lt, bt = At.length > 0 ? Math.min(Rt.wire[3], 1800) : Rt.wire[3];
      return {
        ...ht,
        plate: {
          ...Rt,
          until: pt + bt
        },
        plateShownAt: pt,
        waiting: At
      }
    }
    const lt = "fortsRoundChanged",
      Xt = "fortsSelfChanged",
      st = "fortsToastChanged",
      dt = "fortsMarkersChanged",
      Wt = "fortsRoundEndChanged",
      ut = "fortsFrozenByChanged",
      Pt = "fortsItemChanged",
      gt = "fortsBoardChanged",
      Ft = "fortsIntroChanged",
      nt = ["", !1, 0, 0, []],
      vt = "snowballFortsHintsSeen";

    function Zt() {
      var tt;
      return null !== (tt = Qt.g.getItem(vt)) && void 0 !== tt ? tt : []
    }

    function yt(tt) {
      var pt;
      const ht = tt[1][0];
      return null !== (pt = Rt.find((tt => tt === ht))) && void 0 !== pt ? pt : null
    }
    class Nt {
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
        }, this.toasts = Dt, this.intro = {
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
          wire: nt,
          startsAt: 0
        }, this.toastKey = 0, this.toastTimer = 0
      }
      receiveRound(tt) {
        const pt = "round" === tt[0] && "starting" !== tt[5] ? (0, Yt.e)(tt[4], this.round.endsAt) : 0;
        this.round = {
          wire: tt,
          endsAt: pt
        }, "round" === tt[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === tt[0] && this.receiveBoard(nt), It.m.bm(lt, this.round, !0)
      }
      receiveSelf(tt) {
        let [pt, ht, Lt, Rt, At] = tt;
        const bt = performance.now(),
          Ut = this.self.frozenEndsAt > bt;
        this.self = {
          reloadEndsAt: bt + pt,
          reloadMs: Math.max(1, ht),
          frozenEndsAt: Lt > 0 ? bt + Lt : 0,
          frozenMs: Lt > 0 ? Ut ? this.self.frozenMs : Lt : 1,
          thawing: Rt,
          protectedEndsAt: At > 0 ? bt + At : 0
        }, It.m.bm(Xt, this.self, !0)
      }
      receiveToast(tt) {
        const pt = this.unseenOnly(tt);
        pt && this.setToasts(function(tt, pt, ht, Rt) {
          const At = {
            wire: pt,
            key: ht,
            at: Rt,
            until: Rt + pt[3]
          };
          if ("big" === pt[0]) {
            if (pt[5] === Lt.Urgent || Rt - tt.lastBigAt >= 15e3) {
              const {
                big: pt
              } = tt;
              return jt({
                ...null !== pt && pt.until - Rt > pt.wire[3] / 2 && pt.wire[5] !== Lt.Urgent ? Ct(tt, {
                  ...pt,
                  at: Rt,
                  wire: Mt(pt.wire, "plate", pt.wire[1])
                }, Rt) : tt,
                big: At,
                lastBigAt: Rt
              }, Rt)
            }
            return jt(Ct(tt, {
              ...At,
              wire: Mt(pt, "plate", pt[1])
            }, Rt), Rt)
          }
          return jt(Ct(tt, At, Rt), Rt)
        }(this.toasts, pt, ++this.toastKey, performance.now()))
      }
      receiveIntro(tt) {
        let [pt, ht, Lt, Rt] = tt;
        this.intro = {
          map: pt,
          isNew: ht,
          modifier: Lt,
          key: this.intro.key + 1,
          until: performance.now() + Rt
        }, It.m.bm(Ft, this.intro, !0)
      }
      receiveMarkers(tt) {
        this.markers = tt, this.markersAt = performance.now(), It.m.bm(dt, this.markers, !0)
      }
      receiveRoundEnd(tt) {
        const pt = "roundEnd" === tt[0] ? performance.now() + tt[6] : 0;
        this.roundEnd = {
          wire: tt,
          key: this.roundEnd.key + 1,
          closesAt: pt
        }, It.m.bm(Wt, this.roundEnd, !0)
      }
      receiveItem(tt) {
        let [pt, ht, Lt, Rt] = tt;
        this.item = {
          item: pt,
          charges: ht,
          endsAt: performance.now() + Lt,
          ms: Math.max(1, Rt)
        }, It.m.bm(Pt, this.item, !0)
      }
      receiveBoard(tt) {
        this.board = {
          wire: tt,
          startsAt: (0, Yt.e)(tt[2], this.board.startsAt)
        }, It.m.bm(gt, this.board, !0)
      }
      receiveFrozenBy(tt) {
        this.frozenBy = tt, It.m.bm(ut, this.frozenBy, !0)
      }
      unseenOnly(tt) {
        const pt = yt(tt);
        return pt && Zt().includes(pt) ? "warmGot" === pt ? Mt(tt, tt[0], ["warmReady"]) : null : tt
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(tt) {
        var pt;
        window.clearTimeout(this.toastTimer);
        const {
          plate: ht
        } = tt;
        ht && ht.key !== (null === (pt = this.toasts.plate) || void 0 === pt ? void 0 : pt.key) && function(tt) {
          const pt = yt(tt),
            ht = Zt();
          pt && !ht.includes(pt) && Qt.g.setItem(vt, [...ht, pt])
        }(ht.wire), tt !== this.toasts && (this.toasts = tt, It.m.bm(st, this.toasts, !0));
        const Lt = function(tt) {
          const pt = [tt.big, tt.plate].filter((tt => null !== tt)).map((tt => tt.until + Bt));
          return pt.length > 0 ? Math.min(...pt) : null
        }(tt);
        null !== Lt && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(jt(this.toasts, performance.now()))
        }), Math.max(0, Lt - performance.now())))
      }
    }
    const wt = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      xt = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Ht = {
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
      Vt = {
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
      ct = {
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
      zt = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Et = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function St(tt) {
      return tt.length > 12 ? `${tt.slice(0,12)}\u2026` : tt
    }
    var Jt = ht(1504);

    function tp(tt) {
      let {
        className: pt
      } = tt;
      return (0, Jt.jsx)("svg", {
        className: pt,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Jt.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((tt => (0, Jt.jsxs)("g", {
            transform: `rotate(${tt})`,
            children: [(0, Jt.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Jt.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Jt.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, tt)))
        })
      })
    }

    function pp(tt) {
      let {
        className: pt
      } = tt;
      return (0, Jt.jsxs)("svg", {
        className: pt,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Jt.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Jt.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Jt.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Jt.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Jt.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Jt.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Jt.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function hp(tt) {
      let {
        className: pt
      } = tt;
      return (0, Jt.jsxs)("svg", {
        className: pt,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Jt.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Jt.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Jt.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Jt.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Lp(tt) {
      let {
        className: pt
      } = tt;
      return (0, Jt.jsx)("svg", {
        className: pt,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Jt.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Rp = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Ap = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      bp = (0, Gt.memo)((function(tt) {
        let {
          store: pt
        } = tt;
        const {
          t: ht
        } = (0, ft.A)(), Lt = (0, it.i)(Wt, pt.roundEnd), Rt = Math.max(0, Math.ceil((0, ot.i)(Lt.closesAt))), At = "roundEnd" === Lt.wire[0];
        if (qt("FortsStateRoundOver", At), !At) return null;
        const [, bt, Ut, Gt, et, kt, , mt, Tt, rt] = Lt.wire;
        return (0, Jt.jsxs)("div", {
          className: Ot()("FortsRoundEnd", `Result-${bt}`, Ut && `Winner-${Ut}`),
          children: [(0, Jt.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, Jt.jsx)("div", {
              className: "FortsRibbon",
              children: (0, Jt.jsx)("span", {
                children: ht(Rp[bt])
              })
            })
          }), Ut && (0, Jt.jsx)("div", {
            className: "FortsRoundEndSub",
            children: ht("snowballFortsHud:teamWins", {
              team: ht(wt[Ut])
            })
          }), (0, Jt.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, Jt.jsx)(tp, {
              className: "FortsRoundEndCrest Ice"
            }), (0, Jt.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, Jt.jsx)("i", {
                style: {
                  width: Gt / et * 100 + "%"
                }
              }), (0, Jt.jsx)("b", {
                style: {
                  left: Gt / et * 100 + "%"
                }
              })]
            }), (0, Jt.jsx)(pp, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, Jt.jsx)("div", {
            className: "FortsRoundEndYou",
            children: ht("snowballFortsHud:youStats", {
              freezes: Tt,
              thaws: rt
            })
          }), kt.length > 0 && (0, Jt.jsx)("div", {
            className: "FortsAwards",
            children: kt.map((tt => {
              let [pt, Lt, Rt, At] = tt;
              return (0, Jt.jsxs)("div", {
                className: Ot()("FortsAward", `Team-${At}`),
                children: [(0, Jt.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: ht(Ap[pt].title)
                }), (0, Jt.jsx)("div", {
                  className: Ot()("FortsAwardName", {
                    Long: Lt.length > 14
                  }),
                  children: Lt
                }), (0, Jt.jsx)("div", {
                  className: "FortsAwardValue",
                  children: ht(Ap[pt].count, {
                    count: Rt
                  })
                })]
              }, pt)
            }))
          }), (0, Jt.jsxs)("div", {
            className: "FortsNextRound",
            children: [ht("snowballFortsHud:toLobby", {
              seconds: Rt
            }), mt && (0, Jt.jsx)("b", {
              children: ht("snowballFortsHud:nextMap", {
                map: mt
              })
            })]
          })]
        }, Lt.key)
      }));
    var Up = ht(22),
      Gp = ht(1702);
    const ep = {
      gift: {
        Icon: hp,
        fill: "Gold"
      },
      crate: {
        Icon: function(tt) {
          let {
            className: pt
          } = tt;
          return (0, Jt.jsxs)("svg", {
            className: pt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Jt.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Jt.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Jt.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Jt.jsx)("rect", {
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
        Icon: function(tt) {
          let {
            className: pt
          } = tt;
          return (0, Jt.jsxs)("svg", {
            className: pt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Jt.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Jt.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Jt.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Jt.jsx)("path", {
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
        Icon: function(tt) {
          let {
            className: pt
          } = tt;
          return (0, Jt.jsxs)("svg", {
            className: pt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Jt.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Jt.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Jt.jsx)("path", {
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
        Icon: function(tt) {
          let {
            className: pt
          } = tt;
          return (0, Jt.jsxs)("svg", {
            className: pt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Jt.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Jt.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Jt.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Jt.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Jt.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Jt.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Jt.jsx)("circle", {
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
        Icon: function(tt) {
          let {
            className: pt
          } = tt;
          return (0, Jt.jsxs)("svg", {
            className: pt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Jt.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Jt.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Jt.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Jt.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Jt.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Jt.jsx)("circle", {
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
        Icon: function(tt) {
          let {
            className: pt
          } = tt;
          return (0, Jt.jsxs)("svg", {
            className: pt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Jt.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Jt.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: tp,
        fill: "Ice"
      },
      snowman: {
        Icon: pp,
        fill: "Ice"
      },
      star: {
        Icon: Lp,
        fill: "Pine"
      },
      wall: {
        Icon: function(tt) {
          let {
            className: pt
          } = tt;
          return (0, Jt.jsxs)("svg", {
            className: pt,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Jt.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Jt.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function kp(tt) {
      let {
        icon: pt,
        className: ht
      } = tt;
      if (!pt || !(pt in ep)) return null;
      const {
        Icon: Lt,
        fill: Rt
      } = ep[pt];
      return (0, Jt.jsx)("div", {
        className: `FortsBadge Fill-${Rt}${ht?` ${ht}`:""}`,
        children: (0, Jt.jsx)(Lt, {})
      })
    }
    const mp = "snowballFortsIntroShown";

    function Tp(tt) {
      var pt;
      const ht = (0, it.i)(Ft, tt.intro),
        [Lt, Rt] = (0, Gt.useState)(null);
      (0, Gt.useEffect)((() => {
        var tt;
        const pt = performance.now();
        if (ht.until <= pt) return;
        const Lt = null !== (tt = Qt.g.getItem(mp)) && void 0 !== tt ? tt : 0;
        Qt.g.setItem(mp, Lt + 1);
        const At = Lt < 3;
        Rt({
          view: ht,
          card: At,
          until: At ? pt + 11e3 : ht.until,
          closableAt: pt + 1e3
        })
      }), [ht]);
      return {
        shown: function(tt) {
          const [, pt] = (0, Gt.useState)(0);
          return (0, Gt.useEffect)((() => {
            const ht = tt - performance.now();
            if (ht <= 0) return;
            const Lt = window.setTimeout((() => {
              pt((tt => tt + 1))
            }), ht);
            return () => {
              window.clearTimeout(Lt)
            }
          }), [tt]), tt > performance.now()
        }(null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.until) && void 0 !== pt ? pt : 0) ? Lt : null,
        close: (0, Gt.useCallback)((() => {
          Rt(null)
        }), [])
      }
    }

    function Op(tt) {
      let {
        view: pt
      } = tt;
      const {
        t: ht
      } = (0, ft.A)();
      return (0, Jt.jsxs)(Jt.Fragment, {
        children: [pt.map, pt.isNew && (0, Jt.jsx)("span", {
          className: "FortsNewMap",
          children: ht("clientGameLobby:new")
        }), pt.modifier && `${pt.map?" \xb7 ":""}${ht(Ht[pt.modifier].name)}`]
      })
    }

    function rp(tt) {
      var pt, ht;
      let {
        shown: Lt,
        team: Rt,
        close: At
      } = tt;
      const {
        t: bt
      } = (0, ft.A)(), {
        isTouchScreen: Ut
      } = (0, Up.l)(["isTouchScreen"]), et = (0, Gp.v)(), [kt, mt] = (0, Gt.useState)(null), {
        top: Tt
      } = (0, Kt.r)(kt), rt = null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.card) && void 0 !== pt && pt;
      qt("FortsStateIntro", rt);
      const it = null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.closableAt) && void 0 !== ht ? ht : 0;
      if ((0, Gt.useEffect)((() => {
          if (!rt) return;
          const tt = () => {
            performance.now() >= it && At()
          };
          return window.addEventListener("pointerdown", tt, !0), () => {
            window.removeEventListener("pointerdown", tt, !0)
          }
        }), [rt, it, At]), !rt || !Lt) return null;
      const ot = Boolean(Lt.view.map || Lt.view.modifier);
      return (0, Jt.jsxs)("div", {
        ref: mt,
        className: Ot()("FortsIntro", `Team-${Rt}`),
        style: null === Tt ? void 0 : {
          top: `max(${Tt}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [ot && (0, Jt.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, Jt.jsx)(Op, {
            view: Lt.view
          })
        }), (0, Jt.jsx)("div", {
          className: "FortsIntroLead",
          children: bt("snowballFortsHud:youreOn")
        }), (0, Jt.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Rt ? (0, Jt.jsx)(tp, {
            className: "FortsIntroCrest"
          }) : (0, Jt.jsx)(pp, {
            className: "FortsIntroCrest"
          }), bt(wt[Rt])]
        }), (0, Jt.jsx)("div", {
          className: "FortsIntroGoal",
          children: bt("snowballFortsHud:introGoal")
        }), (0, Jt.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Jt.jsx)(Kp, {
            icon: "snowflake",
            text: bt("snowballFortsHud:stepThrow")
          }), (0, Jt.jsx)(Kp, {
            icon: "wall",
            text: bt("snowballFortsHud:stepBuild")
          }), (0, Jt.jsx)(Kp, {
            icon: "snowman",
            text: bt("snowballFortsHud:stepThaw")
          })]
        }), !et && (0, Jt.jsx)("div", {
          className: "FortsIntroClose",
          children: bt(Ut ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, Lt.view.key)
    }

    function fp(tt) {
      let {
        shown: pt,
        team: ht
      } = tt;
      const {
        t: Lt
      } = (0, ft.A)();
      if (!pt || pt.card) return null;
      const Rt = Boolean(pt.view.map || pt.view.modifier);
      return (0, Jt.jsxs)("div", {
        className: Ot()("FortsTeamChip", `Team-${ht}`),
        children: ["Ice" === ht ? (0, Jt.jsx)(tp, {
          className: "FortsTeamChipCrest"
        }) : (0, Jt.jsx)(pp, {
          className: "FortsTeamChipCrest"
        }), (0, Jt.jsx)("b", {
          children: Lt(wt[ht])
        }), Rt && (0, Jt.jsx)("span", {
          children: (0, Jt.jsx)(Op, {
            view: pt.view
          })
        })]
      }, pt.view.key)
    }

    function Kp(tt) {
      let {
        icon: pt,
        text: ht
      } = tt;
      return (0, Jt.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Jt.jsx)(kp, {
          icon: pt,
          className: "FortsStepBadge"
        }), (0, Jt.jsx)("span", {
          children: ht
        })]
      })
    }
    var ip = ht(43674),
      qp = ht(43677);

    function op(tt) {
      let {
        store: pt,
        roundOver: ht
      } = tt;
      const {
        t: Lt
      } = (0, ft.A)(), {
        wire: Rt,
        startsAt: At
      } = (0, it.i)(gt, pt.board), [bt, Ut, , Gt] = Rt, et = Gt > 0;
      return !bt || ht && !et ? null : (0, Jt.jsx)(ip.e, {
        status: (0, Jt.jsx)(qp.j, {
          waiting: et,
          waitingFor: Gt,
          startsAt: At,
          lead: (0, Jt.jsxs)(Jt.Fragment, {
            children: [bt, Ut && (0, Jt.jsx)("span", {
              className: "FortsNewMap",
              children: Lt("clientGameLobby:new")
            })]
          })
        }),
        cards: null
      })
    }

    function Ip(tt) {
      let {
        store: pt
      } = tt;
      const {
        t: ht
      } = (0, ft.A)(), Lt = (0, it.i)(gt, pt.board).wire[4];
      return 0 === Lt.length ? null : (0, Jt.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, Jt.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Jt.jsx)(Lp, {
            className: "FortsStarBoardIcon"
          }), ht("snowballFortsHud:starBoard")]
        }), Lt.map(((tt, pt) => {
          let [ht, Lt] = tt;
          return (0, Jt.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Jt.jsx)("b", {
              children: pt + 1
            }), (0, Jt.jsx)("span", {
              children: ht
            }), (0, Jt.jsxs)("em", {
              children: ["\u2b50 ", Lt]
            })]
          }, ht)
        })), (0, Jt.jsx)("div", {
          className: "FortsStarBoardHint",
          children: ht("snowballFortsHud:starBoardHint")
        })]
      })
    }
    const Qp = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function Yp(tt) {
      let {
        store: pt
      } = tt;
      const {
        t: ht
      } = (0, ft.A)(), Lt = (0, it.i)(Pt, pt.item), Rt = (0, ot.i)(Lt.endsAt);
      if (!Lt.item || Rt <= 0) return null;
      const At = Ut[Lt.item];
      return (0, Jt.jsxs)("div", {
        className: Ot()("FortsItemChip", `Item-${Lt.item}`),
        children: [(0, Jt.jsx)(kp, {
          icon: Lt.item,
          className: "FortsItemBadge"
        }), (0, Jt.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Jt.jsxs)("div", {
            className: "FortsItemName",
            children: [ht(xt[Lt.item]), At > 0 && (0, Jt.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: At
              }, ((tt, pt) => (0, Jt.jsx)("i", {
                className: Ot()({
                  Spent: pt >= Lt.charges
                })
              }, pt)))
            })]
          }), (0, Jt.jsx)("div", {
            className: "FortsItemHint",
            children: ht(Qp[Lt.item])
          }), (0, Jt.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Jt.jsx)("i", {
              style: {
                animationDuration: `${Lt.ms}ms`,
                animationDelay: `${Math.round(1e3*Rt-Lt.ms)}ms`
              }
            })
          })]
        })]
      }, `${Lt.item}${Lt.endsAt}`)
    }
    const Bp = (0, Gt.forwardRef)((function(tt, pt) {
        let {
          item: ht
        } = tt;
        const {
          t: Lt
        } = (0, ft.A)(), {
          Icon: Rt,
          fill: At
        } = ep[ht && ht in ep ? ht : "crate"];
        return (0, Jt.jsxs)("div", {
          ref: pt,
          className: "FortsMarker Kind-crate",
          children: [(0, Jt.jsx)("div", {
            className: `FortsCrateBadge Fill-${At}`,
            children: (0, Jt.jsx)(Rt, {
              className: "FortsMarkerIcon"
            })
          }), (0, Jt.jsx)("span", {
            children: Lt(ht && ht in xt ? xt[ht] : "snowballFortsHud:grab")
          })]
        })
      })),
      Dp = "--fortsTopBarBottom",
      Mp = 2 * Math.PI * 15;

    function Cp(tt) {
      let {
        store: pt,
        reticle: ht,
        markers: Lt
      } = tt;
      const Rt = (0, it.i)(lt, pt.round),
        At = (0, it.i)(Xt, pt.self),
        bt = (0, it.i)(st, pt.toasts),
        Ut = (0, it.i)(dt, pt.markers),
        Gt = (0, it.i)(ut, pt.frozenBy),
        et = "roundEnd" === (0, it.i)(Wt, pt.roundEnd).wire[0],
        kt = "round" === Rt.wire[0] ? Rt.wire[1] : null,
        mt = Tp(pt);
      return (0, Jt.jsxs)(Jt.Fragment, {
        children: [(0, Jt.jsx)(dp, {
          wire: Ut,
          markers: Lt
        }), (0, Jt.jsx)(sp, {
          self: At,
          frozenByName: Gt[0],
          markers: Lt
        }), (0, Jt.jsx)(Xp, {
          reticle: ht
        }), kt && (0, Jt.jsx)(rp, {
          shown: mt.shown,
          team: kt,
          close: mt.close
        }), (0, Jt.jsx)(bp, {
          store: pt
        }), (0, Jt.jsx)(Wp, {
          toast: bt.big,
          className: "FortsBig"
        }), !et && (0, Jt.jsx)(jp, {
          round: Rt,
          markers: Lt,
          intro: mt.shown
        }), !kt && (0, Jt.jsx)(op, {
          store: pt,
          roundOver: et
        }), !kt && !et && (0, Jt.jsx)(Ip, {
          store: pt
        }), (0, Jt.jsxs)(rt.i, {
          children: [(0, Jt.jsx)(Yp, {
            store: pt
          }), (0, Jt.jsx)(Wp, {
            toast: bt.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const jp = (0, Gt.memo)((function(tt) {
      let {
        round: pt,
        markers: ht,
        intro: Lt
      } = tt;
      const {
        t: Rt
      } = (0, ft.A)(), [At, bt] = (0, Gt.useState)(null), {
        top: Ut
      } = (0, Kt.r)(At), et = "round" === pt.wire[0] ? pt.wire[5] : null;
      if ((0, Gt.useLayoutEffect)((() => {
          if (!At) return;
          const tt = At.querySelector(".FortsClock"),
            pt = () => {
              var pt, Lt;
              const Rt = (null !== tt && void 0 !== tt ? tt : At).getBoundingClientRect().bottom;
              ht.setTopBarBottom(Rt), ht.refreshRootFont();
              const bt = null !== (pt = null === (Lt = At.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== pt ? pt : 0;
              document.documentElement.style.setProperty(Dp, `${Math.ceil(Rt-bt)}px`)
            };
          pt();
          const Lt = new ResizeObserver(pt);
          return Lt.observe(At), null === tt || void 0 === tt || tt.addEventListener("transitionend", pt), tt && Lt.observe(tt), () => {
            Lt.disconnect(), null === tt || void 0 === tt || tt.removeEventListener("transitionend", pt), ht.setTopBarBottom(0), document.documentElement.style.removeProperty(Dp)
          }
        }), [At, Ut, et, ht]), "round" !== pt.wire[0]) return null;
      const [, kt, mt, Tt, , rt] = pt.wire, it = mt / Tt * 100;
      return (0, Jt.jsxs)("div", {
        ref: bt,
        className: Ot()("FortsTopBar", `You-${kt}`, `Phase-${rt}`),
        style: null === Ut ? void 0 : {
          top: Ut
        },
        children: [(0, Jt.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Jt.jsx)(tp, {
            className: "FortsCrestIcon"
          }), (0, Jt.jsx)("span", {
            children: Rt("snowballFortsHud:ice")
          }), "Ice" === kt && (0, Jt.jsx)("em", {
            children: Rt("snowballFortsHud:you")
          })]
        }), (0, Jt.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Jt.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${it}%`
            }
          }), (0, Jt.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${it}%`
            }
          }, mt)]
        }), (0, Jt.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Jt.jsx)(pp, {
            className: "FortsCrestIcon"
          }), (0, Jt.jsx)("span", {
            children: Rt("snowballFortsHud:snow")
          }), "Snow" === kt && (0, Jt.jsx)("em", {
            children: Rt("snowballFortsHud:you")
          })]
        }), (0, Jt.jsx)(lp, {
          round: pt
        }), (0, Jt.jsx)(fp, {
          shown: Lt,
          team: kt
        })]
      })
    }));

    function lp(tt) {
      let {
        round: pt
      } = tt;
      const {
        t: ht
      } = (0, ft.A)(), Lt = Math.max(0, Math.ceil((0, ot.i)(pt.endsAt)));
      if ("round" !== pt.wire[0]) return null;
      const Rt = pt.wire[5],
        At = "starting" === Rt ? Math.ceil(pt.wire[4] / 1e3) : Lt,
        bt = "starting" !== Rt && Lt <= 10;
      return (0, Jt.jsxs)("div", {
        className: Ot()("FortsClock", {
          Urgent: bt
        }),
        children: ["blizzard" === Rt && (0, Jt.jsx)("span", {
          className: "FortsClockTag",
          children: ht("snowballFortsHud:blizzard")
        }), "suddenDeath" === Rt && (0, Jt.jsx)("span", {
          className: "FortsClockTag",
          children: ht("snowballFortsHud:suddenDeath")
        }), (0, Jt.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(At / 60), ":", String(At % 60).padStart(2, "0")]
        }, bt ? At : "time")]
      })
    }
    const Xp = (0, Gt.memo)((function(tt) {
      let {
        reticle: pt
      } = tt;
      return (0, Jt.jsxs)("div", {
        className: "FortsReticle",
        ref: pt.bindElement,
        children: [(0, Jt.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Jt.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Jt.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Mp
            }
          }), (0, Jt.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Jt.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Jt.jsx)(tp, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function sp(tt) {
      let {
        self: pt,
        frozenByName: ht,
        markers: Lt
      } = tt;
      const {
        t: Rt
      } = (0, ft.A)(), At = (0, ot.i)(pt.frozenEndsAt), bt = 0 !== pt.frozenEndsAt && At > 0, Ut = (0, ot.i)(pt.protectedEndsAt) > 0 && 0 !== pt.protectedEndsAt;
      return qt("FortsStateFrozen", bt), bt ? (0, Jt.jsxs)("div", {
        className: Ot()("FortsFrozen", {
          Thawing: pt.thawing
        }),
        children: [(0, Jt.jsx)("div", {
          className: "FortsFrost"
        }), (0, Jt.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Jt.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Jt.jsx)(tp, {
              className: "FortsFrozenIcon"
            }), Rt("snowballFortsHud:frozen")]
          }), ht && (0, Jt.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Jt.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Lt.bindArrow,
              children: "\u25b2"
            }), Rt("snowballFortsHud:frozenBy", {
              name: St(ht)
            })]
          }), (0, Jt.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Jt.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Jt.jsx)("i", {
                style: {
                  animationDuration: `${pt.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*At-pt.frozenMs)}ms`
                }
              }, pt.frozenEndsAt)
            }), (0, Jt.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(At)
            })]
          }), (0, Jt.jsx)("div", {
            className: "FortsFrozenHint",
            children: pt.thawing ? Rt("snowballFortsHud:thawing") : Rt("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Ut ? (0, Jt.jsx)("div", {
        className: "FortsSafe",
        children: Rt("snowballFortsHud:safe")
      }) : null
    }
    const dp = (0, Gt.memo)((function(tt) {
      let {
        wire: pt,
        markers: ht
      } = tt;
      const {
        t: Lt
      } = (0, ft.A)();
      return (0, Jt.jsxs)("div", {
        ref: ht.bindRoot,
        className: "FortsMarkers",
        children: [(0, Jt.jsxs)("div", {
          ref: ht.bindThawBar,
          className: "FortsThawBar",
          children: [(0, Jt.jsx)("span", {
            children: Lt("snowballFortsHud:thawingFriend")
          }), (0, Jt.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, Jt.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, Jt.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, Jt.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: pt.map(((tt, pt) => {
            let [Lt] = tt;
            return "frozenFriend" === Lt ? (0, Jt.jsxs)("g", {
              ref: ht.bindRing(pt),
              children: [(0, Jt.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, Jt.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${Lt}${pt}`) : null
          }))
        }), pt.map(((tt, pt) => {
          let [Rt, , , , At, , bt] = tt;
          return "streak" === Rt ? (0, Jt.jsxs)("div", {
            ref: ht.bindMarker(pt),
            className: "FortsMarker Kind-streak",
            children: [(0, Jt.jsx)(Lp, {
              className: "FortsMarkerIcon"
            }), (0, Jt.jsx)("span", {
              children: Lt("snowballFortsHud:streak", {
                count: At
              })
            })]
          }, `${Rt}${pt}`) : "crate" === Rt ? (0, Jt.jsx)(Bp, {
            ref: ht.bindMarker(pt),
            item: null !== bt && void 0 !== bt ? bt : ""
          }, `${Rt}${pt}`) : "present" === Rt ? (0, Jt.jsxs)("div", {
            ref: ht.bindMarker(pt),
            className: "FortsMarker Kind-present",
            children: [(0, Jt.jsx)(hp, {
              className: "FortsMarkerIcon"
            }), (0, Jt.jsx)("span", {
              children: Lt("snowballFortsHud:grab")
            })]
          }, `${Rt}${pt}`) : (0, Jt.jsxs)("div", {
            ref: ht.bindMarker(pt),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, Jt.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, Jt.jsx)(tp, {
                className: "FortsMarkerIcon"
              }), (0, Jt.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, Jt.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, Jt.jsx)("span", {
              className: "FortsThawOut",
              children: Lt("snowballFortsHud:thaw")
            }), (0, Jt.jsx)("span", {
              className: "FortsThawBlocked",
              children: Lt("snowballFortsHud:thawBlocked")
            }), (0, Jt.jsxs)("span", {
              className: "FortsThawIn",
              children: [Lt("snowballFortsHud:thawStay"), " ", (0, Jt.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${Rt}${pt}`)
        }))]
      })
    }));

    function Wp(tt) {
      let {
        toast: pt,
        className: ht
      } = tt;
      const {
        t: Lt
      } = (0, ft.A)(), Rt = function(tt) {
        const [, pt] = (0, Gt.useState)(0);
        (0, Gt.useEffect)((() => {
          if (!tt) return;
          const ht = [tt.until, tt.until + Bt].map((tt => window.setTimeout((() => {
            pt((tt => tt + 1))
          }), Math.max(0, tt - performance.now()))));
          return () => {
            for (const tt of ht) window.clearTimeout(tt)
          }
        }), [tt]);
        const ht = performance.now();
        if (!tt || ht >= tt.until + Bt) return "hidden";
        return ht >= tt.until ? "leaving" : "shown"
      }(pt);
      if ("hidden" === Rt || !pt) return null;
      const [, At, bt, , Ut] = pt.wire, {
        title: et,
        detail: kt
      } = function(tt, pt) {
        switch (pt[0]) {
          case "countdown":
            return {
              title: String(pt[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: tt(Vt[pt[1]].title), detail: tt("snowballFortsHud:toastMomentSoon", {
                seconds: pt[2]
              })
            };
          case "moment":
            return {
              title: tt(Vt[pt[1]].title), detail: tt(Vt[pt[1]].detail)
            };
          case "modifier": {
            const ht = Ht[pt[1]];
            return {
              title: tt("snowballFortsHud:toastModifier", {
                name: tt(ht.name)
              }),
              detail: tt(ht.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: tt("streakLost" === pt[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: tt("snowballFortsHud:toastStreakEnded", {
                by: St(pt[1]),
                name: St(pt[2]),
                rows: pt[3]
              })
            };
          case "streakYou":
            return {
              title: tt("snowballFortsHud:toastStreakYou", {
                count: pt[1]
              }), detail: tt("snowballFortsHud:toastStreakYouDetail")
            };
          case "streakEnemy":
            return {
              title: tt("snowballFortsHud:toastStreakEnemy", {
                name: St(pt[1])
              }), detail: tt("snowballFortsHud:toastStreakEnemyDetail", {
                rows: pt[2]
              })
            };
          case "crateDrop":
            return {
              title: pt[1] ? tt("snowballFortsHud:toastCrateFor", {
                team: tt(wt[pt[1]])
              }) : tt("snowballFortsHud:toastCrateDrop"), detail: tt(pt[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: tt("snowballFortsHud:toastAlreadyHaveItem", {
                item: tt(xt[pt[1]])
              }), detail: tt("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: tt(zt[pt[0]], {
                item: tt(xt[pt[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: tt("snowballFortsHud:toastEnemyHasItem", {
                name: St(pt[1]),
                item: tt(xt[pt[2]])
              }), detail: tt("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === pt[1] ? tt("snowballFortsHud:toastMistletoeThawedOne") : tt("snowballFortsHud:toastMistletoeThawedMany", {
                count: pt[1]
              }), detail: tt("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return pt[2] ? {
              title: tt("snowballFortsHud:toastPresentForYou"),
              detail: tt("snowballFortsHud:toastPresentGrab", {
                rows: pt[3]
              })
            } : {
              title: tt("snowballFortsHud:toastPresentFor", {
                team: tt(wt[pt[1]])
              }),
              detail: tt("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: tt("snowballFortsHud:toastGotPresent"), detail: tt("snowballFortsHud:toastPresentMoves", {
                rows: pt[1]
              })
            };
          case "almostThere":
            return {
              title: tt("snowballFortsHud:toastAlmostThere"), detail: tt("snowballFortsHud:toastPushInto", {
                team: tt(wt[pt[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [ht, Lt] = Et[pt[0]];
            return {
              title: tt(ht, {
                name: St(pt[1])
              }),
              detail: tt(Lt)
            }
          }
          default: {
            const [ht, Lt] = ct[pt[0]];
            return {
              title: tt(ht),
              detail: Lt ? tt(Lt) : ""
            }
          }
        }
      }(Lt, At), mt = (0, Jt.jsxs)("div", {
        className: Ot()(ht, `Tone-${bt}`, {
          Leaving: "leaving" === Rt,
          HasIcon: !!Ut
        }),
        children: [(0, Jt.jsx)(kp, {
          icon: Ut,
          className: `${ht}Badge`
        }), (0, Jt.jsxs)("div", {
          className: `${ht}Text`,
          children: [(0, Jt.jsx)("div", {
            className: `${ht}Title`,
            children: et
          }), kt && (0, Jt.jsx)("div", {
            className: `${ht}Detail`,
            children: kt
          })]
        })]
      }, pt.key);
      return "FortsPlate" === ht ? (0, Jt.jsx)("div", {
        className: Ot()("FortsPlateWrap", {
          Leaving: "leaving" === Rt
        }),
        children: mt
      }, pt.key) : mt
    }
    var Pp = ht(42711),
      gp = ht(42778);
    const Fp = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class np {
      constructor(tt, pt, ht) {
        this.api = tt, this.localPlayerId = pt, this.store = ht, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = vp(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = tt => {
          this.bar = tt ? {
            root: tt,
            fill: tt.querySelector(".FortsThawBarFill"),
            seconds: tt.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = tt => {
          this.root = tt, this.shownSelfFrozen = !1
        }, this.bindArrow = tt => {
          this.arrow = tt, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.FY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = vp()
        }, window.addEventListener("resize", this.FY)
      }
      bindMarker(tt) {
        let pt = this.refs.get(tt);
        return pt || (pt = pt => {
          this.shownFlags.delete(tt), this.shownEdgeDeg.delete(tt), pt ? this.markers.set(tt, {
            marker: pt,
            meter: pt.querySelector(".FortsThawMeterFill"),
            seconds: pt.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(tt)
        }, this.refs.set(tt, pt)), pt
      }
      bindRing(tt) {
        let pt = this.ringRefs.get(tt);
        return pt || (pt = pt => {
          pt ? this.rings.set(tt, {
            group: pt,
            paths: [...pt.querySelectorAll("path")]
          }) : this.rings.delete(tt)
        }, this.ringRefs.set(tt, pt)), pt
      }
      setTopBarBottom(tt) {
        this.topBarBottom = tt
      }
      refreshRootFont() {
        this.rootFontPx = vp()
      }
      frame(tt) {
        const pt = (50 - tt.screenBandPct.y) / 100 * this.viewport.height,
          ht = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + pt
          },
          Lt = this.api.checkValid(this.localPlayerId) ? this.api.EY(this.localPlayerId) : null,
          Rt = performance.now(),
          bt = this.store.self.frozenEndsAt > Rt;
        this.root && bt !== this.shownSelfFrozen && (this.shownSelfFrozen = bt, this.root.classList.toggle("SelfFrozen", bt)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((tt => {
          let [pt] = tt;
          return "frozenFriend" === pt
        })).length));
        let Ut = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Gt = (this.touch ? 3 : 2.5) * this.rootFontPx,
          et = this.store.markers.map(((tt, pt) => pt)).sort(((tt, pt) => {
            var ht, Lt;
            return (null !== (ht = Fp[this.store.markers[tt][0]]) && void 0 !== ht ? ht : 9) - (null !== (Lt = Fp[this.store.markers[pt][0]]) && void 0 !== Lt ? Lt : 9)
          }));
        for (const kt of et) {
          const [pt, et, mt, Tt, Ot, rt] = this.store.markers[kt], ft = this.markers.get(kt);
          if (!ft) continue;
          this.target[0] = et, this.target[1] = mt + 3.3, this.target[2] = Tt;
          const Kt = tt.projectWorldPosToViewport(this.target),
            it = null !== Kt && void 0 !== Kt ? Kt : tt.projectWorldPosToScreenPos(this.target),
            qt = (0, gp.c)({
              x: it.x,
              y: it.y,
              text: Kt
            }, ht, this.viewport),
            ot = !Kt || qt.x !== it.x || qt.y !== it.y;
          if (ot && this.touch && qt.y > 55 && (qt.x = Math.min(qt.x, 78)), ot) {
            this.spreadOnEdge(qt);
            const tt = Math.round(180 * Math.atan2((qt.y - 50) / 100 * this.viewport.height, (qt.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(kt) !== tt && (this.shownEdgeDeg.set(kt, tt), ft.marker.style.setProperty("--edgeDeg", 5 * tt + "deg"))
          }
          ot || this.spreadOnScreen(qt);
          const It = !ot && Math.hypot((qt.x - 50) / 100 * this.viewport.width, (qt.y - 50) / 100 * this.viewport.height) < Gt;
          if (this.showFlags(kt, ft.marker, ot, It), (0, Pp.d)(ft.marker, Math.round(100 * qt.x) / 100, Math.round(100 * qt.y) / 100), "frozenFriend" === pt) {
            const pt = Lt && !bt ? Math.hypot(Lt[0] - et, Lt[2] - Tt) : 1 / 0,
              ht = this.runThaw(kt, ft, pt <= At, Ot, rt, Rt);
            pt <= At && (Ut = Math.max(Ut, ht)), this.drawRing(kt, tt, et, mt, Tt, pt)
          }
        }
        this.showBar(Ut), this.turnArrow(tt.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.FY), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(tt, pt, ht, Lt, Rt, At) {
        let Ut = this.thaw.get(tt);
        Ut || (Ut = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(tt, Ut)), ht && !Ut.inRange && (Ut.enteredAt = At);
        let Gt = 0;
        var et;
        (Rt && (Gt = Lt + (At - this.store.markersAt) / bt * 100), ht && (Gt = Math.max(Gt, (At - Ut.enteredAt) / bt * 100)), Gt = ht || Rt ? Math.min(100, Math.max(Gt, Ut.shownPct)) : 0, ht !== Ut.inRange && (Ut.inRange = ht, pt.marker.classList.toggle("InRange", ht)), Math.round(Gt) !== Math.round(Ut.shownPct)) && (null === (et = pt.meter) || void 0 === et || et.style.setProperty("stroke-dashoffset", String(100 - Math.round(Gt))));
        Ut.shownPct = Gt;
        const kt = Zp(Gt);
        return pt.seconds && kt !== Ut.seconds && (Ut.seconds = kt, pt.seconds.textContent = kt), Gt
      }
      showFlags(tt, pt, ht, Lt) {
        const Rt = (ht ? 1 : 0) | (Lt ? 2 : 0);
        this.shownFlags.get(tt) === Rt && this.shownMarkerEls.get(tt) === pt || (this.shownFlags.set(tt, Rt), this.shownMarkerEls.set(tt, pt), pt.classList.toggle("AtEdge", ht), pt.classList.toggle("NearCentre", Lt))
      }
      spreadOnScreen(tt) {
        const {
          width: pt,
          height: ht
        } = this.viewport;
        for (let Lt = 0; Lt < 4; Lt++) {
          const Lt = this.screenPlaced.find((Lt => Math.hypot((Lt.x - tt.x) / 100 * pt, (Lt.y - tt.y) / 100 * ht) < 52));
          if (!Lt) break;
          const Rt = tt.x >= Lt.x ? 1 : -1;
          tt.x = Math.max(2, Math.min(98, Lt.x + Rt * (60 / pt) * 100))
        }
        this.screenPlaced.push({
          x: tt.x,
          y: tt.y
        })
      }
      spreadOnEdge(tt) {
        const {
          width: pt,
          height: ht
        } = this.viewport, Lt = Math.abs(tt.x - 50) / 100 >= Math.abs(tt.y - 50) / 100 - .001 && (tt.x < 10 || tt.x > 90);
        for (let Rt = 0; Rt < 6; Rt++) {
          if (!this.edgePlaced.some((Lt => Math.hypot((Lt.x - tt.x) / 100 * pt, (Lt.y - tt.y) / 100 * ht) < 48))) break;
          Lt ? tt.y = Math.min(90, tt.y + 48 / ht * 100) : tt.x = Math.min(90, tt.x + 48 / pt * 100)
        }
        this.edgePlaced.push({
          x: tt.x,
          y: tt.y
        })
      }
      showBar(tt) {
        var pt;
        if (!this.bar) return;
        const ht = Math.round(tt);
        if (ht === this.barShownPct) return;
        const Lt = ht >= 0;
        if (Lt !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Lt), this.barShownPct = ht, ht < 0) return;
        null === (pt = this.bar.fill) || void 0 === pt || pt.style.setProperty("transform", `scaleX(${ht/100})`);
        const Rt = Zp(tt);
        this.bar.seconds && Rt !== this.barSeconds && (this.barSeconds = Rt, this.bar.seconds.textContent = Rt)
      }
      keepThawFor(tt) {
        tt !== this.shownCount && (this.shownCount = tt, this.thaw.clear())
      }
      drawRing(tt, pt, ht, Lt, Rt, bt) {
        var Ut;
        const Gt = this.rings.get(tt);
        if (!Gt) return;
        const et = bt <= At;
        Gt.group.classList.contains("InRange") !== et && Gt.group.classList.toggle("InRange", et);
        let kt = "";
        if (bt <= 24) {
          let tt = !1;
          for (let bt = 0; bt <= 40; bt++) {
            const Ut = bt / 40 * Math.PI * 2;
            this.target[0] = ht + Math.cos(Ut) * At, this.target[1] = Lt + .06, this.target[2] = Rt + Math.sin(Ut) * At;
            const Gt = pt.projectWorldPosToViewport(this.target);
            Gt ? (kt += `${tt?"L":"M"}${Gt.x.toFixed(2)} ${Gt.y.toFixed(2)}`, tt = !0) : tt = !1
          }
        }
        if ((null === (Ut = Gt.paths[0]) || void 0 === Ut ? void 0 : Ut.getAttribute("d")) !== kt)
          for (const At of Gt.paths) At.setAttribute("d", kt)
      }
      turnArrow(tt) {
        const [pt, ht, Lt] = this.store.frozenBy;
        if (!this.arrow || !pt || !this.api.checkValid(this.localPlayerId)) return;
        const Rt = this.api.EY(this.localPlayerId),
          At = Math.round(180 * (Math.atan2(ht - Rt[0], Lt - Rt[2]) - tt) / Math.PI);
        At !== this.shownArrowDeg && (this.shownArrowDeg = At, this.arrow.style.transform = `rotate(${At}deg)`)
      }
    }
    const vp = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Zp = tt => `${Math.max(0,(100-tt)/100*1.5).toFixed(1)}s`,
      yp = "FortsHudActive";
    class Np {
      constructor(tt, pt, ht) {
        this.api = tt, this.localPlayerId = pt, this.store = ht, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = tt => {
          this.element = tt, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, document.body.classList.add(yp)
      }
      frame() {
        const tt = this.element;
        if (!tt) return;
        const pt = performance.now(),
          {
            reloadEndsAt: ht,
            reloadMs: Lt,
            frozenEndsAt: Rt
          } = this.store.self,
          At = Rt > pt,
          bt = Math.max(0, ht - pt),
          Ut = Math.round(48 * (1 - Math.min(1, bt / Lt))) / 48;
        Ut !== this.shownFill && (this.shownFill = Ut, tt.style.setProperty("--fortsReload", String(Ut)));
        const Gt = 0 === bt;
        Gt !== this.shownReady && (Gt && !1 === this.shownReady && !At && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Gt, tt.classList.toggle("Ready", Gt)), At !== this.shownFrozen && (this.shownFrozen = At, tt.classList.toggle("Frozen", At))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      tapped() {
        const {
          reloadEndsAt: tt,
          frozenEndsAt: pt
        } = this.store.self, ht = performance.now();
        tt <= ht || pt > ht || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const tt of this.timers.values()) window.clearTimeout(tt);
        document.body.classList.remove(yp), this.element = null
      }
      flash(tt, pt) {
        const ht = this.element;
        ht && (ht.classList.remove(tt), ht.offsetWidth, ht.classList.add(tt), window.clearTimeout(this.timers.get(tt)), this.timers.set(tt, window.setTimeout((() => {
          ht.classList.remove(tt)
        }), pt)))
      }
    }
    class wp {
      constructor(tt) {
        this.api = tt, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(tt, pt) {
        const ht = document.createElement("div");
        ht.className = "FortsSplat Froze", ht.hidden = !0;
        for (let Rt = 0; Rt < 8; Rt++) {
          const tt = document.createElement("i");
          tt.style.rotate = 45 * Rt + "deg", ht.append(tt)
        }
        const Lt = document.createElement("b");
        Lt.textContent = "FROZEN!", ht.append(Lt), this.root.append(ht), this.splats.push({
          element: ht,
          victimId: tt,
          feet: pt,
          until: performance.now() + 800
        })
      }
      frame(tt) {
        if (0 === this.splats.length) return;
        const pt = performance.now();
        this.splats = this.splats.filter((ht => {
          var Lt;
          if (pt >= ht.until) return ht.element.remove(), !1;
          const Rt = null !== (Lt = this.api.getPositionView(ht.victimId)) && void 0 !== Lt ? Lt : ht.feet;
          this.target[0] = Rt[0], this.target[1] = Rt[1] + 1.1, this.target[2] = Rt[2];
          const At = tt.projectWorldPosToViewport(this.target);
          return (0, Pp.f)(ht.element, !At), At && (0, Pp.d)(ht.element, At.x, At.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const xp = {
      ...mt.h,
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
    const Hp = function(tt, pt, ht, Lt) {
      let {
        localPlayerId: Rt
      } = Lt;
      const At = new Nt;
      let bt = null,
        Ut = null,
        mt = null,
        Tt = null,
        Ot = null;
      return {
        onCreate: tt => {
          bt = new Np(tt, Rt, At), Ut = new np(tt, Rt, At), mt = new wp(tt), Tt = new kt.b(tt, xp), Ot = (0, et.L)((0, Gt.createElement)(Cp, {
            store: At,
            reticle: bt,
            markers: Ut
          }))
        },
        onClose: () => {
          var tt, pt, ht, Lt, Rt;
          null === (tt = Ot) || void 0 === tt || tt(), null === (pt = bt) || void 0 === pt || pt.dispose(), bt = null, null === (ht = Ut) || void 0 === ht || ht.dispose(), Ut = null, null === (Lt = mt) || void 0 === Lt || Lt.dispose(), mt = null, null === (Rt = Tt) || void 0 === Rt || Rt.dispose(), Tt = null, At.dispose()
        },
        onAfterRender: (tt, pt) => {
          var ht, Lt, Rt, Gt;
          null === (ht = bt) || void 0 === ht || ht.frame(), null === (Lt = Ut) || void 0 === Lt || Lt.frame(pt), null === (Rt = mt) || void 0 === Rt || Rt.frame(pt), null === (Gt = Tt) || void 0 === Gt || Gt.onAfterRender(pt.cameraPosition, function(tt) {
            const pt = tt.round.wire;
            return "round" !== pt[0] ? 0 : "blizzard" === pt[5] || "suddenDeath" === pt[5] ? 1 : .25
          }(At))
        },
        onPlayerClick: tt => {
          var pt;
          tt === Rt && (null === (pt = bt) || void 0 === pt || pt.tapped())
        },
        onReceivedMessageFromServer: (tt, pt) => {
          switch (tt) {
            case "fortsRound":
              At.receiveRound(pt);
              break;
            case "fortsSelf":
              At.receiveSelf(pt);
              break;
            case "fortsToast":
              At.receiveToast(pt);
              break;
            case "fortsIntro":
              At.receiveIntro(pt);
              break;
            case "fortsHit": {
              var ht, Lt;
              const [tt, Rt, At, Ut] = pt;
              null === (ht = bt) || void 0 === ht || ht.hit(), null === (Lt = mt) || void 0 === Lt || Lt.add(tt, [Rt, At, Ut]);
              break
            }
            case "fortsFrozenBy":
              At.receiveFrozenBy(pt);
              break;
            case "fortsMarkers":
              At.receiveMarkers(pt);
              break;
            case "fortsBoard":
              At.receiveBoard(pt);
              break;
            case "fortsItem":
              At.receiveItem(pt);
              break;
            case "fortsRoundEnd":
              At.receiveRoundEnd(pt)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);