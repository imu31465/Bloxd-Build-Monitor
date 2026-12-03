export const id = 308;
export const ids = [308];
export const modules = {
  43129: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => iu
    });
    const tU = 2.5,
      aU = 1500,
      gU = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var pU = FU(55),
      nU = FU(3919),
      NU = FU(1331),
      dU = FU.n(NU),
      AU = FU(39947),
      oU = FU(1424),
      WU = FU(1789);

    function KU(UU, uU) {
      (0, pU.useLayoutEffect)((() => {
        if (!uU) return;
        const FU = document.documentElement.classList;
        return FU.add(UU), () => {
          FU.remove(UU)
        }
      }), [UU, uU])
    }
    var xU = FU(39982),
      LU = FU(25);
    const eU = "fortsRoundChanged",
      bU = "fortsSelfChanged",
      qU = "fortsToastChanged",
      CU = "fortsMarkersChanged",
      vU = "fortsRoundEndChanged",
      iU = "fortsFrozenByChanged",
      sU = "fortsItemChanged",
      GU = "fortsBoardChanged";
    class PU {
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
      receiveRound(UU) {
        let uU = "round" === UU[0] && "starting" !== UU[5] ? performance.now() + UU[4] : 0;
        const FU = this.round.endsAt;
        0 !== uU && 0 !== FU && Math.abs(uU - FU) < 1e3 && (uU = FU), this.round = {
          wire: UU,
          endsAt: uU
        }, "round" === UU[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), LU.h.ao(eU, this.round, !0)
      }
      receiveSelf(UU) {
        let [uU, FU, tU, aU, gU, pU, nU] = UU;
        const NU = performance.now(),
          dU = this.self.frozenEndsAt > NU;
        this.self = {
          reloadEndsAt: NU + uU,
          reloadMs: Math.max(1, FU),
          frozenEndsAt: tU > 0 ? NU + tU : 0,
          frozenMs: tU > 0 ? dU ? this.self.frozenMs : tU : 1,
          thawing: aU,
          protectedEndsAt: gU > 0 ? NU + gU : 0,
          frost: pU,
          frostMax: Math.max(1, nU)
        }, LU.h.ao(bU, this.self, !0)
      }
      receiveToast(UU) {
        this.toasts = {
          ...this.toasts,
          [UU[0]]: {
            wire: UU,
            key: ++this.toastKey,
            until: performance.now() + UU[4]
          }
        }, LU.h.ao(qU, this.toasts, !0)
      }
      receiveMarkers(UU) {
        this.markers = UU, this.markersAt = performance.now(), LU.h.ao(CU, this.markers, !0)
      }
      receiveRoundEnd(UU) {
        const uU = "roundEnd" === UU[0] ? performance.now() + UU[6] : 0;
        this.roundEnd = {
          wire: UU,
          key: this.roundEnd.key + 1,
          nextAt: uU
        }, LU.h.ao(vU, this.roundEnd, !0)
      }
      receiveItem(UU) {
        let [uU, FU, tU, aU] = UU;
        this.item = {
          item: uU,
          charges: FU,
          endsAt: performance.now() + tU,
          ms: Math.max(1, aU)
        }, LU.h.ao(sU, this.item, !0)
      }
      receiveBoard(UU) {
        this.board = UU, LU.h.ao(GU, this.board, !0)
      }
      receiveFrozenBy(UU) {
        this.frozenBy = UU, LU.h.ao(iU, this.frozenBy, !0)
      }
    }
    var hU = FU(1548);

    function EU(UU) {
      let {
        className: uU
      } = UU;
      return (0, hU.jsx)("svg", {
        className: uU,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, hU.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((UU => (0, hU.jsxs)("g", {
            transform: `rotate(${UU})`,
            children: [(0, hU.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, hU.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, hU.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, UU)))
        })
      })
    }

    function yU(UU) {
      let {
        className: uU
      } = UU;
      return (0, hU.jsxs)("svg", {
        className: uU,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, hU.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, hU.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, hU.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, hU.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, hU.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, hU.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, hU.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function cU(UU) {
      let {
        className: uU
      } = UU;
      return (0, hU.jsxs)("svg", {
        className: uU,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, hU.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, hU.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, hU.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, hU.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function zU(UU) {
      let {
        className: uU
      } = UU;
      return (0, hU.jsx)("svg", {
        className: uU,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, hU.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const JU = {
      gift: {
        Icon: cU,
        fill: "Gold"
      },
      crate: {
        Icon: function(UU) {
          let {
            className: uU
          } = UU;
          return (0, hU.jsxs)("svg", {
            className: uU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hU.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, hU.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, hU.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, hU.jsx)("rect", {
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
        Icon: function(UU) {
          let {
            className: uU
          } = UU;
          return (0, hU.jsxs)("svg", {
            className: uU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hU.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, hU.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, hU.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, hU.jsx)("path", {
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
        Icon: function(UU) {
          let {
            className: uU
          } = UU;
          return (0, hU.jsxs)("svg", {
            className: uU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hU.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, hU.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, hU.jsx)("path", {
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
        Icon: function(UU) {
          let {
            className: uU
          } = UU;
          return (0, hU.jsxs)("svg", {
            className: uU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hU.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, hU.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, hU.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, hU.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, hU.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, hU.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, hU.jsx)("circle", {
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
        Icon: function(UU) {
          let {
            className: uU
          } = UU;
          return (0, hU.jsxs)("svg", {
            className: uU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hU.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, hU.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, hU.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, hU.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, hU.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, hU.jsx)("circle", {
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
        Icon: function(UU) {
          let {
            className: uU
          } = UU;
          return (0, hU.jsxs)("svg", {
            className: uU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hU.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, hU.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: EU,
        fill: "Ice"
      },
      snowman: {
        Icon: yU,
        fill: "Ice"
      },
      star: {
        Icon: zU,
        fill: "Pine"
      },
      wall: {
        Icon: function(UU) {
          let {
            className: uU
          } = UU;
          return (0, hU.jsxs)("svg", {
            className: uU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, hU.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, hU.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function SU(UU) {
      let {
        icon: uU,
        className: FU
      } = UU;
      if (!uU || !(uU in JU)) return null;
      const {
        Icon: tU,
        fill: aU
      } = JU[uU];
      return (0, hU.jsx)("div", {
        className: `FortsBadge Fill-${aU}${FU?` ${FU}`:""}`,
        children: (0, hU.jsx)(tU, {})
      })
    }
    var ZU = FU(36932);

    function jU(UU) {
      const [uU, FU] = (0, pU.useState)(null);
      return (0, pU.useLayoutEffect)((() => {
        if (!UU) return;
        const uU = [ZU.e, ZU.f].map((UU => document.querySelector(`.${UU}`))).filter((UU => null !== UU)),
          tU = () => {
            const tU = UU.getBoundingClientRect();
            let aU = null;
            for (const UU of uU) {
              const uU = UU.getBoundingClientRect();
              var gU;
              if (uU.width > 0 && tU.left < uU.right + ZU.b && tU.right > uU.left - ZU.b) aU = Math.max(null !== (gU = aU) && void 0 !== gU ? gU : 0, Math.ceil(uU.bottom) + ZU.b / 2)
            }
            FU(aU)
          };
        tU();
        const aU = new ResizeObserver(tU);
        aU.observe(UU);
        for (const UU of uU) aU.observe(UU);
        return window.addEventListener("resize", tU), () => {
          aU.disconnect(), window.removeEventListener("resize", tU)
        }
      }), [UU]), uU
    }
    const QU = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      rU = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function IU(UU) {
      let {
        toast: uU,
        team: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)(), aU = function(UU) {
        const [, uU] = (0, pU.useState)(0);
        return (0, pU.useEffect)((() => {
          const FU = UU ? UU.until - performance.now() : 0;
          if (FU <= 0) return;
          const tU = window.setTimeout((() => {
            uU((UU => UU + 1))
          }), FU);
          return () => {
            window.clearTimeout(tU)
          }
        }), [UU]), null !== UU && UU.until > performance.now()
      }(uU), [gU, nU] = (0, pU.useState)(null), NU = jU(gU), AU = Boolean(aU && uU);
      return KU("FortsStateIntro", AU), AU && uU ? (0, hU.jsxs)("div", {
        ref: nU,
        className: dU()("FortsIntro", `Team-${FU}`),
        style: null === NU ? void 0 : {
          top: NU
        },
        children: [uU.wire[1] && (0, hU.jsx)("div", {
          className: "FortsIntroMap",
          children: uU.wire[1]
        }), (0, hU.jsx)("div", {
          className: "FortsIntroLead",
          children: tU("snowballFortsHud:youreOn")
        }), (0, hU.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === FU ? (0, hU.jsx)(EU, {
            className: "FortsIntroCrest"
          }) : (0, hU.jsx)(yU, {
            className: "FortsIntroCrest"
          }), tU(TU[FU])]
        }), (0, hU.jsx)("div", {
          className: "FortsIntroGoal",
          children: uU.wire[2]
        }), (0, hU.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, hU.jsx)(kU, {
            icon: "snowflake",
            text: tU("snowballFortsHud:stepThrow")
          }), (0, hU.jsx)(kU, {
            icon: "wall",
            text: tU("snowballFortsHud:stepBuild")
          }), (0, hU.jsx)(kU, {
            icon: "snowman",
            text: tU("snowballFortsHud:stepThaw")
          })]
        })]
      }, uU.key) : null
    }

    function kU(UU) {
      let {
        icon: uU,
        text: FU
      } = UU;
      return (0, hU.jsxs)("div", {
        className: "FortsStep",
        children: [(0, hU.jsx)(SU, {
          icon: uU,
          className: "FortsStepBadge"
        }), (0, hU.jsx)("span", {
          children: FU
        })]
      })
    }
    const BU = (0, pU.memo)((function(UU) {
      let {
        store: uU
      } = UU;
      const {
        t: FU
      } = (0, oU.C)(), tU = (0, WU.h)(vU, uU.roundEnd), aU = Math.max(0, Math.ceil((0, xU.g)(tU.nextAt))), gU = "roundEnd" === tU.wire[0];
      if (KU("FortsStateRoundOver", gU), !gU) return null;
      const [, pU, nU, NU, AU, LU, , eU] = tU.wire;
      return (0, hU.jsxs)("div", {
        className: dU()("FortsRoundEnd", `Result-${pU}`, nU && `Winner-${nU}`),
        children: [(0, hU.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, hU.jsx)("div", {
            className: "FortsRibbon",
            children: (0, hU.jsx)("span", {
              children: FU(QU[pU])
            })
          })
        }), nU && (0, hU.jsx)("div", {
          className: "FortsRoundEndSub",
          children: FU("snowballFortsHud:teamWins", {
            team: FU(TU[nU])
          })
        }), (0, hU.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, hU.jsx)(EU, {
            className: "FortsRoundEndCrest Ice"
          }), (0, hU.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, hU.jsx)("i", {
              style: {
                width: NU / AU * 100 + "%"
              }
            }), (0, hU.jsx)("b", {
              style: {
                left: NU / AU * 100 + "%"
              }
            })]
          }), (0, hU.jsx)(yU, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), LU.length > 0 && (0, hU.jsx)("div", {
          className: "FortsAwards",
          children: LU.map((UU => {
            let [uU, tU, aU, gU] = UU;
            return (0, hU.jsxs)("div", {
              className: dU()("FortsAward", `Team-${gU}`),
              children: [(0, hU.jsx)("div", {
                className: "FortsAwardTitle",
                children: FU(rU[uU].title)
              }), (0, hU.jsx)("div", {
                className: dU()("FortsAwardName", {
                  Long: tU.length > 14
                }),
                children: tU
              }), (0, hU.jsx)("div", {
                className: "FortsAwardValue",
                children: FU(rU[uU].count, {
                  count: aU
                })
              })]
            }, uU)
          }))
        }), (0, hU.jsxs)("div", {
          className: "FortsNextRound",
          children: [FU("snowballFortsHud:nextRound", {
            seconds: aU
          }), eU && (0, hU.jsx)("b", {
            children: FU("snowballFortsHud:nextMap", {
              map: eU
            })
          })]
        })]
      }, tU.key)
    }));

    function MU(UU) {
      let {
        store: uU
      } = UU;
      const {
        t: FU
      } = (0, oU.C)(), [tU, aU] = (0, WU.h)(GU, uU.board);
      return tU || 0 !== aU.length ? (0, hU.jsxs)("div", {
        className: "FortsStarBoard",
        children: [tU && (0, hU.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [FU("snowballFortsHud:nextMapLabel"), (0, hU.jsx)("b", {
            children: tU
          })]
        }), aU.length > 0 && (0, hU.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, hU.jsx)(zU, {
            className: "FortsStarBoardIcon"
          }), FU("snowballFortsHud:starBoard")]
        }), aU.map(((UU, uU) => {
          let [FU, tU] = UU;
          return (0, hU.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, hU.jsx)("b", {
              children: uU + 1
            }), (0, hU.jsx)("span", {
              children: FU
            }), (0, hU.jsxs)("em", {
              children: ["\u2b50 ", tU]
            })]
          }, FU)
        })), aU.length > 0 && (0, hU.jsx)("div", {
          className: "FortsStarBoardHint",
          children: FU("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const XU = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      RU = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function fU(UU) {
      let {
        store: uU
      } = UU;
      const {
        t: FU
      } = (0, oU.C)(), tU = (0, WU.h)(sU, uU.item), aU = (0, xU.g)(tU.endsAt);
      if (!tU.item || aU <= 0) return null;
      const pU = gU[tU.item];
      return (0, hU.jsxs)("div", {
        className: dU()("FortsItemChip", `Item-${tU.item}`),
        children: [(0, hU.jsx)(SU, {
          icon: tU.item,
          className: "FortsItemBadge"
        }), (0, hU.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, hU.jsxs)("div", {
            className: "FortsItemName",
            children: [FU(XU[tU.item]), pU > 0 && (0, hU.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: pU
              }, ((UU, uU) => (0, hU.jsx)("i", {
                className: dU()({
                  Spent: uU >= tU.charges
                })
              }, uU)))
            })]
          }), (0, hU.jsx)("div", {
            className: "FortsItemHint",
            children: FU(RU[tU.item])
          }), (0, hU.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, hU.jsx)("i", {
              style: {
                animationDuration: `${tU.ms}ms`,
                animationDelay: `${Math.round(1e3*aU-tU.ms)}ms`
              }
            })
          })]
        })]
      }, `${tU.item}${tU.endsAt}`)
    }
    const lU = (0, pU.forwardRef)((function(UU, uU) {
        let {
          item: FU
        } = UU;
        const {
          t: tU
        } = (0, oU.C)(), {
          Icon: aU,
          fill: gU
        } = JU[FU && FU in JU ? FU : "crate"];
        return (0, hU.jsxs)("div", {
          ref: uU,
          className: "FortsMarker Kind-crate",
          children: [(0, hU.jsx)("div", {
            className: `FortsCrateBadge Fill-${gU}`,
            children: (0, hU.jsx)(aU, {
              className: "FortsMarkerIcon"
            })
          }), (0, hU.jsx)("span", {
            children: tU(FU && FU in XU ? XU[FU] : "snowballFortsHud:grab")
          })]
        })
      })),
      OU = 2 * Math.PI * 15,
      TU = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function HU(UU) {
      let {
        store: uU,
        reticle: FU,
        markers: tU
      } = UU;
      const aU = (0, WU.h)(eU, uU.round),
        gU = (0, WU.h)(bU, uU.self),
        pU = (0, WU.h)(qU, uU.toasts),
        nU = (0, WU.h)(CU, uU.markers),
        NU = (0, WU.h)(iU, uU.frozenBy),
        dU = "roundEnd" === (0, WU.h)(vU, uU.roundEnd).wire[0],
        oU = "round" === aU.wire[0] ? aU.wire[1] : null;
      return (0, hU.jsxs)(hU.Fragment, {
        children: [(0, hU.jsx)(Uu, {
          wire: nU,
          markers: tU
        }), (0, hU.jsx)(DU, {
          self: gU,
          frozenByName: NU[0],
          markers: tU
        }), !dU && (0, hU.jsx)(mU, {
          round: aU,
          markers: tU
        }), (0, hU.jsx)(YU, {
          reticle: FU
        }), (0, hU.jsx)(VU, {
          self: gU
        }), (0, hU.jsx)(Fu, {
          toast: pU.big,
          className: "FortsBig"
        }), oU && (0, hU.jsx)(IU, {
          toast: pU.intro,
          team: oU
        }), (0, hU.jsx)(BU, {
          store: uU
        }), !oU && !dU && (0, hU.jsx)(MU, {
          store: uU
        }), (0, hU.jsxs)(AU.g, {
          children: [(0, hU.jsx)(fU, {
            store: uU
          }), (0, hU.jsx)(Fu, {
            toast: pU.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const mU = (0, pU.memo)((function(UU) {
      let {
        round: uU,
        markers: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)(), [aU, gU] = (0, pU.useState)(null), nU = jU(aU), NU = "round" === uU.wire[0] ? uU.wire[5] : null;
      if ((0, pU.useLayoutEffect)((() => {
          if (!aU) return;
          const UU = aU.querySelector(".FortsClock"),
            uU = () => {
              FU.setTopBarBottom((null !== UU && void 0 !== UU ? UU : aU).getBoundingClientRect().bottom), FU.refreshRootFont()
            };
          uU();
          const tU = new ResizeObserver(uU);
          return tU.observe(aU), UU && tU.observe(UU), () => {
            tU.disconnect(), FU.setTopBarBottom(0)
          }
        }), [aU, nU, NU, FU]), "round" !== uU.wire[0]) return null;
      const [, AU, WU, KU, , xU] = uU.wire, LU = WU / KU * 100;
      return (0, hU.jsxs)("div", {
        ref: gU,
        className: dU()("FortsTopBar", `You-${AU}`, `Phase-${xU}`),
        style: null === nU ? void 0 : {
          top: nU
        },
        children: [(0, hU.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, hU.jsx)(EU, {
            className: "FortsCrestIcon"
          }), (0, hU.jsx)("span", {
            children: tU("snowballFortsHud:ice")
          }), "Ice" === AU && (0, hU.jsx)("em", {
            children: tU("snowballFortsHud:you")
          })]
        }), (0, hU.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, hU.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${LU}%`
            }
          }), (0, hU.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${LU}%`
            }
          }, WU)]
        }), (0, hU.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, hU.jsx)(yU, {
            className: "FortsCrestIcon"
          }), (0, hU.jsx)("span", {
            children: tU("snowballFortsHud:snow")
          }), "Snow" === AU && (0, hU.jsx)("em", {
            children: tU("snowballFortsHud:you")
          })]
        }), (0, hU.jsx)(wU, {
          round: uU
        })]
      })
    }));

    function wU(UU) {
      let {
        round: uU
      } = UU;
      const {
        t: FU
      } = (0, oU.C)(), tU = Math.max(0, Math.ceil((0, xU.g)(uU.endsAt)));
      if ("round" !== uU.wire[0]) return null;
      const aU = uU.wire[5],
        gU = "starting" === aU ? Math.ceil(uU.wire[4] / 1e3) : tU;
      return (0, hU.jsxs)("div", {
        className: dU()("FortsClock", {
          Urgent: "starting" !== aU && tU <= 10
        }),
        children: ["blizzard" === aU && (0, hU.jsx)("span", {
          className: "FortsClockTag",
          children: FU("snowballFortsHud:blizzard")
        }), "suddenDeath" === aU && (0, hU.jsx)("span", {
          className: "FortsClockTag",
          children: FU("snowballFortsHud:suddenDeath")
        }), (0, hU.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(gU / 60), ":", String(gU % 60).padStart(2, "0")]
        })]
      })
    }
    const YU = (0, pU.memo)((function(UU) {
      let {
        reticle: uU
      } = UU;
      return (0, hU.jsxs)("div", {
        className: "FortsReticle",
        ref: uU.bindElement,
        children: [(0, hU.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, hU.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, hU.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: OU
            }
          }), (0, hU.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, hU.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, hU.jsx)(EU, {
          className: "FortsReticleHit"
        }), (0, hU.jsx)("div", {
          className: "FortsReticleFrost",
          ref: uU.bindFrost
        })]
      })
    }));

    function VU(UU) {
      let {
        self: uU
      } = UU;
      const {
        frost: FU,
        frostMax: tU,
        frozenEndsAt: aU
      } = uU;
      return FU <= 0 || 0 !== aU ? null : (0, hU.jsxs)(hU.Fragment, {
        children: [(0, hU.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: FU / tU
          }
        }), (0, hU.jsx)("div", {
          className: dU()("FortsFrostBar", {
            Danger: FU >= tU - 1
          }),
          children: Array.from({
            length: tU
          }, ((UU, uU) => (0, hU.jsx)("span", {
            className: dU()({
              Filled: uU < FU
            })
          }, uU)))
        })]
      })
    }

    function DU(UU) {
      let {
        self: uU,
        frozenByName: FU,
        markers: tU
      } = UU;
      const {
        t: aU
      } = (0, oU.C)(), gU = (0, xU.g)(uU.frozenEndsAt), pU = 0 !== uU.frozenEndsAt && gU > 0, nU = (0, xU.g)(uU.protectedEndsAt) > 0 && 0 !== uU.protectedEndsAt;
      return KU("FortsStateFrozen", pU), pU ? (0, hU.jsxs)("div", {
        className: dU()("FortsFrozen", {
          Thawing: uU.thawing
        }),
        children: [(0, hU.jsx)("div", {
          className: "FortsFrost"
        }), (0, hU.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, hU.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, hU.jsx)(EU, {
              className: "FortsFrozenIcon"
            }), aU("snowballFortsHud:frozen")]
          }), FU && (0, hU.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, hU.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: tU.bindArrow,
              children: "\u25b2"
            }), aU("snowballFortsHud:frozenBy", {
              name: FU
            })]
          }), (0, hU.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, hU.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, hU.jsx)("i", {
                style: {
                  animationDuration: `${uU.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*gU-uU.frozenMs)}ms`
                }
              }, uU.frozenEndsAt)
            }), (0, hU.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(gU)
            })]
          }), (0, hU.jsx)("div", {
            className: "FortsFrozenHint",
            children: uU.thawing ? aU("snowballFortsHud:thawing") : aU("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : nU ? (0, hU.jsx)("div", {
        className: "FortsSafe",
        children: aU("snowballFortsHud:safe")
      }) : null
    }
    const Uu = (0, pU.memo)((function(UU) {
        let {
          wire: uU,
          markers: FU
        } = UU;
        const {
          t: tU
        } = (0, oU.C)();
        return (0, hU.jsxs)("div", {
          ref: FU.bindRoot,
          className: "FortsMarkers",
          children: [(0, hU.jsxs)("div", {
            ref: FU.bindThawBar,
            className: "FortsThawBar",
            children: [(0, hU.jsx)("span", {
              children: tU("snowballFortsHud:thawingFriend")
            }), (0, hU.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, hU.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, hU.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, hU.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: uU.map(((UU, uU) => {
              let [tU] = UU;
              return "frozenFriend" === tU ? (0, hU.jsxs)("g", {
                ref: FU.bindRing(uU),
                children: [(0, hU.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, hU.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${tU}${uU}`) : null
            }))
          }), uU.map(((UU, uU) => {
            let [aU, , , , gU, , pU] = UU;
            return "streak" === aU ? (0, hU.jsxs)("div", {
              ref: FU.bindMarker(uU),
              className: "FortsMarker Kind-streak",
              children: [(0, hU.jsx)(zU, {
                className: "FortsMarkerIcon"
              }), (0, hU.jsx)("span", {
                children: tU("snowballFortsHud:streak", {
                  count: gU
                })
              })]
            }, `${aU}${uU}`) : "crate" === aU ? (0, hU.jsx)(lU, {
              ref: FU.bindMarker(uU),
              item: null !== pU && void 0 !== pU ? pU : ""
            }, `${aU}${uU}`) : "present" === aU ? (0, hU.jsxs)("div", {
              ref: FU.bindMarker(uU),
              className: "FortsMarker Kind-present",
              children: [(0, hU.jsx)(cU, {
                className: "FortsMarkerIcon"
              }), (0, hU.jsx)("span", {
                children: tU("snowballFortsHud:grab")
              })]
            }, `${aU}${uU}`) : (0, hU.jsxs)("div", {
              ref: FU.bindMarker(uU),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, hU.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, hU.jsx)(EU, {
                  className: "FortsMarkerIcon"
                }), (0, hU.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, hU.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, hU.jsx)("span", {
                className: "FortsThawOut",
                children: tU("snowballFortsHud:thaw")
              }), (0, hU.jsx)("span", {
                className: "FortsThawBlocked",
                children: tU("snowballFortsHud:thawBlocked")
              }), (0, hU.jsxs)("span", {
                className: "FortsThawIn",
                children: [tU("snowballFortsHud:thawStay"), " ", (0, hU.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${aU}${uU}`)
          }))]
        })
      })),
      uu = 180;

    function Fu(UU) {
      let {
        toast: uU,
        className: FU
      } = UU;
      const tU = function(UU) {
        const [, uU] = (0, pU.useState)(0);
        (0, pU.useEffect)((() => {
          if (!UU) return;
          const FU = [UU.until, UU.until + uu].map((UU => window.setTimeout((() => {
            uU((UU => UU + 1))
          }), Math.max(0, UU - performance.now()))));
          return () => {
            for (const UU of FU) window.clearTimeout(UU)
          }
        }), [UU]);
        const FU = performance.now();
        if (!UU || FU >= UU.until + uu) return "hidden";
        return FU >= UU.until ? "leaving" : "shown"
      }(uU);
      if ("hidden" === tU || !uU) return null;
      const [, aU, gU, nU, , NU] = uU.wire, AU = (0, hU.jsxs)("div", {
        className: dU()(FU, `Tone-${nU}`, {
          Leaving: "leaving" === tU,
          HasIcon: !!NU
        }),
        children: [(0, hU.jsx)(SU, {
          icon: NU,
          className: `${FU}Badge`
        }), (0, hU.jsxs)("div", {
          className: `${FU}Text`,
          children: [(0, hU.jsx)("div", {
            className: `${FU}Title`,
            children: aU
          }), gU && (0, hU.jsx)("div", {
            className: `${FU}Detail`,
            children: gU
          })]
        })]
      }, uU.key);
      return "FortsPlate" === FU ? (0, hU.jsx)("div", {
        className: dU()("FortsPlateWrap", {
          Leaving: "leaving" === tU
        }),
        children: AU
      }, uU.key) : AU
    }
    var tu = FU(41820),
      au = FU(41887);
    const gu = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class pu {
      constructor(UU, uU, FU) {
        this.api = UU, this.localPlayerId = uU, this.store = FU, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = nu(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = UU => {
          this.bar = UU ? {
            root: UU,
            fill: UU.querySelector(".FortsThawBarFill"),
            seconds: UU.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = UU => {
          this.root = UU, this.shownSelfFrozen = !1
        }, this.bindArrow = UU => {
          this.arrow = UU, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.eC = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = nu()
        }, window.addEventListener("resize", this.eC)
      }
      bindMarker(UU) {
        let uU = this.refs.get(UU);
        return uU || (uU = uU => {
          this.shownFlags.delete(UU), this.shownEdgeDeg.delete(UU), uU ? this.markers.set(UU, {
            marker: uU,
            meter: uU.querySelector(".FortsThawMeterFill"),
            seconds: uU.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(UU)
        }, this.refs.set(UU, uU)), uU
      }
      bindRing(UU) {
        let uU = this.ringRefs.get(UU);
        return uU || (uU = uU => {
          uU ? this.rings.set(UU, {
            group: uU,
            paths: [...uU.querySelectorAll("path")]
          }) : this.rings.delete(UU)
        }, this.ringRefs.set(UU, uU)), uU
      }
      setTopBarBottom(UU) {
        this.topBarBottom = UU
      }
      refreshRootFont() {
        this.rootFontPx = nu()
      }
      frame(UU) {
        const uU = (50 - UU.screenBandPct.y) / 100 * this.viewport.height,
          FU = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + uU
          },
          aU = this.api.checkValid(this.localPlayerId) ? this.api.mC(this.localPlayerId) : null,
          gU = performance.now(),
          pU = this.store.self.frozenEndsAt > gU;
        this.root && pU !== this.shownSelfFrozen && (this.shownSelfFrozen = pU, this.root.classList.toggle("SelfFrozen", pU)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((UU => {
          let [uU] = UU;
          return "frozenFriend" === uU
        })).length));
        let nU = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const NU = (this.touch ? 3 : 2.5) * this.rootFontPx,
          dU = this.store.markers.map(((UU, uU) => uU)).sort(((UU, uU) => {
            var FU, tU;
            return (null !== (FU = gu[this.store.markers[UU][0]]) && void 0 !== FU ? FU : 9) - (null !== (tU = gu[this.store.markers[uU][0]]) && void 0 !== tU ? tU : 9)
          }));
        for (const AU of dU) {
          const [uU, dU, oU, WU, KU, xU] = this.store.markers[AU], LU = this.markers.get(AU);
          if (!LU) continue;
          this.target[0] = dU, this.target[1] = oU + 3.3, this.target[2] = WU;
          const eU = UU.projectWorldPosToViewport(this.target),
            bU = null !== eU && void 0 !== eU ? eU : UU.projectWorldPosToScreenPos(this.target),
            qU = (0, au.e)({
              x: bU.x,
              y: bU.y,
              text: eU
            }, FU, this.viewport),
            CU = !eU || qU.x !== bU.x || qU.y !== bU.y;
          if (CU && this.touch && qU.y > 55 && (qU.x = Math.min(qU.x, 78)), CU) {
            this.spreadOnEdge(qU);
            const UU = Math.round(180 * Math.atan2((qU.y - 50) / 100 * this.viewport.height, (qU.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(AU) !== UU && (this.shownEdgeDeg.set(AU, UU), LU.marker.style.setProperty("--edgeDeg", 5 * UU + "deg"))
          }
          CU || this.spreadOnScreen(qU);
          const vU = !CU && Math.hypot((qU.x - 50) / 100 * this.viewport.width, (qU.y - 50) / 100 * this.viewport.height) < NU;
          if (this.showFlags(AU, LU.marker, CU, vU), (0, tu.e)(LU.marker, Math.round(100 * qU.x) / 100, Math.round(100 * qU.y) / 100), "frozenFriend" === uU) {
            const uU = aU && !pU ? Math.hypot(aU[0] - dU, aU[2] - WU) : 1 / 0,
              FU = this.runThaw(AU, LU, uU <= tU, KU, xU, gU);
            uU <= tU && (nU = Math.max(nU, FU)), this.drawRing(AU, UU, dU, oU, WU, uU)
          }
        }
        this.showBar(nU), this.turnArrow(UU.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.eC), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(UU, uU, FU, tU, gU, pU) {
        let nU = this.thaw.get(UU);
        nU || (nU = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(UU, nU)), FU && !nU.inRange && (nU.enteredAt = pU);
        let NU = 0;
        var dU;
        (gU && (NU = tU + (pU - this.store.markersAt) / aU * 100), FU && (NU = Math.max(NU, (pU - nU.enteredAt) / aU * 100)), NU = FU || gU ? Math.min(100, Math.max(NU, nU.shownPct)) : 0, FU !== nU.inRange && (nU.inRange = FU, uU.marker.classList.toggle("InRange", FU)), Math.round(NU) !== Math.round(nU.shownPct)) && (null === (dU = uU.meter) || void 0 === dU || dU.style.setProperty("stroke-dashoffset", String(100 - Math.round(NU))));
        nU.shownPct = NU;
        const AU = Nu(NU);
        return uU.seconds && AU !== nU.seconds && (nU.seconds = AU, uU.seconds.textContent = AU), NU
      }
      showFlags(UU, uU, FU, tU) {
        const aU = (FU ? 1 : 0) | (tU ? 2 : 0);
        this.shownFlags.get(UU) === aU && this.shownMarkerEls.get(UU) === uU || (this.shownFlags.set(UU, aU), this.shownMarkerEls.set(UU, uU), uU.classList.toggle("AtEdge", FU), uU.classList.toggle("NearCentre", tU))
      }
      spreadOnScreen(UU) {
        const {
          width: uU,
          height: FU
        } = this.viewport;
        for (let tU = 0; tU < 4; tU++) {
          const tU = this.screenPlaced.find((tU => Math.hypot((tU.x - UU.x) / 100 * uU, (tU.y - UU.y) / 100 * FU) < 52));
          if (!tU) break;
          const aU = UU.x >= tU.x ? 1 : -1;
          UU.x = Math.max(2, Math.min(98, tU.x + aU * (60 / uU) * 100))
        }
        this.screenPlaced.push({
          x: UU.x,
          y: UU.y
        })
      }
      spreadOnEdge(UU) {
        const {
          width: uU,
          height: FU
        } = this.viewport, tU = Math.abs(UU.x - 50) / 100 >= Math.abs(UU.y - 50) / 100 - .001 && (UU.x < 10 || UU.x > 90);
        for (let aU = 0; aU < 6; aU++) {
          if (!this.edgePlaced.some((tU => Math.hypot((tU.x - UU.x) / 100 * uU, (tU.y - UU.y) / 100 * FU) < 48))) break;
          tU ? UU.y = Math.min(90, UU.y + 48 / FU * 100) : UU.x = Math.min(90, UU.x + 48 / uU * 100)
        }
        this.edgePlaced.push({
          x: UU.x,
          y: UU.y
        })
      }
      showBar(UU) {
        var uU;
        if (!this.bar) return;
        const FU = Math.round(UU);
        if (FU === this.barShownPct) return;
        const tU = FU >= 0;
        if (tU !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", tU), this.barShownPct = FU, FU < 0) return;
        null === (uU = this.bar.fill) || void 0 === uU || uU.style.setProperty("transform", `scaleX(${FU/100})`);
        const aU = Nu(UU);
        this.bar.seconds && aU !== this.barSeconds && (this.barSeconds = aU, this.bar.seconds.textContent = aU)
      }
      keepThawFor(UU) {
        UU !== this.shownCount && (this.shownCount = UU, this.thaw.clear())
      }
      drawRing(UU, uU, FU, aU, gU, pU) {
        var nU;
        const NU = this.rings.get(UU);
        if (!NU) return;
        const dU = pU <= tU;
        NU.group.classList.contains("InRange") !== dU && NU.group.classList.toggle("InRange", dU);
        let AU = "";
        if (pU <= 24) {
          let UU = !1;
          for (let pU = 0; pU <= 40; pU++) {
            const nU = pU / 40 * Math.PI * 2;
            this.target[0] = FU + Math.cos(nU) * tU, this.target[1] = aU + .06, this.target[2] = gU + Math.sin(nU) * tU;
            const NU = uU.projectWorldPosToViewport(this.target);
            NU ? (AU += `${UU?"L":"M"}${NU.x.toFixed(2)} ${NU.y.toFixed(2)}`, UU = !0) : UU = !1
          }
        }
        if ((null === (nU = NU.paths[0]) || void 0 === nU ? void 0 : nU.getAttribute("d")) !== AU)
          for (const tU of NU.paths) tU.setAttribute("d", AU)
      }
      turnArrow(UU) {
        const [uU, FU, tU] = this.store.frozenBy;
        if (!this.arrow || !uU || !this.api.checkValid(this.localPlayerId)) return;
        const aU = this.api.mC(this.localPlayerId),
          gU = Math.round(180 * (Math.atan2(FU - aU[0], tU - aU[2]) - UU) / Math.PI);
        gU !== this.shownArrowDeg && (this.shownArrowDeg = gU, this.arrow.style.transform = `rotate(${gU}deg)`)
      }
    }
    const nu = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Nu = UU => `${Math.max(0,(100-UU)/100*1.5).toFixed(1)}s`,
      du = "FortsHudActive";
    class Au {
      constructor(UU, uU, FU) {
        this.api = UU, this.localPlayerId = uU, this.store = FU, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = UU => {
          this.element = UU, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = UU => {
          this.frostElement = UU
        }, document.body.classList.add(du)
      }
      frame() {
        const UU = this.element;
        if (!UU) return;
        const uU = performance.now(),
          {
            reloadEndsAt: FU,
            reloadMs: tU,
            frozenEndsAt: aU
          } = this.store.self,
          gU = aU > uU,
          pU = Math.max(0, FU - uU),
          nU = Math.round(48 * (1 - Math.min(1, pU / tU))) / 48;
        nU !== this.shownFill && (this.shownFill = nU, UU.style.setProperty("--fortsReload", String(nU)));
        const NU = 0 === pU;
        NU !== this.shownReady && (NU && !1 === this.shownReady && !gU && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = NU, UU.classList.toggle("Ready", NU)), gU !== this.shownFrozen && (this.shownFrozen = gU, UU.classList.toggle("Frozen", gU))
      }
      hit(UU) {
        let [, uU, FU, tU] = UU;
        if (this.flash("Chip", 250), uU) return this.flash("Hit", 450), void this.showTargetFrost(tU, tU);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * FU), this.showTargetFrost(FU, tU)
      }
      showTargetFrost(UU, uU) {
        const FU = this.frostElement;
        FU && (FU.replaceChildren(...Array.from({
          length: uU
        }, ((uU, FU) => {
          const tU = document.createElement("span");
          return tU.className = FU < UU ? "Filled" : "", tU
        }))), FU.classList.toggle("Full", UU >= uU), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: UU,
          frozenEndsAt: uU
        } = this.store.self, FU = performance.now();
        UU <= FU || uU > FU || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const UU of this.timers.values()) window.clearTimeout(UU);
        document.body.classList.remove(du), this.element = null
      }
      flash(UU, uU) {
        const FU = this.element;
        FU && (FU.classList.remove(UU), FU.offsetWidth, FU.classList.add(UU), window.clearTimeout(this.timers.get(UU)), this.timers.set(UU, window.setTimeout((() => {
          FU.classList.remove(UU)
        }), uU)))
      }
    }
    var ou = FU(3436),
      Wu = FU(101);
    const Ku = [22, 7, 22],
      xu = [6, 8],
      Lu = .35,
      eu = 1 / .6,
      bu = {
        light: 30,
        heavy: 120
      },
      qu = {
        light: 12,
        heavy: 50
      };
    class Cu {
      constructor(UU) {
        this.store = UU, this.tier = (0, Wu.isMobile)() ? qu : bu, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(UU, uU) {
        var FU;
        const tU = performance.now(),
          aU = 0 === this.lastMs ? 0 : Math.min(tU - this.lastMs, 250) / 1e3;
        this.lastMs = tU;
        const gU = this.perS();
        if (gU <= 0 || !UU.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + gU * aU, gU / 4);
        const pU = Math.floor(this.budget);
        if (pU < 1) return;
        this.budget -= pU, this.at[0] = uU[0], this.at[1] = uU[1] + 10, this.at[2] = uU[2];
        const nU = null !== (FU = this.system) && void 0 !== FU ? FU : this.create(UU);
        nU.moveTo(this.at, Ku), nU.emit(pU)
      }
      dispose() {
        var UU;
        null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
      }
      perS() {
        const UU = this.store.round.wire;
        return "round" !== UU[0] ? 0 : "blizzard" === UU[5] || "suddenDeath" === UU[5] ? this.tier.heavy : this.tier.light
      }
      create(UU) {
        return this.system = UU.createParticles({
          texture: "square_particle",
          capacity: Math.ceil(this.tier.heavy * xu[1]),
          minLifeTime: xu[0] / eu,
          maxLifeTime: xu[1] / eu,
          minEmitPower: 2 * eu,
          maxEmitPower: 2 * eu * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [Lu, -1, Lu],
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
          blendMode: ou.g.Standard
        }, {
          pos: this.at,
          half: Ku
        }), this.system
      }
    }
    class vu {
      constructor(UU) {
        this.api = UU, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(UU, uU, FU) {
        const tU = document.createElement("div");
        tU.className = FU ? "FortsSplat Froze" : "FortsSplat", tU.hidden = !0;
        for (let aU = 0; aU < 8; aU++) {
          const UU = document.createElement("i");
          UU.style.rotate = 45 * aU + "deg", tU.append(UU)
        }
        if (FU) {
          const UU = document.createElement("b");
          UU.textContent = "FROZEN!", tU.append(UU)
        }
        this.root.append(tU), this.splats.push({
          element: tU,
          victimId: UU,
          feet: uU,
          until: performance.now() + (FU ? 800 : 450)
        })
      }
      frame(UU) {
        if (0 === this.splats.length) return;
        const uU = performance.now();
        this.splats = this.splats.filter((FU => {
          var tU;
          if (uU >= FU.until) return FU.element.remove(), !1;
          const aU = null !== (tU = this.api.getPositionView(FU.victimId)) && void 0 !== tU ? tU : FU.feet;
          this.target[0] = aU[0], this.target[1] = aU[1] + 1.1, this.target[2] = aU[2];
          const gU = UU.projectWorldPosToViewport(this.target);
          return (0, tu.i)(FU.element, !gU), gU && (0, tu.e)(FU.element, gU.x, gU.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const iu = function(UU, uU, FU, tU) {
      let {
        localPlayerId: aU
      } = tU;
      const gU = new PU;
      let NU = null,
        dU = null,
        AU = null;
      const oU = new Cu(gU);
      let WU = null,
        KU = null;
      return {
        onCreate: UU => {
          WU = UU, NU = new Au(UU, aU, gU), dU = new pu(UU, aU, gU), AU = new vu(UU), KU = (0, nU.O)((0, pU.createElement)(HU, {
            store: gU,
            reticle: NU,
            markers: dU
          }))
        },
        onClose: () => {
          var UU, uU, FU, tU;
          null === (UU = KU) || void 0 === UU || UU(), null === (uU = NU) || void 0 === uU || uU.dispose(), NU = null, null === (FU = dU) || void 0 === FU || FU.dispose(), dU = null, null === (tU = AU) || void 0 === tU || tU.dispose(), AU = null, oU.dispose(), WU = null
        },
        onAfterRender: (UU, uU) => {
          var FU, tU, gU;
          null === (FU = NU) || void 0 === FU || FU.frame(), null === (tU = dU) || void 0 === tU || tU.frame(uU), null === (gU = AU) || void 0 === gU || gU.frame(uU), WU && oU.onAfterRender(WU, WU.getPositionView(aU))
        },
        onPlayerClick: UU => {
          var uU;
          UU === aU && (null === (uU = NU) || void 0 === uU || uU.tapped())
        },
        onReceivedMessageFromServer: (UU, uU) => {
          switch (UU) {
            case "fortsRound":
              gU.receiveRound(uU);
              break;
            case "fortsSelf":
              gU.receiveSelf(uU);
              break;
            case "fortsToast":
              gU.receiveToast(uU);
              break;
            case "fortsHit": {
              var FU, tU;
              const UU = uU;
              null === (FU = NU) || void 0 === FU || FU.hit(UU), null === (tU = AU) || void 0 === tU || tU.add(UU[4], [UU[5], UU[6], UU[7]], UU[1]);
              break
            }
            case "fortsFrozenBy":
              gU.receiveFrozenBy(uU);
              break;
            case "fortsMarkers":
              gU.receiveMarkers(uU);
              break;
            case "fortsBoard":
              gU.receiveBoard(uU);
              break;
            case "fortsItem":
              gU.receiveItem(uU);
              break;
            case "fortsRoundEnd":
              gU.receiveRoundEnd(uU)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);