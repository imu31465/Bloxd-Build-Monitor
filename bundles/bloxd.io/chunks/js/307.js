export const id = 307;
export const ids = [307];
export const modules = {
  42728: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => so
    });
    const qU = 2.5,
      RU = 1500,
      DU = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var VU = yU(68),
      kU = yU(3796),
      MU = yU(1350),
      ZU = yU.n(MU),
      nU = yU(39550),
      TU = yU(1440),
      hU = yU(1793);

    function PU(UU, oU) {
      (0, VU.useLayoutEffect)((() => {
        if (!oU) return;
        const yU = document.documentElement.classList;
        return yU.add(UU), () => {
          yU.remove(UU)
        }
      }), [UU, oU])
    }
    var pU = yU(39579),
      mU = yU(28);
    const CU = "fortsRoundChanged",
      wU = "fortsSelfChanged",
      KU = "fortsToastChanged",
      FU = "fortsMarkersChanged",
      eU = "fortsRoundEndChanged",
      lU = "fortsFrozenByChanged",
      sU = "fortsItemChanged",
      rU = "fortsBoardChanged";
    class aU {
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
        let oU = "round" === UU[0] && "starting" !== UU[5] ? performance.now() + UU[4] : 0;
        const yU = this.round.endsAt;
        0 !== oU && 0 !== yU && Math.abs(oU - yU) < 1e3 && (oU = yU), this.round = {
          wire: UU,
          endsAt: oU
        }, "round" === UU[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), mU.m.MT(CU, this.round, !0)
      }
      receiveSelf(UU) {
        let [oU, yU, qU, RU, DU, VU, kU] = UU;
        const MU = performance.now(),
          ZU = this.self.frozenEndsAt > MU;
        this.self = {
          reloadEndsAt: MU + oU,
          reloadMs: Math.max(1, yU),
          frozenEndsAt: qU > 0 ? MU + qU : 0,
          frozenMs: qU > 0 ? ZU ? this.self.frozenMs : qU : 1,
          thawing: RU,
          protectedEndsAt: DU > 0 ? MU + DU : 0,
          frost: VU,
          frostMax: Math.max(1, kU)
        }, mU.m.MT(wU, this.self, !0)
      }
      receiveToast(UU) {
        this.toasts = {
          ...this.toasts,
          [UU[0]]: {
            wire: UU,
            key: ++this.toastKey,
            until: performance.now() + UU[4]
          }
        }, mU.m.MT(KU, this.toasts, !0)
      }
      receiveMarkers(UU) {
        this.markers = UU, this.markersAt = performance.now(), mU.m.MT(FU, this.markers, !0)
      }
      receiveRoundEnd(UU) {
        const oU = "roundEnd" === UU[0] ? performance.now() + UU[6] : 0;
        this.roundEnd = {
          wire: UU,
          key: this.roundEnd.key + 1,
          nextAt: oU
        }, mU.m.MT(eU, this.roundEnd, !0)
      }
      receiveItem(UU) {
        let [oU, yU, qU, RU] = UU;
        this.item = {
          item: oU,
          charges: yU,
          endsAt: performance.now() + qU,
          ms: Math.max(1, RU)
        }, mU.m.MT(sU, this.item, !0)
      }
      receiveBoard(UU) {
        this.board = UU, mU.m.MT(rU, this.board, !0)
      }
      receiveFrozenBy(UU) {
        this.frozenBy = UU, mU.m.MT(lU, this.frozenBy, !0)
      }
    }
    var OU = yU(1548);

    function JU(UU) {
      let {
        className: oU
      } = UU;
      return (0, OU.jsx)("svg", {
        className: oU,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, OU.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((UU => (0, OU.jsxs)("g", {
            transform: `rotate(${UU})`,
            children: [(0, OU.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, OU.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, OU.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, UU)))
        })
      })
    }

    function GU(UU) {
      let {
        className: oU
      } = UU;
      return (0, OU.jsxs)("svg", {
        className: oU,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, OU.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, OU.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, OU.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, OU.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, OU.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, OU.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, OU.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function YU(UU) {
      let {
        className: oU
      } = UU;
      return (0, OU.jsxs)("svg", {
        className: oU,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, OU.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, OU.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, OU.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, OU.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function QU(UU) {
      let {
        className: oU
      } = UU;
      return (0, OU.jsx)("svg", {
        className: oU,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, OU.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const AU = {
      gift: {
        Icon: YU,
        fill: "Gold"
      },
      crate: {
        Icon: function(UU) {
          let {
            className: oU
          } = UU;
          return (0, OU.jsxs)("svg", {
            className: oU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OU.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, OU.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, OU.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, OU.jsx)("rect", {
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
            className: oU
          } = UU;
          return (0, OU.jsxs)("svg", {
            className: oU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OU.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, OU.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, OU.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, OU.jsx)("path", {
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
            className: oU
          } = UU;
          return (0, OU.jsxs)("svg", {
            className: oU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OU.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, OU.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, OU.jsx)("path", {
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
            className: oU
          } = UU;
          return (0, OU.jsxs)("svg", {
            className: oU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OU.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, OU.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, OU.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, OU.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, OU.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, OU.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, OU.jsx)("circle", {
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
            className: oU
          } = UU;
          return (0, OU.jsxs)("svg", {
            className: oU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OU.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, OU.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, OU.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, OU.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, OU.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, OU.jsx)("circle", {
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
            className: oU
          } = UU;
          return (0, OU.jsxs)("svg", {
            className: oU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OU.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, OU.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: JU,
        fill: "Ice"
      },
      snowman: {
        Icon: GU,
        fill: "Ice"
      },
      star: {
        Icon: QU,
        fill: "Pine"
      },
      wall: {
        Icon: function(UU) {
          let {
            className: oU
          } = UU;
          return (0, OU.jsxs)("svg", {
            className: oU,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OU.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, OU.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function HU(UU) {
      let {
        icon: oU,
        className: yU
      } = UU;
      if (!oU || !(oU in AU)) return null;
      const {
        Icon: qU,
        fill: RU
      } = AU[oU];
      return (0, OU.jsx)("div", {
        className: `FortsBadge Fill-${RU}${yU?` ${yU}`:""}`,
        children: (0, OU.jsx)(qU, {})
      })
    }
    var bU = yU(36608);

    function xU(UU) {
      const [oU, yU] = (0, VU.useState)(null);
      return (0, VU.useLayoutEffect)((() => {
        if (!UU) return;
        const oU = [bU.e, bU.h].map((UU => document.querySelector(`.${UU}`))).filter((UU => null !== UU)),
          qU = () => {
            const qU = UU.getBoundingClientRect();
            let RU = null;
            for (const UU of oU) {
              const oU = UU.getBoundingClientRect();
              var DU;
              if (oU.width > 0 && qU.left < oU.right + bU.d && qU.right > oU.left - bU.d) RU = Math.max(null !== (DU = RU) && void 0 !== DU ? DU : 0, Math.ceil(oU.bottom) + bU.d / 2)
            }
            yU(RU)
          };
        qU();
        const RU = new ResizeObserver(qU);
        RU.observe(UU);
        for (const UU of oU) RU.observe(UU);
        return window.addEventListener("resize", qU), () => {
          RU.disconnect(), window.removeEventListener("resize", qU)
        }
      }), [UU]), oU
    }
    const NU = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      zU = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function vU(UU) {
      let {
        toast: oU,
        team: yU
      } = UU;
      const {
        t: qU
      } = (0, TU.J)(), RU = function(UU) {
        const [, oU] = (0, VU.useState)(0);
        return (0, VU.useEffect)((() => {
          const yU = UU ? UU.until - performance.now() : 0;
          if (yU <= 0) return;
          const qU = window.setTimeout((() => {
            oU((UU => UU + 1))
          }), yU);
          return () => {
            window.clearTimeout(qU)
          }
        }), [UU]), null !== UU && UU.until > performance.now()
      }(oU), [DU, kU] = (0, VU.useState)(null), MU = xU(DU), nU = Boolean(RU && oU);
      return PU("FortsStateIntro", nU), nU && oU ? (0, OU.jsxs)("div", {
        ref: kU,
        className: ZU()("FortsIntro", `Team-${yU}`),
        style: null === MU ? void 0 : {
          top: MU
        },
        children: [oU.wire[1] && (0, OU.jsx)("div", {
          className: "FortsIntroMap",
          children: oU.wire[1]
        }), (0, OU.jsx)("div", {
          className: "FortsIntroLead",
          children: qU("snowballFortsHud:youreOn")
        }), (0, OU.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === yU ? (0, OU.jsx)(JU, {
            className: "FortsIntroCrest"
          }) : (0, OU.jsx)(GU, {
            className: "FortsIntroCrest"
          }), qU(uU[yU])]
        }), (0, OU.jsx)("div", {
          className: "FortsIntroGoal",
          children: oU.wire[2]
        }), (0, OU.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, OU.jsx)(tU, {
            icon: "snowflake",
            text: qU("snowballFortsHud:stepThrow")
          }), (0, OU.jsx)(tU, {
            icon: "wall",
            text: qU("snowballFortsHud:stepBuild")
          }), (0, OU.jsx)(tU, {
            icon: "snowman",
            text: qU("snowballFortsHud:stepThaw")
          })]
        })]
      }, oU.key) : null
    }

    function tU(UU) {
      let {
        icon: oU,
        text: yU
      } = UU;
      return (0, OU.jsxs)("div", {
        className: "FortsStep",
        children: [(0, OU.jsx)(HU, {
          icon: oU,
          className: "FortsStepBadge"
        }), (0, OU.jsx)("span", {
          children: yU
        })]
      })
    }
    const gU = (0, VU.memo)((function(UU) {
      let {
        store: oU
      } = UU;
      const {
        t: yU
      } = (0, TU.J)(), qU = (0, hU.l)(eU, oU.roundEnd), RU = Math.max(0, Math.ceil((0, pU.i)(qU.nextAt))), DU = "roundEnd" === qU.wire[0];
      if (PU("FortsStateRoundOver", DU), !DU) return null;
      const [, VU, kU, MU, nU, mU, , CU] = qU.wire;
      return (0, OU.jsxs)("div", {
        className: ZU()("FortsRoundEnd", `Result-${VU}`, kU && `Winner-${kU}`),
        children: [(0, OU.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, OU.jsx)("div", {
            className: "FortsRibbon",
            children: (0, OU.jsx)("span", {
              children: yU(NU[VU])
            })
          })
        }), kU && (0, OU.jsx)("div", {
          className: "FortsRoundEndSub",
          children: yU("snowballFortsHud:teamWins", {
            team: yU(uU[kU])
          })
        }), (0, OU.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, OU.jsx)(JU, {
            className: "FortsRoundEndCrest Ice"
          }), (0, OU.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, OU.jsx)("i", {
              style: {
                width: MU / nU * 100 + "%"
              }
            }), (0, OU.jsx)("b", {
              style: {
                left: MU / nU * 100 + "%"
              }
            })]
          }), (0, OU.jsx)(GU, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), mU.length > 0 && (0, OU.jsx)("div", {
          className: "FortsAwards",
          children: mU.map((UU => {
            let [oU, qU, RU, DU] = UU;
            return (0, OU.jsxs)("div", {
              className: ZU()("FortsAward", `Team-${DU}`),
              children: [(0, OU.jsx)("div", {
                className: "FortsAwardTitle",
                children: yU(zU[oU].title)
              }), (0, OU.jsx)("div", {
                className: ZU()("FortsAwardName", {
                  Long: qU.length > 14
                }),
                children: qU
              }), (0, OU.jsx)("div", {
                className: "FortsAwardValue",
                children: yU(zU[oU].count, {
                  count: RU
                })
              })]
            }, oU)
          }))
        }), (0, OU.jsxs)("div", {
          className: "FortsNextRound",
          children: [yU("snowballFortsHud:nextRound", {
            seconds: RU
          }), CU && (0, OU.jsx)("b", {
            children: yU("snowballFortsHud:nextMap", {
              map: CU
            })
          })]
        })]
      }, qU.key)
    }));

    function LU(UU) {
      let {
        store: oU
      } = UU;
      const {
        t: yU
      } = (0, TU.J)(), [qU, RU] = (0, hU.l)(rU, oU.board);
      return qU || 0 !== RU.length ? (0, OU.jsxs)("div", {
        className: "FortsStarBoard",
        children: [qU && (0, OU.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [yU("snowballFortsHud:nextMapLabel"), (0, OU.jsx)("b", {
            children: qU
          })]
        }), RU.length > 0 && (0, OU.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, OU.jsx)(QU, {
            className: "FortsStarBoardIcon"
          }), yU("snowballFortsHud:starBoard")]
        }), RU.map(((UU, oU) => {
          let [yU, qU] = UU;
          return (0, OU.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, OU.jsx)("b", {
              children: oU + 1
            }), (0, OU.jsx)("span", {
              children: yU
            }), (0, OU.jsxs)("em", {
              children: ["\u2b50 ", qU]
            })]
          }, yU)
        })), RU.length > 0 && (0, OU.jsx)("div", {
          className: "FortsStarBoardHint",
          children: yU("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const IU = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      BU = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function jU(UU) {
      let {
        store: oU
      } = UU;
      const {
        t: yU
      } = (0, TU.J)(), qU = (0, hU.l)(sU, oU.item), RU = (0, pU.i)(qU.endsAt);
      if (!qU.item || RU <= 0) return null;
      const VU = DU[qU.item];
      return (0, OU.jsxs)("div", {
        className: ZU()("FortsItemChip", `Item-${qU.item}`),
        children: [(0, OU.jsx)(HU, {
          icon: qU.item,
          className: "FortsItemBadge"
        }), (0, OU.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, OU.jsxs)("div", {
            className: "FortsItemName",
            children: [yU(IU[qU.item]), VU > 0 && (0, OU.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: VU
              }, ((UU, oU) => (0, OU.jsx)("i", {
                className: ZU()({
                  Spent: oU >= qU.charges
                })
              }, oU)))
            })]
          }), (0, OU.jsx)("div", {
            className: "FortsItemHint",
            children: yU(BU[qU.item])
          }), (0, OU.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, OU.jsx)("i", {
              style: {
                animationDuration: `${qU.ms}ms`,
                animationDelay: `${Math.round(1e3*RU-qU.ms)}ms`
              }
            })
          })]
        })]
      }, `${qU.item}${qU.endsAt}`)
    }
    const SU = (0, VU.forwardRef)((function(UU, oU) {
        let {
          item: yU
        } = UU;
        const {
          t: qU
        } = (0, TU.J)(), {
          Icon: RU,
          fill: DU
        } = AU[yU && yU in AU ? yU : "crate"];
        return (0, OU.jsxs)("div", {
          ref: oU,
          className: "FortsMarker Kind-crate",
          children: [(0, OU.jsx)("div", {
            className: `FortsCrateBadge Fill-${DU}`,
            children: (0, OU.jsx)(RU, {
              className: "FortsMarkerIcon"
            })
          }), (0, OU.jsx)("span", {
            children: qU(yU && yU in IU ? IU[yU] : "snowballFortsHud:grab")
          })]
        })
      })),
      dU = 2 * Math.PI * 15,
      uU = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function XU(UU) {
      let {
        store: oU,
        reticle: yU,
        markers: qU
      } = UU;
      const RU = (0, hU.l)(CU, oU.round),
        DU = (0, hU.l)(wU, oU.self),
        VU = (0, hU.l)(KU, oU.toasts),
        kU = (0, hU.l)(FU, oU.markers),
        MU = (0, hU.l)(lU, oU.frozenBy),
        ZU = "roundEnd" === (0, hU.l)(eU, oU.roundEnd).wire[0],
        TU = "round" === RU.wire[0] ? RU.wire[1] : null;
      return (0, OU.jsxs)(OU.Fragment, {
        children: [(0, OU.jsx)(Uo, {
          wire: kU,
          markers: qU
        }), (0, OU.jsx)(fU, {
          self: DU,
          frozenByName: MU[0],
          markers: qU
        }), !ZU && (0, OU.jsx)(EU, {
          round: RU,
          markers: qU
        }), (0, OU.jsx)(cU, {
          reticle: yU
        }), (0, OU.jsx)(iU, {
          self: DU
        }), (0, OU.jsx)(yo, {
          toast: VU.big,
          className: "FortsBig"
        }), TU && (0, OU.jsx)(vU, {
          toast: VU.intro,
          team: TU
        }), (0, OU.jsx)(gU, {
          store: oU
        }), !TU && !ZU && (0, OU.jsx)(LU, {
          store: oU
        }), (0, OU.jsxs)(nU.d, {
          children: [(0, OU.jsx)(jU, {
            store: oU
          }), (0, OU.jsx)(yo, {
            toast: VU.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const EU = (0, VU.memo)((function(UU) {
      let {
        round: oU,
        markers: yU
      } = UU;
      const {
        t: qU
      } = (0, TU.J)(), [RU, DU] = (0, VU.useState)(null), kU = xU(RU), MU = "round" === oU.wire[0] ? oU.wire[5] : null;
      if ((0, VU.useLayoutEffect)((() => {
          if (!RU) return;
          const UU = RU.querySelector(".FortsClock"),
            oU = () => {
              yU.setTopBarBottom((null !== UU && void 0 !== UU ? UU : RU).getBoundingClientRect().bottom), yU.refreshRootFont()
            };
          oU();
          const qU = new ResizeObserver(oU);
          return qU.observe(RU), UU && qU.observe(UU), () => {
            qU.disconnect(), yU.setTopBarBottom(0)
          }
        }), [RU, kU, MU, yU]), "round" !== oU.wire[0]) return null;
      const [, nU, hU, PU, , pU] = oU.wire, mU = hU / PU * 100;
      return (0, OU.jsxs)("div", {
        ref: DU,
        className: ZU()("FortsTopBar", `You-${nU}`, `Phase-${pU}`),
        style: null === kU ? void 0 : {
          top: kU
        },
        children: [(0, OU.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, OU.jsx)(JU, {
            className: "FortsCrestIcon"
          }), (0, OU.jsx)("span", {
            children: qU("snowballFortsHud:ice")
          }), "Ice" === nU && (0, OU.jsx)("em", {
            children: qU("snowballFortsHud:you")
          })]
        }), (0, OU.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, OU.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${mU}%`
            }
          }), (0, OU.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${mU}%`
            }
          }, hU)]
        }), (0, OU.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, OU.jsx)(GU, {
            className: "FortsCrestIcon"
          }), (0, OU.jsx)("span", {
            children: qU("snowballFortsHud:snow")
          }), "Snow" === nU && (0, OU.jsx)("em", {
            children: qU("snowballFortsHud:you")
          })]
        }), (0, OU.jsx)(WU, {
          round: oU
        })]
      })
    }));

    function WU(UU) {
      let {
        round: oU
      } = UU;
      const {
        t: yU
      } = (0, TU.J)(), qU = Math.max(0, Math.ceil((0, pU.i)(oU.endsAt)));
      if ("round" !== oU.wire[0]) return null;
      const RU = oU.wire[5],
        DU = "starting" === RU ? Math.ceil(oU.wire[4] / 1e3) : qU;
      return (0, OU.jsxs)("div", {
        className: ZU()("FortsClock", {
          Urgent: "starting" !== RU && qU <= 10
        }),
        children: ["blizzard" === RU && (0, OU.jsx)("span", {
          className: "FortsClockTag",
          children: yU("snowballFortsHud:blizzard")
        }), "suddenDeath" === RU && (0, OU.jsx)("span", {
          className: "FortsClockTag",
          children: yU("snowballFortsHud:suddenDeath")
        }), (0, OU.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(DU / 60), ":", String(DU % 60).padStart(2, "0")]
        })]
      })
    }
    const cU = (0, VU.memo)((function(UU) {
      let {
        reticle: oU
      } = UU;
      return (0, OU.jsxs)("div", {
        className: "FortsReticle",
        ref: oU.bindElement,
        children: [(0, OU.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, OU.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, OU.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: dU
            }
          }), (0, OU.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, OU.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, OU.jsx)(JU, {
          className: "FortsReticleHit"
        }), (0, OU.jsx)("div", {
          className: "FortsReticleFrost",
          ref: oU.bindFrost
        })]
      })
    }));

    function iU(UU) {
      let {
        self: oU
      } = UU;
      const {
        frost: yU,
        frostMax: qU,
        frozenEndsAt: RU
      } = oU;
      return yU <= 0 || 0 !== RU ? null : (0, OU.jsxs)(OU.Fragment, {
        children: [(0, OU.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: yU / qU
          }
        }), (0, OU.jsx)("div", {
          className: ZU()("FortsFrostBar", {
            Danger: yU >= qU - 1
          }),
          children: Array.from({
            length: qU
          }, ((UU, oU) => (0, OU.jsx)("span", {
            className: ZU()({
              Filled: oU < yU
            })
          }, oU)))
        })]
      })
    }

    function fU(UU) {
      let {
        self: oU,
        frozenByName: yU,
        markers: qU
      } = UU;
      const {
        t: RU
      } = (0, TU.J)(), DU = (0, pU.i)(oU.frozenEndsAt), VU = 0 !== oU.frozenEndsAt && DU > 0, kU = (0, pU.i)(oU.protectedEndsAt) > 0 && 0 !== oU.protectedEndsAt;
      return PU("FortsStateFrozen", VU), VU ? (0, OU.jsxs)("div", {
        className: ZU()("FortsFrozen", {
          Thawing: oU.thawing
        }),
        children: [(0, OU.jsx)("div", {
          className: "FortsFrost"
        }), (0, OU.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, OU.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, OU.jsx)(JU, {
              className: "FortsFrozenIcon"
            }), RU("snowballFortsHud:frozen")]
          }), yU && (0, OU.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, OU.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: qU.bindArrow,
              children: "\u25b2"
            }), RU("snowballFortsHud:frozenBy", {
              name: yU
            })]
          }), (0, OU.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, OU.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, OU.jsx)("i", {
                style: {
                  animationDuration: `${oU.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*DU-oU.frozenMs)}ms`
                }
              }, oU.frozenEndsAt)
            }), (0, OU.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(DU)
            })]
          }), (0, OU.jsx)("div", {
            className: "FortsFrozenHint",
            children: oU.thawing ? RU("snowballFortsHud:thawing") : RU("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : kU ? (0, OU.jsx)("div", {
        className: "FortsSafe",
        children: RU("snowballFortsHud:safe")
      }) : null
    }
    const Uo = (0, VU.memo)((function(UU) {
        let {
          wire: oU,
          markers: yU
        } = UU;
        const {
          t: qU
        } = (0, TU.J)();
        return (0, OU.jsxs)("div", {
          ref: yU.bindRoot,
          className: "FortsMarkers",
          children: [(0, OU.jsxs)("div", {
            ref: yU.bindThawBar,
            className: "FortsThawBar",
            children: [(0, OU.jsx)("span", {
              children: qU("snowballFortsHud:thawingFriend")
            }), (0, OU.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, OU.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, OU.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, OU.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: oU.map(((UU, oU) => {
              let [qU] = UU;
              return "frozenFriend" === qU ? (0, OU.jsxs)("g", {
                ref: yU.bindRing(oU),
                children: [(0, OU.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, OU.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${qU}${oU}`) : null
            }))
          }), oU.map(((UU, oU) => {
            let [RU, , , , DU, , VU] = UU;
            return "streak" === RU ? (0, OU.jsxs)("div", {
              ref: yU.bindMarker(oU),
              className: "FortsMarker Kind-streak",
              children: [(0, OU.jsx)(QU, {
                className: "FortsMarkerIcon"
              }), (0, OU.jsx)("span", {
                children: qU("snowballFortsHud:streak", {
                  count: DU
                })
              })]
            }, `${RU}${oU}`) : "crate" === RU ? (0, OU.jsx)(SU, {
              ref: yU.bindMarker(oU),
              item: null !== VU && void 0 !== VU ? VU : ""
            }, `${RU}${oU}`) : "present" === RU ? (0, OU.jsxs)("div", {
              ref: yU.bindMarker(oU),
              className: "FortsMarker Kind-present",
              children: [(0, OU.jsx)(YU, {
                className: "FortsMarkerIcon"
              }), (0, OU.jsx)("span", {
                children: qU("snowballFortsHud:grab")
              })]
            }, `${RU}${oU}`) : (0, OU.jsxs)("div", {
              ref: yU.bindMarker(oU),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, OU.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, OU.jsx)(JU, {
                  className: "FortsMarkerIcon"
                }), (0, OU.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, OU.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, OU.jsx)("span", {
                className: "FortsThawOut",
                children: qU("snowballFortsHud:thaw")
              }), (0, OU.jsx)("span", {
                className: "FortsThawBlocked",
                children: qU("snowballFortsHud:thawBlocked")
              }), (0, OU.jsxs)("span", {
                className: "FortsThawIn",
                children: [qU("snowballFortsHud:thawStay"), " ", (0, OU.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${RU}${oU}`)
          }))]
        })
      })),
      oo = 180;

    function yo(UU) {
      let {
        toast: oU,
        className: yU
      } = UU;
      const qU = function(UU) {
        const [, oU] = (0, VU.useState)(0);
        (0, VU.useEffect)((() => {
          if (!UU) return;
          const yU = [UU.until, UU.until + oo].map((UU => window.setTimeout((() => {
            oU((UU => UU + 1))
          }), Math.max(0, UU - performance.now()))));
          return () => {
            for (const UU of yU) window.clearTimeout(UU)
          }
        }), [UU]);
        const yU = performance.now();
        if (!UU || yU >= UU.until + oo) return "hidden";
        return yU >= UU.until ? "leaving" : "shown"
      }(oU);
      if ("hidden" === qU || !oU) return null;
      const [, RU, DU, kU, , MU] = oU.wire, nU = (0, OU.jsxs)("div", {
        className: ZU()(yU, `Tone-${kU}`, {
          Leaving: "leaving" === qU,
          HasIcon: !!MU
        }),
        children: [(0, OU.jsx)(HU, {
          icon: MU,
          className: `${yU}Badge`
        }), (0, OU.jsxs)("div", {
          className: `${yU}Text`,
          children: [(0, OU.jsx)("div", {
            className: `${yU}Title`,
            children: RU
          }), DU && (0, OU.jsx)("div", {
            className: `${yU}Detail`,
            children: DU
          })]
        })]
      }, oU.key);
      return "FortsPlate" === yU ? (0, OU.jsx)("div", {
        className: ZU()("FortsPlateWrap", {
          Leaving: "leaving" === qU
        }),
        children: nU
      }, oU.key) : nU
    }
    var qo = yU(41426),
      Ro = yU(41480);
    const Do = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class Vo {
      constructor(UU, oU, yU) {
        this.api = UU, this.localPlayerId = oU, this.store = yU, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = ko(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = UU => {
          this.bar = UU ? {
            root: UU,
            fill: UU.querySelector(".FortsThawBarFill"),
            seconds: UU.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = UU => {
          this.root = UU, this.shownSelfFrozen = !1
        }, this.bindArrow = UU => {
          this.arrow = UU, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.mF = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = ko()
        }, window.addEventListener("resize", this.mF)
      }
      bindMarker(UU) {
        let oU = this.refs.get(UU);
        return oU || (oU = oU => {
          this.shownFlags.delete(UU), this.shownEdgeDeg.delete(UU), oU ? this.markers.set(UU, {
            marker: oU,
            meter: oU.querySelector(".FortsThawMeterFill"),
            seconds: oU.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(UU)
        }, this.refs.set(UU, oU)), oU
      }
      bindRing(UU) {
        let oU = this.ringRefs.get(UU);
        return oU || (oU = oU => {
          oU ? this.rings.set(UU, {
            group: oU,
            paths: [...oU.querySelectorAll("path")]
          }) : this.rings.delete(UU)
        }, this.ringRefs.set(UU, oU)), oU
      }
      setTopBarBottom(UU) {
        this.topBarBottom = UU
      }
      refreshRootFont() {
        this.rootFontPx = ko()
      }
      frame(UU) {
        const oU = (50 - UU.screenBandPct.y) / 100 * this.viewport.height,
          yU = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + oU
          },
          RU = this.api.checkValid(this.localPlayerId) ? this.api.SF(this.localPlayerId) : null,
          DU = performance.now(),
          VU = this.store.self.frozenEndsAt > DU;
        this.root && VU !== this.shownSelfFrozen && (this.shownSelfFrozen = VU, this.root.classList.toggle("SelfFrozen", VU)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((UU => {
          let [oU] = UU;
          return "frozenFriend" === oU
        })).length));
        let kU = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const MU = (this.touch ? 3 : 2.5) * this.rootFontPx,
          ZU = this.store.markers.map(((UU, oU) => oU)).sort(((UU, oU) => {
            var yU, qU;
            return (null !== (yU = Do[this.store.markers[UU][0]]) && void 0 !== yU ? yU : 9) - (null !== (qU = Do[this.store.markers[oU][0]]) && void 0 !== qU ? qU : 9)
          }));
        for (const nU of ZU) {
          const [oU, ZU, TU, hU, PU, pU] = this.store.markers[nU], mU = this.markers.get(nU);
          if (!mU) continue;
          this.target[0] = ZU, this.target[1] = TU + 3.3, this.target[2] = hU;
          const CU = UU.projectWorldPosToViewport(this.target),
            wU = null !== CU && void 0 !== CU ? CU : UU.projectWorldPosToScreenPos(this.target),
            KU = (0, Ro.e)({
              x: wU.x,
              y: wU.y,
              text: CU
            }, yU, this.viewport),
            FU = !CU || KU.x !== wU.x || KU.y !== wU.y;
          if (FU && this.touch && KU.y > 55 && (KU.x = Math.min(KU.x, 78)), FU) {
            this.spreadOnEdge(KU);
            const UU = Math.round(180 * Math.atan2((KU.y - 50) / 100 * this.viewport.height, (KU.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(nU) !== UU && (this.shownEdgeDeg.set(nU, UU), mU.marker.style.setProperty("--edgeDeg", 5 * UU + "deg"))
          }
          FU || this.spreadOnScreen(KU);
          const eU = !FU && Math.hypot((KU.x - 50) / 100 * this.viewport.width, (KU.y - 50) / 100 * this.viewport.height) < MU;
          if (this.showFlags(nU, mU.marker, FU, eU), (0, qo.c)(mU.marker, Math.round(100 * KU.x) / 100, Math.round(100 * KU.y) / 100), "frozenFriend" === oU) {
            const oU = RU && !VU ? Math.hypot(RU[0] - ZU, RU[2] - hU) : 1 / 0,
              yU = this.runThaw(nU, mU, oU <= qU, PU, pU, DU);
            oU <= qU && (kU = Math.max(kU, yU)), this.drawRing(nU, UU, ZU, TU, hU, oU)
          }
        }
        this.showBar(kU), this.turnArrow(UU.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.mF), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(UU, oU, yU, qU, DU, VU) {
        let kU = this.thaw.get(UU);
        kU || (kU = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(UU, kU)), yU && !kU.inRange && (kU.enteredAt = VU);
        let MU = 0;
        var ZU;
        (DU && (MU = qU + (VU - this.store.markersAt) / RU * 100), yU && (MU = Math.max(MU, (VU - kU.enteredAt) / RU * 100)), MU = yU || DU ? Math.min(100, Math.max(MU, kU.shownPct)) : 0, yU !== kU.inRange && (kU.inRange = yU, oU.marker.classList.toggle("InRange", yU)), Math.round(MU) !== Math.round(kU.shownPct)) && (null === (ZU = oU.meter) || void 0 === ZU || ZU.style.setProperty("stroke-dashoffset", String(100 - Math.round(MU))));
        kU.shownPct = MU;
        const nU = Mo(MU);
        return oU.seconds && nU !== kU.seconds && (kU.seconds = nU, oU.seconds.textContent = nU), MU
      }
      showFlags(UU, oU, yU, qU) {
        const RU = (yU ? 1 : 0) | (qU ? 2 : 0);
        this.shownFlags.get(UU) === RU && this.shownMarkerEls.get(UU) === oU || (this.shownFlags.set(UU, RU), this.shownMarkerEls.set(UU, oU), oU.classList.toggle("AtEdge", yU), oU.classList.toggle("NearCentre", qU))
      }
      spreadOnScreen(UU) {
        const {
          width: oU,
          height: yU
        } = this.viewport;
        for (let qU = 0; qU < 4; qU++) {
          const qU = this.screenPlaced.find((qU => Math.hypot((qU.x - UU.x) / 100 * oU, (qU.y - UU.y) / 100 * yU) < 52));
          if (!qU) break;
          const RU = UU.x >= qU.x ? 1 : -1;
          UU.x = Math.max(2, Math.min(98, qU.x + RU * (60 / oU) * 100))
        }
        this.screenPlaced.push({
          x: UU.x,
          y: UU.y
        })
      }
      spreadOnEdge(UU) {
        const {
          width: oU,
          height: yU
        } = this.viewport, qU = Math.abs(UU.x - 50) / 100 >= Math.abs(UU.y - 50) / 100 - .001 && (UU.x < 10 || UU.x > 90);
        for (let RU = 0; RU < 6; RU++) {
          if (!this.edgePlaced.some((qU => Math.hypot((qU.x - UU.x) / 100 * oU, (qU.y - UU.y) / 100 * yU) < 48))) break;
          qU ? UU.y = Math.min(90, UU.y + 48 / yU * 100) : UU.x = Math.min(90, UU.x + 48 / oU * 100)
        }
        this.edgePlaced.push({
          x: UU.x,
          y: UU.y
        })
      }
      showBar(UU) {
        var oU;
        if (!this.bar) return;
        const yU = Math.round(UU);
        if (yU === this.barShownPct) return;
        const qU = yU >= 0;
        if (qU !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", qU), this.barShownPct = yU, yU < 0) return;
        null === (oU = this.bar.fill) || void 0 === oU || oU.style.setProperty("transform", `scaleX(${yU/100})`);
        const RU = Mo(UU);
        this.bar.seconds && RU !== this.barSeconds && (this.barSeconds = RU, this.bar.seconds.textContent = RU)
      }
      keepThawFor(UU) {
        UU !== this.shownCount && (this.shownCount = UU, this.thaw.clear())
      }
      drawRing(UU, oU, yU, RU, DU, VU) {
        var kU;
        const MU = this.rings.get(UU);
        if (!MU) return;
        const ZU = VU <= qU;
        MU.group.classList.contains("InRange") !== ZU && MU.group.classList.toggle("InRange", ZU);
        let nU = "";
        if (VU <= 24) {
          let UU = !1;
          for (let VU = 0; VU <= 40; VU++) {
            const kU = VU / 40 * Math.PI * 2;
            this.target[0] = yU + Math.cos(kU) * qU, this.target[1] = RU + .06, this.target[2] = DU + Math.sin(kU) * qU;
            const MU = oU.projectWorldPosToViewport(this.target);
            MU ? (nU += `${UU?"L":"M"}${MU.x.toFixed(2)} ${MU.y.toFixed(2)}`, UU = !0) : UU = !1
          }
        }
        if ((null === (kU = MU.paths[0]) || void 0 === kU ? void 0 : kU.getAttribute("d")) !== nU)
          for (const qU of MU.paths) qU.setAttribute("d", nU)
      }
      turnArrow(UU) {
        const [oU, yU, qU] = this.store.frozenBy;
        if (!this.arrow || !oU || !this.api.checkValid(this.localPlayerId)) return;
        const RU = this.api.SF(this.localPlayerId),
          DU = Math.round(180 * (Math.atan2(yU - RU[0], qU - RU[2]) - UU) / Math.PI);
        DU !== this.shownArrowDeg && (this.shownArrowDeg = DU, this.arrow.style.transform = `rotate(${DU}deg)`)
      }
    }
    const ko = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Mo = UU => `${Math.max(0,(100-UU)/100*1.5).toFixed(1)}s`,
      Zo = "FortsHudActive";
    class no {
      constructor(UU, oU, yU) {
        this.api = UU, this.localPlayerId = oU, this.store = yU, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = UU => {
          this.element = UU, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = UU => {
          this.frostElement = UU
        }, document.body.classList.add(Zo)
      }
      frame() {
        const UU = this.element;
        if (!UU) return;
        const oU = performance.now(),
          {
            reloadEndsAt: yU,
            reloadMs: qU,
            frozenEndsAt: RU
          } = this.store.self,
          DU = RU > oU,
          VU = Math.max(0, yU - oU),
          kU = Math.round(48 * (1 - Math.min(1, VU / qU))) / 48;
        kU !== this.shownFill && (this.shownFill = kU, UU.style.setProperty("--fortsReload", String(kU)));
        const MU = 0 === VU;
        MU !== this.shownReady && (MU && !1 === this.shownReady && !DU && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = MU, UU.classList.toggle("Ready", MU)), DU !== this.shownFrozen && (this.shownFrozen = DU, UU.classList.toggle("Frozen", DU))
      }
      hit(UU) {
        let [, oU, yU, qU] = UU;
        if (this.flash("Chip", 250), oU) return this.flash("Hit", 450), void this.showTargetFrost(qU, qU);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * yU), this.showTargetFrost(yU, qU)
      }
      showTargetFrost(UU, oU) {
        const yU = this.frostElement;
        yU && (yU.replaceChildren(...Array.from({
          length: oU
        }, ((oU, yU) => {
          const qU = document.createElement("span");
          return qU.className = yU < UU ? "Filled" : "", qU
        }))), yU.classList.toggle("Full", UU >= oU), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: UU,
          frozenEndsAt: oU
        } = this.store.self, yU = performance.now();
        UU <= yU || oU > yU || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const UU of this.timers.values()) window.clearTimeout(UU);
        document.body.classList.remove(Zo), this.element = null
      }
      flash(UU, oU) {
        const yU = this.element;
        yU && (yU.classList.remove(UU), yU.offsetWidth, yU.classList.add(UU), window.clearTimeout(this.timers.get(UU)), this.timers.set(UU, window.setTimeout((() => {
          yU.classList.remove(UU)
        }), oU)))
      }
    }
    var To = yU(3363),
      ho = yU(99);
    const Po = [22, 7, 22],
      po = [6, 8],
      mo = .35,
      Co = 1 / .6,
      wo = {
        light: 30,
        heavy: 120
      },
      Ko = {
        light: 12,
        heavy: 50
      };
    class Fo {
      constructor(UU) {
        this.store = UU, this.tier = (0, ho.isMobile)() ? Ko : wo, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(UU, oU) {
        var yU;
        const qU = performance.now(),
          RU = 0 === this.lastMs ? 0 : Math.min(qU - this.lastMs, 250) / 1e3;
        this.lastMs = qU;
        const DU = this.perS();
        if (DU <= 0 || !UU.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + DU * RU, DU / 4);
        const VU = Math.floor(this.budget);
        if (VU < 1) return;
        this.budget -= VU, this.at[0] = oU[0], this.at[1] = oU[1] + 10, this.at[2] = oU[2];
        const kU = null !== (yU = this.system) && void 0 !== yU ? yU : this.create(UU);
        kU.moveTo(this.at, Po), kU.emit(VU)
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
          capacity: Math.ceil(this.tier.heavy * po[1]),
          minLifeTime: po[0] / Co,
          maxLifeTime: po[1] / Co,
          minEmitPower: 2 * Co,
          maxEmitPower: 2 * Co * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [mo, -1, mo],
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
          blendMode: To.f.Standard
        }, {
          pos: this.at,
          half: Po
        }), this.system
      }
    }
    class eo {
      constructor(UU) {
        this.api = UU, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(UU, oU, yU) {
        const qU = document.createElement("div");
        qU.className = yU ? "FortsSplat Froze" : "FortsSplat", qU.hidden = !0;
        for (let RU = 0; RU < 8; RU++) {
          const UU = document.createElement("i");
          UU.style.rotate = 45 * RU + "deg", qU.append(UU)
        }
        if (yU) {
          const UU = document.createElement("b");
          UU.textContent = "FROZEN!", qU.append(UU)
        }
        this.root.append(qU), this.splats.push({
          element: qU,
          victimId: UU,
          feet: oU,
          until: performance.now() + (yU ? 800 : 450)
        })
      }
      frame(UU) {
        if (0 === this.splats.length) return;
        const oU = performance.now();
        this.splats = this.splats.filter((yU => {
          var qU;
          if (oU >= yU.until) return yU.element.remove(), !1;
          const RU = null !== (qU = this.api.getPositionView(yU.victimId)) && void 0 !== qU ? qU : yU.feet;
          this.target[0] = RU[0], this.target[1] = RU[1] + 1.1, this.target[2] = RU[2];
          const DU = UU.projectWorldPosToViewport(this.target);
          return (0, qo.d)(yU.element, !DU), DU && (0, qo.c)(yU.element, DU.x, DU.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const so = function(UU, oU, yU, qU) {
      let {
        localPlayerId: RU
      } = qU;
      const DU = new aU;
      let MU = null,
        ZU = null,
        nU = null;
      const TU = new Fo(DU);
      let hU = null,
        PU = null;
      return {
        onCreate: UU => {
          hU = UU, MU = new no(UU, RU, DU), ZU = new Vo(UU, RU, DU), nU = new eo(UU), PU = (0, kU.T)((0, VU.createElement)(XU, {
            store: DU,
            reticle: MU,
            markers: ZU
          }))
        },
        onClose: () => {
          var UU, oU, yU, qU;
          null === (UU = PU) || void 0 === UU || UU(), null === (oU = MU) || void 0 === oU || oU.dispose(), MU = null, null === (yU = ZU) || void 0 === yU || yU.dispose(), ZU = null, null === (qU = nU) || void 0 === qU || qU.dispose(), nU = null, TU.dispose(), hU = null
        },
        onAfterRender: (UU, oU) => {
          var yU, qU, DU;
          null === (yU = MU) || void 0 === yU || yU.frame(), null === (qU = ZU) || void 0 === qU || qU.frame(oU), null === (DU = nU) || void 0 === DU || DU.frame(oU), hU && TU.onAfterRender(hU, hU.getPositionView(RU))
        },
        onPlayerClick: UU => {
          var oU;
          UU === RU && (null === (oU = MU) || void 0 === oU || oU.tapped())
        },
        onReceivedMessageFromServer: (UU, oU) => {
          switch (UU) {
            case "fortsRound":
              DU.receiveRound(oU);
              break;
            case "fortsSelf":
              DU.receiveSelf(oU);
              break;
            case "fortsToast":
              DU.receiveToast(oU);
              break;
            case "fortsHit": {
              var yU, qU;
              const UU = oU;
              null === (yU = MU) || void 0 === yU || yU.hit(UU), null === (qU = nU) || void 0 === qU || qU.add(UU[4], [UU[5], UU[6], UU[7]], UU[1]);
              break
            }
            case "fortsFrozenBy":
              DU.receiveFrozenBy(oU);
              break;
            case "fortsMarkers":
              DU.receiveMarkers(oU);
              break;
            case "fortsBoard":
              DU.receiveBoard(oU);
              break;
            case "fortsItem":
              DU.receiveItem(oU);
              break;
            case "fortsRoundEnd":
              DU.receiveRoundEnd(oU)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);