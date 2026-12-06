export const id = 307;
export const ids = [307];
export const modules = {
  42910: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => nC
    });
    const ks = 2.5,
      os = 1500,
      Es = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Ps = ts(49),
      Os = ts(3865),
      zs = ts(1325),
      hs = ts.n(zs),
      ps = ts(39694),
      xs = ts(1428),
      Ds = ts(1762);

    function qs(ss, Cs) {
      (0, Ps.useLayoutEffect)((() => {
        if (!Cs) return;
        const ts = document.documentElement.classList;
        return ts.add(ss), () => {
          ts.remove(ss)
        }
      }), [ss, Cs])
    }
    var fs = ts(39738),
      Hs = ts(14);
    const Ts = "fortsRoundChanged",
      Ms = "fortsSelfChanged",
      ws = "fortsToastChanged",
      Xs = "fortsMarkersChanged",
      As = "fortsRoundEndChanged",
      Ss = "fortsFrozenByChanged",
      us = "fortsItemChanged",
      ns = "fortsBoardChanged";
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
        let Cs = "round" === ss[0] && "starting" !== ss[5] ? performance.now() + ss[4] : 0;
        const ts = this.round.endsAt;
        0 !== Cs && 0 !== ts && Math.abs(Cs - ts) < 1e3 && (Cs = ts), this.round = {
          wire: ss,
          endsAt: Cs
        }, "round" === ss[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), Hs.j.vx(Ts, this.round, !0)
      }
      receiveSelf(ss) {
        let [Cs, ts, ks, os, Es, Ps, Os] = ss;
        const zs = performance.now(),
          hs = this.self.frozenEndsAt > zs;
        this.self = {
          reloadEndsAt: zs + Cs,
          reloadMs: Math.max(1, ts),
          frozenEndsAt: ks > 0 ? zs + ks : 0,
          frozenMs: ks > 0 ? hs ? this.self.frozenMs : ks : 1,
          thawing: os,
          protectedEndsAt: Es > 0 ? zs + Es : 0,
          frost: Ps,
          frostMax: Math.max(1, Os)
        }, Hs.j.vx(Ms, this.self, !0)
      }
      receiveToast(ss) {
        this.toasts = {
          ...this.toasts,
          [ss[0]]: {
            wire: ss,
            key: ++this.toastKey,
            until: performance.now() + ss[4]
          }
        }, Hs.j.vx(ws, this.toasts, !0)
      }
      receiveMarkers(ss) {
        this.markers = ss, this.markersAt = performance.now(), Hs.j.vx(Xs, this.markers, !0)
      }
      receiveRoundEnd(ss) {
        const Cs = "roundEnd" === ss[0] ? performance.now() + ss[6] : 0;
        this.roundEnd = {
          wire: ss,
          key: this.roundEnd.key + 1,
          nextAt: Cs
        }, Hs.j.vx(As, this.roundEnd, !0)
      }
      receiveItem(ss) {
        let [Cs, ts, ks, os] = ss;
        this.item = {
          item: Cs,
          charges: ts,
          endsAt: performance.now() + ks,
          ms: Math.max(1, os)
        }, Hs.j.vx(us, this.item, !0)
      }
      receiveBoard(ss) {
        this.board = ss, Hs.j.vx(ns, this.board, !0)
      }
      receiveFrozenBy(ss) {
        this.frozenBy = ss, Hs.j.vx(Ss, this.frozenBy, !0)
      }
    }
    var ls = ts(1516);

    function Vs(ss) {
      let {
        className: Cs
      } = ss;
      return (0, ls.jsx)("svg", {
        className: Cs,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, ls.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ss => (0, ls.jsxs)("g", {
            transform: `rotate(${ss})`,
            children: [(0, ls.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, ls.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, ls.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ss)))
        })
      })
    }

    function Gs(ss) {
      let {
        className: Cs
      } = ss;
      return (0, ls.jsxs)("svg", {
        className: Cs,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, ls.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, ls.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, ls.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, ls.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, ls.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, ls.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, ls.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function as(ss) {
      let {
        className: Cs
      } = ss;
      return (0, ls.jsxs)("svg", {
        className: Cs,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, ls.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, ls.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, ls.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, ls.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Fs(ss) {
      let {
        className: Cs
      } = ss;
      return (0, ls.jsx)("svg", {
        className: Cs,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, ls.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Bs = {
      gift: {
        Icon: as,
        fill: "Gold"
      },
      crate: {
        Icon: function(ss) {
          let {
            className: Cs
          } = ss;
          return (0, ls.jsxs)("svg", {
            className: Cs,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ls.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, ls.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, ls.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, ls.jsx)("rect", {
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
            className: Cs
          } = ss;
          return (0, ls.jsxs)("svg", {
            className: Cs,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ls.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, ls.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ls.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, ls.jsx)("path", {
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
            className: Cs
          } = ss;
          return (0, ls.jsxs)("svg", {
            className: Cs,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ls.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ls.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ls.jsx)("path", {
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
            className: Cs
          } = ss;
          return (0, ls.jsxs)("svg", {
            className: Cs,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ls.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, ls.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, ls.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, ls.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, ls.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, ls.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, ls.jsx)("circle", {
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
            className: Cs
          } = ss;
          return (0, ls.jsxs)("svg", {
            className: Cs,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ls.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, ls.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ls.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ls.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ls.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, ls.jsx)("circle", {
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
            className: Cs
          } = ss;
          return (0, ls.jsxs)("svg", {
            className: Cs,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ls.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, ls.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: Vs,
        fill: "Ice"
      },
      snowman: {
        Icon: Gs,
        fill: "Ice"
      },
      star: {
        Icon: Fs,
        fill: "Pine"
      },
      wall: {
        Icon: function(ss) {
          let {
            className: Cs
          } = ss;
          return (0, ls.jsxs)("svg", {
            className: Cs,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ls.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, ls.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function bs(ss) {
      let {
        icon: Cs,
        className: ts
      } = ss;
      if (!Cs || !(Cs in Bs)) return null;
      const {
        Icon: ks,
        fill: os
      } = Bs[Cs];
      return (0, ls.jsx)("div", {
        className: `FortsBadge Fill-${os}${ts?` ${ts}`:""}`,
        children: (0, ls.jsx)(ks, {})
      })
    }
    var cs = ts(36715);

    function Ks(ss) {
      const [Cs, ts] = (0, Ps.useState)(null);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Cs = [cs.e, cs.f].map((ss => document.querySelector(`.${ss}`))).filter((ss => null !== ss)),
          ks = () => {
            const ks = ss.getBoundingClientRect();
            let os = null;
            for (const ss of Cs) {
              const Cs = ss.getBoundingClientRect();
              var Es;
              if (Cs.width > 0 && ks.left < Cs.right + cs.d && ks.right > Cs.left - cs.d) os = Math.max(null !== (Es = os) && void 0 !== Es ? Es : 0, Math.ceil(Cs.bottom) + cs.d / 2)
            }
            ts(os)
          };
        ks();
        const os = new ResizeObserver(ks);
        os.observe(ss);
        for (const ss of Cs) os.observe(ss);
        return window.addEventListener("resize", ks), () => {
          os.disconnect(), window.removeEventListener("resize", ks)
        }
      }), [ss]), Cs
    }
    const Rs = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Ls = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function gs(ss) {
      let {
        toast: Cs,
        team: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)(), os = function(ss) {
        const [, Cs] = (0, Ps.useState)(0);
        return (0, Ps.useEffect)((() => {
          const ts = ss ? ss.until - performance.now() : 0;
          if (ts <= 0) return;
          const ks = window.setTimeout((() => {
            Cs((ss => ss + 1))
          }), ts);
          return () => {
            window.clearTimeout(ks)
          }
        }), [ss]), null !== ss && ss.until > performance.now()
      }(Cs), [Es, Os] = (0, Ps.useState)(null), zs = Ks(Es), ps = Boolean(os && Cs);
      return qs("FortsStateIntro", ps), ps && Cs ? (0, ls.jsxs)("div", {
        ref: Os,
        className: hs()("FortsIntro", `Team-${ts}`),
        style: null === zs ? void 0 : {
          top: zs
        },
        children: [Cs.wire[1] && (0, ls.jsx)("div", {
          className: "FortsIntroMap",
          children: Cs.wire[1]
        }), (0, ls.jsx)("div", {
          className: "FortsIntroLead",
          children: ks("snowballFortsHud:youreOn")
        }), (0, ls.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === ts ? (0, ls.jsx)(Vs, {
            className: "FortsIntroCrest"
          }) : (0, ls.jsx)(Gs, {
            className: "FortsIntroCrest"
          }), ks(Ys[ts])]
        }), (0, ls.jsx)("div", {
          className: "FortsIntroGoal",
          children: Cs.wire[2]
        }), (0, ls.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, ls.jsx)(Us, {
            icon: "snowflake",
            text: ks("snowballFortsHud:stepThrow")
          }), (0, ls.jsx)(Us, {
            icon: "wall",
            text: ks("snowballFortsHud:stepBuild")
          }), (0, ls.jsx)(Us, {
            icon: "snowman",
            text: ks("snowballFortsHud:stepThaw")
          })]
        })]
      }, Cs.key) : null
    }

    function Us(ss) {
      let {
        icon: Cs,
        text: ts
      } = ss;
      return (0, ls.jsxs)("div", {
        className: "FortsStep",
        children: [(0, ls.jsx)(bs, {
          icon: Cs,
          className: "FortsStepBadge"
        }), (0, ls.jsx)("span", {
          children: ts
        })]
      })
    }
    const ys = (0, Ps.memo)((function(ss) {
      let {
        store: Cs
      } = ss;
      const {
        t: ts
      } = (0, xs.F)(), ks = (0, Ds.g)(As, Cs.roundEnd), os = Math.max(0, Math.ceil((0, fs.i)(ks.nextAt))), Es = "roundEnd" === ks.wire[0];
      if (qs("FortsStateRoundOver", Es), !Es) return null;
      const [, Ps, Os, zs, ps, Hs, , Ts] = ks.wire;
      return (0, ls.jsxs)("div", {
        className: hs()("FortsRoundEnd", `Result-${Ps}`, Os && `Winner-${Os}`),
        children: [(0, ls.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, ls.jsx)("div", {
            className: "FortsRibbon",
            children: (0, ls.jsx)("span", {
              children: ts(Rs[Ps])
            })
          })
        }), Os && (0, ls.jsx)("div", {
          className: "FortsRoundEndSub",
          children: ts("snowballFortsHud:teamWins", {
            team: ts(Ys[Os])
          })
        }), (0, ls.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, ls.jsx)(Vs, {
            className: "FortsRoundEndCrest Ice"
          }), (0, ls.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, ls.jsx)("i", {
              style: {
                width: zs / ps * 100 + "%"
              }
            }), (0, ls.jsx)("b", {
              style: {
                left: zs / ps * 100 + "%"
              }
            })]
          }), (0, ls.jsx)(Gs, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), Hs.length > 0 && (0, ls.jsx)("div", {
          className: "FortsAwards",
          children: Hs.map((ss => {
            let [Cs, ks, os, Es] = ss;
            return (0, ls.jsxs)("div", {
              className: hs()("FortsAward", `Team-${Es}`),
              children: [(0, ls.jsx)("div", {
                className: "FortsAwardTitle",
                children: ts(Ls[Cs].title)
              }), (0, ls.jsx)("div", {
                className: hs()("FortsAwardName", {
                  Long: ks.length > 14
                }),
                children: ks
              }), (0, ls.jsx)("div", {
                className: "FortsAwardValue",
                children: ts(Ls[Cs].count, {
                  count: os
                })
              })]
            }, Cs)
          }))
        }), (0, ls.jsxs)("div", {
          className: "FortsNextRound",
          children: [ts("snowballFortsHud:nextRound", {
            seconds: os
          }), Ts && (0, ls.jsx)("b", {
            children: ts("snowballFortsHud:nextMap", {
              map: Ts
            })
          })]
        })]
      }, ks.key)
    }));

    function Ws(ss) {
      let {
        store: Cs
      } = ss;
      const {
        t: ts
      } = (0, xs.F)(), [ks, os] = (0, Ds.g)(ns, Cs.board);
      return ks || 0 !== os.length ? (0, ls.jsxs)("div", {
        className: "FortsStarBoard",
        children: [ks && (0, ls.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [ts("snowballFortsHud:nextMapLabel"), (0, ls.jsx)("b", {
            children: ks
          })]
        }), os.length > 0 && (0, ls.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, ls.jsx)(Fs, {
            className: "FortsStarBoardIcon"
          }), ts("snowballFortsHud:starBoard")]
        }), os.map(((ss, Cs) => {
          let [ts, ks] = ss;
          return (0, ls.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, ls.jsx)("b", {
              children: Cs + 1
            }), (0, ls.jsx)("span", {
              children: ts
            }), (0, ls.jsxs)("em", {
              children: ["\u2b50 ", ks]
            })]
          }, ts)
        })), os.length > 0 && (0, ls.jsx)("div", {
          className: "FortsStarBoardHint",
          children: ts("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const is = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      rs = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function Zs(ss) {
      let {
        store: Cs
      } = ss;
      const {
        t: ts
      } = (0, xs.F)(), ks = (0, Ds.g)(us, Cs.item), os = (0, fs.i)(ks.endsAt);
      if (!ks.item || os <= 0) return null;
      const Ps = Es[ks.item];
      return (0, ls.jsxs)("div", {
        className: hs()("FortsItemChip", `Item-${ks.item}`),
        children: [(0, ls.jsx)(bs, {
          icon: ks.item,
          className: "FortsItemBadge"
        }), (0, ls.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, ls.jsxs)("div", {
            className: "FortsItemName",
            children: [ts(is[ks.item]), Ps > 0 && (0, ls.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Ps
              }, ((ss, Cs) => (0, ls.jsx)("i", {
                className: hs()({
                  Spent: Cs >= ks.charges
                })
              }, Cs)))
            })]
          }), (0, ls.jsx)("div", {
            className: "FortsItemHint",
            children: ts(rs[ks.item])
          }), (0, ls.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, ls.jsx)("i", {
              style: {
                animationDuration: `${ks.ms}ms`,
                animationDelay: `${Math.round(1e3*os-ks.ms)}ms`
              }
            })
          })]
        })]
      }, `${ks.item}${ks.endsAt}`)
    }
    const Qs = (0, Ps.forwardRef)((function(ss, Cs) {
        let {
          item: ts
        } = ss;
        const {
          t: ks
        } = (0, xs.F)(), {
          Icon: os,
          fill: Es
        } = Bs[ts && ts in Bs ? ts : "crate"];
        return (0, ls.jsxs)("div", {
          ref: Cs,
          className: "FortsMarker Kind-crate",
          children: [(0, ls.jsx)("div", {
            className: `FortsCrateBadge Fill-${Es}`,
            children: (0, ls.jsx)(os, {
              className: "FortsMarkerIcon"
            })
          }), (0, ls.jsx)("span", {
            children: ks(ts && ts in is ? is[ts] : "snowballFortsHud:grab")
          })]
        })
      })),
      Is = 2 * Math.PI * 15,
      Ys = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function ds(ss) {
      let {
        store: Cs,
        reticle: ts,
        markers: ks
      } = ss;
      const os = (0, Ds.g)(Ts, Cs.round),
        Es = (0, Ds.g)(Ms, Cs.self),
        Ps = (0, Ds.g)(ws, Cs.toasts),
        Os = (0, Ds.g)(Xs, Cs.markers),
        zs = (0, Ds.g)(Ss, Cs.frozenBy),
        hs = "roundEnd" === (0, Ds.g)(As, Cs.roundEnd).wire[0],
        xs = "round" === os.wire[0] ? os.wire[1] : null;
      return (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsx)(tC, {
          wire: Os,
          markers: ks
        }), (0, ls.jsx)(CC, {
          self: Es,
          frozenByName: zs[0],
          markers: ks
        }), !hs && (0, ls.jsx)(es, {
          round: os,
          markers: ks
        }), (0, ls.jsx)(ms, {
          reticle: ts
        }), (0, ls.jsx)(sC, {
          self: Es
        }), (0, ls.jsx)(oC, {
          toast: Ps.big,
          className: "FortsBig"
        }), xs && (0, ls.jsx)(gs, {
          toast: Ps.intro,
          team: xs
        }), (0, ls.jsx)(ys, {
          store: Cs
        }), !xs && !hs && (0, ls.jsx)(Ws, {
          store: Cs
        }), (0, ls.jsxs)(ps.d, {
          children: [(0, ls.jsx)(Zs, {
            store: Cs
          }), (0, ls.jsx)(oC, {
            toast: Ps.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const es = (0, Ps.memo)((function(ss) {
      let {
        round: Cs,
        markers: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)(), [os, Es] = (0, Ps.useState)(null), Os = Ks(os), zs = "round" === Cs.wire[0] ? Cs.wire[5] : null;
      if ((0, Ps.useLayoutEffect)((() => {
          if (!os) return;
          const ss = os.querySelector(".FortsClock"),
            Cs = () => {
              ts.setTopBarBottom((null !== ss && void 0 !== ss ? ss : os).getBoundingClientRect().bottom), ts.refreshRootFont()
            };
          Cs();
          const ks = new ResizeObserver(Cs);
          return ks.observe(os), ss && ks.observe(ss), () => {
            ks.disconnect(), ts.setTopBarBottom(0)
          }
        }), [os, Os, zs, ts]), "round" !== Cs.wire[0]) return null;
      const [, ps, Ds, qs, , fs] = Cs.wire, Hs = Ds / qs * 100;
      return (0, ls.jsxs)("div", {
        ref: Es,
        className: hs()("FortsTopBar", `You-${ps}`, `Phase-${fs}`),
        style: null === Os ? void 0 : {
          top: Os
        },
        children: [(0, ls.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, ls.jsx)(Vs, {
            className: "FortsCrestIcon"
          }), (0, ls.jsx)("span", {
            children: ks("snowballFortsHud:ice")
          }), "Ice" === ps && (0, ls.jsx)("em", {
            children: ks("snowballFortsHud:you")
          })]
        }), (0, ls.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, ls.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${Hs}%`
            }
          }), (0, ls.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${Hs}%`
            }
          }, Ds)]
        }), (0, ls.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, ls.jsx)(Gs, {
            className: "FortsCrestIcon"
          }), (0, ls.jsx)("span", {
            children: ks("snowballFortsHud:snow")
          }), "Snow" === ps && (0, ls.jsx)("em", {
            children: ks("snowballFortsHud:you")
          })]
        }), (0, ls.jsx)(Ns, {
          round: Cs
        })]
      })
    }));

    function Ns(ss) {
      let {
        round: Cs
      } = ss;
      const {
        t: ts
      } = (0, xs.F)(), ks = Math.max(0, Math.ceil((0, fs.i)(Cs.endsAt)));
      if ("round" !== Cs.wire[0]) return null;
      const os = Cs.wire[5],
        Es = "starting" === os ? Math.ceil(Cs.wire[4] / 1e3) : ks;
      return (0, ls.jsxs)("div", {
        className: hs()("FortsClock", {
          Urgent: "starting" !== os && ks <= 10
        }),
        children: ["blizzard" === os && (0, ls.jsx)("span", {
          className: "FortsClockTag",
          children: ts("snowballFortsHud:blizzard")
        }), "suddenDeath" === os && (0, ls.jsx)("span", {
          className: "FortsClockTag",
          children: ts("snowballFortsHud:suddenDeath")
        }), (0, ls.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Es / 60), ":", String(Es % 60).padStart(2, "0")]
        })]
      })
    }
    const ms = (0, Ps.memo)((function(ss) {
      let {
        reticle: Cs
      } = ss;
      return (0, ls.jsxs)("div", {
        className: "FortsReticle",
        ref: Cs.bindElement,
        children: [(0, ls.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, ls.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, ls.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Is
            }
          }), (0, ls.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, ls.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, ls.jsx)(Vs, {
          className: "FortsReticleHit"
        }), (0, ls.jsx)("div", {
          className: "FortsReticleFrost",
          ref: Cs.bindFrost
        })]
      })
    }));

    function sC(ss) {
      let {
        self: Cs
      } = ss;
      const {
        frost: ts,
        frostMax: ks,
        frozenEndsAt: os
      } = Cs;
      return ts <= 0 || 0 !== os ? null : (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: ts / ks
          }
        }), (0, ls.jsx)("div", {
          className: hs()("FortsFrostBar", {
            Danger: ts >= ks - 1
          }),
          children: Array.from({
            length: ks
          }, ((ss, Cs) => (0, ls.jsx)("span", {
            className: hs()({
              Filled: Cs < ts
            })
          }, Cs)))
        })]
      })
    }

    function CC(ss) {
      let {
        self: Cs,
        frozenByName: ts,
        markers: ks
      } = ss;
      const {
        t: os
      } = (0, xs.F)(), Es = (0, fs.i)(Cs.frozenEndsAt), Ps = 0 !== Cs.frozenEndsAt && Es > 0, Os = (0, fs.i)(Cs.protectedEndsAt) > 0 && 0 !== Cs.protectedEndsAt;
      return qs("FortsStateFrozen", Ps), Ps ? (0, ls.jsxs)("div", {
        className: hs()("FortsFrozen", {
          Thawing: Cs.thawing
        }),
        children: [(0, ls.jsx)("div", {
          className: "FortsFrost"
        }), (0, ls.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, ls.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, ls.jsx)(Vs, {
              className: "FortsFrozenIcon"
            }), os("snowballFortsHud:frozen")]
          }), ts && (0, ls.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, ls.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: ks.bindArrow,
              children: "\u25b2"
            }), os("snowballFortsHud:frozenBy", {
              name: ts
            })]
          }), (0, ls.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, ls.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, ls.jsx)("i", {
                style: {
                  animationDuration: `${Cs.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Es-Cs.frozenMs)}ms`
                }
              }, Cs.frozenEndsAt)
            }), (0, ls.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Es)
            })]
          }), (0, ls.jsx)("div", {
            className: "FortsFrozenHint",
            children: Cs.thawing ? os("snowballFortsHud:thawing") : os("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Os ? (0, ls.jsx)("div", {
        className: "FortsSafe",
        children: os("snowballFortsHud:safe")
      }) : null
    }
    const tC = (0, Ps.memo)((function(ss) {
        let {
          wire: Cs,
          markers: ts
        } = ss;
        const {
          t: ks
        } = (0, xs.F)();
        return (0, ls.jsxs)("div", {
          ref: ts.bindRoot,
          className: "FortsMarkers",
          children: [(0, ls.jsxs)("div", {
            ref: ts.bindThawBar,
            className: "FortsThawBar",
            children: [(0, ls.jsx)("span", {
              children: ks("snowballFortsHud:thawingFriend")
            }), (0, ls.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, ls.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, ls.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, ls.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: Cs.map(((ss, Cs) => {
              let [ks] = ss;
              return "frozenFriend" === ks ? (0, ls.jsxs)("g", {
                ref: ts.bindRing(Cs),
                children: [(0, ls.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, ls.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${ks}${Cs}`) : null
            }))
          }), Cs.map(((ss, Cs) => {
            let [os, , , , Es, , Ps] = ss;
            return "streak" === os ? (0, ls.jsxs)("div", {
              ref: ts.bindMarker(Cs),
              className: "FortsMarker Kind-streak",
              children: [(0, ls.jsx)(Fs, {
                className: "FortsMarkerIcon"
              }), (0, ls.jsx)("span", {
                children: ks("snowballFortsHud:streak", {
                  count: Es
                })
              })]
            }, `${os}${Cs}`) : "crate" === os ? (0, ls.jsx)(Qs, {
              ref: ts.bindMarker(Cs),
              item: null !== Ps && void 0 !== Ps ? Ps : ""
            }, `${os}${Cs}`) : "present" === os ? (0, ls.jsxs)("div", {
              ref: ts.bindMarker(Cs),
              className: "FortsMarker Kind-present",
              children: [(0, ls.jsx)(as, {
                className: "FortsMarkerIcon"
              }), (0, ls.jsx)("span", {
                children: ks("snowballFortsHud:grab")
              })]
            }, `${os}${Cs}`) : (0, ls.jsxs)("div", {
              ref: ts.bindMarker(Cs),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, ls.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, ls.jsx)(Vs, {
                  className: "FortsMarkerIcon"
                }), (0, ls.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, ls.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, ls.jsx)("span", {
                className: "FortsThawOut",
                children: ks("snowballFortsHud:thaw")
              }), (0, ls.jsx)("span", {
                className: "FortsThawBlocked",
                children: ks("snowballFortsHud:thawBlocked")
              }), (0, ls.jsxs)("span", {
                className: "FortsThawIn",
                children: [ks("snowballFortsHud:thawStay"), " ", (0, ls.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${os}${Cs}`)
          }))]
        })
      })),
      kC = 180;

    function oC(ss) {
      let {
        toast: Cs,
        className: ts
      } = ss;
      const ks = function(ss) {
        const [, Cs] = (0, Ps.useState)(0);
        (0, Ps.useEffect)((() => {
          if (!ss) return;
          const ts = [ss.until, ss.until + kC].map((ss => window.setTimeout((() => {
            Cs((ss => ss + 1))
          }), Math.max(0, ss - performance.now()))));
          return () => {
            for (const ss of ts) window.clearTimeout(ss)
          }
        }), [ss]);
        const ts = performance.now();
        if (!ss || ts >= ss.until + kC) return "hidden";
        return ts >= ss.until ? "leaving" : "shown"
      }(Cs);
      if ("hidden" === ks || !Cs) return null;
      const [, os, Es, Os, , zs] = Cs.wire, ps = (0, ls.jsxs)("div", {
        className: hs()(ts, `Tone-${Os}`, {
          Leaving: "leaving" === ks,
          HasIcon: !!zs
        }),
        children: [(0, ls.jsx)(bs, {
          icon: zs,
          className: `${ts}Badge`
        }), (0, ls.jsxs)("div", {
          className: `${ts}Text`,
          children: [(0, ls.jsx)("div", {
            className: `${ts}Title`,
            children: os
          }), Es && (0, ls.jsx)("div", {
            className: `${ts}Detail`,
            children: Es
          })]
        })]
      }, Cs.key);
      return "FortsPlate" === ts ? (0, ls.jsx)("div", {
        className: hs()("FortsPlateWrap", {
          Leaving: "leaving" === ks
        }),
        children: ps
      }, Cs.key) : ps
    }
    var EC = ts(41629),
      PC = ts(41683);
    const OC = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class zC {
      constructor(ss, Cs, ts) {
        this.api = ss, this.localPlayerId = Cs, this.store = ts, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = hC(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ss => {
          this.bar = ss ? {
            root: ss,
            fill: ss.querySelector(".FortsThawBarFill"),
            seconds: ss.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ss => {
          this.root = ss, this.shownSelfFrozen = !1
        }, this.bindArrow = ss => {
          this.arrow = ss, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.lV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = hC()
        }, window.addEventListener("resize", this.lV)
      }
      bindMarker(ss) {
        let Cs = this.refs.get(ss);
        return Cs || (Cs = Cs => {
          this.shownFlags.delete(ss), this.shownEdgeDeg.delete(ss), Cs ? this.markers.set(ss, {
            marker: Cs,
            meter: Cs.querySelector(".FortsThawMeterFill"),
            seconds: Cs.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ss)
        }, this.refs.set(ss, Cs)), Cs
      }
      bindRing(ss) {
        let Cs = this.ringRefs.get(ss);
        return Cs || (Cs = Cs => {
          Cs ? this.rings.set(ss, {
            group: Cs,
            paths: [...Cs.querySelectorAll("path")]
          }) : this.rings.delete(ss)
        }, this.ringRefs.set(ss, Cs)), Cs
      }
      setTopBarBottom(ss) {
        this.topBarBottom = ss
      }
      refreshRootFont() {
        this.rootFontPx = hC()
      }
      frame(ss) {
        const Cs = (50 - ss.screenBandPct.y) / 100 * this.viewport.height,
          ts = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Cs
          },
          os = this.api.checkValid(this.localPlayerId) ? this.api.cV(this.localPlayerId) : null,
          Es = performance.now(),
          Ps = this.store.self.frozenEndsAt > Es;
        this.root && Ps !== this.shownSelfFrozen && (this.shownSelfFrozen = Ps, this.root.classList.toggle("SelfFrozen", Ps)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ss => {
          let [Cs] = ss;
          return "frozenFriend" === Cs
        })).length));
        let Os = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const zs = (this.touch ? 3 : 2.5) * this.rootFontPx,
          hs = this.store.markers.map(((ss, Cs) => Cs)).sort(((ss, Cs) => {
            var ts, ks;
            return (null !== (ts = OC[this.store.markers[ss][0]]) && void 0 !== ts ? ts : 9) - (null !== (ks = OC[this.store.markers[Cs][0]]) && void 0 !== ks ? ks : 9)
          }));
        for (const ps of hs) {
          const [Cs, hs, xs, Ds, qs, fs] = this.store.markers[ps], Hs = this.markers.get(ps);
          if (!Hs) continue;
          this.target[0] = hs, this.target[1] = xs + 3.3, this.target[2] = Ds;
          const Ts = ss.projectWorldPosToViewport(this.target),
            Ms = null !== Ts && void 0 !== Ts ? Ts : ss.projectWorldPosToScreenPos(this.target),
            ws = (0, PC.b)({
              x: Ms.x,
              y: Ms.y,
              text: Ts
            }, ts, this.viewport),
            Xs = !Ts || ws.x !== Ms.x || ws.y !== Ms.y;
          if (Xs && this.touch && ws.y > 55 && (ws.x = Math.min(ws.x, 78)), Xs) {
            this.spreadOnEdge(ws);
            const ss = Math.round(180 * Math.atan2((ws.y - 50) / 100 * this.viewport.height, (ws.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(ps) !== ss && (this.shownEdgeDeg.set(ps, ss), Hs.marker.style.setProperty("--edgeDeg", 5 * ss + "deg"))
          }
          Xs || this.spreadOnScreen(ws);
          const As = !Xs && Math.hypot((ws.x - 50) / 100 * this.viewport.width, (ws.y - 50) / 100 * this.viewport.height) < zs;
          if (this.showFlags(ps, Hs.marker, Xs, As), (0, EC.d)(Hs.marker, Math.round(100 * ws.x) / 100, Math.round(100 * ws.y) / 100), "frozenFriend" === Cs) {
            const Cs = os && !Ps ? Math.hypot(os[0] - hs, os[2] - Ds) : 1 / 0,
              ts = this.runThaw(ps, Hs, Cs <= ks, qs, fs, Es);
            Cs <= ks && (Os = Math.max(Os, ts)), this.drawRing(ps, ss, hs, xs, Ds, Cs)
          }
        }
        this.showBar(Os), this.turnArrow(ss.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.lV), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ss, Cs, ts, ks, Es, Ps) {
        let Os = this.thaw.get(ss);
        Os || (Os = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ss, Os)), ts && !Os.inRange && (Os.enteredAt = Ps);
        let zs = 0;
        var hs;
        (Es && (zs = ks + (Ps - this.store.markersAt) / os * 100), ts && (zs = Math.max(zs, (Ps - Os.enteredAt) / os * 100)), zs = ts || Es ? Math.min(100, Math.max(zs, Os.shownPct)) : 0, ts !== Os.inRange && (Os.inRange = ts, Cs.marker.classList.toggle("InRange", ts)), Math.round(zs) !== Math.round(Os.shownPct)) && (null === (hs = Cs.meter) || void 0 === hs || hs.style.setProperty("stroke-dashoffset", String(100 - Math.round(zs))));
        Os.shownPct = zs;
        const ps = pC(zs);
        return Cs.seconds && ps !== Os.seconds && (Os.seconds = ps, Cs.seconds.textContent = ps), zs
      }
      showFlags(ss, Cs, ts, ks) {
        const os = (ts ? 1 : 0) | (ks ? 2 : 0);
        this.shownFlags.get(ss) === os && this.shownMarkerEls.get(ss) === Cs || (this.shownFlags.set(ss, os), this.shownMarkerEls.set(ss, Cs), Cs.classList.toggle("AtEdge", ts), Cs.classList.toggle("NearCentre", ks))
      }
      spreadOnScreen(ss) {
        const {
          width: Cs,
          height: ts
        } = this.viewport;
        for (let ks = 0; ks < 4; ks++) {
          const ks = this.screenPlaced.find((ks => Math.hypot((ks.x - ss.x) / 100 * Cs, (ks.y - ss.y) / 100 * ts) < 52));
          if (!ks) break;
          const os = ss.x >= ks.x ? 1 : -1;
          ss.x = Math.max(2, Math.min(98, ks.x + os * (60 / Cs) * 100))
        }
        this.screenPlaced.push({
          x: ss.x,
          y: ss.y
        })
      }
      spreadOnEdge(ss) {
        const {
          width: Cs,
          height: ts
        } = this.viewport, ks = Math.abs(ss.x - 50) / 100 >= Math.abs(ss.y - 50) / 100 - .001 && (ss.x < 10 || ss.x > 90);
        for (let os = 0; os < 6; os++) {
          if (!this.edgePlaced.some((ks => Math.hypot((ks.x - ss.x) / 100 * Cs, (ks.y - ss.y) / 100 * ts) < 48))) break;
          ks ? ss.y = Math.min(90, ss.y + 48 / ts * 100) : ss.x = Math.min(90, ss.x + 48 / Cs * 100)
        }
        this.edgePlaced.push({
          x: ss.x,
          y: ss.y
        })
      }
      showBar(ss) {
        var Cs;
        if (!this.bar) return;
        const ts = Math.round(ss);
        if (ts === this.barShownPct) return;
        const ks = ts >= 0;
        if (ks !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", ks), this.barShownPct = ts, ts < 0) return;
        null === (Cs = this.bar.fill) || void 0 === Cs || Cs.style.setProperty("transform", `scaleX(${ts/100})`);
        const os = pC(ss);
        this.bar.seconds && os !== this.barSeconds && (this.barSeconds = os, this.bar.seconds.textContent = os)
      }
      keepThawFor(ss) {
        ss !== this.shownCount && (this.shownCount = ss, this.thaw.clear())
      }
      drawRing(ss, Cs, ts, os, Es, Ps) {
        var Os;
        const zs = this.rings.get(ss);
        if (!zs) return;
        const hs = Ps <= ks;
        zs.group.classList.contains("InRange") !== hs && zs.group.classList.toggle("InRange", hs);
        let ps = "";
        if (Ps <= 24) {
          let ss = !1;
          for (let Ps = 0; Ps <= 40; Ps++) {
            const Os = Ps / 40 * Math.PI * 2;
            this.target[0] = ts + Math.cos(Os) * ks, this.target[1] = os + .06, this.target[2] = Es + Math.sin(Os) * ks;
            const zs = Cs.projectWorldPosToViewport(this.target);
            zs ? (ps += `${ss?"L":"M"}${zs.x.toFixed(2)} ${zs.y.toFixed(2)}`, ss = !0) : ss = !1
          }
        }
        if ((null === (Os = zs.paths[0]) || void 0 === Os ? void 0 : Os.getAttribute("d")) !== ps)
          for (const ks of zs.paths) ks.setAttribute("d", ps)
      }
      turnArrow(ss) {
        const [Cs, ts, ks] = this.store.frozenBy;
        if (!this.arrow || !Cs || !this.api.checkValid(this.localPlayerId)) return;
        const os = this.api.cV(this.localPlayerId),
          Es = Math.round(180 * (Math.atan2(ts - os[0], ks - os[2]) - ss) / Math.PI);
        Es !== this.shownArrowDeg && (this.shownArrowDeg = Es, this.arrow.style.transform = `rotate(${Es}deg)`)
      }
    }
    const hC = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      pC = ss => `${Math.max(0,(100-ss)/100*1.5).toFixed(1)}s`,
      xC = "FortsHudActive";
    class DC {
      constructor(ss, Cs, ts) {
        this.api = ss, this.localPlayerId = Cs, this.store = ts, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ss => {
          this.element = ss, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = ss => {
          this.frostElement = ss
        }, document.body.classList.add(xC)
      }
      frame() {
        const ss = this.element;
        if (!ss) return;
        const Cs = performance.now(),
          {
            reloadEndsAt: ts,
            reloadMs: ks,
            frozenEndsAt: os
          } = this.store.self,
          Es = os > Cs,
          Ps = Math.max(0, ts - Cs),
          Os = Math.round(48 * (1 - Math.min(1, Ps / ks))) / 48;
        Os !== this.shownFill && (this.shownFill = Os, ss.style.setProperty("--fortsReload", String(Os)));
        const zs = 0 === Ps;
        zs !== this.shownReady && (zs && !1 === this.shownReady && !Es && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = zs, ss.classList.toggle("Ready", zs)), Es !== this.shownFrozen && (this.shownFrozen = Es, ss.classList.toggle("Frozen", Es))
      }
      hit(ss) {
        let [, Cs, ts, ks] = ss;
        if (this.flash("Chip", 250), Cs) return this.flash("Hit", 450), void this.showTargetFrost(ks, ks);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * ts), this.showTargetFrost(ts, ks)
      }
      showTargetFrost(ss, Cs) {
        const ts = this.frostElement;
        ts && (ts.replaceChildren(...Array.from({
          length: Cs
        }, ((Cs, ts) => {
          const ks = document.createElement("span");
          return ks.className = ts < ss ? "Filled" : "", ks
        }))), ts.classList.toggle("Full", ss >= Cs), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: ss,
          frozenEndsAt: Cs
        } = this.store.self, ts = performance.now();
        ss <= ts || Cs > ts || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const ss of this.timers.values()) window.clearTimeout(ss);
        document.body.classList.remove(xC), this.element = null
      }
      flash(ss, Cs) {
        const ts = this.element;
        ts && (ts.classList.remove(ss), ts.offsetWidth, ts.classList.add(ss), window.clearTimeout(this.timers.get(ss)), this.timers.set(ss, window.setTimeout((() => {
          ts.classList.remove(ss)
        }), Cs)))
      }
    }
    var qC = ts(3402),
      fC = ts(91);
    const HC = [22, 7, 22],
      TC = [6, 8],
      MC = .35,
      wC = 1 / .6,
      XC = {
        light: 30,
        heavy: 120
      },
      AC = {
        light: 12,
        heavy: 50
      };
    class SC {
      constructor(ss) {
        this.store = ss, this.tier = (0, fC.isMobile)() ? AC : XC, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(ss, Cs) {
        var ts;
        const ks = performance.now(),
          os = 0 === this.lastMs ? 0 : Math.min(ks - this.lastMs, 250) / 1e3;
        this.lastMs = ks;
        const Es = this.perS();
        if (Es <= 0 || !ss.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Es * os, Es / 4);
        const Ps = Math.floor(this.budget);
        if (Ps < 1) return;
        this.budget -= Ps, this.at[0] = Cs[0], this.at[1] = Cs[1] + 10, this.at[2] = Cs[2];
        const Os = null !== (ts = this.system) && void 0 !== ts ? ts : this.create(ss);
        Os.moveTo(this.at, HC), Os.emit(Ps)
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
          capacity: Math.ceil(this.tier.heavy * TC[1]),
          minLifeTime: TC[0] / wC,
          maxLifeTime: TC[1] / wC,
          minEmitPower: 2 * wC,
          maxEmitPower: 2 * wC * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [MC, -1, MC],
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
          blendMode: qC.g.Standard
        }, {
          pos: this.at,
          half: HC
        }), this.system
      }
    }
    class uC {
      constructor(ss) {
        this.api = ss, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ss, Cs, ts) {
        const ks = document.createElement("div");
        ks.className = ts ? "FortsSplat Froze" : "FortsSplat", ks.hidden = !0;
        for (let os = 0; os < 8; os++) {
          const ss = document.createElement("i");
          ss.style.rotate = 45 * os + "deg", ks.append(ss)
        }
        if (ts) {
          const ss = document.createElement("b");
          ss.textContent = "FROZEN!", ks.append(ss)
        }
        this.root.append(ks), this.splats.push({
          element: ks,
          victimId: ss,
          feet: Cs,
          until: performance.now() + (ts ? 800 : 450)
        })
      }
      frame(ss) {
        if (0 === this.splats.length) return;
        const Cs = performance.now();
        this.splats = this.splats.filter((ts => {
          var ks;
          if (Cs >= ts.until) return ts.element.remove(), !1;
          const os = null !== (ks = this.api.getPositionView(ts.victimId)) && void 0 !== ks ? ks : ts.feet;
          this.target[0] = os[0], this.target[1] = os[1] + 1.1, this.target[2] = os[2];
          const Es = ss.projectWorldPosToViewport(this.target);
          return (0, EC.f)(ts.element, !Es), Es && (0, EC.d)(ts.element, Es.x, Es.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const nC = function(ss, Cs, ts, ks) {
      let {
        localPlayerId: os
      } = ks;
      const Es = new vs;
      let zs = null,
        hs = null,
        ps = null;
      const xs = new SC(Es);
      let Ds = null,
        qs = null;
      return {
        onCreate: ss => {
          Ds = ss, zs = new DC(ss, os, Es), hs = new zC(ss, os, Es), ps = new uC(ss), qs = (0, Os.S)((0, Ps.createElement)(ds, {
            store: Es,
            reticle: zs,
            markers: hs
          }))
        },
        onClose: () => {
          var ss, Cs, ts, ks;
          null === (ss = qs) || void 0 === ss || ss(), null === (Cs = zs) || void 0 === Cs || Cs.dispose(), zs = null, null === (ts = hs) || void 0 === ts || ts.dispose(), hs = null, null === (ks = ps) || void 0 === ks || ks.dispose(), ps = null, xs.dispose(), Ds = null
        },
        onAfterRender: (ss, Cs) => {
          var ts, ks, Es;
          null === (ts = zs) || void 0 === ts || ts.frame(), null === (ks = hs) || void 0 === ks || ks.frame(Cs), null === (Es = ps) || void 0 === Es || Es.frame(Cs), Ds && xs.onAfterRender(Ds, Ds.getPositionView(os))
        },
        onPlayerClick: ss => {
          var Cs;
          ss === os && (null === (Cs = zs) || void 0 === Cs || Cs.tapped())
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          switch (ss) {
            case "fortsRound":
              Es.receiveRound(Cs);
              break;
            case "fortsSelf":
              Es.receiveSelf(Cs);
              break;
            case "fortsToast":
              Es.receiveToast(Cs);
              break;
            case "fortsHit": {
              var ts, ks;
              const ss = Cs;
              null === (ts = zs) || void 0 === ts || ts.hit(ss), null === (ks = ps) || void 0 === ks || ks.add(ss[4], [ss[5], ss[6], ss[7]], ss[1]);
              break
            }
            case "fortsFrozenBy":
              Es.receiveFrozenBy(Cs);
              break;
            case "fortsMarkers":
              Es.receiveMarkers(Cs);
              break;
            case "fortsBoard":
              Es.receiveBoard(Cs);
              break;
            case "fortsItem":
              Es.receiveItem(Cs);
              break;
            case "fortsRoundEnd":
              Es.receiveRoundEnd(Cs)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);