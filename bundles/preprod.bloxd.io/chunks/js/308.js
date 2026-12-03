export const id = 308;
export const ids = [308];
export const modules = {
  42968: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => xR
    });
    const WI = 2.5,
      QI = 1500,
      TI = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var eI = sI(73),
      gI = sI(3878),
      MI = sI(1368),
      OI = sI.n(MI),
      lI = sI(39761),
      AI = sI(1468),
      cI = sI(1825);

    function zI(II, RI) {
      (0, eI.useLayoutEffect)((() => {
        if (!RI) return;
        const sI = document.documentElement.classList;
        return sI.add(II), () => {
          sI.remove(II)
        }
      }), [II, RI])
    }
    var JI = sI(39796),
      qI = sI(35);
    const XI = "fortsRoundChanged",
      wI = "fortsSelfChanged",
      EI = "fortsToastChanged",
      kI = "fortsMarkersChanged",
      bI = "fortsRoundEndChanged",
      xI = "fortsFrozenByChanged",
      SI = "fortsItemChanged",
      HI = "fortsBoardChanged";
    class pI {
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
      receiveRound(II) {
        let RI = "round" === II[0] && "starting" !== II[5] ? performance.now() + II[4] : 0;
        const sI = this.round.endsAt;
        0 !== RI && 0 !== sI && Math.abs(RI - sI) < 1e3 && (RI = sI), this.round = {
          wire: II,
          endsAt: RI
        }, "round" === II[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), qI.m.QA(XI, this.round, !0)
      }
      receiveSelf(II) {
        let [RI, sI, WI, QI, TI, eI, gI] = II;
        const MI = performance.now(),
          OI = this.self.frozenEndsAt > MI;
        this.self = {
          reloadEndsAt: MI + RI,
          reloadMs: Math.max(1, sI),
          frozenEndsAt: WI > 0 ? MI + WI : 0,
          frozenMs: WI > 0 ? OI ? this.self.frozenMs : WI : 1,
          thawing: QI,
          protectedEndsAt: TI > 0 ? MI + TI : 0,
          frost: eI,
          frostMax: Math.max(1, gI)
        }, qI.m.QA(wI, this.self, !0)
      }
      receiveToast(II) {
        this.toasts = {
          ...this.toasts,
          [II[0]]: {
            wire: II,
            key: ++this.toastKey,
            until: performance.now() + II[4]
          }
        }, qI.m.QA(EI, this.toasts, !0)
      }
      receiveMarkers(II) {
        this.markers = II, this.markersAt = performance.now(), qI.m.QA(kI, this.markers, !0)
      }
      receiveRoundEnd(II) {
        const RI = "roundEnd" === II[0] ? performance.now() + II[6] : 0;
        this.roundEnd = {
          wire: II,
          key: this.roundEnd.key + 1,
          nextAt: RI
        }, qI.m.QA(bI, this.roundEnd, !0)
      }
      receiveItem(II) {
        let [RI, sI, WI, QI] = II;
        this.item = {
          item: RI,
          charges: sI,
          endsAt: performance.now() + WI,
          ms: Math.max(1, QI)
        }, qI.m.QA(SI, this.item, !0)
      }
      receiveBoard(II) {
        this.board = II, qI.m.QA(HI, this.board, !0)
      }
      receiveFrozenBy(II) {
        this.frozenBy = II, qI.m.QA(xI, this.frozenBy, !0)
      }
    }
    var vI = sI(1575);

    function KI(II) {
      let {
        className: RI
      } = II;
      return (0, vI.jsx)("svg", {
        className: RI,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, vI.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((II => (0, vI.jsxs)("g", {
            transform: `rotate(${II})`,
            children: [(0, vI.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, vI.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, vI.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, II)))
        })
      })
    }

    function rI(II) {
      let {
        className: RI
      } = II;
      return (0, vI.jsxs)("svg", {
        className: RI,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, vI.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, vI.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, vI.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, vI.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, vI.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, vI.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, vI.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function dI(II) {
      let {
        className: RI
      } = II;
      return (0, vI.jsxs)("svg", {
        className: RI,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, vI.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, vI.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, vI.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, vI.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function jI(II) {
      let {
        className: RI
      } = II;
      return (0, vI.jsx)("svg", {
        className: RI,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, vI.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const nI = {
      gift: {
        Icon: dI,
        fill: "Gold"
      },
      crate: {
        Icon: function(II) {
          let {
            className: RI
          } = II;
          return (0, vI.jsxs)("svg", {
            className: RI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, vI.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, vI.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, vI.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, vI.jsx)("rect", {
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
        Icon: function(II) {
          let {
            className: RI
          } = II;
          return (0, vI.jsxs)("svg", {
            className: RI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, vI.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, vI.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, vI.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, vI.jsx)("path", {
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
        Icon: function(II) {
          let {
            className: RI
          } = II;
          return (0, vI.jsxs)("svg", {
            className: RI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, vI.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, vI.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, vI.jsx)("path", {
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
        Icon: function(II) {
          let {
            className: RI
          } = II;
          return (0, vI.jsxs)("svg", {
            className: RI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, vI.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, vI.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, vI.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, vI.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, vI.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, vI.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, vI.jsx)("circle", {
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
        Icon: function(II) {
          let {
            className: RI
          } = II;
          return (0, vI.jsxs)("svg", {
            className: RI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, vI.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, vI.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, vI.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, vI.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, vI.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, vI.jsx)("circle", {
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
        Icon: function(II) {
          let {
            className: RI
          } = II;
          return (0, vI.jsxs)("svg", {
            className: RI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, vI.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, vI.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: KI,
        fill: "Ice"
      },
      snowman: {
        Icon: rI,
        fill: "Ice"
      },
      star: {
        Icon: jI,
        fill: "Pine"
      },
      wall: {
        Icon: function(II) {
          let {
            className: RI
          } = II;
          return (0, vI.jsxs)("svg", {
            className: RI,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, vI.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, vI.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function ZI(II) {
      let {
        icon: RI,
        className: sI
      } = II;
      if (!RI || !(RI in nI)) return null;
      const {
        Icon: WI,
        fill: QI
      } = nI[RI];
      return (0, vI.jsx)("div", {
        className: `FortsBadge Fill-${QI}${sI?` ${sI}`:""}`,
        children: (0, vI.jsx)(WI, {})
      })
    }
    var LI = sI(36787);

    function CI(II) {
      const [RI, sI] = (0, eI.useState)(null);
      return (0, eI.useLayoutEffect)((() => {
        if (!II) return;
        const RI = [LI.f, LI.i].map((II => document.querySelector(`.${II}`))).filter((II => null !== II)),
          WI = () => {
            const WI = II.getBoundingClientRect();
            let QI = null;
            for (const II of RI) {
              const RI = II.getBoundingClientRect();
              var TI;
              if (RI.width > 0 && WI.left < RI.right + LI.d && WI.right > RI.left - LI.d) QI = Math.max(null !== (TI = QI) && void 0 !== TI ? TI : 0, Math.ceil(RI.bottom) + LI.d / 2)
            }
            sI(QI)
          };
        WI();
        const QI = new ResizeObserver(WI);
        QI.observe(II);
        for (const II of RI) QI.observe(II);
        return window.addEventListener("resize", WI), () => {
          QI.disconnect(), window.removeEventListener("resize", WI)
        }
      }), [II]), RI
    }
    const FI = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      iI = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function mI(II) {
      let {
        toast: RI,
        team: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)(), QI = function(II) {
        const [, RI] = (0, eI.useState)(0);
        return (0, eI.useEffect)((() => {
          const sI = II ? II.until - performance.now() : 0;
          if (sI <= 0) return;
          const WI = window.setTimeout((() => {
            RI((II => II + 1))
          }), sI);
          return () => {
            window.clearTimeout(WI)
          }
        }), [II]), null !== II && II.until > performance.now()
      }(RI), [TI, gI] = (0, eI.useState)(null), MI = CI(TI), lI = Boolean(QI && RI);
      return zI("FortsStateIntro", lI), lI && RI ? (0, vI.jsxs)("div", {
        ref: gI,
        className: OI()("FortsIntro", `Team-${sI}`),
        style: null === MI ? void 0 : {
          top: MI
        },
        children: [RI.wire[1] && (0, vI.jsx)("div", {
          className: "FortsIntroMap",
          children: RI.wire[1]
        }), (0, vI.jsx)("div", {
          className: "FortsIntroLead",
          children: WI("snowballFortsHud:youreOn")
        }), (0, vI.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === sI ? (0, vI.jsx)(KI, {
            className: "FortsIntroCrest"
          }) : (0, vI.jsx)(rI, {
            className: "FortsIntroCrest"
          }), WI(uI[sI])]
        }), (0, vI.jsx)("div", {
          className: "FortsIntroGoal",
          children: RI.wire[2]
        }), (0, vI.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, vI.jsx)(VI, {
            icon: "snowflake",
            text: WI("snowballFortsHud:stepThrow")
          }), (0, vI.jsx)(VI, {
            icon: "wall",
            text: WI("snowballFortsHud:stepBuild")
          }), (0, vI.jsx)(VI, {
            icon: "snowman",
            text: WI("snowballFortsHud:stepThaw")
          })]
        })]
      }, RI.key) : null
    }

    function VI(II) {
      let {
        icon: RI,
        text: sI
      } = II;
      return (0, vI.jsxs)("div", {
        className: "FortsStep",
        children: [(0, vI.jsx)(ZI, {
          icon: RI,
          className: "FortsStepBadge"
        }), (0, vI.jsx)("span", {
          children: sI
        })]
      })
    }
    const DI = (0, eI.memo)((function(II) {
      let {
        store: RI
      } = II;
      const {
        t: sI
      } = (0, AI.H)(), WI = (0, cI.i)(bI, RI.roundEnd), QI = Math.max(0, Math.ceil((0, JI.g)(WI.nextAt))), TI = "roundEnd" === WI.wire[0];
      if (zI("FortsStateRoundOver", TI), !TI) return null;
      const [, eI, gI, MI, lI, qI, , XI] = WI.wire;
      return (0, vI.jsxs)("div", {
        className: OI()("FortsRoundEnd", `Result-${eI}`, gI && `Winner-${gI}`),
        children: [(0, vI.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, vI.jsx)("div", {
            className: "FortsRibbon",
            children: (0, vI.jsx)("span", {
              children: sI(FI[eI])
            })
          })
        }), gI && (0, vI.jsx)("div", {
          className: "FortsRoundEndSub",
          children: sI("snowballFortsHud:teamWins", {
            team: sI(uI[gI])
          })
        }), (0, vI.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, vI.jsx)(KI, {
            className: "FortsRoundEndCrest Ice"
          }), (0, vI.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, vI.jsx)("i", {
              style: {
                width: MI / lI * 100 + "%"
              }
            }), (0, vI.jsx)("b", {
              style: {
                left: MI / lI * 100 + "%"
              }
            })]
          }), (0, vI.jsx)(rI, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), qI.length > 0 && (0, vI.jsx)("div", {
          className: "FortsAwards",
          children: qI.map((II => {
            let [RI, WI, QI, TI] = II;
            return (0, vI.jsxs)("div", {
              className: OI()("FortsAward", `Team-${TI}`),
              children: [(0, vI.jsx)("div", {
                className: "FortsAwardTitle",
                children: sI(iI[RI].title)
              }), (0, vI.jsx)("div", {
                className: OI()("FortsAwardName", {
                  Long: WI.length > 14
                }),
                children: WI
              }), (0, vI.jsx)("div", {
                className: "FortsAwardValue",
                children: sI(iI[RI].count, {
                  count: QI
                })
              })]
            }, RI)
          }))
        }), (0, vI.jsxs)("div", {
          className: "FortsNextRound",
          children: [sI("snowballFortsHud:nextRound", {
            seconds: QI
          }), XI && (0, vI.jsx)("b", {
            children: sI("snowballFortsHud:nextMap", {
              map: XI
            })
          })]
        })]
      }, WI.key)
    }));

    function BI(II) {
      let {
        store: RI
      } = II;
      const {
        t: sI
      } = (0, AI.H)(), [WI, QI] = (0, cI.i)(HI, RI.board);
      return WI || 0 !== QI.length ? (0, vI.jsxs)("div", {
        className: "FortsStarBoard",
        children: [WI && (0, vI.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [sI("snowballFortsHud:nextMapLabel"), (0, vI.jsx)("b", {
            children: WI
          })]
        }), QI.length > 0 && (0, vI.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, vI.jsx)(jI, {
            className: "FortsStarBoardIcon"
          }), sI("snowballFortsHud:starBoard")]
        }), QI.map(((II, RI) => {
          let [sI, WI] = II;
          return (0, vI.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, vI.jsx)("b", {
              children: RI + 1
            }), (0, vI.jsx)("span", {
              children: sI
            }), (0, vI.jsxs)("em", {
              children: ["\u2b50 ", WI]
            })]
          }, sI)
        })), QI.length > 0 && (0, vI.jsx)("div", {
          className: "FortsStarBoardHint",
          children: sI("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const tI = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      fI = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function YI(II) {
      let {
        store: RI
      } = II;
      const {
        t: sI
      } = (0, AI.H)(), WI = (0, cI.i)(SI, RI.item), QI = (0, JI.g)(WI.endsAt);
      if (!WI.item || QI <= 0) return null;
      const eI = TI[WI.item];
      return (0, vI.jsxs)("div", {
        className: OI()("FortsItemChip", `Item-${WI.item}`),
        children: [(0, vI.jsx)(ZI, {
          icon: WI.item,
          className: "FortsItemBadge"
        }), (0, vI.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, vI.jsxs)("div", {
            className: "FortsItemName",
            children: [sI(tI[WI.item]), eI > 0 && (0, vI.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: eI
              }, ((II, RI) => (0, vI.jsx)("i", {
                className: OI()({
                  Spent: RI >= WI.charges
                })
              }, RI)))
            })]
          }), (0, vI.jsx)("div", {
            className: "FortsItemHint",
            children: sI(fI[WI.item])
          }), (0, vI.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, vI.jsx)("i", {
              style: {
                animationDuration: `${WI.ms}ms`,
                animationDelay: `${Math.round(1e3*QI-WI.ms)}ms`
              }
            })
          })]
        })]
      }, `${WI.item}${WI.endsAt}`)
    }
    const UI = (0, eI.forwardRef)((function(II, RI) {
        let {
          item: sI
        } = II;
        const {
          t: WI
        } = (0, AI.H)(), {
          Icon: QI,
          fill: TI
        } = nI[sI && sI in nI ? sI : "crate"];
        return (0, vI.jsxs)("div", {
          ref: RI,
          className: "FortsMarker Kind-crate",
          children: [(0, vI.jsx)("div", {
            className: `FortsCrateBadge Fill-${TI}`,
            children: (0, vI.jsx)(QI, {
              className: "FortsMarkerIcon"
            })
          }), (0, vI.jsx)("span", {
            children: WI(sI && sI in tI ? tI[sI] : "snowballFortsHud:grab")
          })]
        })
      })),
      GI = 2 * Math.PI * 15,
      uI = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function NI(II) {
      let {
        store: RI,
        reticle: sI,
        markers: WI
      } = II;
      const QI = (0, cI.i)(XI, RI.round),
        TI = (0, cI.i)(wI, RI.self),
        eI = (0, cI.i)(EI, RI.toasts),
        gI = (0, cI.i)(kI, RI.markers),
        MI = (0, cI.i)(xI, RI.frozenBy),
        OI = "roundEnd" === (0, cI.i)(bI, RI.roundEnd).wire[0],
        AI = "round" === QI.wire[0] ? QI.wire[1] : null;
      return (0, vI.jsxs)(vI.Fragment, {
        children: [(0, vI.jsx)(IR, {
          wire: gI,
          markers: WI
        }), (0, vI.jsx)(hI, {
          self: TI,
          frozenByName: MI[0],
          markers: WI
        }), !OI && (0, vI.jsx)(aI, {
          round: QI,
          markers: WI
        }), (0, vI.jsx)(PI, {
          reticle: sI
        }), (0, vI.jsx)(yI, {
          self: TI
        }), (0, vI.jsx)(sR, {
          toast: eI.big,
          className: "FortsBig"
        }), AI && (0, vI.jsx)(mI, {
          toast: eI.intro,
          team: AI
        }), (0, vI.jsx)(DI, {
          store: RI
        }), !AI && !OI && (0, vI.jsx)(BI, {
          store: RI
        }), (0, vI.jsxs)(lI.d, {
          children: [(0, vI.jsx)(YI, {
            store: RI
          }), (0, vI.jsx)(sR, {
            toast: eI.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const aI = (0, eI.memo)((function(II) {
      let {
        round: RI,
        markers: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)(), [QI, TI] = (0, eI.useState)(null), gI = CI(QI), MI = "round" === RI.wire[0] ? RI.wire[5] : null;
      if ((0, eI.useLayoutEffect)((() => {
          if (!QI) return;
          const II = QI.querySelector(".FortsClock"),
            RI = () => {
              sI.setTopBarBottom((null !== II && void 0 !== II ? II : QI).getBoundingClientRect().bottom), sI.refreshRootFont()
            };
          RI();
          const WI = new ResizeObserver(RI);
          return WI.observe(QI), II && WI.observe(II), () => {
            WI.disconnect(), sI.setTopBarBottom(0)
          }
        }), [QI, gI, MI, sI]), "round" !== RI.wire[0]) return null;
      const [, lI, cI, zI, , JI] = RI.wire, qI = cI / zI * 100;
      return (0, vI.jsxs)("div", {
        ref: TI,
        className: OI()("FortsTopBar", `You-${lI}`, `Phase-${JI}`),
        style: null === gI ? void 0 : {
          top: gI
        },
        children: [(0, vI.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, vI.jsx)(KI, {
            className: "FortsCrestIcon"
          }), (0, vI.jsx)("span", {
            children: WI("snowballFortsHud:ice")
          }), "Ice" === lI && (0, vI.jsx)("em", {
            children: WI("snowballFortsHud:you")
          })]
        }), (0, vI.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, vI.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${qI}%`
            }
          }), (0, vI.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${qI}%`
            }
          }, cI)]
        }), (0, vI.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, vI.jsx)(rI, {
            className: "FortsCrestIcon"
          }), (0, vI.jsx)("span", {
            children: WI("snowballFortsHud:snow")
          }), "Snow" === lI && (0, vI.jsx)("em", {
            children: WI("snowballFortsHud:you")
          })]
        }), (0, vI.jsx)(oI, {
          round: RI
        })]
      })
    }));

    function oI(II) {
      let {
        round: RI
      } = II;
      const {
        t: sI
      } = (0, AI.H)(), WI = Math.max(0, Math.ceil((0, JI.g)(RI.endsAt)));
      if ("round" !== RI.wire[0]) return null;
      const QI = RI.wire[5],
        TI = "starting" === QI ? Math.ceil(RI.wire[4] / 1e3) : WI;
      return (0, vI.jsxs)("div", {
        className: OI()("FortsClock", {
          Urgent: "starting" !== QI && WI <= 10
        }),
        children: ["blizzard" === QI && (0, vI.jsx)("span", {
          className: "FortsClockTag",
          children: sI("snowballFortsHud:blizzard")
        }), "suddenDeath" === QI && (0, vI.jsx)("span", {
          className: "FortsClockTag",
          children: sI("snowballFortsHud:suddenDeath")
        }), (0, vI.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(TI / 60), ":", String(TI % 60).padStart(2, "0")]
        })]
      })
    }
    const PI = (0, eI.memo)((function(II) {
      let {
        reticle: RI
      } = II;
      return (0, vI.jsxs)("div", {
        className: "FortsReticle",
        ref: RI.bindElement,
        children: [(0, vI.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, vI.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, vI.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: GI
            }
          }), (0, vI.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, vI.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, vI.jsx)(KI, {
          className: "FortsReticleHit"
        }), (0, vI.jsx)("div", {
          className: "FortsReticleFrost",
          ref: RI.bindFrost
        })]
      })
    }));

    function yI(II) {
      let {
        self: RI
      } = II;
      const {
        frost: sI,
        frostMax: WI,
        frozenEndsAt: QI
      } = RI;
      return sI <= 0 || 0 !== QI ? null : (0, vI.jsxs)(vI.Fragment, {
        children: [(0, vI.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: sI / WI
          }
        }), (0, vI.jsx)("div", {
          className: OI()("FortsFrostBar", {
            Danger: sI >= WI - 1
          }),
          children: Array.from({
            length: WI
          }, ((II, RI) => (0, vI.jsx)("span", {
            className: OI()({
              Filled: RI < sI
            })
          }, RI)))
        })]
      })
    }

    function hI(II) {
      let {
        self: RI,
        frozenByName: sI,
        markers: WI
      } = II;
      const {
        t: QI
      } = (0, AI.H)(), TI = (0, JI.g)(RI.frozenEndsAt), eI = 0 !== RI.frozenEndsAt && TI > 0, gI = (0, JI.g)(RI.protectedEndsAt) > 0 && 0 !== RI.protectedEndsAt;
      return zI("FortsStateFrozen", eI), eI ? (0, vI.jsxs)("div", {
        className: OI()("FortsFrozen", {
          Thawing: RI.thawing
        }),
        children: [(0, vI.jsx)("div", {
          className: "FortsFrost"
        }), (0, vI.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, vI.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, vI.jsx)(KI, {
              className: "FortsFrozenIcon"
            }), QI("snowballFortsHud:frozen")]
          }), sI && (0, vI.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, vI.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: WI.bindArrow,
              children: "\u25b2"
            }), QI("snowballFortsHud:frozenBy", {
              name: sI
            })]
          }), (0, vI.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, vI.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, vI.jsx)("i", {
                style: {
                  animationDuration: `${RI.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*TI-RI.frozenMs)}ms`
                }
              }, RI.frozenEndsAt)
            }), (0, vI.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(TI)
            })]
          }), (0, vI.jsx)("div", {
            className: "FortsFrozenHint",
            children: RI.thawing ? QI("snowballFortsHud:thawing") : QI("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : gI ? (0, vI.jsx)("div", {
        className: "FortsSafe",
        children: QI("snowballFortsHud:safe")
      }) : null
    }
    const IR = (0, eI.memo)((function(II) {
        let {
          wire: RI,
          markers: sI
        } = II;
        const {
          t: WI
        } = (0, AI.H)();
        return (0, vI.jsxs)("div", {
          ref: sI.bindRoot,
          className: "FortsMarkers",
          children: [(0, vI.jsxs)("div", {
            ref: sI.bindThawBar,
            className: "FortsThawBar",
            children: [(0, vI.jsx)("span", {
              children: WI("snowballFortsHud:thawingFriend")
            }), (0, vI.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, vI.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, vI.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, vI.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: RI.map(((II, RI) => {
              let [WI] = II;
              return "frozenFriend" === WI ? (0, vI.jsxs)("g", {
                ref: sI.bindRing(RI),
                children: [(0, vI.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, vI.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${WI}${RI}`) : null
            }))
          }), RI.map(((II, RI) => {
            let [QI, , , , TI, , eI] = II;
            return "streak" === QI ? (0, vI.jsxs)("div", {
              ref: sI.bindMarker(RI),
              className: "FortsMarker Kind-streak",
              children: [(0, vI.jsx)(jI, {
                className: "FortsMarkerIcon"
              }), (0, vI.jsx)("span", {
                children: WI("snowballFortsHud:streak", {
                  count: TI
                })
              })]
            }, `${QI}${RI}`) : "crate" === QI ? (0, vI.jsx)(UI, {
              ref: sI.bindMarker(RI),
              item: null !== eI && void 0 !== eI ? eI : ""
            }, `${QI}${RI}`) : "present" === QI ? (0, vI.jsxs)("div", {
              ref: sI.bindMarker(RI),
              className: "FortsMarker Kind-present",
              children: [(0, vI.jsx)(dI, {
                className: "FortsMarkerIcon"
              }), (0, vI.jsx)("span", {
                children: WI("snowballFortsHud:grab")
              })]
            }, `${QI}${RI}`) : (0, vI.jsxs)("div", {
              ref: sI.bindMarker(RI),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, vI.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, vI.jsx)(KI, {
                  className: "FortsMarkerIcon"
                }), (0, vI.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, vI.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, vI.jsx)("span", {
                className: "FortsThawOut",
                children: WI("snowballFortsHud:thaw")
              }), (0, vI.jsx)("span", {
                className: "FortsThawBlocked",
                children: WI("snowballFortsHud:thawBlocked")
              }), (0, vI.jsxs)("span", {
                className: "FortsThawIn",
                children: [WI("snowballFortsHud:thawStay"), " ", (0, vI.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${QI}${RI}`)
          }))]
        })
      })),
      RR = 180;

    function sR(II) {
      let {
        toast: RI,
        className: sI
      } = II;
      const WI = function(II) {
        const [, RI] = (0, eI.useState)(0);
        (0, eI.useEffect)((() => {
          if (!II) return;
          const sI = [II.until, II.until + RR].map((II => window.setTimeout((() => {
            RI((II => II + 1))
          }), Math.max(0, II - performance.now()))));
          return () => {
            for (const II of sI) window.clearTimeout(II)
          }
        }), [II]);
        const sI = performance.now();
        if (!II || sI >= II.until + RR) return "hidden";
        return sI >= II.until ? "leaving" : "shown"
      }(RI);
      if ("hidden" === WI || !RI) return null;
      const [, QI, TI, gI, , MI] = RI.wire, lI = (0, vI.jsxs)("div", {
        className: OI()(sI, `Tone-${gI}`, {
          Leaving: "leaving" === WI,
          HasIcon: !!MI
        }),
        children: [(0, vI.jsx)(ZI, {
          icon: MI,
          className: `${sI}Badge`
        }), (0, vI.jsxs)("div", {
          className: `${sI}Text`,
          children: [(0, vI.jsx)("div", {
            className: `${sI}Title`,
            children: QI
          }), TI && (0, vI.jsx)("div", {
            className: `${sI}Detail`,
            children: TI
          })]
        })]
      }, RI.key);
      return "FortsPlate" === sI ? (0, vI.jsx)("div", {
        className: OI()("FortsPlateWrap", {
          Leaving: "leaving" === WI
        }),
        children: lI
      }, RI.key) : lI
    }
    var WR = sI(41687),
      QR = sI(41742);
    const TR = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class eR {
      constructor(II, RI, sI) {
        this.api = II, this.localPlayerId = RI, this.store = sI, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = gR(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = II => {
          this.bar = II ? {
            root: II,
            fill: II.querySelector(".FortsThawBarFill"),
            seconds: II.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = II => {
          this.root = II, this.shownSelfFrozen = !1
        }, this.bindArrow = II => {
          this.arrow = II, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.yE = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = gR()
        }, window.addEventListener("resize", this.yE)
      }
      bindMarker(II) {
        let RI = this.refs.get(II);
        return RI || (RI = RI => {
          this.shownFlags.delete(II), this.shownEdgeDeg.delete(II), RI ? this.markers.set(II, {
            marker: RI,
            meter: RI.querySelector(".FortsThawMeterFill"),
            seconds: RI.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(II)
        }, this.refs.set(II, RI)), RI
      }
      bindRing(II) {
        let RI = this.ringRefs.get(II);
        return RI || (RI = RI => {
          RI ? this.rings.set(II, {
            group: RI,
            paths: [...RI.querySelectorAll("path")]
          }) : this.rings.delete(II)
        }, this.ringRefs.set(II, RI)), RI
      }
      setTopBarBottom(II) {
        this.topBarBottom = II
      }
      refreshRootFont() {
        this.rootFontPx = gR()
      }
      frame(II) {
        const RI = (50 - II.screenBandPct.y) / 100 * this.viewport.height,
          sI = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + RI
          },
          QI = this.api.checkValid(this.localPlayerId) ? this.api.Fk(this.localPlayerId) : null,
          TI = performance.now(),
          eI = this.store.self.frozenEndsAt > TI;
        this.root && eI !== this.shownSelfFrozen && (this.shownSelfFrozen = eI, this.root.classList.toggle("SelfFrozen", eI)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((II => {
          let [RI] = II;
          return "frozenFriend" === RI
        })).length));
        let gI = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const MI = (this.touch ? 3 : 2.5) * this.rootFontPx,
          OI = this.store.markers.map(((II, RI) => RI)).sort(((II, RI) => {
            var sI, WI;
            return (null !== (sI = TR[this.store.markers[II][0]]) && void 0 !== sI ? sI : 9) - (null !== (WI = TR[this.store.markers[RI][0]]) && void 0 !== WI ? WI : 9)
          }));
        for (const lI of OI) {
          const [RI, OI, AI, cI, zI, JI] = this.store.markers[lI], qI = this.markers.get(lI);
          if (!qI) continue;
          this.target[0] = OI, this.target[1] = AI + 3.3, this.target[2] = cI;
          const XI = II.projectWorldPosToViewport(this.target),
            wI = null !== XI && void 0 !== XI ? XI : II.projectWorldPosToScreenPos(this.target),
            EI = (0, QR.c)({
              x: wI.x,
              y: wI.y,
              text: XI
            }, sI, this.viewport),
            kI = !XI || EI.x !== wI.x || EI.y !== wI.y;
          if (kI && this.touch && EI.y > 55 && (EI.x = Math.min(EI.x, 78)), kI) {
            this.spreadOnEdge(EI);
            const II = Math.round(180 * Math.atan2((EI.y - 50) / 100 * this.viewport.height, (EI.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(lI) !== II && (this.shownEdgeDeg.set(lI, II), qI.marker.style.setProperty("--edgeDeg", 5 * II + "deg"))
          }
          kI || this.spreadOnScreen(EI);
          const bI = !kI && Math.hypot((EI.x - 50) / 100 * this.viewport.width, (EI.y - 50) / 100 * this.viewport.height) < MI;
          if (this.showFlags(lI, qI.marker, kI, bI), (0, WR.c)(qI.marker, Math.round(100 * EI.x) / 100, Math.round(100 * EI.y) / 100), "frozenFriend" === RI) {
            const RI = QI && !eI ? Math.hypot(QI[0] - OI, QI[2] - cI) : 1 / 0,
              sI = this.runThaw(lI, qI, RI <= WI, zI, JI, TI);
            RI <= WI && (gI = Math.max(gI, sI)), this.drawRing(lI, II, OI, AI, cI, RI)
          }
        }
        this.showBar(gI), this.turnArrow(II.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.yE), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(II, RI, sI, WI, TI, eI) {
        let gI = this.thaw.get(II);
        gI || (gI = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(II, gI)), sI && !gI.inRange && (gI.enteredAt = eI);
        let MI = 0;
        var OI;
        (TI && (MI = WI + (eI - this.store.markersAt) / QI * 100), sI && (MI = Math.max(MI, (eI - gI.enteredAt) / QI * 100)), MI = sI || TI ? Math.min(100, Math.max(MI, gI.shownPct)) : 0, sI !== gI.inRange && (gI.inRange = sI, RI.marker.classList.toggle("InRange", sI)), Math.round(MI) !== Math.round(gI.shownPct)) && (null === (OI = RI.meter) || void 0 === OI || OI.style.setProperty("stroke-dashoffset", String(100 - Math.round(MI))));
        gI.shownPct = MI;
        const lI = MR(MI);
        return RI.seconds && lI !== gI.seconds && (gI.seconds = lI, RI.seconds.textContent = lI), MI
      }
      showFlags(II, RI, sI, WI) {
        const QI = (sI ? 1 : 0) | (WI ? 2 : 0);
        this.shownFlags.get(II) === QI && this.shownMarkerEls.get(II) === RI || (this.shownFlags.set(II, QI), this.shownMarkerEls.set(II, RI), RI.classList.toggle("AtEdge", sI), RI.classList.toggle("NearCentre", WI))
      }
      spreadOnScreen(II) {
        const {
          width: RI,
          height: sI
        } = this.viewport;
        for (let WI = 0; WI < 4; WI++) {
          const WI = this.screenPlaced.find((WI => Math.hypot((WI.x - II.x) / 100 * RI, (WI.y - II.y) / 100 * sI) < 52));
          if (!WI) break;
          const QI = II.x >= WI.x ? 1 : -1;
          II.x = Math.max(2, Math.min(98, WI.x + QI * (60 / RI) * 100))
        }
        this.screenPlaced.push({
          x: II.x,
          y: II.y
        })
      }
      spreadOnEdge(II) {
        const {
          width: RI,
          height: sI
        } = this.viewport, WI = Math.abs(II.x - 50) / 100 >= Math.abs(II.y - 50) / 100 - .001 && (II.x < 10 || II.x > 90);
        for (let QI = 0; QI < 6; QI++) {
          if (!this.edgePlaced.some((WI => Math.hypot((WI.x - II.x) / 100 * RI, (WI.y - II.y) / 100 * sI) < 48))) break;
          WI ? II.y = Math.min(90, II.y + 48 / sI * 100) : II.x = Math.min(90, II.x + 48 / RI * 100)
        }
        this.edgePlaced.push({
          x: II.x,
          y: II.y
        })
      }
      showBar(II) {
        var RI;
        if (!this.bar) return;
        const sI = Math.round(II);
        if (sI === this.barShownPct) return;
        const WI = sI >= 0;
        if (WI !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", WI), this.barShownPct = sI, sI < 0) return;
        null === (RI = this.bar.fill) || void 0 === RI || RI.style.setProperty("transform", `scaleX(${sI/100})`);
        const QI = MR(II);
        this.bar.seconds && QI !== this.barSeconds && (this.barSeconds = QI, this.bar.seconds.textContent = QI)
      }
      keepThawFor(II) {
        II !== this.shownCount && (this.shownCount = II, this.thaw.clear())
      }
      drawRing(II, RI, sI, QI, TI, eI) {
        var gI;
        const MI = this.rings.get(II);
        if (!MI) return;
        const OI = eI <= WI;
        MI.group.classList.contains("InRange") !== OI && MI.group.classList.toggle("InRange", OI);
        let lI = "";
        if (eI <= 24) {
          let II = !1;
          for (let eI = 0; eI <= 40; eI++) {
            const gI = eI / 40 * Math.PI * 2;
            this.target[0] = sI + Math.cos(gI) * WI, this.target[1] = QI + .06, this.target[2] = TI + Math.sin(gI) * WI;
            const MI = RI.projectWorldPosToViewport(this.target);
            MI ? (lI += `${II?"L":"M"}${MI.x.toFixed(2)} ${MI.y.toFixed(2)}`, II = !0) : II = !1
          }
        }
        if ((null === (gI = MI.paths[0]) || void 0 === gI ? void 0 : gI.getAttribute("d")) !== lI)
          for (const WI of MI.paths) WI.setAttribute("d", lI)
      }
      turnArrow(II) {
        const [RI, sI, WI] = this.store.frozenBy;
        if (!this.arrow || !RI || !this.api.checkValid(this.localPlayerId)) return;
        const QI = this.api.Fk(this.localPlayerId),
          TI = Math.round(180 * (Math.atan2(sI - QI[0], WI - QI[2]) - II) / Math.PI);
        TI !== this.shownArrowDeg && (this.shownArrowDeg = TI, this.arrow.style.transform = `rotate(${TI}deg)`)
      }
    }
    const gR = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      MR = II => `${Math.max(0,(100-II)/100*1.5).toFixed(1)}s`,
      OR = "FortsHudActive";
    class lR {
      constructor(II, RI, sI) {
        this.api = II, this.localPlayerId = RI, this.store = sI, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = II => {
          this.element = II, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = II => {
          this.frostElement = II
        }, document.body.classList.add(OR)
      }
      frame() {
        const II = this.element;
        if (!II) return;
        const RI = performance.now(),
          {
            reloadEndsAt: sI,
            reloadMs: WI,
            frozenEndsAt: QI
          } = this.store.self,
          TI = QI > RI,
          eI = Math.max(0, sI - RI),
          gI = Math.round(48 * (1 - Math.min(1, eI / WI))) / 48;
        gI !== this.shownFill && (this.shownFill = gI, II.style.setProperty("--fortsReload", String(gI)));
        const MI = 0 === eI;
        MI !== this.shownReady && (MI && !1 === this.shownReady && !TI && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = MI, II.classList.toggle("Ready", MI)), TI !== this.shownFrozen && (this.shownFrozen = TI, II.classList.toggle("Frozen", TI))
      }
      hit(II) {
        let [, RI, sI, WI] = II;
        if (this.flash("Chip", 250), RI) return this.flash("Hit", 450), void this.showTargetFrost(WI, WI);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * sI), this.showTargetFrost(sI, WI)
      }
      showTargetFrost(II, RI) {
        const sI = this.frostElement;
        sI && (sI.replaceChildren(...Array.from({
          length: RI
        }, ((RI, sI) => {
          const WI = document.createElement("span");
          return WI.className = sI < II ? "Filled" : "", WI
        }))), sI.classList.toggle("Full", II >= RI), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: II,
          frozenEndsAt: RI
        } = this.store.self, sI = performance.now();
        II <= sI || RI > sI || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const II of this.timers.values()) window.clearTimeout(II);
        document.body.classList.remove(OR), this.element = null
      }
      flash(II, RI) {
        const sI = this.element;
        sI && (sI.classList.remove(II), sI.offsetWidth, sI.classList.add(II), window.clearTimeout(this.timers.get(II)), this.timers.set(II, window.setTimeout((() => {
          sI.classList.remove(II)
        }), RI)))
      }
    }
    var AR = sI(3432),
      cR = sI(117);
    const zR = [22, 7, 22],
      JR = [6, 8],
      qR = .35,
      XR = 1 / .6,
      wR = {
        light: 30,
        heavy: 120
      },
      ER = {
        light: 12,
        heavy: 50
      };
    class kR {
      constructor(II) {
        this.store = II, this.tier = (0, cR.isMobile)() ? ER : wR, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(II, RI) {
        var sI;
        const WI = performance.now(),
          QI = 0 === this.lastMs ? 0 : Math.min(WI - this.lastMs, 250) / 1e3;
        this.lastMs = WI;
        const TI = this.perS();
        if (TI <= 0 || !II.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + TI * QI, TI / 4);
        const eI = Math.floor(this.budget);
        if (eI < 1) return;
        this.budget -= eI, this.at[0] = RI[0], this.at[1] = RI[1] + 10, this.at[2] = RI[2];
        const gI = null !== (sI = this.system) && void 0 !== sI ? sI : this.create(II);
        gI.moveTo(this.at, zR), gI.emit(eI)
      }
      dispose() {
        var II;
        null === (II = this.system) || void 0 === II || II.dispose(), this.system = null
      }
      perS() {
        const II = this.store.round.wire;
        return "round" !== II[0] ? 0 : "blizzard" === II[5] || "suddenDeath" === II[5] ? this.tier.heavy : this.tier.light
      }
      create(II) {
        return this.system = II.createParticles({
          texture: "square_particle",
          capacity: Math.ceil(this.tier.heavy * JR[1]),
          minLifeTime: JR[0] / XR,
          maxLifeTime: JR[1] / XR,
          minEmitPower: 2 * XR,
          maxEmitPower: 2 * XR * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [qR, -1, qR],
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
          blendMode: AR.i.Standard
        }, {
          pos: this.at,
          half: zR
        }), this.system
      }
    }
    class bR {
      constructor(II) {
        this.api = II, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(II, RI, sI) {
        const WI = document.createElement("div");
        WI.className = sI ? "FortsSplat Froze" : "FortsSplat", WI.hidden = !0;
        for (let QI = 0; QI < 8; QI++) {
          const II = document.createElement("i");
          II.style.rotate = 45 * QI + "deg", WI.append(II)
        }
        if (sI) {
          const II = document.createElement("b");
          II.textContent = "FROZEN!", WI.append(II)
        }
        this.root.append(WI), this.splats.push({
          element: WI,
          victimId: II,
          feet: RI,
          until: performance.now() + (sI ? 800 : 450)
        })
      }
      frame(II) {
        if (0 === this.splats.length) return;
        const RI = performance.now();
        this.splats = this.splats.filter((sI => {
          var WI;
          if (RI >= sI.until) return sI.element.remove(), !1;
          const QI = null !== (WI = this.api.getPositionView(sI.victimId)) && void 0 !== WI ? WI : sI.feet;
          this.target[0] = QI[0], this.target[1] = QI[1] + 1.1, this.target[2] = QI[2];
          const TI = II.projectWorldPosToViewport(this.target);
          return (0, WR.d)(sI.element, !TI), TI && (0, WR.c)(sI.element, TI.x, TI.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const xR = function(II, RI, sI, WI) {
      let {
        localPlayerId: QI
      } = WI;
      const TI = new pI;
      let MI = null,
        OI = null,
        lI = null;
      const AI = new kR(TI);
      let cI = null,
        zI = null;
      return {
        onCreate: II => {
          cI = II, MI = new lR(II, QI, TI), OI = new eR(II, QI, TI), lI = new bR(II), zI = (0, gI.N)((0, eI.createElement)(NI, {
            store: TI,
            reticle: MI,
            markers: OI
          }))
        },
        onClose: () => {
          var II, RI, sI, WI;
          null === (II = zI) || void 0 === II || II(), null === (RI = MI) || void 0 === RI || RI.dispose(), MI = null, null === (sI = OI) || void 0 === sI || sI.dispose(), OI = null, null === (WI = lI) || void 0 === WI || WI.dispose(), lI = null, AI.dispose(), cI = null
        },
        onAfterRender: (II, RI) => {
          var sI, WI, TI;
          null === (sI = MI) || void 0 === sI || sI.frame(), null === (WI = OI) || void 0 === WI || WI.frame(RI), null === (TI = lI) || void 0 === TI || TI.frame(RI), cI && AI.onAfterRender(cI, cI.getPositionView(QI))
        },
        onPlayerClick: II => {
          var RI;
          II === QI && (null === (RI = MI) || void 0 === RI || RI.tapped())
        },
        onReceivedMessageFromServer: (II, RI) => {
          switch (II) {
            case "fortsRound":
              TI.receiveRound(RI);
              break;
            case "fortsSelf":
              TI.receiveSelf(RI);
              break;
            case "fortsToast":
              TI.receiveToast(RI);
              break;
            case "fortsHit": {
              var sI, WI;
              const II = RI;
              null === (sI = MI) || void 0 === sI || sI.hit(II), null === (WI = lI) || void 0 === WI || WI.add(II[4], [II[5], II[6], II[7]], II[1]);
              break
            }
            case "fortsFrozenBy":
              TI.receiveFrozenBy(RI);
              break;
            case "fortsMarkers":
              TI.receiveMarkers(RI);
              break;
            case "fortsBoard":
              TI.receiveBoard(RI);
              break;
            case "fortsItem":
              TI.receiveItem(RI);
              break;
            case "fortsRoundEnd":
              TI.receiveRoundEnd(RI)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);