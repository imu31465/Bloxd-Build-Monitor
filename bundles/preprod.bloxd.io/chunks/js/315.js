export const id = 315;
export const ids = [315];
export const modules = {
  43443: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => sL
    });
    const Yb = 2.5,
      Vb = 1500,
      Hb = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Sb = Qb(73),
      rb = Qb(3852),
      fb = Qb(1385),
      mb = Qb.n(fb),
      Ab = Qb(40172),
      Fb = Qb(1477),
      wb = Qb(1804);

    function Xb(bb, Lb) {
      (0, Sb.useLayoutEffect)((() => {
        if (!Lb) return;
        const Qb = document.documentElement.classList;
        return Qb.add(bb), () => {
          Qb.remove(bb)
        }
      }), [bb, Lb])
    }
    var Gb = Qb(40198),
      Tb = Qb(30);
    const kb = "fortsRoundChanged",
      ib = "fortsSelfChanged",
      ab = "fortsToastChanged",
      lb = "fortsMarkersChanged",
      Nb = "fortsRoundEndChanged",
      sb = "fortsFrozenByChanged",
      xb = "fortsItemChanged",
      zb = "fortsBoardChanged";
    class Pb {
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
      receiveRound(bb) {
        let Lb = "round" === bb[0] && "starting" !== bb[5] ? performance.now() + bb[4] : 0;
        const Qb = this.round.endsAt;
        0 !== Lb && 0 !== Qb && Math.abs(Lb - Qb) < 1e3 && (Lb = Qb), this.round = {
          wire: bb,
          endsAt: Lb
        }, "round" === bb[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), Tb.i.YF(kb, this.round, !0)
      }
      receiveSelf(bb) {
        let [Lb, Qb, Yb, Vb, Hb, Sb, rb] = bb;
        const fb = performance.now(),
          mb = this.self.frozenEndsAt > fb;
        this.self = {
          reloadEndsAt: fb + Lb,
          reloadMs: Math.max(1, Qb),
          frozenEndsAt: Yb > 0 ? fb + Yb : 0,
          frozenMs: Yb > 0 ? mb ? this.self.frozenMs : Yb : 1,
          thawing: Vb,
          protectedEndsAt: Hb > 0 ? fb + Hb : 0,
          frost: Sb,
          frostMax: Math.max(1, rb)
        }, Tb.i.YF(ib, this.self, !0)
      }
      receiveToast(bb) {
        this.toasts = {
          ...this.toasts,
          [bb[0]]: {
            wire: bb,
            key: ++this.toastKey,
            until: performance.now() + bb[4]
          }
        }, Tb.i.YF(ab, this.toasts, !0)
      }
      receiveMarkers(bb) {
        this.markers = bb, this.markersAt = performance.now(), Tb.i.YF(lb, this.markers, !0)
      }
      receiveRoundEnd(bb) {
        const Lb = "roundEnd" === bb[0] ? performance.now() + bb[6] : 0;
        this.roundEnd = {
          wire: bb,
          key: this.roundEnd.key + 1,
          nextAt: Lb
        }, Tb.i.YF(Nb, this.roundEnd, !0)
      }
      receiveItem(bb) {
        let [Lb, Qb, Yb, Vb] = bb;
        this.item = {
          item: Lb,
          charges: Qb,
          endsAt: performance.now() + Yb,
          ms: Math.max(1, Vb)
        }, Tb.i.YF(xb, this.item, !0)
      }
      receiveBoard(bb) {
        this.board = bb, Tb.i.YF(zb, this.board, !0)
      }
      receiveFrozenBy(bb) {
        this.frozenBy = bb, Tb.i.YF(sb, this.frozenBy, !0)
      }
    }
    var gb = Qb(1569);

    function Jb(bb) {
      let {
        className: Lb
      } = bb;
      return (0, gb.jsx)("svg", {
        className: Lb,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, gb.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((bb => (0, gb.jsxs)("g", {
            transform: `rotate(${bb})`,
            children: [(0, gb.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, gb.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, gb.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, bb)))
        })
      })
    }

    function eb(bb) {
      let {
        className: Lb
      } = bb;
      return (0, gb.jsxs)("svg", {
        className: Lb,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, gb.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, gb.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, gb.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, gb.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, gb.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, gb.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, gb.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function Kb(bb) {
      let {
        className: Lb
      } = bb;
      return (0, gb.jsxs)("svg", {
        className: Lb,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, gb.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, gb.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, gb.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, gb.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function pb(bb) {
      let {
        className: Lb
      } = bb;
      return (0, gb.jsx)("svg", {
        className: Lb,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, gb.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Mb = {
      gift: {
        Icon: Kb,
        fill: "Gold"
      },
      crate: {
        Icon: function(bb) {
          let {
            className: Lb
          } = bb;
          return (0, gb.jsxs)("svg", {
            className: Lb,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gb.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, gb.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, gb.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, gb.jsx)("rect", {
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
        Icon: function(bb) {
          let {
            className: Lb
          } = bb;
          return (0, gb.jsxs)("svg", {
            className: Lb,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gb.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, gb.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, gb.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, gb.jsx)("path", {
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
        Icon: function(bb) {
          let {
            className: Lb
          } = bb;
          return (0, gb.jsxs)("svg", {
            className: Lb,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gb.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, gb.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, gb.jsx)("path", {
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
        Icon: function(bb) {
          let {
            className: Lb
          } = bb;
          return (0, gb.jsxs)("svg", {
            className: Lb,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gb.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, gb.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, gb.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, gb.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, gb.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, gb.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, gb.jsx)("circle", {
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
        Icon: function(bb) {
          let {
            className: Lb
          } = bb;
          return (0, gb.jsxs)("svg", {
            className: Lb,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gb.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, gb.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, gb.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, gb.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, gb.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, gb.jsx)("circle", {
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
        Icon: function(bb) {
          let {
            className: Lb
          } = bb;
          return (0, gb.jsxs)("svg", {
            className: Lb,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gb.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, gb.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: Jb,
        fill: "Ice"
      },
      snowman: {
        Icon: eb,
        fill: "Ice"
      },
      star: {
        Icon: pb,
        fill: "Pine"
      },
      wall: {
        Icon: function(bb) {
          let {
            className: Lb
          } = bb;
          return (0, gb.jsxs)("svg", {
            className: Lb,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, gb.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, gb.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function ob(bb) {
      let {
        icon: Lb,
        className: Qb
      } = bb;
      if (!Lb || !(Lb in Mb)) return null;
      const {
        Icon: Yb,
        fill: Vb
      } = Mb[Lb];
      return (0, gb.jsx)("div", {
        className: `FortsBadge Fill-${Vb}${Qb?` ${Qb}`:""}`,
        children: (0, gb.jsx)(Yb, {})
      })
    }
    var jb = Qb(37009);

    function Ib(bb) {
      const [Lb, Qb] = (0, Sb.useState)(null);
      return (0, Sb.useLayoutEffect)((() => {
        if (!bb) return;
        const Lb = [jb.h, jb.i].map((bb => document.querySelector(`.${bb}`))).filter((bb => null !== bb)),
          Yb = () => {
            const Yb = bb.getBoundingClientRect();
            let Vb = null;
            for (const bb of Lb) {
              const Lb = bb.getBoundingClientRect();
              var Hb;
              if (Lb.width > 0 && Yb.left < Lb.right + jb.d && Yb.right > Lb.left - jb.d) Vb = Math.max(null !== (Hb = Vb) && void 0 !== Hb ? Hb : 0, Math.ceil(Lb.bottom) + jb.d / 2)
            }
            Qb(Vb)
          };
        Yb();
        const Vb = new ResizeObserver(Yb);
        Vb.observe(bb);
        for (const bb of Lb) Vb.observe(bb);
        return window.addEventListener("resize", Yb), () => {
          Vb.disconnect(), window.removeEventListener("resize", Yb)
        }
      }), [bb]), Lb
    }
    const Eb = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Ob = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function Bb(bb) {
      let {
        toast: Lb,
        team: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)(), Vb = function(bb) {
        const [, Lb] = (0, Sb.useState)(0);
        return (0, Sb.useEffect)((() => {
          const Qb = bb ? bb.until - performance.now() : 0;
          if (Qb <= 0) return;
          const Yb = window.setTimeout((() => {
            Lb((bb => bb + 1))
          }), Qb);
          return () => {
            window.clearTimeout(Yb)
          }
        }), [bb]), null !== bb && bb.until > performance.now()
      }(Lb), [Hb, rb] = (0, Sb.useState)(null), fb = Ib(Hb), Ab = Boolean(Vb && Lb);
      return Xb("FortsStateIntro", Ab), Ab && Lb ? (0, gb.jsxs)("div", {
        ref: rb,
        className: mb()("FortsIntro", `Team-${Qb}`),
        style: null === fb ? void 0 : {
          top: fb
        },
        children: [Lb.wire[1] && (0, gb.jsx)("div", {
          className: "FortsIntroMap",
          children: Lb.wire[1]
        }), (0, gb.jsx)("div", {
          className: "FortsIntroLead",
          children: Yb("snowballFortsHud:youreOn")
        }), (0, gb.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Qb ? (0, gb.jsx)(Jb, {
            className: "FortsIntroCrest"
          }) : (0, gb.jsx)(eb, {
            className: "FortsIntroCrest"
          }), Yb(Db[Qb])]
        }), (0, gb.jsx)("div", {
          className: "FortsIntroGoal",
          children: Lb.wire[2]
        }), (0, gb.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, gb.jsx)(hb, {
            icon: "snowflake",
            text: Yb("snowballFortsHud:stepThrow")
          }), (0, gb.jsx)(hb, {
            icon: "wall",
            text: Yb("snowballFortsHud:stepBuild")
          }), (0, gb.jsx)(hb, {
            icon: "snowman",
            text: Yb("snowballFortsHud:stepThaw")
          })]
        })]
      }, Lb.key) : null
    }

    function hb(bb) {
      let {
        icon: Lb,
        text: Qb
      } = bb;
      return (0, gb.jsxs)("div", {
        className: "FortsStep",
        children: [(0, gb.jsx)(ob, {
          icon: Lb,
          className: "FortsStepBadge"
        }), (0, gb.jsx)("span", {
          children: Qb
        })]
      })
    }
    const tb = (0, Sb.memo)((function(bb) {
      let {
        store: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Fb.F)(), Yb = (0, wb.h)(Nb, Lb.roundEnd), Vb = Math.max(0, Math.ceil((0, Gb.g)(Yb.nextAt))), Hb = "roundEnd" === Yb.wire[0];
      if (Xb("FortsStateRoundOver", Hb), !Hb) return null;
      const [, Sb, rb, fb, Ab, Tb, , kb] = Yb.wire;
      return (0, gb.jsxs)("div", {
        className: mb()("FortsRoundEnd", `Result-${Sb}`, rb && `Winner-${rb}`),
        children: [(0, gb.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, gb.jsx)("div", {
            className: "FortsRibbon",
            children: (0, gb.jsx)("span", {
              children: Qb(Eb[Sb])
            })
          })
        }), rb && (0, gb.jsx)("div", {
          className: "FortsRoundEndSub",
          children: Qb("snowballFortsHud:teamWins", {
            team: Qb(Db[rb])
          })
        }), (0, gb.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, gb.jsx)(Jb, {
            className: "FortsRoundEndCrest Ice"
          }), (0, gb.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, gb.jsx)("i", {
              style: {
                width: fb / Ab * 100 + "%"
              }
            }), (0, gb.jsx)("b", {
              style: {
                left: fb / Ab * 100 + "%"
              }
            })]
          }), (0, gb.jsx)(eb, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), Tb.length > 0 && (0, gb.jsx)("div", {
          className: "FortsAwards",
          children: Tb.map((bb => {
            let [Lb, Yb, Vb, Hb] = bb;
            return (0, gb.jsxs)("div", {
              className: mb()("FortsAward", `Team-${Hb}`),
              children: [(0, gb.jsx)("div", {
                className: "FortsAwardTitle",
                children: Qb(Ob[Lb].title)
              }), (0, gb.jsx)("div", {
                className: mb()("FortsAwardName", {
                  Long: Yb.length > 14
                }),
                children: Yb
              }), (0, gb.jsx)("div", {
                className: "FortsAwardValue",
                children: Qb(Ob[Lb].count, {
                  count: Vb
                })
              })]
            }, Lb)
          }))
        }), (0, gb.jsxs)("div", {
          className: "FortsNextRound",
          children: [Qb("snowballFortsHud:nextRound", {
            seconds: Vb
          }), kb && (0, gb.jsx)("b", {
            children: Qb("snowballFortsHud:nextMap", {
              map: kb
            })
          })]
        })]
      }, Yb.key)
    }));

    function Cb(bb) {
      let {
        store: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Fb.F)(), [Yb, Vb] = (0, wb.h)(zb, Lb.board);
      return Yb || 0 !== Vb.length ? (0, gb.jsxs)("div", {
        className: "FortsStarBoard",
        children: [Yb && (0, gb.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [Qb("snowballFortsHud:nextMapLabel"), (0, gb.jsx)("b", {
            children: Yb
          })]
        }), Vb.length > 0 && (0, gb.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, gb.jsx)(pb, {
            className: "FortsStarBoardIcon"
          }), Qb("snowballFortsHud:starBoard")]
        }), Vb.map(((bb, Lb) => {
          let [Qb, Yb] = bb;
          return (0, gb.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, gb.jsx)("b", {
              children: Lb + 1
            }), (0, gb.jsx)("span", {
              children: Qb
            }), (0, gb.jsxs)("em", {
              children: ["\u2b50 ", Yb]
            })]
          }, Qb)
        })), Vb.length > 0 && (0, gb.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Qb("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const qb = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      ub = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function cb(bb) {
      let {
        store: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Fb.F)(), Yb = (0, wb.h)(xb, Lb.item), Vb = (0, Gb.g)(Yb.endsAt);
      if (!Yb.item || Vb <= 0) return null;
      const Sb = Hb[Yb.item];
      return (0, gb.jsxs)("div", {
        className: mb()("FortsItemChip", `Item-${Yb.item}`),
        children: [(0, gb.jsx)(ob, {
          icon: Yb.item,
          className: "FortsItemBadge"
        }), (0, gb.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, gb.jsxs)("div", {
            className: "FortsItemName",
            children: [Qb(qb[Yb.item]), Sb > 0 && (0, gb.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Sb
              }, ((bb, Lb) => (0, gb.jsx)("i", {
                className: mb()({
                  Spent: Lb >= Yb.charges
                })
              }, Lb)))
            })]
          }), (0, gb.jsx)("div", {
            className: "FortsItemHint",
            children: Qb(ub[Yb.item])
          }), (0, gb.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, gb.jsx)("i", {
              style: {
                animationDuration: `${Yb.ms}ms`,
                animationDelay: `${Math.round(1e3*Vb-Yb.ms)}ms`
              }
            })
          })]
        })]
      }, `${Yb.item}${Yb.endsAt}`)
    }
    const yb = (0, Sb.forwardRef)((function(bb, Lb) {
        let {
          item: Qb
        } = bb;
        const {
          t: Yb
        } = (0, Fb.F)(), {
          Icon: Vb,
          fill: Hb
        } = Mb[Qb && Qb in Mb ? Qb : "crate"];
        return (0, gb.jsxs)("div", {
          ref: Lb,
          className: "FortsMarker Kind-crate",
          children: [(0, gb.jsx)("div", {
            className: `FortsCrateBadge Fill-${Hb}`,
            children: (0, gb.jsx)(Vb, {
              className: "FortsMarkerIcon"
            })
          }), (0, gb.jsx)("span", {
            children: Yb(Qb && Qb in qb ? qb[Qb] : "snowballFortsHud:grab")
          })]
        })
      })),
      Wb = 2 * Math.PI * 15,
      Db = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function Ub(bb) {
      let {
        store: Lb,
        reticle: Qb,
        markers: Yb
      } = bb;
      const Vb = (0, wb.h)(kb, Lb.round),
        Hb = (0, wb.h)(ib, Lb.self),
        Sb = (0, wb.h)(ab, Lb.toasts),
        rb = (0, wb.h)(lb, Lb.markers),
        fb = (0, wb.h)(sb, Lb.frozenBy),
        mb = "roundEnd" === (0, wb.h)(Nb, Lb.roundEnd).wire[0],
        Fb = "round" === Vb.wire[0] ? Vb.wire[1] : null;
      return (0, gb.jsxs)(gb.Fragment, {
        children: [(0, gb.jsx)(bL, {
          wire: rb,
          markers: Yb
        }), (0, gb.jsx)(db, {
          self: Hb,
          frozenByName: fb[0],
          markers: Yb
        }), !mb && (0, gb.jsx)(Zb, {
          round: Vb,
          markers: Yb
        }), (0, gb.jsx)(vb, {
          reticle: Qb
        }), (0, gb.jsx)(Rb, {
          self: Hb
        }), (0, gb.jsx)(QL, {
          toast: Sb.big,
          className: "FortsBig"
        }), Fb && (0, gb.jsx)(Bb, {
          toast: Sb.intro,
          team: Fb
        }), (0, gb.jsx)(tb, {
          store: Lb
        }), !Fb && !mb && (0, gb.jsx)(Cb, {
          store: Lb
        }), (0, gb.jsxs)(Ab.e, {
          children: [(0, gb.jsx)(cb, {
            store: Lb
          }), (0, gb.jsx)(QL, {
            toast: Sb.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Zb = (0, Sb.memo)((function(bb) {
      let {
        round: Lb,
        markers: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)(), [Vb, Hb] = (0, Sb.useState)(null), rb = Ib(Vb), fb = "round" === Lb.wire[0] ? Lb.wire[5] : null;
      if ((0, Sb.useLayoutEffect)((() => {
          if (!Vb) return;
          const bb = Vb.querySelector(".FortsClock"),
            Lb = () => {
              Qb.setTopBarBottom((null !== bb && void 0 !== bb ? bb : Vb).getBoundingClientRect().bottom), Qb.refreshRootFont()
            };
          Lb();
          const Yb = new ResizeObserver(Lb);
          return Yb.observe(Vb), bb && Yb.observe(bb), () => {
            Yb.disconnect(), Qb.setTopBarBottom(0)
          }
        }), [Vb, rb, fb, Qb]), "round" !== Lb.wire[0]) return null;
      const [, Ab, wb, Xb, , Gb] = Lb.wire, Tb = wb / Xb * 100;
      return (0, gb.jsxs)("div", {
        ref: Hb,
        className: mb()("FortsTopBar", `You-${Ab}`, `Phase-${Gb}`),
        style: null === rb ? void 0 : {
          top: rb
        },
        children: [(0, gb.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, gb.jsx)(Jb, {
            className: "FortsCrestIcon"
          }), (0, gb.jsx)("span", {
            children: Yb("snowballFortsHud:ice")
          }), "Ice" === Ab && (0, gb.jsx)("em", {
            children: Yb("snowballFortsHud:you")
          })]
        }), (0, gb.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, gb.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${Tb}%`
            }
          }), (0, gb.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${Tb}%`
            }
          }, wb)]
        }), (0, gb.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, gb.jsx)(eb, {
            className: "FortsCrestIcon"
          }), (0, gb.jsx)("span", {
            children: Yb("snowballFortsHud:snow")
          }), "Snow" === Ab && (0, gb.jsx)("em", {
            children: Yb("snowballFortsHud:you")
          })]
        }), (0, gb.jsx)(nb, {
          round: Lb
        })]
      })
    }));

    function nb(bb) {
      let {
        round: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Fb.F)(), Yb = Math.max(0, Math.ceil((0, Gb.g)(Lb.endsAt)));
      if ("round" !== Lb.wire[0]) return null;
      const Vb = Lb.wire[5],
        Hb = "starting" === Vb ? Math.ceil(Lb.wire[4] / 1e3) : Yb;
      return (0, gb.jsxs)("div", {
        className: mb()("FortsClock", {
          Urgent: "starting" !== Vb && Yb <= 10
        }),
        children: ["blizzard" === Vb && (0, gb.jsx)("span", {
          className: "FortsClockTag",
          children: Qb("snowballFortsHud:blizzard")
        }), "suddenDeath" === Vb && (0, gb.jsx)("span", {
          className: "FortsClockTag",
          children: Qb("snowballFortsHud:suddenDeath")
        }), (0, gb.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Hb / 60), ":", String(Hb % 60).padStart(2, "0")]
        })]
      })
    }
    const vb = (0, Sb.memo)((function(bb) {
      let {
        reticle: Lb
      } = bb;
      return (0, gb.jsxs)("div", {
        className: "FortsReticle",
        ref: Lb.bindElement,
        children: [(0, gb.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, gb.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, gb.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Wb
            }
          }), (0, gb.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, gb.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, gb.jsx)(Jb, {
          className: "FortsReticleHit"
        }), (0, gb.jsx)("div", {
          className: "FortsReticleFrost",
          ref: Lb.bindFrost
        })]
      })
    }));

    function Rb(bb) {
      let {
        self: Lb
      } = bb;
      const {
        frost: Qb,
        frostMax: Yb,
        frozenEndsAt: Vb
      } = Lb;
      return Qb <= 0 || 0 !== Vb ? null : (0, gb.jsxs)(gb.Fragment, {
        children: [(0, gb.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: Qb / Yb
          }
        }), (0, gb.jsx)("div", {
          className: mb()("FortsFrostBar", {
            Danger: Qb >= Yb - 1
          }),
          children: Array.from({
            length: Yb
          }, ((bb, Lb) => (0, gb.jsx)("span", {
            className: mb()({
              Filled: Lb < Qb
            })
          }, Lb)))
        })]
      })
    }

    function db(bb) {
      let {
        self: Lb,
        frozenByName: Qb,
        markers: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Fb.F)(), Hb = (0, Gb.g)(Lb.frozenEndsAt), Sb = 0 !== Lb.frozenEndsAt && Hb > 0, rb = (0, Gb.g)(Lb.protectedEndsAt) > 0 && 0 !== Lb.protectedEndsAt;
      return Xb("FortsStateFrozen", Sb), Sb ? (0, gb.jsxs)("div", {
        className: mb()("FortsFrozen", {
          Thawing: Lb.thawing
        }),
        children: [(0, gb.jsx)("div", {
          className: "FortsFrost"
        }), (0, gb.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, gb.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, gb.jsx)(Jb, {
              className: "FortsFrozenIcon"
            }), Vb("snowballFortsHud:frozen")]
          }), Qb && (0, gb.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, gb.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Yb.bindArrow,
              children: "\u25b2"
            }), Vb("snowballFortsHud:frozenBy", {
              name: Qb
            })]
          }), (0, gb.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, gb.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, gb.jsx)("i", {
                style: {
                  animationDuration: `${Lb.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Hb-Lb.frozenMs)}ms`
                }
              }, Lb.frozenEndsAt)
            }), (0, gb.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Hb)
            })]
          }), (0, gb.jsx)("div", {
            className: "FortsFrozenHint",
            children: Lb.thawing ? Vb("snowballFortsHud:thawing") : Vb("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : rb ? (0, gb.jsx)("div", {
        className: "FortsSafe",
        children: Vb("snowballFortsHud:safe")
      }) : null
    }
    const bL = (0, Sb.memo)((function(bb) {
        let {
          wire: Lb,
          markers: Qb
        } = bb;
        const {
          t: Yb
        } = (0, Fb.F)();
        return (0, gb.jsxs)("div", {
          ref: Qb.bindRoot,
          className: "FortsMarkers",
          children: [(0, gb.jsxs)("div", {
            ref: Qb.bindThawBar,
            className: "FortsThawBar",
            children: [(0, gb.jsx)("span", {
              children: Yb("snowballFortsHud:thawingFriend")
            }), (0, gb.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, gb.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, gb.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, gb.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: Lb.map(((bb, Lb) => {
              let [Yb] = bb;
              return "frozenFriend" === Yb ? (0, gb.jsxs)("g", {
                ref: Qb.bindRing(Lb),
                children: [(0, gb.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, gb.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${Yb}${Lb}`) : null
            }))
          }), Lb.map(((bb, Lb) => {
            let [Vb, , , , Hb, , Sb] = bb;
            return "streak" === Vb ? (0, gb.jsxs)("div", {
              ref: Qb.bindMarker(Lb),
              className: "FortsMarker Kind-streak",
              children: [(0, gb.jsx)(pb, {
                className: "FortsMarkerIcon"
              }), (0, gb.jsx)("span", {
                children: Yb("snowballFortsHud:streak", {
                  count: Hb
                })
              })]
            }, `${Vb}${Lb}`) : "crate" === Vb ? (0, gb.jsx)(yb, {
              ref: Qb.bindMarker(Lb),
              item: null !== Sb && void 0 !== Sb ? Sb : ""
            }, `${Vb}${Lb}`) : "present" === Vb ? (0, gb.jsxs)("div", {
              ref: Qb.bindMarker(Lb),
              className: "FortsMarker Kind-present",
              children: [(0, gb.jsx)(Kb, {
                className: "FortsMarkerIcon"
              }), (0, gb.jsx)("span", {
                children: Yb("snowballFortsHud:grab")
              })]
            }, `${Vb}${Lb}`) : (0, gb.jsxs)("div", {
              ref: Qb.bindMarker(Lb),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, gb.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, gb.jsx)(Jb, {
                  className: "FortsMarkerIcon"
                }), (0, gb.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, gb.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, gb.jsx)("span", {
                className: "FortsThawOut",
                children: Yb("snowballFortsHud:thaw")
              }), (0, gb.jsx)("span", {
                className: "FortsThawBlocked",
                children: Yb("snowballFortsHud:thawBlocked")
              }), (0, gb.jsxs)("span", {
                className: "FortsThawIn",
                children: [Yb("snowballFortsHud:thawStay"), " ", (0, gb.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${Vb}${Lb}`)
          }))]
        })
      })),
      LL = 180;

    function QL(bb) {
      let {
        toast: Lb,
        className: Qb
      } = bb;
      const Yb = function(bb) {
        const [, Lb] = (0, Sb.useState)(0);
        (0, Sb.useEffect)((() => {
          if (!bb) return;
          const Qb = [bb.until, bb.until + LL].map((bb => window.setTimeout((() => {
            Lb((bb => bb + 1))
          }), Math.max(0, bb - performance.now()))));
          return () => {
            for (const bb of Qb) window.clearTimeout(bb)
          }
        }), [bb]);
        const Qb = performance.now();
        if (!bb || Qb >= bb.until + LL) return "hidden";
        return Qb >= bb.until ? "leaving" : "shown"
      }(Lb);
      if ("hidden" === Yb || !Lb) return null;
      const [, Vb, Hb, rb, , fb] = Lb.wire, Ab = (0, gb.jsxs)("div", {
        className: mb()(Qb, `Tone-${rb}`, {
          Leaving: "leaving" === Yb,
          HasIcon: !!fb
        }),
        children: [(0, gb.jsx)(ob, {
          icon: fb,
          className: `${Qb}Badge`
        }), (0, gb.jsxs)("div", {
          className: `${Qb}Text`,
          children: [(0, gb.jsx)("div", {
            className: `${Qb}Title`,
            children: Vb
          }), Hb && (0, gb.jsx)("div", {
            className: `${Qb}Detail`,
            children: Hb
          })]
        })]
      }, Lb.key);
      return "FortsPlate" === Qb ? (0, gb.jsx)("div", {
        className: mb()("FortsPlateWrap", {
          Leaving: "leaving" === Yb
        }),
        children: Ab
      }, Lb.key) : Ab
    }
    var YL = Qb(42103),
      VL = Qb(42185);
    const HL = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class SL {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.localPlayerId = Lb, this.store = Qb, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = rL(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = bb => {
          this.bar = bb ? {
            root: bb,
            fill: bb.querySelector(".FortsThawBarFill"),
            seconds: bb.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = bb => {
          this.root = bb, this.shownSelfFrozen = !1
        }, this.bindArrow = bb => {
          this.arrow = bb, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.xJ = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = rL()
        }, window.addEventListener("resize", this.xJ)
      }
      bindMarker(bb) {
        let Lb = this.refs.get(bb);
        return Lb || (Lb = Lb => {
          this.shownFlags.delete(bb), this.shownEdgeDeg.delete(bb), Lb ? this.markers.set(bb, {
            marker: Lb,
            meter: Lb.querySelector(".FortsThawMeterFill"),
            seconds: Lb.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(bb)
        }, this.refs.set(bb, Lb)), Lb
      }
      bindRing(bb) {
        let Lb = this.ringRefs.get(bb);
        return Lb || (Lb = Lb => {
          Lb ? this.rings.set(bb, {
            group: Lb,
            paths: [...Lb.querySelectorAll("path")]
          }) : this.rings.delete(bb)
        }, this.ringRefs.set(bb, Lb)), Lb
      }
      setTopBarBottom(bb) {
        this.topBarBottom = bb
      }
      refreshRootFont() {
        this.rootFontPx = rL()
      }
      frame(bb) {
        const Lb = (50 - bb.screenBandPct.y) / 100 * this.viewport.height,
          Qb = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Lb
          },
          Vb = this.api.checkValid(this.localPlayerId) ? this.api.KJ(this.localPlayerId) : null,
          Hb = performance.now(),
          Sb = this.store.self.frozenEndsAt > Hb;
        this.root && Sb !== this.shownSelfFrozen && (this.shownSelfFrozen = Sb, this.root.classList.toggle("SelfFrozen", Sb)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((bb => {
          let [Lb] = bb;
          return "frozenFriend" === Lb
        })).length));
        let rb = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const fb = (this.touch ? 3 : 2.5) * this.rootFontPx,
          mb = this.store.markers.map(((bb, Lb) => Lb)).sort(((bb, Lb) => {
            var Qb, Yb;
            return (null !== (Qb = HL[this.store.markers[bb][0]]) && void 0 !== Qb ? Qb : 9) - (null !== (Yb = HL[this.store.markers[Lb][0]]) && void 0 !== Yb ? Yb : 9)
          }));
        for (const Ab of mb) {
          const [Lb, mb, Fb, wb, Xb, Gb] = this.store.markers[Ab], Tb = this.markers.get(Ab);
          if (!Tb) continue;
          this.target[0] = mb, this.target[1] = Fb + 3.3, this.target[2] = wb;
          const kb = bb.projectWorldPosToViewport(this.target),
            ib = null !== kb && void 0 !== kb ? kb : bb.projectWorldPosToScreenPos(this.target),
            ab = (0, VL.b)({
              x: ib.x,
              y: ib.y,
              text: kb
            }, Qb, this.viewport),
            lb = !kb || ab.x !== ib.x || ab.y !== ib.y;
          if (lb && this.touch && ab.y > 55 && (ab.x = Math.min(ab.x, 78)), lb) {
            this.spreadOnEdge(ab);
            const bb = Math.round(180 * Math.atan2((ab.y - 50) / 100 * this.viewport.height, (ab.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Ab) !== bb && (this.shownEdgeDeg.set(Ab, bb), Tb.marker.style.setProperty("--edgeDeg", 5 * bb + "deg"))
          }
          lb || this.spreadOnScreen(ab);
          const Nb = !lb && Math.hypot((ab.x - 50) / 100 * this.viewport.width, (ab.y - 50) / 100 * this.viewport.height) < fb;
          if (this.showFlags(Ab, Tb.marker, lb, Nb), (0, YL.d)(Tb.marker, Math.round(100 * ab.x) / 100, Math.round(100 * ab.y) / 100), "frozenFriend" === Lb) {
            const Lb = Vb && !Sb ? Math.hypot(Vb[0] - mb, Vb[2] - wb) : 1 / 0,
              Qb = this.runThaw(Ab, Tb, Lb <= Yb, Xb, Gb, Hb);
            Lb <= Yb && (rb = Math.max(rb, Qb)), this.drawRing(Ab, bb, mb, Fb, wb, Lb)
          }
        }
        this.showBar(rb), this.turnArrow(bb.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.xJ), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(bb, Lb, Qb, Yb, Hb, Sb) {
        let rb = this.thaw.get(bb);
        rb || (rb = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(bb, rb)), Qb && !rb.inRange && (rb.enteredAt = Sb);
        let fb = 0;
        var mb;
        (Hb && (fb = Yb + (Sb - this.store.markersAt) / Vb * 100), Qb && (fb = Math.max(fb, (Sb - rb.enteredAt) / Vb * 100)), fb = Qb || Hb ? Math.min(100, Math.max(fb, rb.shownPct)) : 0, Qb !== rb.inRange && (rb.inRange = Qb, Lb.marker.classList.toggle("InRange", Qb)), Math.round(fb) !== Math.round(rb.shownPct)) && (null === (mb = Lb.meter) || void 0 === mb || mb.style.setProperty("stroke-dashoffset", String(100 - Math.round(fb))));
        rb.shownPct = fb;
        const Ab = fL(fb);
        return Lb.seconds && Ab !== rb.seconds && (rb.seconds = Ab, Lb.seconds.textContent = Ab), fb
      }
      showFlags(bb, Lb, Qb, Yb) {
        const Vb = (Qb ? 1 : 0) | (Yb ? 2 : 0);
        this.shownFlags.get(bb) === Vb && this.shownMarkerEls.get(bb) === Lb || (this.shownFlags.set(bb, Vb), this.shownMarkerEls.set(bb, Lb), Lb.classList.toggle("AtEdge", Qb), Lb.classList.toggle("NearCentre", Yb))
      }
      spreadOnScreen(bb) {
        const {
          width: Lb,
          height: Qb
        } = this.viewport;
        for (let Yb = 0; Yb < 4; Yb++) {
          const Yb = this.screenPlaced.find((Yb => Math.hypot((Yb.x - bb.x) / 100 * Lb, (Yb.y - bb.y) / 100 * Qb) < 52));
          if (!Yb) break;
          const Vb = bb.x >= Yb.x ? 1 : -1;
          bb.x = Math.max(2, Math.min(98, Yb.x + Vb * (60 / Lb) * 100))
        }
        this.screenPlaced.push({
          x: bb.x,
          y: bb.y
        })
      }
      spreadOnEdge(bb) {
        const {
          width: Lb,
          height: Qb
        } = this.viewport, Yb = Math.abs(bb.x - 50) / 100 >= Math.abs(bb.y - 50) / 100 - .001 && (bb.x < 10 || bb.x > 90);
        for (let Vb = 0; Vb < 6; Vb++) {
          if (!this.edgePlaced.some((Yb => Math.hypot((Yb.x - bb.x) / 100 * Lb, (Yb.y - bb.y) / 100 * Qb) < 48))) break;
          Yb ? bb.y = Math.min(90, bb.y + 48 / Qb * 100) : bb.x = Math.min(90, bb.x + 48 / Lb * 100)
        }
        this.edgePlaced.push({
          x: bb.x,
          y: bb.y
        })
      }
      showBar(bb) {
        var Lb;
        if (!this.bar) return;
        const Qb = Math.round(bb);
        if (Qb === this.barShownPct) return;
        const Yb = Qb >= 0;
        if (Yb !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Yb), this.barShownPct = Qb, Qb < 0) return;
        null === (Lb = this.bar.fill) || void 0 === Lb || Lb.style.setProperty("transform", `scaleX(${Qb/100})`);
        const Vb = fL(bb);
        this.bar.seconds && Vb !== this.barSeconds && (this.barSeconds = Vb, this.bar.seconds.textContent = Vb)
      }
      keepThawFor(bb) {
        bb !== this.shownCount && (this.shownCount = bb, this.thaw.clear())
      }
      drawRing(bb, Lb, Qb, Vb, Hb, Sb) {
        var rb;
        const fb = this.rings.get(bb);
        if (!fb) return;
        const mb = Sb <= Yb;
        fb.group.classList.contains("InRange") !== mb && fb.group.classList.toggle("InRange", mb);
        let Ab = "";
        if (Sb <= 24) {
          let bb = !1;
          for (let Sb = 0; Sb <= 40; Sb++) {
            const rb = Sb / 40 * Math.PI * 2;
            this.target[0] = Qb + Math.cos(rb) * Yb, this.target[1] = Vb + .06, this.target[2] = Hb + Math.sin(rb) * Yb;
            const fb = Lb.projectWorldPosToViewport(this.target);
            fb ? (Ab += `${bb?"L":"M"}${fb.x.toFixed(2)} ${fb.y.toFixed(2)}`, bb = !0) : bb = !1
          }
        }
        if ((null === (rb = fb.paths[0]) || void 0 === rb ? void 0 : rb.getAttribute("d")) !== Ab)
          for (const Yb of fb.paths) Yb.setAttribute("d", Ab)
      }
      turnArrow(bb) {
        const [Lb, Qb, Yb] = this.store.frozenBy;
        if (!this.arrow || !Lb || !this.api.checkValid(this.localPlayerId)) return;
        const Vb = this.api.KJ(this.localPlayerId),
          Hb = Math.round(180 * (Math.atan2(Qb - Vb[0], Yb - Vb[2]) - bb) / Math.PI);
        Hb !== this.shownArrowDeg && (this.shownArrowDeg = Hb, this.arrow.style.transform = `rotate(${Hb}deg)`)
      }
    }
    const rL = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      fL = bb => `${Math.max(0,(100-bb)/100*1.5).toFixed(1)}s`,
      mL = "FortsHudActive";
    class AL {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.localPlayerId = Lb, this.store = Qb, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = bb => {
          this.element = bb, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = bb => {
          this.frostElement = bb
        }, document.body.classList.add(mL)
      }
      frame() {
        const bb = this.element;
        if (!bb) return;
        const Lb = performance.now(),
          {
            reloadEndsAt: Qb,
            reloadMs: Yb,
            frozenEndsAt: Vb
          } = this.store.self,
          Hb = Vb > Lb,
          Sb = Math.max(0, Qb - Lb),
          rb = Math.round(48 * (1 - Math.min(1, Sb / Yb))) / 48;
        rb !== this.shownFill && (this.shownFill = rb, bb.style.setProperty("--fortsReload", String(rb)));
        const fb = 0 === Sb;
        fb !== this.shownReady && (fb && !1 === this.shownReady && !Hb && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = fb, bb.classList.toggle("Ready", fb)), Hb !== this.shownFrozen && (this.shownFrozen = Hb, bb.classList.toggle("Frozen", Hb))
      }
      hit(bb) {
        let [, Lb, Qb, Yb] = bb;
        if (this.flash("Chip", 250), Lb) return this.flash("Hit", 450), void this.showTargetFrost(Yb, Yb);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * Qb), this.showTargetFrost(Qb, Yb)
      }
      showTargetFrost(bb, Lb) {
        const Qb = this.frostElement;
        Qb && (Qb.replaceChildren(...Array.from({
          length: Lb
        }, ((Lb, Qb) => {
          const Yb = document.createElement("span");
          return Yb.className = Qb < bb ? "Filled" : "", Yb
        }))), Qb.classList.toggle("Full", bb >= Lb), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: bb,
          frozenEndsAt: Lb
        } = this.store.self, Qb = performance.now();
        bb <= Qb || Lb > Qb || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const bb of this.timers.values()) window.clearTimeout(bb);
        document.body.classList.remove(mL), this.element = null
      }
      flash(bb, Lb) {
        const Qb = this.element;
        Qb && (Qb.classList.remove(bb), Qb.offsetWidth, Qb.classList.add(bb), window.clearTimeout(this.timers.get(bb)), this.timers.set(bb, window.setTimeout((() => {
          Qb.classList.remove(bb)
        }), Lb)))
      }
    }
    var FL = Qb(3524),
      wL = Qb(111);
    const XL = [22, 7, 22],
      GL = [6, 8],
      TL = .35,
      kL = 1 / .6,
      iL = {
        light: 30,
        heavy: 120
      },
      aL = {
        light: 12,
        heavy: 50
      };
    class lL {
      constructor(bb) {
        this.store = bb, this.tier = (0, wL.isMobile)() ? aL : iL, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(bb, Lb) {
        var Qb;
        const Yb = performance.now(),
          Vb = 0 === this.lastMs ? 0 : Math.min(Yb - this.lastMs, 250) / 1e3;
        this.lastMs = Yb;
        const Hb = this.perS();
        if (Hb <= 0 || !bb.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Hb * Vb, Hb / 4);
        const Sb = Math.floor(this.budget);
        if (Sb < 1) return;
        this.budget -= Sb, this.at[0] = Lb[0], this.at[1] = Lb[1] + 10, this.at[2] = Lb[2];
        const rb = null !== (Qb = this.system) && void 0 !== Qb ? Qb : this.create(bb);
        rb.moveTo(this.at, XL), rb.emit(Sb)
      }
      dispose() {
        var bb;
        null === (bb = this.system) || void 0 === bb || bb.dispose(), this.system = null
      }
      perS() {
        const bb = this.store.round.wire;
        return "round" !== bb[0] ? 0 : "blizzard" === bb[5] || "suddenDeath" === bb[5] ? this.tier.heavy : this.tier.light
      }
      create(bb) {
        return this.system = bb.createParticles({
          texture: "square_particle",
          capacity: Math.ceil(this.tier.heavy * GL[1]),
          minLifeTime: GL[0] / kL,
          maxLifeTime: GL[1] / kL,
          minEmitPower: 2 * kL,
          maxEmitPower: 2 * kL * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [TL, -1, TL],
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
          blendMode: FL.g.Standard
        }, {
          pos: this.at,
          half: XL
        }), this.system
      }
    }
    class NL {
      constructor(bb) {
        this.api = bb, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(bb, Lb, Qb) {
        const Yb = document.createElement("div");
        Yb.className = Qb ? "FortsSplat Froze" : "FortsSplat", Yb.hidden = !0;
        for (let Vb = 0; Vb < 8; Vb++) {
          const bb = document.createElement("i");
          bb.style.rotate = 45 * Vb + "deg", Yb.append(bb)
        }
        if (Qb) {
          const bb = document.createElement("b");
          bb.textContent = "FROZEN!", Yb.append(bb)
        }
        this.root.append(Yb), this.splats.push({
          element: Yb,
          victimId: bb,
          feet: Lb,
          until: performance.now() + (Qb ? 800 : 450)
        })
      }
      frame(bb) {
        if (0 === this.splats.length) return;
        const Lb = performance.now();
        this.splats = this.splats.filter((Qb => {
          var Yb;
          if (Lb >= Qb.until) return Qb.element.remove(), !1;
          const Vb = null !== (Yb = this.api.getPositionView(Qb.victimId)) && void 0 !== Yb ? Yb : Qb.feet;
          this.target[0] = Vb[0], this.target[1] = Vb[1] + 1.1, this.target[2] = Vb[2];
          const Hb = bb.projectWorldPosToViewport(this.target);
          return (0, YL.h)(Qb.element, !Hb), Hb && (0, YL.d)(Qb.element, Hb.x, Hb.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const sL = function(bb, Lb, Qb, Yb) {
      let {
        localPlayerId: Vb
      } = Yb;
      const Hb = new Pb;
      let fb = null,
        mb = null,
        Ab = null;
      const Fb = new lL(Hb);
      let wb = null,
        Xb = null;
      return {
        onCreate: bb => {
          wb = bb, fb = new AL(bb, Vb, Hb), mb = new SL(bb, Vb, Hb), Ab = new NL(bb), Xb = (0, rb.J)((0, Sb.createElement)(Ub, {
            store: Hb,
            reticle: fb,
            markers: mb
          }))
        },
        onClose: () => {
          var bb, Lb, Qb, Yb;
          null === (bb = Xb) || void 0 === bb || bb(), null === (Lb = fb) || void 0 === Lb || Lb.dispose(), fb = null, null === (Qb = mb) || void 0 === Qb || Qb.dispose(), mb = null, null === (Yb = Ab) || void 0 === Yb || Yb.dispose(), Ab = null, Fb.dispose(), wb = null
        },
        onAfterRender: (bb, Lb) => {
          var Qb, Yb, Hb;
          null === (Qb = fb) || void 0 === Qb || Qb.frame(), null === (Yb = mb) || void 0 === Yb || Yb.frame(Lb), null === (Hb = Ab) || void 0 === Hb || Hb.frame(Lb), wb && Fb.onAfterRender(wb, wb.getPositionView(Vb))
        },
        onPlayerClick: bb => {
          var Lb;
          bb === Vb && (null === (Lb = fb) || void 0 === Lb || Lb.tapped())
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          switch (bb) {
            case "fortsRound":
              Hb.receiveRound(Lb);
              break;
            case "fortsSelf":
              Hb.receiveSelf(Lb);
              break;
            case "fortsToast":
              Hb.receiveToast(Lb);
              break;
            case "fortsHit": {
              var Qb, Yb;
              const bb = Lb;
              null === (Qb = fb) || void 0 === Qb || Qb.hit(bb), null === (Yb = Ab) || void 0 === Yb || Yb.add(bb[4], [bb[5], bb[6], bb[7]], bb[1]);
              break
            }
            case "fortsFrozenBy":
              Hb.receiveFrozenBy(Lb);
              break;
            case "fortsMarkers":
              Hb.receiveMarkers(Lb);
              break;
            case "fortsBoard":
              Hb.receiveBoard(Lb);
              break;
            case "fortsItem":
              Hb.receiveItem(Lb);
              break;
            case "fortsRoundEnd":
              Hb.receiveRoundEnd(Lb)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);