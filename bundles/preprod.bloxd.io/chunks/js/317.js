export const id = 317;
export const ids = [317];
export const modules = {
  43822: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => nJ
    });
    const AP = 2.5,
      fP = 1500,
      sP = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var SP = RP(71),
      GP = RP(3902),
      lP = RP(1337),
      wP = RP.n(lP),
      IP = RP(40473),
      gP = RP(1442),
      jP = RP(1781);

    function vP(PP, JP) {
      (0, SP.useLayoutEffect)((() => {
        if (!JP) return;
        const RP = document.documentElement.classList;
        return RP.add(PP), () => {
          RP.remove(PP)
        }
      }), [PP, JP])
    }
    var yP = RP(40511),
      zP = RP(23);
    const pP = "fortsRoundChanged",
      xP = "fortsSelfChanged",
      LP = "fortsToastChanged",
      HP = "fortsMarkersChanged",
      ZP = "fortsRoundEndChanged",
      nP = "fortsFrozenByChanged",
      DP = "fortsItemChanged",
      TP = "fortsBoardChanged";
    class hP {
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
      receiveRound(PP) {
        let JP = "round" === PP[0] && "starting" !== PP[5] ? performance.now() + PP[4] : 0;
        const RP = this.round.endsAt;
        0 !== JP && 0 !== RP && Math.abs(JP - RP) < 1e3 && (JP = RP), this.round = {
          wire: PP,
          endsAt: JP
        }, "round" === PP[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), zP.m.lg(pP, this.round, !0)
      }
      receiveSelf(PP) {
        let [JP, RP, AP, fP, sP, SP, GP] = PP;
        const lP = performance.now(),
          wP = this.self.frozenEndsAt > lP;
        this.self = {
          reloadEndsAt: lP + JP,
          reloadMs: Math.max(1, RP),
          frozenEndsAt: AP > 0 ? lP + AP : 0,
          frozenMs: AP > 0 ? wP ? this.self.frozenMs : AP : 1,
          thawing: fP,
          protectedEndsAt: sP > 0 ? lP + sP : 0,
          frost: SP,
          frostMax: Math.max(1, GP)
        }, zP.m.lg(xP, this.self, !0)
      }
      receiveToast(PP) {
        this.toasts = {
          ...this.toasts,
          [PP[0]]: {
            wire: PP,
            key: ++this.toastKey,
            until: performance.now() + PP[4]
          }
        }, zP.m.lg(LP, this.toasts, !0)
      }
      receiveMarkers(PP) {
        this.markers = PP, this.markersAt = performance.now(), zP.m.lg(HP, this.markers, !0)
      }
      receiveRoundEnd(PP) {
        const JP = "roundEnd" === PP[0] ? performance.now() + PP[6] : 0;
        this.roundEnd = {
          wire: PP,
          key: this.roundEnd.key + 1,
          nextAt: JP
        }, zP.m.lg(ZP, this.roundEnd, !0)
      }
      receiveItem(PP) {
        let [JP, RP, AP, fP] = PP;
        this.item = {
          item: JP,
          charges: RP,
          endsAt: performance.now() + AP,
          ms: Math.max(1, fP)
        }, zP.m.lg(DP, this.item, !0)
      }
      receiveBoard(PP) {
        this.board = PP, zP.m.lg(TP, this.board, !0)
      }
      receiveFrozenBy(PP) {
        this.frozenBy = PP, zP.m.lg(nP, this.frozenBy, !0)
      }
    }
    var aP = RP(1536);

    function YP(PP) {
      let {
        className: JP
      } = PP;
      return (0, aP.jsx)("svg", {
        className: JP,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, aP.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((PP => (0, aP.jsxs)("g", {
            transform: `rotate(${PP})`,
            children: [(0, aP.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, aP.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, aP.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, PP)))
        })
      })
    }

    function iP(PP) {
      let {
        className: JP
      } = PP;
      return (0, aP.jsxs)("svg", {
        className: JP,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, aP.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, aP.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, aP.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, aP.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, aP.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, aP.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, aP.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function WP(PP) {
      let {
        className: JP
      } = PP;
      return (0, aP.jsxs)("svg", {
        className: JP,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, aP.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, aP.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, aP.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, aP.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function mP(PP) {
      let {
        className: JP
      } = PP;
      return (0, aP.jsx)("svg", {
        className: JP,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, aP.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const OP = {
      gift: {
        Icon: WP,
        fill: "Gold"
      },
      crate: {
        Icon: function(PP) {
          let {
            className: JP
          } = PP;
          return (0, aP.jsxs)("svg", {
            className: JP,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aP.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, aP.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, aP.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, aP.jsx)("rect", {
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
        Icon: function(PP) {
          let {
            className: JP
          } = PP;
          return (0, aP.jsxs)("svg", {
            className: JP,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aP.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, aP.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, aP.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, aP.jsx)("path", {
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
        Icon: function(PP) {
          let {
            className: JP
          } = PP;
          return (0, aP.jsxs)("svg", {
            className: JP,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aP.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, aP.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, aP.jsx)("path", {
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
        Icon: function(PP) {
          let {
            className: JP
          } = PP;
          return (0, aP.jsxs)("svg", {
            className: JP,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aP.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, aP.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, aP.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, aP.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, aP.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, aP.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, aP.jsx)("circle", {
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
        Icon: function(PP) {
          let {
            className: JP
          } = PP;
          return (0, aP.jsxs)("svg", {
            className: JP,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aP.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, aP.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, aP.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, aP.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, aP.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, aP.jsx)("circle", {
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
        Icon: function(PP) {
          let {
            className: JP
          } = PP;
          return (0, aP.jsxs)("svg", {
            className: JP,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aP.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, aP.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: YP,
        fill: "Ice"
      },
      snowman: {
        Icon: iP,
        fill: "Ice"
      },
      star: {
        Icon: mP,
        fill: "Pine"
      },
      wall: {
        Icon: function(PP) {
          let {
            className: JP
          } = PP;
          return (0, aP.jsxs)("svg", {
            className: JP,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, aP.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, aP.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function rP(PP) {
      let {
        icon: JP,
        className: RP
      } = PP;
      if (!JP || !(JP in OP)) return null;
      const {
        Icon: AP,
        fill: fP
      } = OP[JP];
      return (0, aP.jsx)("div", {
        className: `FortsBadge Fill-${fP}${RP?` ${RP}`:""}`,
        children: (0, aP.jsx)(AP, {})
      })
    }
    var XP = RP(37305);

    function oP(PP) {
      const [JP, RP] = (0, SP.useState)(null);
      return (0, SP.useLayoutEffect)((() => {
        if (!PP) return;
        const JP = [XP.h, XP.l].map((PP => document.querySelector(`.${PP}`))).filter((PP => null !== PP)),
          AP = () => {
            const AP = PP.getBoundingClientRect();
            let fP = null;
            for (const PP of JP) {
              const JP = PP.getBoundingClientRect();
              var sP;
              if (JP.width > 0 && AP.left < JP.right + XP.e && AP.right > JP.left - XP.e) fP = Math.max(null !== (sP = fP) && void 0 !== sP ? sP : 0, Math.ceil(JP.bottom) + XP.e / 2)
            }
            RP(fP)
          };
        AP();
        const fP = new ResizeObserver(AP);
        fP.observe(PP);
        for (const PP of JP) fP.observe(PP);
        return window.addEventListener("resize", AP), () => {
          fP.disconnect(), window.removeEventListener("resize", AP)
        }
      }), [PP]), JP
    }
    const NP = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      cP = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function FP(PP) {
      let {
        toast: JP,
        team: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)(), fP = function(PP) {
        const [, JP] = (0, SP.useState)(0);
        return (0, SP.useEffect)((() => {
          const RP = PP ? PP.until - performance.now() : 0;
          if (RP <= 0) return;
          const AP = window.setTimeout((() => {
            JP((PP => PP + 1))
          }), RP);
          return () => {
            window.clearTimeout(AP)
          }
        }), [PP]), null !== PP && PP.until > performance.now()
      }(JP), [sP, GP] = (0, SP.useState)(null), lP = oP(sP), IP = Boolean(fP && JP);
      return vP("FortsStateIntro", IP), IP && JP ? (0, aP.jsxs)("div", {
        ref: GP,
        className: wP()("FortsIntro", `Team-${RP}`),
        style: null === lP ? void 0 : {
          top: lP
        },
        children: [JP.wire[1] && (0, aP.jsx)("div", {
          className: "FortsIntroMap",
          children: JP.wire[1]
        }), (0, aP.jsx)("div", {
          className: "FortsIntroLead",
          children: AP("snowballFortsHud:youreOn")
        }), (0, aP.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === RP ? (0, aP.jsx)(YP, {
            className: "FortsIntroCrest"
          }) : (0, aP.jsx)(iP, {
            className: "FortsIntroCrest"
          }), AP(MP[RP])]
        }), (0, aP.jsx)("div", {
          className: "FortsIntroGoal",
          children: JP.wire[2]
        }), (0, aP.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, aP.jsx)(kP, {
            icon: "snowflake",
            text: AP("snowballFortsHud:stepThrow")
          }), (0, aP.jsx)(kP, {
            icon: "wall",
            text: AP("snowballFortsHud:stepBuild")
          }), (0, aP.jsx)(kP, {
            icon: "snowman",
            text: AP("snowballFortsHud:stepThaw")
          })]
        })]
      }, JP.key) : null
    }

    function kP(PP) {
      let {
        icon: JP,
        text: RP
      } = PP;
      return (0, aP.jsxs)("div", {
        className: "FortsStep",
        children: [(0, aP.jsx)(rP, {
          icon: JP,
          className: "FortsStepBadge"
        }), (0, aP.jsx)("span", {
          children: RP
        })]
      })
    }
    const qP = (0, SP.memo)((function(PP) {
      let {
        store: JP
      } = PP;
      const {
        t: RP
      } = (0, gP.A)(), AP = (0, jP.l)(ZP, JP.roundEnd), fP = Math.max(0, Math.ceil((0, yP.e)(AP.nextAt))), sP = "roundEnd" === AP.wire[0];
      if (vP("FortsStateRoundOver", sP), !sP) return null;
      const [, SP, GP, lP, IP, zP, , pP] = AP.wire;
      return (0, aP.jsxs)("div", {
        className: wP()("FortsRoundEnd", `Result-${SP}`, GP && `Winner-${GP}`),
        children: [(0, aP.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, aP.jsx)("div", {
            className: "FortsRibbon",
            children: (0, aP.jsx)("span", {
              children: RP(NP[SP])
            })
          })
        }), GP && (0, aP.jsx)("div", {
          className: "FortsRoundEndSub",
          children: RP("snowballFortsHud:teamWins", {
            team: RP(MP[GP])
          })
        }), (0, aP.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, aP.jsx)(YP, {
            className: "FortsRoundEndCrest Ice"
          }), (0, aP.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, aP.jsx)("i", {
              style: {
                width: lP / IP * 100 + "%"
              }
            }), (0, aP.jsx)("b", {
              style: {
                left: lP / IP * 100 + "%"
              }
            })]
          }), (0, aP.jsx)(iP, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), zP.length > 0 && (0, aP.jsx)("div", {
          className: "FortsAwards",
          children: zP.map((PP => {
            let [JP, AP, fP, sP] = PP;
            return (0, aP.jsxs)("div", {
              className: wP()("FortsAward", `Team-${sP}`),
              children: [(0, aP.jsx)("div", {
                className: "FortsAwardTitle",
                children: RP(cP[JP].title)
              }), (0, aP.jsx)("div", {
                className: wP()("FortsAwardName", {
                  Long: AP.length > 14
                }),
                children: AP
              }), (0, aP.jsx)("div", {
                className: "FortsAwardValue",
                children: RP(cP[JP].count, {
                  count: fP
                })
              })]
            }, JP)
          }))
        }), (0, aP.jsxs)("div", {
          className: "FortsNextRound",
          children: [RP("snowballFortsHud:nextRound", {
            seconds: fP
          }), pP && (0, aP.jsx)("b", {
            children: RP("snowballFortsHud:nextMap", {
              map: pP
            })
          })]
        })]
      }, AP.key)
    }));

    function eP(PP) {
      let {
        store: JP
      } = PP;
      const {
        t: RP
      } = (0, gP.A)(), [AP, fP] = (0, jP.l)(TP, JP.board);
      return AP || 0 !== fP.length ? (0, aP.jsxs)("div", {
        className: "FortsStarBoard",
        children: [AP && (0, aP.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [RP("snowballFortsHud:nextMapLabel"), (0, aP.jsx)("b", {
            children: AP
          })]
        }), fP.length > 0 && (0, aP.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, aP.jsx)(mP, {
            className: "FortsStarBoardIcon"
          }), RP("snowballFortsHud:starBoard")]
        }), fP.map(((PP, JP) => {
          let [RP, AP] = PP;
          return (0, aP.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, aP.jsx)("b", {
              children: JP + 1
            }), (0, aP.jsx)("span", {
              children: RP
            }), (0, aP.jsxs)("em", {
              children: ["\u2b50 ", AP]
            })]
          }, RP)
        })), fP.length > 0 && (0, aP.jsx)("div", {
          className: "FortsStarBoardHint",
          children: RP("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const dP = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      KP = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function BP(PP) {
      let {
        store: JP
      } = PP;
      const {
        t: RP
      } = (0, gP.A)(), AP = (0, jP.l)(DP, JP.item), fP = (0, yP.e)(AP.endsAt);
      if (!AP.item || fP <= 0) return null;
      const SP = sP[AP.item];
      return (0, aP.jsxs)("div", {
        className: wP()("FortsItemChip", `Item-${AP.item}`),
        children: [(0, aP.jsx)(rP, {
          icon: AP.item,
          className: "FortsItemBadge"
        }), (0, aP.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, aP.jsxs)("div", {
            className: "FortsItemName",
            children: [RP(dP[AP.item]), SP > 0 && (0, aP.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: SP
              }, ((PP, JP) => (0, aP.jsx)("i", {
                className: wP()({
                  Spent: JP >= AP.charges
                })
              }, JP)))
            })]
          }), (0, aP.jsx)("div", {
            className: "FortsItemHint",
            children: RP(KP[AP.item])
          }), (0, aP.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, aP.jsx)("i", {
              style: {
                animationDuration: `${AP.ms}ms`,
                animationDelay: `${Math.round(1e3*fP-AP.ms)}ms`
              }
            })
          })]
        })]
      }, `${AP.item}${AP.endsAt}`)
    }
    const QP = (0, SP.forwardRef)((function(PP, JP) {
        let {
          item: RP
        } = PP;
        const {
          t: AP
        } = (0, gP.A)(), {
          Icon: fP,
          fill: sP
        } = OP[RP && RP in OP ? RP : "crate"];
        return (0, aP.jsxs)("div", {
          ref: JP,
          className: "FortsMarker Kind-crate",
          children: [(0, aP.jsx)("div", {
            className: `FortsCrateBadge Fill-${sP}`,
            children: (0, aP.jsx)(fP, {
              className: "FortsMarkerIcon"
            })
          }), (0, aP.jsx)("span", {
            children: AP(RP && RP in dP ? dP[RP] : "snowballFortsHud:grab")
          })]
        })
      })),
      CP = 2 * Math.PI * 15,
      MP = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function UP(PP) {
      let {
        store: JP,
        reticle: RP,
        markers: AP
      } = PP;
      const fP = (0, jP.l)(pP, JP.round),
        sP = (0, jP.l)(xP, JP.self),
        SP = (0, jP.l)(LP, JP.toasts),
        GP = (0, jP.l)(HP, JP.markers),
        lP = (0, jP.l)(nP, JP.frozenBy),
        wP = "roundEnd" === (0, jP.l)(ZP, JP.roundEnd).wire[0],
        gP = "round" === fP.wire[0] ? fP.wire[1] : null;
      return (0, aP.jsxs)(aP.Fragment, {
        children: [(0, aP.jsx)(PJ, {
          wire: GP,
          markers: AP
        }), (0, aP.jsx)(uP, {
          self: sP,
          frozenByName: lP[0],
          markers: AP
        }), !wP && (0, aP.jsx)(tP, {
          round: fP,
          markers: AP
        }), (0, aP.jsx)(VP, {
          reticle: RP
        }), (0, aP.jsx)(EP, {
          self: sP
        }), (0, aP.jsx)(RJ, {
          toast: SP.big,
          className: "FortsBig"
        }), gP && (0, aP.jsx)(FP, {
          toast: SP.intro,
          team: gP
        }), (0, aP.jsx)(qP, {
          store: JP
        }), !gP && !wP && (0, aP.jsx)(eP, {
          store: JP
        }), (0, aP.jsxs)(IP.f, {
          children: [(0, aP.jsx)(BP, {
            store: JP
          }), (0, aP.jsx)(RJ, {
            toast: SP.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const tP = (0, SP.memo)((function(PP) {
      let {
        round: JP,
        markers: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)(), [fP, sP] = (0, SP.useState)(null), GP = oP(fP), lP = "round" === JP.wire[0] ? JP.wire[5] : null;
      if ((0, SP.useLayoutEffect)((() => {
          if (!fP) return;
          const PP = fP.querySelector(".FortsClock"),
            JP = () => {
              RP.setTopBarBottom((null !== PP && void 0 !== PP ? PP : fP).getBoundingClientRect().bottom), RP.refreshRootFont()
            };
          JP();
          const AP = new ResizeObserver(JP);
          return AP.observe(fP), PP && AP.observe(PP), () => {
            AP.disconnect(), RP.setTopBarBottom(0)
          }
        }), [fP, GP, lP, RP]), "round" !== JP.wire[0]) return null;
      const [, IP, jP, vP, , yP] = JP.wire, zP = jP / vP * 100;
      return (0, aP.jsxs)("div", {
        ref: sP,
        className: wP()("FortsTopBar", `You-${IP}`, `Phase-${yP}`),
        style: null === GP ? void 0 : {
          top: GP
        },
        children: [(0, aP.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, aP.jsx)(YP, {
            className: "FortsCrestIcon"
          }), (0, aP.jsx)("span", {
            children: AP("snowballFortsHud:ice")
          }), "Ice" === IP && (0, aP.jsx)("em", {
            children: AP("snowballFortsHud:you")
          })]
        }), (0, aP.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, aP.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${zP}%`
            }
          }), (0, aP.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${zP}%`
            }
          }, jP)]
        }), (0, aP.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, aP.jsx)(iP, {
            className: "FortsCrestIcon"
          }), (0, aP.jsx)("span", {
            children: AP("snowballFortsHud:snow")
          }), "Snow" === IP && (0, aP.jsx)("em", {
            children: AP("snowballFortsHud:you")
          })]
        }), (0, aP.jsx)(bP, {
          round: JP
        })]
      })
    }));

    function bP(PP) {
      let {
        round: JP
      } = PP;
      const {
        t: RP
      } = (0, gP.A)(), AP = Math.max(0, Math.ceil((0, yP.e)(JP.endsAt)));
      if ("round" !== JP.wire[0]) return null;
      const fP = JP.wire[5],
        sP = "starting" === fP ? Math.ceil(JP.wire[4] / 1e3) : AP;
      return (0, aP.jsxs)("div", {
        className: wP()("FortsClock", {
          Urgent: "starting" !== fP && AP <= 10
        }),
        children: ["blizzard" === fP && (0, aP.jsx)("span", {
          className: "FortsClockTag",
          children: RP("snowballFortsHud:blizzard")
        }), "suddenDeath" === fP && (0, aP.jsx)("span", {
          className: "FortsClockTag",
          children: RP("snowballFortsHud:suddenDeath")
        }), (0, aP.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(sP / 60), ":", String(sP % 60).padStart(2, "0")]
        })]
      })
    }
    const VP = (0, SP.memo)((function(PP) {
      let {
        reticle: JP
      } = PP;
      return (0, aP.jsxs)("div", {
        className: "FortsReticle",
        ref: JP.bindElement,
        children: [(0, aP.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, aP.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, aP.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: CP
            }
          }), (0, aP.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, aP.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, aP.jsx)(YP, {
          className: "FortsReticleHit"
        }), (0, aP.jsx)("div", {
          className: "FortsReticleFrost",
          ref: JP.bindFrost
        })]
      })
    }));

    function EP(PP) {
      let {
        self: JP
      } = PP;
      const {
        frost: RP,
        frostMax: AP,
        frozenEndsAt: fP
      } = JP;
      return RP <= 0 || 0 !== fP ? null : (0, aP.jsxs)(aP.Fragment, {
        children: [(0, aP.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: RP / AP
          }
        }), (0, aP.jsx)("div", {
          className: wP()("FortsFrostBar", {
            Danger: RP >= AP - 1
          }),
          children: Array.from({
            length: AP
          }, ((PP, JP) => (0, aP.jsx)("span", {
            className: wP()({
              Filled: JP < RP
            })
          }, JP)))
        })]
      })
    }

    function uP(PP) {
      let {
        self: JP,
        frozenByName: RP,
        markers: AP
      } = PP;
      const {
        t: fP
      } = (0, gP.A)(), sP = (0, yP.e)(JP.frozenEndsAt), SP = 0 !== JP.frozenEndsAt && sP > 0, GP = (0, yP.e)(JP.protectedEndsAt) > 0 && 0 !== JP.protectedEndsAt;
      return vP("FortsStateFrozen", SP), SP ? (0, aP.jsxs)("div", {
        className: wP()("FortsFrozen", {
          Thawing: JP.thawing
        }),
        children: [(0, aP.jsx)("div", {
          className: "FortsFrost"
        }), (0, aP.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, aP.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, aP.jsx)(YP, {
              className: "FortsFrozenIcon"
            }), fP("snowballFortsHud:frozen")]
          }), RP && (0, aP.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, aP.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: AP.bindArrow,
              children: "\u25b2"
            }), fP("snowballFortsHud:frozenBy", {
              name: RP
            })]
          }), (0, aP.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, aP.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, aP.jsx)("i", {
                style: {
                  animationDuration: `${JP.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*sP-JP.frozenMs)}ms`
                }
              }, JP.frozenEndsAt)
            }), (0, aP.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(sP)
            })]
          }), (0, aP.jsx)("div", {
            className: "FortsFrozenHint",
            children: JP.thawing ? fP("snowballFortsHud:thawing") : fP("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : GP ? (0, aP.jsx)("div", {
        className: "FortsSafe",
        children: fP("snowballFortsHud:safe")
      }) : null
    }
    const PJ = (0, SP.memo)((function(PP) {
        let {
          wire: JP,
          markers: RP
        } = PP;
        const {
          t: AP
        } = (0, gP.A)();
        return (0, aP.jsxs)("div", {
          ref: RP.bindRoot,
          className: "FortsMarkers",
          children: [(0, aP.jsxs)("div", {
            ref: RP.bindThawBar,
            className: "FortsThawBar",
            children: [(0, aP.jsx)("span", {
              children: AP("snowballFortsHud:thawingFriend")
            }), (0, aP.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, aP.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, aP.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, aP.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: JP.map(((PP, JP) => {
              let [AP] = PP;
              return "frozenFriend" === AP ? (0, aP.jsxs)("g", {
                ref: RP.bindRing(JP),
                children: [(0, aP.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, aP.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${AP}${JP}`) : null
            }))
          }), JP.map(((PP, JP) => {
            let [fP, , , , sP, , SP] = PP;
            return "streak" === fP ? (0, aP.jsxs)("div", {
              ref: RP.bindMarker(JP),
              className: "FortsMarker Kind-streak",
              children: [(0, aP.jsx)(mP, {
                className: "FortsMarkerIcon"
              }), (0, aP.jsx)("span", {
                children: AP("snowballFortsHud:streak", {
                  count: sP
                })
              })]
            }, `${fP}${JP}`) : "crate" === fP ? (0, aP.jsx)(QP, {
              ref: RP.bindMarker(JP),
              item: null !== SP && void 0 !== SP ? SP : ""
            }, `${fP}${JP}`) : "present" === fP ? (0, aP.jsxs)("div", {
              ref: RP.bindMarker(JP),
              className: "FortsMarker Kind-present",
              children: [(0, aP.jsx)(WP, {
                className: "FortsMarkerIcon"
              }), (0, aP.jsx)("span", {
                children: AP("snowballFortsHud:grab")
              })]
            }, `${fP}${JP}`) : (0, aP.jsxs)("div", {
              ref: RP.bindMarker(JP),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, aP.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, aP.jsx)(YP, {
                  className: "FortsMarkerIcon"
                }), (0, aP.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, aP.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, aP.jsx)("span", {
                className: "FortsThawOut",
                children: AP("snowballFortsHud:thaw")
              }), (0, aP.jsx)("span", {
                className: "FortsThawBlocked",
                children: AP("snowballFortsHud:thawBlocked")
              }), (0, aP.jsxs)("span", {
                className: "FortsThawIn",
                children: [AP("snowballFortsHud:thawStay"), " ", (0, aP.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${fP}${JP}`)
          }))]
        })
      })),
      JJ = 180;

    function RJ(PP) {
      let {
        toast: JP,
        className: RP
      } = PP;
      const AP = function(PP) {
        const [, JP] = (0, SP.useState)(0);
        (0, SP.useEffect)((() => {
          if (!PP) return;
          const RP = [PP.until, PP.until + JJ].map((PP => window.setTimeout((() => {
            JP((PP => PP + 1))
          }), Math.max(0, PP - performance.now()))));
          return () => {
            for (const PP of RP) window.clearTimeout(PP)
          }
        }), [PP]);
        const RP = performance.now();
        if (!PP || RP >= PP.until + JJ) return "hidden";
        return RP >= PP.until ? "leaving" : "shown"
      }(JP);
      if ("hidden" === AP || !JP) return null;
      const [, fP, sP, GP, , lP] = JP.wire, IP = (0, aP.jsxs)("div", {
        className: wP()(RP, `Tone-${GP}`, {
          Leaving: "leaving" === AP,
          HasIcon: !!lP
        }),
        children: [(0, aP.jsx)(rP, {
          icon: lP,
          className: `${RP}Badge`
        }), (0, aP.jsxs)("div", {
          className: `${RP}Text`,
          children: [(0, aP.jsx)("div", {
            className: `${RP}Title`,
            children: fP
          }), sP && (0, aP.jsx)("div", {
            className: `${RP}Detail`,
            children: sP
          })]
        })]
      }, JP.key);
      return "FortsPlate" === RP ? (0, aP.jsx)("div", {
        className: wP()("FortsPlateWrap", {
          Leaving: "leaving" === AP
        }),
        children: IP
      }, JP.key) : IP
    }
    var AJ = RP(42437),
      fJ = RP(42497);
    const sJ = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class SJ {
      constructor(PP, JP, RP) {
        this.api = PP, this.localPlayerId = JP, this.store = RP, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = GJ(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = PP => {
          this.bar = PP ? {
            root: PP,
            fill: PP.querySelector(".FortsThawBarFill"),
            seconds: PP.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = PP => {
          this.root = PP, this.shownSelfFrozen = !1
        }, this.bindArrow = PP => {
          this.arrow = PP, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.ZH = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = GJ()
        }, window.addEventListener("resize", this.ZH)
      }
      bindMarker(PP) {
        let JP = this.refs.get(PP);
        return JP || (JP = JP => {
          this.shownFlags.delete(PP), this.shownEdgeDeg.delete(PP), JP ? this.markers.set(PP, {
            marker: JP,
            meter: JP.querySelector(".FortsThawMeterFill"),
            seconds: JP.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(PP)
        }, this.refs.set(PP, JP)), JP
      }
      bindRing(PP) {
        let JP = this.ringRefs.get(PP);
        return JP || (JP = JP => {
          JP ? this.rings.set(PP, {
            group: JP,
            paths: [...JP.querySelectorAll("path")]
          }) : this.rings.delete(PP)
        }, this.ringRefs.set(PP, JP)), JP
      }
      setTopBarBottom(PP) {
        this.topBarBottom = PP
      }
      refreshRootFont() {
        this.rootFontPx = GJ()
      }
      frame(PP) {
        const JP = (50 - PP.screenBandPct.y) / 100 * this.viewport.height,
          RP = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + JP
          },
          fP = this.api.checkValid(this.localPlayerId) ? this.api.YH(this.localPlayerId) : null,
          sP = performance.now(),
          SP = this.store.self.frozenEndsAt > sP;
        this.root && SP !== this.shownSelfFrozen && (this.shownSelfFrozen = SP, this.root.classList.toggle("SelfFrozen", SP)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((PP => {
          let [JP] = PP;
          return "frozenFriend" === JP
        })).length));
        let GP = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const lP = (this.touch ? 3 : 2.5) * this.rootFontPx,
          wP = this.store.markers.map(((PP, JP) => JP)).sort(((PP, JP) => {
            var RP, AP;
            return (null !== (RP = sJ[this.store.markers[PP][0]]) && void 0 !== RP ? RP : 9) - (null !== (AP = sJ[this.store.markers[JP][0]]) && void 0 !== AP ? AP : 9)
          }));
        for (const IP of wP) {
          const [JP, wP, gP, jP, vP, yP] = this.store.markers[IP], zP = this.markers.get(IP);
          if (!zP) continue;
          this.target[0] = wP, this.target[1] = gP + 3.3, this.target[2] = jP;
          const pP = PP.projectWorldPosToViewport(this.target),
            xP = null !== pP && void 0 !== pP ? pP : PP.projectWorldPosToScreenPos(this.target),
            LP = (0, fJ.b)({
              x: xP.x,
              y: xP.y,
              text: pP
            }, RP, this.viewport),
            HP = !pP || LP.x !== xP.x || LP.y !== xP.y;
          if (HP && this.touch && LP.y > 55 && (LP.x = Math.min(LP.x, 78)), HP) {
            this.spreadOnEdge(LP);
            const PP = Math.round(180 * Math.atan2((LP.y - 50) / 100 * this.viewport.height, (LP.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(IP) !== PP && (this.shownEdgeDeg.set(IP, PP), zP.marker.style.setProperty("--edgeDeg", 5 * PP + "deg"))
          }
          HP || this.spreadOnScreen(LP);
          const ZP = !HP && Math.hypot((LP.x - 50) / 100 * this.viewport.width, (LP.y - 50) / 100 * this.viewport.height) < lP;
          if (this.showFlags(IP, zP.marker, HP, ZP), (0, AJ.b)(zP.marker, Math.round(100 * LP.x) / 100, Math.round(100 * LP.y) / 100), "frozenFriend" === JP) {
            const JP = fP && !SP ? Math.hypot(fP[0] - wP, fP[2] - jP) : 1 / 0,
              RP = this.runThaw(IP, zP, JP <= AP, vP, yP, sP);
            JP <= AP && (GP = Math.max(GP, RP)), this.drawRing(IP, PP, wP, gP, jP, JP)
          }
        }
        this.showBar(GP), this.turnArrow(PP.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.ZH), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(PP, JP, RP, AP, sP, SP) {
        let GP = this.thaw.get(PP);
        GP || (GP = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(PP, GP)), RP && !GP.inRange && (GP.enteredAt = SP);
        let lP = 0;
        var wP;
        (sP && (lP = AP + (SP - this.store.markersAt) / fP * 100), RP && (lP = Math.max(lP, (SP - GP.enteredAt) / fP * 100)), lP = RP || sP ? Math.min(100, Math.max(lP, GP.shownPct)) : 0, RP !== GP.inRange && (GP.inRange = RP, JP.marker.classList.toggle("InRange", RP)), Math.round(lP) !== Math.round(GP.shownPct)) && (null === (wP = JP.meter) || void 0 === wP || wP.style.setProperty("stroke-dashoffset", String(100 - Math.round(lP))));
        GP.shownPct = lP;
        const IP = lJ(lP);
        return JP.seconds && IP !== GP.seconds && (GP.seconds = IP, JP.seconds.textContent = IP), lP
      }
      showFlags(PP, JP, RP, AP) {
        const fP = (RP ? 1 : 0) | (AP ? 2 : 0);
        this.shownFlags.get(PP) === fP && this.shownMarkerEls.get(PP) === JP || (this.shownFlags.set(PP, fP), this.shownMarkerEls.set(PP, JP), JP.classList.toggle("AtEdge", RP), JP.classList.toggle("NearCentre", AP))
      }
      spreadOnScreen(PP) {
        const {
          width: JP,
          height: RP
        } = this.viewport;
        for (let AP = 0; AP < 4; AP++) {
          const AP = this.screenPlaced.find((AP => Math.hypot((AP.x - PP.x) / 100 * JP, (AP.y - PP.y) / 100 * RP) < 52));
          if (!AP) break;
          const fP = PP.x >= AP.x ? 1 : -1;
          PP.x = Math.max(2, Math.min(98, AP.x + fP * (60 / JP) * 100))
        }
        this.screenPlaced.push({
          x: PP.x,
          y: PP.y
        })
      }
      spreadOnEdge(PP) {
        const {
          width: JP,
          height: RP
        } = this.viewport, AP = Math.abs(PP.x - 50) / 100 >= Math.abs(PP.y - 50) / 100 - .001 && (PP.x < 10 || PP.x > 90);
        for (let fP = 0; fP < 6; fP++) {
          if (!this.edgePlaced.some((AP => Math.hypot((AP.x - PP.x) / 100 * JP, (AP.y - PP.y) / 100 * RP) < 48))) break;
          AP ? PP.y = Math.min(90, PP.y + 48 / RP * 100) : PP.x = Math.min(90, PP.x + 48 / JP * 100)
        }
        this.edgePlaced.push({
          x: PP.x,
          y: PP.y
        })
      }
      showBar(PP) {
        var JP;
        if (!this.bar) return;
        const RP = Math.round(PP);
        if (RP === this.barShownPct) return;
        const AP = RP >= 0;
        if (AP !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", AP), this.barShownPct = RP, RP < 0) return;
        null === (JP = this.bar.fill) || void 0 === JP || JP.style.setProperty("transform", `scaleX(${RP/100})`);
        const fP = lJ(PP);
        this.bar.seconds && fP !== this.barSeconds && (this.barSeconds = fP, this.bar.seconds.textContent = fP)
      }
      keepThawFor(PP) {
        PP !== this.shownCount && (this.shownCount = PP, this.thaw.clear())
      }
      drawRing(PP, JP, RP, fP, sP, SP) {
        var GP;
        const lP = this.rings.get(PP);
        if (!lP) return;
        const wP = SP <= AP;
        lP.group.classList.contains("InRange") !== wP && lP.group.classList.toggle("InRange", wP);
        let IP = "";
        if (SP <= 24) {
          let PP = !1;
          for (let SP = 0; SP <= 40; SP++) {
            const GP = SP / 40 * Math.PI * 2;
            this.target[0] = RP + Math.cos(GP) * AP, this.target[1] = fP + .06, this.target[2] = sP + Math.sin(GP) * AP;
            const lP = JP.projectWorldPosToViewport(this.target);
            lP ? (IP += `${PP?"L":"M"}${lP.x.toFixed(2)} ${lP.y.toFixed(2)}`, PP = !0) : PP = !1
          }
        }
        if ((null === (GP = lP.paths[0]) || void 0 === GP ? void 0 : GP.getAttribute("d")) !== IP)
          for (const AP of lP.paths) AP.setAttribute("d", IP)
      }
      turnArrow(PP) {
        const [JP, RP, AP] = this.store.frozenBy;
        if (!this.arrow || !JP || !this.api.checkValid(this.localPlayerId)) return;
        const fP = this.api.YH(this.localPlayerId),
          sP = Math.round(180 * (Math.atan2(RP - fP[0], AP - fP[2]) - PP) / Math.PI);
        sP !== this.shownArrowDeg && (this.shownArrowDeg = sP, this.arrow.style.transform = `rotate(${sP}deg)`)
      }
    }
    const GJ = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      lJ = PP => `${Math.max(0,(100-PP)/100*1.5).toFixed(1)}s`,
      wJ = "FortsHudActive";
    class IJ {
      constructor(PP, JP, RP) {
        this.api = PP, this.localPlayerId = JP, this.store = RP, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = PP => {
          this.element = PP, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = PP => {
          this.frostElement = PP
        }, document.body.classList.add(wJ)
      }
      frame() {
        const PP = this.element;
        if (!PP) return;
        const JP = performance.now(),
          {
            reloadEndsAt: RP,
            reloadMs: AP,
            frozenEndsAt: fP
          } = this.store.self,
          sP = fP > JP,
          SP = Math.max(0, RP - JP),
          GP = Math.round(48 * (1 - Math.min(1, SP / AP))) / 48;
        GP !== this.shownFill && (this.shownFill = GP, PP.style.setProperty("--fortsReload", String(GP)));
        const lP = 0 === SP;
        lP !== this.shownReady && (lP && !1 === this.shownReady && !sP && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = lP, PP.classList.toggle("Ready", lP)), sP !== this.shownFrozen && (this.shownFrozen = sP, PP.classList.toggle("Frozen", sP))
      }
      hit(PP) {
        let [, JP, RP, AP] = PP;
        if (this.flash("Chip", 250), JP) return this.flash("Hit", 450), void this.showTargetFrost(AP, AP);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * RP), this.showTargetFrost(RP, AP)
      }
      showTargetFrost(PP, JP) {
        const RP = this.frostElement;
        RP && (RP.replaceChildren(...Array.from({
          length: JP
        }, ((JP, RP) => {
          const AP = document.createElement("span");
          return AP.className = RP < PP ? "Filled" : "", AP
        }))), RP.classList.toggle("Full", PP >= JP), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: PP,
          frozenEndsAt: JP
        } = this.store.self, RP = performance.now();
        PP <= RP || JP > RP || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const PP of this.timers.values()) window.clearTimeout(PP);
        document.body.classList.remove(wJ), this.element = null
      }
      flash(PP, JP) {
        const RP = this.element;
        RP && (RP.classList.remove(PP), RP.offsetWidth, RP.classList.add(PP), window.clearTimeout(this.timers.get(PP)), this.timers.set(PP, window.setTimeout((() => {
          RP.classList.remove(PP)
        }), JP)))
      }
    }
    var gJ = RP(3587),
      jJ = RP(115);
    const vJ = [22, 7, 22],
      yJ = [6, 8],
      zJ = .35,
      pJ = 1 / .6,
      xJ = {
        light: 30,
        heavy: 120
      },
      LJ = {
        light: 12,
        heavy: 50
      };
    class HJ {
      constructor(PP) {
        this.store = PP, this.tier = (0, jJ.isMobile)() ? LJ : xJ, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(PP, JP) {
        var RP;
        const AP = performance.now(),
          fP = 0 === this.lastMs ? 0 : Math.min(AP - this.lastMs, 250) / 1e3;
        this.lastMs = AP;
        const sP = this.perS();
        if (sP <= 0 || !PP.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + sP * fP, sP / 4);
        const SP = Math.floor(this.budget);
        if (SP < 1) return;
        this.budget -= SP, this.at[0] = JP[0], this.at[1] = JP[1] + 10, this.at[2] = JP[2];
        const GP = null !== (RP = this.system) && void 0 !== RP ? RP : this.create(PP);
        GP.moveTo(this.at, vJ), GP.emit(SP)
      }
      dispose() {
        var PP;
        null === (PP = this.system) || void 0 === PP || PP.dispose(), this.system = null
      }
      perS() {
        const PP = this.store.round.wire;
        return "round" !== PP[0] ? 0 : "blizzard" === PP[5] || "suddenDeath" === PP[5] ? this.tier.heavy : this.tier.light
      }
      create(PP) {
        return this.system = PP.createParticles({
          texture: "square_particle",
          capacity: Math.ceil(this.tier.heavy * yJ[1]),
          minLifeTime: yJ[0] / pJ,
          maxLifeTime: yJ[1] / pJ,
          minEmitPower: 2 * pJ,
          maxEmitPower: 2 * pJ * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [zJ, -1, zJ],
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
          blendMode: gJ.g.Standard
        }, {
          pos: this.at,
          half: vJ
        }), this.system
      }
    }
    class ZJ {
      constructor(PP) {
        this.api = PP, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(PP, JP, RP) {
        const AP = document.createElement("div");
        AP.className = RP ? "FortsSplat Froze" : "FortsSplat", AP.hidden = !0;
        for (let fP = 0; fP < 8; fP++) {
          const PP = document.createElement("i");
          PP.style.rotate = 45 * fP + "deg", AP.append(PP)
        }
        if (RP) {
          const PP = document.createElement("b");
          PP.textContent = "FROZEN!", AP.append(PP)
        }
        this.root.append(AP), this.splats.push({
          element: AP,
          victimId: PP,
          feet: JP,
          until: performance.now() + (RP ? 800 : 450)
        })
      }
      frame(PP) {
        if (0 === this.splats.length) return;
        const JP = performance.now();
        this.splats = this.splats.filter((RP => {
          var AP;
          if (JP >= RP.until) return RP.element.remove(), !1;
          const fP = null !== (AP = this.api.getPositionView(RP.victimId)) && void 0 !== AP ? AP : RP.feet;
          this.target[0] = fP[0], this.target[1] = fP[1] + 1.1, this.target[2] = fP[2];
          const sP = PP.projectWorldPosToViewport(this.target);
          return (0, AJ.e)(RP.element, !sP), sP && (0, AJ.b)(RP.element, sP.x, sP.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const nJ = function(PP, JP, RP, AP) {
      let {
        localPlayerId: fP
      } = AP;
      const sP = new hP;
      let lP = null,
        wP = null,
        IP = null;
      const gP = new HJ(sP);
      let jP = null,
        vP = null;
      return {
        onCreate: PP => {
          jP = PP, lP = new IJ(PP, fP, sP), wP = new SJ(PP, fP, sP), IP = new ZJ(PP), vP = (0, GP.R)((0, SP.createElement)(UP, {
            store: sP,
            reticle: lP,
            markers: wP
          }))
        },
        onClose: () => {
          var PP, JP, RP, AP;
          null === (PP = vP) || void 0 === PP || PP(), null === (JP = lP) || void 0 === JP || JP.dispose(), lP = null, null === (RP = wP) || void 0 === RP || RP.dispose(), wP = null, null === (AP = IP) || void 0 === AP || AP.dispose(), IP = null, gP.dispose(), jP = null
        },
        onAfterRender: (PP, JP) => {
          var RP, AP, sP;
          null === (RP = lP) || void 0 === RP || RP.frame(), null === (AP = wP) || void 0 === AP || AP.frame(JP), null === (sP = IP) || void 0 === sP || sP.frame(JP), jP && gP.onAfterRender(jP, jP.getPositionView(fP))
        },
        onPlayerClick: PP => {
          var JP;
          PP === fP && (null === (JP = lP) || void 0 === JP || JP.tapped())
        },
        onReceivedMessageFromServer: (PP, JP) => {
          switch (PP) {
            case "fortsRound":
              sP.receiveRound(JP);
              break;
            case "fortsSelf":
              sP.receiveSelf(JP);
              break;
            case "fortsToast":
              sP.receiveToast(JP);
              break;
            case "fortsHit": {
              var RP, AP;
              const PP = JP;
              null === (RP = lP) || void 0 === RP || RP.hit(PP), null === (AP = IP) || void 0 === AP || AP.add(PP[4], [PP[5], PP[6], PP[7]], PP[1]);
              break
            }
            case "fortsFrozenBy":
              sP.receiveFrozenBy(JP);
              break;
            case "fortsMarkers":
              sP.receiveMarkers(JP);
              break;
            case "fortsBoard":
              sP.receiveBoard(JP);
              break;
            case "fortsItem":
              sP.receiveItem(JP);
              break;
            case "fortsRoundEnd":
              sP.receiveRoundEnd(JP)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);