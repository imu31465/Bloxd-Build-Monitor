export const id = 317;
export const ids = [317];
export const modules = {
  43765: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => vQ
    });
    const le = 2.5,
      Me = 1500,
      ae = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Re = je(69),
      ne = je(3916),
      Ye = je(1315),
      re = je.n(Ye),
      oe = je(40440),
      Ke = je(1412),
      ie = je(1765);

    function Ae(ee, Qe) {
      (0, Re.useLayoutEffect)((() => {
        if (!Qe) return;
        const je = document.documentElement.classList;
        return je.add(ee), () => {
          je.remove(ee)
        }
      }), [ee, Qe])
    }
    var we = je(40467),
      fe = je(28);
    const Ne = "fortsRoundChanged",
      Pe = "fortsSelfChanged",
      me = "fortsToastChanged",
      pe = "fortsMarkersChanged",
      ce = "fortsRoundEndChanged",
      ve = "fortsFrozenByChanged",
      Se = "fortsItemChanged",
      he = "fortsBoardChanged";
    class Ge {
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
      receiveRound(ee) {
        let Qe = "round" === ee[0] && "starting" !== ee[5] ? performance.now() + ee[4] : 0;
        const je = this.round.endsAt;
        0 !== Qe && 0 !== je && Math.abs(Qe - je) < 1e3 && (Qe = je), this.round = {
          wire: ee,
          endsAt: Qe
        }, "round" === ee[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), fe.i.iK(Ne, this.round, !0)
      }
      receiveSelf(ee) {
        let [Qe, je, le, Me, ae, Re, ne] = ee;
        const Ye = performance.now(),
          re = this.self.frozenEndsAt > Ye;
        this.self = {
          reloadEndsAt: Ye + Qe,
          reloadMs: Math.max(1, je),
          frozenEndsAt: le > 0 ? Ye + le : 0,
          frozenMs: le > 0 ? re ? this.self.frozenMs : le : 1,
          thawing: Me,
          protectedEndsAt: ae > 0 ? Ye + ae : 0,
          frost: Re,
          frostMax: Math.max(1, ne)
        }, fe.i.iK(Pe, this.self, !0)
      }
      receiveToast(ee) {
        this.toasts = {
          ...this.toasts,
          [ee[0]]: {
            wire: ee,
            key: ++this.toastKey,
            until: performance.now() + ee[4]
          }
        }, fe.i.iK(me, this.toasts, !0)
      }
      receiveMarkers(ee) {
        this.markers = ee, this.markersAt = performance.now(), fe.i.iK(pe, this.markers, !0)
      }
      receiveRoundEnd(ee) {
        const Qe = "roundEnd" === ee[0] ? performance.now() + ee[6] : 0;
        this.roundEnd = {
          wire: ee,
          key: this.roundEnd.key + 1,
          nextAt: Qe
        }, fe.i.iK(ce, this.roundEnd, !0)
      }
      receiveItem(ee) {
        let [Qe, je, le, Me] = ee;
        this.item = {
          item: Qe,
          charges: je,
          endsAt: performance.now() + le,
          ms: Math.max(1, Me)
        }, fe.i.iK(Se, this.item, !0)
      }
      receiveBoard(ee) {
        this.board = ee, fe.i.iK(he, this.board, !0)
      }
      receiveFrozenBy(ee) {
        this.frozenBy = ee, fe.i.iK(ve, this.frozenBy, !0)
      }
    }
    var Fe = je(1515);

    function ge(ee) {
      let {
        className: Qe
      } = ee;
      return (0, Fe.jsx)("svg", {
        className: Qe,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Fe.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ee => (0, Fe.jsxs)("g", {
            transform: `rotate(${ee})`,
            children: [(0, Fe.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Fe.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Fe.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ee)))
        })
      })
    }

    function te(ee) {
      let {
        className: Qe
      } = ee;
      return (0, Fe.jsxs)("svg", {
        className: Qe,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Fe.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Fe.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Fe.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Fe.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Fe.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Fe.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Fe.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function Be(ee) {
      let {
        className: Qe
      } = ee;
      return (0, Fe.jsxs)("svg", {
        className: Qe,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Fe.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Fe.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Fe.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Fe.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function ze(ee) {
      let {
        className: Qe
      } = ee;
      return (0, Fe.jsx)("svg", {
        className: Qe,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Fe.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Le = {
      gift: {
        Icon: Be,
        fill: "Gold"
      },
      crate: {
        Icon: function(ee) {
          let {
            className: Qe
          } = ee;
          return (0, Fe.jsxs)("svg", {
            className: Qe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fe.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Fe.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Fe.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Fe.jsx)("rect", {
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
        Icon: function(ee) {
          let {
            className: Qe
          } = ee;
          return (0, Fe.jsxs)("svg", {
            className: Qe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fe.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Fe.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Fe.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Fe.jsx)("path", {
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
        Icon: function(ee) {
          let {
            className: Qe
          } = ee;
          return (0, Fe.jsxs)("svg", {
            className: Qe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fe.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Fe.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Fe.jsx)("path", {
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
        Icon: function(ee) {
          let {
            className: Qe
          } = ee;
          return (0, Fe.jsxs)("svg", {
            className: Qe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fe.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Fe.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Fe.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Fe.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Fe.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Fe.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Fe.jsx)("circle", {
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
        Icon: function(ee) {
          let {
            className: Qe
          } = ee;
          return (0, Fe.jsxs)("svg", {
            className: Qe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fe.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Fe.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Fe.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Fe.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Fe.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Fe.jsx)("circle", {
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
        Icon: function(ee) {
          let {
            className: Qe
          } = ee;
          return (0, Fe.jsxs)("svg", {
            className: Qe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fe.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Fe.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: ge,
        fill: "Ice"
      },
      snowman: {
        Icon: te,
        fill: "Ice"
      },
      star: {
        Icon: ze,
        fill: "Pine"
      },
      wall: {
        Icon: function(ee) {
          let {
            className: Qe
          } = ee;
          return (0, Fe.jsxs)("svg", {
            className: Qe,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Fe.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Fe.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Te(ee) {
      let {
        icon: Qe,
        className: je
      } = ee;
      if (!Qe || !(Qe in Le)) return null;
      const {
        Icon: le,
        fill: Me
      } = Le[Qe];
      return (0, Fe.jsx)("div", {
        className: `FortsBadge Fill-${Me}${je?` ${je}`:""}`,
        children: (0, Fe.jsx)(le, {})
      })
    }
    var Ue = je(37294);

    function qe(ee) {
      const [Qe, je] = (0, Re.useState)(null);
      return (0, Re.useLayoutEffect)((() => {
        if (!ee) return;
        const Qe = [Ue.g, Ue.j].map((ee => document.querySelector(`.${ee}`))).filter((ee => null !== ee)),
          le = () => {
            const le = ee.getBoundingClientRect();
            let Me = null;
            for (const ee of Qe) {
              const Qe = ee.getBoundingClientRect();
              var ae;
              if (Qe.width > 0 && le.left < Qe.right + Ue.d && le.right > Qe.left - Ue.d) Me = Math.max(null !== (ae = Me) && void 0 !== ae ? ae : 0, Math.ceil(Qe.bottom) + Ue.d / 2)
            }
            je(Me)
          };
        le();
        const Me = new ResizeObserver(le);
        Me.observe(ee);
        for (const ee of Qe) Me.observe(ee);
        return window.addEventListener("resize", le), () => {
          Me.disconnect(), window.removeEventListener("resize", le)
        }
      }), [ee]), Qe
    }
    const Je = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      We = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function Ce(ee) {
      let {
        toast: Qe,
        team: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)(), Me = function(ee) {
        const [, Qe] = (0, Re.useState)(0);
        return (0, Re.useEffect)((() => {
          const je = ee ? ee.until - performance.now() : 0;
          if (je <= 0) return;
          const le = window.setTimeout((() => {
            Qe((ee => ee + 1))
          }), je);
          return () => {
            window.clearTimeout(le)
          }
        }), [ee]), null !== ee && ee.until > performance.now()
      }(Qe), [ae, ne] = (0, Re.useState)(null), Ye = qe(ae), oe = Boolean(Me && Qe);
      return Ae("FortsStateIntro", oe), oe && Qe ? (0, Fe.jsxs)("div", {
        ref: ne,
        className: re()("FortsIntro", `Team-${je}`),
        style: null === Ye ? void 0 : {
          top: Ye
        },
        children: [Qe.wire[1] && (0, Fe.jsx)("div", {
          className: "FortsIntroMap",
          children: Qe.wire[1]
        }), (0, Fe.jsx)("div", {
          className: "FortsIntroLead",
          children: le("snowballFortsHud:youreOn")
        }), (0, Fe.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === je ? (0, Fe.jsx)(ge, {
            className: "FortsIntroCrest"
          }) : (0, Fe.jsx)(te, {
            className: "FortsIntroCrest"
          }), le(Xe[je])]
        }), (0, Fe.jsx)("div", {
          className: "FortsIntroGoal",
          children: Qe.wire[2]
        }), (0, Fe.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Fe.jsx)(ye, {
            icon: "snowflake",
            text: le("snowballFortsHud:stepThrow")
          }), (0, Fe.jsx)(ye, {
            icon: "wall",
            text: le("snowballFortsHud:stepBuild")
          }), (0, Fe.jsx)(ye, {
            icon: "snowman",
            text: le("snowballFortsHud:stepThaw")
          })]
        })]
      }, Qe.key) : null
    }

    function ye(ee) {
      let {
        icon: Qe,
        text: je
      } = ee;
      return (0, Fe.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Fe.jsx)(Te, {
          icon: Qe,
          className: "FortsStepBadge"
        }), (0, Fe.jsx)("span", {
          children: je
        })]
      })
    }
    const Ie = (0, Re.memo)((function(ee) {
      let {
        store: Qe
      } = ee;
      const {
        t: je
      } = (0, Ke.F)(), le = (0, ie.f)(ce, Qe.roundEnd), Me = Math.max(0, Math.ceil((0, we.f)(le.nextAt))), ae = "roundEnd" === le.wire[0];
      if (Ae("FortsStateRoundOver", ae), !ae) return null;
      const [, Re, ne, Ye, oe, fe, , Ne] = le.wire;
      return (0, Fe.jsxs)("div", {
        className: re()("FortsRoundEnd", `Result-${Re}`, ne && `Winner-${ne}`),
        children: [(0, Fe.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, Fe.jsx)("div", {
            className: "FortsRibbon",
            children: (0, Fe.jsx)("span", {
              children: je(Je[Re])
            })
          })
        }), ne && (0, Fe.jsx)("div", {
          className: "FortsRoundEndSub",
          children: je("snowballFortsHud:teamWins", {
            team: je(Xe[ne])
          })
        }), (0, Fe.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, Fe.jsx)(ge, {
            className: "FortsRoundEndCrest Ice"
          }), (0, Fe.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, Fe.jsx)("i", {
              style: {
                width: Ye / oe * 100 + "%"
              }
            }), (0, Fe.jsx)("b", {
              style: {
                left: Ye / oe * 100 + "%"
              }
            })]
          }), (0, Fe.jsx)(te, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), fe.length > 0 && (0, Fe.jsx)("div", {
          className: "FortsAwards",
          children: fe.map((ee => {
            let [Qe, le, Me, ae] = ee;
            return (0, Fe.jsxs)("div", {
              className: re()("FortsAward", `Team-${ae}`),
              children: [(0, Fe.jsx)("div", {
                className: "FortsAwardTitle",
                children: je(We[Qe].title)
              }), (0, Fe.jsx)("div", {
                className: re()("FortsAwardName", {
                  Long: le.length > 14
                }),
                children: le
              }), (0, Fe.jsx)("div", {
                className: "FortsAwardValue",
                children: je(We[Qe].count, {
                  count: Me
                })
              })]
            }, Qe)
          }))
        }), (0, Fe.jsxs)("div", {
          className: "FortsNextRound",
          children: [je("snowballFortsHud:nextRound", {
            seconds: Me
          }), Ne && (0, Fe.jsx)("b", {
            children: je("snowballFortsHud:nextMap", {
              map: Ne
            })
          })]
        })]
      }, le.key)
    }));

    function He(ee) {
      let {
        store: Qe
      } = ee;
      const {
        t: je
      } = (0, Ke.F)(), [le, Me] = (0, ie.f)(he, Qe.board);
      return le || 0 !== Me.length ? (0, Fe.jsxs)("div", {
        className: "FortsStarBoard",
        children: [le && (0, Fe.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [je("snowballFortsHud:nextMapLabel"), (0, Fe.jsx)("b", {
            children: le
          })]
        }), Me.length > 0 && (0, Fe.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Fe.jsx)(ze, {
            className: "FortsStarBoardIcon"
          }), je("snowballFortsHud:starBoard")]
        }), Me.map(((ee, Qe) => {
          let [je, le] = ee;
          return (0, Fe.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Fe.jsx)("b", {
              children: Qe + 1
            }), (0, Fe.jsx)("span", {
              children: je
            }), (0, Fe.jsxs)("em", {
              children: ["\u2b50 ", le]
            })]
          }, je)
        })), Me.length > 0 && (0, Fe.jsx)("div", {
          className: "FortsStarBoardHint",
          children: je("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const se = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      be = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function de(ee) {
      let {
        store: Qe
      } = ee;
      const {
        t: je
      } = (0, Ke.F)(), le = (0, ie.f)(Se, Qe.item), Me = (0, we.f)(le.endsAt);
      if (!le.item || Me <= 0) return null;
      const Re = ae[le.item];
      return (0, Fe.jsxs)("div", {
        className: re()("FortsItemChip", `Item-${le.item}`),
        children: [(0, Fe.jsx)(Te, {
          icon: le.item,
          className: "FortsItemBadge"
        }), (0, Fe.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Fe.jsxs)("div", {
            className: "FortsItemName",
            children: [je(se[le.item]), Re > 0 && (0, Fe.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Re
              }, ((ee, Qe) => (0, Fe.jsx)("i", {
                className: re()({
                  Spent: Qe >= le.charges
                })
              }, Qe)))
            })]
          }), (0, Fe.jsx)("div", {
            className: "FortsItemHint",
            children: je(be[le.item])
          }), (0, Fe.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Fe.jsx)("i", {
              style: {
                animationDuration: `${le.ms}ms`,
                animationDelay: `${Math.round(1e3*Me-le.ms)}ms`
              }
            })
          })]
        })]
      }, `${le.item}${le.endsAt}`)
    }
    const ke = (0, Re.forwardRef)((function(ee, Qe) {
        let {
          item: je
        } = ee;
        const {
          t: le
        } = (0, Ke.F)(), {
          Icon: Me,
          fill: ae
        } = Le[je && je in Le ? je : "crate"];
        return (0, Fe.jsxs)("div", {
          ref: Qe,
          className: "FortsMarker Kind-crate",
          children: [(0, Fe.jsx)("div", {
            className: `FortsCrateBadge Fill-${ae}`,
            children: (0, Fe.jsx)(Me, {
              className: "FortsMarkerIcon"
            })
          }), (0, Fe.jsx)("span", {
            children: le(je && je in se ? se[je] : "snowballFortsHud:grab")
          })]
        })
      })),
      Oe = 2 * Math.PI * 15,
      Xe = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function xe(ee) {
      let {
        store: Qe,
        reticle: je,
        markers: le
      } = ee;
      const Me = (0, ie.f)(Ne, Qe.round),
        ae = (0, ie.f)(Pe, Qe.self),
        Re = (0, ie.f)(me, Qe.toasts),
        ne = (0, ie.f)(pe, Qe.markers),
        Ye = (0, ie.f)(ve, Qe.frozenBy),
        re = "roundEnd" === (0, ie.f)(ce, Qe.roundEnd).wire[0],
        Ke = "round" === Me.wire[0] ? Me.wire[1] : null;
      return (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)(eQ, {
          wire: ne,
          markers: le
        }), (0, Fe.jsx)(De, {
          self: ae,
          frozenByName: Ye[0],
          markers: le
        }), !re && (0, Fe.jsx)(Ee, {
          round: Me,
          markers: le
        }), (0, Fe.jsx)(ue, {
          reticle: je
        }), (0, Fe.jsx)(Ze, {
          self: ae
        }), (0, Fe.jsx)(jQ, {
          toast: Re.big,
          className: "FortsBig"
        }), Ke && (0, Fe.jsx)(Ce, {
          toast: Re.intro,
          team: Ke
        }), (0, Fe.jsx)(Ie, {
          store: Qe
        }), !Ke && !re && (0, Fe.jsx)(He, {
          store: Qe
        }), (0, Fe.jsxs)(oe.e, {
          children: [(0, Fe.jsx)(de, {
            store: Qe
          }), (0, Fe.jsx)(jQ, {
            toast: Re.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Ee = (0, Re.memo)((function(ee) {
      let {
        round: Qe,
        markers: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)(), [Me, ae] = (0, Re.useState)(null), ne = qe(Me), Ye = "round" === Qe.wire[0] ? Qe.wire[5] : null;
      if ((0, Re.useLayoutEffect)((() => {
          if (!Me) return;
          const ee = Me.querySelector(".FortsClock"),
            Qe = () => {
              je.setTopBarBottom((null !== ee && void 0 !== ee ? ee : Me).getBoundingClientRect().bottom), je.refreshRootFont()
            };
          Qe();
          const le = new ResizeObserver(Qe);
          return le.observe(Me), ee && le.observe(ee), () => {
            le.disconnect(), je.setTopBarBottom(0)
          }
        }), [Me, ne, Ye, je]), "round" !== Qe.wire[0]) return null;
      const [, oe, ie, Ae, , we] = Qe.wire, fe = ie / Ae * 100;
      return (0, Fe.jsxs)("div", {
        ref: ae,
        className: re()("FortsTopBar", `You-${oe}`, `Phase-${we}`),
        style: null === ne ? void 0 : {
          top: ne
        },
        children: [(0, Fe.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Fe.jsx)(ge, {
            className: "FortsCrestIcon"
          }), (0, Fe.jsx)("span", {
            children: le("snowballFortsHud:ice")
          }), "Ice" === oe && (0, Fe.jsx)("em", {
            children: le("snowballFortsHud:you")
          })]
        }), (0, Fe.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Fe.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${fe}%`
            }
          }), (0, Fe.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${fe}%`
            }
          }, ie)]
        }), (0, Fe.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Fe.jsx)(te, {
            className: "FortsCrestIcon"
          }), (0, Fe.jsx)("span", {
            children: le("snowballFortsHud:snow")
          }), "Snow" === oe && (0, Fe.jsx)("em", {
            children: le("snowballFortsHud:you")
          })]
        }), (0, Fe.jsx)(Ve, {
          round: Qe
        })]
      })
    }));

    function Ve(ee) {
      let {
        round: Qe
      } = ee;
      const {
        t: je
      } = (0, Ke.F)(), le = Math.max(0, Math.ceil((0, we.f)(Qe.endsAt)));
      if ("round" !== Qe.wire[0]) return null;
      const Me = Qe.wire[5],
        ae = "starting" === Me ? Math.ceil(Qe.wire[4] / 1e3) : le;
      return (0, Fe.jsxs)("div", {
        className: re()("FortsClock", {
          Urgent: "starting" !== Me && le <= 10
        }),
        children: ["blizzard" === Me && (0, Fe.jsx)("span", {
          className: "FortsClockTag",
          children: je("snowballFortsHud:blizzard")
        }), "suddenDeath" === Me && (0, Fe.jsx)("span", {
          className: "FortsClockTag",
          children: je("snowballFortsHud:suddenDeath")
        }), (0, Fe.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(ae / 60), ":", String(ae % 60).padStart(2, "0")]
        })]
      })
    }
    const ue = (0, Re.memo)((function(ee) {
      let {
        reticle: Qe
      } = ee;
      return (0, Fe.jsxs)("div", {
        className: "FortsReticle",
        ref: Qe.bindElement,
        children: [(0, Fe.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Fe.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Fe.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Oe
            }
          }), (0, Fe.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Fe.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Fe.jsx)(ge, {
          className: "FortsReticleHit"
        }), (0, Fe.jsx)("div", {
          className: "FortsReticleFrost",
          ref: Qe.bindFrost
        })]
      })
    }));

    function Ze(ee) {
      let {
        self: Qe
      } = ee;
      const {
        frost: je,
        frostMax: le,
        frozenEndsAt: Me
      } = Qe;
      return je <= 0 || 0 !== Me ? null : (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: je / le
          }
        }), (0, Fe.jsx)("div", {
          className: re()("FortsFrostBar", {
            Danger: je >= le - 1
          }),
          children: Array.from({
            length: le
          }, ((ee, Qe) => (0, Fe.jsx)("span", {
            className: re()({
              Filled: Qe < je
            })
          }, Qe)))
        })]
      })
    }

    function De(ee) {
      let {
        self: Qe,
        frozenByName: je,
        markers: le
      } = ee;
      const {
        t: Me
      } = (0, Ke.F)(), ae = (0, we.f)(Qe.frozenEndsAt), Re = 0 !== Qe.frozenEndsAt && ae > 0, ne = (0, we.f)(Qe.protectedEndsAt) > 0 && 0 !== Qe.protectedEndsAt;
      return Ae("FortsStateFrozen", Re), Re ? (0, Fe.jsxs)("div", {
        className: re()("FortsFrozen", {
          Thawing: Qe.thawing
        }),
        children: [(0, Fe.jsx)("div", {
          className: "FortsFrost"
        }), (0, Fe.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Fe.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Fe.jsx)(ge, {
              className: "FortsFrozenIcon"
            }), Me("snowballFortsHud:frozen")]
          }), je && (0, Fe.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Fe.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: le.bindArrow,
              children: "\u25b2"
            }), Me("snowballFortsHud:frozenBy", {
              name: je
            })]
          }), (0, Fe.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Fe.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Fe.jsx)("i", {
                style: {
                  animationDuration: `${Qe.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*ae-Qe.frozenMs)}ms`
                }
              }, Qe.frozenEndsAt)
            }), (0, Fe.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(ae)
            })]
          }), (0, Fe.jsx)("div", {
            className: "FortsFrozenHint",
            children: Qe.thawing ? Me("snowballFortsHud:thawing") : Me("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : ne ? (0, Fe.jsx)("div", {
        className: "FortsSafe",
        children: Me("snowballFortsHud:safe")
      }) : null
    }
    const eQ = (0, Re.memo)((function(ee) {
        let {
          wire: Qe,
          markers: je
        } = ee;
        const {
          t: le
        } = (0, Ke.F)();
        return (0, Fe.jsxs)("div", {
          ref: je.bindRoot,
          className: "FortsMarkers",
          children: [(0, Fe.jsxs)("div", {
            ref: je.bindThawBar,
            className: "FortsThawBar",
            children: [(0, Fe.jsx)("span", {
              children: le("snowballFortsHud:thawingFriend")
            }), (0, Fe.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, Fe.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, Fe.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, Fe.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: Qe.map(((ee, Qe) => {
              let [le] = ee;
              return "frozenFriend" === le ? (0, Fe.jsxs)("g", {
                ref: je.bindRing(Qe),
                children: [(0, Fe.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, Fe.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${le}${Qe}`) : null
            }))
          }), Qe.map(((ee, Qe) => {
            let [Me, , , , ae, , Re] = ee;
            return "streak" === Me ? (0, Fe.jsxs)("div", {
              ref: je.bindMarker(Qe),
              className: "FortsMarker Kind-streak",
              children: [(0, Fe.jsx)(ze, {
                className: "FortsMarkerIcon"
              }), (0, Fe.jsx)("span", {
                children: le("snowballFortsHud:streak", {
                  count: ae
                })
              })]
            }, `${Me}${Qe}`) : "crate" === Me ? (0, Fe.jsx)(ke, {
              ref: je.bindMarker(Qe),
              item: null !== Re && void 0 !== Re ? Re : ""
            }, `${Me}${Qe}`) : "present" === Me ? (0, Fe.jsxs)("div", {
              ref: je.bindMarker(Qe),
              className: "FortsMarker Kind-present",
              children: [(0, Fe.jsx)(Be, {
                className: "FortsMarkerIcon"
              }), (0, Fe.jsx)("span", {
                children: le("snowballFortsHud:grab")
              })]
            }, `${Me}${Qe}`) : (0, Fe.jsxs)("div", {
              ref: je.bindMarker(Qe),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, Fe.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, Fe.jsx)(ge, {
                  className: "FortsMarkerIcon"
                }), (0, Fe.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, Fe.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, Fe.jsx)("span", {
                className: "FortsThawOut",
                children: le("snowballFortsHud:thaw")
              }), (0, Fe.jsx)("span", {
                className: "FortsThawBlocked",
                children: le("snowballFortsHud:thawBlocked")
              }), (0, Fe.jsxs)("span", {
                className: "FortsThawIn",
                children: [le("snowballFortsHud:thawStay"), " ", (0, Fe.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${Me}${Qe}`)
          }))]
        })
      })),
      QQ = 180;

    function jQ(ee) {
      let {
        toast: Qe,
        className: je
      } = ee;
      const le = function(ee) {
        const [, Qe] = (0, Re.useState)(0);
        (0, Re.useEffect)((() => {
          if (!ee) return;
          const je = [ee.until, ee.until + QQ].map((ee => window.setTimeout((() => {
            Qe((ee => ee + 1))
          }), Math.max(0, ee - performance.now()))));
          return () => {
            for (const ee of je) window.clearTimeout(ee)
          }
        }), [ee]);
        const je = performance.now();
        if (!ee || je >= ee.until + QQ) return "hidden";
        return je >= ee.until ? "leaving" : "shown"
      }(Qe);
      if ("hidden" === le || !Qe) return null;
      const [, Me, ae, ne, , Ye] = Qe.wire, oe = (0, Fe.jsxs)("div", {
        className: re()(je, `Tone-${ne}`, {
          Leaving: "leaving" === le,
          HasIcon: !!Ye
        }),
        children: [(0, Fe.jsx)(Te, {
          icon: Ye,
          className: `${je}Badge`
        }), (0, Fe.jsxs)("div", {
          className: `${je}Text`,
          children: [(0, Fe.jsx)("div", {
            className: `${je}Title`,
            children: Me
          }), ae && (0, Fe.jsx)("div", {
            className: `${je}Detail`,
            children: ae
          })]
        })]
      }, Qe.key);
      return "FortsPlate" === je ? (0, Fe.jsx)("div", {
        className: re()("FortsPlateWrap", {
          Leaving: "leaving" === le
        }),
        children: oe
      }, Qe.key) : oe
    }
    var lQ = je(42391),
      MQ = je(42460);
    const aQ = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class RQ {
      constructor(ee, Qe, je) {
        this.api = ee, this.localPlayerId = Qe, this.store = je, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = nQ(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ee => {
          this.bar = ee ? {
            root: ee,
            fill: ee.querySelector(".FortsThawBarFill"),
            seconds: ee.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ee => {
          this.root = ee, this.shownSelfFrozen = !1
        }, this.bindArrow = ee => {
          this.arrow = ee, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.kS = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = nQ()
        }, window.addEventListener("resize", this.kS)
      }
      bindMarker(ee) {
        let Qe = this.refs.get(ee);
        return Qe || (Qe = Qe => {
          this.shownFlags.delete(ee), this.shownEdgeDeg.delete(ee), Qe ? this.markers.set(ee, {
            marker: Qe,
            meter: Qe.querySelector(".FortsThawMeterFill"),
            seconds: Qe.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ee)
        }, this.refs.set(ee, Qe)), Qe
      }
      bindRing(ee) {
        let Qe = this.ringRefs.get(ee);
        return Qe || (Qe = Qe => {
          Qe ? this.rings.set(ee, {
            group: Qe,
            paths: [...Qe.querySelectorAll("path")]
          }) : this.rings.delete(ee)
        }, this.ringRefs.set(ee, Qe)), Qe
      }
      setTopBarBottom(ee) {
        this.topBarBottom = ee
      }
      refreshRootFont() {
        this.rootFontPx = nQ()
      }
      frame(ee) {
        const Qe = (50 - ee.screenBandPct.y) / 100 * this.viewport.height,
          je = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Qe
          },
          Me = this.api.checkValid(this.localPlayerId) ? this.api.nG(this.localPlayerId) : null,
          ae = performance.now(),
          Re = this.store.self.frozenEndsAt > ae;
        this.root && Re !== this.shownSelfFrozen && (this.shownSelfFrozen = Re, this.root.classList.toggle("SelfFrozen", Re)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ee => {
          let [Qe] = ee;
          return "frozenFriend" === Qe
        })).length));
        let ne = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Ye = (this.touch ? 3 : 2.5) * this.rootFontPx,
          re = this.store.markers.map(((ee, Qe) => Qe)).sort(((ee, Qe) => {
            var je, le;
            return (null !== (je = aQ[this.store.markers[ee][0]]) && void 0 !== je ? je : 9) - (null !== (le = aQ[this.store.markers[Qe][0]]) && void 0 !== le ? le : 9)
          }));
        for (const oe of re) {
          const [Qe, re, Ke, ie, Ae, we] = this.store.markers[oe], fe = this.markers.get(oe);
          if (!fe) continue;
          this.target[0] = re, this.target[1] = Ke + 3.3, this.target[2] = ie;
          const Ne = ee.projectWorldPosToViewport(this.target),
            Pe = null !== Ne && void 0 !== Ne ? Ne : ee.projectWorldPosToScreenPos(this.target),
            me = (0, MQ.b)({
              x: Pe.x,
              y: Pe.y,
              text: Ne
            }, je, this.viewport),
            pe = !Ne || me.x !== Pe.x || me.y !== Pe.y;
          if (pe && this.touch && me.y > 55 && (me.x = Math.min(me.x, 78)), pe) {
            this.spreadOnEdge(me);
            const ee = Math.round(180 * Math.atan2((me.y - 50) / 100 * this.viewport.height, (me.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(oe) !== ee && (this.shownEdgeDeg.set(oe, ee), fe.marker.style.setProperty("--edgeDeg", 5 * ee + "deg"))
          }
          pe || this.spreadOnScreen(me);
          const ce = !pe && Math.hypot((me.x - 50) / 100 * this.viewport.width, (me.y - 50) / 100 * this.viewport.height) < Ye;
          if (this.showFlags(oe, fe.marker, pe, ce), (0, lQ.b)(fe.marker, Math.round(100 * me.x) / 100, Math.round(100 * me.y) / 100), "frozenFriend" === Qe) {
            const Qe = Me && !Re ? Math.hypot(Me[0] - re, Me[2] - ie) : 1 / 0,
              je = this.runThaw(oe, fe, Qe <= le, Ae, we, ae);
            Qe <= le && (ne = Math.max(ne, je)), this.drawRing(oe, ee, re, Ke, ie, Qe)
          }
        }
        this.showBar(ne), this.turnArrow(ee.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.kS), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ee, Qe, je, le, ae, Re) {
        let ne = this.thaw.get(ee);
        ne || (ne = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ee, ne)), je && !ne.inRange && (ne.enteredAt = Re);
        let Ye = 0;
        var re;
        (ae && (Ye = le + (Re - this.store.markersAt) / Me * 100), je && (Ye = Math.max(Ye, (Re - ne.enteredAt) / Me * 100)), Ye = je || ae ? Math.min(100, Math.max(Ye, ne.shownPct)) : 0, je !== ne.inRange && (ne.inRange = je, Qe.marker.classList.toggle("InRange", je)), Math.round(Ye) !== Math.round(ne.shownPct)) && (null === (re = Qe.meter) || void 0 === re || re.style.setProperty("stroke-dashoffset", String(100 - Math.round(Ye))));
        ne.shownPct = Ye;
        const oe = YQ(Ye);
        return Qe.seconds && oe !== ne.seconds && (ne.seconds = oe, Qe.seconds.textContent = oe), Ye
      }
      showFlags(ee, Qe, je, le) {
        const Me = (je ? 1 : 0) | (le ? 2 : 0);
        this.shownFlags.get(ee) === Me && this.shownMarkerEls.get(ee) === Qe || (this.shownFlags.set(ee, Me), this.shownMarkerEls.set(ee, Qe), Qe.classList.toggle("AtEdge", je), Qe.classList.toggle("NearCentre", le))
      }
      spreadOnScreen(ee) {
        const {
          width: Qe,
          height: je
        } = this.viewport;
        for (let le = 0; le < 4; le++) {
          const le = this.screenPlaced.find((le => Math.hypot((le.x - ee.x) / 100 * Qe, (le.y - ee.y) / 100 * je) < 52));
          if (!le) break;
          const Me = ee.x >= le.x ? 1 : -1;
          ee.x = Math.max(2, Math.min(98, le.x + Me * (60 / Qe) * 100))
        }
        this.screenPlaced.push({
          x: ee.x,
          y: ee.y
        })
      }
      spreadOnEdge(ee) {
        const {
          width: Qe,
          height: je
        } = this.viewport, le = Math.abs(ee.x - 50) / 100 >= Math.abs(ee.y - 50) / 100 - .001 && (ee.x < 10 || ee.x > 90);
        for (let Me = 0; Me < 6; Me++) {
          if (!this.edgePlaced.some((le => Math.hypot((le.x - ee.x) / 100 * Qe, (le.y - ee.y) / 100 * je) < 48))) break;
          le ? ee.y = Math.min(90, ee.y + 48 / je * 100) : ee.x = Math.min(90, ee.x + 48 / Qe * 100)
        }
        this.edgePlaced.push({
          x: ee.x,
          y: ee.y
        })
      }
      showBar(ee) {
        var Qe;
        if (!this.bar) return;
        const je = Math.round(ee);
        if (je === this.barShownPct) return;
        const le = je >= 0;
        if (le !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", le), this.barShownPct = je, je < 0) return;
        null === (Qe = this.bar.fill) || void 0 === Qe || Qe.style.setProperty("transform", `scaleX(${je/100})`);
        const Me = YQ(ee);
        this.bar.seconds && Me !== this.barSeconds && (this.barSeconds = Me, this.bar.seconds.textContent = Me)
      }
      keepThawFor(ee) {
        ee !== this.shownCount && (this.shownCount = ee, this.thaw.clear())
      }
      drawRing(ee, Qe, je, Me, ae, Re) {
        var ne;
        const Ye = this.rings.get(ee);
        if (!Ye) return;
        const re = Re <= le;
        Ye.group.classList.contains("InRange") !== re && Ye.group.classList.toggle("InRange", re);
        let oe = "";
        if (Re <= 24) {
          let ee = !1;
          for (let Re = 0; Re <= 40; Re++) {
            const ne = Re / 40 * Math.PI * 2;
            this.target[0] = je + Math.cos(ne) * le, this.target[1] = Me + .06, this.target[2] = ae + Math.sin(ne) * le;
            const Ye = Qe.projectWorldPosToViewport(this.target);
            Ye ? (oe += `${ee?"L":"M"}${Ye.x.toFixed(2)} ${Ye.y.toFixed(2)}`, ee = !0) : ee = !1
          }
        }
        if ((null === (ne = Ye.paths[0]) || void 0 === ne ? void 0 : ne.getAttribute("d")) !== oe)
          for (const le of Ye.paths) le.setAttribute("d", oe)
      }
      turnArrow(ee) {
        const [Qe, je, le] = this.store.frozenBy;
        if (!this.arrow || !Qe || !this.api.checkValid(this.localPlayerId)) return;
        const Me = this.api.nG(this.localPlayerId),
          ae = Math.round(180 * (Math.atan2(je - Me[0], le - Me[2]) - ee) / Math.PI);
        ae !== this.shownArrowDeg && (this.shownArrowDeg = ae, this.arrow.style.transform = `rotate(${ae}deg)`)
      }
    }
    const nQ = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      YQ = ee => `${Math.max(0,(100-ee)/100*1.5).toFixed(1)}s`,
      rQ = "FortsHudActive";
    class oQ {
      constructor(ee, Qe, je) {
        this.api = ee, this.localPlayerId = Qe, this.store = je, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ee => {
          this.element = ee, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = ee => {
          this.frostElement = ee
        }, document.body.classList.add(rQ)
      }
      frame() {
        const ee = this.element;
        if (!ee) return;
        const Qe = performance.now(),
          {
            reloadEndsAt: je,
            reloadMs: le,
            frozenEndsAt: Me
          } = this.store.self,
          ae = Me > Qe,
          Re = Math.max(0, je - Qe),
          ne = Math.round(48 * (1 - Math.min(1, Re / le))) / 48;
        ne !== this.shownFill && (this.shownFill = ne, ee.style.setProperty("--fortsReload", String(ne)));
        const Ye = 0 === Re;
        Ye !== this.shownReady && (Ye && !1 === this.shownReady && !ae && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Ye, ee.classList.toggle("Ready", Ye)), ae !== this.shownFrozen && (this.shownFrozen = ae, ee.classList.toggle("Frozen", ae))
      }
      hit(ee) {
        let [, Qe, je, le] = ee;
        if (this.flash("Chip", 250), Qe) return this.flash("Hit", 450), void this.showTargetFrost(le, le);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * je), this.showTargetFrost(je, le)
      }
      showTargetFrost(ee, Qe) {
        const je = this.frostElement;
        je && (je.replaceChildren(...Array.from({
          length: Qe
        }, ((Qe, je) => {
          const le = document.createElement("span");
          return le.className = je < ee ? "Filled" : "", le
        }))), je.classList.toggle("Full", ee >= Qe), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: ee,
          frozenEndsAt: Qe
        } = this.store.self, je = performance.now();
        ee <= je || Qe > je || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const ee of this.timers.values()) window.clearTimeout(ee);
        document.body.classList.remove(rQ), this.element = null
      }
      flash(ee, Qe) {
        const je = this.element;
        je && (je.classList.remove(ee), je.offsetWidth, je.classList.add(ee), window.clearTimeout(this.timers.get(ee)), this.timers.set(ee, window.setTimeout((() => {
          je.classList.remove(ee)
        }), Qe)))
      }
    }
    var KQ = je(3600),
      iQ = je(117);
    const AQ = [22, 7, 22],
      wQ = [6, 8],
      fQ = .35,
      NQ = 1 / .6,
      PQ = {
        light: 30,
        heavy: 120
      },
      mQ = {
        light: 12,
        heavy: 50
      };
    class pQ {
      constructor(ee) {
        this.store = ee, this.tier = (0, iQ.isMobile)() ? mQ : PQ, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(ee, Qe) {
        var je;
        const le = performance.now(),
          Me = 0 === this.lastMs ? 0 : Math.min(le - this.lastMs, 250) / 1e3;
        this.lastMs = le;
        const ae = this.perS();
        if (ae <= 0 || !ee.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + ae * Me, ae / 4);
        const Re = Math.floor(this.budget);
        if (Re < 1) return;
        this.budget -= Re, this.at[0] = Qe[0], this.at[1] = Qe[1] + 10, this.at[2] = Qe[2];
        const ne = null !== (je = this.system) && void 0 !== je ? je : this.create(ee);
        ne.moveTo(this.at, AQ), ne.emit(Re)
      }
      dispose() {
        var ee;
        null === (ee = this.system) || void 0 === ee || ee.dispose(), this.system = null
      }
      perS() {
        const ee = this.store.round.wire;
        return "round" !== ee[0] ? 0 : "blizzard" === ee[5] || "suddenDeath" === ee[5] ? this.tier.heavy : this.tier.light
      }
      create(ee) {
        return this.system = ee.createParticles({
          texture: "square_particle",
          capacity: Math.ceil(this.tier.heavy * wQ[1]),
          minLifeTime: wQ[0] / NQ,
          maxLifeTime: wQ[1] / NQ,
          minEmitPower: 2 * NQ,
          maxEmitPower: 2 * NQ * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [fQ, -1, fQ],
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
          blendMode: KQ.e.Standard
        }, {
          pos: this.at,
          half: AQ
        }), this.system
      }
    }
    class cQ {
      constructor(ee) {
        this.api = ee, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ee, Qe, je) {
        const le = document.createElement("div");
        le.className = je ? "FortsSplat Froze" : "FortsSplat", le.hidden = !0;
        for (let Me = 0; Me < 8; Me++) {
          const ee = document.createElement("i");
          ee.style.rotate = 45 * Me + "deg", le.append(ee)
        }
        if (je) {
          const ee = document.createElement("b");
          ee.textContent = "FROZEN!", le.append(ee)
        }
        this.root.append(le), this.splats.push({
          element: le,
          victimId: ee,
          feet: Qe,
          until: performance.now() + (je ? 800 : 450)
        })
      }
      frame(ee) {
        if (0 === this.splats.length) return;
        const Qe = performance.now();
        this.splats = this.splats.filter((je => {
          var le;
          if (Qe >= je.until) return je.element.remove(), !1;
          const Me = null !== (le = this.api.getPositionView(je.victimId)) && void 0 !== le ? le : je.feet;
          this.target[0] = Me[0], this.target[1] = Me[1] + 1.1, this.target[2] = Me[2];
          const ae = ee.projectWorldPosToViewport(this.target);
          return (0, lQ.e)(je.element, !ae), ae && (0, lQ.b)(je.element, ae.x, ae.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const vQ = function(ee, Qe, je, le) {
      let {
        localPlayerId: Me
      } = le;
      const ae = new Ge;
      let Ye = null,
        re = null,
        oe = null;
      const Ke = new pQ(ae);
      let ie = null,
        Ae = null;
      return {
        onCreate: ee => {
          ie = ee, Ye = new oQ(ee, Me, ae), re = new RQ(ee, Me, ae), oe = new cQ(ee), Ae = (0, ne.T)((0, Re.createElement)(xe, {
            store: ae,
            reticle: Ye,
            markers: re
          }))
        },
        onClose: () => {
          var ee, Qe, je, le;
          null === (ee = Ae) || void 0 === ee || ee(), null === (Qe = Ye) || void 0 === Qe || Qe.dispose(), Ye = null, null === (je = re) || void 0 === je || je.dispose(), re = null, null === (le = oe) || void 0 === le || le.dispose(), oe = null, Ke.dispose(), ie = null
        },
        onAfterRender: (ee, Qe) => {
          var je, le, ae;
          null === (je = Ye) || void 0 === je || je.frame(), null === (le = re) || void 0 === le || le.frame(Qe), null === (ae = oe) || void 0 === ae || ae.frame(Qe), ie && Ke.onAfterRender(ie, ie.getPositionView(Me))
        },
        onPlayerClick: ee => {
          var Qe;
          ee === Me && (null === (Qe = Ye) || void 0 === Qe || Qe.tapped())
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          switch (ee) {
            case "fortsRound":
              ae.receiveRound(Qe);
              break;
            case "fortsSelf":
              ae.receiveSelf(Qe);
              break;
            case "fortsToast":
              ae.receiveToast(Qe);
              break;
            case "fortsHit": {
              var je, le;
              const ee = Qe;
              null === (je = Ye) || void 0 === je || je.hit(ee), null === (le = oe) || void 0 === le || le.add(ee[4], [ee[5], ee[6], ee[7]], ee[1]);
              break
            }
            case "fortsFrozenBy":
              ae.receiveFrozenBy(Qe);
              break;
            case "fortsMarkers":
              ae.receiveMarkers(Qe);
              break;
            case "fortsBoard":
              ae.receiveBoard(Qe);
              break;
            case "fortsItem":
              ae.receiveItem(Qe);
              break;
            case "fortsRoundEnd":
              ae.receiveRoundEnd(Qe)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);