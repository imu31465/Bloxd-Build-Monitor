export const id = 307;
export const ids = [307];
export const modules = {
  42840: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => QM
    });
    const Ps = 2.5,
      as = 1500,
      Ys = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var bs = qs(60),
      gs = qs(3841),
      vs = qs(1345),
      Fs = qs.n(vs),
      zs = qs(39585),
      Xs = qs(1467),
      ds = qs(1777);

    function os(ss, Ms) {
      (0, bs.useLayoutEffect)((() => {
        if (!Ms) return;
        const qs = document.documentElement.classList;
        return qs.add(ss), () => {
          qs.remove(ss)
        }
      }), [ss, Ms])
    }
    var Bs = qs(39622),
      Os = qs(28);
    const is = "fortsRoundChanged",
      Ds = "fortsSelfChanged",
      ts = "fortsToastChanged",
      Gs = "fortsMarkersChanged",
      Zs = "fortsRoundEndChanged",
      Us = "fortsFrozenByChanged",
      Qs = "fortsItemChanged",
      Ws = "fortsBoardChanged";
    class Es {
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
          protectedEndsAt: 0,
          frost: 0,
          frostMax: 1
        }, this.toasts = {
          plate: null,
          big: null,
          intro: null
        }, this.markers = [], this.markersAt = 0, this.roundEnd = {
          wire: ["none"],
          key: 0,
          nextAt: 0
        }, this.frozenBy = ["", 0, 0], this.item = {
          item: "",
          charges: 0,
          endsAt: 0,
          ms: 1
        }, this.board = ["", []], this.toastKey = 0
      }
      receiveRound(ss) {
        let Ms = "round" === ss[0] && "starting" !== ss[5] ? performance.now() + ss[4] : 0;
        const qs = this.round.endsAt;
        0 !== Ms && 0 !== qs && Math.abs(Ms - qs) < 1e3 && (Ms = qs), this.round = {
          wire: ss,
          endsAt: Ms
        }, "round" === ss[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), Os.l.ez(is, this.round, !0)
      }
      receiveSelf(ss) {
        let [Ms, qs, Ps, as, Ys, bs, gs] = ss;
        const vs = performance.now(),
          Fs = this.self.frozenEndsAt > vs;
        this.self = {
          reloadEndsAt: vs + Ms,
          reloadMs: Math.max(1, qs),
          frozenEndsAt: Ps > 0 ? vs + Ps : 0,
          frozenMs: Ps > 0 ? Fs ? this.self.frozenMs : Ps : 1,
          thawing: as,
          protectedEndsAt: Ys > 0 ? vs + Ys : 0,
          frost: bs,
          frostMax: Math.max(1, gs)
        }, Os.l.ez(Ds, this.self, !0)
      }
      receiveToast(ss) {
        this.toasts = {
          ...this.toasts,
          [ss[0]]: {
            wire: ss,
            key: ++this.toastKey,
            until: performance.now() + ss[4]
          }
        }, Os.l.ez(ts, this.toasts, !0)
      }
      receiveMarkers(ss) {
        this.markers = ss, this.markersAt = performance.now(), Os.l.ez(Gs, this.markers, !0)
      }
      receiveRoundEnd(ss) {
        const Ms = "roundEnd" === ss[0] ? performance.now() + ss[6] : 0;
        this.roundEnd = {
          wire: ss,
          key: this.roundEnd.key + 1,
          nextAt: Ms
        }, Os.l.ez(Zs, this.roundEnd, !0)
      }
      receiveItem(ss) {
        let [Ms, qs, Ps, as] = ss;
        this.item = {
          item: Ms,
          charges: qs,
          endsAt: performance.now() + Ps,
          ms: Math.max(1, as)
        }, Os.l.ez(Qs, this.item, !0)
      }
      receiveBoard(ss) {
        this.board = ss, Os.l.ez(Ws, this.board, !0)
      }
      receiveFrozenBy(ss) {
        this.frozenBy = ss, Os.l.ez(Us, this.frozenBy, !0)
      }
    }
    var cs = qs(1552);

    function Ss(ss) {
      let {
        className: Ms
      } = ss;
      return (0, cs.jsx)("svg", {
        className: Ms,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, cs.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ss => (0, cs.jsxs)("g", {
            transform: `rotate(${ss})`,
            children: [(0, cs.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, cs.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, cs.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ss)))
        })
      })
    }

    function ps(ss) {
      let {
        className: Ms
      } = ss;
      return (0, cs.jsxs)("svg", {
        className: Ms,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, cs.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, cs.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, cs.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, cs.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, cs.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, cs.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, cs.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function Hs(ss) {
      let {
        className: Ms
      } = ss;
      return (0, cs.jsxs)("svg", {
        className: Ms,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, cs.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, cs.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, cs.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, cs.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Ks(ss) {
      let {
        className: Ms
      } = ss;
      return (0, cs.jsx)("svg", {
        className: Ms,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, cs.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const ns = {
      gift: {
        Icon: Hs,
        fill: "Gold"
      },
      crate: {
        Icon: function(ss) {
          let {
            className: Ms
          } = ss;
          return (0, cs.jsxs)("svg", {
            className: Ms,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, cs.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, cs.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, cs.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, cs.jsx)("rect", {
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
            className: Ms
          } = ss;
          return (0, cs.jsxs)("svg", {
            className: Ms,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, cs.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, cs.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, cs.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, cs.jsx)("path", {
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
            className: Ms
          } = ss;
          return (0, cs.jsxs)("svg", {
            className: Ms,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, cs.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, cs.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, cs.jsx)("path", {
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
            className: Ms
          } = ss;
          return (0, cs.jsxs)("svg", {
            className: Ms,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, cs.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, cs.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, cs.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, cs.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, cs.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, cs.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, cs.jsx)("circle", {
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
            className: Ms
          } = ss;
          return (0, cs.jsxs)("svg", {
            className: Ms,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, cs.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, cs.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, cs.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, cs.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, cs.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, cs.jsx)("circle", {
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
            className: Ms
          } = ss;
          return (0, cs.jsxs)("svg", {
            className: Ms,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, cs.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, cs.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: Ss,
        fill: "Ice"
      },
      snowman: {
        Icon: ps,
        fill: "Ice"
      },
      star: {
        Icon: Ks,
        fill: "Pine"
      },
      wall: {
        Icon: function(ss) {
          let {
            className: Ms
          } = ss;
          return (0, cs.jsxs)("svg", {
            className: Ms,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, cs.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, cs.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Is(ss) {
      let {
        icon: Ms,
        className: qs
      } = ss;
      if (!Ms || !(Ms in ns)) return null;
      const {
        Icon: Ps,
        fill: as
      } = ns[Ms];
      return (0, cs.jsx)("div", {
        className: `FortsBadge Fill-${as}${qs?` ${qs}`:""}`,
        children: (0, cs.jsx)(Ps, {})
      })
    }
    var ks = qs(36604);

    function xs(ss) {
      const [Ms, qs] = (0, bs.useState)(null);
      return (0, bs.useLayoutEffect)((() => {
        if (!ss) return;
        const Ms = [ks.e, ks.g].map((ss => document.querySelector(`.${ss}`))).filter((ss => null !== ss)),
          Ps = () => {
            const Ps = ss.getBoundingClientRect();
            let as = null;
            for (const ss of Ms) {
              const Ms = ss.getBoundingClientRect();
              var Ys;
              if (Ms.width > 0 && Ps.left < Ms.right + ks.c && Ps.right > Ms.left - ks.c) as = Math.max(null !== (Ys = as) && void 0 !== Ys ? Ys : 0, Math.ceil(Ms.bottom) + ks.c / 2)
            }
            qs(as)
          };
        Ps();
        const as = new ResizeObserver(Ps);
        as.observe(ss);
        for (const ss of Ms) as.observe(ss);
        return window.addEventListener("resize", Ps), () => {
          as.disconnect(), window.removeEventListener("resize", Ps)
        }
      }), [ss]), Ms
    }
    const Ls = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Ts = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function ls(ss) {
      let {
        toast: Ms,
        team: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)(), as = function(ss) {
        const [, Ms] = (0, bs.useState)(0);
        return (0, bs.useEffect)((() => {
          const qs = ss ? ss.until - performance.now() : 0;
          if (qs <= 0) return;
          const Ps = window.setTimeout((() => {
            Ms((ss => ss + 1))
          }), qs);
          return () => {
            window.clearTimeout(Ps)
          }
        }), [ss]), null !== ss && ss.until > performance.now()
      }(Ms), [Ys, gs] = (0, bs.useState)(null), vs = xs(Ys), zs = Boolean(as && Ms);
      return os("FortsStateIntro", zs), zs && Ms ? (0, cs.jsxs)("div", {
        ref: gs,
        className: Fs()("FortsIntro", `Team-${qs}`),
        style: null === vs ? void 0 : {
          top: vs
        },
        children: [Ms.wire[1] && (0, cs.jsx)("div", {
          className: "FortsIntroMap",
          children: Ms.wire[1]
        }), (0, cs.jsx)("div", {
          className: "FortsIntroLead",
          children: Ps("snowballFortsHud:youreOn")
        }), (0, cs.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === qs ? (0, cs.jsx)(Ss, {
            className: "FortsIntroCrest"
          }) : (0, cs.jsx)(ps, {
            className: "FortsIntroCrest"
          }), Ps(us[qs])]
        }), (0, cs.jsx)("div", {
          className: "FortsIntroGoal",
          children: Ms.wire[2]
        }), (0, cs.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, cs.jsx)(As, {
            icon: "snowflake",
            text: Ps("snowballFortsHud:stepThrow")
          }), (0, cs.jsx)(As, {
            icon: "wall",
            text: Ps("snowballFortsHud:stepBuild")
          }), (0, cs.jsx)(As, {
            icon: "snowman",
            text: Ps("snowballFortsHud:stepThaw")
          })]
        })]
      }, Ms.key) : null
    }

    function As(ss) {
      let {
        icon: Ms,
        text: qs
      } = ss;
      return (0, cs.jsxs)("div", {
        className: "FortsStep",
        children: [(0, cs.jsx)(Is, {
          icon: Ms,
          className: "FortsStepBadge"
        }), (0, cs.jsx)("span", {
          children: qs
        })]
      })
    }
    const fs = (0, bs.memo)((function(ss) {
      let {
        store: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xs.H)(), Ps = (0, ds.i)(Zs, Ms.roundEnd), as = Math.max(0, Math.ceil((0, Bs.h)(Ps.nextAt))), Ys = "roundEnd" === Ps.wire[0];
      if (os("FortsStateRoundOver", Ys), !Ys) return null;
      const [, bs, gs, vs, zs, Os, , is] = Ps.wire;
      return (0, cs.jsxs)("div", {
        className: Fs()("FortsRoundEnd", `Result-${bs}`, gs && `Winner-${gs}`),
        children: [(0, cs.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, cs.jsx)("div", {
            className: "FortsRibbon",
            children: (0, cs.jsx)("span", {
              children: qs(Ls[bs])
            })
          })
        }), gs && (0, cs.jsx)("div", {
          className: "FortsRoundEndSub",
          children: qs("snowballFortsHud:teamWins", {
            team: qs(us[gs])
          })
        }), (0, cs.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, cs.jsx)(Ss, {
            className: "FortsRoundEndCrest Ice"
          }), (0, cs.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, cs.jsx)("i", {
              style: {
                width: vs / zs * 100 + "%"
              }
            }), (0, cs.jsx)("b", {
              style: {
                left: vs / zs * 100 + "%"
              }
            })]
          }), (0, cs.jsx)(ps, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), Os.length > 0 && (0, cs.jsx)("div", {
          className: "FortsAwards",
          children: Os.map((ss => {
            let [Ms, Ps, as, Ys] = ss;
            return (0, cs.jsxs)("div", {
              className: Fs()("FortsAward", `Team-${Ys}`),
              children: [(0, cs.jsx)("div", {
                className: "FortsAwardTitle",
                children: qs(Ts[Ms].title)
              }), (0, cs.jsx)("div", {
                className: Fs()("FortsAwardName", {
                  Long: Ps.length > 14
                }),
                children: Ps
              }), (0, cs.jsx)("div", {
                className: "FortsAwardValue",
                children: qs(Ts[Ms].count, {
                  count: as
                })
              })]
            }, Ms)
          }))
        }), (0, cs.jsxs)("div", {
          className: "FortsNextRound",
          children: [qs("snowballFortsHud:nextRound", {
            seconds: as
          }), is && (0, cs.jsx)("b", {
            children: qs("snowballFortsHud:nextMap", {
              map: is
            })
          })]
        })]
      }, Ps.key)
    }));

    function Rs(ss) {
      let {
        store: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xs.H)(), [Ps, as] = (0, ds.i)(Ws, Ms.board);
      return Ps || 0 !== as.length ? (0, cs.jsxs)("div", {
        className: "FortsStarBoard",
        children: [Ps && (0, cs.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [qs("snowballFortsHud:nextMapLabel"), (0, cs.jsx)("b", {
            children: Ps
          })]
        }), as.length > 0 && (0, cs.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, cs.jsx)(Ks, {
            className: "FortsStarBoardIcon"
          }), qs("snowballFortsHud:starBoard")]
        }), as.map(((ss, Ms) => {
          let [qs, Ps] = ss;
          return (0, cs.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, cs.jsx)("b", {
              children: Ms + 1
            }), (0, cs.jsx)("span", {
              children: qs
            }), (0, cs.jsxs)("em", {
              children: ["\u2b50 ", Ps]
            })]
          }, qs)
        })), as.length > 0 && (0, cs.jsx)("div", {
          className: "FortsStarBoardHint",
          children: qs("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const ys = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Cs = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function es(ss) {
      let {
        store: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xs.H)(), Ps = (0, ds.i)(Qs, Ms.item), as = (0, Bs.h)(Ps.endsAt);
      if (!Ps.item || as <= 0) return null;
      const bs = Ys[Ps.item];
      return (0, cs.jsxs)("div", {
        className: Fs()("FortsItemChip", `Item-${Ps.item}`),
        children: [(0, cs.jsx)(Is, {
          icon: Ps.item,
          className: "FortsItemBadge"
        }), (0, cs.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, cs.jsxs)("div", {
            className: "FortsItemName",
            children: [qs(ys[Ps.item]), bs > 0 && (0, cs.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: bs
              }, ((ss, Ms) => (0, cs.jsx)("i", {
                className: Fs()({
                  Spent: Ms >= Ps.charges
                })
              }, Ms)))
            })]
          }), (0, cs.jsx)("div", {
            className: "FortsItemHint",
            children: qs(Cs[Ps.item])
          }), (0, cs.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, cs.jsx)("i", {
              style: {
                animationDuration: `${Ps.ms}ms`,
                animationDelay: `${Math.round(1e3*as-Ps.ms)}ms`
              }
            })
          })]
        })]
      }, `${Ps.item}${Ps.endsAt}`)
    }
    const hs = (0, bs.forwardRef)((function(ss, Ms) {
        let {
          item: qs
        } = ss;
        const {
          t: Ps
        } = (0, Xs.H)(), {
          Icon: as,
          fill: Ys
        } = ns[qs && qs in ns ? qs : "crate"];
        return (0, cs.jsxs)("div", {
          ref: Ms,
          className: "FortsMarker Kind-crate",
          children: [(0, cs.jsx)("div", {
            className: `FortsCrateBadge Fill-${Ys}`,
            children: (0, cs.jsx)(as, {
              className: "FortsMarkerIcon"
            })
          }), (0, cs.jsx)("span", {
            children: Ps(qs && qs in ys ? ys[qs] : "snowballFortsHud:grab")
          })]
        })
      })),
      Ns = 2 * Math.PI * 15,
      us = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function Vs(ss) {
      let {
        store: Ms,
        reticle: qs,
        markers: Ps
      } = ss;
      const as = (0, ds.i)(is, Ms.round),
        Ys = (0, ds.i)(Ds, Ms.self),
        bs = (0, ds.i)(ts, Ms.toasts),
        gs = (0, ds.i)(Gs, Ms.markers),
        vs = (0, ds.i)(Us, Ms.frozenBy),
        Fs = "roundEnd" === (0, ds.i)(Zs, Ms.roundEnd).wire[0],
        Xs = "round" === as.wire[0] ? as.wire[1] : null;
      return (0, cs.jsxs)(cs.Fragment, {
        children: [(0, cs.jsx)(qM, {
          wire: gs,
          markers: Ps
        }), (0, cs.jsx)(MM, {
          self: Ys,
          frozenByName: vs[0],
          markers: Ps
        }), !Fs && (0, cs.jsx)(ws, {
          round: as,
          markers: Ps
        }), (0, cs.jsx)(ms, {
          reticle: qs
        }), (0, cs.jsx)(sM, {
          self: Ys
        }), (0, cs.jsx)(aM, {
          toast: bs.big,
          className: "FortsBig"
        }), Xs && (0, cs.jsx)(ls, {
          toast: bs.intro,
          team: Xs
        }), (0, cs.jsx)(fs, {
          store: Ms
        }), !Xs && !Fs && (0, cs.jsx)(Rs, {
          store: Ms
        }), (0, cs.jsxs)(zs.g, {
          children: [(0, cs.jsx)(es, {
            store: Ms
          }), (0, cs.jsx)(aM, {
            toast: bs.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const ws = (0, bs.memo)((function(ss) {
      let {
        round: Ms,
        markers: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)(), [as, Ys] = (0, bs.useState)(null), gs = xs(as), vs = "round" === Ms.wire[0] ? Ms.wire[5] : null;
      if ((0, bs.useLayoutEffect)((() => {
          if (!as) return;
          const ss = as.querySelector(".FortsClock"),
            Ms = () => {
              qs.setTopBarBottom((null !== ss && void 0 !== ss ? ss : as).getBoundingClientRect().bottom), qs.refreshRootFont()
            };
          Ms();
          const Ps = new ResizeObserver(Ms);
          return Ps.observe(as), ss && Ps.observe(ss), () => {
            Ps.disconnect(), qs.setTopBarBottom(0)
          }
        }), [as, gs, vs, qs]), "round" !== Ms.wire[0]) return null;
      const [, zs, ds, os, , Bs] = Ms.wire, Os = ds / os * 100;
      return (0, cs.jsxs)("div", {
        ref: Ys,
        className: Fs()("FortsTopBar", `You-${zs}`, `Phase-${Bs}`),
        style: null === gs ? void 0 : {
          top: gs
        },
        children: [(0, cs.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, cs.jsx)(Ss, {
            className: "FortsCrestIcon"
          }), (0, cs.jsx)("span", {
            children: Ps("snowballFortsHud:ice")
          }), "Ice" === zs && (0, cs.jsx)("em", {
            children: Ps("snowballFortsHud:you")
          })]
        }), (0, cs.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, cs.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${Os}%`
            }
          }), (0, cs.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${Os}%`
            }
          }, ds)]
        }), (0, cs.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, cs.jsx)(ps, {
            className: "FortsCrestIcon"
          }), (0, cs.jsx)("span", {
            children: Ps("snowballFortsHud:snow")
          }), "Snow" === zs && (0, cs.jsx)("em", {
            children: Ps("snowballFortsHud:you")
          })]
        }), (0, cs.jsx)(rs, {
          round: Ms
        })]
      })
    }));

    function rs(ss) {
      let {
        round: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xs.H)(), Ps = Math.max(0, Math.ceil((0, Bs.h)(Ms.endsAt)));
      if ("round" !== Ms.wire[0]) return null;
      const as = Ms.wire[5],
        Ys = "starting" === as ? Math.ceil(Ms.wire[4] / 1e3) : Ps;
      return (0, cs.jsxs)("div", {
        className: Fs()("FortsClock", {
          Urgent: "starting" !== as && Ps <= 10
        }),
        children: ["blizzard" === as && (0, cs.jsx)("span", {
          className: "FortsClockTag",
          children: qs("snowballFortsHud:blizzard")
        }), "suddenDeath" === as && (0, cs.jsx)("span", {
          className: "FortsClockTag",
          children: qs("snowballFortsHud:suddenDeath")
        }), (0, cs.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Ys / 60), ":", String(Ys % 60).padStart(2, "0")]
        })]
      })
    }
    const ms = (0, bs.memo)((function(ss) {
      let {
        reticle: Ms
      } = ss;
      return (0, cs.jsxs)("div", {
        className: "FortsReticle",
        ref: Ms.bindElement,
        children: [(0, cs.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, cs.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, cs.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Ns
            }
          }), (0, cs.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, cs.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, cs.jsx)(Ss, {
          className: "FortsReticleHit"
        }), (0, cs.jsx)("div", {
          className: "FortsReticleFrost",
          ref: Ms.bindFrost
        })]
      })
    }));

    function sM(ss) {
      let {
        self: Ms
      } = ss;
      const {
        frost: qs,
        frostMax: Ps,
        frozenEndsAt: as
      } = Ms;
      return qs <= 0 || 0 !== as ? null : (0, cs.jsxs)(cs.Fragment, {
        children: [(0, cs.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: qs / Ps
          }
        }), (0, cs.jsx)("div", {
          className: Fs()("FortsFrostBar", {
            Danger: qs >= Ps - 1
          }),
          children: Array.from({
            length: Ps
          }, ((ss, Ms) => (0, cs.jsx)("span", {
            className: Fs()({
              Filled: Ms < qs
            })
          }, Ms)))
        })]
      })
    }

    function MM(ss) {
      let {
        self: Ms,
        frozenByName: qs,
        markers: Ps
      } = ss;
      const {
        t: as
      } = (0, Xs.H)(), Ys = (0, Bs.h)(Ms.frozenEndsAt), bs = 0 !== Ms.frozenEndsAt && Ys > 0, gs = (0, Bs.h)(Ms.protectedEndsAt) > 0 && 0 !== Ms.protectedEndsAt;
      return os("FortsStateFrozen", bs), bs ? (0, cs.jsxs)("div", {
        className: Fs()("FortsFrozen", {
          Thawing: Ms.thawing
        }),
        children: [(0, cs.jsx)("div", {
          className: "FortsFrost"
        }), (0, cs.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, cs.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, cs.jsx)(Ss, {
              className: "FortsFrozenIcon"
            }), as("snowballFortsHud:frozen")]
          }), qs && (0, cs.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, cs.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Ps.bindArrow,
              children: "\u25b2"
            }), as("snowballFortsHud:frozenBy", {
              name: qs
            })]
          }), (0, cs.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, cs.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, cs.jsx)("i", {
                style: {
                  animationDuration: `${Ms.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Ys-Ms.frozenMs)}ms`
                }
              }, Ms.frozenEndsAt)
            }), (0, cs.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Ys)
            })]
          }), (0, cs.jsx)("div", {
            className: "FortsFrozenHint",
            children: Ms.thawing ? as("snowballFortsHud:thawing") : as("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : gs ? (0, cs.jsx)("div", {
        className: "FortsSafe",
        children: as("snowballFortsHud:safe")
      }) : null
    }
    const qM = (0, bs.memo)((function(ss) {
        let {
          wire: Ms,
          markers: qs
        } = ss;
        const {
          t: Ps
        } = (0, Xs.H)();
        return (0, cs.jsxs)("div", {
          ref: qs.bindRoot,
          className: "FortsMarkers",
          children: [(0, cs.jsxs)("div", {
            ref: qs.bindThawBar,
            className: "FortsThawBar",
            children: [(0, cs.jsx)("span", {
              children: Ps("snowballFortsHud:thawingFriend")
            }), (0, cs.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, cs.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, cs.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, cs.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: Ms.map(((ss, Ms) => {
              let [Ps] = ss;
              return "frozenFriend" === Ps ? (0, cs.jsxs)("g", {
                ref: qs.bindRing(Ms),
                children: [(0, cs.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, cs.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${Ps}${Ms}`) : null
            }))
          }), Ms.map(((ss, Ms) => {
            let [as, , , , Ys, , bs] = ss;
            return "streak" === as ? (0, cs.jsxs)("div", {
              ref: qs.bindMarker(Ms),
              className: "FortsMarker Kind-streak",
              children: [(0, cs.jsx)(Ks, {
                className: "FortsMarkerIcon"
              }), (0, cs.jsx)("span", {
                children: Ps("snowballFortsHud:streak", {
                  count: Ys
                })
              })]
            }, `${as}${Ms}`) : "crate" === as ? (0, cs.jsx)(hs, {
              ref: qs.bindMarker(Ms),
              item: null !== bs && void 0 !== bs ? bs : ""
            }, `${as}${Ms}`) : "present" === as ? (0, cs.jsxs)("div", {
              ref: qs.bindMarker(Ms),
              className: "FortsMarker Kind-present",
              children: [(0, cs.jsx)(Hs, {
                className: "FortsMarkerIcon"
              }), (0, cs.jsx)("span", {
                children: Ps("snowballFortsHud:grab")
              })]
            }, `${as}${Ms}`) : (0, cs.jsxs)("div", {
              ref: qs.bindMarker(Ms),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, cs.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, cs.jsx)(Ss, {
                  className: "FortsMarkerIcon"
                }), (0, cs.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, cs.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, cs.jsx)("span", {
                className: "FortsThawOut",
                children: Ps("snowballFortsHud:thaw")
              }), (0, cs.jsx)("span", {
                className: "FortsThawBlocked",
                children: Ps("snowballFortsHud:thawBlocked")
              }), (0, cs.jsxs)("span", {
                className: "FortsThawIn",
                children: [Ps("snowballFortsHud:thawStay"), " ", (0, cs.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${as}${Ms}`)
          }))]
        })
      })),
      PM = 180;

    function aM(ss) {
      let {
        toast: Ms,
        className: qs
      } = ss;
      const Ps = function(ss) {
        const [, Ms] = (0, bs.useState)(0);
        (0, bs.useEffect)((() => {
          if (!ss) return;
          const qs = [ss.until, ss.until + PM].map((ss => window.setTimeout((() => {
            Ms((ss => ss + 1))
          }), Math.max(0, ss - performance.now()))));
          return () => {
            for (const ss of qs) window.clearTimeout(ss)
          }
        }), [ss]);
        const qs = performance.now();
        if (!ss || qs >= ss.until + PM) return "hidden";
        return qs >= ss.until ? "leaving" : "shown"
      }(Ms);
      if ("hidden" === Ps || !Ms) return null;
      const [, as, Ys, gs, , vs] = Ms.wire, zs = (0, cs.jsxs)("div", {
        className: Fs()(qs, `Tone-${gs}`, {
          Leaving: "leaving" === Ps,
          HasIcon: !!vs
        }),
        children: [(0, cs.jsx)(Is, {
          icon: vs,
          className: `${qs}Badge`
        }), (0, cs.jsxs)("div", {
          className: `${qs}Text`,
          children: [(0, cs.jsx)("div", {
            className: `${qs}Title`,
            children: as
          }), Ys && (0, cs.jsx)("div", {
            className: `${qs}Detail`,
            children: Ys
          })]
        })]
      }, Ms.key);
      return "FortsPlate" === qs ? (0, cs.jsx)("div", {
        className: Fs()("FortsPlateWrap", {
          Leaving: "leaving" === Ps
        }),
        children: zs
      }, Ms.key) : zs
    }
    var YM = qs(41551),
      bM = qs(41594);
    const gM = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class vM {
      constructor(ss, Ms, qs) {
        this.api = ss, this.localPlayerId = Ms, this.store = qs, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = FM(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ss => {
          this.bar = ss ? {
            root: ss,
            fill: ss.querySelector(".FortsThawBarFill"),
            seconds: ss.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ss => {
          this.root = ss, this.shownSelfFrozen = !1
        }, this.bindArrow = ss => {
          this.arrow = ss, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.pG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = FM()
        }, window.addEventListener("resize", this.pG)
      }
      bindMarker(ss) {
        let Ms = this.refs.get(ss);
        return Ms || (Ms = Ms => {
          this.shownFlags.delete(ss), this.shownEdgeDeg.delete(ss), Ms ? this.markers.set(ss, {
            marker: Ms,
            meter: Ms.querySelector(".FortsThawMeterFill"),
            seconds: Ms.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ss)
        }, this.refs.set(ss, Ms)), Ms
      }
      bindRing(ss) {
        let Ms = this.ringRefs.get(ss);
        return Ms || (Ms = Ms => {
          Ms ? this.rings.set(ss, {
            group: Ms,
            paths: [...Ms.querySelectorAll("path")]
          }) : this.rings.delete(ss)
        }, this.ringRefs.set(ss, Ms)), Ms
      }
      setTopBarBottom(ss) {
        this.topBarBottom = ss
      }
      refreshRootFont() {
        this.rootFontPx = FM()
      }
      frame(ss) {
        const Ms = (50 - ss.screenBandPct.y) / 100 * this.viewport.height,
          qs = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Ms
          },
          as = this.api.checkValid(this.localPlayerId) ? this.api.wG(this.localPlayerId) : null,
          Ys = performance.now(),
          bs = this.store.self.frozenEndsAt > Ys;
        this.root && bs !== this.shownSelfFrozen && (this.shownSelfFrozen = bs, this.root.classList.toggle("SelfFrozen", bs)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ss => {
          let [Ms] = ss;
          return "frozenFriend" === Ms
        })).length));
        let gs = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const vs = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Fs = this.store.markers.map(((ss, Ms) => Ms)).sort(((ss, Ms) => {
            var qs, Ps;
            return (null !== (qs = gM[this.store.markers[ss][0]]) && void 0 !== qs ? qs : 9) - (null !== (Ps = gM[this.store.markers[Ms][0]]) && void 0 !== Ps ? Ps : 9)
          }));
        for (const zs of Fs) {
          const [Ms, Fs, Xs, ds, os, Bs] = this.store.markers[zs], Os = this.markers.get(zs);
          if (!Os) continue;
          this.target[0] = Fs, this.target[1] = Xs + 3.3, this.target[2] = ds;
          const is = ss.projectWorldPosToViewport(this.target),
            Ds = null !== is && void 0 !== is ? is : ss.projectWorldPosToScreenPos(this.target),
            ts = (0, bM.e)({
              x: Ds.x,
              y: Ds.y,
              text: is
            }, qs, this.viewport),
            Gs = !is || ts.x !== Ds.x || ts.y !== Ds.y;
          if (Gs && this.touch && ts.y > 55 && (ts.x = Math.min(ts.x, 78)), Gs) {
            this.spreadOnEdge(ts);
            const ss = Math.round(180 * Math.atan2((ts.y - 50) / 100 * this.viewport.height, (ts.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(zs) !== ss && (this.shownEdgeDeg.set(zs, ss), Os.marker.style.setProperty("--edgeDeg", 5 * ss + "deg"))
          }
          Gs || this.spreadOnScreen(ts);
          const Zs = !Gs && Math.hypot((ts.x - 50) / 100 * this.viewport.width, (ts.y - 50) / 100 * this.viewport.height) < vs;
          if (this.showFlags(zs, Os.marker, Gs, Zs), (0, YM.e)(Os.marker, Math.round(100 * ts.x) / 100, Math.round(100 * ts.y) / 100), "frozenFriend" === Ms) {
            const Ms = as && !bs ? Math.hypot(as[0] - Fs, as[2] - ds) : 1 / 0,
              qs = this.runThaw(zs, Os, Ms <= Ps, os, Bs, Ys);
            Ms <= Ps && (gs = Math.max(gs, qs)), this.drawRing(zs, ss, Fs, Xs, ds, Ms)
          }
        }
        this.showBar(gs), this.turnArrow(ss.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.pG), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ss, Ms, qs, Ps, Ys, bs) {
        let gs = this.thaw.get(ss);
        gs || (gs = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ss, gs)), qs && !gs.inRange && (gs.enteredAt = bs);
        let vs = 0;
        var Fs;
        (Ys && (vs = Ps + (bs - this.store.markersAt) / as * 100), qs && (vs = Math.max(vs, (bs - gs.enteredAt) / as * 100)), vs = qs || Ys ? Math.min(100, Math.max(vs, gs.shownPct)) : 0, qs !== gs.inRange && (gs.inRange = qs, Ms.marker.classList.toggle("InRange", qs)), Math.round(vs) !== Math.round(gs.shownPct)) && (null === (Fs = Ms.meter) || void 0 === Fs || Fs.style.setProperty("stroke-dashoffset", String(100 - Math.round(vs))));
        gs.shownPct = vs;
        const zs = zM(vs);
        return Ms.seconds && zs !== gs.seconds && (gs.seconds = zs, Ms.seconds.textContent = zs), vs
      }
      showFlags(ss, Ms, qs, Ps) {
        const as = (qs ? 1 : 0) | (Ps ? 2 : 0);
        this.shownFlags.get(ss) === as && this.shownMarkerEls.get(ss) === Ms || (this.shownFlags.set(ss, as), this.shownMarkerEls.set(ss, Ms), Ms.classList.toggle("AtEdge", qs), Ms.classList.toggle("NearCentre", Ps))
      }
      spreadOnScreen(ss) {
        const {
          width: Ms,
          height: qs
        } = this.viewport;
        for (let Ps = 0; Ps < 4; Ps++) {
          const Ps = this.screenPlaced.find((Ps => Math.hypot((Ps.x - ss.x) / 100 * Ms, (Ps.y - ss.y) / 100 * qs) < 52));
          if (!Ps) break;
          const as = ss.x >= Ps.x ? 1 : -1;
          ss.x = Math.max(2, Math.min(98, Ps.x + as * (60 / Ms) * 100))
        }
        this.screenPlaced.push({
          x: ss.x,
          y: ss.y
        })
      }
      spreadOnEdge(ss) {
        const {
          width: Ms,
          height: qs
        } = this.viewport, Ps = Math.abs(ss.x - 50) / 100 >= Math.abs(ss.y - 50) / 100 - .001 && (ss.x < 10 || ss.x > 90);
        for (let as = 0; as < 6; as++) {
          if (!this.edgePlaced.some((Ps => Math.hypot((Ps.x - ss.x) / 100 * Ms, (Ps.y - ss.y) / 100 * qs) < 48))) break;
          Ps ? ss.y = Math.min(90, ss.y + 48 / qs * 100) : ss.x = Math.min(90, ss.x + 48 / Ms * 100)
        }
        this.edgePlaced.push({
          x: ss.x,
          y: ss.y
        })
      }
      showBar(ss) {
        var Ms;
        if (!this.bar) return;
        const qs = Math.round(ss);
        if (qs === this.barShownPct) return;
        const Ps = qs >= 0;
        if (Ps !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Ps), this.barShownPct = qs, qs < 0) return;
        null === (Ms = this.bar.fill) || void 0 === Ms || Ms.style.setProperty("transform", `scaleX(${qs/100})`);
        const as = zM(ss);
        this.bar.seconds && as !== this.barSeconds && (this.barSeconds = as, this.bar.seconds.textContent = as)
      }
      keepThawFor(ss) {
        ss !== this.shownCount && (this.shownCount = ss, this.thaw.clear())
      }
      drawRing(ss, Ms, qs, as, Ys, bs) {
        var gs;
        const vs = this.rings.get(ss);
        if (!vs) return;
        const Fs = bs <= Ps;
        vs.group.classList.contains("InRange") !== Fs && vs.group.classList.toggle("InRange", Fs);
        let zs = "";
        if (bs <= 24) {
          let ss = !1;
          for (let bs = 0; bs <= 40; bs++) {
            const gs = bs / 40 * Math.PI * 2;
            this.target[0] = qs + Math.cos(gs) * Ps, this.target[1] = as + .06, this.target[2] = Ys + Math.sin(gs) * Ps;
            const vs = Ms.projectWorldPosToViewport(this.target);
            vs ? (zs += `${ss?"L":"M"}${vs.x.toFixed(2)} ${vs.y.toFixed(2)}`, ss = !0) : ss = !1
          }
        }
        if ((null === (gs = vs.paths[0]) || void 0 === gs ? void 0 : gs.getAttribute("d")) !== zs)
          for (const Ps of vs.paths) Ps.setAttribute("d", zs)
      }
      turnArrow(ss) {
        const [Ms, qs, Ps] = this.store.frozenBy;
        if (!this.arrow || !Ms || !this.api.checkValid(this.localPlayerId)) return;
        const as = this.api.wG(this.localPlayerId),
          Ys = Math.round(180 * (Math.atan2(qs - as[0], Ps - as[2]) - ss) / Math.PI);
        Ys !== this.shownArrowDeg && (this.shownArrowDeg = Ys, this.arrow.style.transform = `rotate(${Ys}deg)`)
      }
    }
    const FM = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      zM = ss => `${Math.max(0,(100-ss)/100*1.5).toFixed(1)}s`,
      XM = "FortsHudActive";
    class dM {
      constructor(ss, Ms, qs) {
        this.api = ss, this.localPlayerId = Ms, this.store = qs, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ss => {
          this.element = ss, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = ss => {
          this.frostElement = ss
        }, document.body.classList.add(XM)
      }
      frame() {
        const ss = this.element;
        if (!ss) return;
        const Ms = performance.now(),
          {
            reloadEndsAt: qs,
            reloadMs: Ps,
            frozenEndsAt: as
          } = this.store.self,
          Ys = as > Ms,
          bs = Math.max(0, qs - Ms),
          gs = Math.round(48 * (1 - Math.min(1, bs / Ps))) / 48;
        gs !== this.shownFill && (this.shownFill = gs, ss.style.setProperty("--fortsReload", String(gs)));
        const vs = 0 === bs;
        vs !== this.shownReady && (vs && !1 === this.shownReady && !Ys && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = vs, ss.classList.toggle("Ready", vs)), Ys !== this.shownFrozen && (this.shownFrozen = Ys, ss.classList.toggle("Frozen", Ys))
      }
      hit(ss) {
        let [, Ms, qs, Ps] = ss;
        if (this.flash("Chip", 250), Ms) return this.flash("Hit", 450), void this.showTargetFrost(Ps, Ps);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * qs), this.showTargetFrost(qs, Ps)
      }
      showTargetFrost(ss, Ms) {
        const qs = this.frostElement;
        qs && (qs.replaceChildren(...Array.from({
          length: Ms
        }, ((Ms, qs) => {
          const Ps = document.createElement("span");
          return Ps.className = qs < ss ? "Filled" : "", Ps
        }))), qs.classList.toggle("Full", ss >= Ms), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: ss,
          frozenEndsAt: Ms
        } = this.store.self, qs = performance.now();
        ss <= qs || Ms > qs || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const ss of this.timers.values()) window.clearTimeout(ss);
        document.body.classList.remove(XM), this.element = null
      }
      flash(ss, Ms) {
        const qs = this.element;
        qs && (qs.classList.remove(ss), qs.offsetWidth, qs.classList.add(ss), window.clearTimeout(this.timers.get(ss)), this.timers.set(ss, window.setTimeout((() => {
          qs.classList.remove(ss)
        }), Ms)))
      }
    }
    var oM = qs(3373),
      BM = qs(90);
    const OM = [22, 7, 22],
      JM = [6, 8],
      iM = .35,
      DM = 1 / .6,
      tM = {
        light: 30,
        heavy: 120
      },
      GM = {
        light: 12,
        heavy: 50
      };
    class ZM {
      constructor(ss) {
        this.store = ss, this.tier = (0, BM.isMobile)() ? GM : tM, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(ss, Ms) {
        var qs;
        const Ps = performance.now(),
          as = 0 === this.lastMs ? 0 : Math.min(Ps - this.lastMs, 250) / 1e3;
        this.lastMs = Ps;
        const Ys = this.perS();
        if (Ys <= 0 || !ss.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Ys * as, Ys / 4);
        const bs = Math.floor(this.budget);
        if (bs < 1) return;
        this.budget -= bs, this.at[0] = Ms[0], this.at[1] = Ms[1] + 10, this.at[2] = Ms[2];
        const gs = null !== (qs = this.system) && void 0 !== qs ? qs : this.create(ss);
        gs.moveTo(this.at, OM), gs.emit(bs)
      }
      dispose() {
        var ss;
        null === (ss = this.system) || void 0 === ss || ss.dispose(), this.system = null
      }
      perS() {
        const ss = this.store.round.wire;
        return "round" !== ss[0] ? 0 : "blizzard" === ss[5] || "suddenDeath" === ss[5] ? this.tier.heavy : this.tier.light
      }
      create(ss) {
        return this.system = ss.createParticles({
          texture: "square_particle",
          capacity: Math.ceil(this.tier.heavy * JM[1]),
          minLifeTime: JM[0] / DM,
          maxLifeTime: JM[1] / DM,
          minEmitPower: 2 * DM,
          maxEmitPower: 2 * DM * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [iM, -1, iM],
          colorGradients: [{
            timeFraction: 0,
            minColor: [255, 255, 255, 0]
          }, {
            timeFraction: .15,
            minColor: [255, 255, 255, .9]
          }, {
            timeFraction: .85,
            minColor: [255, 255, 255, .9]
          }, {
            timeFraction: 1,
            minColor: [255, 255, 255, 0]
          }],
          blendMode: oM.c.Standard
        }, {
          pos: this.at,
          half: OM
        }), this.system
      }
    }
    class UM {
      constructor(ss) {
        this.api = ss, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ss, Ms, qs) {
        const Ps = document.createElement("div");
        Ps.className = qs ? "FortsSplat Froze" : "FortsSplat", Ps.hidden = !0;
        for (let as = 0; as < 8; as++) {
          const ss = document.createElement("i");
          ss.style.rotate = 45 * as + "deg", Ps.append(ss)
        }
        if (qs) {
          const ss = document.createElement("b");
          ss.textContent = "FROZEN!", Ps.append(ss)
        }
        this.root.append(Ps), this.splats.push({
          element: Ps,
          victimId: ss,
          feet: Ms,
          until: performance.now() + (qs ? 800 : 450)
        })
      }
      frame(ss) {
        if (0 === this.splats.length) return;
        const Ms = performance.now();
        this.splats = this.splats.filter((qs => {
          var Ps;
          if (Ms >= qs.until) return qs.element.remove(), !1;
          const as = null !== (Ps = this.api.getPositionView(qs.victimId)) && void 0 !== Ps ? Ps : qs.feet;
          this.target[0] = as[0], this.target[1] = as[1] + 1.1, this.target[2] = as[2];
          const Ys = ss.projectWorldPosToViewport(this.target);
          return (0, YM.g)(qs.element, !Ys), Ys && (0, YM.e)(qs.element, Ys.x, Ys.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const QM = function(ss, Ms, qs, Ps) {
      let {
        localPlayerId: as
      } = Ps;
      const Ys = new Es;
      let vs = null,
        Fs = null,
        zs = null;
      const Xs = new ZM(Ys);
      let ds = null,
        os = null;
      return {
        onCreate: ss => {
          ds = ss, vs = new dM(ss, as, Ys), Fs = new vM(ss, as, Ys), zs = new UM(ss), os = (0, gs.L)((0, bs.createElement)(Vs, {
            store: Ys,
            reticle: vs,
            markers: Fs
          }))
        },
        onClose: () => {
          var ss, Ms, qs, Ps;
          null === (ss = os) || void 0 === ss || ss(), null === (Ms = vs) || void 0 === Ms || Ms.dispose(), vs = null, null === (qs = Fs) || void 0 === qs || qs.dispose(), Fs = null, null === (Ps = zs) || void 0 === Ps || Ps.dispose(), zs = null, Xs.dispose(), ds = null
        },
        onAfterRender: (ss, Ms) => {
          var qs, Ps, Ys;
          null === (qs = vs) || void 0 === qs || qs.frame(), null === (Ps = Fs) || void 0 === Ps || Ps.frame(Ms), null === (Ys = zs) || void 0 === Ys || Ys.frame(Ms), ds && Xs.onAfterRender(ds, ds.getPositionView(as))
        },
        onPlayerClick: ss => {
          var Ms;
          ss === as && (null === (Ms = vs) || void 0 === Ms || Ms.tapped())
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          switch (ss) {
            case "fortsRound":
              Ys.receiveRound(Ms);
              break;
            case "fortsSelf":
              Ys.receiveSelf(Ms);
              break;
            case "fortsToast":
              Ys.receiveToast(Ms);
              break;
            case "fortsHit": {
              var qs, Ps;
              const ss = Ms;
              null === (qs = vs) || void 0 === qs || qs.hit(ss), null === (Ps = zs) || void 0 === Ps || Ps.add(ss[4], [ss[5], ss[6], ss[7]], ss[1]);
              break
            }
            case "fortsFrozenBy":
              Ys.receiveFrozenBy(Ms);
              break;
            case "fortsMarkers":
              Ys.receiveMarkers(Ms);
              break;
            case "fortsBoard":
              Ys.receiveBoard(Ms);
              break;
            case "fortsItem":
              Ys.receiveItem(Ms);
              break;
            case "fortsRoundEnd":
              Ys.receiveRoundEnd(Ms)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);