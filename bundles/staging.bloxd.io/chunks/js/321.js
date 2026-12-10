export const id = 321;
export const ids = [321];
export const modules = {
  43817: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => aw
    });
    let us = function(ss) {
      return ss[ss.Info = 0] = "Info", ss[ss.Own = 1] = "Own", ss[ss.Present = 2] = "Present", ss[ss.Urgent = 3] = "Urgent", ss
    }({});
    const ns = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
      cs = 2.5,
      Es = 1500,
      Ks = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var bs = Gs(67),
      os = Gs(3925),
      Zs = Gs(43660),
      Us = Gs(43669),
      Ps = Gs(1294),
      xs = Gs.n(Ps),
      qs = Gs(40631),
      ks = Gs(1389),
      Qs = Gs(37527),
      Ms = Gs(1730);

    function ls(ss, ws) {
      (0, bs.useLayoutEffect)((() => {
        if (!ws) return;
        const Gs = document.documentElement.classList;
        return Gs.add(ss), () => {
          Gs.remove(ss)
        }
      }), [ss, ws])
    }
    var Cs = Gs(40655),
      ms = Gs(25),
      gs = Gs(41),
      rs = Gs(43345);
    const Ds = 180,
      ys = {
        big: null,
        lastBigAt: -1 / 0,
        plate: null,
        plateShownAt: 0,
        waiting: []
      };

    function Fs(ss, ws, Gs) {
      const [, , ...us] = ss;
      return [ws, Gs, ...us]
    }

    function zs(ss, ws, Gs) {
      const us = JSON.stringify(ws.wire[1]),
        ns = ss.waiting.filter((ss => JSON.stringify(ss.wire[1]) !== us)),
        cs = ws.wire[5],
        Es = ns.findIndex((ss => ss.wire[5] < cs)),
        Ks = -1 === Es ? [...ns, ws] : [...ns.slice(0, Es), ws, ...ns.slice(Es)];
      if (Ks.length > 4) {
        const ss = Ks[Ks.length - 1].wire[5];
        Ks.splice(Ks.findIndex((ws => ws.wire[5] === ss)), 1)
      }
      const {
        plate: bs
      } = ss, os = null !== bs && bs.until > Gs ? {
        ...bs,
        until: Math.max(Gs, Math.min(bs.until, ss.plateShownAt + 1800))
      } : bs;
      return {
        ...ss,
        plate: os,
        waiting: Ks
      }
    }

    function Os(ss, ws) {
      let Gs = ss;
      if (Gs.big && ws >= Gs.big.until + Ds && (Gs = {
          ...Gs,
          big: null
        }), Gs.plate && ws < Gs.plate.until + Ds) return Gs;
      const us = Gs.waiting.filter((ss => ws - ss.at < 8e3));
      if (0 === us.length) return null === Gs.plate && 0 === Gs.waiting.length ? Gs : {
        ...Gs,
        plate: null,
        waiting: []
      };
      const [ns, ...cs] = us, Es = cs.length > 0 ? Math.min(ns.wire[3], 1800) : ns.wire[3];
      return {
        ...Gs,
        plate: {
          ...ns,
          until: ws + Es
        },
        plateShownAt: ws,
        waiting: cs
      }
    }
    const Is = "fortsRoundChanged",
      es = "fortsSelfChanged",
      Bs = "fortsToastChanged",
      Hs = "fortsMarkersChanged",
      Ts = "fortsRoundEndChanged",
      hs = "fortsFrozenByChanged",
      Ss = "fortsItemChanged",
      ts = "fortsBoardChanged",
      Rs = "fortsIntroChanged",
      Ws = ["", !1, 0, 0, []],
      Vs = "snowballFortsHintsSeen";

    function Ls() {
      var ss;
      return null !== (ss = gs.f.getItem(Vs)) && void 0 !== ss ? ss : []
    }

    function ps(ss) {
      var ws;
      const Gs = ss[1][0];
      return null !== (ws = ns.find((ss => ss === Gs))) && void 0 !== ws ? ws : null
    }
    class vs {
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
        }, this.toasts = ys, this.intro = {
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
          wire: Ws,
          startsAt: 0
        }, this.toastKey = 0, this.toastTimer = 0
      }
      receiveRound(ss) {
        const ws = "round" === ss[0] && "starting" !== ss[5] ? (0, rs.c)(ss[4], this.round.endsAt) : 0;
        this.round = {
          wire: ss,
          endsAt: ws
        }, "round" === ss[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === ss[0] && this.receiveBoard(Ws), ms.j.bo(Is, this.round, !0)
      }
      receiveSelf(ss) {
        let [ws, Gs, us, ns, cs] = ss;
        const Es = performance.now(),
          Ks = this.self.frozenEndsAt > Es;
        this.self = {
          reloadEndsAt: Es + ws,
          reloadMs: Math.max(1, Gs),
          frozenEndsAt: us > 0 ? Es + us : 0,
          frozenMs: us > 0 ? Ks ? this.self.frozenMs : us : 1,
          thawing: ns,
          protectedEndsAt: cs > 0 ? Es + cs : 0
        }, ms.j.bo(es, this.self, !0)
      }
      receiveToast(ss) {
        const ws = this.unseenOnly(ss);
        ws && this.setToasts(function(ss, ws, Gs, ns) {
          const cs = {
            wire: ws,
            key: Gs,
            at: ns,
            until: ns + ws[3]
          };
          if ("big" === ws[0]) {
            if (ws[5] === us.Urgent || ns - ss.lastBigAt >= 15e3) {
              const {
                big: ws
              } = ss;
              return Os({
                ...null !== ws && ws.until - ns > ws.wire[3] / 2 && ws.wire[5] !== us.Urgent ? zs(ss, {
                  ...ws,
                  at: ns,
                  wire: Fs(ws.wire, "plate", ws.wire[1])
                }, ns) : ss,
                big: cs,
                lastBigAt: ns
              }, ns)
            }
            return Os(zs(ss, {
              ...cs,
              wire: Fs(ws, "plate", ws[1])
            }, ns), ns)
          }
          return Os(zs(ss, cs, ns), ns)
        }(this.toasts, ws, ++this.toastKey, performance.now()))
      }
      receiveIntro(ss) {
        let [ws, Gs, us, ns] = ss;
        this.intro = {
          map: ws,
          isNew: Gs,
          modifier: us,
          key: this.intro.key + 1,
          until: performance.now() + ns
        }, ms.j.bo(Rs, this.intro, !0)
      }
      receiveMarkers(ss) {
        this.markers = ss, this.markersAt = performance.now(), ms.j.bo(Hs, this.markers, !0)
      }
      receiveRoundEnd(ss) {
        const ws = "roundEnd" === ss[0] ? performance.now() + ss[6] : 0;
        this.roundEnd = {
          wire: ss,
          key: this.roundEnd.key + 1,
          closesAt: ws
        }, ms.j.bo(Ts, this.roundEnd, !0)
      }
      receiveItem(ss) {
        let [ws, Gs, us, ns] = ss;
        this.item = {
          item: ws,
          charges: Gs,
          endsAt: performance.now() + us,
          ms: Math.max(1, ns)
        }, ms.j.bo(Ss, this.item, !0)
      }
      receiveBoard(ss) {
        this.board = {
          wire: ss,
          startsAt: (0, rs.c)(ss[2], this.board.startsAt)
        }, ms.j.bo(ts, this.board, !0)
      }
      receiveFrozenBy(ss) {
        this.frozenBy = ss, ms.j.bo(hs, this.frozenBy, !0)
      }
      unseenOnly(ss) {
        const ws = ps(ss);
        return ws && Ls().includes(ws) ? "warmGot" === ws ? Fs(ss, ss[0], ["warmReady"]) : null : ss
      }
      dispose() {
        window.clearTimeout(this.toastTimer)
      }
      setToasts(ss) {
        var ws;
        window.clearTimeout(this.toastTimer);
        const {
          plate: Gs
        } = ss;
        Gs && Gs.key !== (null === (ws = this.toasts.plate) || void 0 === ws ? void 0 : ws.key) && function(ss) {
          const ws = ps(ss),
            Gs = Ls();
          ws && !Gs.includes(ws) && gs.f.setItem(Vs, [...Gs, ws])
        }(Gs.wire), ss !== this.toasts && (this.toasts = ss, ms.j.bo(Bs, this.toasts, !0));
        const us = function(ss) {
          const ws = [ss.big, ss.plate].filter((ss => null !== ss)).map((ss => ss.until + Ds));
          return ws.length > 0 ? Math.min(...ws) : null
        }(ss);
        null !== us && (this.toastTimer = window.setTimeout((() => {
          this.setToasts(Os(this.toasts, performance.now()))
        }), Math.max(0, us - performance.now())))
      }
    }
    const Ys = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      },
      as = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      fs = {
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
      Ns = {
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
      Xs = {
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
      As = {
        itemRanOut: "snowballFortsHud:toastItemRanOut",
        itemLost: "snowballFortsHud:toastItemLost",
        itemEmpty: "snowballFortsHud:toastItemEmpty"
      },
      ds = {
        thawedYou: ["snowballFortsHud:toastThawedYou", "snowballFortsHud:toastBackInFight"],
        warmThawedYou: ["snowballFortsHud:toastWarmThawedYou", "snowballFortsHud:toastBackInFight"],
        mistletoeThawedYou: ["snowballFortsHud:toastMistletoeThawedYou", "snowballFortsHud:toastBackInFight"],
        youThawed: ["snowballFortsHud:toastYouThawed", "snowballFortsHud:toastTeamwork"],
        yourWarmThawed: ["snowballFortsHud:toastYourWarmThawed", "snowballFortsHud:toastTeamwork"]
      };

    function is(ss) {
      return ss.length > 12 ? `${ss.slice(0,12)}\u2026` : ss
    }
    var sw = Gs(1481);

    function ww(ss) {
      let {
        className: ws
      } = ss;
      return (0, sw.jsx)("svg", {
        className: ws,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, sw.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ss => (0, sw.jsxs)("g", {
            transform: `rotate(${ss})`,
            children: [(0, sw.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, sw.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, sw.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ss)))
        })
      })
    }

    function Gw(ss) {
      let {
        className: ws
      } = ss;
      return (0, sw.jsxs)("svg", {
        className: ws,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, sw.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, sw.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, sw.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, sw.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, sw.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, sw.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, sw.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function uw(ss) {
      let {
        className: ws
      } = ss;
      return (0, sw.jsxs)("svg", {
        className: ws,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, sw.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, sw.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, sw.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, sw.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function nw(ss) {
      let {
        className: ws
      } = ss;
      return (0, sw.jsx)("svg", {
        className: ws,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, sw.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Ew = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Jw = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      },
      Kw = (0, bs.memo)((function(ss) {
        let {
          store: ws
        } = ss;
        const {
          t: Gs
        } = (0, ks.B)(), us = (0, Ms.k)(Ts, ws.roundEnd), ns = Math.max(0, Math.ceil((0, Cs.g)(us.closesAt))), cs = "roundEnd" === us.wire[0];
        if (ls("FortsStateRoundOver", cs), !cs) return null;
        const [, Es, Ks, bs, os, Zs, , Us, Ps, qs] = us.wire;
        return (0, sw.jsxs)("div", {
          className: xs()("FortsRoundEnd", `Result-${Es}`, Ks && `Winner-${Ks}`),
          children: [(0, sw.jsx)("div", {
            className: "FortsRibbonWrap",
            children: (0, sw.jsx)("div", {
              className: "FortsRibbon",
              children: (0, sw.jsx)("span", {
                children: Gs(Ew[Es])
              })
            })
          }), Ks && (0, sw.jsx)("div", {
            className: "FortsRoundEndSub",
            children: Gs("snowballFortsHud:teamWins", {
              team: Gs(Ys[Ks])
            })
          }), (0, sw.jsxs)("div", {
            className: "FortsRoundEndLine",
            children: [(0, sw.jsx)(ww, {
              className: "FortsRoundEndCrest Ice"
            }), (0, sw.jsxs)("div", {
              className: "FortsRoundEndTrack",
              children: [(0, sw.jsx)("i", {
                style: {
                  width: bs / os * 100 + "%"
                }
              }), (0, sw.jsx)("b", {
                style: {
                  left: bs / os * 100 + "%"
                }
              })]
            }), (0, sw.jsx)(Gw, {
              className: "FortsRoundEndCrest Snow"
            })]
          }), (0, sw.jsx)("div", {
            className: "FortsRoundEndYou",
            children: Gs("snowballFortsHud:youStats", {
              freezes: Ps,
              thaws: qs
            })
          }), Zs.length > 0 && (0, sw.jsx)("div", {
            className: "FortsAwards",
            children: Zs.map((ss => {
              let [ws, us, ns, cs] = ss;
              return (0, sw.jsxs)("div", {
                className: xs()("FortsAward", `Team-${cs}`),
                children: [(0, sw.jsx)("div", {
                  className: "FortsAwardTitle",
                  children: Gs(Jw[ws].title)
                }), (0, sw.jsx)("div", {
                  className: xs()("FortsAwardName", {
                    Long: us.length > 14
                  }),
                  children: us
                }), (0, sw.jsx)("div", {
                  className: "FortsAwardValue",
                  children: Gs(Jw[ws].count, {
                    count: ns
                  })
                })]
              }, ws)
            }))
          }), (0, sw.jsxs)("div", {
            className: "FortsNextRound",
            children: [Gs("snowballFortsHud:toLobby", {
              seconds: ns
            }), Us && (0, sw.jsx)("b", {
              children: Gs("snowballFortsHud:nextMap", {
                map: Us
              })
            })]
          })]
        }, us.key)
      }));
    var jw = Gs(22),
      bw = Gs(1675);
    const ow = {
      gift: {
        Icon: uw,
        fill: "Gold"
      },
      crate: {
        Icon: function(ss) {
          let {
            className: ws
          } = ss;
          return (0, sw.jsxs)("svg", {
            className: ws,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sw.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, sw.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, sw.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, sw.jsx)("rect", {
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
        Icon: function(ss) {
          let {
            className: ws
          } = ss;
          return (0, sw.jsxs)("svg", {
            className: ws,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sw.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, sw.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, sw.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, sw.jsx)("path", {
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
        Icon: function(ss) {
          let {
            className: ws
          } = ss;
          return (0, sw.jsxs)("svg", {
            className: ws,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sw.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, sw.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, sw.jsx)("path", {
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
        Icon: function(ss) {
          let {
            className: ws
          } = ss;
          return (0, sw.jsxs)("svg", {
            className: ws,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sw.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, sw.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, sw.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, sw.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, sw.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, sw.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, sw.jsx)("circle", {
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
        Icon: function(ss) {
          let {
            className: ws
          } = ss;
          return (0, sw.jsxs)("svg", {
            className: ws,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sw.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, sw.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, sw.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, sw.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, sw.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, sw.jsx)("circle", {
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
        Icon: function(ss) {
          let {
            className: ws
          } = ss;
          return (0, sw.jsxs)("svg", {
            className: ws,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sw.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, sw.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: ww,
        fill: "Ice"
      },
      snowman: {
        Icon: Gw,
        fill: "Ice"
      },
      star: {
        Icon: nw,
        fill: "Pine"
      },
      wall: {
        Icon: function(ss) {
          let {
            className: ws
          } = ss;
          return (0, sw.jsxs)("svg", {
            className: ws,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, sw.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, sw.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Zw(ss) {
      let {
        icon: ws,
        className: Gs
      } = ss;
      if (!ws || !(ws in ow)) return null;
      const {
        Icon: us,
        fill: ns
      } = ow[ws];
      return (0, sw.jsx)("div", {
        className: `FortsBadge Fill-${ns}${Gs?` ${Gs}`:""}`,
        children: (0, sw.jsx)(us, {})
      })
    }
    const Uw = "snowballFortsIntroShown";

    function Pw(ss) {
      var ws;
      const Gs = (0, Ms.k)(Rs, ss.intro),
        [us, ns] = (0, bs.useState)(null);
      (0, bs.useEffect)((() => {
        var ss;
        const ws = performance.now();
        if (Gs.until <= ws) return;
        const us = null !== (ss = gs.f.getItem(Uw)) && void 0 !== ss ? ss : 0;
        gs.f.setItem(Uw, us + 1);
        const cs = us < 3;
        ns({
          view: Gs,
          card: cs,
          until: cs ? ws + 11e3 : Gs.until,
          closableAt: ws + 1e3
        })
      }), [Gs]);
      return {
        shown: function(ss) {
          const [, ws] = (0, bs.useState)(0);
          return (0, bs.useEffect)((() => {
            const Gs = ss - performance.now();
            if (Gs <= 0) return;
            const us = window.setTimeout((() => {
              ws((ss => ss + 1))
            }), Gs);
            return () => {
              window.clearTimeout(us)
            }
          }), [ss]), ss > performance.now()
        }(null !== (ws = null === us || void 0 === us ? void 0 : us.until) && void 0 !== ws ? ws : 0) ? us : null,
        close: (0, bs.useCallback)((() => {
          ns(null)
        }), [])
      }
    }

    function xw(ss) {
      let {
        view: ws
      } = ss;
      const {
        t: Gs
      } = (0, ks.B)();
      return (0, sw.jsxs)(sw.Fragment, {
        children: [ws.map, ws.isNew && (0, sw.jsx)("span", {
          className: "FortsNewMap",
          children: Gs("clientGameLobby:new")
        }), ws.modifier && `${ws.map?" \xb7 ":""}${Gs(fs[ws.modifier].name)}`]
      })
    }

    function qw(ss) {
      var ws, Gs;
      let {
        shown: us,
        team: ns,
        close: cs
      } = ss;
      const {
        t: Es
      } = (0, ks.B)(), {
        isTouchScreen: Ks
      } = (0, jw.t)(["isTouchScreen"]), os = (0, bw.E)(), [Zs, Us] = (0, bs.useState)(null), {
        top: Ps
      } = (0, Qs.q)(Zs), qs = null !== (ws = null === us || void 0 === us ? void 0 : us.card) && void 0 !== ws && ws;
      ls("FortsStateIntro", qs);
      const Ms = null !== (Gs = null === us || void 0 === us ? void 0 : us.closableAt) && void 0 !== Gs ? Gs : 0;
      if ((0, bs.useEffect)((() => {
          if (!qs) return;
          const ss = () => {
            performance.now() >= Ms && cs()
          };
          return window.addEventListener("pointerdown", ss, !0), () => {
            window.removeEventListener("pointerdown", ss, !0)
          }
        }), [qs, Ms, cs]), !qs || !us) return null;
      const Cs = Boolean(us.view.map || us.view.modifier);
      return (0, sw.jsxs)("div", {
        ref: Us,
        className: xs()("FortsIntro", `Team-${ns}`),
        style: null === Ps ? void 0 : {
          top: `max(${Ps}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
        },
        children: [Cs && (0, sw.jsx)("div", {
          className: "FortsIntroMap",
          children: (0, sw.jsx)(xw, {
            view: us.view
          })
        }), (0, sw.jsx)("div", {
          className: "FortsIntroLead",
          children: Es("snowballFortsHud:youreOn")
        }), (0, sw.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === ns ? (0, sw.jsx)(ww, {
            className: "FortsIntroCrest"
          }) : (0, sw.jsx)(Gw, {
            className: "FortsIntroCrest"
          }), Es(Ys[ns])]
        }), (0, sw.jsx)("div", {
          className: "FortsIntroGoal",
          children: Es("snowballFortsHud:introGoal")
        }), (0, sw.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, sw.jsx)(Qw, {
            icon: "snowflake",
            text: Es("snowballFortsHud:stepThrow")
          }), (0, sw.jsx)(Qw, {
            icon: "wall",
            text: Es("snowballFortsHud:stepBuild")
          }), (0, sw.jsx)(Qw, {
            icon: "snowman",
            text: Es("snowballFortsHud:stepThaw")
          })]
        }), !os && (0, sw.jsx)("div", {
          className: "FortsIntroClose",
          children: Es(Ks ? "snowballFortsHud:tapToClose" : "snowballFortsHud:clickToClose")
        })]
      }, us.view.key)
    }

    function kw(ss) {
      let {
        shown: ws,
        team: Gs
      } = ss;
      const {
        t: us
      } = (0, ks.B)();
      if (!ws || ws.card) return null;
      const ns = Boolean(ws.view.map || ws.view.modifier);
      return (0, sw.jsxs)("div", {
        className: xs()("FortsTeamChip", `Team-${Gs}`),
        children: ["Ice" === Gs ? (0, sw.jsx)(ww, {
          className: "FortsTeamChipCrest"
        }) : (0, sw.jsx)(Gw, {
          className: "FortsTeamChipCrest"
        }), (0, sw.jsx)("b", {
          children: us(Ys[Gs])
        }), ns && (0, sw.jsx)("span", {
          children: (0, sw.jsx)(xw, {
            view: ws.view
          })
        })]
      }, ws.view.key)
    }

    function Qw(ss) {
      let {
        icon: ws,
        text: Gs
      } = ss;
      return (0, sw.jsxs)("div", {
        className: "FortsStep",
        children: [(0, sw.jsx)(Zw, {
          icon: ws,
          className: "FortsStepBadge"
        }), (0, sw.jsx)("span", {
          children: Gs
        })]
      })
    }
    var Mw = Gs(43354),
      lw = Gs(43357);

    function Cw(ss) {
      let {
        store: ws,
        roundOver: Gs
      } = ss;
      const {
        t: us
      } = (0, ks.B)(), {
        wire: ns,
        startsAt: cs
      } = (0, Ms.k)(ts, ws.board), [Es, Ks, , bs] = ns, os = bs > 0;
      return !Es || Gs && !os ? null : (0, sw.jsx)(Mw.e, {
        status: (0, sw.jsx)(lw.j, {
          waiting: os,
          waitingFor: bs,
          startsAt: cs,
          lead: (0, sw.jsxs)(sw.Fragment, {
            children: [Es, Ks && (0, sw.jsx)("span", {
              className: "FortsNewMap",
              children: us("clientGameLobby:new")
            })]
          })
        }),
        cards: null
      })
    }

    function mw(ss) {
      let {
        store: ws
      } = ss;
      const {
        t: Gs
      } = (0, ks.B)(), us = (0, Ms.k)(ts, ws.board).wire[4];
      return 0 === us.length ? null : (0, sw.jsxs)("div", {
        className: "FortsStarBoard",
        children: [(0, sw.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, sw.jsx)(nw, {
            className: "FortsStarBoardIcon"
          }), Gs("snowballFortsHud:starBoard")]
        }), us.map(((ss, ws) => {
          let [Gs, us] = ss;
          return (0, sw.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, sw.jsx)("b", {
              children: ws + 1
            }), (0, sw.jsx)("span", {
              children: Gs
            }), (0, sw.jsxs)("em", {
              children: ["\u2b50 ", us]
            })]
          }, Gs)
        })), (0, sw.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Gs("snowballFortsHud:starBoardHint")
        })]
      })
    }
    const gw = {
      jingle: "snowballFortsHud:itemJingleHint",
      reindeer: "snowballFortsHud:itemReindeerHint",
      mistletoe: "snowballFortsHud:itemMistletoeHint",
      scatter: "snowballFortsHud:itemScatterHint"
    };

    function rw(ss) {
      let {
        store: ws
      } = ss;
      const {
        t: Gs
      } = (0, ks.B)(), us = (0, Ms.k)(Ss, ws.item), ns = (0, Cs.g)(us.endsAt);
      if (!us.item || ns <= 0) return null;
      const cs = Ks[us.item];
      return (0, sw.jsxs)("div", {
        className: xs()("FortsItemChip", `Item-${us.item}`),
        children: [(0, sw.jsx)(Zw, {
          icon: us.item,
          className: "FortsItemBadge"
        }), (0, sw.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, sw.jsxs)("div", {
            className: "FortsItemName",
            children: [Gs(as[us.item]), cs > 0 && (0, sw.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: cs
              }, ((ss, ws) => (0, sw.jsx)("i", {
                className: xs()({
                  Spent: ws >= us.charges
                })
              }, ws)))
            })]
          }), (0, sw.jsx)("div", {
            className: "FortsItemHint",
            children: Gs(gw[us.item])
          }), (0, sw.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, sw.jsx)("i", {
              style: {
                animationDuration: `${us.ms}ms`,
                animationDelay: `${Math.round(1e3*ns-us.ms)}ms`
              }
            })
          })]
        })]
      }, `${us.item}${us.endsAt}`)
    }
    const Dw = (0, bs.forwardRef)((function(ss, ws) {
        let {
          item: Gs
        } = ss;
        const {
          t: us
        } = (0, ks.B)(), {
          Icon: ns,
          fill: cs
        } = ow[Gs && Gs in ow ? Gs : "crate"];
        return (0, sw.jsxs)("div", {
          ref: ws,
          className: "FortsMarker Kind-crate",
          children: [(0, sw.jsx)("div", {
            className: `FortsCrateBadge Fill-${cs}`,
            children: (0, sw.jsx)(ns, {
              className: "FortsMarkerIcon"
            })
          }), (0, sw.jsx)("span", {
            children: us(Gs && Gs in as ? as[Gs] : "snowballFortsHud:grab")
          })]
        })
      })),
      yw = "--fortsTopBarBottom",
      Fw = 2 * Math.PI * 15;

    function zw(ss) {
      let {
        store: ws,
        reticle: Gs,
        markers: us
      } = ss;
      const ns = (0, Ms.k)(Is, ws.round),
        cs = (0, Ms.k)(es, ws.self),
        Es = (0, Ms.k)(Bs, ws.toasts),
        Ks = (0, Ms.k)(Hs, ws.markers),
        bs = (0, Ms.k)(hs, ws.frozenBy),
        os = "roundEnd" === (0, Ms.k)(Ts, ws.roundEnd).wire[0],
        Zs = "round" === ns.wire[0] ? ns.wire[1] : null,
        Us = Pw(ws);
      return (0, sw.jsxs)(sw.Fragment, {
        children: [(0, sw.jsx)(Hw, {
          wire: Ks,
          markers: us
        }), (0, sw.jsx)(Bw, {
          self: cs,
          frozenByName: bs[0],
          markers: us
        }), (0, sw.jsx)(ew, {
          reticle: Gs
        }), Zs && (0, sw.jsx)(qw, {
          shown: Us.shown,
          team: Zs,
          close: Us.close
        }), (0, sw.jsx)(Kw, {
          store: ws
        }), (0, sw.jsx)(Tw, {
          toast: Es.big,
          className: "FortsBig"
        }), !os && (0, sw.jsx)(Ow, {
          round: ns,
          markers: us,
          intro: Us.shown
        }), !Zs && (0, sw.jsx)(Cw, {
          store: ws,
          roundOver: os
        }), !Zs && !os && (0, sw.jsx)(mw, {
          store: ws
        }), (0, sw.jsxs)(qs.h, {
          children: [(0, sw.jsx)(rw, {
            store: ws
          }), (0, sw.jsx)(Tw, {
            toast: Es.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Ow = (0, bs.memo)((function(ss) {
      let {
        round: ws,
        markers: Gs,
        intro: us
      } = ss;
      const {
        t: ns
      } = (0, ks.B)(), [cs, Es] = (0, bs.useState)(null), {
        top: Ks
      } = (0, Qs.q)(cs), os = "round" === ws.wire[0] ? ws.wire[5] : null;
      if ((0, bs.useLayoutEffect)((() => {
          if (!cs) return;
          const ss = cs.querySelector(".FortsClock"),
            ws = () => {
              var ws, us;
              const ns = (null !== ss && void 0 !== ss ? ss : cs).getBoundingClientRect().bottom;
              Gs.setTopBarBottom(ns), Gs.refreshRootFont();
              const Es = null !== (ws = null === (us = cs.offsetParent) || void 0 === us ? void 0 : us.getBoundingClientRect().top) && void 0 !== ws ? ws : 0;
              document.documentElement.style.setProperty(yw, `${Math.ceil(ns-Es)}px`)
            };
          ws();
          const us = new ResizeObserver(ws);
          return us.observe(cs), null === ss || void 0 === ss || ss.addEventListener("transitionend", ws), ss && us.observe(ss), () => {
            us.disconnect(), null === ss || void 0 === ss || ss.removeEventListener("transitionend", ws), Gs.setTopBarBottom(0), document.documentElement.style.removeProperty(yw)
          }
        }), [cs, Ks, os, Gs]), "round" !== ws.wire[0]) return null;
      const [, Zs, Us, Ps, , qs] = ws.wire, Ms = Us / Ps * 100;
      return (0, sw.jsxs)("div", {
        ref: Es,
        className: xs()("FortsTopBar", `You-${Zs}`, `Phase-${qs}`),
        style: null === Ks ? void 0 : {
          top: Ks
        },
        children: [(0, sw.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, sw.jsx)(ww, {
            className: "FortsCrestIcon"
          }), (0, sw.jsx)("span", {
            children: ns("snowballFortsHud:ice")
          }), "Ice" === Zs && (0, sw.jsx)("em", {
            children: ns("snowballFortsHud:you")
          })]
        }), (0, sw.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, sw.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${Ms}%`
            }
          }), (0, sw.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${Ms}%`
            }
          }, Us)]
        }), (0, sw.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, sw.jsx)(Gw, {
            className: "FortsCrestIcon"
          }), (0, sw.jsx)("span", {
            children: ns("snowballFortsHud:snow")
          }), "Snow" === Zs && (0, sw.jsx)("em", {
            children: ns("snowballFortsHud:you")
          })]
        }), (0, sw.jsx)(Iw, {
          round: ws
        }), (0, sw.jsx)(kw, {
          shown: us,
          team: Zs
        })]
      })
    }));

    function Iw(ss) {
      let {
        round: ws
      } = ss;
      const {
        t: Gs
      } = (0, ks.B)(), us = Math.max(0, Math.ceil((0, Cs.g)(ws.endsAt)));
      if ("round" !== ws.wire[0]) return null;
      const ns = ws.wire[5],
        cs = "starting" === ns ? Math.ceil(ws.wire[4] / 1e3) : us,
        Es = "starting" !== ns && us <= 10;
      return (0, sw.jsxs)("div", {
        className: xs()("FortsClock", {
          Urgent: Es
        }),
        children: ["blizzard" === ns && (0, sw.jsx)("span", {
          className: "FortsClockTag",
          children: Gs("snowballFortsHud:blizzard")
        }), "suddenDeath" === ns && (0, sw.jsx)("span", {
          className: "FortsClockTag",
          children: Gs("snowballFortsHud:suddenDeath")
        }), (0, sw.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(cs / 60), ":", String(cs % 60).padStart(2, "0")]
        }, Es ? cs : "time")]
      })
    }
    const ew = (0, bs.memo)((function(ss) {
      let {
        reticle: ws
      } = ss;
      return (0, sw.jsxs)("div", {
        className: "FortsReticle",
        ref: ws.bindElement,
        children: [(0, sw.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, sw.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, sw.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Fw
            }
          }), (0, sw.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, sw.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, sw.jsx)(ww, {
          className: "FortsReticleHit"
        })]
      })
    }));

    function Bw(ss) {
      let {
        self: ws,
        frozenByName: Gs,
        markers: us
      } = ss;
      const {
        t: ns
      } = (0, ks.B)(), cs = (0, Cs.g)(ws.frozenEndsAt), Es = 0 !== ws.frozenEndsAt && cs > 0, Ks = (0, Cs.g)(ws.protectedEndsAt) > 0 && 0 !== ws.protectedEndsAt;
      return ls("FortsStateFrozen", Es), Es ? (0, sw.jsxs)("div", {
        className: xs()("FortsFrozen", {
          Thawing: ws.thawing
        }),
        children: [(0, sw.jsx)("div", {
          className: "FortsFrost"
        }), (0, sw.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, sw.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, sw.jsx)(ww, {
              className: "FortsFrozenIcon"
            }), ns("snowballFortsHud:frozen")]
          }), Gs && (0, sw.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, sw.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: us.bindArrow,
              children: "\u25b2"
            }), ns("snowballFortsHud:frozenBy", {
              name: is(Gs)
            })]
          }), (0, sw.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, sw.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, sw.jsx)("i", {
                style: {
                  animationDuration: `${ws.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*cs-ws.frozenMs)}ms`
                }
              }, ws.frozenEndsAt)
            }), (0, sw.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(cs)
            })]
          }), (0, sw.jsx)("div", {
            className: "FortsFrozenHint",
            children: ws.thawing ? ns("snowballFortsHud:thawing") : ns("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Ks ? (0, sw.jsx)("div", {
        className: "FortsSafe",
        children: ns("snowballFortsHud:safe")
      }) : null
    }
    const Hw = (0, bs.memo)((function(ss) {
      let {
        wire: ws,
        markers: Gs
      } = ss;
      const {
        t: us
      } = (0, ks.B)();
      return (0, sw.jsxs)("div", {
        ref: Gs.bindRoot,
        className: "FortsMarkers",
        children: [(0, sw.jsxs)("div", {
          ref: Gs.bindThawBar,
          className: "FortsThawBar",
          children: [(0, sw.jsx)("span", {
            children: us("snowballFortsHud:thawingFriend")
          }), (0, sw.jsx)("div", {
            className: "FortsThawBarTrack",
            children: (0, sw.jsx)("div", {
              className: "FortsThawBarFill"
            })
          }), (0, sw.jsx)("b", {
            className: "FortsThawBarSeconds"
          })]
        }), (0, sw.jsx)("svg", {
          className: "FortsThawRings",
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: ws.map(((ss, ws) => {
            let [us] = ss;
            return "frozenFriend" === us ? (0, sw.jsxs)("g", {
              ref: Gs.bindRing(ws),
              children: [(0, sw.jsx)("path", {
                className: "FortsRingShade",
                vectorEffect: "non-scaling-stroke"
              }), (0, sw.jsx)("path", {
                className: "FortsRingLine",
                vectorEffect: "non-scaling-stroke"
              })]
            }, `${us}${ws}`) : null
          }))
        }), ws.map(((ss, ws) => {
          let [ns, , , , cs, , Es] = ss;
          return "streak" === ns ? (0, sw.jsxs)("div", {
            ref: Gs.bindMarker(ws),
            className: "FortsMarker Kind-streak",
            children: [(0, sw.jsx)(nw, {
              className: "FortsMarkerIcon"
            }), (0, sw.jsx)("span", {
              children: us("snowballFortsHud:streak", {
                count: cs
              })
            })]
          }, `${ns}${ws}`) : "crate" === ns ? (0, sw.jsx)(Dw, {
            ref: Gs.bindMarker(ws),
            item: null !== Es && void 0 !== Es ? Es : ""
          }, `${ns}${ws}`) : "present" === ns ? (0, sw.jsxs)("div", {
            ref: Gs.bindMarker(ws),
            className: "FortsMarker Kind-present",
            children: [(0, sw.jsx)(uw, {
              className: "FortsMarkerIcon"
            }), (0, sw.jsx)("span", {
              children: us("snowballFortsHud:grab")
            })]
          }, `${ns}${ws}`) : (0, sw.jsxs)("div", {
            ref: Gs.bindMarker(ws),
            className: "FortsMarker Kind-frozenFriend",
            children: [(0, sw.jsxs)("div", {
              className: "FortsThawIcon",
              children: [(0, sw.jsx)(ww, {
                className: "FortsMarkerIcon"
              }), (0, sw.jsx)("svg", {
                className: "FortsThawMeter",
                viewBox: "0 0 40 40",
                children: (0, sw.jsx)("circle", {
                  className: "FortsThawMeterFill",
                  cx: "20",
                  cy: "20",
                  r: "18",
                  pathLength: 100
                })
              })]
            }), (0, sw.jsx)("span", {
              className: "FortsThawOut",
              children: us("snowballFortsHud:thaw")
            }), (0, sw.jsx)("span", {
              className: "FortsThawBlocked",
              children: us("snowballFortsHud:thawBlocked")
            }), (0, sw.jsxs)("span", {
              className: "FortsThawIn",
              children: [us("snowballFortsHud:thawStay"), " ", (0, sw.jsx)("b", {
                className: "FortsThawSeconds"
              })]
            })]
          }, `${ns}${ws}`)
        }))]
      })
    }));

    function Tw(ss) {
      let {
        toast: ws,
        className: Gs
      } = ss;
      const {
        t: us
      } = (0, ks.B)(), ns = function(ss) {
        const [, ws] = (0, bs.useState)(0);
        (0, bs.useEffect)((() => {
          if (!ss) return;
          const Gs = [ss.until, ss.until + Ds].map((ss => window.setTimeout((() => {
            ws((ss => ss + 1))
          }), Math.max(0, ss - performance.now()))));
          return () => {
            for (const ss of Gs) window.clearTimeout(ss)
          }
        }), [ss]);
        const Gs = performance.now();
        if (!ss || Gs >= ss.until + Ds) return "hidden";
        return Gs >= ss.until ? "leaving" : "shown"
      }(ws);
      if ("hidden" === ns || !ws) return null;
      const [, cs, Es, , Ks] = ws.wire, {
        title: os,
        detail: Zs
      } = function(ss, ws) {
        switch (ws[0]) {
          case "countdown":
            return {
              title: String(ws[1]), detail: ""
            };
          case "momentSoon":
            return {
              title: ss(Ns[ws[1]].title), detail: ss("snowballFortsHud:toastMomentSoon", {
                seconds: ws[2]
              })
            };
          case "moment":
            return {
              title: ss(Ns[ws[1]].title), detail: ss(Ns[ws[1]].detail)
            };
          case "modifier": {
            const Gs = fs[ws[1]];
            return {
              title: ss("snowballFortsHud:toastModifier", {
                name: ss(Gs.name)
              }),
              detail: ss(Gs.detail)
            }
          }
          case "streakLost":
          case "streakStopped":
            return {
              title: ss("streakLost" === ws[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: ss("snowballFortsHud:toastStreakEnded", {
                by: is(ws[1]),
                name: is(ws[2]),
                rows: ws[3]
              })
            };
          case "streakYou":
            return {
              title: ss("snowballFortsHud:toastStreakYou", {
                count: ws[1]
              }), detail: ss("snowballFortsHud:toastStreakYouDetail")
            };
          case "streakEnemy":
            return {
              title: ss("snowballFortsHud:toastStreakEnemy", {
                name: is(ws[1])
              }), detail: ss("snowballFortsHud:toastStreakEnemyDetail", {
                rows: ws[2]
              })
            };
          case "crateDrop":
            return {
              title: ws[1] ? ss("snowballFortsHud:toastCrateFor", {
                team: ss(Ys[ws[1]])
              }) : ss("snowballFortsHud:toastCrateDrop"), detail: ss(ws[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
            };
          case "alreadyHaveItem":
            return {
              title: ss("snowballFortsHud:toastAlreadyHaveItem", {
                item: ss(as[ws[1]])
              }), detail: ss("snowballFortsHud:toastLeaveForTeammate")
            };
          case "itemRanOut":
          case "itemLost":
          case "itemEmpty":
            return {
              title: ss(As[ws[0]], {
                item: ss(as[ws[1]])
              }), detail: ""
            };
          case "enemyHasItem":
            return {
              title: ss("snowballFortsHud:toastEnemyHasItem", {
                name: is(ws[1]),
                item: ss(as[ws[2]])
              }), detail: ss("snowballFortsHud:toastFreezeBeforeUse")
            };
          case "mistletoeThawed":
            return {
              title: 1 === ws[1] ? ss("snowballFortsHud:toastMistletoeThawedOne") : ss("snowballFortsHud:toastMistletoeThawedMany", {
                count: ws[1]
              }), detail: ss("snowballFortsHud:toastTeamwork")
            };
          case "presentFor":
            return ws[2] ? {
              title: ss("snowballFortsHud:toastPresentForYou"),
              detail: ss("snowballFortsHud:toastPresentGrab", {
                rows: ws[3]
              })
            } : {
              title: ss("snowballFortsHud:toastPresentFor", {
                team: ss(Ys[ws[1]])
              }),
              detail: ss("snowballFortsHud:toastPresentHeadStart")
            };
          case "gotPresent":
            return {
              title: ss("snowballFortsHud:toastGotPresent"), detail: ss("snowballFortsHud:toastPresentMoves", {
                rows: ws[1]
              })
            };
          case "almostThere":
            return {
              title: ss("snowballFortsHud:toastAlmostThere"), detail: ss("snowballFortsHud:toastPushInto", {
                team: ss(Ys[ws[1]])
              })
            };
          case "thawedYou":
          case "warmThawedYou":
          case "mistletoeThawedYou":
          case "youThawed":
          case "yourWarmThawed": {
            const [Gs, us] = ds[ws[0]];
            return {
              title: ss(Gs, {
                name: is(ws[1])
              }),
              detail: ss(us)
            }
          }
          default: {
            const [Gs, us] = Xs[ws[0]];
            return {
              title: ss(Gs),
              detail: us ? ss(us) : ""
            }
          }
        }
      }(us, cs), Us = (0, sw.jsxs)("div", {
        className: xs()(Gs, `Tone-${Es}`, {
          Leaving: "leaving" === ns,
          HasIcon: !!Ks
        }),
        children: [(0, sw.jsx)(Zw, {
          icon: Ks,
          className: `${Gs}Badge`
        }), (0, sw.jsxs)("div", {
          className: `${Gs}Text`,
          children: [(0, sw.jsx)("div", {
            className: `${Gs}Title`,
            children: os
          }), Zs && (0, sw.jsx)("div", {
            className: `${Gs}Detail`,
            children: Zs
          })]
        })]
      }, ws.key);
      return "FortsPlate" === Gs ? (0, sw.jsx)("div", {
        className: xs()("FortsPlateWrap", {
          Leaving: "leaving" === ns
        }),
        children: Us
      }, ws.key) : Us
    }
    var hw = Gs(42474),
      Sw = Gs(42540);
    const tw = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class Rw {
      constructor(ss, ws, Gs) {
        this.api = ss, this.localPlayerId = ws, this.store = Gs, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Ww(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ss => {
          this.bar = ss ? {
            root: ss,
            fill: ss.querySelector(".FortsThawBarFill"),
            seconds: ss.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ss => {
          this.root = ss, this.shownSelfFrozen = !1
        }, this.bindArrow = ss => {
          this.arrow = ss, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.ZC = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Ww()
        }, window.addEventListener("resize", this.ZC)
      }
      bindMarker(ss) {
        let ws = this.refs.get(ss);
        return ws || (ws = ws => {
          this.shownFlags.delete(ss), this.shownEdgeDeg.delete(ss), ws ? this.markers.set(ss, {
            marker: ws,
            meter: ws.querySelector(".FortsThawMeterFill"),
            seconds: ws.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ss)
        }, this.refs.set(ss, ws)), ws
      }
      bindRing(ss) {
        let ws = this.ringRefs.get(ss);
        return ws || (ws = ws => {
          ws ? this.rings.set(ss, {
            group: ws,
            paths: [...ws.querySelectorAll("path")]
          }) : this.rings.delete(ss)
        }, this.ringRefs.set(ss, ws)), ws
      }
      setTopBarBottom(ss) {
        this.topBarBottom = ss
      }
      refreshRootFont() {
        this.rootFontPx = Ww()
      }
      frame(ss) {
        const ws = (50 - ss.screenBandPct.y) / 100 * this.viewport.height,
          Gs = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + ws
          },
          us = this.api.checkValid(this.localPlayerId) ? this.api.zC(this.localPlayerId) : null,
          ns = performance.now(),
          Es = this.store.self.frozenEndsAt > ns;
        this.root && Es !== this.shownSelfFrozen && (this.shownSelfFrozen = Es, this.root.classList.toggle("SelfFrozen", Es)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ss => {
          let [ws] = ss;
          return "frozenFriend" === ws
        })).length));
        let Ks = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const bs = (this.touch ? 3 : 2.5) * this.rootFontPx,
          os = this.store.markers.map(((ss, ws) => ws)).sort(((ss, ws) => {
            var Gs, us;
            return (null !== (Gs = tw[this.store.markers[ss][0]]) && void 0 !== Gs ? Gs : 9) - (null !== (us = tw[this.store.markers[ws][0]]) && void 0 !== us ? us : 9)
          }));
        for (const Zs of os) {
          const [ws, os, Us, Ps, xs, qs] = this.store.markers[Zs], ks = this.markers.get(Zs);
          if (!ks) continue;
          this.target[0] = os, this.target[1] = Us + 3.3, this.target[2] = Ps;
          const Qs = ss.projectWorldPosToViewport(this.target),
            Ms = null !== Qs && void 0 !== Qs ? Qs : ss.projectWorldPosToScreenPos(this.target),
            ls = (0, Sw.d)({
              x: Ms.x,
              y: Ms.y,
              text: Qs
            }, Gs, this.viewport),
            Cs = !Qs || ls.x !== Ms.x || ls.y !== Ms.y;
          if (Cs && this.touch && ls.y > 55 && (ls.x = Math.min(ls.x, 78)), Cs) {
            this.spreadOnEdge(ls);
            const ss = Math.round(180 * Math.atan2((ls.y - 50) / 100 * this.viewport.height, (ls.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Zs) !== ss && (this.shownEdgeDeg.set(Zs, ss), ks.marker.style.setProperty("--edgeDeg", 5 * ss + "deg"))
          }
          Cs || this.spreadOnScreen(ls);
          const ms = !Cs && Math.hypot((ls.x - 50) / 100 * this.viewport.width, (ls.y - 50) / 100 * this.viewport.height) < bs;
          if (this.showFlags(Zs, ks.marker, Cs, ms), (0, hw.c)(ks.marker, Math.round(100 * ls.x) / 100, Math.round(100 * ls.y) / 100), "frozenFriend" === ws) {
            const ws = us && !Es ? Math.hypot(us[0] - os, us[2] - Ps) : 1 / 0,
              Gs = this.runThaw(Zs, ks, ws <= cs, xs, qs, ns);
            ws <= cs && (Ks = Math.max(Ks, Gs)), this.drawRing(Zs, ss, os, Us, Ps, ws)
          }
        }
        this.showBar(Ks), this.turnArrow(ss.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.ZC), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ss, ws, Gs, us, ns, cs) {
        let Ks = this.thaw.get(ss);
        Ks || (Ks = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ss, Ks)), Gs && !Ks.inRange && (Ks.enteredAt = cs);
        let bs = 0;
        var os;
        (ns && (bs = us + (cs - this.store.markersAt) / Es * 100), Gs && (bs = Math.max(bs, (cs - Ks.enteredAt) / Es * 100)), bs = Gs || ns ? Math.min(100, Math.max(bs, Ks.shownPct)) : 0, Gs !== Ks.inRange && (Ks.inRange = Gs, ws.marker.classList.toggle("InRange", Gs)), Math.round(bs) !== Math.round(Ks.shownPct)) && (null === (os = ws.meter) || void 0 === os || os.style.setProperty("stroke-dashoffset", String(100 - Math.round(bs))));
        Ks.shownPct = bs;
        const Zs = Vw(bs);
        return ws.seconds && Zs !== Ks.seconds && (Ks.seconds = Zs, ws.seconds.textContent = Zs), bs
      }
      showFlags(ss, ws, Gs, us) {
        const ns = (Gs ? 1 : 0) | (us ? 2 : 0);
        this.shownFlags.get(ss) === ns && this.shownMarkerEls.get(ss) === ws || (this.shownFlags.set(ss, ns), this.shownMarkerEls.set(ss, ws), ws.classList.toggle("AtEdge", Gs), ws.classList.toggle("NearCentre", us))
      }
      spreadOnScreen(ss) {
        const {
          width: ws,
          height: Gs
        } = this.viewport;
        for (let us = 0; us < 4; us++) {
          const us = this.screenPlaced.find((us => Math.hypot((us.x - ss.x) / 100 * ws, (us.y - ss.y) / 100 * Gs) < 52));
          if (!us) break;
          const ns = ss.x >= us.x ? 1 : -1;
          ss.x = Math.max(2, Math.min(98, us.x + ns * (60 / ws) * 100))
        }
        this.screenPlaced.push({
          x: ss.x,
          y: ss.y
        })
      }
      spreadOnEdge(ss) {
        const {
          width: ws,
          height: Gs
        } = this.viewport, us = Math.abs(ss.x - 50) / 100 >= Math.abs(ss.y - 50) / 100 - .001 && (ss.x < 10 || ss.x > 90);
        for (let ns = 0; ns < 6; ns++) {
          if (!this.edgePlaced.some((us => Math.hypot((us.x - ss.x) / 100 * ws, (us.y - ss.y) / 100 * Gs) < 48))) break;
          us ? ss.y = Math.min(90, ss.y + 48 / Gs * 100) : ss.x = Math.min(90, ss.x + 48 / ws * 100)
        }
        this.edgePlaced.push({
          x: ss.x,
          y: ss.y
        })
      }
      showBar(ss) {
        var ws;
        if (!this.bar) return;
        const Gs = Math.round(ss);
        if (Gs === this.barShownPct) return;
        const us = Gs >= 0;
        if (us !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", us), this.barShownPct = Gs, Gs < 0) return;
        null === (ws = this.bar.fill) || void 0 === ws || ws.style.setProperty("transform", `scaleX(${Gs/100})`);
        const ns = Vw(ss);
        this.bar.seconds && ns !== this.barSeconds && (this.barSeconds = ns, this.bar.seconds.textContent = ns)
      }
      keepThawFor(ss) {
        ss !== this.shownCount && (this.shownCount = ss, this.thaw.clear())
      }
      drawRing(ss, ws, Gs, us, ns, Es) {
        var Ks;
        const bs = this.rings.get(ss);
        if (!bs) return;
        const os = Es <= cs;
        bs.group.classList.contains("InRange") !== os && bs.group.classList.toggle("InRange", os);
        let Zs = "";
        if (Es <= 24) {
          let ss = !1;
          for (let Es = 0; Es <= 40; Es++) {
            const Ks = Es / 40 * Math.PI * 2;
            this.target[0] = Gs + Math.cos(Ks) * cs, this.target[1] = us + .06, this.target[2] = ns + Math.sin(Ks) * cs;
            const bs = ws.projectWorldPosToViewport(this.target);
            bs ? (Zs += `${ss?"L":"M"}${bs.x.toFixed(2)} ${bs.y.toFixed(2)}`, ss = !0) : ss = !1
          }
        }
        if ((null === (Ks = bs.paths[0]) || void 0 === Ks ? void 0 : Ks.getAttribute("d")) !== Zs)
          for (const cs of bs.paths) cs.setAttribute("d", Zs)
      }
      turnArrow(ss) {
        const [ws, Gs, us] = this.store.frozenBy;
        if (!this.arrow || !ws || !this.api.checkValid(this.localPlayerId)) return;
        const ns = this.api.zC(this.localPlayerId),
          cs = Math.round(180 * (Math.atan2(Gs - ns[0], us - ns[2]) - ss) / Math.PI);
        cs !== this.shownArrowDeg && (this.shownArrowDeg = cs, this.arrow.style.transform = `rotate(${cs}deg)`)
      }
    }
    const Ww = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Vw = ss => `${Math.max(0,(100-ss)/100*1.5).toFixed(1)}s`,
      Lw = "FortsHudActive";
    class pw {
      constructor(ss, ws, Gs) {
        this.api = ss, this.localPlayerId = ws, this.store = Gs, this.element = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ss => {
          this.element = ss, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, document.body.classList.add(Lw)
      }
      frame() {
        const ss = this.element;
        if (!ss) return;
        const ws = performance.now(),
          {
            reloadEndsAt: Gs,
            reloadMs: us,
            frozenEndsAt: ns
          } = this.store.self,
          cs = ns > ws,
          Es = Math.max(0, Gs - ws),
          Ks = Math.round(48 * (1 - Math.min(1, Es / us))) / 48;
        Ks !== this.shownFill && (this.shownFill = Ks, ss.style.setProperty("--fortsReload", String(Ks)));
        const bs = 0 === Es;
        bs !== this.shownReady && (bs && !1 === this.shownReady && !cs && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = bs, ss.classList.toggle("Ready", bs)), cs !== this.shownFrozen && (this.shownFrozen = cs, ss.classList.toggle("Frozen", cs))
      }
      hit() {
        this.flash("Chip", 250), this.flash("Hit", 450)
      }
      tapped() {
        const {
          reloadEndsAt: ss,
          frozenEndsAt: ws
        } = this.store.self, Gs = performance.now();
        ss <= Gs || ws > Gs || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const ss of this.timers.values()) window.clearTimeout(ss);
        document.body.classList.remove(Lw), this.element = null
      }
      flash(ss, ws) {
        const Gs = this.element;
        Gs && (Gs.classList.remove(ss), Gs.offsetWidth, Gs.classList.add(ss), window.clearTimeout(this.timers.get(ss)), this.timers.set(ss, window.setTimeout((() => {
          Gs.classList.remove(ss)
        }), ws)))
      }
    }
    class vw {
      constructor(ss) {
        this.api = ss, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ss, ws) {
        const Gs = document.createElement("div");
        Gs.className = "FortsSplat Froze", Gs.hidden = !0;
        for (let ns = 0; ns < 8; ns++) {
          const ss = document.createElement("i");
          ss.style.rotate = 45 * ns + "deg", Gs.append(ss)
        }
        const us = document.createElement("b");
        us.textContent = "FROZEN!", Gs.append(us), this.root.append(Gs), this.splats.push({
          element: Gs,
          victimId: ss,
          feet: ws,
          until: performance.now() + 800
        })
      }
      frame(ss) {
        if (0 === this.splats.length) return;
        const ws = performance.now();
        this.splats = this.splats.filter((Gs => {
          var us;
          if (ws >= Gs.until) return Gs.element.remove(), !1;
          const ns = null !== (us = this.api.getPositionView(Gs.victimId)) && void 0 !== us ? us : Gs.feet;
          this.target[0] = ns[0], this.target[1] = ns[1] + 1.1, this.target[2] = ns[2];
          const cs = ss.projectWorldPosToViewport(this.target);
          return (0, hw.e)(Gs.element, !cs), cs && (0, hw.c)(Gs.element, cs.x, cs.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Yw = {
      ...Us.g,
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
    const aw = function(ss, ws, Gs, us) {
      let {
        localPlayerId: ns
      } = us;
      const cs = new vs;
      let Es = null,
        Ks = null,
        Us = null,
        Ps = null,
        xs = null;
      return {
        onCreate: ss => {
          Es = new pw(ss, ns, cs), Ks = new Rw(ss, ns, cs), Us = new vw(ss), Ps = new Zs.d(ss, Yw), xs = (0, os.Z)((0, bs.createElement)(zw, {
            store: cs,
            reticle: Es,
            markers: Ks
          }))
        },
        onClose: () => {
          var ss, ws, Gs, us, ns;
          null === (ss = xs) || void 0 === ss || ss(), null === (ws = Es) || void 0 === ws || ws.dispose(), Es = null, null === (Gs = Ks) || void 0 === Gs || Gs.dispose(), Ks = null, null === (us = Us) || void 0 === us || us.dispose(), Us = null, null === (ns = Ps) || void 0 === ns || ns.dispose(), Ps = null, cs.dispose()
        },
        onAfterRender: (ss, ws) => {
          var Gs, us, ns, bs;
          null === (Gs = Es) || void 0 === Gs || Gs.frame(), null === (us = Ks) || void 0 === us || us.frame(ws), null === (ns = Us) || void 0 === ns || ns.frame(ws), null === (bs = Ps) || void 0 === bs || bs.onAfterRender(ws.cameraPosition, function(ss) {
            const ws = ss.round.wire;
            return "round" !== ws[0] ? 0 : "blizzard" === ws[5] || "suddenDeath" === ws[5] ? 1 : .25
          }(cs))
        },
        onPlayerClick: ss => {
          var ws;
          ss === ns && (null === (ws = Es) || void 0 === ws || ws.tapped())
        },
        onReceivedMessageFromServer: (ss, ws) => {
          switch (ss) {
            case "fortsRound":
              cs.receiveRound(ws);
              break;
            case "fortsSelf":
              cs.receiveSelf(ws);
              break;
            case "fortsToast":
              cs.receiveToast(ws);
              break;
            case "fortsIntro":
              cs.receiveIntro(ws);
              break;
            case "fortsHit": {
              var Gs, us;
              const [ss, ns, cs, Ks] = ws;
              null === (Gs = Es) || void 0 === Gs || Gs.hit(), null === (us = Us) || void 0 === us || us.add(ss, [ns, cs, Ks]);
              break
            }
            case "fortsFrozenBy":
              cs.receiveFrozenBy(ws);
              break;
            case "fortsMarkers":
              cs.receiveMarkers(ws);
              break;
            case "fortsBoard":
              cs.receiveBoard(ws);
              break;
            case "fortsItem":
              cs.receiveItem(ws);
              break;
            case "fortsRoundEnd":
              cs.receiveRoundEnd(ws)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);