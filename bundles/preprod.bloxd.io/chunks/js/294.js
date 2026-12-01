export const id = 294;
export const ids = [294];
export const modules = {
  42125: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => hj
    });
    const HF = 2.5,
      oF = 1500,
      vF = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var WF = pF(51),
      tF = pF(3581),
      KF = pF(1233),
      zF = pF.n(KF),
      CF = pF(38984),
      qF = pF(1314),
      gF = pF(1659);

    function iF(FF, jF) {
      (0, WF.useLayoutEffect)((() => {
        if (!jF) return;
        const pF = document.documentElement.classList;
        return pF.add(FF), () => {
          pF.remove(FF)
        }
      }), [FF, jF])
    }
    var lF = pF(39019),
      sF = pF(23);
    const ZF = "fortsRoundChanged",
      yF = "fortsSelfChanged",
      JF = "fortsToastChanged",
      RF = "fortsMarkersChanged",
      DF = "fortsRoundEndChanged",
      hF = "fortsFrozenByChanged",
      bF = "fortsItemChanged",
      OF = "fortsBoardChanged";
    class YF {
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
        let jF = "round" === FF[0] && "starting" !== FF[5] ? performance.now() + FF[4] : 0;
        const pF = this.round.endsAt;
        0 !== jF && 0 !== pF && Math.abs(jF - pF) < 1e3 && (jF = pF), this.round = {
          wire: FF,
          endsAt: jF
        }, "round" === FF[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), sF.l.Hq(ZF, this.round, !0)
      }
      receiveSelf(FF) {
        let [jF, pF, HF, oF, vF, WF, tF] = FF;
        const KF = performance.now(),
          zF = this.self.frozenEndsAt > KF;
        this.self = {
          reloadEndsAt: KF + jF,
          reloadMs: Math.max(1, pF),
          frozenEndsAt: HF > 0 ? KF + HF : 0,
          frozenMs: HF > 0 ? zF ? this.self.frozenMs : HF : 1,
          thawing: oF,
          protectedEndsAt: vF > 0 ? KF + vF : 0,
          frost: WF,
          frostMax: Math.max(1, tF)
        }, sF.l.Hq(yF, this.self, !0)
      }
      receiveToast(FF) {
        this.toasts = {
          ...this.toasts,
          [FF[0]]: {
            wire: FF,
            key: ++this.toastKey,
            until: performance.now() + FF[4]
          }
        }, sF.l.Hq(JF, this.toasts, !0)
      }
      receiveMarkers(FF) {
        this.markers = FF, this.markersAt = performance.now(), sF.l.Hq(RF, this.markers, !0)
      }
      receiveRoundEnd(FF) {
        const jF = "roundEnd" === FF[0] ? performance.now() + FF[6] : 0;
        this.roundEnd = {
          wire: FF,
          key: this.roundEnd.key + 1,
          nextAt: jF
        }, sF.l.Hq(DF, this.roundEnd, !0)
      }
      receiveItem(FF) {
        let [jF, pF, HF, oF] = FF;
        this.item = {
          item: jF,
          charges: pF,
          endsAt: performance.now() + HF,
          ms: Math.max(1, oF)
        }, sF.l.Hq(bF, this.item, !0)
      }
      receiveBoard(FF) {
        this.board = FF, sF.l.Hq(OF, this.board, !0)
      }
      receiveFrozenBy(FF) {
        this.frozenBy = FF, sF.l.Hq(hF, this.frozenBy, !0)
      }
    }
    var XF = pF(1429);

    function QF(FF) {
      let {
        className: jF
      } = FF;
      return (0, XF.jsx)("svg", {
        className: jF,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, XF.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((FF => (0, XF.jsxs)("g", {
            transform: `rotate(${FF})`,
            children: [(0, XF.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, XF.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, XF.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, FF)))
        })
      })
    }

    function mF(FF) {
      let {
        className: jF
      } = FF;
      return (0, XF.jsxs)("svg", {
        className: jF,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, XF.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, XF.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, XF.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, XF.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, XF.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, XF.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, XF.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function IF(FF) {
      let {
        className: jF
      } = FF;
      return (0, XF.jsxs)("svg", {
        className: jF,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, XF.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, XF.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, XF.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, XF.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function MF(FF) {
      let {
        className: jF
      } = FF;
      return (0, XF.jsx)("svg", {
        className: jF,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, XF.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const TF = {
      gift: {
        Icon: IF,
        fill: "Gold"
      },
      crate: {
        Icon: function(FF) {
          let {
            className: jF
          } = FF;
          return (0, XF.jsxs)("svg", {
            className: jF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, XF.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, XF.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, XF.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, XF.jsx)("rect", {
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
            className: jF
          } = FF;
          return (0, XF.jsxs)("svg", {
            className: jF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, XF.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, XF.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, XF.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, XF.jsx)("path", {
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
            className: jF
          } = FF;
          return (0, XF.jsxs)("svg", {
            className: jF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, XF.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, XF.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, XF.jsx)("path", {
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
            className: jF
          } = FF;
          return (0, XF.jsxs)("svg", {
            className: jF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, XF.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, XF.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, XF.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, XF.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, XF.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, XF.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, XF.jsx)("circle", {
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
            className: jF
          } = FF;
          return (0, XF.jsxs)("svg", {
            className: jF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, XF.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, XF.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, XF.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, XF.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, XF.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, XF.jsx)("circle", {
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
            className: jF
          } = FF;
          return (0, XF.jsxs)("svg", {
            className: jF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, XF.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, XF.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: QF,
        fill: "Ice"
      },
      snowman: {
        Icon: mF,
        fill: "Ice"
      },
      star: {
        Icon: MF,
        fill: "Pine"
      },
      wall: {
        Icon: function(FF) {
          let {
            className: jF
          } = FF;
          return (0, XF.jsxs)("svg", {
            className: jF,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, XF.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, XF.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function LF(FF) {
      let {
        icon: jF,
        className: pF
      } = FF;
      if (!jF || !(jF in TF)) return null;
      const {
        Icon: HF,
        fill: oF
      } = TF[jF];
      return (0, XF.jsx)("div", {
        className: `FortsBadge Fill-${oF}${pF?` ${pF}`:""}`,
        children: (0, XF.jsx)(HF, {})
      })
    }
    var xF = pF(36217);

    function fF(FF) {
      const [jF, pF] = (0, WF.useState)(null);
      return (0, WF.useLayoutEffect)((() => {
        if (!FF) return;
        const jF = [xF.f, xF.i].map((FF => document.querySelector(`.${FF}`))).filter((FF => null !== FF)),
          HF = () => {
            const HF = FF.getBoundingClientRect();
            let oF = null;
            for (const FF of jF) {
              const jF = FF.getBoundingClientRect();
              var vF;
              if (jF.width > 0 && HF.left < jF.right + xF.d && HF.right > jF.left - xF.d) oF = Math.max(null !== (vF = oF) && void 0 !== vF ? vF : 0, Math.ceil(jF.bottom) + xF.d / 2)
            }
            pF(oF)
          };
        HF();
        const oF = new ResizeObserver(HF);
        oF.observe(FF);
        for (const FF of jF) oF.observe(FF);
        return window.addEventListener("resize", HF), () => {
          oF.disconnect(), window.removeEventListener("resize", HF)
        }
      }), [FF]), jF
    }
    const aF = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      VF = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function EF(FF) {
      let {
        toast: jF,
        team: pF
      } = FF;
      const {
        t: HF
      } = (0, qF.C)(), oF = function(FF) {
        const [, jF] = (0, WF.useState)(0);
        return (0, WF.useEffect)((() => {
          const pF = FF ? FF.until - performance.now() : 0;
          if (pF <= 0) return;
          const HF = window.setTimeout((() => {
            jF((FF => FF + 1))
          }), pF);
          return () => {
            window.clearTimeout(HF)
          }
        }), [FF]), null !== FF && FF.until > performance.now()
      }(jF), [vF, tF] = (0, WF.useState)(null), KF = fF(vF), CF = Boolean(oF && jF);
      return iF("FortsStateIntro", CF), CF && jF ? (0, XF.jsxs)("div", {
        ref: tF,
        className: zF()("FortsIntro", `Team-${pF}`),
        style: null === KF ? void 0 : {
          top: KF
        },
        children: [jF.wire[1] && (0, XF.jsx)("div", {
          className: "FortsIntroMap",
          children: jF.wire[1]
        }), (0, XF.jsx)("div", {
          className: "FortsIntroLead",
          children: HF("snowballFortsHud:youreOn")
        }), (0, XF.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === pF ? (0, XF.jsx)(QF, {
            className: "FortsIntroCrest"
          }) : (0, XF.jsx)(mF, {
            className: "FortsIntroCrest"
          }), HF(wF[pF])]
        }), (0, XF.jsx)("div", {
          className: "FortsIntroGoal",
          children: jF.wire[2]
        }), (0, XF.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, XF.jsx)(dF, {
            icon: "snowflake",
            text: HF("snowballFortsHud:stepThrow")
          }), (0, XF.jsx)(dF, {
            icon: "wall",
            text: HF("snowballFortsHud:stepBuild")
          }), (0, XF.jsx)(dF, {
            icon: "snowman",
            text: HF("snowballFortsHud:stepThaw")
          })]
        })]
      }, jF.key) : null
    }

    function dF(FF) {
      let {
        icon: jF,
        text: pF
      } = FF;
      return (0, XF.jsxs)("div", {
        className: "FortsStep",
        children: [(0, XF.jsx)(LF, {
          icon: jF,
          className: "FortsStepBadge"
        }), (0, XF.jsx)("span", {
          children: pF
        })]
      })
    }
    const nF = (0, WF.memo)((function(FF) {
      let {
        store: jF
      } = FF;
      const {
        t: pF
      } = (0, qF.C)(), HF = (0, gF.j)(DF, jF.roundEnd), oF = Math.max(0, Math.ceil((0, lF.e)(HF.nextAt))), vF = "roundEnd" === HF.wire[0];
      if (iF("FortsStateRoundOver", vF), !vF) return null;
      const [, WF, tF, KF, CF, sF, , ZF] = HF.wire;
      return (0, XF.jsxs)("div", {
        className: zF()("FortsRoundEnd", `Result-${WF}`, tF && `Winner-${tF}`),
        children: [(0, XF.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, XF.jsx)("div", {
            className: "FortsRibbon",
            children: (0, XF.jsx)("span", {
              children: pF(aF[WF])
            })
          })
        }), tF && (0, XF.jsx)("div", {
          className: "FortsRoundEndSub",
          children: pF("snowballFortsHud:teamWins", {
            team: pF(wF[tF])
          })
        }), (0, XF.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, XF.jsx)(QF, {
            className: "FortsRoundEndCrest Ice"
          }), (0, XF.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, XF.jsx)("i", {
              style: {
                width: KF / CF * 100 + "%"
              }
            }), (0, XF.jsx)("b", {
              style: {
                left: KF / CF * 100 + "%"
              }
            })]
          }), (0, XF.jsx)(mF, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), sF.length > 0 && (0, XF.jsx)("div", {
          className: "FortsAwards",
          children: sF.map((FF => {
            let [jF, HF, oF, vF] = FF;
            return (0, XF.jsxs)("div", {
              className: zF()("FortsAward", `Team-${vF}`),
              children: [(0, XF.jsx)("div", {
                className: "FortsAwardTitle",
                children: pF(VF[jF].title)
              }), (0, XF.jsx)("div", {
                className: zF()("FortsAwardName", {
                  Long: HF.length > 14
                }),
                children: HF
              }), (0, XF.jsx)("div", {
                className: "FortsAwardValue",
                children: pF(VF[jF].count, {
                  count: oF
                })
              })]
            }, jF)
          }))
        }), (0, XF.jsxs)("div", {
          className: "FortsNextRound",
          children: [pF("snowballFortsHud:nextRound", {
            seconds: oF
          }), ZF && (0, XF.jsx)("b", {
            children: pF("snowballFortsHud:nextMap", {
              map: ZF
            })
          })]
        })]
      }, HF.key)
    }));

    function BF(FF) {
      let {
        store: jF
      } = FF;
      const {
        t: pF
      } = (0, qF.C)(), [HF, oF] = (0, gF.j)(OF, jF.board);
      return HF || 0 !== oF.length ? (0, XF.jsxs)("div", {
        className: "FortsStarBoard",
        children: [HF && (0, XF.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [pF("snowballFortsHud:nextMapLabel"), (0, XF.jsx)("b", {
            children: HF
          })]
        }), oF.length > 0 && (0, XF.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, XF.jsx)(MF, {
            className: "FortsStarBoardIcon"
          }), pF("snowballFortsHud:starBoard")]
        }), oF.map(((FF, jF) => {
          let [pF, HF] = FF;
          return (0, XF.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, XF.jsx)("b", {
              children: jF + 1
            }), (0, XF.jsx)("span", {
              children: pF
            }), (0, XF.jsxs)("em", {
              children: ["\u2b50 ", HF]
            })]
          }, pF)
        })), oF.length > 0 && (0, XF.jsx)("div", {
          className: "FortsStarBoardHint",
          children: pF("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const AF = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      UF = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function eF(FF) {
      let {
        store: jF
      } = FF;
      const {
        t: pF
      } = (0, qF.C)(), HF = (0, gF.j)(bF, jF.item), oF = (0, lF.e)(HF.endsAt);
      if (!HF.item || oF <= 0) return null;
      const WF = vF[HF.item];
      return (0, XF.jsxs)("div", {
        className: zF()("FortsItemChip", `Item-${HF.item}`),
        children: [(0, XF.jsx)(LF, {
          icon: HF.item,
          className: "FortsItemBadge"
        }), (0, XF.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, XF.jsxs)("div", {
            className: "FortsItemName",
            children: [pF(AF[HF.item]), WF > 0 && (0, XF.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: WF
              }, ((FF, jF) => (0, XF.jsx)("i", {
                className: zF()({
                  Spent: jF >= HF.charges
                })
              }, jF)))
            })]
          }), (0, XF.jsx)("div", {
            className: "FortsItemHint",
            children: pF(UF[HF.item])
          }), (0, XF.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, XF.jsx)("i", {
              style: {
                animationDuration: `${HF.ms}ms`,
                animationDelay: `${Math.round(1e3*oF-HF.ms)}ms`
              }
            })
          })]
        })]
      }, `${HF.item}${HF.endsAt}`)
    }
    const GF = (0, WF.forwardRef)((function(FF, jF) {
        let {
          item: pF
        } = FF;
        const {
          t: HF
        } = (0, qF.C)(), {
          Icon: oF,
          fill: vF
        } = TF[pF && pF in TF ? pF : "crate"];
        return (0, XF.jsxs)("div", {
          ref: jF,
          className: "FortsMarker Kind-crate",
          children: [(0, XF.jsx)("div", {
            className: `FortsCrateBadge Fill-${vF}`,
            children: (0, XF.jsx)(oF, {
              className: "FortsMarkerIcon"
            })
          }), (0, XF.jsx)("span", {
            children: HF(pF && pF in AF ? AF[pF] : "snowballFortsHud:grab")
          })]
        })
      })),
      SF = 2 * Math.PI * 15,
      wF = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function cF(FF) {
      let {
        store: jF,
        reticle: pF,
        markers: HF
      } = FF;
      const oF = (0, gF.j)(ZF, jF.round),
        vF = (0, gF.j)(yF, jF.self),
        WF = (0, gF.j)(JF, jF.toasts),
        tF = (0, gF.j)(RF, jF.markers),
        KF = (0, gF.j)(hF, jF.frozenBy),
        zF = "roundEnd" === (0, gF.j)(DF, jF.roundEnd).wire[0],
        qF = "round" === oF.wire[0] ? oF.wire[1] : null;
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)(Fj, {
          wire: tF,
          markers: HF
        }), (0, XF.jsx)(NF, {
          self: vF,
          frozenByName: KF[0],
          markers: HF
        }), !zF && (0, XF.jsx)(uF, {
          round: oF,
          markers: HF
        }), (0, XF.jsx)(kF, {
          reticle: pF
        }), (0, XF.jsx)(PF, {
          self: vF
        }), (0, XF.jsx)(pj, {
          toast: WF.big,
          className: "FortsBig"
        }), qF && (0, XF.jsx)(EF, {
          toast: WF.intro,
          team: qF
        }), (0, XF.jsx)(nF, {
          store: jF
        }), !qF && !zF && (0, XF.jsx)(BF, {
          store: jF
        }), (0, XF.jsxs)(CF.h, {
          children: [(0, XF.jsx)(eF, {
            store: jF
          }), (0, XF.jsx)(pj, {
            toast: WF.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const uF = (0, WF.memo)((function(FF) {
      let {
        round: jF,
        markers: pF
      } = FF;
      const {
        t: HF
      } = (0, qF.C)(), [oF, vF] = (0, WF.useState)(null), tF = fF(oF), KF = "round" === jF.wire[0] ? jF.wire[5] : null;
      if ((0, WF.useLayoutEffect)((() => {
          if (!oF) return;
          const FF = oF.querySelector(".FortsClock"),
            jF = () => {
              pF.setTopBarBottom((null !== FF && void 0 !== FF ? FF : oF).getBoundingClientRect().bottom), pF.refreshRootFont()
            };
          jF();
          const HF = new ResizeObserver(jF);
          return HF.observe(oF), FF && HF.observe(FF), () => {
            HF.disconnect(), pF.setTopBarBottom(0)
          }
        }), [oF, tF, KF, pF]), "round" !== jF.wire[0]) return null;
      const [, CF, gF, iF, , lF] = jF.wire, sF = gF / iF * 100;
      return (0, XF.jsxs)("div", {
        ref: vF,
        className: zF()("FortsTopBar", `You-${CF}`, `Phase-${lF}`),
        style: null === tF ? void 0 : {
          top: tF
        },
        children: [(0, XF.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, XF.jsx)(QF, {
            className: "FortsCrestIcon"
          }), (0, XF.jsx)("span", {
            children: HF("snowballFortsHud:ice")
          }), "Ice" === CF && (0, XF.jsx)("em", {
            children: HF("snowballFortsHud:you")
          })]
        }), (0, XF.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, XF.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${sF}%`
            }
          }), (0, XF.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${sF}%`
            }
          }, gF)]
        }), (0, XF.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, XF.jsx)(mF, {
            className: "FortsCrestIcon"
          }), (0, XF.jsx)("span", {
            children: HF("snowballFortsHud:snow")
          }), "Snow" === CF && (0, XF.jsx)("em", {
            children: HF("snowballFortsHud:you")
          })]
        }), (0, XF.jsx)(rF, {
          round: jF
        })]
      })
    }));

    function rF(FF) {
      let {
        round: jF
      } = FF;
      const {
        t: pF
      } = (0, qF.C)(), HF = Math.max(0, Math.ceil((0, lF.e)(jF.endsAt)));
      if ("round" !== jF.wire[0]) return null;
      const oF = jF.wire[5],
        vF = "starting" === oF ? Math.ceil(jF.wire[4] / 1e3) : HF;
      return (0, XF.jsxs)("div", {
        className: zF()("FortsClock", {
          Urgent: "starting" !== oF && HF <= 10
        }),
        children: ["blizzard" === oF && (0, XF.jsx)("span", {
          className: "FortsClockTag",
          children: pF("snowballFortsHud:blizzard")
        }), "suddenDeath" === oF && (0, XF.jsx)("span", {
          className: "FortsClockTag",
          children: pF("snowballFortsHud:suddenDeath")
        }), (0, XF.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(vF / 60), ":", String(vF % 60).padStart(2, "0")]
        })]
      })
    }
    const kF = (0, WF.memo)((function(FF) {
      let {
        reticle: jF
      } = FF;
      return (0, XF.jsxs)("div", {
        className: "FortsReticle",
        ref: jF.bindElement,
        children: [(0, XF.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, XF.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, XF.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: SF
            }
          }), (0, XF.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, XF.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, XF.jsx)(QF, {
          className: "FortsReticleHit"
        }), (0, XF.jsx)("div", {
          className: "FortsReticleFrost",
          ref: jF.bindFrost
        })]
      })
    }));

    function PF(FF) {
      let {
        self: jF
      } = FF;
      const {
        frost: pF,
        frostMax: HF,
        frozenEndsAt: oF
      } = jF;
      return pF <= 0 || 0 !== oF ? null : (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: pF / HF
          }
        }), (0, XF.jsx)("div", {
          className: zF()("FortsFrostBar", {
            Danger: pF >= HF - 1
          }),
          children: Array.from({
            length: HF
          }, ((FF, jF) => (0, XF.jsx)("span", {
            className: zF()({
              Filled: jF < pF
            })
          }, jF)))
        })]
      })
    }

    function NF(FF) {
      let {
        self: jF,
        frozenByName: pF,
        markers: HF
      } = FF;
      const {
        t: oF
      } = (0, qF.C)(), vF = (0, lF.e)(jF.frozenEndsAt), WF = 0 !== jF.frozenEndsAt && vF > 0, tF = (0, lF.e)(jF.protectedEndsAt) > 0 && 0 !== jF.protectedEndsAt;
      return iF("FortsStateFrozen", WF), WF ? (0, XF.jsxs)("div", {
        className: zF()("FortsFrozen", {
          Thawing: jF.thawing
        }),
        children: [(0, XF.jsx)("div", {
          className: "FortsFrost"
        }), (0, XF.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, XF.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, XF.jsx)(QF, {
              className: "FortsFrozenIcon"
            }), oF("snowballFortsHud:frozen")]
          }), pF && (0, XF.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, XF.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: HF.bindArrow,
              children: "\u25b2"
            }), oF("snowballFortsHud:frozenBy", {
              name: pF
            })]
          }), (0, XF.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, XF.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, XF.jsx)("i", {
                style: {
                  animationDuration: `${jF.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*vF-jF.frozenMs)}ms`
                }
              }, jF.frozenEndsAt)
            }), (0, XF.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(vF)
            })]
          }), (0, XF.jsx)("div", {
            className: "FortsFrozenHint",
            children: jF.thawing ? oF("snowballFortsHud:thawing") : oF("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : tF ? (0, XF.jsx)("div", {
        className: "FortsSafe",
        children: oF("snowballFortsHud:safe")
      }) : null
    }
    const Fj = (0, WF.memo)((function(FF) {
        let {
          wire: jF,
          markers: pF
        } = FF;
        const {
          t: HF
        } = (0, qF.C)();
        return (0, XF.jsxs)("div", {
          ref: pF.bindRoot,
          className: "FortsMarkers",
          children: [(0, XF.jsxs)("div", {
            ref: pF.bindThawBar,
            className: "FortsThawBar",
            children: [(0, XF.jsx)("span", {
              children: HF("snowballFortsHud:thawingFriend")
            }), (0, XF.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, XF.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, XF.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, XF.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: jF.map(((FF, jF) => {
              let [HF] = FF;
              return "frozenFriend" === HF ? (0, XF.jsxs)("g", {
                ref: pF.bindRing(jF),
                children: [(0, XF.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, XF.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${HF}${jF}`) : null
            }))
          }), jF.map(((FF, jF) => {
            let [oF, , , , vF, , WF] = FF;
            return "streak" === oF ? (0, XF.jsxs)("div", {
              ref: pF.bindMarker(jF),
              className: "FortsMarker Kind-streak",
              children: [(0, XF.jsx)(MF, {
                className: "FortsMarkerIcon"
              }), (0, XF.jsx)("span", {
                children: HF("snowballFortsHud:streak", {
                  count: vF
                })
              })]
            }, `${oF}${jF}`) : "crate" === oF ? (0, XF.jsx)(GF, {
              ref: pF.bindMarker(jF),
              item: null !== WF && void 0 !== WF ? WF : ""
            }, `${oF}${jF}`) : "present" === oF ? (0, XF.jsxs)("div", {
              ref: pF.bindMarker(jF),
              className: "FortsMarker Kind-present",
              children: [(0, XF.jsx)(IF, {
                className: "FortsMarkerIcon"
              }), (0, XF.jsx)("span", {
                children: HF("snowballFortsHud:grab")
              })]
            }, `${oF}${jF}`) : (0, XF.jsxs)("div", {
              ref: pF.bindMarker(jF),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, XF.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, XF.jsx)(QF, {
                  className: "FortsMarkerIcon"
                }), (0, XF.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, XF.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, XF.jsx)("span", {
                className: "FortsThawOut",
                children: HF("snowballFortsHud:thaw")
              }), (0, XF.jsx)("span", {
                className: "FortsThawBlocked",
                children: HF("snowballFortsHud:thawBlocked")
              }), (0, XF.jsxs)("span", {
                className: "FortsThawIn",
                children: [HF("snowballFortsHud:thawStay"), " ", (0, XF.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${oF}${jF}`)
          }))]
        })
      })),
      jj = 180;

    function pj(FF) {
      let {
        toast: jF,
        className: pF
      } = FF;
      const HF = function(FF) {
        const [, jF] = (0, WF.useState)(0);
        (0, WF.useEffect)((() => {
          if (!FF) return;
          const pF = [FF.until, FF.until + jj].map((FF => window.setTimeout((() => {
            jF((FF => FF + 1))
          }), Math.max(0, FF - performance.now()))));
          return () => {
            for (const FF of pF) window.clearTimeout(FF)
          }
        }), [FF]);
        const pF = performance.now();
        if (!FF || pF >= FF.until + jj) return "hidden";
        return pF >= FF.until ? "leaving" : "shown"
      }(jF);
      if ("hidden" === HF || !jF) return null;
      const [, oF, vF, tF, , KF] = jF.wire, CF = (0, XF.jsxs)("div", {
        className: zF()(pF, `Tone-${tF}`, {
          Leaving: "leaving" === HF,
          HasIcon: !!KF
        }),
        children: [(0, XF.jsx)(LF, {
          icon: KF,
          className: `${pF}Badge`
        }), (0, XF.jsxs)("div", {
          className: `${pF}Text`,
          children: [(0, XF.jsx)("div", {
            className: `${pF}Title`,
            children: oF
          }), vF && (0, XF.jsx)("div", {
            className: `${pF}Detail`,
            children: vF
          })]
        })]
      }, jF.key);
      return "FortsPlate" === pF ? (0, XF.jsx)("div", {
        className: zF()("FortsPlateWrap", {
          Leaving: "leaving" === HF
        }),
        children: CF
      }, jF.key) : CF
    }
    var Hj = pF(40825),
      oj = pF(40889);
    const vj = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class Wj {
      constructor(FF, jF, pF) {
        this.api = FF, this.localPlayerId = jF, this.store = pF, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = tj(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = FF => {
          this.bar = FF ? {
            root: FF,
            fill: FF.querySelector(".FortsThawBarFill"),
            seconds: FF.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = FF => {
          this.root = FF, this.shownSelfFrozen = !1
        }, this.bindArrow = FF => {
          this.arrow = FF, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.RJ = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = tj()
        }, window.addEventListener("resize", this.RJ)
      }
      bindMarker(FF) {
        let jF = this.refs.get(FF);
        return jF || (jF = jF => {
          this.shownFlags.delete(FF), this.shownEdgeDeg.delete(FF), jF ? this.markers.set(FF, {
            marker: jF,
            meter: jF.querySelector(".FortsThawMeterFill"),
            seconds: jF.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(FF)
        }, this.refs.set(FF, jF)), jF
      }
      bindRing(FF) {
        let jF = this.ringRefs.get(FF);
        return jF || (jF = jF => {
          jF ? this.rings.set(FF, {
            group: jF,
            paths: [...jF.querySelectorAll("path")]
          }) : this.rings.delete(FF)
        }, this.ringRefs.set(FF, jF)), jF
      }
      setTopBarBottom(FF) {
        this.topBarBottom = FF
      }
      refreshRootFont() {
        this.rootFontPx = tj()
      }
      frame(FF) {
        const jF = (50 - FF.screenBandPct.y) / 100 * this.viewport.height,
          pF = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + jF
          },
          oF = this.api.checkValid(this.localPlayerId) ? this.api.LJ(this.localPlayerId) : null,
          vF = performance.now(),
          WF = this.store.self.frozenEndsAt > vF;
        this.root && WF !== this.shownSelfFrozen && (this.shownSelfFrozen = WF, this.root.classList.toggle("SelfFrozen", WF)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((FF => {
          let [jF] = FF;
          return "frozenFriend" === jF
        })).length));
        let tF = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const KF = (this.touch ? 3 : 2.5) * this.rootFontPx,
          zF = this.store.markers.map(((FF, jF) => jF)).sort(((FF, jF) => {
            var pF, HF;
            return (null !== (pF = vj[this.store.markers[FF][0]]) && void 0 !== pF ? pF : 9) - (null !== (HF = vj[this.store.markers[jF][0]]) && void 0 !== HF ? HF : 9)
          }));
        for (const CF of zF) {
          const [jF, zF, qF, gF, iF, lF] = this.store.markers[CF], sF = this.markers.get(CF);
          if (!sF) continue;
          this.target[0] = zF, this.target[1] = qF + 3.3, this.target[2] = gF;
          const ZF = FF.projectWorldPosToViewport(this.target),
            yF = null !== ZF && void 0 !== ZF ? ZF : FF.projectWorldPosToScreenPos(this.target),
            JF = (0, oj.d)({
              x: yF.x,
              y: yF.y,
              text: ZF
            }, pF, this.viewport),
            RF = !ZF || JF.x !== yF.x || JF.y !== yF.y;
          if (RF && this.touch && JF.y > 55 && (JF.x = Math.min(JF.x, 78)), RF) {
            this.spreadOnEdge(JF);
            const FF = Math.round(180 * Math.atan2((JF.y - 50) / 100 * this.viewport.height, (JF.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(CF) !== FF && (this.shownEdgeDeg.set(CF, FF), sF.marker.style.setProperty("--edgeDeg", 5 * FF + "deg"))
          }
          RF || this.spreadOnScreen(JF);
          const DF = !RF && Math.hypot((JF.x - 50) / 100 * this.viewport.width, (JF.y - 50) / 100 * this.viewport.height) < KF;
          if (this.showFlags(CF, sF.marker, RF, DF), (0, Hj.e)(sF.marker, Math.round(100 * JF.x) / 100, Math.round(100 * JF.y) / 100), "frozenFriend" === jF) {
            const jF = oF && !WF ? Math.hypot(oF[0] - zF, oF[2] - gF) : 1 / 0,
              pF = this.runThaw(CF, sF, jF <= HF, iF, lF, vF);
            jF <= HF && (tF = Math.max(tF, pF)), this.drawRing(CF, FF, zF, qF, gF, jF)
          }
        }
        this.showBar(tF), this.turnArrow(FF.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.RJ), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(FF, jF, pF, HF, vF, WF) {
        let tF = this.thaw.get(FF);
        tF || (tF = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(FF, tF)), pF && !tF.inRange && (tF.enteredAt = WF);
        let KF = 0;
        var zF;
        (vF && (KF = HF + (WF - this.store.markersAt) / oF * 100), pF && (KF = Math.max(KF, (WF - tF.enteredAt) / oF * 100)), KF = pF || vF ? Math.min(100, Math.max(KF, tF.shownPct)) : 0, pF !== tF.inRange && (tF.inRange = pF, jF.marker.classList.toggle("InRange", pF)), Math.round(KF) !== Math.round(tF.shownPct)) && (null === (zF = jF.meter) || void 0 === zF || zF.style.setProperty("stroke-dashoffset", String(100 - Math.round(KF))));
        tF.shownPct = KF;
        const CF = Kj(KF);
        return jF.seconds && CF !== tF.seconds && (tF.seconds = CF, jF.seconds.textContent = CF), KF
      }
      showFlags(FF, jF, pF, HF) {
        const oF = (pF ? 1 : 0) | (HF ? 2 : 0);
        this.shownFlags.get(FF) === oF && this.shownMarkerEls.get(FF) === jF || (this.shownFlags.set(FF, oF), this.shownMarkerEls.set(FF, jF), jF.classList.toggle("AtEdge", pF), jF.classList.toggle("NearCentre", HF))
      }
      spreadOnScreen(FF) {
        const {
          width: jF,
          height: pF
        } = this.viewport;
        for (let HF = 0; HF < 4; HF++) {
          const HF = this.screenPlaced.find((HF => Math.hypot((HF.x - FF.x) / 100 * jF, (HF.y - FF.y) / 100 * pF) < 52));
          if (!HF) break;
          const oF = FF.x >= HF.x ? 1 : -1;
          FF.x = Math.max(2, Math.min(98, HF.x + oF * (60 / jF) * 100))
        }
        this.screenPlaced.push({
          x: FF.x,
          y: FF.y
        })
      }
      spreadOnEdge(FF) {
        const {
          width: jF,
          height: pF
        } = this.viewport, HF = Math.abs(FF.x - 50) / 100 >= Math.abs(FF.y - 50) / 100 - .001 && (FF.x < 10 || FF.x > 90);
        for (let oF = 0; oF < 6; oF++) {
          if (!this.edgePlaced.some((HF => Math.hypot((HF.x - FF.x) / 100 * jF, (HF.y - FF.y) / 100 * pF) < 48))) break;
          HF ? FF.y = Math.min(90, FF.y + 48 / pF * 100) : FF.x = Math.min(90, FF.x + 48 / jF * 100)
        }
        this.edgePlaced.push({
          x: FF.x,
          y: FF.y
        })
      }
      showBar(FF) {
        var jF;
        if (!this.bar) return;
        const pF = Math.round(FF);
        if (pF === this.barShownPct) return;
        const HF = pF >= 0;
        if (HF !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", HF), this.barShownPct = pF, pF < 0) return;
        null === (jF = this.bar.fill) || void 0 === jF || jF.style.setProperty("transform", `scaleX(${pF/100})`);
        const oF = Kj(FF);
        this.bar.seconds && oF !== this.barSeconds && (this.barSeconds = oF, this.bar.seconds.textContent = oF)
      }
      keepThawFor(FF) {
        FF !== this.shownCount && (this.shownCount = FF, this.thaw.clear())
      }
      drawRing(FF, jF, pF, oF, vF, WF) {
        var tF;
        const KF = this.rings.get(FF);
        if (!KF) return;
        const zF = WF <= HF;
        KF.group.classList.contains("InRange") !== zF && KF.group.classList.toggle("InRange", zF);
        let CF = "";
        if (WF <= 24) {
          let FF = !1;
          for (let WF = 0; WF <= 40; WF++) {
            const tF = WF / 40 * Math.PI * 2;
            this.target[0] = pF + Math.cos(tF) * HF, this.target[1] = oF + .06, this.target[2] = vF + Math.sin(tF) * HF;
            const KF = jF.projectWorldPosToViewport(this.target);
            KF ? (CF += `${FF?"L":"M"}${KF.x.toFixed(2)} ${KF.y.toFixed(2)}`, FF = !0) : FF = !1
          }
        }
        if ((null === (tF = KF.paths[0]) || void 0 === tF ? void 0 : tF.getAttribute("d")) !== CF)
          for (const HF of KF.paths) HF.setAttribute("d", CF)
      }
      turnArrow(FF) {
        const [jF, pF, HF] = this.store.frozenBy;
        if (!this.arrow || !jF || !this.api.checkValid(this.localPlayerId)) return;
        const oF = this.api.LJ(this.localPlayerId),
          vF = Math.round(180 * (Math.atan2(pF - oF[0], HF - oF[2]) - FF) / Math.PI);
        vF !== this.shownArrowDeg && (this.shownArrowDeg = vF, this.arrow.style.transform = `rotate(${vF}deg)`)
      }
    }
    const tj = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      Kj = FF => `${Math.max(0,(100-FF)/100*1.5).toFixed(1)}s`,
      zj = "FortsHudActive";
    class Cj {
      constructor(FF, jF, pF) {
        this.api = FF, this.localPlayerId = jF, this.store = pF, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = FF => {
          this.element = FF, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = FF => {
          this.frostElement = FF
        }, document.body.classList.add(zj)
      }
      frame() {
        const FF = this.element;
        if (!FF) return;
        const jF = performance.now(),
          {
            reloadEndsAt: pF,
            reloadMs: HF,
            frozenEndsAt: oF
          } = this.store.self,
          vF = oF > jF,
          WF = Math.max(0, pF - jF),
          tF = Math.round(48 * (1 - Math.min(1, WF / HF))) / 48;
        tF !== this.shownFill && (this.shownFill = tF, FF.style.setProperty("--fortsReload", String(tF)));
        const KF = 0 === WF;
        KF !== this.shownReady && (KF && !1 === this.shownReady && !vF && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = KF, FF.classList.toggle("Ready", KF)), vF !== this.shownFrozen && (this.shownFrozen = vF, FF.classList.toggle("Frozen", vF))
      }
      hit(FF) {
        let [, jF, pF, HF] = FF;
        if (this.flash("Chip", 250), jF) return this.flash("Hit", 450), void this.showTargetFrost(HF, HF);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * pF), this.showTargetFrost(pF, HF)
      }
      showTargetFrost(FF, jF) {
        const pF = this.frostElement;
        pF && (pF.replaceChildren(...Array.from({
          length: jF
        }, ((jF, pF) => {
          const HF = document.createElement("span");
          return HF.className = pF < FF ? "Filled" : "", HF
        }))), pF.classList.toggle("Full", FF >= jF), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: FF,
          frozenEndsAt: jF
        } = this.store.self, pF = performance.now();
        FF <= pF || jF > pF || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const FF of this.timers.values()) window.clearTimeout(FF);
        document.body.classList.remove(zj), this.element = null
      }
      flash(FF, jF) {
        const pF = this.element;
        pF && (pF.classList.remove(FF), pF.offsetWidth, pF.classList.add(FF), window.clearTimeout(this.timers.get(FF)), this.timers.set(FF, window.setTimeout((() => {
          pF.classList.remove(FF)
        }), jF)))
      }
    }
    var qj = pF(3120),
      gj = pF(84);
    const ij = [22, 7, 22],
      lj = [6, 8],
      sj = .35,
      Zj = 1 / .6,
      yj = {
        light: 30,
        heavy: 120
      },
      Jj = {
        light: 12,
        heavy: 50
      };
    class Rj {
      constructor(FF) {
        this.store = FF, this.tier = (0, gj.isMobile)() ? Jj : yj, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(FF, jF) {
        var pF;
        const HF = performance.now(),
          oF = 0 === this.lastMs ? 0 : Math.min(HF - this.lastMs, 250) / 1e3;
        this.lastMs = HF;
        const vF = this.perS();
        if (vF <= 0 || !FF.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + vF * oF, vF / 4);
        const WF = Math.floor(this.budget);
        if (WF < 1) return;
        this.budget -= WF, this.at[0] = jF[0], this.at[1] = jF[1] + 10, this.at[2] = jF[2];
        const tF = null !== (pF = this.system) && void 0 !== pF ? pF : this.create(FF);
        tF.moveTo(this.at, ij), tF.emit(WF)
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
          Nq: Math.ceil(this.tier.heavy * lj[1]),
          minLifeTime: lj[0] / Zj,
          maxLifeTime: lj[1] / Zj,
          minEmitPower: 2 * Zj,
          maxEmitPower: 2 * Zj * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [sj, -1, sj],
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
          blendMode: qj.g.Standard
        }, {
          pos: this.at,
          half: ij
        }), this.system
      }
    }
    class Dj {
      constructor(FF) {
        this.api = FF, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(FF, jF, pF) {
        const HF = document.createElement("div");
        HF.className = pF ? "FortsSplat Froze" : "FortsSplat", HF.hidden = !0;
        for (let oF = 0; oF < 8; oF++) {
          const FF = document.createElement("i");
          FF.style.rotate = 45 * oF + "deg", HF.append(FF)
        }
        if (pF) {
          const FF = document.createElement("b");
          FF.textContent = "FROZEN!", HF.append(FF)
        }
        this.root.append(HF), this.splats.push({
          element: HF,
          victimId: FF,
          feet: jF,
          until: performance.now() + (pF ? 800 : 450)
        })
      }
      frame(FF) {
        if (0 === this.splats.length) return;
        const jF = performance.now();
        this.splats = this.splats.filter((pF => {
          var HF;
          if (jF >= pF.until) return pF.element.remove(), !1;
          const oF = null !== (HF = this.api.getPositionView(pF.victimId)) && void 0 !== HF ? HF : pF.feet;
          this.target[0] = oF[0], this.target[1] = oF[1] + 1.1, this.target[2] = oF[2];
          const vF = FF.projectWorldPosToViewport(this.target);
          return (0, Hj.h)(pF.element, !vF), vF && (0, Hj.e)(pF.element, vF.x, vF.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const hj = function(FF, jF, pF, HF) {
      let {
        localPlayerId: oF
      } = HF;
      const vF = new YF;
      let KF = null,
        zF = null,
        CF = null;
      const qF = new Rj(vF);
      let gF = null,
        iF = null;
      return {
        onCreate: FF => {
          gF = FF, KF = new Cj(FF, oF, vF), zF = new Wj(FF, oF, vF), CF = new Dj(FF), iF = (0, tF.P)((0, WF.createElement)(cF, {
            store: vF,
            reticle: KF,
            markers: zF
          }))
        },
        onClose: () => {
          var FF, jF, pF, HF;
          null === (FF = iF) || void 0 === FF || FF(), null === (jF = KF) || void 0 === jF || jF.dispose(), KF = null, null === (pF = zF) || void 0 === pF || pF.dispose(), zF = null, null === (HF = CF) || void 0 === HF || HF.dispose(), CF = null, qF.dispose(), gF = null
        },
        onAfterRender: (FF, jF) => {
          var pF, HF, vF;
          null === (pF = KF) || void 0 === pF || pF.frame(), null === (HF = zF) || void 0 === HF || HF.frame(jF), null === (vF = CF) || void 0 === vF || vF.frame(jF), gF && qF.onAfterRender(gF, gF.getPositionView(oF))
        },
        onPlayerClick: FF => {
          var jF;
          FF === oF && (null === (jF = KF) || void 0 === jF || jF.tapped())
        },
        onReceivedMessageFromServer: (FF, jF) => {
          switch (FF) {
            case "fortsRound":
              vF.receiveRound(jF);
              break;
            case "fortsSelf":
              vF.receiveSelf(jF);
              break;
            case "fortsToast":
              vF.receiveToast(jF);
              break;
            case "fortsHit": {
              var pF, HF;
              const FF = jF;
              null === (pF = KF) || void 0 === pF || pF.hit(FF), null === (HF = CF) || void 0 === HF || HF.add(FF[4], [FF[5], FF[6], FF[7]], FF[1]);
              break
            }
            case "fortsFrozenBy":
              vF.receiveFrozenBy(jF);
              break;
            case "fortsMarkers":
              vF.receiveMarkers(jF);
              break;
            case "fortsBoard":
              vF.receiveBoard(jF);
              break;
            case "fortsItem":
              vF.receiveItem(jF);
              break;
            case "fortsRoundEnd":
              vF.receiveRoundEnd(jF)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);