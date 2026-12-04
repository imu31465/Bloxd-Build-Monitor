export const id = 308;
export const ids = [308];
export const modules = {
  43066: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => gj
    });
    const fs = 2.5,
      Bs = 1500,
      Gs = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Ys = xs(66),
      Xs = xs(3872),
      rs = xs(1311),
      Es = xs.n(rs),
      qs = xs(39810),
      Ns = xs(1418),
      Ks = xs(1765);

    function ws(ss, ds) {
      (0, Ys.useLayoutEffect)((() => {
        if (!ds) return;
        const xs = document.documentElement.classList;
        return xs.add(ss), () => {
          xs.remove(ss)
        }
      }), [ss, ds])
    }
    var Ls = xs(39838),
      Vs = xs(19);
    const Fs = "fortsRoundChanged",
      is = "fortsSelfChanged",
      Os = "fortsToastChanged",
      ps = "fortsMarkersChanged",
      us = "fortsRoundEndChanged",
      gs = "fortsFrozenByChanged",
      es = "fortsItemChanged",
      Rs = "fortsBoardChanged";
    class Ss {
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
        let ds = "round" === ss[0] && "starting" !== ss[5] ? performance.now() + ss[4] : 0;
        const xs = this.round.endsAt;
        0 !== ds && 0 !== xs && Math.abs(ds - xs) < 1e3 && (ds = xs), this.round = {
          wire: ss,
          endsAt: ds
        }, "round" === ss[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), Vs.k.EE(Fs, this.round, !0)
      }
      receiveSelf(ss) {
        let [ds, xs, fs, Bs, Gs, Ys, Xs] = ss;
        const rs = performance.now(),
          Es = this.self.frozenEndsAt > rs;
        this.self = {
          reloadEndsAt: rs + ds,
          reloadMs: Math.max(1, xs),
          frozenEndsAt: fs > 0 ? rs + fs : 0,
          frozenMs: fs > 0 ? Es ? this.self.frozenMs : fs : 1,
          thawing: Bs,
          protectedEndsAt: Gs > 0 ? rs + Gs : 0,
          frost: Ys,
          frostMax: Math.max(1, Xs)
        }, Vs.k.EE(is, this.self, !0)
      }
      receiveToast(ss) {
        this.toasts = {
          ...this.toasts,
          [ss[0]]: {
            wire: ss,
            key: ++this.toastKey,
            until: performance.now() + ss[4]
          }
        }, Vs.k.EE(Os, this.toasts, !0)
      }
      receiveMarkers(ss) {
        this.markers = ss, this.markersAt = performance.now(), Vs.k.EE(ps, this.markers, !0)
      }
      receiveRoundEnd(ss) {
        const ds = "roundEnd" === ss[0] ? performance.now() + ss[6] : 0;
        this.roundEnd = {
          wire: ss,
          key: this.roundEnd.key + 1,
          nextAt: ds
        }, Vs.k.EE(us, this.roundEnd, !0)
      }
      receiveItem(ss) {
        let [ds, xs, fs, Bs] = ss;
        this.item = {
          item: ds,
          charges: xs,
          endsAt: performance.now() + fs,
          ms: Math.max(1, Bs)
        }, Vs.k.EE(es, this.item, !0)
      }
      receiveBoard(ss) {
        this.board = ss, Vs.k.EE(Rs, this.board, !0)
      }
      receiveFrozenBy(ss) {
        this.frozenBy = ss, Vs.k.EE(gs, this.frozenBy, !0)
      }
    }
    var bs = xs(1518);

    function Ws(ss) {
      let {
        className: ds
      } = ss;
      return (0, bs.jsx)("svg", {
        className: ds,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, bs.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ss => (0, bs.jsxs)("g", {
            transform: `rotate(${ss})`,
            children: [(0, bs.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, bs.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, bs.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ss)))
        })
      })
    }

    function cs(ss) {
      let {
        className: ds
      } = ss;
      return (0, bs.jsxs)("svg", {
        className: ds,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, bs.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, bs.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, bs.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, bs.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, bs.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, bs.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, bs.jsx)("rect", {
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
        className: ds
      } = ss;
      return (0, bs.jsxs)("svg", {
        className: ds,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, bs.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, bs.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, bs.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, bs.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function vs(ss) {
      let {
        className: ds
      } = ss;
      return (0, bs.jsx)("svg", {
        className: ds,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, bs.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Us = {
      gift: {
        Icon: Hs,
        fill: "Gold"
      },
      crate: {
        Icon: function(ss) {
          let {
            className: ds
          } = ss;
          return (0, bs.jsxs)("svg", {
            className: ds,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bs.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, bs.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, bs.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, bs.jsx)("rect", {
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
            className: ds
          } = ss;
          return (0, bs.jsxs)("svg", {
            className: ds,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bs.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, bs.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, bs.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, bs.jsx)("path", {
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
            className: ds
          } = ss;
          return (0, bs.jsxs)("svg", {
            className: ds,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bs.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, bs.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, bs.jsx)("path", {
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
            className: ds
          } = ss;
          return (0, bs.jsxs)("svg", {
            className: ds,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bs.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, bs.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, bs.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, bs.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, bs.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, bs.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, bs.jsx)("circle", {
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
            className: ds
          } = ss;
          return (0, bs.jsxs)("svg", {
            className: ds,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bs.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, bs.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, bs.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, bs.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, bs.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, bs.jsx)("circle", {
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
            className: ds
          } = ss;
          return (0, bs.jsxs)("svg", {
            className: ds,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bs.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, bs.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: Ws,
        fill: "Ice"
      },
      snowman: {
        Icon: cs,
        fill: "Ice"
      },
      star: {
        Icon: vs,
        fill: "Pine"
      },
      wall: {
        Icon: function(ss) {
          let {
            className: ds
          } = ss;
          return (0, bs.jsxs)("svg", {
            className: ds,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, bs.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, bs.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Ts(ss) {
      let {
        icon: ds,
        className: xs
      } = ss;
      if (!ds || !(ds in Us)) return null;
      const {
        Icon: fs,
        fill: Bs
      } = Us[ds];
      return (0, bs.jsx)("div", {
        className: `FortsBadge Fill-${Bs}${xs?` ${xs}`:""}`,
        children: (0, bs.jsx)(fs, {})
      })
    }
    var ys = xs(36875);

    function Zs(ss) {
      const [ds, xs] = (0, Ys.useState)(null);
      return (0, Ys.useLayoutEffect)((() => {
        if (!ss) return;
        const ds = [ys.g, ys.k].map((ss => document.querySelector(`.${ss}`))).filter((ss => null !== ss)),
          fs = () => {
            const fs = ss.getBoundingClientRect();
            let Bs = null;
            for (const ss of ds) {
              const ds = ss.getBoundingClientRect();
              var Gs;
              if (ds.width > 0 && fs.left < ds.right + ys.c && fs.right > ds.left - ys.c) Bs = Math.max(null !== (Gs = Bs) && void 0 !== Gs ? Gs : 0, Math.ceil(ds.bottom) + ys.c / 2)
            }
            xs(Bs)
          };
        fs();
        const Bs = new ResizeObserver(fs);
        Bs.observe(ss);
        for (const ss of ds) Bs.observe(ss);
        return window.addEventListener("resize", fs), () => {
          Bs.disconnect(), window.removeEventListener("resize", fs)
        }
      }), [ss]), ds
    }
    const Cs = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      As = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function zs(ss) {
      let {
        toast: ds,
        team: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)(), Bs = function(ss) {
        const [, ds] = (0, Ys.useState)(0);
        return (0, Ys.useEffect)((() => {
          const xs = ss ? ss.until - performance.now() : 0;
          if (xs <= 0) return;
          const fs = window.setTimeout((() => {
            ds((ss => ss + 1))
          }), xs);
          return () => {
            window.clearTimeout(fs)
          }
        }), [ss]), null !== ss && ss.until > performance.now()
      }(ds), [Gs, Xs] = (0, Ys.useState)(null), rs = Zs(Gs), qs = Boolean(Bs && ds);
      return ws("FortsStateIntro", qs), qs && ds ? (0, bs.jsxs)("div", {
        ref: Xs,
        className: Es()("FortsIntro", `Team-${xs}`),
        style: null === rs ? void 0 : {
          top: rs
        },
        children: [ds.wire[1] && (0, bs.jsx)("div", {
          className: "FortsIntroMap",
          children: ds.wire[1]
        }), (0, bs.jsx)("div", {
          className: "FortsIntroLead",
          children: fs("snowballFortsHud:youreOn")
        }), (0, bs.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === xs ? (0, bs.jsx)(Ws, {
            className: "FortsIntroCrest"
          }) : (0, bs.jsx)(cs, {
            className: "FortsIntroCrest"
          }), fs(ns[xs])]
        }), (0, bs.jsx)("div", {
          className: "FortsIntroGoal",
          children: ds.wire[2]
        }), (0, bs.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, bs.jsx)(as, {
            icon: "snowflake",
            text: fs("snowballFortsHud:stepThrow")
          }), (0, bs.jsx)(as, {
            icon: "wall",
            text: fs("snowballFortsHud:stepBuild")
          }), (0, bs.jsx)(as, {
            icon: "snowman",
            text: fs("snowballFortsHud:stepThaw")
          })]
        })]
      }, ds.key) : null
    }

    function as(ss) {
      let {
        icon: ds,
        text: xs
      } = ss;
      return (0, bs.jsxs)("div", {
        className: "FortsStep",
        children: [(0, bs.jsx)(Ts, {
          icon: ds,
          className: "FortsStepBadge"
        }), (0, bs.jsx)("span", {
          children: xs
        })]
      })
    }
    const ls = (0, Ys.memo)((function(ss) {
      let {
        store: ds
      } = ss;
      const {
        t: xs
      } = (0, Ns.I)(), fs = (0, Ks.f)(us, ds.roundEnd), Bs = Math.max(0, Math.ceil((0, Ls.d)(fs.nextAt))), Gs = "roundEnd" === fs.wire[0];
      if (ws("FortsStateRoundOver", Gs), !Gs) return null;
      const [, Ys, Xs, rs, qs, Vs, , Fs] = fs.wire;
      return (0, bs.jsxs)("div", {
        className: Es()("FortsRoundEnd", `Result-${Ys}`, Xs && `Winner-${Xs}`),
        children: [(0, bs.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, bs.jsx)("div", {
            className: "FortsRibbon",
            children: (0, bs.jsx)("span", {
              children: xs(Cs[Ys])
            })
          })
        }), Xs && (0, bs.jsx)("div", {
          className: "FortsRoundEndSub",
          children: xs("snowballFortsHud:teamWins", {
            team: xs(ns[Xs])
          })
        }), (0, bs.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, bs.jsx)(Ws, {
            className: "FortsRoundEndCrest Ice"
          }), (0, bs.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, bs.jsx)("i", {
              style: {
                width: rs / qs * 100 + "%"
              }
            }), (0, bs.jsx)("b", {
              style: {
                left: rs / qs * 100 + "%"
              }
            })]
          }), (0, bs.jsx)(cs, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), Vs.length > 0 && (0, bs.jsx)("div", {
          className: "FortsAwards",
          children: Vs.map((ss => {
            let [ds, fs, Bs, Gs] = ss;
            return (0, bs.jsxs)("div", {
              className: Es()("FortsAward", `Team-${Gs}`),
              children: [(0, bs.jsx)("div", {
                className: "FortsAwardTitle",
                children: xs(As[ds].title)
              }), (0, bs.jsx)("div", {
                className: Es()("FortsAwardName", {
                  Long: fs.length > 14
                }),
                children: fs
              }), (0, bs.jsx)("div", {
                className: "FortsAwardValue",
                children: xs(As[ds].count, {
                  count: Bs
                })
              })]
            }, ds)
          }))
        }), (0, bs.jsxs)("div", {
          className: "FortsNextRound",
          children: [xs("snowballFortsHud:nextRound", {
            seconds: Bs
          }), Fs && (0, bs.jsx)("b", {
            children: xs("snowballFortsHud:nextMap", {
              map: Fs
            })
          })]
        })]
      }, fs.key)
    }));

    function os(ss) {
      let {
        store: ds
      } = ss;
      const {
        t: xs
      } = (0, Ns.I)(), [fs, Bs] = (0, Ks.f)(Rs, ds.board);
      return fs || 0 !== Bs.length ? (0, bs.jsxs)("div", {
        className: "FortsStarBoard",
        children: [fs && (0, bs.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [xs("snowballFortsHud:nextMapLabel"), (0, bs.jsx)("b", {
            children: fs
          })]
        }), Bs.length > 0 && (0, bs.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, bs.jsx)(vs, {
            className: "FortsStarBoardIcon"
          }), xs("snowballFortsHud:starBoard")]
        }), Bs.map(((ss, ds) => {
          let [xs, fs] = ss;
          return (0, bs.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, bs.jsx)("b", {
              children: ds + 1
            }), (0, bs.jsx)("span", {
              children: xs
            }), (0, bs.jsxs)("em", {
              children: ["\u2b50 ", fs]
            })]
          }, xs)
        })), Bs.length > 0 && (0, bs.jsx)("div", {
          className: "FortsStarBoardHint",
          children: xs("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const ms = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Is = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function Qs(ss) {
      let {
        store: ds
      } = ss;
      const {
        t: xs
      } = (0, Ns.I)(), fs = (0, Ks.f)(es, ds.item), Bs = (0, Ls.d)(fs.endsAt);
      if (!fs.item || Bs <= 0) return null;
      const Ys = Gs[fs.item];
      return (0, bs.jsxs)("div", {
        className: Es()("FortsItemChip", `Item-${fs.item}`),
        children: [(0, bs.jsx)(Ts, {
          icon: fs.item,
          className: "FortsItemBadge"
        }), (0, bs.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, bs.jsxs)("div", {
            className: "FortsItemName",
            children: [xs(ms[fs.item]), Ys > 0 && (0, bs.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Ys
              }, ((ss, ds) => (0, bs.jsx)("i", {
                className: Es()({
                  Spent: ds >= fs.charges
                })
              }, ds)))
            })]
          }), (0, bs.jsx)("div", {
            className: "FortsItemHint",
            children: xs(Is[fs.item])
          }), (0, bs.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, bs.jsx)("i", {
              style: {
                animationDuration: `${fs.ms}ms`,
                animationDelay: `${Math.round(1e3*Bs-fs.ms)}ms`
              }
            })
          })]
        })]
      }, `${fs.item}${fs.endsAt}`)
    }
    const ks = (0, Ys.forwardRef)((function(ss, ds) {
        let {
          item: xs
        } = ss;
        const {
          t: fs
        } = (0, Ns.I)(), {
          Icon: Bs,
          fill: Gs
        } = Us[xs && xs in Us ? xs : "crate"];
        return (0, bs.jsxs)("div", {
          ref: ds,
          className: "FortsMarker Kind-crate",
          children: [(0, bs.jsx)("div", {
            className: `FortsCrateBadge Fill-${Gs}`,
            children: (0, bs.jsx)(Bs, {
              className: "FortsMarkerIcon"
            })
          }), (0, bs.jsx)("span", {
            children: fs(xs && xs in ms ? ms[xs] : "snowballFortsHud:grab")
          })]
        })
      })),
      Ps = 2 * Math.PI * 15,
      ns = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function Ms(ss) {
      let {
        store: ds,
        reticle: xs,
        markers: fs
      } = ss;
      const Bs = (0, Ks.f)(Fs, ds.round),
        Gs = (0, Ks.f)(is, ds.self),
        Ys = (0, Ks.f)(Os, ds.toasts),
        Xs = (0, Ks.f)(ps, ds.markers),
        rs = (0, Ks.f)(gs, ds.frozenBy),
        Es = "roundEnd" === (0, Ks.f)(us, ds.roundEnd).wire[0],
        Ns = "round" === Bs.wire[0] ? Bs.wire[1] : null;
      return (0, bs.jsxs)(bs.Fragment, {
        children: [(0, bs.jsx)(dj, {
          wire: Xs,
          markers: fs
        }), (0, bs.jsx)(jj, {
          self: Gs,
          frozenByName: rs[0],
          markers: fs
        }), !Es && (0, bs.jsx)(ts, {
          round: Bs,
          markers: fs
        }), (0, bs.jsx)(Ds, {
          reticle: xs
        }), (0, bs.jsx)(sj, {
          self: Gs
        }), (0, bs.jsx)(fj, {
          toast: Ys.big,
          className: "FortsBig"
        }), Ns && (0, bs.jsx)(zs, {
          toast: Ys.intro,
          team: Ns
        }), (0, bs.jsx)(ls, {
          store: ds
        }), !Ns && !Es && (0, bs.jsx)(os, {
          store: ds
        }), (0, bs.jsxs)(qs.h, {
          children: [(0, bs.jsx)(Qs, {
            store: ds
          }), (0, bs.jsx)(fj, {
            toast: Ys.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const ts = (0, Ys.memo)((function(ss) {
      let {
        round: ds,
        markers: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)(), [Bs, Gs] = (0, Ys.useState)(null), Xs = Zs(Bs), rs = "round" === ds.wire[0] ? ds.wire[5] : null;
      if ((0, Ys.useLayoutEffect)((() => {
          if (!Bs) return;
          const ss = Bs.querySelector(".FortsClock"),
            ds = () => {
              xs.setTopBarBottom((null !== ss && void 0 !== ss ? ss : Bs).getBoundingClientRect().bottom), xs.refreshRootFont()
            };
          ds();
          const fs = new ResizeObserver(ds);
          return fs.observe(Bs), ss && fs.observe(ss), () => {
            fs.disconnect(), xs.setTopBarBottom(0)
          }
        }), [Bs, Xs, rs, xs]), "round" !== ds.wire[0]) return null;
      const [, qs, Ks, ws, , Ls] = ds.wire, Vs = Ks / ws * 100;
      return (0, bs.jsxs)("div", {
        ref: Gs,
        className: Es()("FortsTopBar", `You-${qs}`, `Phase-${Ls}`),
        style: null === Xs ? void 0 : {
          top: Xs
        },
        children: [(0, bs.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, bs.jsx)(Ws, {
            className: "FortsCrestIcon"
          }), (0, bs.jsx)("span", {
            children: fs("snowballFortsHud:ice")
          }), "Ice" === qs && (0, bs.jsx)("em", {
            children: fs("snowballFortsHud:you")
          })]
        }), (0, bs.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, bs.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${Vs}%`
            }
          }), (0, bs.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${Vs}%`
            }
          }, Ks)]
        }), (0, bs.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, bs.jsx)(cs, {
            className: "FortsCrestIcon"
          }), (0, bs.jsx)("span", {
            children: fs("snowballFortsHud:snow")
          }), "Snow" === qs && (0, bs.jsx)("em", {
            children: fs("snowballFortsHud:you")
          })]
        }), (0, bs.jsx)(hs, {
          round: ds
        })]
      })
    }));

    function hs(ss) {
      let {
        round: ds
      } = ss;
      const {
        t: xs
      } = (0, Ns.I)(), fs = Math.max(0, Math.ceil((0, Ls.d)(ds.endsAt)));
      if ("round" !== ds.wire[0]) return null;
      const Bs = ds.wire[5],
        Gs = "starting" === Bs ? Math.ceil(ds.wire[4] / 1e3) : fs;
      return (0, bs.jsxs)("div", {
        className: Es()("FortsClock", {
          Urgent: "starting" !== Bs && fs <= 10
        }),
        children: ["blizzard" === Bs && (0, bs.jsx)("span", {
          className: "FortsClockTag",
          children: xs("snowballFortsHud:blizzard")
        }), "suddenDeath" === Bs && (0, bs.jsx)("span", {
          className: "FortsClockTag",
          children: xs("snowballFortsHud:suddenDeath")
        }), (0, bs.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Gs / 60), ":", String(Gs % 60).padStart(2, "0")]
        })]
      })
    }
    const Ds = (0, Ys.memo)((function(ss) {
      let {
        reticle: ds
      } = ss;
      return (0, bs.jsxs)("div", {
        className: "FortsReticle",
        ref: ds.bindElement,
        children: [(0, bs.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, bs.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, bs.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Ps
            }
          }), (0, bs.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, bs.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, bs.jsx)(Ws, {
          className: "FortsReticleHit"
        }), (0, bs.jsx)("div", {
          className: "FortsReticleFrost",
          ref: ds.bindFrost
        })]
      })
    }));

    function sj(ss) {
      let {
        self: ds
      } = ss;
      const {
        frost: xs,
        frostMax: fs,
        frozenEndsAt: Bs
      } = ds;
      return xs <= 0 || 0 !== Bs ? null : (0, bs.jsxs)(bs.Fragment, {
        children: [(0, bs.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: xs / fs
          }
        }), (0, bs.jsx)("div", {
          className: Es()("FortsFrostBar", {
            Danger: xs >= fs - 1
          }),
          children: Array.from({
            length: fs
          }, ((ss, ds) => (0, bs.jsx)("span", {
            className: Es()({
              Filled: ds < xs
            })
          }, ds)))
        })]
      })
    }

    function jj(ss) {
      let {
        self: ds,
        frozenByName: xs,
        markers: fs
      } = ss;
      const {
        t: Bs
      } = (0, Ns.I)(), Gs = (0, Ls.d)(ds.frozenEndsAt), Ys = 0 !== ds.frozenEndsAt && Gs > 0, Xs = (0, Ls.d)(ds.protectedEndsAt) > 0 && 0 !== ds.protectedEndsAt;
      return ws("FortsStateFrozen", Ys), Ys ? (0, bs.jsxs)("div", {
        className: Es()("FortsFrozen", {
          Thawing: ds.thawing
        }),
        children: [(0, bs.jsx)("div", {
          className: "FortsFrost"
        }), (0, bs.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, bs.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, bs.jsx)(Ws, {
              className: "FortsFrozenIcon"
            }), Bs("snowballFortsHud:frozen")]
          }), xs && (0, bs.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, bs.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: fs.bindArrow,
              children: "\u25b2"
            }), Bs("snowballFortsHud:frozenBy", {
              name: xs
            })]
          }), (0, bs.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, bs.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, bs.jsx)("i", {
                style: {
                  animationDuration: `${ds.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Gs-ds.frozenMs)}ms`
                }
              }, ds.frozenEndsAt)
            }), (0, bs.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Gs)
            })]
          }), (0, bs.jsx)("div", {
            className: "FortsFrozenHint",
            children: ds.thawing ? Bs("snowballFortsHud:thawing") : Bs("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Xs ? (0, bs.jsx)("div", {
        className: "FortsSafe",
        children: Bs("snowballFortsHud:safe")
      }) : null
    }
    const dj = (0, Ys.memo)((function(ss) {
        let {
          wire: ds,
          markers: xs
        } = ss;
        const {
          t: fs
        } = (0, Ns.I)();
        return (0, bs.jsxs)("div", {
          ref: xs.bindRoot,
          className: "FortsMarkers",
          children: [(0, bs.jsxs)("div", {
            ref: xs.bindThawBar,
            className: "FortsThawBar",
            children: [(0, bs.jsx)("span", {
              children: fs("snowballFortsHud:thawingFriend")
            }), (0, bs.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, bs.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, bs.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, bs.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: ds.map(((ss, ds) => {
              let [fs] = ss;
              return "frozenFriend" === fs ? (0, bs.jsxs)("g", {
                ref: xs.bindRing(ds),
                children: [(0, bs.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, bs.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${fs}${ds}`) : null
            }))
          }), ds.map(((ss, ds) => {
            let [Bs, , , , Gs, , Ys] = ss;
            return "streak" === Bs ? (0, bs.jsxs)("div", {
              ref: xs.bindMarker(ds),
              className: "FortsMarker Kind-streak",
              children: [(0, bs.jsx)(vs, {
                className: "FortsMarkerIcon"
              }), (0, bs.jsx)("span", {
                children: fs("snowballFortsHud:streak", {
                  count: Gs
                })
              })]
            }, `${Bs}${ds}`) : "crate" === Bs ? (0, bs.jsx)(ks, {
              ref: xs.bindMarker(ds),
              item: null !== Ys && void 0 !== Ys ? Ys : ""
            }, `${Bs}${ds}`) : "present" === Bs ? (0, bs.jsxs)("div", {
              ref: xs.bindMarker(ds),
              className: "FortsMarker Kind-present",
              children: [(0, bs.jsx)(Hs, {
                className: "FortsMarkerIcon"
              }), (0, bs.jsx)("span", {
                children: fs("snowballFortsHud:grab")
              })]
            }, `${Bs}${ds}`) : (0, bs.jsxs)("div", {
              ref: xs.bindMarker(ds),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, bs.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, bs.jsx)(Ws, {
                  className: "FortsMarkerIcon"
                }), (0, bs.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, bs.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, bs.jsx)("span", {
                className: "FortsThawOut",
                children: fs("snowballFortsHud:thaw")
              }), (0, bs.jsx)("span", {
                className: "FortsThawBlocked",
                children: fs("snowballFortsHud:thawBlocked")
              }), (0, bs.jsxs)("span", {
                className: "FortsThawIn",
                children: [fs("snowballFortsHud:thawStay"), " ", (0, bs.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${Bs}${ds}`)
          }))]
        })
      })),
      xj = 180;

    function fj(ss) {
      let {
        toast: ds,
        className: xs
      } = ss;
      const fs = function(ss) {
        const [, ds] = (0, Ys.useState)(0);
        (0, Ys.useEffect)((() => {
          if (!ss) return;
          const xs = [ss.until, ss.until + xj].map((ss => window.setTimeout((() => {
            ds((ss => ss + 1))
          }), Math.max(0, ss - performance.now()))));
          return () => {
            for (const ss of xs) window.clearTimeout(ss)
          }
        }), [ss]);
        const xs = performance.now();
        if (!ss || xs >= ss.until + xj) return "hidden";
        return xs >= ss.until ? "leaving" : "shown"
      }(ds);
      if ("hidden" === fs || !ds) return null;
      const [, Bs, Gs, Xs, , rs] = ds.wire, qs = (0, bs.jsxs)("div", {
        className: Es()(xs, `Tone-${Xs}`, {
          Leaving: "leaving" === fs,
          HasIcon: !!rs
        }),
        children: [(0, bs.jsx)(Ts, {
          icon: rs,
          className: `${xs}Badge`
        }), (0, bs.jsxs)("div", {
          className: `${xs}Text`,
          children: [(0, bs.jsx)("div", {
            className: `${xs}Title`,
            children: Bs
          }), Gs && (0, bs.jsx)("div", {
            className: `${xs}Detail`,
            children: Gs
          })]
        })]
      }, ds.key);
      return "FortsPlate" === xs ? (0, bs.jsx)("div", {
        className: Es()("FortsPlateWrap", {
          Leaving: "leaving" === fs
        }),
        children: qs
      }, ds.key) : qs
    }
    var Jj = xs(41767),
      Bj = xs(41827);
    const Gj = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class Yj {
      constructor(ss, ds, xs) {
        this.api = ss, this.localPlayerId = ds, this.store = xs, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Xj(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ss => {
          this.bar = ss ? {
            root: ss,
            fill: ss.querySelector(".FortsThawBarFill"),
            seconds: ss.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ss => {
          this.root = ss, this.shownSelfFrozen = !1
        }, this.bindArrow = ss => {
          this.arrow = ss, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.Qp = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Xj()
        }, window.addEventListener("resize", this.Qp)
      }
      bindMarker(ss) {
        let ds = this.refs.get(ss);
        return ds || (ds = ds => {
          this.shownFlags.delete(ss), this.shownEdgeDeg.delete(ss), ds ? this.markers.set(ss, {
            marker: ds,
            meter: ds.querySelector(".FortsThawMeterFill"),
            seconds: ds.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ss)
        }, this.refs.set(ss, ds)), ds
      }
      bindRing(ss) {
        let ds = this.ringRefs.get(ss);
        return ds || (ds = ds => {
          ds ? this.rings.set(ss, {
            group: ds,
            paths: [...ds.querySelectorAll("path")]
          }) : this.rings.delete(ss)
        }, this.ringRefs.set(ss, ds)), ds
      }
      setTopBarBottom(ss) {
        this.topBarBottom = ss
      }
      refreshRootFont() {
        this.rootFontPx = Xj()
      }
      frame(ss) {
        const ds = (50 - ss.screenBandPct.y) / 100 * this.viewport.height,
          xs = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + ds
          },
          Bs = this.api.checkValid(this.localPlayerId) ? this.api.JR(this.localPlayerId) : null,
          Gs = performance.now(),
          Ys = this.store.self.frozenEndsAt > Gs;
        this.root && Ys !== this.shownSelfFrozen && (this.shownSelfFrozen = Ys, this.root.classList.toggle("SelfFrozen", Ys)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ss => {
          let [ds] = ss;
          return "frozenFriend" === ds
        })).length));
        let Xs = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const rs = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Es = this.store.markers.map(((ss, ds) => ds)).sort(((ss, ds) => {
            var xs, fs;
            return (null !== (xs = Gj[this.store.markers[ss][0]]) && void 0 !== xs ? xs : 9) - (null !== (fs = Gj[this.store.markers[ds][0]]) && void 0 !== fs ? fs : 9)
          }));
        for (const qs of Es) {
          const [ds, Es, Ns, Ks, ws, Ls] = this.store.markers[qs], Vs = this.markers.get(qs);
          if (!Vs) continue;
          this.target[0] = Es, this.target[1] = Ns + 3.3, this.target[2] = Ks;
          const Fs = ss.projectWorldPosToViewport(this.target),
            is = null !== Fs && void 0 !== Fs ? Fs : ss.projectWorldPosToScreenPos(this.target),
            Os = (0, Bj.d)({
              x: is.x,
              y: is.y,
              text: Fs
            }, xs, this.viewport),
            ps = !Fs || Os.x !== is.x || Os.y !== is.y;
          if (ps && this.touch && Os.y > 55 && (Os.x = Math.min(Os.x, 78)), ps) {
            this.spreadOnEdge(Os);
            const ss = Math.round(180 * Math.atan2((Os.y - 50) / 100 * this.viewport.height, (Os.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(qs) !== ss && (this.shownEdgeDeg.set(qs, ss), Vs.marker.style.setProperty("--edgeDeg", 5 * ss + "deg"))
          }
          ps || this.spreadOnScreen(Os);
          const us = !ps && Math.hypot((Os.x - 50) / 100 * this.viewport.width, (Os.y - 50) / 100 * this.viewport.height) < rs;
          if (this.showFlags(qs, Vs.marker, ps, us), (0, Jj.c)(Vs.marker, Math.round(100 * Os.x) / 100, Math.round(100 * Os.y) / 100), "frozenFriend" === ds) {
            const ds = Bs && !Ys ? Math.hypot(Bs[0] - Es, Bs[2] - Ks) : 1 / 0,
              xs = this.runThaw(qs, Vs, ds <= fs, ws, Ls, Gs);
            ds <= fs && (Xs = Math.max(Xs, xs)), this.drawRing(qs, ss, Es, Ns, Ks, ds)
          }
        }
        this.showBar(Xs), this.turnArrow(ss.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.Qp), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ss, ds, xs, fs, Gs, Ys) {
        let Xs = this.thaw.get(ss);
        Xs || (Xs = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ss, Xs)), xs && !Xs.inRange && (Xs.enteredAt = Ys);
        let rs = 0;
        var Es;
        (Gs && (rs = fs + (Ys - this.store.markersAt) / Bs * 100), xs && (rs = Math.max(rs, (Ys - Xs.enteredAt) / Bs * 100)), rs = xs || Gs ? Math.min(100, Math.max(rs, Xs.shownPct)) : 0, xs !== Xs.inRange && (Xs.inRange = xs, ds.marker.classList.toggle("InRange", xs)), Math.round(rs) !== Math.round(Xs.shownPct)) && (null === (Es = ds.meter) || void 0 === Es || Es.style.setProperty("stroke-dashoffset", String(100 - Math.round(rs))));
        Xs.shownPct = rs;
        const qs = rj(rs);
        return ds.seconds && qs !== Xs.seconds && (Xs.seconds = qs, ds.seconds.textContent = qs), rs
      }
      showFlags(ss, ds, xs, fs) {
        const Bs = (xs ? 1 : 0) | (fs ? 2 : 0);
        this.shownFlags.get(ss) === Bs && this.shownMarkerEls.get(ss) === ds || (this.shownFlags.set(ss, Bs), this.shownMarkerEls.set(ss, ds), ds.classList.toggle("AtEdge", xs), ds.classList.toggle("NearCentre", fs))
      }
      spreadOnScreen(ss) {
        const {
          width: ds,
          height: xs
        } = this.viewport;
        for (let fs = 0; fs < 4; fs++) {
          const fs = this.screenPlaced.find((fs => Math.hypot((fs.x - ss.x) / 100 * ds, (fs.y - ss.y) / 100 * xs) < 52));
          if (!fs) break;
          const Bs = ss.x >= fs.x ? 1 : -1;
          ss.x = Math.max(2, Math.min(98, fs.x + Bs * (60 / ds) * 100))
        }
        this.screenPlaced.push({
          x: ss.x,
          y: ss.y
        })
      }
      spreadOnEdge(ss) {
        const {
          width: ds,
          height: xs
        } = this.viewport, fs = Math.abs(ss.x - 50) / 100 >= Math.abs(ss.y - 50) / 100 - .001 && (ss.x < 10 || ss.x > 90);
        for (let Bs = 0; Bs < 6; Bs++) {
          if (!this.edgePlaced.some((fs => Math.hypot((fs.x - ss.x) / 100 * ds, (fs.y - ss.y) / 100 * xs) < 48))) break;
          fs ? ss.y = Math.min(90, ss.y + 48 / xs * 100) : ss.x = Math.min(90, ss.x + 48 / ds * 100)
        }
        this.edgePlaced.push({
          x: ss.x,
          y: ss.y
        })
      }
      showBar(ss) {
        var ds;
        if (!this.bar) return;
        const xs = Math.round(ss);
        if (xs === this.barShownPct) return;
        const fs = xs >= 0;
        if (fs !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", fs), this.barShownPct = xs, xs < 0) return;
        null === (ds = this.bar.fill) || void 0 === ds || ds.style.setProperty("transform", `scaleX(${xs/100})`);
        const Bs = rj(ss);
        this.bar.seconds && Bs !== this.barSeconds && (this.barSeconds = Bs, this.bar.seconds.textContent = Bs)
      }
      keepThawFor(ss) {
        ss !== this.shownCount && (this.shownCount = ss, this.thaw.clear())
      }
      drawRing(ss, ds, xs, Bs, Gs, Ys) {
        var Xs;
        const rs = this.rings.get(ss);
        if (!rs) return;
        const Es = Ys <= fs;
        rs.group.classList.contains("InRange") !== Es && rs.group.classList.toggle("InRange", Es);
        let qs = "";
        if (Ys <= 24) {
          let ss = !1;
          for (let Ys = 0; Ys <= 40; Ys++) {
            const Xs = Ys / 40 * Math.PI * 2;
            this.target[0] = xs + Math.cos(Xs) * fs, this.target[1] = Bs + .06, this.target[2] = Gs + Math.sin(Xs) * fs;
            const rs = ds.projectWorldPosToViewport(this.target);
            rs ? (qs += `${ss?"L":"M"}${rs.x.toFixed(2)} ${rs.y.toFixed(2)}`, ss = !0) : ss = !1
          }
        }
        if ((null === (Xs = rs.paths[0]) || void 0 === Xs ? void 0 : Xs.getAttribute("d")) !== qs)
          for (const fs of rs.paths) fs.setAttribute("d", qs)
      }
      turnArrow(ss) {
        const [ds, xs, fs] = this.store.frozenBy;
        if (!this.arrow || !ds || !this.api.checkValid(this.localPlayerId)) return;
        const Bs = this.api.JR(this.localPlayerId),
          Gs = Math.round(180 * (Math.atan2(xs - Bs[0], fs - Bs[2]) - ss) / Math.PI);
        Gs !== this.shownArrowDeg && (this.shownArrowDeg = Gs, this.arrow.style.transform = `rotate(${Gs}deg)`)
      }
    }
    const Xj = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      rj = ss => `${Math.max(0,(100-ss)/100*1.5).toFixed(1)}s`,
      Ej = "FortsHudActive";
    class qj {
      constructor(ss, ds, xs) {
        this.api = ss, this.localPlayerId = ds, this.store = xs, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ss => {
          this.element = ss, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = ss => {
          this.frostElement = ss
        }, document.body.classList.add(Ej)
      }
      frame() {
        const ss = this.element;
        if (!ss) return;
        const ds = performance.now(),
          {
            reloadEndsAt: xs,
            reloadMs: fs,
            frozenEndsAt: Bs
          } = this.store.self,
          Gs = Bs > ds,
          Ys = Math.max(0, xs - ds),
          Xs = Math.round(48 * (1 - Math.min(1, Ys / fs))) / 48;
        Xs !== this.shownFill && (this.shownFill = Xs, ss.style.setProperty("--fortsReload", String(Xs)));
        const rs = 0 === Ys;
        rs !== this.shownReady && (rs && !1 === this.shownReady && !Gs && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = rs, ss.classList.toggle("Ready", rs)), Gs !== this.shownFrozen && (this.shownFrozen = Gs, ss.classList.toggle("Frozen", Gs))
      }
      hit(ss) {
        let [, ds, xs, fs] = ss;
        if (this.flash("Chip", 250), ds) return this.flash("Hit", 450), void this.showTargetFrost(fs, fs);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * xs), this.showTargetFrost(xs, fs)
      }
      showTargetFrost(ss, ds) {
        const xs = this.frostElement;
        xs && (xs.replaceChildren(...Array.from({
          length: ds
        }, ((ds, xs) => {
          const fs = document.createElement("span");
          return fs.className = xs < ss ? "Filled" : "", fs
        }))), xs.classList.toggle("Full", ss >= ds), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: ss,
          frozenEndsAt: ds
        } = this.store.self, xs = performance.now();
        ss <= xs || ds > xs || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const ss of this.timers.values()) window.clearTimeout(ss);
        document.body.classList.remove(Ej), this.element = null
      }
      flash(ss, ds) {
        const xs = this.element;
        xs && (xs.classList.remove(ss), xs.offsetWidth, xs.classList.add(ss), window.clearTimeout(this.timers.get(ss)), this.timers.set(ss, window.setTimeout((() => {
          xs.classList.remove(ss)
        }), ds)))
      }
    }
    var Nj = xs(3409),
      Kj = xs(117);
    const wj = [22, 7, 22],
      Lj = [6, 8],
      Vj = .35,
      Fj = 1 / .6,
      ij = {
        light: 30,
        heavy: 120
      },
      Oj = {
        light: 12,
        heavy: 50
      };
    class pj {
      constructor(ss) {
        this.store = ss, this.tier = (0, Kj.isMobile)() ? Oj : ij, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(ss, ds) {
        var xs;
        const fs = performance.now(),
          Bs = 0 === this.lastMs ? 0 : Math.min(fs - this.lastMs, 250) / 1e3;
        this.lastMs = fs;
        const Gs = this.perS();
        if (Gs <= 0 || !ss.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Gs * Bs, Gs / 4);
        const Ys = Math.floor(this.budget);
        if (Ys < 1) return;
        this.budget -= Ys, this.at[0] = ds[0], this.at[1] = ds[1] + 10, this.at[2] = ds[2];
        const Xs = null !== (xs = this.system) && void 0 !== xs ? xs : this.create(ss);
        Xs.moveTo(this.at, wj), Xs.emit(Ys)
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
          capacity: Math.ceil(this.tier.heavy * Lj[1]),
          minLifeTime: Lj[0] / Fj,
          maxLifeTime: Lj[1] / Fj,
          minEmitPower: 2 * Fj,
          maxEmitPower: 2 * Fj * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [Vj, -1, Vj],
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
          blendMode: Nj.f.Standard
        }, {
          pos: this.at,
          half: wj
        }), this.system
      }
    }
    class uj {
      constructor(ss) {
        this.api = ss, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ss, ds, xs) {
        const fs = document.createElement("div");
        fs.className = xs ? "FortsSplat Froze" : "FortsSplat", fs.hidden = !0;
        for (let Bs = 0; Bs < 8; Bs++) {
          const ss = document.createElement("i");
          ss.style.rotate = 45 * Bs + "deg", fs.append(ss)
        }
        if (xs) {
          const ss = document.createElement("b");
          ss.textContent = "FROZEN!", fs.append(ss)
        }
        this.root.append(fs), this.splats.push({
          element: fs,
          victimId: ss,
          feet: ds,
          until: performance.now() + (xs ? 800 : 450)
        })
      }
      frame(ss) {
        if (0 === this.splats.length) return;
        const ds = performance.now();
        this.splats = this.splats.filter((xs => {
          var fs;
          if (ds >= xs.until) return xs.element.remove(), !1;
          const Bs = null !== (fs = this.api.getPositionView(xs.victimId)) && void 0 !== fs ? fs : xs.feet;
          this.target[0] = Bs[0], this.target[1] = Bs[1] + 1.1, this.target[2] = Bs[2];
          const Gs = ss.projectWorldPosToViewport(this.target);
          return (0, Jj.g)(xs.element, !Gs), Gs && (0, Jj.c)(xs.element, Gs.x, Gs.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const gj = function(ss, ds, xs, fs) {
      let {
        localPlayerId: Bs
      } = fs;
      const Gs = new Ss;
      let rs = null,
        Es = null,
        qs = null;
      const Ns = new pj(Gs);
      let Ks = null,
        ws = null;
      return {
        onCreate: ss => {
          Ks = ss, rs = new qj(ss, Bs, Gs), Es = new Yj(ss, Bs, Gs), qs = new uj(ss), ws = (0, Xs.P)((0, Ys.createElement)(Ms, {
            store: Gs,
            reticle: rs,
            markers: Es
          }))
        },
        onClose: () => {
          var ss, ds, xs, fs;
          null === (ss = ws) || void 0 === ss || ss(), null === (ds = rs) || void 0 === ds || ds.dispose(), rs = null, null === (xs = Es) || void 0 === xs || xs.dispose(), Es = null, null === (fs = qs) || void 0 === fs || fs.dispose(), qs = null, Ns.dispose(), Ks = null
        },
        onAfterRender: (ss, ds) => {
          var xs, fs, Gs;
          null === (xs = rs) || void 0 === xs || xs.frame(), null === (fs = Es) || void 0 === fs || fs.frame(ds), null === (Gs = qs) || void 0 === Gs || Gs.frame(ds), Ks && Ns.onAfterRender(Ks, Ks.getPositionView(Bs))
        },
        onPlayerClick: ss => {
          var ds;
          ss === Bs && (null === (ds = rs) || void 0 === ds || ds.tapped())
        },
        onReceivedMessageFromServer: (ss, ds) => {
          switch (ss) {
            case "fortsRound":
              Gs.receiveRound(ds);
              break;
            case "fortsSelf":
              Gs.receiveSelf(ds);
              break;
            case "fortsToast":
              Gs.receiveToast(ds);
              break;
            case "fortsHit": {
              var xs, fs;
              const ss = ds;
              null === (xs = rs) || void 0 === xs || xs.hit(ss), null === (fs = qs) || void 0 === fs || fs.add(ss[4], [ss[5], ss[6], ss[7]], ss[1]);
              break
            }
            case "fortsFrozenBy":
              Gs.receiveFrozenBy(ds);
              break;
            case "fortsMarkers":
              Gs.receiveMarkers(ds);
              break;
            case "fortsBoard":
              Gs.receiveBoard(ds);
              break;
            case "fortsItem":
              Gs.receiveItem(ds);
              break;
            case "fortsRoundEnd":
              Gs.receiveRoundEnd(ds)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);