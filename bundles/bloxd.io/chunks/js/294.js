export const id = 294;
export const ids = [294];
export const modules = {
  42315: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => rM
    });
    const Be = 2.5,
      fe = 1500,
      Ee = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Ne = Pe(59),
      Qe = Pe(3547),
      Fe = Pe(1251),
      ge = Pe.n(Fe),
      Ue = Pe(39134),
      Ke = Pe(1355),
      ke = Pe(1697);

    function ie(ee, Me) {
      (0, Ne.useLayoutEffect)((() => {
        if (!Me) return;
        const Pe = document.documentElement.classList;
        return Pe.add(ee), () => {
          Pe.remove(ee)
        }
      }), [ee, Me])
    }
    var de = Pe(39165),
      me = Pe(26);
    const Oe = "fortsRoundChanged",
      Re = "fortsSelfChanged",
      ue = "fortsToastChanged",
      Ze = "fortsMarkersChanged",
      Se = "fortsRoundEndChanged",
      re = "fortsFrozenByChanged",
      Ie = "fortsItemChanged",
      De = "fortsBoardChanged";
    class be {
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
        let Me = "round" === ee[0] && "starting" !== ee[5] ? performance.now() + ee[4] : 0;
        const Pe = this.round.endsAt;
        0 !== Me && 0 !== Pe && Math.abs(Me - Pe) < 1e3 && (Me = Pe), this.round = {
          wire: ee,
          endsAt: Me
        }, "round" === ee[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), me.i.cU(Oe, this.round, !0)
      }
      receiveSelf(ee) {
        let [Me, Pe, Be, fe, Ee, Ne, Qe] = ee;
        const Fe = performance.now(),
          ge = this.self.frozenEndsAt > Fe;
        this.self = {
          reloadEndsAt: Fe + Me,
          reloadMs: Math.max(1, Pe),
          frozenEndsAt: Be > 0 ? Fe + Be : 0,
          frozenMs: Be > 0 ? ge ? this.self.frozenMs : Be : 1,
          thawing: fe,
          protectedEndsAt: Ee > 0 ? Fe + Ee : 0,
          frost: Ne,
          frostMax: Math.max(1, Qe)
        }, me.i.cU(Re, this.self, !0)
      }
      receiveToast(ee) {
        this.toasts = {
          ...this.toasts,
          [ee[0]]: {
            wire: ee,
            key: ++this.toastKey,
            until: performance.now() + ee[4]
          }
        }, me.i.cU(ue, this.toasts, !0)
      }
      receiveMarkers(ee) {
        this.markers = ee, this.markersAt = performance.now(), me.i.cU(Ze, this.markers, !0)
      }
      receiveRoundEnd(ee) {
        const Me = "roundEnd" === ee[0] ? performance.now() + ee[6] : 0;
        this.roundEnd = {
          wire: ee,
          key: this.roundEnd.key + 1,
          nextAt: Me
        }, me.i.cU(Se, this.roundEnd, !0)
      }
      receiveItem(ee) {
        let [Me, Pe, Be, fe] = ee;
        this.item = {
          item: Me,
          charges: Pe,
          endsAt: performance.now() + Be,
          ms: Math.max(1, fe)
        }, me.i.cU(Ie, this.item, !0)
      }
      receiveBoard(ee) {
        this.board = ee, me.i.cU(De, this.board, !0)
      }
      receiveFrozenBy(ee) {
        this.frozenBy = ee, me.i.cU(re, this.frozenBy, !0)
      }
    }
    var ve = Pe(1456);

    function ne(ee) {
      let {
        className: Me
      } = ee;
      return (0, ve.jsx)("svg", {
        className: Me,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, ve.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((ee => (0, ve.jsxs)("g", {
            transform: `rotate(${ee})`,
            children: [(0, ve.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, ve.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, ve.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, ee)))
        })
      })
    }

    function Ae(ee) {
      let {
        className: Me
      } = ee;
      return (0, ve.jsxs)("svg", {
        className: Me,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, ve.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, ve.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, ve.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, ve.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, ve.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, ve.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, ve.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function ae(ee) {
      let {
        className: Me
      } = ee;
      return (0, ve.jsxs)("svg", {
        className: Me,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, ve.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, ve.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, ve.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, ve.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function oe(ee) {
      let {
        className: Me
      } = ee;
      return (0, ve.jsx)("svg", {
        className: Me,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, ve.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const we = {
      gift: {
        Icon: ae,
        fill: "Gold"
      },
      crate: {
        Icon: function(ee) {
          let {
            className: Me
          } = ee;
          return (0, ve.jsxs)("svg", {
            className: Me,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ve.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, ve.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, ve.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, ve.jsx)("rect", {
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
            className: Me
          } = ee;
          return (0, ve.jsxs)("svg", {
            className: Me,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ve.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, ve.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ve.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, ve.jsx)("path", {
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
            className: Me
          } = ee;
          return (0, ve.jsxs)("svg", {
            className: Me,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ve.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ve.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, ve.jsx)("path", {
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
            className: Me
          } = ee;
          return (0, ve.jsxs)("svg", {
            className: Me,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ve.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, ve.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, ve.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, ve.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, ve.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, ve.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, ve.jsx)("circle", {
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
            className: Me
          } = ee;
          return (0, ve.jsxs)("svg", {
            className: Me,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ve.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, ve.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ve.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ve.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, ve.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, ve.jsx)("circle", {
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
            className: Me
          } = ee;
          return (0, ve.jsxs)("svg", {
            className: Me,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ve.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, ve.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: ne,
        fill: "Ice"
      },
      snowman: {
        Icon: Ae,
        fill: "Ice"
      },
      star: {
        Icon: oe,
        fill: "Pine"
      },
      wall: {
        Icon: function(ee) {
          let {
            className: Me
          } = ee;
          return (0, ve.jsxs)("svg", {
            className: Me,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, ve.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, ve.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Je(ee) {
      let {
        icon: Me,
        className: Pe
      } = ee;
      if (!Me || !(Me in we)) return null;
      const {
        Icon: Be,
        fill: fe
      } = we[Me];
      return (0, ve.jsx)("div", {
        className: `FortsBadge Fill-${fe}${Pe?` ${Pe}`:""}`,
        children: (0, ve.jsx)(Be, {})
      })
    }
    var Xe = Pe(36302);

    function le(ee) {
      const [Me, Pe] = (0, Ne.useState)(null);
      return (0, Ne.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = [Xe.g, Xe.k].map((ee => document.querySelector(`.${ee}`))).filter((ee => null !== ee)),
          Be = () => {
            const Be = ee.getBoundingClientRect();
            let fe = null;
            for (const ee of Me) {
              const Me = ee.getBoundingClientRect();
              var Ee;
              if (Me.width > 0 && Be.left < Me.right + Xe.e && Be.right > Me.left - Xe.e) fe = Math.max(null !== (Ee = fe) && void 0 !== Ee ? Ee : 0, Math.ceil(Me.bottom) + Xe.e / 2)
            }
            Pe(fe)
          };
        Be();
        const fe = new ResizeObserver(Be);
        fe.observe(ee);
        for (const ee of Me) fe.observe(ee);
        return window.addEventListener("resize", Be), () => {
          fe.disconnect(), window.removeEventListener("resize", Be)
        }
      }), [ee]), Me
    }
    const Ge = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Ve = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function ye(ee) {
      let {
        toast: Me,
        team: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ke.A)(), fe = function(ee) {
        const [, Me] = (0, Ne.useState)(0);
        return (0, Ne.useEffect)((() => {
          const Pe = ee ? ee.until - performance.now() : 0;
          if (Pe <= 0) return;
          const Be = window.setTimeout((() => {
            Me((ee => ee + 1))
          }), Pe);
          return () => {
            window.clearTimeout(Be)
          }
        }), [ee]), null !== ee && ee.until > performance.now()
      }(Me), [Ee, Qe] = (0, Ne.useState)(null), Fe = le(Ee), Ue = Boolean(fe && Me);
      return ie("FortsStateIntro", Ue), Ue && Me ? (0, ve.jsxs)("div", {
        ref: Qe,
        className: ge()("FortsIntro", `Team-${Pe}`),
        style: null === Fe ? void 0 : {
          top: Fe
        },
        children: [Me.wire[1] && (0, ve.jsx)("div", {
          className: "FortsIntroMap",
          children: Me.wire[1]
        }), (0, ve.jsx)("div", {
          className: "FortsIntroLead",
          children: Be("snowballFortsHud:youreOn")
        }), (0, ve.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === Pe ? (0, ve.jsx)(ne, {
            className: "FortsIntroCrest"
          }) : (0, ve.jsx)(Ae, {
            className: "FortsIntroCrest"
          }), Be(ze[Pe])]
        }), (0, ve.jsx)("div", {
          className: "FortsIntroGoal",
          children: Me.wire[2]
        }), (0, ve.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, ve.jsx)(Le, {
            icon: "snowflake",
            text: Be("snowballFortsHud:stepThrow")
          }), (0, ve.jsx)(Le, {
            icon: "wall",
            text: Be("snowballFortsHud:stepBuild")
          }), (0, ve.jsx)(Le, {
            icon: "snowman",
            text: Be("snowballFortsHud:stepThaw")
          })]
        })]
      }, Me.key) : null
    }

    function Le(ee) {
      let {
        icon: Me,
        text: Pe
      } = ee;
      return (0, ve.jsxs)("div", {
        className: "FortsStep",
        children: [(0, ve.jsx)(Je, {
          icon: Me,
          className: "FortsStepBadge"
        }), (0, ve.jsx)("span", {
          children: Pe
        })]
      })
    }
    const Ce = (0, Ne.memo)((function(ee) {
      let {
        store: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ke.A)(), Be = (0, ke.i)(Se, Me.roundEnd), fe = Math.max(0, Math.ceil((0, de.e)(Be.nextAt))), Ee = "roundEnd" === Be.wire[0];
      if (ie("FortsStateRoundOver", Ee), !Ee) return null;
      const [, Ne, Qe, Fe, Ue, me, , Oe] = Be.wire;
      return (0, ve.jsxs)("div", {
        className: ge()("FortsRoundEnd", `Result-${Ne}`, Qe && `Winner-${Qe}`),
        children: [(0, ve.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, ve.jsx)("div", {
            className: "FortsRibbon",
            children: (0, ve.jsx)("span", {
              children: Pe(Ge[Ne])
            })
          })
        }), Qe && (0, ve.jsx)("div", {
          className: "FortsRoundEndSub",
          children: Pe("snowballFortsHud:teamWins", {
            team: Pe(ze[Qe])
          })
        }), (0, ve.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, ve.jsx)(ne, {
            className: "FortsRoundEndCrest Ice"
          }), (0, ve.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, ve.jsx)("i", {
              style: {
                width: Fe / Ue * 100 + "%"
              }
            }), (0, ve.jsx)("b", {
              style: {
                left: Fe / Ue * 100 + "%"
              }
            })]
          }), (0, ve.jsx)(Ae, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), me.length > 0 && (0, ve.jsx)("div", {
          className: "FortsAwards",
          children: me.map((ee => {
            let [Me, Be, fe, Ee] = ee;
            return (0, ve.jsxs)("div", {
              className: ge()("FortsAward", `Team-${Ee}`),
              children: [(0, ve.jsx)("div", {
                className: "FortsAwardTitle",
                children: Pe(Ve[Me].title)
              }), (0, ve.jsx)("div", {
                className: ge()("FortsAwardName", {
                  Long: Be.length > 14
                }),
                children: Be
              }), (0, ve.jsx)("div", {
                className: "FortsAwardValue",
                children: Pe(Ve[Me].count, {
                  count: fe
                })
              })]
            }, Me)
          }))
        }), (0, ve.jsxs)("div", {
          className: "FortsNextRound",
          children: [Pe("snowballFortsHud:nextRound", {
            seconds: fe
          }), Oe && (0, ve.jsx)("b", {
            children: Pe("snowballFortsHud:nextMap", {
              map: Oe
            })
          })]
        })]
      }, Be.key)
    }));

    function We(ee) {
      let {
        store: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ke.A)(), [Be, fe] = (0, ke.i)(De, Me.board);
      return Be || 0 !== fe.length ? (0, ve.jsxs)("div", {
        className: "FortsStarBoard",
        children: [Be && (0, ve.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [Pe("snowballFortsHud:nextMapLabel"), (0, ve.jsx)("b", {
            children: Be
          })]
        }), fe.length > 0 && (0, ve.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, ve.jsx)(oe, {
            className: "FortsStarBoardIcon"
          }), Pe("snowballFortsHud:starBoard")]
        }), fe.map(((ee, Me) => {
          let [Pe, Be] = ee;
          return (0, ve.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, ve.jsx)("b", {
              children: Me + 1
            }), (0, ve.jsx)("span", {
              children: Pe
            }), (0, ve.jsxs)("em", {
              children: ["\u2b50 ", Be]
            })]
          }, Pe)
        })), fe.length > 0 && (0, ve.jsx)("div", {
          className: "FortsStarBoardHint",
          children: Pe("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const Ye = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Te = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function xe(ee) {
      let {
        store: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ke.A)(), Be = (0, ke.i)(Ie, Me.item), fe = (0, de.e)(Be.endsAt);
      if (!Be.item || fe <= 0) return null;
      const Ne = Ee[Be.item];
      return (0, ve.jsxs)("div", {
        className: ge()("FortsItemChip", `Item-${Be.item}`),
        children: [(0, ve.jsx)(Je, {
          icon: Be.item,
          className: "FortsItemBadge"
        }), (0, ve.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, ve.jsxs)("div", {
            className: "FortsItemName",
            children: [Pe(Ye[Be.item]), Ne > 0 && (0, ve.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Ne
              }, ((ee, Me) => (0, ve.jsx)("i", {
                className: ge()({
                  Spent: Me >= Be.charges
                })
              }, Me)))
            })]
          }), (0, ve.jsx)("div", {
            className: "FortsItemHint",
            children: Pe(Te[Be.item])
          }), (0, ve.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, ve.jsx)("i", {
              style: {
                animationDuration: `${Be.ms}ms`,
                animationDelay: `${Math.round(1e3*fe-Be.ms)}ms`
              }
            })
          })]
        })]
      }, `${Be.item}${Be.endsAt}`)
    }
    const He = (0, Ne.forwardRef)((function(ee, Me) {
        let {
          item: Pe
        } = ee;
        const {
          t: Be
        } = (0, Ke.A)(), {
          Icon: fe,
          fill: Ee
        } = we[Pe && Pe in we ? Pe : "crate"];
        return (0, ve.jsxs)("div", {
          ref: Me,
          className: "FortsMarker Kind-crate",
          children: [(0, ve.jsx)("div", {
            className: `FortsCrateBadge Fill-${Ee}`,
            children: (0, ve.jsx)(fe, {
              className: "FortsMarkerIcon"
            })
          }), (0, ve.jsx)("span", {
            children: Be(Pe && Pe in Ye ? Ye[Pe] : "snowballFortsHud:grab")
          })]
        })
      })),
      qe = 2 * Math.PI * 15,
      ze = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function pe(ee) {
      let {
        store: Me,
        reticle: Pe,
        markers: Be
      } = ee;
      const fe = (0, ke.i)(Oe, Me.round),
        Ee = (0, ke.i)(Re, Me.self),
        Ne = (0, ke.i)(ue, Me.toasts),
        Qe = (0, ke.i)(Ze, Me.markers),
        Fe = (0, ke.i)(re, Me.frozenBy),
        ge = "roundEnd" === (0, ke.i)(Se, Me.roundEnd).wire[0],
        Ke = "round" === fe.wire[0] ? fe.wire[1] : null;
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(eM, {
          wire: Qe,
          markers: Be
        }), (0, ve.jsx)(te, {
          self: Ee,
          frozenByName: Fe[0],
          markers: Be
        }), !ge && (0, ve.jsx)(ce, {
          round: fe,
          markers: Be
        }), (0, ve.jsx)(se, {
          reticle: Pe
        }), (0, ve.jsx)(he, {
          self: Ee
        }), (0, ve.jsx)(PM, {
          toast: Ne.big,
          className: "FortsBig"
        }), Ke && (0, ve.jsx)(ye, {
          toast: Ne.intro,
          team: Ke
        }), (0, ve.jsx)(Ce, {
          store: Me
        }), !Ke && !ge && (0, ve.jsx)(We, {
          store: Me
        }), (0, ve.jsxs)(Ue.i, {
          children: [(0, ve.jsx)(xe, {
            store: Me
          }), (0, ve.jsx)(PM, {
            toast: Ne.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const ce = (0, Ne.memo)((function(ee) {
      let {
        round: Me,
        markers: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ke.A)(), [fe, Ee] = (0, Ne.useState)(null), Qe = le(fe), Fe = "round" === Me.wire[0] ? Me.wire[5] : null;
      if ((0, Ne.useLayoutEffect)((() => {
          if (!fe) return;
          const ee = fe.querySelector(".FortsClock"),
            Me = () => {
              Pe.setTopBarBottom((null !== ee && void 0 !== ee ? ee : fe).getBoundingClientRect().bottom), Pe.refreshRootFont()
            };
          Me();
          const Be = new ResizeObserver(Me);
          return Be.observe(fe), ee && Be.observe(ee), () => {
            Be.disconnect(), Pe.setTopBarBottom(0)
          }
        }), [fe, Qe, Fe, Pe]), "round" !== Me.wire[0]) return null;
      const [, Ue, ke, ie, , de] = Me.wire, me = ke / ie * 100;
      return (0, ve.jsxs)("div", {
        ref: Ee,
        className: ge()("FortsTopBar", `You-${Ue}`, `Phase-${de}`),
        style: null === Qe ? void 0 : {
          top: Qe
        },
        children: [(0, ve.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, ve.jsx)(ne, {
            className: "FortsCrestIcon"
          }), (0, ve.jsx)("span", {
            children: Be("snowballFortsHud:ice")
          }), "Ice" === Ue && (0, ve.jsx)("em", {
            children: Be("snowballFortsHud:you")
          })]
        }), (0, ve.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, ve.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${me}%`
            }
          }), (0, ve.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${me}%`
            }
          }, ke)]
        }), (0, ve.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, ve.jsx)(Ae, {
            className: "FortsCrestIcon"
          }), (0, ve.jsx)("span", {
            children: Be("snowballFortsHud:snow")
          }), "Snow" === Ue && (0, ve.jsx)("em", {
            children: Be("snowballFortsHud:you")
          })]
        }), (0, ve.jsx)(je, {
          round: Me
        })]
      })
    }));

    function je(ee) {
      let {
        round: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ke.A)(), Be = Math.max(0, Math.ceil((0, de.e)(Me.endsAt)));
      if ("round" !== Me.wire[0]) return null;
      const fe = Me.wire[5],
        Ee = "starting" === fe ? Math.ceil(Me.wire[4] / 1e3) : Be;
      return (0, ve.jsxs)("div", {
        className: ge()("FortsClock", {
          Urgent: "starting" !== fe && Be <= 10
        }),
        children: ["blizzard" === fe && (0, ve.jsx)("span", {
          className: "FortsClockTag",
          children: Pe("snowballFortsHud:blizzard")
        }), "suddenDeath" === fe && (0, ve.jsx)("span", {
          className: "FortsClockTag",
          children: Pe("snowballFortsHud:suddenDeath")
        }), (0, ve.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Ee / 60), ":", String(Ee % 60).padStart(2, "0")]
        })]
      })
    }
    const se = (0, Ne.memo)((function(ee) {
      let {
        reticle: Me
      } = ee;
      return (0, ve.jsxs)("div", {
        className: "FortsReticle",
        ref: Me.bindElement,
        children: [(0, ve.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, ve.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, ve.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: qe
            }
          }), (0, ve.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, ve.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, ve.jsx)(ne, {
          className: "FortsReticleHit"
        }), (0, ve.jsx)("div", {
          className: "FortsReticleFrost",
          ref: Me.bindFrost
        })]
      })
    }));

    function he(ee) {
      let {
        self: Me
      } = ee;
      const {
        frost: Pe,
        frostMax: Be,
        frozenEndsAt: fe
      } = Me;
      return Pe <= 0 || 0 !== fe ? null : (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: Pe / Be
          }
        }), (0, ve.jsx)("div", {
          className: ge()("FortsFrostBar", {
            Danger: Pe >= Be - 1
          }),
          children: Array.from({
            length: Be
          }, ((ee, Me) => (0, ve.jsx)("span", {
            className: ge()({
              Filled: Me < Pe
            })
          }, Me)))
        })]
      })
    }

    function te(ee) {
      let {
        self: Me,
        frozenByName: Pe,
        markers: Be
      } = ee;
      const {
        t: fe
      } = (0, Ke.A)(), Ee = (0, de.e)(Me.frozenEndsAt), Ne = 0 !== Me.frozenEndsAt && Ee > 0, Qe = (0, de.e)(Me.protectedEndsAt) > 0 && 0 !== Me.protectedEndsAt;
      return ie("FortsStateFrozen", Ne), Ne ? (0, ve.jsxs)("div", {
        className: ge()("FortsFrozen", {
          Thawing: Me.thawing
        }),
        children: [(0, ve.jsx)("div", {
          className: "FortsFrost"
        }), (0, ve.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, ve.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, ve.jsx)(ne, {
              className: "FortsFrozenIcon"
            }), fe("snowballFortsHud:frozen")]
          }), Pe && (0, ve.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, ve.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Be.bindArrow,
              children: "\u25b2"
            }), fe("snowballFortsHud:frozenBy", {
              name: Pe
            })]
          }), (0, ve.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, ve.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, ve.jsx)("i", {
                style: {
                  animationDuration: `${Me.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Ee-Me.frozenMs)}ms`
                }
              }, Me.frozenEndsAt)
            }), (0, ve.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Ee)
            })]
          }), (0, ve.jsx)("div", {
            className: "FortsFrozenHint",
            children: Me.thawing ? fe("snowballFortsHud:thawing") : fe("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Qe ? (0, ve.jsx)("div", {
        className: "FortsSafe",
        children: fe("snowballFortsHud:safe")
      }) : null
    }
    const eM = (0, Ne.memo)((function(ee) {
        let {
          wire: Me,
          markers: Pe
        } = ee;
        const {
          t: Be
        } = (0, Ke.A)();
        return (0, ve.jsxs)("div", {
          ref: Pe.bindRoot,
          className: "FortsMarkers",
          children: [(0, ve.jsxs)("div", {
            ref: Pe.bindThawBar,
            className: "FortsThawBar",
            children: [(0, ve.jsx)("span", {
              children: Be("snowballFortsHud:thawingFriend")
            }), (0, ve.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, ve.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, ve.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, ve.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: Me.map(((ee, Me) => {
              let [Be] = ee;
              return "frozenFriend" === Be ? (0, ve.jsxs)("g", {
                ref: Pe.bindRing(Me),
                children: [(0, ve.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, ve.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${Be}${Me}`) : null
            }))
          }), Me.map(((ee, Me) => {
            let [fe, , , , Ee, , Ne] = ee;
            return "streak" === fe ? (0, ve.jsxs)("div", {
              ref: Pe.bindMarker(Me),
              className: "FortsMarker Kind-streak",
              children: [(0, ve.jsx)(oe, {
                className: "FortsMarkerIcon"
              }), (0, ve.jsx)("span", {
                children: Be("snowballFortsHud:streak", {
                  count: Ee
                })
              })]
            }, `${fe}${Me}`) : "crate" === fe ? (0, ve.jsx)(He, {
              ref: Pe.bindMarker(Me),
              item: null !== Ne && void 0 !== Ne ? Ne : ""
            }, `${fe}${Me}`) : "present" === fe ? (0, ve.jsxs)("div", {
              ref: Pe.bindMarker(Me),
              className: "FortsMarker Kind-present",
              children: [(0, ve.jsx)(ae, {
                className: "FortsMarkerIcon"
              }), (0, ve.jsx)("span", {
                children: Be("snowballFortsHud:grab")
              })]
            }, `${fe}${Me}`) : (0, ve.jsxs)("div", {
              ref: Pe.bindMarker(Me),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, ve.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, ve.jsx)(ne, {
                  className: "FortsMarkerIcon"
                }), (0, ve.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, ve.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, ve.jsx)("span", {
                className: "FortsThawOut",
                children: Be("snowballFortsHud:thaw")
              }), (0, ve.jsx)("span", {
                className: "FortsThawBlocked",
                children: Be("snowballFortsHud:thawBlocked")
              }), (0, ve.jsxs)("span", {
                className: "FortsThawIn",
                children: [Be("snowballFortsHud:thawStay"), " ", (0, ve.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${fe}${Me}`)
          }))]
        })
      })),
      MM = 180;

    function PM(ee) {
      let {
        toast: Me,
        className: Pe
      } = ee;
      const Be = function(ee) {
        const [, Me] = (0, Ne.useState)(0);
        (0, Ne.useEffect)((() => {
          if (!ee) return;
          const Pe = [ee.until, ee.until + MM].map((ee => window.setTimeout((() => {
            Me((ee => ee + 1))
          }), Math.max(0, ee - performance.now()))));
          return () => {
            for (const ee of Pe) window.clearTimeout(ee)
          }
        }), [ee]);
        const Pe = performance.now();
        if (!ee || Pe >= ee.until + MM) return "hidden";
        return Pe >= ee.until ? "leaving" : "shown"
      }(Me);
      if ("hidden" === Be || !Me) return null;
      const [, fe, Ee, Qe, , Fe] = Me.wire, Ue = (0, ve.jsxs)("div", {
        className: ge()(Pe, `Tone-${Qe}`, {
          Leaving: "leaving" === Be,
          HasIcon: !!Fe
        }),
        children: [(0, ve.jsx)(Je, {
          icon: Fe,
          className: `${Pe}Badge`
        }), (0, ve.jsxs)("div", {
          className: `${Pe}Text`,
          children: [(0, ve.jsx)("div", {
            className: `${Pe}Title`,
            children: fe
          }), Ee && (0, ve.jsx)("div", {
            className: `${Pe}Detail`,
            children: Ee
          })]
        })]
      }, Me.key);
      return "FortsPlate" === Pe ? (0, ve.jsx)("div", {
        className: ge()("FortsPlateWrap", {
          Leaving: "leaving" === Be
        }),
        children: Ue
      }, Me.key) : Ue
    }
    var BM = Pe(41046),
      fM = Pe(41108);
    const EM = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class NM {
      constructor(ee, Me, Pe) {
        this.api = ee, this.localPlayerId = Me, this.store = Pe, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = QM(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ee => {
          this.bar = ee ? {
            root: ee,
            fill: ee.querySelector(".FortsThawBarFill"),
            seconds: ee.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = ee => {
          this.root = ee, this.shownSelfFrozen = !1
        }, this.bindArrow = ee => {
          this.arrow = ee, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.nS = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = QM()
        }, window.addEventListener("resize", this.nS)
      }
      bindMarker(ee) {
        let Me = this.refs.get(ee);
        return Me || (Me = Me => {
          this.shownFlags.delete(ee), this.shownEdgeDeg.delete(ee), Me ? this.markers.set(ee, {
            marker: Me,
            meter: Me.querySelector(".FortsThawMeterFill"),
            seconds: Me.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(ee)
        }, this.refs.set(ee, Me)), Me
      }
      bindRing(ee) {
        let Me = this.ringRefs.get(ee);
        return Me || (Me = Me => {
          Me ? this.rings.set(ee, {
            group: Me,
            paths: [...Me.querySelectorAll("path")]
          }) : this.rings.delete(ee)
        }, this.ringRefs.set(ee, Me)), Me
      }
      setTopBarBottom(ee) {
        this.topBarBottom = ee
      }
      refreshRootFont() {
        this.rootFontPx = QM()
      }
      frame(ee) {
        const Me = (50 - ee.screenBandPct.y) / 100 * this.viewport.height,
          Pe = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Me
          },
          fe = this.api.checkValid(this.localPlayerId) ? this.api.pI(this.localPlayerId) : null,
          Ee = performance.now(),
          Ne = this.store.self.frozenEndsAt > Ee;
        this.root && Ne !== this.shownSelfFrozen && (this.shownSelfFrozen = Ne, this.root.classList.toggle("SelfFrozen", Ne)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((ee => {
          let [Me] = ee;
          return "frozenFriend" === Me
        })).length));
        let Qe = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const Fe = (this.touch ? 3 : 2.5) * this.rootFontPx,
          ge = this.store.markers.map(((ee, Me) => Me)).sort(((ee, Me) => {
            var Pe, Be;
            return (null !== (Pe = EM[this.store.markers[ee][0]]) && void 0 !== Pe ? Pe : 9) - (null !== (Be = EM[this.store.markers[Me][0]]) && void 0 !== Be ? Be : 9)
          }));
        for (const Ue of ge) {
          const [Me, ge, Ke, ke, ie, de] = this.store.markers[Ue], me = this.markers.get(Ue);
          if (!me) continue;
          this.target[0] = ge, this.target[1] = Ke + 3.3, this.target[2] = ke;
          const Oe = ee.projectWorldPosToViewport(this.target),
            Re = null !== Oe && void 0 !== Oe ? Oe : ee.projectWorldPosToScreenPos(this.target),
            ue = (0, fM.e)({
              x: Re.x,
              y: Re.y,
              text: Oe
            }, Pe, this.viewport),
            Ze = !Oe || ue.x !== Re.x || ue.y !== Re.y;
          if (Ze && this.touch && ue.y > 55 && (ue.x = Math.min(ue.x, 78)), Ze) {
            this.spreadOnEdge(ue);
            const ee = Math.round(180 * Math.atan2((ue.y - 50) / 100 * this.viewport.height, (ue.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Ue) !== ee && (this.shownEdgeDeg.set(Ue, ee), me.marker.style.setProperty("--edgeDeg", 5 * ee + "deg"))
          }
          Ze || this.spreadOnScreen(ue);
          const Se = !Ze && Math.hypot((ue.x - 50) / 100 * this.viewport.width, (ue.y - 50) / 100 * this.viewport.height) < Fe;
          if (this.showFlags(Ue, me.marker, Ze, Se), (0, BM.c)(me.marker, Math.round(100 * ue.x) / 100, Math.round(100 * ue.y) / 100), "frozenFriend" === Me) {
            const Me = fe && !Ne ? Math.hypot(fe[0] - ge, fe[2] - ke) : 1 / 0,
              Pe = this.runThaw(Ue, me, Me <= Be, ie, de, Ee);
            Me <= Be && (Qe = Math.max(Qe, Pe)), this.drawRing(Ue, ee, ge, Ke, ke, Me)
          }
        }
        this.showBar(Qe), this.turnArrow(ee.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.nS), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(ee, Me, Pe, Be, Ee, Ne) {
        let Qe = this.thaw.get(ee);
        Qe || (Qe = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(ee, Qe)), Pe && !Qe.inRange && (Qe.enteredAt = Ne);
        let Fe = 0;
        var ge;
        (Ee && (Fe = Be + (Ne - this.store.markersAt) / fe * 100), Pe && (Fe = Math.max(Fe, (Ne - Qe.enteredAt) / fe * 100)), Fe = Pe || Ee ? Math.min(100, Math.max(Fe, Qe.shownPct)) : 0, Pe !== Qe.inRange && (Qe.inRange = Pe, Me.marker.classList.toggle("InRange", Pe)), Math.round(Fe) !== Math.round(Qe.shownPct)) && (null === (ge = Me.meter) || void 0 === ge || ge.style.setProperty("stroke-dashoffset", String(100 - Math.round(Fe))));
        Qe.shownPct = Fe;
        const Ue = FM(Fe);
        return Me.seconds && Ue !== Qe.seconds && (Qe.seconds = Ue, Me.seconds.textContent = Ue), Fe
      }
      showFlags(ee, Me, Pe, Be) {
        const fe = (Pe ? 1 : 0) | (Be ? 2 : 0);
        this.shownFlags.get(ee) === fe && this.shownMarkerEls.get(ee) === Me || (this.shownFlags.set(ee, fe), this.shownMarkerEls.set(ee, Me), Me.classList.toggle("AtEdge", Pe), Me.classList.toggle("NearCentre", Be))
      }
      spreadOnScreen(ee) {
        const {
          width: Me,
          height: Pe
        } = this.viewport;
        for (let Be = 0; Be < 4; Be++) {
          const Be = this.screenPlaced.find((Be => Math.hypot((Be.x - ee.x) / 100 * Me, (Be.y - ee.y) / 100 * Pe) < 52));
          if (!Be) break;
          const fe = ee.x >= Be.x ? 1 : -1;
          ee.x = Math.max(2, Math.min(98, Be.x + fe * (60 / Me) * 100))
        }
        this.screenPlaced.push({
          x: ee.x,
          y: ee.y
        })
      }
      spreadOnEdge(ee) {
        const {
          width: Me,
          height: Pe
        } = this.viewport, Be = Math.abs(ee.x - 50) / 100 >= Math.abs(ee.y - 50) / 100 - .001 && (ee.x < 10 || ee.x > 90);
        for (let fe = 0; fe < 6; fe++) {
          if (!this.edgePlaced.some((Be => Math.hypot((Be.x - ee.x) / 100 * Me, (Be.y - ee.y) / 100 * Pe) < 48))) break;
          Be ? ee.y = Math.min(90, ee.y + 48 / Pe * 100) : ee.x = Math.min(90, ee.x + 48 / Me * 100)
        }
        this.edgePlaced.push({
          x: ee.x,
          y: ee.y
        })
      }
      showBar(ee) {
        var Me;
        if (!this.bar) return;
        const Pe = Math.round(ee);
        if (Pe === this.barShownPct) return;
        const Be = Pe >= 0;
        if (Be !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Be), this.barShownPct = Pe, Pe < 0) return;
        null === (Me = this.bar.fill) || void 0 === Me || Me.style.setProperty("transform", `scaleX(${Pe/100})`);
        const fe = FM(ee);
        this.bar.seconds && fe !== this.barSeconds && (this.barSeconds = fe, this.bar.seconds.textContent = fe)
      }
      keepThawFor(ee) {
        ee !== this.shownCount && (this.shownCount = ee, this.thaw.clear())
      }
      drawRing(ee, Me, Pe, fe, Ee, Ne) {
        var Qe;
        const Fe = this.rings.get(ee);
        if (!Fe) return;
        const ge = Ne <= Be;
        Fe.group.classList.contains("InRange") !== ge && Fe.group.classList.toggle("InRange", ge);
        let Ue = "";
        if (Ne <= 24) {
          let ee = !1;
          for (let Ne = 0; Ne <= 40; Ne++) {
            const Qe = Ne / 40 * Math.PI * 2;
            this.target[0] = Pe + Math.cos(Qe) * Be, this.target[1] = fe + .06, this.target[2] = Ee + Math.sin(Qe) * Be;
            const Fe = Me.projectWorldPosToViewport(this.target);
            Fe ? (Ue += `${ee?"L":"M"}${Fe.x.toFixed(2)} ${Fe.y.toFixed(2)}`, ee = !0) : ee = !1
          }
        }
        if ((null === (Qe = Fe.paths[0]) || void 0 === Qe ? void 0 : Qe.getAttribute("d")) !== Ue)
          for (const Be of Fe.paths) Be.setAttribute("d", Ue)
      }
      turnArrow(ee) {
        const [Me, Pe, Be] = this.store.frozenBy;
        if (!this.arrow || !Me || !this.api.checkValid(this.localPlayerId)) return;
        const fe = this.api.pI(this.localPlayerId),
          Ee = Math.round(180 * (Math.atan2(Pe - fe[0], Be - fe[2]) - ee) / Math.PI);
        Ee !== this.shownArrowDeg && (this.shownArrowDeg = Ee, this.arrow.style.transform = `rotate(${Ee}deg)`)
      }
    }
    const QM = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      FM = ee => `${Math.max(0,(100-ee)/100*1.5).toFixed(1)}s`,
      gM = "FortsHudActive";
    class UM {
      constructor(ee, Me, Pe) {
        this.api = ee, this.localPlayerId = Me, this.store = Pe, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ee => {
          this.element = ee, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = ee => {
          this.frostElement = ee
        }, document.body.classList.add(gM)
      }
      frame() {
        const ee = this.element;
        if (!ee) return;
        const Me = performance.now(),
          {
            reloadEndsAt: Pe,
            reloadMs: Be,
            frozenEndsAt: fe
          } = this.store.self,
          Ee = fe > Me,
          Ne = Math.max(0, Pe - Me),
          Qe = Math.round(48 * (1 - Math.min(1, Ne / Be))) / 48;
        Qe !== this.shownFill && (this.shownFill = Qe, ee.style.setProperty("--fortsReload", String(Qe)));
        const Fe = 0 === Ne;
        Fe !== this.shownReady && (Fe && !1 === this.shownReady && !Ee && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = Fe, ee.classList.toggle("Ready", Fe)), Ee !== this.shownFrozen && (this.shownFrozen = Ee, ee.classList.toggle("Frozen", Ee))
      }
      hit(ee) {
        let [, Me, Pe, Be] = ee;
        if (this.flash("Chip", 250), Me) return this.flash("Hit", 450), void this.showTargetFrost(Be, Be);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * Pe), this.showTargetFrost(Pe, Be)
      }
      showTargetFrost(ee, Me) {
        const Pe = this.frostElement;
        Pe && (Pe.replaceChildren(...Array.from({
          length: Me
        }, ((Me, Pe) => {
          const Be = document.createElement("span");
          return Be.className = Pe < ee ? "Filled" : "", Be
        }))), Pe.classList.toggle("Full", ee >= Me), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: ee,
          frozenEndsAt: Me
        } = this.store.self, Pe = performance.now();
        ee <= Pe || Me > Pe || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const ee of this.timers.values()) window.clearTimeout(ee);
        document.body.classList.remove(gM), this.element = null
      }
      flash(ee, Me) {
        const Pe = this.element;
        Pe && (Pe.classList.remove(ee), Pe.offsetWidth, Pe.classList.add(ee), window.clearTimeout(this.timers.get(ee)), this.timers.set(ee, window.setTimeout((() => {
          Pe.classList.remove(ee)
        }), Me)))
      }
    }
    var KM = Pe(3133),
      kM = Pe(105);
    const iM = [22, 7, 22],
      dM = [6, 8],
      mM = .35,
      OM = 1 / .6,
      RM = {
        light: 30,
        heavy: 120
      },
      uM = {
        light: 12,
        heavy: 50
      };
    class ZM {
      constructor(ee) {
        this.store = ee, this.tier = (0, kM.isMobile)() ? uM : RM, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(ee, Me) {
        var Pe;
        const Be = performance.now(),
          fe = 0 === this.lastMs ? 0 : Math.min(Be - this.lastMs, 250) / 1e3;
        this.lastMs = Be;
        const Ee = this.perS();
        if (Ee <= 0 || !ee.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Ee * fe, Ee / 4);
        const Ne = Math.floor(this.budget);
        if (Ne < 1) return;
        this.budget -= Ne, this.at[0] = Me[0], this.at[1] = Me[1] + 10, this.at[2] = Me[2];
        const Qe = null !== (Pe = this.system) && void 0 !== Pe ? Pe : this.create(ee);
        Qe.moveTo(this.at, iM), Qe.emit(Ne)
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
          TK: Math.ceil(this.tier.heavy * dM[1]),
          minLifeTime: dM[0] / OM,
          maxLifeTime: dM[1] / OM,
          minEmitPower: 2 * OM,
          maxEmitPower: 2 * OM * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [mM, -1, mM],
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
          blendMode: KM.g.Standard
        }, {
          pos: this.at,
          half: iM
        }), this.system
      }
    }
    class SM {
      constructor(ee) {
        this.api = ee, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(ee, Me, Pe) {
        const Be = document.createElement("div");
        Be.className = Pe ? "FortsSplat Froze" : "FortsSplat", Be.hidden = !0;
        for (let fe = 0; fe < 8; fe++) {
          const ee = document.createElement("i");
          ee.style.rotate = 45 * fe + "deg", Be.append(ee)
        }
        if (Pe) {
          const ee = document.createElement("b");
          ee.textContent = "FROZEN!", Be.append(ee)
        }
        this.root.append(Be), this.splats.push({
          element: Be,
          victimId: ee,
          feet: Me,
          until: performance.now() + (Pe ? 800 : 450)
        })
      }
      frame(ee) {
        if (0 === this.splats.length) return;
        const Me = performance.now();
        this.splats = this.splats.filter((Pe => {
          var Be;
          if (Me >= Pe.until) return Pe.element.remove(), !1;
          const fe = null !== (Be = this.api.getPositionView(Pe.victimId)) && void 0 !== Be ? Be : Pe.feet;
          this.target[0] = fe[0], this.target[1] = fe[1] + 1.1, this.target[2] = fe[2];
          const Ee = ee.projectWorldPosToViewport(this.target);
          return (0, BM.g)(Pe.element, !Ee), Ee && (0, BM.c)(Pe.element, Ee.x, Ee.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const rM = function(ee, Me, Pe, Be) {
      let {
        localPlayerId: fe
      } = Be;
      const Ee = new be;
      let Fe = null,
        ge = null,
        Ue = null;
      const Ke = new ZM(Ee);
      let ke = null,
        ie = null;
      return {
        onCreate: ee => {
          ke = ee, Fe = new UM(ee, fe, Ee), ge = new NM(ee, fe, Ee), Ue = new SM(ee), ie = (0, Qe.S)((0, Ne.createElement)(pe, {
            store: Ee,
            reticle: Fe,
            markers: ge
          }))
        },
        onClose: () => {
          var ee, Me, Pe, Be;
          null === (ee = ie) || void 0 === ee || ee(), null === (Me = Fe) || void 0 === Me || Me.dispose(), Fe = null, null === (Pe = ge) || void 0 === Pe || Pe.dispose(), ge = null, null === (Be = Ue) || void 0 === Be || Be.dispose(), Ue = null, Ke.dispose(), ke = null
        },
        onAfterRender: (ee, Me) => {
          var Pe, Be, Ee;
          null === (Pe = Fe) || void 0 === Pe || Pe.frame(), null === (Be = ge) || void 0 === Be || Be.frame(Me), null === (Ee = Ue) || void 0 === Ee || Ee.frame(Me), ke && Ke.onAfterRender(ke, ke.getPositionView(fe))
        },
        onPlayerClick: ee => {
          var Me;
          ee === fe && (null === (Me = Fe) || void 0 === Me || Me.tapped())
        },
        onReceivedMessageFromServer: (ee, Me) => {
          switch (ee) {
            case "fortsRound":
              Ee.receiveRound(Me);
              break;
            case "fortsSelf":
              Ee.receiveSelf(Me);
              break;
            case "fortsToast":
              Ee.receiveToast(Me);
              break;
            case "fortsHit": {
              var Pe, Be;
              const ee = Me;
              null === (Pe = Fe) || void 0 === Pe || Pe.hit(ee), null === (Be = Ue) || void 0 === Be || Be.add(ee[4], [ee[5], ee[6], ee[7]], ee[1]);
              break
            }
            case "fortsFrozenBy":
              Ee.receiveFrozenBy(Me);
              break;
            case "fortsMarkers":
              Ee.receiveMarkers(Me);
              break;
            case "fortsBoard":
              Ee.receiveBoard(Me);
              break;
            case "fortsItem":
              Ee.receiveItem(Me);
              break;
            case "fortsRoundEnd":
              Ee.receiveRoundEnd(Me)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);