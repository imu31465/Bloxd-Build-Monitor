export const id = 297;
export const ids = [297];
export const modules = {
  42682: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => UX
    });
    const tV = 2.5,
      pV = 1500,
      fV = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var IV = PV(70),
      SV = PV(3750),
      gV = PV(1250),
      jV = PV.n(gV),
      ZV = PV(39510),
      cV = PV(1338),
      bV = PV(1728);

    function kV(VV, XV) {
      (0, IV.useLayoutEffect)((() => {
        if (!XV) return;
        const PV = document.documentElement.classList;
        return PV.add(VV), () => {
          PV.remove(VV)
        }
      }), [VV, XV])
    }
    var LV = PV(39555),
      TV = PV(32);
    const wV = "fortsRoundChanged",
      nV = "fortsSelfChanged",
      eV = "fortsToastChanged",
      sV = "fortsMarkersChanged",
      YV = "fortsRoundEndChanged",
      UV = "fortsFrozenByChanged",
      CV = "fortsItemChanged",
      lV = "fortsBoardChanged";
    class EV {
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
      receiveRound(VV) {
        let XV = "round" === VV[0] && "starting" !== VV[5] ? performance.now() + VV[4] : 0;
        const PV = this.round.endsAt;
        0 !== XV && 0 !== PV && Math.abs(XV - PV) < 1e3 && (XV = PV), this.round = {
          wire: VV,
          endsAt: XV
        }, "round" === VV[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), TV.j.mZ(wV, this.round, !0)
      }
      receiveSelf(VV) {
        let [XV, PV, tV, pV, fV, IV, SV] = VV;
        const gV = performance.now(),
          jV = this.self.frozenEndsAt > gV;
        this.self = {
          reloadEndsAt: gV + XV,
          reloadMs: Math.max(1, PV),
          frozenEndsAt: tV > 0 ? gV + tV : 0,
          frozenMs: tV > 0 ? jV ? this.self.frozenMs : tV : 1,
          thawing: pV,
          protectedEndsAt: fV > 0 ? gV + fV : 0,
          frost: IV,
          frostMax: Math.max(1, SV)
        }, TV.j.mZ(nV, this.self, !0)
      }
      receiveToast(VV) {
        this.toasts = {
          ...this.toasts,
          [VV[0]]: {
            wire: VV,
            key: ++this.toastKey,
            until: performance.now() + VV[4]
          }
        }, TV.j.mZ(eV, this.toasts, !0)
      }
      receiveMarkers(VV) {
        this.markers = VV, this.markersAt = performance.now(), TV.j.mZ(sV, this.markers, !0)
      }
      receiveRoundEnd(VV) {
        const XV = "roundEnd" === VV[0] ? performance.now() + VV[6] : 0;
        this.roundEnd = {
          wire: VV,
          key: this.roundEnd.key + 1,
          nextAt: XV
        }, TV.j.mZ(YV, this.roundEnd, !0)
      }
      receiveItem(VV) {
        let [XV, PV, tV, pV] = VV;
        this.item = {
          item: XV,
          charges: PV,
          endsAt: performance.now() + tV,
          ms: Math.max(1, pV)
        }, TV.j.mZ(CV, this.item, !0)
      }
      receiveBoard(VV) {
        this.board = VV, TV.j.mZ(lV, this.board, !0)
      }
      receiveFrozenBy(VV) {
        this.frozenBy = VV, TV.j.mZ(UV, this.frozenBy, !0)
      }
    }
    var OV = PV(1452);

    function FV(VV) {
      let {
        className: XV
      } = VV;
      return (0, OV.jsx)("svg", {
        className: XV,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, OV.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((VV => (0, OV.jsxs)("g", {
            transform: `rotate(${VV})`,
            children: [(0, OV.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, OV.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, OV.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, VV)))
        })
      })
    }

    function KV(VV) {
      let {
        className: XV
      } = VV;
      return (0, OV.jsxs)("svg", {
        className: XV,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, OV.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, OV.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, OV.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, OV.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, OV.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, OV.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, OV.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function rV(VV) {
      let {
        className: XV
      } = VV;
      return (0, OV.jsxs)("svg", {
        className: XV,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, OV.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, OV.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, OV.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, OV.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function WV(VV) {
      let {
        className: XV
      } = VV;
      return (0, OV.jsx)("svg", {
        className: XV,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, OV.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const dV = {
      gift: {
        Icon: rV,
        fill: "Gold"
      },
      crate: {
        Icon: function(VV) {
          let {
            className: XV
          } = VV;
          return (0, OV.jsxs)("svg", {
            className: XV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OV.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, OV.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, OV.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, OV.jsx)("rect", {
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
        Icon: function(VV) {
          let {
            className: XV
          } = VV;
          return (0, OV.jsxs)("svg", {
            className: XV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OV.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, OV.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, OV.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, OV.jsx)("path", {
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
        Icon: function(VV) {
          let {
            className: XV
          } = VV;
          return (0, OV.jsxs)("svg", {
            className: XV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OV.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, OV.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, OV.jsx)("path", {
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
        Icon: function(VV) {
          let {
            className: XV
          } = VV;
          return (0, OV.jsxs)("svg", {
            className: XV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OV.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, OV.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, OV.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, OV.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, OV.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, OV.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, OV.jsx)("circle", {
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
        Icon: function(VV) {
          let {
            className: XV
          } = VV;
          return (0, OV.jsxs)("svg", {
            className: XV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OV.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, OV.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, OV.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, OV.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, OV.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, OV.jsx)("circle", {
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
        Icon: function(VV) {
          let {
            className: XV
          } = VV;
          return (0, OV.jsxs)("svg", {
            className: XV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OV.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, OV.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: FV,
        fill: "Ice"
      },
      snowman: {
        Icon: KV,
        fill: "Ice"
      },
      star: {
        Icon: WV,
        fill: "Pine"
      },
      wall: {
        Icon: function(VV) {
          let {
            className: XV
          } = VV;
          return (0, OV.jsxs)("svg", {
            className: XV,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, OV.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, OV.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function aV(VV) {
      let {
        icon: XV,
        className: PV
      } = VV;
      if (!XV || !(XV in dV)) return null;
      const {
        Icon: tV,
        fill: pV
      } = dV[XV];
      return (0, OV.jsx)("div", {
        className: `FortsBadge Fill-${pV}${PV?` ${PV}`:""}`,
        children: (0, OV.jsx)(tV, {})
      })
    }
    var iV = PV(36623);

    function zV(VV) {
      const [XV, PV] = (0, IV.useState)(null);
      return (0, IV.useLayoutEffect)((() => {
        if (!VV) return;
        const XV = [iV.f, iV.h].map((VV => document.querySelector(`.${VV}`))).filter((VV => null !== VV)),
          tV = () => {
            const tV = VV.getBoundingClientRect();
            let pV = null;
            for (const VV of XV) {
              const XV = VV.getBoundingClientRect();
              var fV;
              if (XV.width > 0 && tV.left < XV.right + iV.b && tV.right > XV.left - iV.b) pV = Math.max(null !== (fV = pV) && void 0 !== fV ? fV : 0, Math.ceil(XV.bottom) + iV.b / 2)
            }
            PV(pV)
          };
        tV();
        const pV = new ResizeObserver(tV);
        pV.observe(VV);
        for (const VV of XV) pV.observe(VV);
        return window.addEventListener("resize", tV), () => {
          pV.disconnect(), window.removeEventListener("resize", tV)
        }
      }), [VV]), XV
    }
    const uV = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      vV = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function DV(VV) {
      let {
        toast: XV,
        team: PV
      } = VV;
      const {
        t: tV
      } = (0, cV.F)(), pV = function(VV) {
        const [, XV] = (0, IV.useState)(0);
        return (0, IV.useEffect)((() => {
          const PV = VV ? VV.until - performance.now() : 0;
          if (PV <= 0) return;
          const tV = window.setTimeout((() => {
            XV((VV => VV + 1))
          }), PV);
          return () => {
            window.clearTimeout(tV)
          }
        }), [VV]), null !== VV && VV.until > performance.now()
      }(XV), [fV, SV] = (0, IV.useState)(null), gV = zV(fV), ZV = Boolean(pV && XV);
      return kV("FortsStateIntro", ZV), ZV && XV ? (0, OV.jsxs)("div", {
        ref: SV,
        className: jV()("FortsIntro", `Team-${PV}`),
        style: null === gV ? void 0 : {
          top: gV
        },
        children: [XV.wire[1] && (0, OV.jsx)("div", {
          className: "FortsIntroMap",
          children: XV.wire[1]
        }), (0, OV.jsx)("div", {
          className: "FortsIntroLead",
          children: tV("snowballFortsHud:youreOn")
        }), (0, OV.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === PV ? (0, OV.jsx)(FV, {
            className: "FortsIntroCrest"
          }) : (0, OV.jsx)(KV, {
            className: "FortsIntroCrest"
          }), tV(RV[PV])]
        }), (0, OV.jsx)("div", {
          className: "FortsIntroGoal",
          children: XV.wire[2]
        }), (0, OV.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, OV.jsx)(BV, {
            icon: "snowflake",
            text: tV("snowballFortsHud:stepThrow")
          }), (0, OV.jsx)(BV, {
            icon: "wall",
            text: tV("snowballFortsHud:stepBuild")
          }), (0, OV.jsx)(BV, {
            icon: "snowman",
            text: tV("snowballFortsHud:stepThaw")
          })]
        })]
      }, XV.key) : null
    }

    function BV(VV) {
      let {
        icon: XV,
        text: PV
      } = VV;
      return (0, OV.jsxs)("div", {
        className: "FortsStep",
        children: [(0, OV.jsx)(aV, {
          icon: XV,
          className: "FortsStepBadge"
        }), (0, OV.jsx)("span", {
          children: PV
        })]
      })
    }
    const QV = (0, IV.memo)((function(VV) {
      let {
        store: XV
      } = VV;
      const {
        t: PV
      } = (0, cV.F)(), tV = (0, bV.j)(YV, XV.roundEnd), pV = Math.max(0, Math.ceil((0, LV.e)(tV.nextAt))), fV = "roundEnd" === tV.wire[0];
      if (kV("FortsStateRoundOver", fV), !fV) return null;
      const [, IV, SV, gV, ZV, TV, , wV] = tV.wire;
      return (0, OV.jsxs)("div", {
        className: jV()("FortsRoundEnd", `Result-${IV}`, SV && `Winner-${SV}`),
        children: [(0, OV.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, OV.jsx)("div", {
            className: "FortsRibbon",
            children: (0, OV.jsx)("span", {
              children: PV(uV[IV])
            })
          })
        }), SV && (0, OV.jsx)("div", {
          className: "FortsRoundEndSub",
          children: PV("snowballFortsHud:teamWins", {
            team: PV(RV[SV])
          })
        }), (0, OV.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, OV.jsx)(FV, {
            className: "FortsRoundEndCrest Ice"
          }), (0, OV.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, OV.jsx)("i", {
              style: {
                width: gV / ZV * 100 + "%"
              }
            }), (0, OV.jsx)("b", {
              style: {
                left: gV / ZV * 100 + "%"
              }
            })]
          }), (0, OV.jsx)(KV, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), TV.length > 0 && (0, OV.jsx)("div", {
          className: "FortsAwards",
          children: TV.map((VV => {
            let [XV, tV, pV, fV] = VV;
            return (0, OV.jsxs)("div", {
              className: jV()("FortsAward", `Team-${fV}`),
              children: [(0, OV.jsx)("div", {
                className: "FortsAwardTitle",
                children: PV(vV[XV].title)
              }), (0, OV.jsx)("div", {
                className: jV()("FortsAwardName", {
                  Long: tV.length > 14
                }),
                children: tV
              }), (0, OV.jsx)("div", {
                className: "FortsAwardValue",
                children: PV(vV[XV].count, {
                  count: pV
                })
              })]
            }, XV)
          }))
        }), (0, OV.jsxs)("div", {
          className: "FortsNextRound",
          children: [PV("snowballFortsHud:nextRound", {
            seconds: pV
          }), wV && (0, OV.jsx)("b", {
            children: PV("snowballFortsHud:nextMap", {
              map: wV
            })
          })]
        })]
      }, tV.key)
    }));

    function oV(VV) {
      let {
        store: XV
      } = VV;
      const {
        t: PV
      } = (0, cV.F)(), [tV, pV] = (0, bV.j)(lV, XV.board);
      return tV || 0 !== pV.length ? (0, OV.jsxs)("div", {
        className: "FortsStarBoard",
        children: [tV && (0, OV.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [PV("snowballFortsHud:nextMapLabel"), (0, OV.jsx)("b", {
            children: tV
          })]
        }), pV.length > 0 && (0, OV.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, OV.jsx)(WV, {
            className: "FortsStarBoardIcon"
          }), PV("snowballFortsHud:starBoard")]
        }), pV.map(((VV, XV) => {
          let [PV, tV] = VV;
          return (0, OV.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, OV.jsx)("b", {
              children: XV + 1
            }), (0, OV.jsx)("span", {
              children: PV
            }), (0, OV.jsxs)("em", {
              children: ["\u2b50 ", tV]
            })]
          }, PV)
        })), pV.length > 0 && (0, OV.jsx)("div", {
          className: "FortsStarBoardHint",
          children: PV("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const hV = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      qV = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function GV(VV) {
      let {
        store: XV
      } = VV;
      const {
        t: PV
      } = (0, cV.F)(), tV = (0, bV.j)(CV, XV.item), pV = (0, LV.e)(tV.endsAt);
      if (!tV.item || pV <= 0) return null;
      const IV = fV[tV.item];
      return (0, OV.jsxs)("div", {
        className: jV()("FortsItemChip", `Item-${tV.item}`),
        children: [(0, OV.jsx)(aV, {
          icon: tV.item,
          className: "FortsItemBadge"
        }), (0, OV.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, OV.jsxs)("div", {
            className: "FortsItemName",
            children: [PV(hV[tV.item]), IV > 0 && (0, OV.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: IV
              }, ((VV, XV) => (0, OV.jsx)("i", {
                className: jV()({
                  Spent: XV >= tV.charges
                })
              }, XV)))
            })]
          }), (0, OV.jsx)("div", {
            className: "FortsItemHint",
            children: PV(qV[tV.item])
          }), (0, OV.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, OV.jsx)("i", {
              style: {
                animationDuration: `${tV.ms}ms`,
                animationDelay: `${Math.round(1e3*pV-tV.ms)}ms`
              }
            })
          })]
        })]
      }, `${tV.item}${tV.endsAt}`)
    }
    const JV = (0, IV.forwardRef)((function(VV, XV) {
        let {
          item: PV
        } = VV;
        const {
          t: tV
        } = (0, cV.F)(), {
          Icon: pV,
          fill: fV
        } = dV[PV && PV in dV ? PV : "crate"];
        return (0, OV.jsxs)("div", {
          ref: XV,
          className: "FortsMarker Kind-crate",
          children: [(0, OV.jsx)("div", {
            className: `FortsCrateBadge Fill-${fV}`,
            children: (0, OV.jsx)(pV, {
              className: "FortsMarkerIcon"
            })
          }), (0, OV.jsx)("span", {
            children: tV(PV && PV in hV ? hV[PV] : "snowballFortsHud:grab")
          })]
        })
      })),
      NV = 2 * Math.PI * 15,
      RV = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function MV(VV) {
      let {
        store: XV,
        reticle: PV,
        markers: tV
      } = VV;
      const pV = (0, bV.j)(wV, XV.round),
        fV = (0, bV.j)(nV, XV.self),
        IV = (0, bV.j)(eV, XV.toasts),
        SV = (0, bV.j)(sV, XV.markers),
        gV = (0, bV.j)(UV, XV.frozenBy),
        jV = "roundEnd" === (0, bV.j)(YV, XV.roundEnd).wire[0],
        cV = "round" === pV.wire[0] ? pV.wire[1] : null;
      return (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)(VX, {
          wire: SV,
          markers: tV
        }), (0, OV.jsx)(mV, {
          self: fV,
          frozenByName: gV[0],
          markers: tV
        }), !jV && (0, OV.jsx)(AV, {
          round: pV,
          markers: tV
        }), (0, OV.jsx)(xV, {
          reticle: PV
        }), (0, OV.jsx)(HV, {
          self: fV
        }), (0, OV.jsx)(PX, {
          toast: IV.big,
          className: "FortsBig"
        }), cV && (0, OV.jsx)(DV, {
          toast: IV.intro,
          team: cV
        }), (0, OV.jsx)(QV, {
          store: XV
        }), !cV && !jV && (0, OV.jsx)(oV, {
          store: XV
        }), (0, OV.jsxs)(ZV.g, {
          children: [(0, OV.jsx)(GV, {
            store: XV
          }), (0, OV.jsx)(PX, {
            toast: IV.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const AV = (0, IV.memo)((function(VV) {
      let {
        round: XV,
        markers: PV
      } = VV;
      const {
        t: tV
      } = (0, cV.F)(), [pV, fV] = (0, IV.useState)(null), SV = zV(pV), gV = "round" === XV.wire[0] ? XV.wire[5] : null;
      if ((0, IV.useLayoutEffect)((() => {
          if (!pV) return;
          const VV = pV.querySelector(".FortsClock"),
            XV = () => {
              PV.setTopBarBottom((null !== VV && void 0 !== VV ? VV : pV).getBoundingClientRect().bottom), PV.refreshRootFont()
            };
          XV();
          const tV = new ResizeObserver(XV);
          return tV.observe(pV), VV && tV.observe(VV), () => {
            tV.disconnect(), PV.setTopBarBottom(0)
          }
        }), [pV, SV, gV, PV]), "round" !== XV.wire[0]) return null;
      const [, ZV, bV, kV, , LV] = XV.wire, TV = bV / kV * 100;
      return (0, OV.jsxs)("div", {
        ref: fV,
        className: jV()("FortsTopBar", `You-${ZV}`, `Phase-${LV}`),
        style: null === SV ? void 0 : {
          top: SV
        },
        children: [(0, OV.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, OV.jsx)(FV, {
            className: "FortsCrestIcon"
          }), (0, OV.jsx)("span", {
            children: tV("snowballFortsHud:ice")
          }), "Ice" === ZV && (0, OV.jsx)("em", {
            children: tV("snowballFortsHud:you")
          })]
        }), (0, OV.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, OV.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${TV}%`
            }
          }), (0, OV.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${TV}%`
            }
          }, bV)]
        }), (0, OV.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, OV.jsx)(KV, {
            className: "FortsCrestIcon"
          }), (0, OV.jsx)("span", {
            children: tV("snowballFortsHud:snow")
          }), "Snow" === ZV && (0, OV.jsx)("em", {
            children: tV("snowballFortsHud:you")
          })]
        }), (0, OV.jsx)(yV, {
          round: XV
        })]
      })
    }));

    function yV(VV) {
      let {
        round: XV
      } = VV;
      const {
        t: PV
      } = (0, cV.F)(), tV = Math.max(0, Math.ceil((0, LV.e)(XV.endsAt)));
      if ("round" !== XV.wire[0]) return null;
      const pV = XV.wire[5],
        fV = "starting" === pV ? Math.ceil(XV.wire[4] / 1e3) : tV;
      return (0, OV.jsxs)("div", {
        className: jV()("FortsClock", {
          Urgent: "starting" !== pV && tV <= 10
        }),
        children: ["blizzard" === pV && (0, OV.jsx)("span", {
          className: "FortsClockTag",
          children: PV("snowballFortsHud:blizzard")
        }), "suddenDeath" === pV && (0, OV.jsx)("span", {
          className: "FortsClockTag",
          children: PV("snowballFortsHud:suddenDeath")
        }), (0, OV.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(fV / 60), ":", String(fV % 60).padStart(2, "0")]
        })]
      })
    }
    const xV = (0, IV.memo)((function(VV) {
      let {
        reticle: XV
      } = VV;
      return (0, OV.jsxs)("div", {
        className: "FortsReticle",
        ref: XV.bindElement,
        children: [(0, OV.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, OV.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, OV.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: NV
            }
          }), (0, OV.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, OV.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, OV.jsx)(FV, {
          className: "FortsReticleHit"
        }), (0, OV.jsx)("div", {
          className: "FortsReticleFrost",
          ref: XV.bindFrost
        })]
      })
    }));

    function HV(VV) {
      let {
        self: XV
      } = VV;
      const {
        frost: PV,
        frostMax: tV,
        frozenEndsAt: pV
      } = XV;
      return PV <= 0 || 0 !== pV ? null : (0, OV.jsxs)(OV.Fragment, {
        children: [(0, OV.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: PV / tV
          }
        }), (0, OV.jsx)("div", {
          className: jV()("FortsFrostBar", {
            Danger: PV >= tV - 1
          }),
          children: Array.from({
            length: tV
          }, ((VV, XV) => (0, OV.jsx)("span", {
            className: jV()({
              Filled: XV < PV
            })
          }, XV)))
        })]
      })
    }

    function mV(VV) {
      let {
        self: XV,
        frozenByName: PV,
        markers: tV
      } = VV;
      const {
        t: pV
      } = (0, cV.F)(), fV = (0, LV.e)(XV.frozenEndsAt), IV = 0 !== XV.frozenEndsAt && fV > 0, SV = (0, LV.e)(XV.protectedEndsAt) > 0 && 0 !== XV.protectedEndsAt;
      return kV("FortsStateFrozen", IV), IV ? (0, OV.jsxs)("div", {
        className: jV()("FortsFrozen", {
          Thawing: XV.thawing
        }),
        children: [(0, OV.jsx)("div", {
          className: "FortsFrost"
        }), (0, OV.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, OV.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, OV.jsx)(FV, {
              className: "FortsFrozenIcon"
            }), pV("snowballFortsHud:frozen")]
          }), PV && (0, OV.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, OV.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: tV.bindArrow,
              children: "\u25b2"
            }), pV("snowballFortsHud:frozenBy", {
              name: PV
            })]
          }), (0, OV.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, OV.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, OV.jsx)("i", {
                style: {
                  animationDuration: `${XV.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*fV-XV.frozenMs)}ms`
                }
              }, XV.frozenEndsAt)
            }), (0, OV.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(fV)
            })]
          }), (0, OV.jsx)("div", {
            className: "FortsFrozenHint",
            children: XV.thawing ? pV("snowballFortsHud:thawing") : pV("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : SV ? (0, OV.jsx)("div", {
        className: "FortsSafe",
        children: pV("snowballFortsHud:safe")
      }) : null
    }
    const VX = (0, IV.memo)((function(VV) {
        let {
          wire: XV,
          markers: PV
        } = VV;
        const {
          t: tV
        } = (0, cV.F)();
        return (0, OV.jsxs)("div", {
          ref: PV.bindRoot,
          className: "FortsMarkers",
          children: [(0, OV.jsxs)("div", {
            ref: PV.bindThawBar,
            className: "FortsThawBar",
            children: [(0, OV.jsx)("span", {
              children: tV("snowballFortsHud:thawingFriend")
            }), (0, OV.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, OV.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, OV.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, OV.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: XV.map(((VV, XV) => {
              let [tV] = VV;
              return "frozenFriend" === tV ? (0, OV.jsxs)("g", {
                ref: PV.bindRing(XV),
                children: [(0, OV.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, OV.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${tV}${XV}`) : null
            }))
          }), XV.map(((VV, XV) => {
            let [pV, , , , fV, , IV] = VV;
            return "streak" === pV ? (0, OV.jsxs)("div", {
              ref: PV.bindMarker(XV),
              className: "FortsMarker Kind-streak",
              children: [(0, OV.jsx)(WV, {
                className: "FortsMarkerIcon"
              }), (0, OV.jsx)("span", {
                children: tV("snowballFortsHud:streak", {
                  count: fV
                })
              })]
            }, `${pV}${XV}`) : "crate" === pV ? (0, OV.jsx)(JV, {
              ref: PV.bindMarker(XV),
              item: null !== IV && void 0 !== IV ? IV : ""
            }, `${pV}${XV}`) : "present" === pV ? (0, OV.jsxs)("div", {
              ref: PV.bindMarker(XV),
              className: "FortsMarker Kind-present",
              children: [(0, OV.jsx)(rV, {
                className: "FortsMarkerIcon"
              }), (0, OV.jsx)("span", {
                children: tV("snowballFortsHud:grab")
              })]
            }, `${pV}${XV}`) : (0, OV.jsxs)("div", {
              ref: PV.bindMarker(XV),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, OV.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, OV.jsx)(FV, {
                  className: "FortsMarkerIcon"
                }), (0, OV.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, OV.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, OV.jsx)("span", {
                className: "FortsThawOut",
                children: tV("snowballFortsHud:thaw")
              }), (0, OV.jsx)("span", {
                className: "FortsThawBlocked",
                children: tV("snowballFortsHud:thawBlocked")
              }), (0, OV.jsxs)("span", {
                className: "FortsThawIn",
                children: [tV("snowballFortsHud:thawStay"), " ", (0, OV.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${pV}${XV}`)
          }))]
        })
      })),
      XX = 180;

    function PX(VV) {
      let {
        toast: XV,
        className: PV
      } = VV;
      const tV = function(VV) {
        const [, XV] = (0, IV.useState)(0);
        (0, IV.useEffect)((() => {
          if (!VV) return;
          const PV = [VV.until, VV.until + XX].map((VV => window.setTimeout((() => {
            XV((VV => VV + 1))
          }), Math.max(0, VV - performance.now()))));
          return () => {
            for (const VV of PV) window.clearTimeout(VV)
          }
        }), [VV]);
        const PV = performance.now();
        if (!VV || PV >= VV.until + XX) return "hidden";
        return PV >= VV.until ? "leaving" : "shown"
      }(XV);
      if ("hidden" === tV || !XV) return null;
      const [, pV, fV, SV, , gV] = XV.wire, ZV = (0, OV.jsxs)("div", {
        className: jV()(PV, `Tone-${SV}`, {
          Leaving: "leaving" === tV,
          HasIcon: !!gV
        }),
        children: [(0, OV.jsx)(aV, {
          icon: gV,
          className: `${PV}Badge`
        }), (0, OV.jsxs)("div", {
          className: `${PV}Text`,
          children: [(0, OV.jsx)("div", {
            className: `${PV}Title`,
            children: pV
          }), fV && (0, OV.jsx)("div", {
            className: `${PV}Detail`,
            children: fV
          })]
        })]
      }, XV.key);
      return "FortsPlate" === PV ? (0, OV.jsx)("div", {
        className: jV()("FortsPlateWrap", {
          Leaving: "leaving" === tV
        }),
        children: ZV
      }, XV.key) : ZV
    }
    var tX = PV(41440),
      pX = PV(41491);
    const fX = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class IX {
      constructor(VV, XV, PV) {
        this.api = VV, this.localPlayerId = XV, this.store = PV, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = SX(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = VV => {
          this.bar = VV ? {
            root: VV,
            fill: VV.querySelector(".FortsThawBarFill"),
            seconds: VV.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = VV => {
          this.root = VV, this.shownSelfFrozen = !1
        }, this.bindArrow = VV => {
          this.arrow = VV, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.AY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = SX()
        }, window.addEventListener("resize", this.AY)
      }
      bindMarker(VV) {
        let XV = this.refs.get(VV);
        return XV || (XV = XV => {
          this.shownFlags.delete(VV), this.shownEdgeDeg.delete(VV), XV ? this.markers.set(VV, {
            marker: XV,
            meter: XV.querySelector(".FortsThawMeterFill"),
            seconds: XV.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(VV)
        }, this.refs.set(VV, XV)), XV
      }
      bindRing(VV) {
        let XV = this.ringRefs.get(VV);
        return XV || (XV = XV => {
          XV ? this.rings.set(VV, {
            group: XV,
            paths: [...XV.querySelectorAll("path")]
          }) : this.rings.delete(VV)
        }, this.ringRefs.set(VV, XV)), XV
      }
      setTopBarBottom(VV) {
        this.topBarBottom = VV
      }
      refreshRootFont() {
        this.rootFontPx = SX()
      }
      frame(VV) {
        const XV = (50 - VV.screenBandPct.y) / 100 * this.viewport.height,
          PV = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + XV
          },
          pV = this.api.checkValid(this.localPlayerId) ? this.api.jU(this.localPlayerId) : null,
          fV = performance.now(),
          IV = this.store.self.frozenEndsAt > fV;
        this.root && IV !== this.shownSelfFrozen && (this.shownSelfFrozen = IV, this.root.classList.toggle("SelfFrozen", IV)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((VV => {
          let [XV] = VV;
          return "frozenFriend" === XV
        })).length));
        let SV = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const gV = (this.touch ? 3 : 2.5) * this.rootFontPx,
          jV = this.store.markers.map(((VV, XV) => XV)).sort(((VV, XV) => {
            var PV, tV;
            return (null !== (PV = fX[this.store.markers[VV][0]]) && void 0 !== PV ? PV : 9) - (null !== (tV = fX[this.store.markers[XV][0]]) && void 0 !== tV ? tV : 9)
          }));
        for (const ZV of jV) {
          const [XV, jV, cV, bV, kV, LV] = this.store.markers[ZV], TV = this.markers.get(ZV);
          if (!TV) continue;
          this.target[0] = jV, this.target[1] = cV + 3.3, this.target[2] = bV;
          const wV = VV.projectWorldPosToViewport(this.target),
            nV = null !== wV && void 0 !== wV ? wV : VV.projectWorldPosToScreenPos(this.target),
            eV = (0, pX.b)({
              x: nV.x,
              y: nV.y,
              text: wV
            }, PV, this.viewport),
            sV = !wV || eV.x !== nV.x || eV.y !== nV.y;
          if (sV && this.touch && eV.y > 55 && (eV.x = Math.min(eV.x, 78)), sV) {
            this.spreadOnEdge(eV);
            const VV = Math.round(180 * Math.atan2((eV.y - 50) / 100 * this.viewport.height, (eV.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(ZV) !== VV && (this.shownEdgeDeg.set(ZV, VV), TV.marker.style.setProperty("--edgeDeg", 5 * VV + "deg"))
          }
          sV || this.spreadOnScreen(eV);
          const YV = !sV && Math.hypot((eV.x - 50) / 100 * this.viewport.width, (eV.y - 50) / 100 * this.viewport.height) < gV;
          if (this.showFlags(ZV, TV.marker, sV, YV), (0, tX.e)(TV.marker, Math.round(100 * eV.x) / 100, Math.round(100 * eV.y) / 100), "frozenFriend" === XV) {
            const XV = pV && !IV ? Math.hypot(pV[0] - jV, pV[2] - bV) : 1 / 0,
              PV = this.runThaw(ZV, TV, XV <= tV, kV, LV, fV);
            XV <= tV && (SV = Math.max(SV, PV)), this.drawRing(ZV, VV, jV, cV, bV, XV)
          }
        }
        this.showBar(SV), this.turnArrow(VV.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.AY), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(VV, XV, PV, tV, fV, IV) {
        let SV = this.thaw.get(VV);
        SV || (SV = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(VV, SV)), PV && !SV.inRange && (SV.enteredAt = IV);
        let gV = 0;
        var jV;
        (fV && (gV = tV + (IV - this.store.markersAt) / pV * 100), PV && (gV = Math.max(gV, (IV - SV.enteredAt) / pV * 100)), gV = PV || fV ? Math.min(100, Math.max(gV, SV.shownPct)) : 0, PV !== SV.inRange && (SV.inRange = PV, XV.marker.classList.toggle("InRange", PV)), Math.round(gV) !== Math.round(SV.shownPct)) && (null === (jV = XV.meter) || void 0 === jV || jV.style.setProperty("stroke-dashoffset", String(100 - Math.round(gV))));
        SV.shownPct = gV;
        const ZV = gX(gV);
        return XV.seconds && ZV !== SV.seconds && (SV.seconds = ZV, XV.seconds.textContent = ZV), gV
      }
      showFlags(VV, XV, PV, tV) {
        const pV = (PV ? 1 : 0) | (tV ? 2 : 0);
        this.shownFlags.get(VV) === pV && this.shownMarkerEls.get(VV) === XV || (this.shownFlags.set(VV, pV), this.shownMarkerEls.set(VV, XV), XV.classList.toggle("AtEdge", PV), XV.classList.toggle("NearCentre", tV))
      }
      spreadOnScreen(VV) {
        const {
          width: XV,
          height: PV
        } = this.viewport;
        for (let tV = 0; tV < 4; tV++) {
          const tV = this.screenPlaced.find((tV => Math.hypot((tV.x - VV.x) / 100 * XV, (tV.y - VV.y) / 100 * PV) < 52));
          if (!tV) break;
          const pV = VV.x >= tV.x ? 1 : -1;
          VV.x = Math.max(2, Math.min(98, tV.x + pV * (60 / XV) * 100))
        }
        this.screenPlaced.push({
          x: VV.x,
          y: VV.y
        })
      }
      spreadOnEdge(VV) {
        const {
          width: XV,
          height: PV
        } = this.viewport, tV = Math.abs(VV.x - 50) / 100 >= Math.abs(VV.y - 50) / 100 - .001 && (VV.x < 10 || VV.x > 90);
        for (let pV = 0; pV < 6; pV++) {
          if (!this.edgePlaced.some((tV => Math.hypot((tV.x - VV.x) / 100 * XV, (tV.y - VV.y) / 100 * PV) < 48))) break;
          tV ? VV.y = Math.min(90, VV.y + 48 / PV * 100) : VV.x = Math.min(90, VV.x + 48 / XV * 100)
        }
        this.edgePlaced.push({
          x: VV.x,
          y: VV.y
        })
      }
      showBar(VV) {
        var XV;
        if (!this.bar) return;
        const PV = Math.round(VV);
        if (PV === this.barShownPct) return;
        const tV = PV >= 0;
        if (tV !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", tV), this.barShownPct = PV, PV < 0) return;
        null === (XV = this.bar.fill) || void 0 === XV || XV.style.setProperty("transform", `scaleX(${PV/100})`);
        const pV = gX(VV);
        this.bar.seconds && pV !== this.barSeconds && (this.barSeconds = pV, this.bar.seconds.textContent = pV)
      }
      keepThawFor(VV) {
        VV !== this.shownCount && (this.shownCount = VV, this.thaw.clear())
      }
      drawRing(VV, XV, PV, pV, fV, IV) {
        var SV;
        const gV = this.rings.get(VV);
        if (!gV) return;
        const jV = IV <= tV;
        gV.group.classList.contains("InRange") !== jV && gV.group.classList.toggle("InRange", jV);
        let ZV = "";
        if (IV <= 24) {
          let VV = !1;
          for (let IV = 0; IV <= 40; IV++) {
            const SV = IV / 40 * Math.PI * 2;
            this.target[0] = PV + Math.cos(SV) * tV, this.target[1] = pV + .06, this.target[2] = fV + Math.sin(SV) * tV;
            const gV = XV.projectWorldPosToViewport(this.target);
            gV ? (ZV += `${VV?"L":"M"}${gV.x.toFixed(2)} ${gV.y.toFixed(2)}`, VV = !0) : VV = !1
          }
        }
        if ((null === (SV = gV.paths[0]) || void 0 === SV ? void 0 : SV.getAttribute("d")) !== ZV)
          for (const tV of gV.paths) tV.setAttribute("d", ZV)
      }
      turnArrow(VV) {
        const [XV, PV, tV] = this.store.frozenBy;
        if (!this.arrow || !XV || !this.api.checkValid(this.localPlayerId)) return;
        const pV = this.api.jU(this.localPlayerId),
          fV = Math.round(180 * (Math.atan2(PV - pV[0], tV - pV[2]) - VV) / Math.PI);
        fV !== this.shownArrowDeg && (this.shownArrowDeg = fV, this.arrow.style.transform = `rotate(${fV}deg)`)
      }
    }
    const SX = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      gX = VV => `${Math.max(0,(100-VV)/100*1.5).toFixed(1)}s`,
      jX = "FortsHudActive";
    class ZX {
      constructor(VV, XV, PV) {
        this.api = VV, this.localPlayerId = XV, this.store = PV, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = VV => {
          this.element = VV, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = VV => {
          this.frostElement = VV
        }, document.body.classList.add(jX)
      }
      frame() {
        const VV = this.element;
        if (!VV) return;
        const XV = performance.now(),
          {
            reloadEndsAt: PV,
            reloadMs: tV,
            frozenEndsAt: pV
          } = this.store.self,
          fV = pV > XV,
          IV = Math.max(0, PV - XV),
          SV = Math.round(48 * (1 - Math.min(1, IV / tV))) / 48;
        SV !== this.shownFill && (this.shownFill = SV, VV.style.setProperty("--fortsReload", String(SV)));
        const gV = 0 === IV;
        gV !== this.shownReady && (gV && !1 === this.shownReady && !fV && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = gV, VV.classList.toggle("Ready", gV)), fV !== this.shownFrozen && (this.shownFrozen = fV, VV.classList.toggle("Frozen", fV))
      }
      hit(VV) {
        let [, XV, PV, tV] = VV;
        if (this.flash("Chip", 250), XV) return this.flash("Hit", 450), void this.showTargetFrost(tV, tV);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * PV), this.showTargetFrost(PV, tV)
      }
      showTargetFrost(VV, XV) {
        const PV = this.frostElement;
        PV && (PV.replaceChildren(...Array.from({
          length: XV
        }, ((XV, PV) => {
          const tV = document.createElement("span");
          return tV.className = PV < VV ? "Filled" : "", tV
        }))), PV.classList.toggle("Full", VV >= XV), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: VV,
          frozenEndsAt: XV
        } = this.store.self, PV = performance.now();
        VV <= PV || XV > PV || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const VV of this.timers.values()) window.clearTimeout(VV);
        document.body.classList.remove(jX), this.element = null
      }
      flash(VV, XV) {
        const PV = this.element;
        PV && (PV.classList.remove(VV), PV.offsetWidth, PV.classList.add(VV), window.clearTimeout(this.timers.get(VV)), this.timers.set(VV, window.setTimeout((() => {
          PV.classList.remove(VV)
        }), XV)))
      }
    }
    var cX = PV(3333),
      bX = PV(112);
    const kX = [22, 7, 22],
      LX = [6, 8],
      TX = .35,
      wX = 1 / .6,
      nX = {
        light: 30,
        heavy: 120
      },
      eX = {
        light: 12,
        heavy: 50
      };
    class sX {
      constructor(VV) {
        this.store = VV, this.tier = (0, bX.isMobile)() ? eX : nX, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(VV, XV) {
        var PV;
        const tV = performance.now(),
          pV = 0 === this.lastMs ? 0 : Math.min(tV - this.lastMs, 250) / 1e3;
        this.lastMs = tV;
        const fV = this.perS();
        if (fV <= 0 || !VV.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + fV * pV, fV / 4);
        const IV = Math.floor(this.budget);
        if (IV < 1) return;
        this.budget -= IV, this.at[0] = XV[0], this.at[1] = XV[1] + 10, this.at[2] = XV[2];
        const SV = null !== (PV = this.system) && void 0 !== PV ? PV : this.create(VV);
        SV.moveTo(this.at, kX), SV.emit(IV)
      }
      dispose() {
        var VV;
        null === (VV = this.system) || void 0 === VV || VV.dispose(), this.system = null
      }
      perS() {
        const VV = this.store.round.wire;
        return "round" !== VV[0] ? 0 : "blizzard" === VV[5] || "suddenDeath" === VV[5] ? this.tier.heavy : this.tier.light
      }
      create(VV) {
        return this.system = VV.createParticles({
          texture: "square_particle",
          yc: Math.ceil(this.tier.heavy * LX[1]),
          minLifeTime: LX[0] / wX,
          maxLifeTime: LX[1] / wX,
          minEmitPower: 2 * wX,
          maxEmitPower: 2 * wX * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [TX, -1, TX],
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
          blendMode: cX.g.Standard
        }, {
          pos: this.at,
          half: kX
        }), this.system
      }
    }
    class YX {
      constructor(VV) {
        this.api = VV, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(VV, XV, PV) {
        const tV = document.createElement("div");
        tV.className = PV ? "FortsSplat Froze" : "FortsSplat", tV.hidden = !0;
        for (let pV = 0; pV < 8; pV++) {
          const VV = document.createElement("i");
          VV.style.rotate = 45 * pV + "deg", tV.append(VV)
        }
        if (PV) {
          const VV = document.createElement("b");
          VV.textContent = "FROZEN!", tV.append(VV)
        }
        this.root.append(tV), this.splats.push({
          element: tV,
          victimId: VV,
          feet: XV,
          until: performance.now() + (PV ? 800 : 450)
        })
      }
      frame(VV) {
        if (0 === this.splats.length) return;
        const XV = performance.now();
        this.splats = this.splats.filter((PV => {
          var tV;
          if (XV >= PV.until) return PV.element.remove(), !1;
          const pV = null !== (tV = this.api.getPositionView(PV.victimId)) && void 0 !== tV ? tV : PV.feet;
          this.target[0] = pV[0], this.target[1] = pV[1] + 1.1, this.target[2] = pV[2];
          const fV = VV.projectWorldPosToViewport(this.target);
          return (0, tX.f)(PV.element, !fV), fV && (0, tX.e)(PV.element, fV.x, fV.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const UX = function(VV, XV, PV, tV) {
      let {
        localPlayerId: pV
      } = tV;
      const fV = new EV;
      let gV = null,
        jV = null,
        ZV = null;
      const cV = new sX(fV);
      let bV = null,
        kV = null;
      return {
        onCreate: VV => {
          bV = VV, gV = new ZX(VV, pV, fV), jV = new IX(VV, pV, fV), ZV = new YX(VV), kV = (0, SV.U)((0, IV.createElement)(MV, {
            store: fV,
            reticle: gV,
            markers: jV
          }))
        },
        onClose: () => {
          var VV, XV, PV, tV;
          null === (VV = kV) || void 0 === VV || VV(), null === (XV = gV) || void 0 === XV || XV.dispose(), gV = null, null === (PV = jV) || void 0 === PV || PV.dispose(), jV = null, null === (tV = ZV) || void 0 === tV || tV.dispose(), ZV = null, cV.dispose(), bV = null
        },
        onAfterRender: (VV, XV) => {
          var PV, tV, fV;
          null === (PV = gV) || void 0 === PV || PV.frame(), null === (tV = jV) || void 0 === tV || tV.frame(XV), null === (fV = ZV) || void 0 === fV || fV.frame(XV), bV && cV.onAfterRender(bV, bV.getPositionView(pV))
        },
        onPlayerClick: VV => {
          var XV;
          VV === pV && (null === (XV = gV) || void 0 === XV || XV.tapped())
        },
        onReceivedMessageFromServer: (VV, XV) => {
          switch (VV) {
            case "fortsRound":
              fV.receiveRound(XV);
              break;
            case "fortsSelf":
              fV.receiveSelf(XV);
              break;
            case "fortsToast":
              fV.receiveToast(XV);
              break;
            case "fortsHit": {
              var PV, tV;
              const VV = XV;
              null === (PV = gV) || void 0 === PV || PV.hit(VV), null === (tV = ZV) || void 0 === tV || tV.add(VV[4], [VV[5], VV[6], VV[7]], VV[1]);
              break
            }
            case "fortsFrozenBy":
              fV.receiveFrozenBy(XV);
              break;
            case "fortsMarkers":
              fV.receiveMarkers(XV);
              break;
            case "fortsBoard":
              fV.receiveBoard(XV);
              break;
            case "fortsItem":
              fV.receiveItem(XV);
              break;
            case "fortsRoundEnd":
              fV.receiveRoundEnd(XV)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);