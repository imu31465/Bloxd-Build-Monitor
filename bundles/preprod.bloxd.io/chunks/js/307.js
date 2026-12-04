export const id = 307;
export const ids = [307];
export const modules = {
  42766: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => Rc
    });
    const KF = 2.5,
      sF = 1500,
      AF = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var uF = IF(83),
      iF = IF(3793),
      bF = IF(1294),
      oF = IF.n(bF),
      rF = IF(39651),
      GF = IF(1393),
      kF = IF(1710);

    function QF(FF, cF) {
      (0, uF.useLayoutEffect)((() => {
        if (!cF) return;
        const IF = document.documentElement.classList;
        return IF.add(FF), () => {
          IF.remove(FF)
        }
      }), [FF, cF])
    }
    var YF = IF(39684),
      zF = IF(34);
    const BF = "fortsRoundChanged",
      JF = "fortsSelfChanged",
      SF = "fortsToastChanged",
      VF = "fortsMarkersChanged",
      tF = "fortsRoundEndChanged",
      RF = "fortsFrozenByChanged",
      pF = "fortsItemChanged",
      fF = "fortsBoardChanged";
    class MF {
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
      receiveRound(FF) {
        let cF = "round" === FF[0] && "starting" !== FF[5] ? performance.now() + FF[4] : 0;
        const IF = this.round.endsAt;
        0 !== cF && 0 !== IF && Math.abs(cF - IF) < 1e3 && (cF = IF), this.round = {
          wire: FF,
          endsAt: cF
        }, "round" === FF[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), zF.k.YG(BF, this.round, !0)
      }
      receiveSelf(FF) {
        let [cF, IF, KF, sF, AF, uF, iF] = FF;
        const bF = performance.now(),
          oF = this.self.frozenEndsAt > bF;
        this.self = {
          reloadEndsAt: bF + cF,
          reloadMs: Math.max(1, IF),
          frozenEndsAt: KF > 0 ? bF + KF : 0,
          frozenMs: KF > 0 ? oF ? this.self.frozenMs : KF : 1,
          thawing: sF,
          protectedEndsAt: AF > 0 ? bF + AF : 0,
          frost: uF,
          frostMax: Math.max(1, iF)
        }, zF.k.YG(JF, this.self, !0)
      }
      receiveToast(FF) {
        this.toasts = {
          ...this.toasts,
          [FF[0]]: {
            wire: FF,
            key: ++this.toastKey,
            until: performance.now() + FF[4]
          }
        }, zF.k.YG(SF, this.toasts, !0)
      }
      receiveMarkers(FF) {
        this.markers = FF, this.markersAt = performance.now(), zF.k.YG(VF, this.markers, !0)
      }
      receiveRoundEnd(FF) {
        const cF = "roundEnd" === FF[0] ? performance.now() + FF[6] : 0;
        this.roundEnd = {
          wire: FF,
          key: this.roundEnd.key + 1,
          nextAt: cF
        }, zF.k.YG(tF, this.roundEnd, !0)
      }
      receiveItem(FF) {
        let [cF, IF, KF, sF] = FF;
        this.item = {
          item: cF,
          charges: IF,
          endsAt: performance.now() + KF,
          ms: Math.max(1, sF)
        }, zF.k.YG(pF, this.item, !0)
      }
      receiveBoard(FF) {
        this.board = FF, zF.k.YG(fF, this.board, !0)
      }
      receiveFrozenBy(FF) {
        this.frozenBy = FF, zF.k.YG(RF, this.frozenBy, !0)
      }
    }
    var eF = IF(1490);

    function DF(FF) {
      let {
        className: cF
      } = FF;
      return (0, eF.jsx)("svg", {
        className: cF,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, eF.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((FF => (0, eF.jsxs)("g", {
            transform: `rotate(${FF})`,
            children: [(0, eF.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, eF.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, eF.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, FF)))
        })
      })
    }

    function LF(FF) {
      let {
        className: cF
      } = FF;
      return (0, eF.jsxs)("svg", {
        className: cF,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, eF.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, eF.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, eF.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, eF.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, eF.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, eF.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, eF.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function CF(FF) {
      let {
        className: cF
      } = FF;
      return (0, eF.jsxs)("svg", {
        className: cF,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, eF.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, eF.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, eF.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, eF.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function xF(FF) {
      let {
        className: cF
      } = FF;
      return (0, eF.jsx)("svg", {
        className: cF,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, eF.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const aF = {
      gift: {
        Icon: CF,
        fill: "Gold"
      },
      crate: {
        Icon: function(FF) {
          let {
            className: cF
          } = FF;
          return (0, eF.jsxs)("svg", {
            className: cF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, eF.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, eF.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, eF.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, eF.jsx)("rect", {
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
        Icon: function(FF) {
          let {
            className: cF
          } = FF;
          return (0, eF.jsxs)("svg", {
            className: cF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, eF.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, eF.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, eF.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, eF.jsx)("path", {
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
        Icon: function(FF) {
          let {
            className: cF
          } = FF;
          return (0, eF.jsxs)("svg", {
            className: cF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, eF.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, eF.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, eF.jsx)("path", {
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
        Icon: function(FF) {
          let {
            className: cF
          } = FF;
          return (0, eF.jsxs)("svg", {
            className: cF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, eF.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, eF.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, eF.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, eF.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, eF.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, eF.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, eF.jsx)("circle", {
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
        Icon: function(FF) {
          let {
            className: cF
          } = FF;
          return (0, eF.jsxs)("svg", {
            className: cF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, eF.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, eF.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, eF.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, eF.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, eF.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, eF.jsx)("circle", {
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
        Icon: function(FF) {
          let {
            className: cF
          } = FF;
          return (0, eF.jsxs)("svg", {
            className: cF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, eF.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, eF.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: DF,
        fill: "Ice"
      },
      snowman: {
        Icon: LF,
        fill: "Ice"
      },
      star: {
        Icon: xF,
        fill: "Pine"
      },
      wall: {
        Icon: function(FF) {
          let {
            className: cF
          } = FF;
          return (0, eF.jsxs)("svg", {
            className: cF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, eF.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, eF.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function qF(FF) {
      let {
        icon: cF,
        className: IF
      } = FF;
      if (!cF || !(cF in aF)) return null;
      const {
        Icon: KF,
        fill: sF
      } = aF[cF];
      return (0, eF.jsx)("div", {
        className: `FortsBadge Fill-${sF}${IF?` ${IF}`:""}`,
        children: (0, eF.jsx)(KF, {})
      })
    }
    var PF = IF(36654);

    function TF(FF) {
      const [cF, IF] = (0, uF.useState)(null);
      return (0, uF.useLayoutEffect)((() => {
        if (!FF) return;
        const cF = [PF.h, PF.l].map((FF => document.querySelector(`.${FF}`))).filter((FF => null !== FF)),
          KF = () => {
            const KF = FF.getBoundingClientRect();
            let sF = null;
            for (const FF of cF) {
              const cF = FF.getBoundingClientRect();
              var AF;
              if (cF.width > 0 && KF.left < cF.right + PF.e && KF.right > cF.left - PF.e) sF = Math.max(null !== (AF = sF) && void 0 !== AF ? AF : 0, Math.ceil(cF.bottom) + PF.e / 2)
            }
            IF(sF)
          };
        KF();
        const sF = new ResizeObserver(KF);
        sF.observe(FF);
        for (const FF of cF) sF.observe(FF);
        return window.addEventListener("resize", KF), () => {
          sF.disconnect(), window.removeEventListener("resize", KF)
        }
      }), [FF]), cF
    }
    const dF = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      XF = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function yF(FF) {
      let {
        toast: cF,
        team: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)(), sF = function(FF) {
        const [, cF] = (0, uF.useState)(0);
        return (0, uF.useEffect)((() => {
          const IF = FF ? FF.until - performance.now() : 0;
          if (IF <= 0) return;
          const KF = window.setTimeout((() => {
            cF((FF => FF + 1))
          }), IF);
          return () => {
            window.clearTimeout(KF)
          }
        }), [FF]), null !== FF && FF.until > performance.now()
      }(cF), [AF, iF] = (0, uF.useState)(null), bF = TF(AF), rF = Boolean(sF && cF);
      return QF("FortsStateIntro", rF), rF && cF ? (0, eF.jsxs)("div", {
        ref: iF,
        className: oF()("FortsIntro", `Team-${IF}`),
        style: null === bF ? void 0 : {
          top: bF
        },
        children: [cF.wire[1] && (0, eF.jsx)("div", {
          className: "FortsIntroMap",
          children: cF.wire[1]
        }), (0, eF.jsx)("div", {
          className: "FortsIntroLead",
          children: KF("snowballFortsHud:youreOn")
        }), (0, eF.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === IF ? (0, eF.jsx)(DF, {
            className: "FortsIntroCrest"
          }) : (0, eF.jsx)(LF, {
            className: "FortsIntroCrest"
          }), KF(jF[IF])]
        }), (0, eF.jsx)("div", {
          className: "FortsIntroGoal",
          children: cF.wire[2]
        }), (0, eF.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, eF.jsx)(lF, {
            icon: "snowflake",
            text: KF("snowballFortsHud:stepThrow")
          }), (0, eF.jsx)(lF, {
            icon: "wall",
            text: KF("snowballFortsHud:stepBuild")
          }), (0, eF.jsx)(lF, {
            icon: "snowman",
            text: KF("snowballFortsHud:stepThaw")
          })]
        })]
      }, cF.key) : null
    }

    function lF(FF) {
      let {
        icon: cF,
        text: IF
      } = FF;
      return (0, eF.jsxs)("div", {
        className: "FortsStep",
        children: [(0, eF.jsx)(qF, {
          icon: cF,
          className: "FortsStepBadge"
        }), (0, eF.jsx)("span", {
          children: IF
        })]
      })
    }
    const HF = (0, uF.memo)((function(FF) {
      let {
        store: cF
      } = FF;
      const {
        t: IF
      } = (0, GF.F)(), KF = (0, kF.g)(tF, cF.roundEnd), sF = Math.max(0, Math.ceil((0, YF.e)(KF.nextAt))), AF = "roundEnd" === KF.wire[0];
      if (QF("FortsStateRoundOver", AF), !AF) return null;
      const [, uF, iF, bF, rF, zF, , BF] = KF.wire;
      return (0, eF.jsxs)("div", {
        className: oF()("FortsRoundEnd", `Result-${uF}`, iF && `Winner-${iF}`),
        children: [(0, eF.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, eF.jsx)("div", {
            className: "FortsRibbon",
            children: (0, eF.jsx)("span", {
              children: IF(dF[uF])
            })
          })
        }), iF && (0, eF.jsx)("div", {
          className: "FortsRoundEndSub",
          children: IF("snowballFortsHud:teamWins", {
            team: IF(jF[iF])
          })
        }), (0, eF.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, eF.jsx)(DF, {
            className: "FortsRoundEndCrest Ice"
          }), (0, eF.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, eF.jsx)("i", {
              style: {
                width: bF / rF * 100 + "%"
              }
            }), (0, eF.jsx)("b", {
              style: {
                left: bF / rF * 100 + "%"
              }
            })]
          }), (0, eF.jsx)(LF, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), zF.length > 0 && (0, eF.jsx)("div", {
          className: "FortsAwards",
          children: zF.map((FF => {
            let [cF, KF, sF, AF] = FF;
            return (0, eF.jsxs)("div", {
              className: oF()("FortsAward", `Team-${AF}`),
              children: [(0, eF.jsx)("div", {
                className: "FortsAwardTitle",
                children: IF(XF[cF].title)
              }), (0, eF.jsx)("div", {
                className: oF()("FortsAwardName", {
                  Long: KF.length > 14
                }),
                children: KF
              }), (0, eF.jsx)("div", {
                className: "FortsAwardValue",
                children: IF(XF[cF].count, {
                  count: sF
                })
              })]
            }, cF)
          }))
        }), (0, eF.jsxs)("div", {
          className: "FortsNextRound",
          children: [IF("snowballFortsHud:nextRound", {
            seconds: sF
          }), BF && (0, eF.jsx)("b", {
            children: IF("snowballFortsHud:nextMap", {
              map: BF
            })
          })]
        })]
      }, KF.key)
    }));

    function OF(FF) {
      let {
        store: cF
      } = FF;
      const {
        t: IF
      } = (0, GF.F)(), [KF, sF] = (0, kF.g)(fF, cF.board);
      return KF || 0 !== sF.length ? (0, eF.jsxs)("div", {
        className: "FortsStarBoard",
        children: [KF && (0, eF.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [IF("snowballFortsHud:nextMapLabel"), (0, eF.jsx)("b", {
            children: KF
          })]
        }), sF.length > 0 && (0, eF.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, eF.jsx)(xF, {
            className: "FortsStarBoardIcon"
          }), IF("snowballFortsHud:starBoard")]
        }), sF.map(((FF, cF) => {
          let [IF, KF] = FF;
          return (0, eF.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, eF.jsx)("b", {
              children: cF + 1
            }), (0, eF.jsx)("span", {
              children: IF
            }), (0, eF.jsxs)("em", {
              children: ["\u2b50 ", KF]
            })]
          }, IF)
        })), sF.length > 0 && (0, eF.jsx)("div", {
          className: "FortsStarBoardHint",
          children: IF("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const UF = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      hF = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function mF(FF) {
      let {
        store: cF
      } = FF;
      const {
        t: IF
      } = (0, GF.F)(), KF = (0, kF.g)(pF, cF.item), sF = (0, YF.e)(KF.endsAt);
      if (!KF.item || sF <= 0) return null;
      const uF = AF[KF.item];
      return (0, eF.jsxs)("div", {
        className: oF()("FortsItemChip", `Item-${KF.item}`),
        children: [(0, eF.jsx)(qF, {
          icon: KF.item,
          className: "FortsItemBadge"
        }), (0, eF.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, eF.jsxs)("div", {
            className: "FortsItemName",
            children: [IF(UF[KF.item]), uF > 0 && (0, eF.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: uF
              }, ((FF, cF) => (0, eF.jsx)("i", {
                className: oF()({
                  Spent: cF >= KF.charges
                })
              }, cF)))
            })]
          }), (0, eF.jsx)("div", {
            className: "FortsItemHint",
            children: IF(hF[KF.item])
          }), (0, eF.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, eF.jsx)("i", {
              style: {
                animationDuration: `${KF.ms}ms`,
                animationDelay: `${Math.round(1e3*sF-KF.ms)}ms`
              }
            })
          })]
        })]
      }, `${KF.item}${KF.endsAt}`)
    }
    const nF = (0, uF.forwardRef)((function(FF, cF) {
        let {
          item: IF
        } = FF;
        const {
          t: KF
        } = (0, GF.F)(), {
          Icon: sF,
          fill: AF
        } = aF[IF && IF in aF ? IF : "crate"];
        return (0, eF.jsxs)("div", {
          ref: cF,
          className: "FortsMarker Kind-crate",
          children: [(0, eF.jsx)("div", {
            className: `FortsCrateBadge Fill-${AF}`,
            children: (0, eF.jsx)(sF, {
              className: "FortsMarkerIcon"
            })
          }), (0, eF.jsx)("span", {
            children: KF(IF && IF in UF ? UF[IF] : "snowballFortsHud:grab")
          })]
        })
      })),
      ZF = 2 * Math.PI * 15,
      jF = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function NF(FF) {
      let {
        store: cF,
        reticle: IF,
        markers: KF
      } = FF;
      const sF = (0, kF.g)(BF, cF.round),
        AF = (0, kF.g)(JF, cF.self),
        uF = (0, kF.g)(SF, cF.toasts),
        iF = (0, kF.g)(VF, cF.markers),
        bF = (0, kF.g)(RF, cF.frozenBy),
        oF = "roundEnd" === (0, kF.g)(tF, cF.roundEnd).wire[0],
        GF = "round" === sF.wire[0] ? sF.wire[1] : null;
      return (0, eF.jsxs)(eF.Fragment, {
        children: [(0, eF.jsx)(Fc, {
          wire: iF,
          markers: KF
        }), (0, eF.jsx)(vF, {
          self: AF,
          frozenByName: bF[0],
          markers: KF
        }), !oF && (0, eF.jsx)(wF, {
          round: sF,
          markers: KF
        }), (0, eF.jsx)(gF, {
          reticle: IF
        }), (0, eF.jsx)(WF, {
          self: AF
        }), (0, eF.jsx)(Ic, {
          toast: uF.big,
          className: "FortsBig"
        }), GF && (0, eF.jsx)(yF, {
          toast: uF.intro,
          team: GF
        }), (0, eF.jsx)(HF, {
          store: cF
        }), !GF && !oF && (0, eF.jsx)(OF, {
          store: cF
        }), (0, eF.jsxs)(rF.i, {
          children: [(0, eF.jsx)(mF, {
            store: cF
          }), (0, eF.jsx)(Ic, {
            toast: uF.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const wF = (0, uF.memo)((function(FF) {
      let {
        round: cF,
        markers: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)(), [sF, AF] = (0, uF.useState)(null), iF = TF(sF), bF = "round" === cF.wire[0] ? cF.wire[5] : null;
      if ((0, uF.useLayoutEffect)((() => {
          if (!sF) return;
          const FF = sF.querySelector(".FortsClock"),
            cF = () => {
              IF.setTopBarBottom((null !== FF && void 0 !== FF ? FF : sF).getBoundingClientRect().bottom), IF.refreshRootFont()
            };
          cF();
          const KF = new ResizeObserver(cF);
          return KF.observe(sF), FF && KF.observe(FF), () => {
            KF.disconnect(), IF.setTopBarBottom(0)
          }
        }), [sF, iF, bF, IF]), "round" !== cF.wire[0]) return null;
      const [, rF, kF, QF, , YF] = cF.wire, zF = kF / QF * 100;
      return (0, eF.jsxs)("div", {
        ref: AF,
        className: oF()("FortsTopBar", `You-${rF}`, `Phase-${YF}`),
        style: null === iF ? void 0 : {
          top: iF
        },
        children: [(0, eF.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, eF.jsx)(DF, {
            className: "FortsCrestIcon"
          }), (0, eF.jsx)("span", {
            children: KF("snowballFortsHud:ice")
          }), "Ice" === rF && (0, eF.jsx)("em", {
            children: KF("snowballFortsHud:you")
          })]
        }), (0, eF.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, eF.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${zF}%`
            }
          }), (0, eF.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${zF}%`
            }
          }, kF)]
        }), (0, eF.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, eF.jsx)(LF, {
            className: "FortsCrestIcon"
          }), (0, eF.jsx)("span", {
            children: KF("snowballFortsHud:snow")
          }), "Snow" === rF && (0, eF.jsx)("em", {
            children: KF("snowballFortsHud:you")
          })]
        }), (0, eF.jsx)(EF, {
          round: cF
        })]
      })
    }));

    function EF(FF) {
      let {
        round: cF
      } = FF;
      const {
        t: IF
      } = (0, GF.F)(), KF = Math.max(0, Math.ceil((0, YF.e)(cF.endsAt)));
      if ("round" !== cF.wire[0]) return null;
      const sF = cF.wire[5],
        AF = "starting" === sF ? Math.ceil(cF.wire[4] / 1e3) : KF;
      return (0, eF.jsxs)("div", {
        className: oF()("FortsClock", {
          Urgent: "starting" !== sF && KF <= 10
        }),
        children: ["blizzard" === sF && (0, eF.jsx)("span", {
          className: "FortsClockTag",
          children: IF("snowballFortsHud:blizzard")
        }), "suddenDeath" === sF && (0, eF.jsx)("span", {
          className: "FortsClockTag",
          children: IF("snowballFortsHud:suddenDeath")
        }), (0, eF.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(AF / 60), ":", String(AF % 60).padStart(2, "0")]
        })]
      })
    }
    const gF = (0, uF.memo)((function(FF) {
      let {
        reticle: cF
      } = FF;
      return (0, eF.jsxs)("div", {
        className: "FortsReticle",
        ref: cF.bindElement,
        children: [(0, eF.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, eF.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, eF.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: ZF
            }
          }), (0, eF.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, eF.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, eF.jsx)(DF, {
          className: "FortsReticleHit"
        }), (0, eF.jsx)("div", {
          className: "FortsReticleFrost",
          ref: cF.bindFrost
        })]
      })
    }));

    function WF(FF) {
      let {
        self: cF
      } = FF;
      const {
        frost: IF,
        frostMax: KF,
        frozenEndsAt: sF
      } = cF;
      return IF <= 0 || 0 !== sF ? null : (0, eF.jsxs)(eF.Fragment, {
        children: [(0, eF.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: IF / KF
          }
        }), (0, eF.jsx)("div", {
          className: oF()("FortsFrostBar", {
            Danger: IF >= KF - 1
          }),
          children: Array.from({
            length: KF
          }, ((FF, cF) => (0, eF.jsx)("span", {
            className: oF()({
              Filled: cF < IF
            })
          }, cF)))
        })]
      })
    }

    function vF(FF) {
      let {
        self: cF,
        frozenByName: IF,
        markers: KF
      } = FF;
      const {
        t: sF
      } = (0, GF.F)(), AF = (0, YF.e)(cF.frozenEndsAt), uF = 0 !== cF.frozenEndsAt && AF > 0, iF = (0, YF.e)(cF.protectedEndsAt) > 0 && 0 !== cF.protectedEndsAt;
      return QF("FortsStateFrozen", uF), uF ? (0, eF.jsxs)("div", {
        className: oF()("FortsFrozen", {
          Thawing: cF.thawing
        }),
        children: [(0, eF.jsx)("div", {
          className: "FortsFrost"
        }), (0, eF.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, eF.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, eF.jsx)(DF, {
              className: "FortsFrozenIcon"
            }), sF("snowballFortsHud:frozen")]
          }), IF && (0, eF.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, eF.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: KF.bindArrow,
              children: "\u25b2"
            }), sF("snowballFortsHud:frozenBy", {
              name: IF
            })]
          }), (0, eF.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, eF.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, eF.jsx)("i", {
                style: {
                  animationDuration: `${cF.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*AF-cF.frozenMs)}ms`
                }
              }, cF.frozenEndsAt)
            }), (0, eF.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(AF)
            })]
          }), (0, eF.jsx)("div", {
            className: "FortsFrozenHint",
            children: cF.thawing ? sF("snowballFortsHud:thawing") : sF("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : iF ? (0, eF.jsx)("div", {
        className: "FortsSafe",
        children: sF("snowballFortsHud:safe")
      }) : null
    }
    const Fc = (0, uF.memo)((function(FF) {
        let {
          wire: cF,
          markers: IF
        } = FF;
        const {
          t: KF
        } = (0, GF.F)();
        return (0, eF.jsxs)("div", {
          ref: IF.bindRoot,
          className: "FortsMarkers",
          children: [(0, eF.jsxs)("div", {
            ref: IF.bindThawBar,
            className: "FortsThawBar",
            children: [(0, eF.jsx)("span", {
              children: KF("snowballFortsHud:thawingFriend")
            }), (0, eF.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, eF.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, eF.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, eF.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: cF.map(((FF, cF) => {
              let [KF] = FF;
              return "frozenFriend" === KF ? (0, eF.jsxs)("g", {
                ref: IF.bindRing(cF),
                children: [(0, eF.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, eF.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${KF}${cF}`) : null
            }))
          }), cF.map(((FF, cF) => {
            let [sF, , , , AF, , uF] = FF;
            return "streak" === sF ? (0, eF.jsxs)("div", {
              ref: IF.bindMarker(cF),
              className: "FortsMarker Kind-streak",
              children: [(0, eF.jsx)(xF, {
                className: "FortsMarkerIcon"
              }), (0, eF.jsx)("span", {
                children: KF("snowballFortsHud:streak", {
                  count: AF
                })
              })]
            }, `${sF}${cF}`) : "crate" === sF ? (0, eF.jsx)(nF, {
              ref: IF.bindMarker(cF),
              item: null !== uF && void 0 !== uF ? uF : ""
            }, `${sF}${cF}`) : "present" === sF ? (0, eF.jsxs)("div", {
              ref: IF.bindMarker(cF),
              className: "FortsMarker Kind-present",
              children: [(0, eF.jsx)(CF, {
                className: "FortsMarkerIcon"
              }), (0, eF.jsx)("span", {
                children: KF("snowballFortsHud:grab")
              })]
            }, `${sF}${cF}`) : (0, eF.jsxs)("div", {
              ref: IF.bindMarker(cF),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, eF.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, eF.jsx)(DF, {
                  className: "FortsMarkerIcon"
                }), (0, eF.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, eF.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, eF.jsx)("span", {
                className: "FortsThawOut",
                children: KF("snowballFortsHud:thaw")
              }), (0, eF.jsx)("span", {
                className: "FortsThawBlocked",
                children: KF("snowballFortsHud:thawBlocked")
              }), (0, eF.jsxs)("span", {
                className: "FortsThawIn",
                children: [KF("snowballFortsHud:thawStay"), " ", (0, eF.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${sF}${cF}`)
          }))]
        })
      })),
      cc = 180;

    function Ic(FF) {
      let {
        toast: cF,
        className: IF
      } = FF;
      const KF = function(FF) {
        const [, cF] = (0, uF.useState)(0);
        (0, uF.useEffect)((() => {
          if (!FF) return;
          const IF = [FF.until, FF.until + cc].map((FF => window.setTimeout((() => {
            cF((FF => FF + 1))
          }), Math.max(0, FF - performance.now()))));
          return () => {
            for (const FF of IF) window.clearTimeout(FF)
          }
        }), [FF]);
        const IF = performance.now();
        if (!FF || IF >= FF.until + cc) return "hidden";
        return IF >= FF.until ? "leaving" : "shown"
      }(cF);
      if ("hidden" === KF || !cF) return null;
      const [, sF, AF, iF, , bF] = cF.wire, rF = (0, eF.jsxs)("div", {
        className: oF()(IF, `Tone-${iF}`, {
          Leaving: "leaving" === KF,
          HasIcon: !!bF
        }),
        children: [(0, eF.jsx)(qF, {
          icon: bF,
          className: `${IF}Badge`
        }), (0, eF.jsxs)("div", {
          className: `${IF}Text`,
          children: [(0, eF.jsx)("div", {
            className: `${IF}Title`,
            children: sF
          }), AF && (0, eF.jsx)("div", {
            className: `${IF}Detail`,
            children: AF
          })]
        })]
      }, cF.key);
      return "FortsPlate" === IF ? (0, eF.jsx)("div", {
        className: oF()("FortsPlateWrap", {
          Leaving: "leaving" === KF
        }),
        children: rF
      }, cF.key) : rF
    }
    var Kc = IF(41517),
      sc = IF(41560);
    const Ac = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class uc {
      constructor(FF, cF, IF) {
        this.api = FF, this.localPlayerId = cF, this.store = IF, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = ic(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = FF => {
          this.bar = FF ? {
            root: FF,
            fill: FF.querySelector(".FortsThawBarFill"),
            seconds: FF.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = FF => {
          this.root = FF, this.shownSelfFrozen = !1
        }, this.bindArrow = FF => {
          this.arrow = FF, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.GV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = ic()
        }, window.addEventListener("resize", this.GV)
      }
      bindMarker(FF) {
        let cF = this.refs.get(FF);
        return cF || (cF = cF => {
          this.shownFlags.delete(FF), this.shownEdgeDeg.delete(FF), cF ? this.markers.set(FF, {
            marker: cF,
            meter: cF.querySelector(".FortsThawMeterFill"),
            seconds: cF.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(FF)
        }, this.refs.set(FF, cF)), cF
      }
      bindRing(FF) {
        let cF = this.ringRefs.get(FF);
        return cF || (cF = cF => {
          cF ? this.rings.set(FF, {
            group: cF,
            paths: [...cF.querySelectorAll("path")]
          }) : this.rings.delete(FF)
        }, this.ringRefs.set(FF, cF)), cF
      }
      setTopBarBottom(FF) {
        this.topBarBottom = FF
      }
      refreshRootFont() {
        this.rootFontPx = ic()
      }
      frame(FF) {
        const cF = (50 - FF.screenBandPct.y) / 100 * this.viewport.height,
          IF = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + cF
          },
          sF = this.api.checkValid(this.localPlayerId) ? this.api.VV(this.localPlayerId) : null,
          AF = performance.now(),
          uF = this.store.self.frozenEndsAt > AF;
        this.root && uF !== this.shownSelfFrozen && (this.shownSelfFrozen = uF, this.root.classList.toggle("SelfFrozen", uF)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((FF => {
          let [cF] = FF;
          return "frozenFriend" === cF
        })).length));
        let iF = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const bF = (this.touch ? 3 : 2.5) * this.rootFontPx,
          oF = this.store.markers.map(((FF, cF) => cF)).sort(((FF, cF) => {
            var IF, KF;
            return (null !== (IF = Ac[this.store.markers[FF][0]]) && void 0 !== IF ? IF : 9) - (null !== (KF = Ac[this.store.markers[cF][0]]) && void 0 !== KF ? KF : 9)
          }));
        for (const rF of oF) {
          const [cF, oF, GF, kF, QF, YF] = this.store.markers[rF], zF = this.markers.get(rF);
          if (!zF) continue;
          this.target[0] = oF, this.target[1] = GF + 3.3, this.target[2] = kF;
          const BF = FF.projectWorldPosToViewport(this.target),
            JF = null !== BF && void 0 !== BF ? BF : FF.projectWorldPosToScreenPos(this.target),
            SF = (0, sc.d)({
              x: JF.x,
              y: JF.y,
              text: BF
            }, IF, this.viewport),
            VF = !BF || SF.x !== JF.x || SF.y !== JF.y;
          if (VF && this.touch && SF.y > 55 && (SF.x = Math.min(SF.x, 78)), VF) {
            this.spreadOnEdge(SF);
            const FF = Math.round(180 * Math.atan2((SF.y - 50) / 100 * this.viewport.height, (SF.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(rF) !== FF && (this.shownEdgeDeg.set(rF, FF), zF.marker.style.setProperty("--edgeDeg", 5 * FF + "deg"))
          }
          VF || this.spreadOnScreen(SF);
          const tF = !VF && Math.hypot((SF.x - 50) / 100 * this.viewport.width, (SF.y - 50) / 100 * this.viewport.height) < bF;
          if (this.showFlags(rF, zF.marker, VF, tF), (0, Kc.d)(zF.marker, Math.round(100 * SF.x) / 100, Math.round(100 * SF.y) / 100), "frozenFriend" === cF) {
            const cF = sF && !uF ? Math.hypot(sF[0] - oF, sF[2] - kF) : 1 / 0,
              IF = this.runThaw(rF, zF, cF <= KF, QF, YF, AF);
            cF <= KF && (iF = Math.max(iF, IF)), this.drawRing(rF, FF, oF, GF, kF, cF)
          }
        }
        this.showBar(iF), this.turnArrow(FF.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.GV), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(FF, cF, IF, KF, AF, uF) {
        let iF = this.thaw.get(FF);
        iF || (iF = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(FF, iF)), IF && !iF.inRange && (iF.enteredAt = uF);
        let bF = 0;
        var oF;
        (AF && (bF = KF + (uF - this.store.markersAt) / sF * 100), IF && (bF = Math.max(bF, (uF - iF.enteredAt) / sF * 100)), bF = IF || AF ? Math.min(100, Math.max(bF, iF.shownPct)) : 0, IF !== iF.inRange && (iF.inRange = IF, cF.marker.classList.toggle("InRange", IF)), Math.round(bF) !== Math.round(iF.shownPct)) && (null === (oF = cF.meter) || void 0 === oF || oF.style.setProperty("stroke-dashoffset", String(100 - Math.round(bF))));
        iF.shownPct = bF;
        const rF = bc(bF);
        return cF.seconds && rF !== iF.seconds && (iF.seconds = rF, cF.seconds.textContent = rF), bF
      }
      showFlags(FF, cF, IF, KF) {
        const sF = (IF ? 1 : 0) | (KF ? 2 : 0);
        this.shownFlags.get(FF) === sF && this.shownMarkerEls.get(FF) === cF || (this.shownFlags.set(FF, sF), this.shownMarkerEls.set(FF, cF), cF.classList.toggle("AtEdge", IF), cF.classList.toggle("NearCentre", KF))
      }
      spreadOnScreen(FF) {
        const {
          width: cF,
          height: IF
        } = this.viewport;
        for (let KF = 0; KF < 4; KF++) {
          const KF = this.screenPlaced.find((KF => Math.hypot((KF.x - FF.x) / 100 * cF, (KF.y - FF.y) / 100 * IF) < 52));
          if (!KF) break;
          const sF = FF.x >= KF.x ? 1 : -1;
          FF.x = Math.max(2, Math.min(98, KF.x + sF * (60 / cF) * 100))
        }
        this.screenPlaced.push({
          x: FF.x,
          y: FF.y
        })
      }
      spreadOnEdge(FF) {
        const {
          width: cF,
          height: IF
        } = this.viewport, KF = Math.abs(FF.x - 50) / 100 >= Math.abs(FF.y - 50) / 100 - .001 && (FF.x < 10 || FF.x > 90);
        for (let sF = 0; sF < 6; sF++) {
          if (!this.edgePlaced.some((KF => Math.hypot((KF.x - FF.x) / 100 * cF, (KF.y - FF.y) / 100 * IF) < 48))) break;
          KF ? FF.y = Math.min(90, FF.y + 48 / IF * 100) : FF.x = Math.min(90, FF.x + 48 / cF * 100)
        }
        this.edgePlaced.push({
          x: FF.x,
          y: FF.y
        })
      }
      showBar(FF) {
        var cF;
        if (!this.bar) return;
        const IF = Math.round(FF);
        if (IF === this.barShownPct) return;
        const KF = IF >= 0;
        if (KF !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", KF), this.barShownPct = IF, IF < 0) return;
        null === (cF = this.bar.fill) || void 0 === cF || cF.style.setProperty("transform", `scaleX(${IF/100})`);
        const sF = bc(FF);
        this.bar.seconds && sF !== this.barSeconds && (this.barSeconds = sF, this.bar.seconds.textContent = sF)
      }
      keepThawFor(FF) {
        FF !== this.shownCount && (this.shownCount = FF, this.thaw.clear())
      }
      drawRing(FF, cF, IF, sF, AF, uF) {
        var iF;
        const bF = this.rings.get(FF);
        if (!bF) return;
        const oF = uF <= KF;
        bF.group.classList.contains("InRange") !== oF && bF.group.classList.toggle("InRange", oF);
        let rF = "";
        if (uF <= 24) {
          let FF = !1;
          for (let uF = 0; uF <= 40; uF++) {
            const iF = uF / 40 * Math.PI * 2;
            this.target[0] = IF + Math.cos(iF) * KF, this.target[1] = sF + .06, this.target[2] = AF + Math.sin(iF) * KF;
            const bF = cF.projectWorldPosToViewport(this.target);
            bF ? (rF += `${FF?"L":"M"}${bF.x.toFixed(2)} ${bF.y.toFixed(2)}`, FF = !0) : FF = !1
          }
        }
        if ((null === (iF = bF.paths[0]) || void 0 === iF ? void 0 : iF.getAttribute("d")) !== rF)
          for (const KF of bF.paths) KF.setAttribute("d", rF)
      }
      turnArrow(FF) {
        const [cF, IF, KF] = this.store.frozenBy;
        if (!this.arrow || !cF || !this.api.checkValid(this.localPlayerId)) return;
        const sF = this.api.VV(this.localPlayerId),
          AF = Math.round(180 * (Math.atan2(IF - sF[0], KF - sF[2]) - FF) / Math.PI);
        AF !== this.shownArrowDeg && (this.shownArrowDeg = AF, this.arrow.style.transform = `rotate(${AF}deg)`)
      }
    }
    const ic = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      bc = FF => `${Math.max(0,(100-FF)/100*1.5).toFixed(1)}s`,
      oc = "FortsHudActive";
    class rc {
      constructor(FF, cF, IF) {
        this.api = FF, this.localPlayerId = cF, this.store = IF, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = FF => {
          this.element = FF, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = FF => {
          this.frostElement = FF
        }, document.body.classList.add(oc)
      }
      frame() {
        const FF = this.element;
        if (!FF) return;
        const cF = performance.now(),
          {
            reloadEndsAt: IF,
            reloadMs: KF,
            frozenEndsAt: sF
          } = this.store.self,
          AF = sF > cF,
          uF = Math.max(0, IF - cF),
          iF = Math.round(48 * (1 - Math.min(1, uF / KF))) / 48;
        iF !== this.shownFill && (this.shownFill = iF, FF.style.setProperty("--fortsReload", String(iF)));
        const bF = 0 === uF;
        bF !== this.shownReady && (bF && !1 === this.shownReady && !AF && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = bF, FF.classList.toggle("Ready", bF)), AF !== this.shownFrozen && (this.shownFrozen = AF, FF.classList.toggle("Frozen", AF))
      }
      hit(FF) {
        let [, cF, IF, KF] = FF;
        if (this.flash("Chip", 250), cF) return this.flash("Hit", 450), void this.showTargetFrost(KF, KF);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * IF), this.showTargetFrost(IF, KF)
      }
      showTargetFrost(FF, cF) {
        const IF = this.frostElement;
        IF && (IF.replaceChildren(...Array.from({
          length: cF
        }, ((cF, IF) => {
          const KF = document.createElement("span");
          return KF.className = IF < FF ? "Filled" : "", KF
        }))), IF.classList.toggle("Full", FF >= cF), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: FF,
          frozenEndsAt: cF
        } = this.store.self, IF = performance.now();
        FF <= IF || cF > IF || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const FF of this.timers.values()) window.clearTimeout(FF);
        document.body.classList.remove(oc), this.element = null
      }
      flash(FF, cF) {
        const IF = this.element;
        IF && (IF.classList.remove(FF), IF.offsetWidth, IF.classList.add(FF), window.clearTimeout(this.timers.get(FF)), this.timers.set(FF, window.setTimeout((() => {
          IF.classList.remove(FF)
        }), cF)))
      }
    }
    var Gc = IF(3339),
      kc = IF(120);
    const Qc = [22, 7, 22],
      Yc = [6, 8],
      zc = .35,
      Bc = 1 / .6,
      Jc = {
        light: 30,
        heavy: 120
      },
      Sc = {
        light: 12,
        heavy: 50
      };
    class Vc {
      constructor(FF) {
        this.store = FF, this.tier = (0, kc.isMobile)() ? Sc : Jc, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(FF, cF) {
        var IF;
        const KF = performance.now(),
          sF = 0 === this.lastMs ? 0 : Math.min(KF - this.lastMs, 250) / 1e3;
        this.lastMs = KF;
        const AF = this.perS();
        if (AF <= 0 || !FF.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + AF * sF, AF / 4);
        const uF = Math.floor(this.budget);
        if (uF < 1) return;
        this.budget -= uF, this.at[0] = cF[0], this.at[1] = cF[1] + 10, this.at[2] = cF[2];
        const iF = null !== (IF = this.system) && void 0 !== IF ? IF : this.create(FF);
        iF.moveTo(this.at, Qc), iF.emit(uF)
      }
      dispose() {
        var FF;
        null === (FF = this.system) || void 0 === FF || FF.dispose(), this.system = null
      }
      perS() {
        const FF = this.store.round.wire;
        return "round" !== FF[0] ? 0 : "blizzard" === FF[5] || "suddenDeath" === FF[5] ? this.tier.heavy : this.tier.light
      }
      create(FF) {
        return this.system = FF.createParticles({
          texture: "square_particle",
          capacity: Math.ceil(this.tier.heavy * Yc[1]),
          minLifeTime: Yc[0] / Bc,
          maxLifeTime: Yc[1] / Bc,
          minEmitPower: 2 * Bc,
          maxEmitPower: 2 * Bc * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [zc, -1, zc],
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
          blendMode: Gc.g.Standard
        }, {
          pos: this.at,
          half: Qc
        }), this.system
      }
    }
    class tc {
      constructor(FF) {
        this.api = FF, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(FF, cF, IF) {
        const KF = document.createElement("div");
        KF.className = IF ? "FortsSplat Froze" : "FortsSplat", KF.hidden = !0;
        for (let sF = 0; sF < 8; sF++) {
          const FF = document.createElement("i");
          FF.style.rotate = 45 * sF + "deg", KF.append(FF)
        }
        if (IF) {
          const FF = document.createElement("b");
          FF.textContent = "FROZEN!", KF.append(FF)
        }
        this.root.append(KF), this.splats.push({
          element: KF,
          victimId: FF,
          feet: cF,
          until: performance.now() + (IF ? 800 : 450)
        })
      }
      frame(FF) {
        if (0 === this.splats.length) return;
        const cF = performance.now();
        this.splats = this.splats.filter((IF => {
          var KF;
          if (cF >= IF.until) return IF.element.remove(), !1;
          const sF = null !== (KF = this.api.getPositionView(IF.victimId)) && void 0 !== KF ? KF : IF.feet;
          this.target[0] = sF[0], this.target[1] = sF[1] + 1.1, this.target[2] = sF[2];
          const AF = FF.projectWorldPosToViewport(this.target);
          return (0, Kc.e)(IF.element, !AF), AF && (0, Kc.d)(IF.element, AF.x, AF.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const Rc = function(FF, cF, IF, KF) {
      let {
        localPlayerId: sF
      } = KF;
      const AF = new MF;
      let bF = null,
        oF = null,
        rF = null;
      const GF = new Vc(AF);
      let kF = null,
        QF = null;
      return {
        onCreate: FF => {
          kF = FF, bF = new rc(FF, sF, AF), oF = new uc(FF, sF, AF), rF = new tc(FF), QF = (0, iF.Y)((0, uF.createElement)(NF, {
            store: AF,
            reticle: bF,
            markers: oF
          }))
        },
        onClose: () => {
          var FF, cF, IF, KF;
          null === (FF = QF) || void 0 === FF || FF(), null === (cF = bF) || void 0 === cF || cF.dispose(), bF = null, null === (IF = oF) || void 0 === IF || IF.dispose(), oF = null, null === (KF = rF) || void 0 === KF || KF.dispose(), rF = null, GF.dispose(), kF = null
        },
        onAfterRender: (FF, cF) => {
          var IF, KF, AF;
          null === (IF = bF) || void 0 === IF || IF.frame(), null === (KF = oF) || void 0 === KF || KF.frame(cF), null === (AF = rF) || void 0 === AF || AF.frame(cF), kF && GF.onAfterRender(kF, kF.getPositionView(sF))
        },
        onPlayerClick: FF => {
          var cF;
          FF === sF && (null === (cF = bF) || void 0 === cF || cF.tapped())
        },
        onReceivedMessageFromServer: (FF, cF) => {
          switch (FF) {
            case "fortsRound":
              AF.receiveRound(cF);
              break;
            case "fortsSelf":
              AF.receiveSelf(cF);
              break;
            case "fortsToast":
              AF.receiveToast(cF);
              break;
            case "fortsHit": {
              var IF, KF;
              const FF = cF;
              null === (IF = bF) || void 0 === IF || IF.hit(FF), null === (KF = rF) || void 0 === KF || KF.add(FF[4], [FF[5], FF[6], FF[7]], FF[1]);
              break
            }
            case "fortsFrozenBy":
              AF.receiveFrozenBy(cF);
              break;
            case "fortsMarkers":
              AF.receiveMarkers(cF);
              break;
            case "fortsBoard":
              AF.receiveBoard(cF);
              break;
            case "fortsItem":
              AF.receiveItem(cF);
              break;
            case "fortsRoundEnd":
              AF.receiveRoundEnd(cF)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);