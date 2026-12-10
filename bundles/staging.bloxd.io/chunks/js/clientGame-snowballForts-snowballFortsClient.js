export const id = 35;
export const ids = [35];
export const modules = {
  64530: (ff, tf, If) => {
    function bf(ff, tf, If) {
      var bf;
      const {
        width: ef,
        height: Lf
      } = If, nf = null !== (bf = ff.text) && void 0 !== bf ? bf : ff, Ef = (nf.x / 100 - .5) * ef, af = (nf.y / 100 - .5) * Lf, df = ef / 2 - tf.x;
      if (null !== ff.text && Math.abs(Ef) <= df && af >= tf.top - Lf / 2 && af <= Lf / 2 - tf.bottom) return {
        x: nf.x,
        y: nf.y
      };
      const sf = Math.min(0 === Ef ? 1 / 0 : df / Math.abs(Ef), af > 0 ? (Lf / 2 - tf.bottom) / af : af < 0 ? (tf.top - Lf / 2) / af : 1 / 0);
      return !Number.isFinite(sf) || sf < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Ef * sf / ef * 100,
        y: 50 + af * sf / Lf * 100
      }
    }
    If.d(tf, {
      c: () => bf
    })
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
  64838: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => qt
    });
    let bf = function(ff) {
      return ff[ff.Info = 0] = "Info", ff[ff.Own = 1] = "Own", ff[ff.Present = 2] = "Present", ff[ff.Urgent = 3] = "Urgent", ff
    }({});
    const ef = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      Lf = 2.5,
      nf = 1500,
      Ef = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var af = If(77),
      df = If(3982),
      sf = If(64607),
      Df = If(64612),
      zf = If(1293),
      uf = If.n(zf),
      Xf = If(40495),
      of = If(1379),
      Cf = If(37571),
      wf = If(1761);

    function Uf(ff, tf) {
      (0, af.useLayoutEffect)((() => {
        if (!tf) return;
        const If = document.documentElement.classList;
        return If.add(ff), () => {
          If.remove(ff)
        }
      }), [ff, tf])
    }
    var Jf = If(40519),
      rf = If(28),
      Tf = If(36),
      Of = If(64191);
    const kf = 180,
      Kf = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function lf(ff, tf, If) {
      const [, , ...bf] = ff;
      return [tf, If, ...bf]
    }

    function Bf(ff, tf, If) {
      const bf = JSON.stringify(tf.wire[1]),
        ef = ff.waiting.filter((ff => JSON.stringify(ff.wire[1]) !== bf)),
        Lf = tf.wire[5],
        nf = ef.findIndex((ff => ff.wire[5] < Lf)),
        Ef = -1 === nf ? [...ef, tf] : [...ef.slice(0, nf), tf, ...ef.slice(nf)];
      if (Ef.length > 4) {
        const ff = Ef[Ef.length - 1].wire[5];
        Ef.splice(Ef.findIndex((tf => tf.wire[5] === ff)), 1)
      }
      const {
        plate: af
      } = ff, df = null !== af && af.until > If ? {
        ...af,
        until: Math.max(If, Math.min(af.until, ff.plateShownAt + 1800))
      } : af;
      return {
        ...ff,
        plate: df,
        waiting: Ef
      }
    }

    function Qf(ff, tf) {
      let If = ff;
      if (If.big && tf >= If.big.until + kf && (If = {
          ...If,
          big: null
        }), If.plate && tf < If.plate.until + kf) return If;
      const bf = If.waiting.filter((ff => tf - ff.at < 8e3));
      if (0 === bf.length) return null === If.plate && 0 === If.waiting.length ? If : {
        ...If,
        plate: null,
        waiting: []
      };
      const [ef, ...Lf] = bf, nf = Lf.length > 0 ? Math.min(ef.wire[3], 1800) : ef.wire[3];
      return {
        ...If,
        plate: {
          ...ef,
          until: tf + nf
        },
        plateShownAt: tf,
        waiting: Lf
      }
    }
    const Yf = "fortsRoundChanged",
      Af = "fortsSelfChanged",
      Sf = "fortsToastChanged",
      Vf = "fortsMarkersChanged",
      jf = "fortsRoundEndChanged",
      Rf = "fortsFrozenByChanged",
      Pf = "fortsItemChanged",
      yf = "fortsBoardChanged",
      mf = "fortsIntroChanged",
      hf = ["", !1, 0, 0, []],
      vf = "snowballFortsHintsSeen";

    function Nf() {
      var ff;
      return null !== (ff = Tf.l.getItem(vf)) && void 0 !== ff ? ff : []
    }

    function Gf(ff) {
      var tf;
      const If = ff[1][0];
      return null !== (tf = ef.find((ff => ff === If))) && void 0 !== tf ? tf : null
    }
    class Zf {
      constructor() {
        this.round = {
          wire: ["none"],
          endsAt: 0
        }, this.self = {
          frozenEndsAt: 0,
          frozenMs: 1,
          thawing: !1,
          protectedEndsAt: 0
        }, this.toasts = Kf, this.intro = {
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
          wire: hf,
          startsAt: 0
        }, this.toastKey = 0, this.toastTimer = 0
      }
      receiveRound(ff) {
        const tf = "round" === ff[0] && "starting" !== ff[5] ? (0, Of.c)(ff[4], this.round.endsAt) : 0;
        this.round = {
          wire: ff,
          endsAt: tf
        }, "round" === ff[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === ff[0] && this.receiveBoard(hf), rf.f.Os(Yf, this.round, !0)
      }
      receiveSelf(ff) {
        let [, , tf, If, bf] = ff;
        const ef = performance.now(),
          Lf = this.self.frozenEndsAt > ef;
        this.self = {
          frozenEndsAt: tf > 0 ? ef + tf : 0,
          frozenMs: tf > 0 ? Lf ? this.self.frozenMs : tf : 1,
          thawing: If,
          protectedEndsAt: bf > 0 ? ef + bf : 0
        }, rf.f.Os(Af, this.self, !0)
      }
      receiveToast(ff) {
        const tf = this.unseenOnly(ff);
        tf && this.setToasts(function(ff, tf, If, ef) {
          const Lf = {
            wire: tf,
            key: If,
            at: ef,
            until: ef + tf[3]
          };
          if ("big" === tf[0]) {
            if (tf[5] === bf.Urgent || ef - ff.lastBigAt >= 15e3) {
              const {
                big: tf
              } = ff;
              return Qf({
                ...null !== tf && tf.until - ef > tf.wire[3] / 2 && tf.wire[5] !== bf.Urgent ? Bf(ff, {
                  ...tf,
                  at: ef,
                  wire: lf(tf.wire, "plate", tf.wire[1])
                }, ef) : ff,
                big: Lf,
                lastBigAt: ef
              }, ef)
            }
            return Qf(Bf(ff, {
              ...Lf,
              wire: lf(tf, "plate", tf[1])
            }, ef), ef)
          }
          return Qf(Bf(ff, Lf, ef), ef)
        }(this.toasts, tf, ++this.toastKey, performance.now()))
      }
      receiveIntro(ff) {
        let [tf, If, bf, ef] = ff;
        this.intro = {
          map: tf,
          isNew: If,
          modifier: bf,
          key: this.intro.key + 1,
          until: performance.now() + ef
        }, rf.f.Os(mf, this.intro, !0)
      }
      receiveMarkers(ff) {
        this.markers = ff, this.markersAt = performance.now(), rf.f.Os(Vf, this.markers, !0)
      }
      receiveRoundEnd(ff) {
        const tf = "roundEnd" === ff[0] ? performance.now() + ff[6] : 0;
        this.roundEnd = {
          wire: ff,
          key: this.roundEnd.key + 1,
          closesAt: tf
        }, rf.f.Os(jf, this.roundEnd, !0)
      }
      receiveItem(ff) {
        let [tf, If, bf, ef] = ff;
        this.item = {
          item: tf,
          charges: If,
          endsAt: performance.now() + bf,
          ms: Math.max(1, ef)
        }, rf.f.Os(Pf, this.item, !0)
      }
      receiveBoard(ff) {
        this.board = {
          wire: ff,
          startsAt: (0, Of.c)(ff[2], this.board.startsAt)
        }, rf.f.Os(yf, this.board, !0)
      }
      receiveFrozenBy(ff) {
        this.frozenBy = ff, rf.f.Os(Rf, this.frozenBy, !0)
      }
      unseenOnly(ff) {
        const tf = Gf(ff);
        return tf && Nf().includes(tf) ? "warmGot" === tf ? lf(ff, ff[0], ["warmReady"]) : null : ff
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(ff) {
        var tf;
        window.clearTimeout(this.toastTimer);
        const {
          plate: If
        } = ff;
        If && If.key !== (null === (tf = this.toasts.plate) || void 0 === tf ? void 0 : tf.key) && function(ff) {
          const tf = Gf(ff),
            If = Nf();
          tf && !If.includes(tf) && Tf.l.setItem(vf, [...If, tf])
        }(If.wire), ff !== this.toasts && (this.toasts = ff, rf.f.Os(Sf, this.toasts, !0));
        const bf = function(ff) {
          const tf = [ff.big, ff.plate].filter((ff => null !== ff)).map((ff => ff.until + kf));
          return tf.length > 0 ? Math.min(...tf) : null
        }(ff);
        null !== bf && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(Qf(this.toasts, performance.now()))
        }), Math.max(0, bf - performance.now())))
      }
    }
    const xf = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      Mf = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Wf = {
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
      qf = {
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
      gf = {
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
      pf = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      Ff = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function Hf(ff) {
      return ff.length > 12 ? `${ff.slice(0,12)}\u2026` : ff
    }
    var ft = If(1474);

    function tt(ff) {
      let {
        className: tf
      } = ff;
      return (0, ft.jsx)("svg", {
        className: tf,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, ft.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ff => (0, ft.jsxs)("g", {
            transform: `rotate(${ff})`,
            children: [(0, ft.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, ft.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, ft.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ff)))
        })
      })
    }

    function It(ff) {
      let {
        className: tf
      } = ff;
      return (0, ft.jsxs)("svg", {
        className: tf,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, ft.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, ft.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, ft.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, ft.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, ft.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, ft.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, ft.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function bt(ff) {
      let {
        className: tf
      } = ff;
      return (0, ft.jsxs)("svg", {
        className: tf,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, ft.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, ft.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, ft.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, ft.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function et(ff) {
      let {
        className: tf
      } = ff;
      return (0, ft.jsx)("svg", {
        className: tf,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, ft.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Lt = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      nt = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      Et = (0, af.memo)((function(ff) {
        let {
          store: tf
        } = ff;
        const {
          t: If
        } = (0, of.B)(), bf = (0, wf.f)(jf, tf.roundEnd), ef = Math.max(0, Math.ceil((0, Jf.e)(bf.closesAt))), Lf = "roundEnd" === bf.wire[0];
        if (Uf("FortsStateRoundOver", Lf), !Lf) return null;
        const [, nf, Ef, af, df, sf, , Df, zf, Xf] = bf.wire;
        return (0, ft.jsxs)("div", {
          className: uf()("FortsRoundEnd", `Result-${nf}`, Ef && `Winner-${Ef}`),
          children: [(0, ft.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, ft.jsx)("div", {
              className: "FortsRibbon",
              children: (0, ft.jsx)("span", {
                children: If(Lt[nf])
              })
            })
          }), Ef && (0, ft.jsx)("div", {
            className: "FortsRoundEndSub",
            children: If("snowballFortsHud:teamWins", {
              team: If(xf[Ef])
            })
          }), (0, ft.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, ft.jsx)(tt, {
              className: "FortsRoundEndCrest Ice"
            }), (0, ft.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, ft.jsx)("i", {
                style: {
                  width: af / df * 100 + "%"
                }
              }), (0, ft.jsx)("b", {
                style: {
                  left: af / df * 100 + "%"
                }
              })]
            }), (0, ft.jsx)(It, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, ft.jsx)("div", {
            className: "FortsRoundEndYou",
            children: If("snowballFortsHud:youStats", {
              freezes: zf,
              thaws: Xf
            })
          }), sf.length > 0 && (0, ft.jsx)("div", {
            className: "FortsAwards",
            children: sf.map((ff => {
              let [tf, bf, ef, Lf] = ff;
              return (0, ft.jsxs)("div", {
                className: uf()("FortsAward", `Team-${Lf}`),
                children: [(0, ft.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: If(nt[tf].title)
                }), (0, ft.jsx)("div", {
                  className: uf()("FortsAwardName", {
                    Long: bf.length > 14
                  }),
                  children: bf
                }), (0, ft.jsx)("div", {
                  className: "FortsAwardValue",
                  children: If(nt[tf].count, {
                    count: ef
                  })
                })]
              }, tf)
            }))
          }), (0, ft.jsxs)("div", {
            className: "FortsNextRound",
            children: [If("snowballFortsHud:toLobby", {
              seconds: ef
            }), Df && (0, ft.jsx)("b", {
              children: If("snowballFortsHud:nextMap", {
                map: Df
              })
            })]
          })]
        }, bf.key)
      }));
    var dt = If(22),
      ct = If(1708);
    const st = {
      gift: {
        Icon: bt,
        fill: "Gold"
      },
      crate: {
        Icon: function(ff) {
          let {
            className: tf
          } = ff;
          return (0, ft.jsxs)("svg", {
            className: tf,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ft.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, ft.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, ft.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, ft.jsx)("rect", {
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
        Icon: function(ff) {
          let {
            className: tf
          } = ff;
          return (0, ft.jsxs)("svg", {
            className: tf,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ft.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, ft.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ft.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, ft.jsx)("path", {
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
        Icon: function(ff) {
          let {
            className: tf
          } = ff;
          return (0, ft.jsxs)("svg", {
            className: tf,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ft.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ft.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ft.jsx)("path", {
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
        Icon: function(ff) {
          let {
            className: tf
          } = ff;
          return (0, ft.jsxs)("svg", {
            className: tf,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ft.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, ft.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, ft.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, ft.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, ft.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, ft.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, ft.jsx)("circle", {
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
        Icon: function(ff) {
          let {
            className: tf
          } = ff;
          return (0, ft.jsxs)("svg", {
            className: tf,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ft.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, ft.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ft.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ft.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ft.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, ft.jsx)("circle", {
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
        Icon: function(ff) {
          let {
            className: tf
          } = ff;
          return (0, ft.jsxs)("svg", {
            className: tf,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ft.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, ft.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: tt,
        fill: "Ice"
      },
      snowman: {
        Icon: It,
        fill: "Ice"
      },
      star: {
        Icon: et,
        fill: "Pine"
      },
      wall: {
        Icon: function(ff) {
          let {
            className: tf
          } = ff;
          return (0, ft.jsxs)("svg", {
            className: tf,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ft.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, ft.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Dt(ff) {
      let {
        icon: tf,
        className: If
      } = ff;
      if (!tf || !(tf in st)) return null;
      const {
        Icon: bf,
        fill: ef
      } = st[tf];
      return (0, ft.jsx)("div", {
        className: `FortsBadge Fill-${ef}${If?` ${If}`:""}`,
        children: (0, ft.jsx)(bf, {})
      })
    }
    const zt = "snowballFortsIntroShown";

    function ut(ff) {
      var tf;
      const If = (0, wf.f)(mf, ff.intro),
        [bf, ef] = (0, af.useState)(null);
      (0, af.useEffect)((() => {
        var ff;
        const tf = performance.now();
        if (If.until <= tf) return;
        const bf = null !== (ff = Tf.l.getItem(zt)) && void 0 !== ff ? ff : 0;
        Tf.l.setItem(zt, bf + 1);
        const Lf = bf < 3;
        ef({
          view: If,
          card: Lf,
          until: Lf ? tf + 11e3 : If.until,
          closableAt: tf + 1e3
        })
      }), [If]);
      return {
        shown: function(ff) {
          const [, tf] = (0, af.useState)(0);
          return (0, af.useEffect)((() => {
            const If = ff - performance.now();
            if (If <= 0) return;
            const bf = window.setTimeout((() => {
              tf((ff => ff + 1))
            }), If);
            return () => {
              window.clearTimeout(bf)
            }
          }), [ff]), ff > performance.now()
        }(null !== (tf = null === bf || void 0 === bf ? void 0 : bf.until) && void 0 !== tf ? tf : 0) ? bf : null,
        close: (0, af.useCallback)((() => {
          ef(null)
        }), [])
      }
    }

    function Xt(ff) {
      let {
        view: tf
      } = ff;
      const {
        t: If
      } = (0, of.B)();
      return (0, ft.jsxs)(ft.Fragment, {
        children: [tf.map, tf.isNew && (0, ft.jsx)("span", {
          className: "FortsNewMap",
          children: If("clientGameLobby:new")
        }), tf.modifier && `${tf.map?" \xb7 ":""}${If(Wf[tf.modifier].name)}`]
      })
    }

    function ot(ff) {
      var tf, If;
      let {
        shown: bf,
        team: ef,
        close: Lf
      } = ff;
      const {
        t: nf
      } = (0, of.B)(), {
        isTouchScreen: Ef
      } = (0, dt.m)(["isTouchScreen"]), df = (0, ct.u)(), [sf, Df] = (0, af.useState)(null), {
        top: zf
      } = (0, Cf.G)(sf), Xf = null !== (tf = null === bf || void 0 === bf ? void 0 : bf.card) && void 0 !== tf && tf;
      Uf("FortsStateIntro", Xf);
      const wf = null !== (If = null === bf || void 0 === bf ? void 0 : bf.closableAt) && void 0 !== If ? If : 0;
      if ((0, af.useEffect)((() => {
          if (!Xf) return;
          const ff = () => {
            performance.now() >= wf && Lf()
          };
          return window.addEventListener("pointerdown", ff, !0), () => {
            window.removeEventListener("pointerdown", ff, !0)
          }
        }), [Xf, wf, Lf]), !Xf || !bf) return null;
      const Jf = Boolean(bf.view.map || bf.view.modifier);
      return (0, ft.jsxs)("div", {
        ref: Df,
        className: uf()("FortsIntro", `Team-${ef}`),
        style: null === zf ? void 0 : {
          top: `max(${zf}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [Jf && (0, ft.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, ft.jsx)(Xt, {
            view: bf.view
          })
        }), (0, ft.jsx)("div", {
          className: "FortsIntroLead",
          children: nf("snowballFortsHud:youreOn")
        }), (0, ft.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === ef ? (0, ft.jsx)(tt, {
            className: "FortsIntroCrest"
          }) : (0, ft.jsx)(It, {
            className: "FortsIntroCrest"
          }), nf(xf[ef])]
        }), (0, ft.jsx)("div", {
          className: "FortsIntroGoal",
          children: nf("snowballFortsHud:introGoal")
        }), (0, ft.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, ft.jsx)(wt, {
            icon: "snowflake",
            text: nf("snowballFortsHud:stepThrow")
          }), (0, ft.jsx)(wt, {
            icon: "wall",
            text: nf("snowballFortsHud:stepBuild")
          }), (0, ft.jsx)(wt, {
            icon: "snowman",
            text: nf("snowballFortsHud:stepThaw")
          })]
        }), !df && (0, ft.jsx)("div", {
          className: "FortsIntroClose",
          children: nf(Ef ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, bf.view.key)
    }

    function Ct(ff) {
      let {
        shown: tf,
        team: If
      } = ff;
      const {
        t: bf
      } = (0, of.B)();
      if (!tf || tf.card) return null;
      const ef = Boolean(tf.view.map || tf.view.modifier);
      return (0, ft.jsxs)("div", {
        className: uf()("FortsTeamChip", `Team-${If}`),
        children: ["Ice" === If ? (0, ft.jsx)(tt, {
          className: "FortsTeamChipCrest"
        }) : (0, ft.jsx)(It, {
          className: "FortsTeamChipCrest"
        }), (0, ft.jsx)("b", {
          children: bf(xf[If])
        }), ef && (0, ft.jsx)("span", {
          children: (0, ft.jsx)(Xt, {
            view: tf.view
          })
        })]
      }, tf.view.key)
    }

    function wt(ff) {
      let {
        icon: tf,
        text: If
      } = ff;
      return (0, ft.jsxs)("div", {
        className: "FortsStep",
        children: [(0, ft.jsx)(Dt, {
          icon: tf,
          className: "FortsStepBadge"
        }), (0, ft.jsx)("span", {
          children: If
        })]
      })
    }
    var Ut = If(64197),
      Jt = If(64206);

    function rt(ff) {
      let {
        store: tf,
        roundOver: If
      } = ff;
      const {
        t: bf
      } = (0, of.B)(), {
        wire: ef,
        startsAt: Lf
      } = (0, wf.f)(yf, tf.board), [nf, Ef, , af] = ef, df = af > 0;
      return !nf || If && !df ? null : (0, ft.jsx)(Ut.b, {
        status: (0, ft.jsx)(Jt.l, {
          waiting: df,
          waitingFor: af,
          startsAt: Lf,
          lead: (0, ft.jsxs)(ft.Fragment, {
            children: [nf, Ef && (0, ft.jsx)("span", {
              className: "FortsNewMap",
              children: bf("clientGameLobby:new")
            })]
          })
        }),
        cards: null
      })
    }

    function Tt(ff) {
      let {
        store: tf
      } = ff;
      const {
        t: If
      } = (0, of.B)(), bf = (0, wf.f)(yf, tf.board).wire[4];
      return 0 === bf.length ? null : (0, ft.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, ft.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, ft.jsx)(et, {
            className: "FortsStarBoardIcon"
          }), If("snowballFortsHud:starBoard")]
        }), bf.map(((ff, tf) => {
          let [If, bf] = ff;
          return (0, ft.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, ft.jsx)("b", {
              children: tf + 1
            }), (0, ft.jsx)("span", {
              children: If
            }), (0, ft.jsxs)("em", {
              children: ["\u2b50 ", bf]
            })]
          }, If)
        })), (0, ft.jsx)("div", {
          className: "FortsStarBoardHint",
          children: If("snowballFortsHud:starBoardHint")
        })]
      })
    }
    const Ot = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function kt(ff) {
      let {
        store: tf
      } = ff;
      const {
        t: If
      } = (0, of.B)(), bf = (0, wf.f)(Pf, tf.item), ef = (0, Jf.e)(bf.endsAt);
      if (!bf.item || ef <= 0) return null;
      const Lf = Ef[bf.item];
      return (0, ft.jsxs)("div", {
        className: uf()("FortsItemChip", `Item-${bf.item}`),
        children: [(0, ft.jsx)(Dt, {
          icon: bf.item,
          className: "FortsItemBadge"
        }), (0, ft.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, ft.jsxs)("div", {
            className: "FortsItemName",
            children: [If(Mf[bf.item]), Lf > 0 && (0, ft.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Lf
              }, ((ff, tf) => (0, ft.jsx)("i", {
                className: uf()({
                  Spent: tf >= bf.charges
                })
              }, tf)))
            })]
          }), (0, ft.jsx)("div", {
            className: "FortsItemHint",
            children: If(Ot[bf.item])
          }), (0, ft.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, ft.jsx)("i", {
              style: {
                animationDuration: `${bf.ms}ms`,
                animationDelay: `${Math.round(1e3*ef-bf.ms)}ms`
              }
            })
          })]
        })]
      }, `${bf.item}${bf.endsAt}`)
    }
    const Kt = (0, af.forwardRef)((function(ff, tf) {
        let {
          item: If
        } = ff;
        const {
          t: bf
        } = (0, of.B)(), {
          Icon: ef,
          fill: Lf
        } = st[If && If in st ? If : "crate"];
        return (0, ft.jsxs)("div", {
          ref: tf,
          className: "FortsMarker Kind-crate",
          children: [(0, ft.jsx)("div", {
            className: `FortsCrateBadge Fill-${Lf}`,
            children: (0, ft.jsx)(ef, {
              className: "FortsMarkerIcon"
            })
          }), (0, ft.jsx)("span", {
            children: bf(If && If in Mf ? Mf[If] : "snowballFortsHud:grab")
          })]
        })
      })),
      lt = "--fortsTopBarBottom",
      Bt = 2 * Math.PI * 15;

    function Qt(ff) {
      let {
        store: tf,
        reticle: If,
        markers: bf
      } = ff;
      const ef = (0, wf.f)(Yf, tf.round),
        Lf = (0, wf.f)(Af, tf.self),
        nf = (0, wf.f)(Sf, tf.toasts),
        Ef = (0, wf.f)(Vf, tf.markers),
        af = (0, wf.f)(Rf, tf.frozenBy),
        df = "roundEnd" === (0, wf.f)(jf, tf.roundEnd).wire[0],
        sf = "round" === ef.wire[0] ? ef.wire[1] : null,
        Df = ut(tf);
      return (0, ft.jsxs)(ft.Fragment, {
        children: [(0, ft.jsx)(jt, {
          wire: Ef,
          markers: bf
        }), (0, ft.jsx)(Vt, {
          self: Lf,
          frozenByName: af[0],
          markers: bf
        }), (0, ft.jsx)(St, {
          reticle: If
        }), sf && (0, ft.jsx)(ot, {
          shown: Df.shown,
          team: sf,
          close: Df.close
        }), (0, ft.jsx)(Et, {
          store: tf
        }), (0, ft.jsx)(Rt, {
          toast: nf.big,
          className: "FortsBig"
        }), !df && (0, ft.jsx)(Yt, {
          round: ef,
          markers: bf,
          intro: Df.shown
        }), !sf && (0, ft.jsx)(rt, {
          store: tf,
          roundOver: df
        }), !sf && !df && (0, ft.jsx)(Tt, {
          store: tf
        }), (0, ft.jsxs)(Xf.i, {
          children: [(0, ft.jsx)(kt, {
            store: tf
          }), (0, ft.jsx)(Rt, {
            toast: nf.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Yt = (0, af.memo)((function(ff) {
      let {
        round: tf,
        markers: If,
        intro: bf
      } = ff;
      const {
        t: ef
      } = (0, of.B)(), [Lf, nf] = (0, af.useState)(null), {
        top: Ef
      } = (0, Cf.G)(Lf), df = "round" === tf.wire[0] ? tf.wire[5] : null;
      if ((0, af.useLayoutEffect)((() => {
          if (!Lf) return;
          const ff = Lf.querySelector(".FortsClock"),
            tf = () => {
              var tf, bf;
              const ef = (null !== ff && void 0 !== ff ? ff : Lf).getBoundingClientRect().bottom;
              If.setTopBarBottom(ef), If.refreshRootFont();
              const nf = null !== (tf = null === (bf = Lf.offsetParent) || void 0 === bf ? void 0 : bf.getBoundingClientRect().top) && void 0 !== tf ? tf : 0;
              document.documentElement.style.setProperty(lt, `${Math.ceil(ef-nf)}px`)
            };
          tf();
          const bf = new ResizeObserver(tf);
          return bf.observe(Lf), null === ff || void 0 === ff || ff.addEventListener("transitionend", tf), ff && bf.observe(ff), () => {
            bf.disconnect(), null === ff || void 0 === ff || ff.removeEventListener("transitionend", tf), If.setTopBarBottom(0), document.documentElement.style.removeProperty(lt)
          }
        }), [Lf, Ef, df, If]), "round" !== tf.wire[0]) return null;
      const [, sf, Df, zf, , Xf] = tf.wire, wf = Df / zf * 100;
      return (0, ft.jsxs)("div", {
        ref: nf,
        className: uf()("FortsTopBar", `You-${sf}`, `Phase-${Xf}`),
        style: null === Ef ? void 0 : {
          top: Ef
        },
        children: [(0, ft.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, ft.jsx)(tt, {
            className: "FortsCrestIcon"
          }), (0, ft.jsx)("span", {
            children: ef("snowballFortsHud:ice")
          }), "Ice" === sf && (0, ft.jsx)("em", {
            children: ef("snowballFortsHud:you")
          })]
        }), (0, ft.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, ft.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${wf}%`
            }
          }), (0, ft.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${wf}%`
            }
          }, Df)]
        }), (0, ft.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, ft.jsx)(It, {
            className: "FortsCrestIcon"
          }), (0, ft.jsx)("span", {
            children: ef("snowballFortsHud:snow")
          }), "Snow" === sf && (0, ft.jsx)("em", {
            children: ef("snowballFortsHud:you")
          })]
        }), (0, ft.jsx)(At, {
          round: tf
        }), (0, ft.jsx)(Ct, {
          shown: bf,
          team: sf
        })]
      })
    }));

    function At(ff) {
      let {
        round: tf
      } = ff;
      const {
        t: If
      } = (0, of.B)(), bf = Math.max(0, Math.ceil((0, Jf.e)(tf.endsAt)));
      if ("round" !== tf.wire[0]) return null;
      const ef = tf.wire[5],
        Lf = "starting" === ef ? Math.ceil(tf.wire[4] / 1e3) : bf,
        nf = "starting" !== ef && bf <= 10;
      return (0, ft.jsxs)("div", {
        className: uf()("FortsClock", {
          Urgent: nf
        }),
        children: ["blizzard" === ef && (0, ft.jsx)("span", {
          className: "FortsClockTag",
          children: If("snowballFortsHud:blizzard")
        }), "suddenDeath" === ef && (0, ft.jsx)("span", {
          className: "FortsClockTag",
          children: If("snowballFortsHud:suddenDeath")
        }), (0, ft.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Lf / 60), ":", String(Lf % 60).padStart(2, "0")]
        }, nf ? Lf : "time")]
      })
    }
    const St = (0, af.memo)((function(ff) {
      let {
        reticle: tf
      } = ff;
      return (0, ft.jsxs)("div", {
        className: "FortsReticle",
        ref: tf.bindElement,
        children: [(0, ft.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, ft.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, ft.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Bt
            }
          }), (0, ft.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, ft.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, ft.jsx)(tt, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function Vt(ff) {
      let {
        self: tf,
        frozenByName: If,
        markers: bf
      } = ff;
      const {
        t: ef
      } = (0, of.B)(), Lf = (0, Jf.e)(tf.frozenEndsAt), nf = 0 !== tf.frozenEndsAt && Lf > 0, Ef = (0, Jf.e)(tf.protectedEndsAt) > 0 && 0 !== tf.protectedEndsAt;
      return Uf("FortsStateFrozen", nf), nf ? (0, ft.jsxs)("div", {
        className: uf()("FortsFrozen", {
          Thawing: tf.thawing
        }),
        children: [(0, ft.jsx)("div", {
          className: "FortsFrost"
        }), (0, ft.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, ft.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, ft.jsx)(tt, {
              className: "FortsFrozenIcon"
            }), ef("snowballFortsHud:frozen")]
          }), If && (0, ft.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, ft.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: bf.bindArrow,
              children: "\u25b2"
            }), ef("snowballFortsHud:frozenBy", {
              name: Hf(If)
            })]
          }), (0, ft.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, ft.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, ft.jsx)("i", {
                style: {
                  animationDuration: `${tf.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Lf-tf.frozenMs)}ms`
                }
              }, tf.frozenEndsAt)
            }), (0, ft.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Lf)
            })]
          }), (0, ft.jsx)("div", {
            className: "FortsFrozenHint",
            children: tf.thawing ? ef("snowballFortsHud:thawing") : ef("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Ef ? (0, ft.jsx)("div", {
        className: "FortsSafe",
        children: ef("snowballFortsHud:safe")
      }) : null
    }
    const jt = (0, af.memo)((function(ff) {
      let {
        wire: tf,
        markers: If
      } = ff;
      const {
        t: bf
      } = (0, of.B)();
      return (0, ft.jsxs)("div", {
        ref: If.bindRoot,
        className: "FortsMarkers",
        children: [(0, ft.jsxs)("div", {
          ref: If.bindThawBar,
          className: "FortsThawBar",
          children: [(0, ft.jsx)("span", {
            children: bf("snowballFortsHud:thawingFriend")
          }), (0, ft.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, ft.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, ft.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, ft.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: tf.map(((ff, tf) => {
            let [bf] = ff;
            return "frozenFriend" === bf ? (0, ft.jsxs)("g", {
              ref: If.bindRing(tf),
              children: [(0, ft.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, ft.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${bf}${tf}`) : null
          }))
        }), tf.map(((ff, tf) => {
          let [ef, , , , Lf, , nf] = ff;
          return "streak" === ef ? (0, ft.jsxs)("div", {
            ref: If.bindMarker(tf),
            className: "FortsMarker Kind-streak",
            children: [(0, ft.jsx)(et, {
              className: "FortsMarkerIcon"
            }), (0, ft.jsx)("span", {
              children: bf("snowballFortsHud:streak", {
                count: Lf
              })
            })]
          }, `${ef}${tf}`) : "crate" === ef ? (0, ft.jsx)(Kt, {
            ref: If.bindMarker(tf),
            item: null !== nf && void 0 !== nf ? nf : ""
          }, `${ef}${tf}`) : "present" === ef ? (0, ft.jsxs)("div", {
            ref: If.bindMarker(tf),
            className: "FortsMarker Kind-present",
            children: [(0, ft.jsx)(bt, {
              className: "FortsMarkerIcon"
            }), (0, ft.jsx)("span", {
              children: bf("snowballFortsHud:grab")
            })]
          }, `${ef}${tf}`) : (0, ft.jsxs)("div", {
            ref: If.bindMarker(tf),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, ft.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, ft.jsx)(tt, {
                className: "FortsMarkerIcon"
              }), (0, ft.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, ft.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, ft.jsx)("span", {
              className: "FortsThawOut",
              children: bf("snowballFortsHud:thaw")
            }), (0, ft.jsx)("span", {
              className: "FortsThawBlocked",
              children: bf("snowballFortsHud:thawBlocked")
            }), (0, ft.jsxs)("span", {
              className: "FortsThawIn",
              children: [bf("snowballFortsHud:thawStay"), " ", (0, ft.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${ef}${tf}`)
        }))]
      })
    }));

    function Rt(ff) {
      let {
        toast: tf,
        className: If
      } = ff;
      const {
        t: bf
      } = (0, of.B)(), ef = function(ff) {
        const [, tf] = (0, af.useState)(0);
        (0, af.useEffect)((() => {
          if (!ff) return;
          const If = [ff.until, ff.until + kf].map((ff => window.setTimeout((() => {
            tf((ff => ff + 1))
          }), Math.max(0, ff - performance.now()))));
          return () => {
            for (const ff of If) window.clearTimeout(ff)
          }
        }), [ff]);
        const If = performance.now();
        if (!ff || If >= ff.until + kf) return "hidden";
        return If >= ff.until ? "leaving" : "shown"
      }(tf);
      if ("hidden" === ef || !tf) return null;
      const [, Lf, nf, , Ef] = tf.wire, {
        title: df,
        detail: sf
      } = function(ff, tf) {
        switch (tf[0]) {
          case "countdown":
            return {
              title: String(tf[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: ff(qf[tf[1]].title), detail: ff("snowballFortsHud:toastMomentSoon", {
                seconds: tf[2]
              })
            };
          case "moment":
            return {
              title: ff(qf[tf[1]].title), detail: ff(qf[tf[1]].detail)
            };
          case "modifier": {
            const If = Wf[tf[1]];
            return {
              title: ff("snowballFortsHud:toastModifier", {
                name: ff(If.name)
              }),
              detail: ff(If.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: ff("streakLost" === tf[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: ff("snowballFortsHud:toastStreakEnded", {
                by: Hf(tf[1]),
                name: Hf(tf[2]),
                rows: tf[3]
              })
            };
          case "streakYou":
            return {
              title: ff("snowballFortsHud:toastStreakYou", {
                count: tf[1]
              }), detail: ff("snowballFortsHud:toastStreakYouDetail")
            };
          case "streakEnemy":
            return {
              title: ff("snowballFortsHud:toastStreakEnemy", {
                name: Hf(tf[1])
              }), detail: ff("snowballFortsHud:toastStreakEnemyDetail", {
                rows: tf[2]
              })
            };
          case "crateDrop":
            return {
              title: tf[1] ? ff("snowballFortsHud:toastCrateFor", {
                team: ff(xf[tf[1]])
              }) : ff("snowballFortsHud:toastCrateDrop"), detail: ff(tf[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: ff("snowballFortsHud:toastAlreadyHaveItem", {
                item: ff(Mf[tf[1]])
              }), detail: ff("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: ff(pf[tf[0]], {
                item: ff(Mf[tf[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: ff("snowballFortsHud:toastEnemyHasItem", {
                name: Hf(tf[1]),
                item: ff(Mf[tf[2]])
              }), detail: ff("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === tf[1] ? ff("snowballFortsHud:toastMistletoeThawedOne") : ff("snowballFortsHud:toastMistletoeThawedMany", {
                count: tf[1]
              }), detail: ff("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return tf[2] ? {
              title: ff("snowballFortsHud:toastPresentForYou"),
              detail: ff("snowballFortsHud:toastPresentGrab", {
                rows: tf[3]
              })
            } : {
              title: ff("snowballFortsHud:toastPresentFor", {
                team: ff(xf[tf[1]])
              }),
              detail: ff("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: ff("snowballFortsHud:toastGotPresent"), detail: ff("snowballFortsHud:toastPresentMoves", {
                rows: tf[1]
              })
            };
          case "almostThere":
            return {
              title: ff("snowballFortsHud:toastAlmostThere"), detail: ff("snowballFortsHud:toastPushInto", {
                team: ff(xf[tf[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [If, bf] = Ff[tf[0]];
            return {
              title: ff(If, {
                name: Hf(tf[1])
              }),
              detail: ff(bf)
            }
          }
          default: {
            const [If, bf] = gf[tf[0]];
            return {
              title: ff(If),
              detail: bf ? ff(bf) : ""
            }
          }
        }
      }(bf, Lf), Df = (0, ft.jsxs)("div", {
        className: uf()(If, `Tone-${nf}`, {
          Leaving: "leaving" === ef,
          HasIcon: !!Ef
        }),
        children: [(0, ft.jsx)(Dt, {
          icon: Ef,
          className: `${If}Badge`
        }), (0, ft.jsxs)("div", {
          className: `${If}Text`,
          children: [(0, ft.jsx)("div", {
            className: `${If}Title`,
            children: df
          }), sf && (0, ft.jsx)("div", {
            className: `${If}Detail`,
            children: sf
          })]
        })]
      }, tf.key);
      return "FortsPlate" === If ? (0, ft.jsx)("div", {
        className: uf()("FortsPlateWrap", {
          Leaving: "leaving" === ef
        }),
        children: Df
      }, tf.key) : Df
    }
    var Pt = If(64294),
      yt = If(64530);
    const mt = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class ht {
      constructor(ff, tf, If) {
        this.api = ff, this.localPlayerId = tf, this.store = If, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = vt(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ff => {
          this.bar = ff ? {
            root: ff,
            fill: ff.querySelector(".FortsThawBarFill"),
            seconds: ff.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ff => {
          this.root = ff, this.shownSelfFrozen = !1
        }, this.bindArrow = ff => {
          this.arrow = ff, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.Iw = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = vt()
        }, window.addEventListener("resize", this.Iw)
      }
      bindMarker(ff) {
        let tf = this.refs.get(ff);
        return tf || (tf = tf => {
          this.shownFlags.delete(ff), this.shownEdgeDeg.delete(ff), tf ? this.markers.set(ff, {
            marker: tf,
            meter: tf.querySelector(".FortsThawMeterFill"),
            seconds: tf.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ff)
        }, this.refs.set(ff, tf)), tf
      }
      bindRing(ff) {
        let tf = this.ringRefs.get(ff);
        return tf || (tf = tf => {
          tf ? this.rings.set(ff, {
            group: tf,
            paths: [...tf.querySelectorAll("path")]
          }) : this.rings.delete(ff)
        }, this.ringRefs.set(ff, tf)), tf
      }
      setTopBarBottom(ff) {
        this.topBarBottom = ff
      }
      refreshRootFont() {
        this.rootFontPx = vt()
      }
      frame(ff) {
        const tf = (50 - ff.screenBandPct.y) / 100 * this.viewport.height,
          If = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + tf
          },
          bf = this.api.checkValid(this.localPlayerId) ? this.api.PU(this.localPlayerId) : null,
          ef = performance.now(),
          nf = this.store.self.frozenEndsAt > ef;
        this.root && nf !== this.shownSelfFrozen && (this.shownSelfFrozen = nf, this.root.classList.toggle("SelfFrozen", nf)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ff => {
          let [tf] = ff;
          return "frozenFriend" === tf
        })).length));
        let Ef = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const af = (this.touch ? 3 : 2.5) * this.rootFontPx,
          df = this.store.markers.map(((ff, tf) => tf)).sort(((ff, tf) => {
            var If, bf;
            return (null !== (If = mt[this.store.markers[ff][0]]) && void 0 !== If ? If : 9) - (null !== (bf = mt[this.store.markers[tf][0]]) && void 0 !== bf ? bf : 9)
          }));
        for (const sf of df) {
          const [tf, df, Df, zf, uf, Xf] = this.store.markers[sf], of = this.markers.get(sf);
          if (!of) continue;
          this.target[0] = df, this.target[1] = Df + 3.3, this.target[2] = zf;
          const Cf = ff.projectWorldPosToViewport(this.target),
            wf = null !== Cf && void 0 !== Cf ? Cf : ff.projectWorldPosToScreenPos(this.target),
            Uf = (0, yt.c)({
              x: wf.x,
              y: wf.y,
              text: Cf
            }, If, this.viewport),
            Jf = !Cf || Uf.x !== wf.x || Uf.y !== wf.y;
          if (Jf && this.touch && Uf.y > 55 && (Uf.x = Math.min(Uf.x, 78)), Jf) {
            this.spreadOnEdge(Uf);
            const ff = Math.round(180 * Math.atan2((Uf.y - 50) / 100 * this.viewport.height, (Uf.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(sf) !== ff && (this.shownEdgeDeg.set(sf, ff), of.marker.style.setProperty("--edgeDeg", 5 * ff + "deg"))
          }
          Jf || this.spreadOnScreen(Uf);
          const rf = !Jf && Math.hypot((Uf.x - 50) / 100 * this.viewport.width, (Uf.y - 50) / 100 * this.viewport.height) < af;
          if (this.showFlags(sf, of.marker, Jf, rf), (0, Pt.b)(of.marker, Math.round(100 * Uf.x) / 100, Math.round(100 * Uf.y) / 100), "frozenFriend" === tf) {
            const tf = bf && !nf ? Math.hypot(bf[0] - df, bf[2] - zf) : 1 / 0,
              If = this.runThaw(sf, of, tf <= Lf, uf, Xf, ef);
            tf <= Lf && (Ef = Math.max(Ef, If)), this.drawRing(sf, ff, df, Df, zf, tf)
          }
        }
        this.showBar(Ef), this.turnArrow(ff.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.Iw), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ff, tf, If, bf, ef, Lf) {
        let Ef = this.thaw.get(ff);
        Ef || (Ef = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ff, Ef)), If && !Ef.inRange && (Ef.enteredAt = Lf);
        let af = 0;
        var df;
        (ef && (af = bf + (Lf - this.store.markersAt) / nf * 100), If && (af = Math.max(af, (Lf - Ef.enteredAt) / nf * 100)), af = If || ef ? Math.min(100, Math.max(af, Ef.shownPct)) : 0, If !== Ef.inRange && (Ef.inRange = If, tf.marker.classList.toggle("InRange", If)), Math.round(af) !== Math.round(Ef.shownPct)) && (null === (df = tf.meter) || void 0 === df || df.style.setProperty("stroke-dashoffset", String(100 - Math.round(af))));
        Ef.shownPct = af;
        const sf = Nt(af);
        return tf.seconds && sf !== Ef.seconds && (Ef.seconds = sf, tf.seconds.textContent = sf), af
      }
      showFlags(ff, tf, If, bf) {
        const ef = (If ? 1 : 0) | (bf ? 2 : 0);
        this.shownFlags.get(ff) === ef && this.shownMarkerEls.get(ff) === tf || (this.shownFlags.set(ff, ef), this.shownMarkerEls.set(ff, tf), tf.classList.toggle("AtEdge", If), tf.classList.toggle("NearCentre", bf))
      }
      spreadOnScreen(ff) {
        const {
          width: tf,
          height: If
        } = this.viewport;
        for (let bf = 0; bf < 4; bf++) {
          const bf = this.screenPlaced.find((bf => Math.hypot((bf.x - ff.x) / 100 * tf, (bf.y - ff.y) / 100 * If) < 52));
          if (!bf) break;
          const ef = ff.x >= bf.x ? 1 : -1;
          ff.x = Math.max(2, Math.min(98, bf.x + ef * (60 / tf) * 100))
        }
        this.screenPlaced.push({
          x: ff.x,
          y: ff.y
        })
      }
      spreadOnEdge(ff) {
        const {
          width: tf,
          height: If
        } = this.viewport, bf = Math.abs(ff.x - 50) / 100 >= Math.abs(ff.y - 50) / 100 - .001 && (ff.x < 10 || ff.x > 90);
        for (let ef = 0; ef < 6; ef++) {
          if (!this.edgePlaced.some((bf => Math.hypot((bf.x - ff.x) / 100 * tf, (bf.y - ff.y) / 100 * If) < 48))) break;
          bf ? ff.y = Math.min(90, ff.y + 48 / If * 100) : ff.x = Math.min(90, ff.x + 48 / tf * 100)
        }
        this.edgePlaced.push({
          x: ff.x,
          y: ff.y
        })
      }
      showBar(ff) {
        var tf;
        if (!this.bar) return;
        const If = Math.round(ff);
        if (If === this.barShownPct) return;
        const bf = If >= 0;
        if (bf !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", bf), this.barShownPct = If, If < 0) return;
        null === (tf = this.bar.fill) || void 0 === tf || tf.style.setProperty("transform", `scaleX(${If/100})`);
        const ef = Nt(ff);
        this.bar.seconds && ef !== this.barSeconds && (this.barSeconds = ef, this.bar.seconds.textContent = ef)
      }
      keepThawFor(ff) {
        ff !== this.shownCount && (this.shownCount = ff, this.thaw.clear())
      }
      drawRing(ff, tf, If, bf, ef, nf) {
        var Ef;
        const af = this.rings.get(ff);
        if (!af) return;
        const df = nf <= Lf;
        af.group.classList.contains("InRange") !== df && af.group.classList.toggle("InRange", df);
        let sf = "";
        if (nf <= 24) {
          let ff = !1;
          for (let nf = 0; nf <= 40; nf++) {
            const Ef = nf / 40 * Math.PI * 2;
            this.target[0] = If + Math.cos(Ef) * Lf, this.target[1] = bf + .06, this.target[2] = ef + Math.sin(Ef) * Lf;
            const af = tf.projectWorldPosToViewport(this.target);
            af ? (sf += `${ff?"L":"M"}${af.x.toFixed(2)} ${af.y.toFixed(2)}`, ff = !0) : ff = !1
          }
        }
        if ((null === (Ef = af.paths[0]) || void 0 === Ef ? void 0 : Ef.getAttribute("d")) !== sf)
          for (const Lf of af.paths) Lf.setAttribute("d", sf)
      }
      turnArrow(ff) {
        const [tf, If, bf] = this.store.frozenBy;
        if (!this.arrow || !tf || !this.api.checkValid(this.localPlayerId)) return;
        const ef = this.api.PU(this.localPlayerId),
          Lf = Math.round(180 * (Math.atan2(If - ef[0], bf - ef[2]) - ff) / Math.PI);
        Lf !== this.shownArrowDeg && (this.shownArrowDeg = Lf, this.arrow.style.transform = `rotate(${Lf}deg)`)
      }
    }
    const vt = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Nt = ff => `${Math.max(0,(100-ff)/100*1.5).toFixed(1)}s`;
    var Gt = If(43329),
      Zt = If(37323);
    const xt = "FortsHudActive";
    class it {
      constructor(ff, tf, If) {
        this.api = ff, this.localPlayerId = tf, this.store = If, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null, this.timers = new Map, this.firedAt = Number.NEGATIVE_INFINITY, this.readyAt = 0, this.fireMs = 1, this.tap = {
          x: 0,
          y: 0,
          at: Number.NEGATIVE_INFINITY
        }, this.tapPlaced = !1, this.tapShownUntil = 0, this.barToken = void 0, this.bindElement = ff => {
          this.element = ff, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.shownTapAim = null, this.shownTapVisible = null
        }, this.onBar = ff => {
          let {
            duration: tf
          } = ff;
          if (!(tf >= 300) || !this.holdsLauncher()) return;
          const If = performance.now();
          this.firedAt = If, this.readyAt = If + tf, this.fireMs = tf
        }, this.onTouchEnd = ff => {
          const tf = ff.changedTouches[0];
          tf && ff.target instanceof HTMLCanvasElement && (this.tap = {
            x: tf.clientX,
            y: tf.clientY,
            at: performance.now()
          })
        }, document.body.classList.add(xt), this.barToken = rf.f.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
          capture: !0,
          passive: !0
        })
      }
      frame() {
        const ff = this.element;
        if (!ff) return;
        const tf = performance.now(),
          If = this.store.self.frozenEndsAt > tf,
          bf = Math.max(0, this.readyAt - tf),
          ef = Math.round(48 * (1 - Math.min(1, bf / this.fireMs))) / 48;
        ef !== this.shownFill && (this.shownFill = ef, ff.style.setProperty("--fortsReload", String(ef)));
        const Lf = 0 === bf;
        Lf !== this.shownReady && (Lf && !1 === this.shownReady && !If && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Lf, ff.classList.toggle("Ready", Lf)), If !== this.shownFrozen && (this.shownFrozen = If, ff.classList.toggle("Frozen", If));
        const nf = (0, Zt.e)();
        nf !== this.shownTapAim && (this.shownTapAim = nf, ff.classList.toggle("TapAim", nf)), Lf || (this.tapShownUntil = Math.max(this.tapShownUntil, this.readyAt + 400));
        const Ef = nf && this.tapPlaced && tf < this.tapShownUntil;
        Ef !== this.shownTapVisible && (this.shownTapVisible = Ef, ff.classList.toggle("TapShown", Ef))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      clicked() {
        const ff = performance.now();
        if (!(this.store.self.frozenEndsAt > ff) && this.holdsLauncher()) {
          if ((0, Zt.e)()) {
            if (ff - this.tap.at > 150) return;
            this.placeAtTap()
          }
          ff >= this.readyAt - Gt.b || ff - this.firedAt < 100 || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
        }
      }
      dispose() {
        for (const ff of this.timers.values()) window.clearTimeout(ff);
        rf.f.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
          capture: !0
        }), document.body.classList.remove(xt), this.element = null
      }
      holdsLauncher() {
        var ff;
        return "Snowball Launcher" === (null === (ff = this.api.Tm(this.localPlayerId)) || void 0 === ff ? void 0 : ff.name)
      }
      placeAtTap() {
        const ff = this.element;
        ff && (this.tapPlaced = !0, ff.style.setProperty("--fortsTapX", `${this.tap.x}px`), ff.style.setProperty("--fortsTapY", `${this.tap.y}px`))
      }
      flash(ff, tf) {
        const If = this.element;
        If && (this.tapShownUntil = Math.max(this.tapShownUntil, performance.now() + tf), If.classList.remove(ff), If.offsetWidth, If.classList.add(ff), window.clearTimeout(this.timers.get(ff)), this.timers.set(ff, window.setTimeout((() => {
          If.classList.remove(ff)
        }), tf)))
      }
    }
    class Mt {
      constructor(ff) {
        this.api = ff, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ff, tf) {
        const If = document.createElement("div");
        If.className = "FortsSplat Froze", If.hidden = !0;
        for (let ef = 0; ef < 8; ef++) {
          const ff = document.createElement("i");
          ff.style.rotate = 45 * ef + "deg", If.append(ff)
        }
        const bf = document.createElement("b");
        bf.textContent = "FROZEN!", If.append(bf), this.root.append(If), this.splats.push({
          element: If,
          victimId: ff,
          feet: tf,
          until: performance.now() + 800
        })
      }
      frame(ff) {
        if (0 === this.splats.length) return;
        const tf = performance.now();
        this.splats = this.splats.filter((If => {
          var bf;
          if (tf >= If.until) return If.element.remove(), !1;
          const ef = null !== (bf = this.api.getPositionView(If.victimId)) && void 0 !== bf ? bf : If.feet;
          this.target[0] = ef[0], this.target[1] = ef[1] + 1.1, this.target[2] = ef[2];
          const Lf = ff.projectWorldPosToViewport(this.target);
          return (0, Pt.d)(If.element, !Lf), Lf && (0, Pt.b)(If.element, Lf.x, Lf.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Wt = {
      ...Df.d,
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
    const qt = function(ff, tf, If, bf) {
      let {
        localPlayerId: ef
      } = bf;
      const Lf = new Zf;
      let nf = null,
        Ef = null,
        Df = null,
        zf = null,
        uf = null;
      return {
        onCreate: ff => {
          nf = new it(ff, ef, Lf), Ef = new ht(ff, ef, Lf), Df = new Mt(ff), zf = new sf.c(ff, Wt), uf = (0, df.R)((0, af.createElement)(Qt, {
            store: Lf,
            reticle: nf,
            markers: Ef
          }))
        },
        onClose: () => {
          var ff, tf, If, bf, ef;
          null === (ff = uf) || void 0 === ff || ff(), null === (tf = nf) || void 0 === tf || tf.dispose(), nf = null, null === (If = Ef) || void 0 === If || If.dispose(), Ef = null, null === (bf = Df) || void 0 === bf || bf.dispose(), Df = null, null === (ef = zf) || void 0 === ef || ef.dispose(), zf = null, Lf.dispose()
        },
        onAfterRender: (ff, tf) => {
          var If, bf, ef, af;
          null === (If = nf) || void 0 === If || If.frame(), null === (bf = Ef) || void 0 === bf || bf.frame(tf), null === (ef = Df) || void 0 === ef || ef.frame(tf), null === (af = zf) || void 0 === af || af.onAfterRender(tf.cameraPosition, function(ff) {
            const tf = ff.round.wire;
            return "round" !== tf[0] ? 0 : "blizzard" === tf[5] || "suddenDeath" === tf[5] ? 1 : .25
          }(Lf))
        },
        onPlayerClick: ff => {
          var tf;
          ff === ef && (null === (tf = nf) || void 0 === tf || tf.clicked())
        },
        onReceivedMessageFromServer: (ff, tf) => {
          switch (ff) {
            case "fortsRound":
              Lf.receiveRound(tf);
              break;
            case "fortsSelf":
              Lf.receiveSelf(tf);
              break;
            case "fortsToast":
              Lf.receiveToast(tf);
              break;
            case "fortsIntro":
              Lf.receiveIntro(tf);
              break;
            case "fortsHit": {
              var If, bf;
              const [ff, ef, Lf, Ef] = tf;
              null === (If = nf) || void 0 === If || If.hit(), null === (bf = Df) || void 0 === bf || bf.add(ff, [ef, Lf, Ef]);
              break
            }
            case "fortsFrozenBy":
              Lf.receiveFrozenBy(tf);
              break;
            case "fortsMarkers":
              Lf.receiveMarkers(tf);
              break;
            case "fortsBoard":
              Lf.receiveBoard(tf);
              break;
            case "fortsItem":
              Lf.receiveItem(tf);
              break;
            case "fortsRoundEnd":
              Lf.receiveRoundEnd(tf)
          }
        }
      }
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
  64294: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => Lf
    });
    const bf = new WeakMap;

    function ef(ff) {
      let tf = bf.get(ff);
      return tf || (tf = {
        hidden: ff.hidden,
        x: NaN,
        y: NaN
      }, bf.set(ff, tf)), tf
    }

    function Lf(ff, tf) {
      const If = ef(ff);
      If.hidden !== tf && (If.hidden = tf, ff.hidden = tf)
    }

    function nf(ff, tf, If) {
      const bf = ef(ff);
      bf.x === tf && bf.y === If || (bf.x = tf, bf.y = If, ff.style.translate = `${tf}vw ${If}vh`)
    }
  },
  43329: (ff, tf, If) => {
    function bf(ff) {
      return void 0 !== ff && null !== ff && ff > 0 ? ff : void 0
    }

    function ef(ff, tf) {
      var If, ef;
      const Lf = ff.msPerRound,
        nf = bf(tf.fireRate),
        Ef = void 0 === nf ? void 0 : 60 / nf * 1e3,
        af = null !== Ef && void 0 !== Ef ? Ef : Lf,
        df = bf(tf.fireRateWithHeldTouch),
        sf = void 0 === df ? af : 60 / df * 1e3,
        Df = bf(tf.cadenceMs),
        zf = null !== (If = null !== (ef = null !== Df && void 0 !== Df ? Df : Ef) && void 0 !== ef ? ef : ff.cadenceMs) && void 0 !== If ? If : Lf,
        uf = void 0 !== (Xf = tf.equipDelay) && null !== Xf && Xf >= 0 ? Xf : void 0;
      var Xf;
      const of = tf => null !== uf && void 0 !== uf ? uf : tf || void 0 !== Df ? void 0 : ff.equipDelay;
      return {
        mouseMs: af,
        touchMs: sf,
        cadenceMs: zf,
        mouseEquipDelay: of(void 0 !== nf),
        touchEquipDelay: of(void 0 !== nf || void 0 !== df)
      }
    }

    function Lf(ff, tf) {
      return tf ? ff.touchMs : ff.mouseMs
    }
    If.d(tf, {
      b: () => af,
      c: () => Ef,
      g: () => df,
      i: () => nf,
      j: () => sf,
      k: () => Df,
      o: () => Lf,
      p: () => ef
    });
    const nf = 1e3 / If(876).d.clientTicksPerSecond / 2,
      Ef = 70,
      af = 50,
      df = 1.2;
    class sf {
      constructor(ff) {
        this.catchUpMs = ff, this.next = 0, this.restart = !0
      }
      arm(ff) {
        this.next = ff, this.restart = !0
      }
      nextDue() {
        return this.next
      }
      due(ff) {
        return function(ff, tf) {
          return tf > ff - nf
        }(this.next, ff)
      }
      fired(ff, tf, If) {
        const bf = this.restart ? ff : function(ff, tf, If, bf, ef) {
          return !ef || tf - ff > Math.max(If, bf) ? Math.max(ff, tf) : Math.max(ff, tf - (bf - nf))
        }(this.next, ff, tf, this.catchUpMs, If);
        return this.follow(bf, tf), bf
      }
      follow(ff, tf) {
        this.next = ff + tf, this.restart = !1
      }
    }

    function Df(ff, tf, If) {
      const bf = If - .9 * ff.cadenceMs,
        ef = tf ? ff.touchEquipDelay : ff.mouseEquipDelay;
      return {
        firstShotDue: void 0 === ef ? bf + Lf(ff, tf) + nf : If + Math.max(ef, nf),
        soundLastRoundFired: bf
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);