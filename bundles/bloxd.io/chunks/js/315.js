export const id = 315;
export const ids = [315];
export const modules = {
  43489: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => qp
    });
    const Zx = 2.5,
      Px = 1500,
      Ux = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var bx = gx(74),
      Fx = gx(3903),
      fx = gx(1352),
      zx = gx.n(fx),
      kx = gx(40193),
      sx = gx(1429),
      ax = gx(1764);

    function wx(xx, px) {
      (0, bx.useLayoutEffect)((() => {
        if (!px) return;
        const gx = document.documentElement.classList;
        return gx.add(xx), () => {
          gx.remove(xx)
        }
      }), [xx, px])
    }
    var Nx = gx(40219),
      lx = gx(32);
    const Ix = "fortsRoundChanged",
      cx = "fortsSelfChanged",
      vx = "fortsToastChanged",
      dx = "fortsMarkersChanged",
      Yx = "fortsRoundEndChanged",
      qx = "fortsFrozenByChanged",
      hx = "fortsItemChanged",
      nx = "fortsBoardChanged";
    class ox {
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
      receiveRound(xx) {
        let px = "round" === xx[0] && "starting" !== xx[5] ? performance.now() + xx[4] : 0;
        const gx = this.round.endsAt;
        0 !== px && 0 !== gx && Math.abs(px - gx) < 1e3 && (px = gx), this.round = {
          wire: xx,
          endsAt: px
        }, "round" === xx[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), lx.m.Ak(Ix, this.round, !0)
      }
      receiveSelf(xx) {
        let [px, gx, Zx, Px, Ux, bx, Fx] = xx;
        const fx = performance.now(),
          zx = this.self.frozenEndsAt > fx;
        this.self = {
          reloadEndsAt: fx + px,
          reloadMs: Math.max(1, gx),
          frozenEndsAt: Zx > 0 ? fx + Zx : 0,
          frozenMs: Zx > 0 ? zx ? this.self.frozenMs : Zx : 1,
          thawing: Px,
          protectedEndsAt: Ux > 0 ? fx + Ux : 0,
          frost: bx,
          frostMax: Math.max(1, Fx)
        }, lx.m.Ak(cx, this.self, !0)
      }
      receiveToast(xx) {
        this.toasts = {
          ...this.toasts,
          [xx[0]]: {
            wire: xx,
            key: ++this.toastKey,
            until: performance.now() + xx[4]
          }
        }, lx.m.Ak(vx, this.toasts, !0)
      }
      receiveMarkers(xx) {
        this.markers = xx, this.markersAt = performance.now(), lx.m.Ak(dx, this.markers, !0)
      }
      receiveRoundEnd(xx) {
        const px = "roundEnd" === xx[0] ? performance.now() + xx[6] : 0;
        this.roundEnd = {
          wire: xx,
          key: this.roundEnd.key + 1,
          nextAt: px
        }, lx.m.Ak(Yx, this.roundEnd, !0)
      }
      receiveItem(xx) {
        let [px, gx, Zx, Px] = xx;
        this.item = {
          item: px,
          charges: gx,
          endsAt: performance.now() + Zx,
          ms: Math.max(1, Px)
        }, lx.m.Ak(hx, this.item, !0)
      }
      receiveBoard(xx) {
        this.board = xx, lx.m.Ak(nx, this.board, !0)
      }
      receiveFrozenBy(xx) {
        this.frozenBy = xx, lx.m.Ak(qx, this.frozenBy, !0)
      }
    }
    var Lx = gx(1526);

    function Tx(xx) {
      let {
        className: px
      } = xx;
      return (0, Lx.jsx)("svg", {
        className: px,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, Lx.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((xx => (0, Lx.jsxs)("g", {
            transform: `rotate(${xx})`,
            children: [(0, Lx.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, Lx.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, Lx.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, xx)))
        })
      })
    }

    function Cx(xx) {
      let {
        className: px
      } = xx;
      return (0, Lx.jsxs)("svg", {
        className: px,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, Lx.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, Lx.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, Lx.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, Lx.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Lx.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, Lx.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, Lx.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function Hx(xx) {
      let {
        className: px
      } = xx;
      return (0, Lx.jsxs)("svg", {
        className: px,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, Lx.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, Lx.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, Lx.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, Lx.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Bx(xx) {
      let {
        className: px
      } = xx;
      return (0, Lx.jsx)("svg", {
        className: px,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Lx.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const ex = {
      gift: {
        Icon: Hx,
        fill: "Gold"
      },
      crate: {
        Icon: function(xx) {
          let {
            className: px
          } = xx;
          return (0, Lx.jsxs)("svg", {
            className: px,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Lx.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Lx.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, Lx.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, Lx.jsx)("rect", {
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
        Icon: function(xx) {
          let {
            className: px
          } = xx;
          return (0, Lx.jsxs)("svg", {
            className: px,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Lx.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Lx.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Lx.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Lx.jsx)("path", {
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
        Icon: function(xx) {
          let {
            className: px
          } = xx;
          return (0, Lx.jsxs)("svg", {
            className: px,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Lx.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Lx.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, Lx.jsx)("path", {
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
        Icon: function(xx) {
          let {
            className: px
          } = xx;
          return (0, Lx.jsxs)("svg", {
            className: px,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Lx.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, Lx.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, Lx.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, Lx.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, Lx.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Lx.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, Lx.jsx)("circle", {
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
        Icon: function(xx) {
          let {
            className: px
          } = xx;
          return (0, Lx.jsxs)("svg", {
            className: px,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Lx.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, Lx.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Lx.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Lx.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, Lx.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, Lx.jsx)("circle", {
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
        Icon: function(xx) {
          let {
            className: px
          } = xx;
          return (0, Lx.jsxs)("svg", {
            className: px,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Lx.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, Lx.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: Tx,
        fill: "Ice"
      },
      snowman: {
        Icon: Cx,
        fill: "Ice"
      },
      star: {
        Icon: Bx,
        fill: "Pine"
      },
      wall: {
        Icon: function(xx) {
          let {
            className: px
          } = xx;
          return (0, Lx.jsxs)("svg", {
            className: px,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, Lx.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, Lx.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function Xx(xx) {
      let {
        icon: px,
        className: gx
      } = xx;
      if (!px || !(px in ex)) return null;
      const {
        Icon: Zx,
        fill: Px
      } = ex[px];
      return (0, Lx.jsx)("div", {
        className: `FortsBadge Fill-${Px}${gx?` ${gx}`:""}`,
        children: (0, Lx.jsx)(Zx, {})
      })
    }
    var yx = gx(37116);

    function Dx(xx) {
      const [px, gx] = (0, bx.useState)(null);
      return (0, bx.useLayoutEffect)((() => {
        if (!xx) return;
        const px = [yx.f, yx.i].map((xx => document.querySelector(`.${xx}`))).filter((xx => null !== xx)),
          Zx = () => {
            const Zx = xx.getBoundingClientRect();
            let Px = null;
            for (const xx of px) {
              const px = xx.getBoundingClientRect();
              var Ux;
              if (px.width > 0 && Zx.left < px.right + yx.c && Zx.right > px.left - yx.c) Px = Math.max(null !== (Ux = Px) && void 0 !== Ux ? Ux : 0, Math.ceil(px.bottom) + yx.c / 2)
            }
            gx(Px)
          };
        Zx();
        const Px = new ResizeObserver(Zx);
        Px.observe(xx);
        for (const xx of px) Px.observe(xx);
        return window.addEventListener("resize", Zx), () => {
          Px.disconnect(), window.removeEventListener("resize", Zx)
        }
      }), [xx]), px
    }
    const Jx = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Qx = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function Kx(xx) {
      let {
        toast: px,
        team: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)(), Px = function(xx) {
        const [, px] = (0, bx.useState)(0);
        return (0, bx.useEffect)((() => {
          const gx = xx ? xx.until - performance.now() : 0;
          if (gx <= 0) return;
          const Zx = window.setTimeout((() => {
            px((xx => xx + 1))
          }), gx);
          return () => {
            window.clearTimeout(Zx)
          }
        }), [xx]), null !== xx && xx.until > performance.now()
      }(px), [Ux, Fx] = (0, bx.useState)(null), fx = Dx(Ux), kx = Boolean(Px && px);
      return wx("FortsStateIntro", kx), kx && px ? (0, Lx.jsxs)("div", {
        ref: Fx,
        className: zx()("FortsIntro", `Team-${gx}`),
        style: null === fx ? void 0 : {
          top: fx
        },
        children: [px.wire[1] && (0, Lx.jsx)("div", {
          className: "FortsIntroMap",
          children: px.wire[1]
        }), (0, Lx.jsx)("div", {
          className: "FortsIntroLead",
          children: Zx("snowballFortsHud:youreOn")
        }), (0, Lx.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === gx ? (0, Lx.jsx)(Tx, {
            className: "FortsIntroCrest"
          }) : (0, Lx.jsx)(Cx, {
            className: "FortsIntroCrest"
          }), Zx(ix[gx])]
        }), (0, Lx.jsx)("div", {
          className: "FortsIntroGoal",
          children: px.wire[2]
        }), (0, Lx.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, Lx.jsx)(Wx, {
            icon: "snowflake",
            text: Zx("snowballFortsHud:stepThrow")
          }), (0, Lx.jsx)(Wx, {
            icon: "wall",
            text: Zx("snowballFortsHud:stepBuild")
          }), (0, Lx.jsx)(Wx, {
            icon: "snowman",
            text: Zx("snowballFortsHud:stepThaw")
          })]
        })]
      }, px.key) : null
    }

    function Wx(xx) {
      let {
        icon: px,
        text: gx
      } = xx;
      return (0, Lx.jsxs)("div", {
        className: "FortsStep",
        children: [(0, Lx.jsx)(Xx, {
          icon: px,
          className: "FortsStepBadge"
        }), (0, Lx.jsx)("span", {
          children: gx
        })]
      })
    }
    const tx = (0, bx.memo)((function(xx) {
      let {
        store: px
      } = xx;
      const {
        t: gx
      } = (0, sx.D)(), Zx = (0, ax.h)(Yx, px.roundEnd), Px = Math.max(0, Math.ceil((0, Nx.d)(Zx.nextAt))), Ux = "roundEnd" === Zx.wire[0];
      if (wx("FortsStateRoundOver", Ux), !Ux) return null;
      const [, bx, Fx, fx, kx, lx, , Ix] = Zx.wire;
      return (0, Lx.jsxs)("div", {
        className: zx()("FortsRoundEnd", `Result-${bx}`, Fx && `Winner-${Fx}`),
        children: [(0, Lx.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, Lx.jsx)("div", {
            className: "FortsRibbon",
            children: (0, Lx.jsx)("span", {
              children: gx(Jx[bx])
            })
          })
        }), Fx && (0, Lx.jsx)("div", {
          className: "FortsRoundEndSub",
          children: gx("snowballFortsHud:teamWins", {
            team: gx(ix[Fx])
          })
        }), (0, Lx.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, Lx.jsx)(Tx, {
            className: "FortsRoundEndCrest Ice"
          }), (0, Lx.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, Lx.jsx)("i", {
              style: {
                width: fx / kx * 100 + "%"
              }
            }), (0, Lx.jsx)("b", {
              style: {
                left: fx / kx * 100 + "%"
              }
            })]
          }), (0, Lx.jsx)(Cx, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), lx.length > 0 && (0, Lx.jsx)("div", {
          className: "FortsAwards",
          children: lx.map((xx => {
            let [px, Zx, Px, Ux] = xx;
            return (0, Lx.jsxs)("div", {
              className: zx()("FortsAward", `Team-${Ux}`),
              children: [(0, Lx.jsx)("div", {
                className: "FortsAwardTitle",
                children: gx(Qx[px].title)
              }), (0, Lx.jsx)("div", {
                className: zx()("FortsAwardName", {
                  Long: Zx.length > 14
                }),
                children: Zx
              }), (0, Lx.jsx)("div", {
                className: "FortsAwardValue",
                children: gx(Qx[px].count, {
                  count: Px
                })
              })]
            }, px)
          }))
        }), (0, Lx.jsxs)("div", {
          className: "FortsNextRound",
          children: [gx("snowballFortsHud:nextRound", {
            seconds: Px
          }), Ix && (0, Lx.jsx)("b", {
            children: gx("snowballFortsHud:nextMap", {
              map: Ix
            })
          })]
        })]
      }, Zx.key)
    }));

    function Ox(xx) {
      let {
        store: px
      } = xx;
      const {
        t: gx
      } = (0, sx.D)(), [Zx, Px] = (0, ax.h)(nx, px.board);
      return Zx || 0 !== Px.length ? (0, Lx.jsxs)("div", {
        className: "FortsStarBoard",
        children: [Zx && (0, Lx.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [gx("snowballFortsHud:nextMapLabel"), (0, Lx.jsx)("b", {
            children: Zx
          })]
        }), Px.length > 0 && (0, Lx.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, Lx.jsx)(Bx, {
            className: "FortsStarBoardIcon"
          }), gx("snowballFortsHud:starBoard")]
        }), Px.map(((xx, px) => {
          let [gx, Zx] = xx;
          return (0, Lx.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, Lx.jsx)("b", {
              children: px + 1
            }), (0, Lx.jsx)("span", {
              children: gx
            }), (0, Lx.jsxs)("em", {
              children: ["\u2b50 ", Zx]
            })]
          }, gx)
        })), Px.length > 0 && (0, Lx.jsx)("div", {
          className: "FortsStarBoardHint",
          children: gx("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const Vx = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      Mx = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function Gx(xx) {
      let {
        store: px
      } = xx;
      const {
        t: gx
      } = (0, sx.D)(), Zx = (0, ax.h)(hx, px.item), Px = (0, Nx.d)(Zx.endsAt);
      if (!Zx.item || Px <= 0) return null;
      const bx = Ux[Zx.item];
      return (0, Lx.jsxs)("div", {
        className: zx()("FortsItemChip", `Item-${Zx.item}`),
        children: [(0, Lx.jsx)(Xx, {
          icon: Zx.item,
          className: "FortsItemBadge"
        }), (0, Lx.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, Lx.jsxs)("div", {
            className: "FortsItemName",
            children: [gx(Vx[Zx.item]), bx > 0 && (0, Lx.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: bx
              }, ((xx, px) => (0, Lx.jsx)("i", {
                className: zx()({
                  Spent: px >= Zx.charges
                })
              }, px)))
            })]
          }), (0, Lx.jsx)("div", {
            className: "FortsItemHint",
            children: gx(Mx[Zx.item])
          }), (0, Lx.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, Lx.jsx)("i", {
              style: {
                animationDuration: `${Zx.ms}ms`,
                animationDelay: `${Math.round(1e3*Px-Zx.ms)}ms`
              }
            })
          })]
        })]
      }, `${Zx.item}${Zx.endsAt}`)
    }
    const Sx = (0, bx.forwardRef)((function(xx, px) {
        let {
          item: gx
        } = xx;
        const {
          t: Zx
        } = (0, sx.D)(), {
          Icon: Px,
          fill: Ux
        } = ex[gx && gx in ex ? gx : "crate"];
        return (0, Lx.jsxs)("div", {
          ref: px,
          className: "FortsMarker Kind-crate",
          children: [(0, Lx.jsx)("div", {
            className: `FortsCrateBadge Fill-${Ux}`,
            children: (0, Lx.jsx)(Px, {
              className: "FortsMarkerIcon"
            })
          }), (0, Lx.jsx)("span", {
            children: Zx(gx && gx in Vx ? Vx[gx] : "snowballFortsHud:grab")
          })]
        })
      })),
      ux = 2 * Math.PI * 15,
      ix = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function rx(xx) {
      let {
        store: px,
        reticle: gx,
        markers: Zx
      } = xx;
      const Px = (0, ax.h)(Ix, px.round),
        Ux = (0, ax.h)(cx, px.self),
        bx = (0, ax.h)(vx, px.toasts),
        Fx = (0, ax.h)(dx, px.markers),
        fx = (0, ax.h)(qx, px.frozenBy),
        zx = "roundEnd" === (0, ax.h)(Yx, px.roundEnd).wire[0],
        sx = "round" === Px.wire[0] ? Px.wire[1] : null;
      return (0, Lx.jsxs)(Lx.Fragment, {
        children: [(0, Lx.jsx)(xp, {
          wire: Fx,
          markers: Zx
        }), (0, Lx.jsx)(Ax, {
          self: Ux,
          frozenByName: fx[0],
          markers: Zx
        }), !zx && (0, Lx.jsx)(mx, {
          round: Px,
          markers: Zx
        }), (0, Lx.jsx)(jx, {
          reticle: gx
        }), (0, Lx.jsx)(Rx, {
          self: Ux
        }), (0, Lx.jsx)(gp, {
          toast: bx.big,
          className: "FortsBig"
        }), sx && (0, Lx.jsx)(Kx, {
          toast: bx.intro,
          team: sx
        }), (0, Lx.jsx)(tx, {
          store: px
        }), !sx && !zx && (0, Lx.jsx)(Ox, {
          store: px
        }), (0, Lx.jsxs)(kx.g, {
          children: [(0, Lx.jsx)(Gx, {
            store: px
          }), (0, Lx.jsx)(gp, {
            toast: bx.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const mx = (0, bx.memo)((function(xx) {
      let {
        round: px,
        markers: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)(), [Px, Ux] = (0, bx.useState)(null), Fx = Dx(Px), fx = "round" === px.wire[0] ? px.wire[5] : null;
      if ((0, bx.useLayoutEffect)((() => {
          if (!Px) return;
          const xx = Px.querySelector(".FortsClock"),
            px = () => {
              gx.setTopBarBottom((null !== xx && void 0 !== xx ? xx : Px).getBoundingClientRect().bottom), gx.refreshRootFont()
            };
          px();
          const Zx = new ResizeObserver(px);
          return Zx.observe(Px), xx && Zx.observe(xx), () => {
            Zx.disconnect(), gx.setTopBarBottom(0)
          }
        }), [Px, Fx, fx, gx]), "round" !== px.wire[0]) return null;
      const [, kx, ax, wx, , Nx] = px.wire, lx = ax / wx * 100;
      return (0, Lx.jsxs)("div", {
        ref: Ux,
        className: zx()("FortsTopBar", `You-${kx}`, `Phase-${Nx}`),
        style: null === Fx ? void 0 : {
          top: Fx
        },
        children: [(0, Lx.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, Lx.jsx)(Tx, {
            className: "FortsCrestIcon"
          }), (0, Lx.jsx)("span", {
            children: Zx("snowballFortsHud:ice")
          }), "Ice" === kx && (0, Lx.jsx)("em", {
            children: Zx("snowballFortsHud:you")
          })]
        }), (0, Lx.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, Lx.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${lx}%`
            }
          }), (0, Lx.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${lx}%`
            }
          }, ax)]
        }), (0, Lx.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, Lx.jsx)(Cx, {
            className: "FortsCrestIcon"
          }), (0, Lx.jsx)("span", {
            children: Zx("snowballFortsHud:snow")
          }), "Snow" === kx && (0, Lx.jsx)("em", {
            children: Zx("snowballFortsHud:you")
          })]
        }), (0, Lx.jsx)(Ex, {
          round: px
        })]
      })
    }));

    function Ex(xx) {
      let {
        round: px
      } = xx;
      const {
        t: gx
      } = (0, sx.D)(), Zx = Math.max(0, Math.ceil((0, Nx.d)(px.endsAt)));
      if ("round" !== px.wire[0]) return null;
      const Px = px.wire[5],
        Ux = "starting" === Px ? Math.ceil(px.wire[4] / 1e3) : Zx;
      return (0, Lx.jsxs)("div", {
        className: zx()("FortsClock", {
          Urgent: "starting" !== Px && Zx <= 10
        }),
        children: ["blizzard" === Px && (0, Lx.jsx)("span", {
          className: "FortsClockTag",
          children: gx("snowballFortsHud:blizzard")
        }), "suddenDeath" === Px && (0, Lx.jsx)("span", {
          className: "FortsClockTag",
          children: gx("snowballFortsHud:suddenDeath")
        }), (0, Lx.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Ux / 60), ":", String(Ux % 60).padStart(2, "0")]
        })]
      })
    }
    const jx = (0, bx.memo)((function(xx) {
      let {
        reticle: px
      } = xx;
      return (0, Lx.jsxs)("div", {
        className: "FortsReticle",
        ref: px.bindElement,
        children: [(0, Lx.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, Lx.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, Lx.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: ux
            }
          }), (0, Lx.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, Lx.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, Lx.jsx)(Tx, {
          className: "FortsReticleHit"
        }), (0, Lx.jsx)("div", {
          className: "FortsReticleFrost",
          ref: px.bindFrost
        })]
      })
    }));

    function Rx(xx) {
      let {
        self: px
      } = xx;
      const {
        frost: gx,
        frostMax: Zx,
        frozenEndsAt: Px
      } = px;
      return gx <= 0 || 0 !== Px ? null : (0, Lx.jsxs)(Lx.Fragment, {
        children: [(0, Lx.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: gx / Zx
          }
        }), (0, Lx.jsx)("div", {
          className: zx()("FortsFrostBar", {
            Danger: gx >= Zx - 1
          }),
          children: Array.from({
            length: Zx
          }, ((xx, px) => (0, Lx.jsx)("span", {
            className: zx()({
              Filled: px < gx
            })
          }, px)))
        })]
      })
    }

    function Ax(xx) {
      let {
        self: px,
        frozenByName: gx,
        markers: Zx
      } = xx;
      const {
        t: Px
      } = (0, sx.D)(), Ux = (0, Nx.d)(px.frozenEndsAt), bx = 0 !== px.frozenEndsAt && Ux > 0, Fx = (0, Nx.d)(px.protectedEndsAt) > 0 && 0 !== px.protectedEndsAt;
      return wx("FortsStateFrozen", bx), bx ? (0, Lx.jsxs)("div", {
        className: zx()("FortsFrozen", {
          Thawing: px.thawing
        }),
        children: [(0, Lx.jsx)("div", {
          className: "FortsFrost"
        }), (0, Lx.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, Lx.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, Lx.jsx)(Tx, {
              className: "FortsFrozenIcon"
            }), Px("snowballFortsHud:frozen")]
          }), gx && (0, Lx.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, Lx.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: Zx.bindArrow,
              children: "\u25b2"
            }), Px("snowballFortsHud:frozenBy", {
              name: gx
            })]
          }), (0, Lx.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, Lx.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, Lx.jsx)("i", {
                style: {
                  animationDuration: `${px.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Ux-px.frozenMs)}ms`
                }
              }, px.frozenEndsAt)
            }), (0, Lx.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Ux)
            })]
          }), (0, Lx.jsx)("div", {
            className: "FortsFrozenHint",
            children: px.thawing ? Px("snowballFortsHud:thawing") : Px("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : Fx ? (0, Lx.jsx)("div", {
        className: "FortsSafe",
        children: Px("snowballFortsHud:safe")
      }) : null
    }
    const xp = (0, bx.memo)((function(xx) {
        let {
          wire: px,
          markers: gx
        } = xx;
        const {
          t: Zx
        } = (0, sx.D)();
        return (0, Lx.jsxs)("div", {
          ref: gx.bindRoot,
          className: "FortsMarkers",
          children: [(0, Lx.jsxs)("div", {
            ref: gx.bindThawBar,
            className: "FortsThawBar",
            children: [(0, Lx.jsx)("span", {
              children: Zx("snowballFortsHud:thawingFriend")
            }), (0, Lx.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, Lx.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, Lx.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, Lx.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: px.map(((xx, px) => {
              let [Zx] = xx;
              return "frozenFriend" === Zx ? (0, Lx.jsxs)("g", {
                ref: gx.bindRing(px),
                children: [(0, Lx.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, Lx.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${Zx}${px}`) : null
            }))
          }), px.map(((xx, px) => {
            let [Px, , , , Ux, , bx] = xx;
            return "streak" === Px ? (0, Lx.jsxs)("div", {
              ref: gx.bindMarker(px),
              className: "FortsMarker Kind-streak",
              children: [(0, Lx.jsx)(Bx, {
                className: "FortsMarkerIcon"
              }), (0, Lx.jsx)("span", {
                children: Zx("snowballFortsHud:streak", {
                  count: Ux
                })
              })]
            }, `${Px}${px}`) : "crate" === Px ? (0, Lx.jsx)(Sx, {
              ref: gx.bindMarker(px),
              item: null !== bx && void 0 !== bx ? bx : ""
            }, `${Px}${px}`) : "present" === Px ? (0, Lx.jsxs)("div", {
              ref: gx.bindMarker(px),
              className: "FortsMarker Kind-present",
              children: [(0, Lx.jsx)(Hx, {
                className: "FortsMarkerIcon"
              }), (0, Lx.jsx)("span", {
                children: Zx("snowballFortsHud:grab")
              })]
            }, `${Px}${px}`) : (0, Lx.jsxs)("div", {
              ref: gx.bindMarker(px),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, Lx.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, Lx.jsx)(Tx, {
                  className: "FortsMarkerIcon"
                }), (0, Lx.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, Lx.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, Lx.jsx)("span", {
                className: "FortsThawOut",
                children: Zx("snowballFortsHud:thaw")
              }), (0, Lx.jsx)("span", {
                className: "FortsThawBlocked",
                children: Zx("snowballFortsHud:thawBlocked")
              }), (0, Lx.jsxs)("span", {
                className: "FortsThawIn",
                children: [Zx("snowballFortsHud:thawStay"), " ", (0, Lx.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${Px}${px}`)
          }))]
        })
      })),
      pp = 180;

    function gp(xx) {
      let {
        toast: px,
        className: gx
      } = xx;
      const Zx = function(xx) {
        const [, px] = (0, bx.useState)(0);
        (0, bx.useEffect)((() => {
          if (!xx) return;
          const gx = [xx.until, xx.until + pp].map((xx => window.setTimeout((() => {
            px((xx => xx + 1))
          }), Math.max(0, xx - performance.now()))));
          return () => {
            for (const xx of gx) window.clearTimeout(xx)
          }
        }), [xx]);
        const gx = performance.now();
        if (!xx || gx >= xx.until + pp) return "hidden";
        return gx >= xx.until ? "leaving" : "shown"
      }(px);
      if ("hidden" === Zx || !px) return null;
      const [, Px, Ux, Fx, , fx] = px.wire, kx = (0, Lx.jsxs)("div", {
        className: zx()(gx, `Tone-${Fx}`, {
          Leaving: "leaving" === Zx,
          HasIcon: !!fx
        }),
        children: [(0, Lx.jsx)(Xx, {
          icon: fx,
          className: `${gx}Badge`
        }), (0, Lx.jsxs)("div", {
          className: `${gx}Text`,
          children: [(0, Lx.jsx)("div", {
            className: `${gx}Title`,
            children: Px
          }), Ux && (0, Lx.jsx)("div", {
            className: `${gx}Detail`,
            children: Ux
          })]
        })]
      }, px.key);
      return "FortsPlate" === gx ? (0, Lx.jsx)("div", {
        className: zx()("FortsPlateWrap", {
          Leaving: "leaving" === Zx
        }),
        children: kx
      }, px.key) : kx
    }
    var Zp = gx(42150),
      Pp = gx(42211);
    const Up = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class bp {
      constructor(xx, px, gx) {
        this.api = xx, this.localPlayerId = px, this.store = gx, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Fp(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = xx => {
          this.bar = xx ? {
            root: xx,
            fill: xx.querySelector(".FortsThawBarFill"),
            seconds: xx.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = xx => {
          this.root = xx, this.shownSelfFrozen = !1
        }, this.bindArrow = xx => {
          this.arrow = xx, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.wq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = Fp()
        }, window.addEventListener("resize", this.wq)
      }
      bindMarker(xx) {
        let px = this.refs.get(xx);
        return px || (px = px => {
          this.shownFlags.delete(xx), this.shownEdgeDeg.delete(xx), px ? this.markers.set(xx, {
            marker: px,
            meter: px.querySelector(".FortsThawMeterFill"),
            seconds: px.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(xx)
        }, this.refs.set(xx, px)), px
      }
      bindRing(xx) {
        let px = this.ringRefs.get(xx);
        return px || (px = px => {
          px ? this.rings.set(xx, {
            group: px,
            paths: [...px.querySelectorAll("path")]
          }) : this.rings.delete(xx)
        }, this.ringRefs.set(xx, px)), px
      }
      setTopBarBottom(xx) {
        this.topBarBottom = xx
      }
      refreshRootFont() {
        this.rootFontPx = Fp()
      }
      frame(xx) {
        const px = (50 - xx.screenBandPct.y) / 100 * this.viewport.height,
          gx = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + px
          },
          Px = this.api.checkValid(this.localPlayerId) ? this.api.Qq(this.localPlayerId) : null,
          Ux = performance.now(),
          bx = this.store.self.frozenEndsAt > Ux;
        this.root && bx !== this.shownSelfFrozen && (this.shownSelfFrozen = bx, this.root.classList.toggle("SelfFrozen", bx)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((xx => {
          let [px] = xx;
          return "frozenFriend" === px
        })).length));
        let Fx = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const fx = (this.touch ? 3 : 2.5) * this.rootFontPx,
          zx = this.store.markers.map(((xx, px) => px)).sort(((xx, px) => {
            var gx, Zx;
            return (null !== (gx = Up[this.store.markers[xx][0]]) && void 0 !== gx ? gx : 9) - (null !== (Zx = Up[this.store.markers[px][0]]) && void 0 !== Zx ? Zx : 9)
          }));
        for (const kx of zx) {
          const [px, zx, sx, ax, wx, Nx] = this.store.markers[kx], lx = this.markers.get(kx);
          if (!lx) continue;
          this.target[0] = zx, this.target[1] = sx + 3.3, this.target[2] = ax;
          const Ix = xx.projectWorldPosToViewport(this.target),
            cx = null !== Ix && void 0 !== Ix ? Ix : xx.projectWorldPosToScreenPos(this.target),
            vx = (0, Pp.c)({
              x: cx.x,
              y: cx.y,
              text: Ix
            }, gx, this.viewport),
            dx = !Ix || vx.x !== cx.x || vx.y !== cx.y;
          if (dx && this.touch && vx.y > 55 && (vx.x = Math.min(vx.x, 78)), dx) {
            this.spreadOnEdge(vx);
            const xx = Math.round(180 * Math.atan2((vx.y - 50) / 100 * this.viewport.height, (vx.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(kx) !== xx && (this.shownEdgeDeg.set(kx, xx), lx.marker.style.setProperty("--edgeDeg", 5 * xx + "deg"))
          }
          dx || this.spreadOnScreen(vx);
          const Yx = !dx && Math.hypot((vx.x - 50) / 100 * this.viewport.width, (vx.y - 50) / 100 * this.viewport.height) < fx;
          if (this.showFlags(kx, lx.marker, dx, Yx), (0, Zp.c)(lx.marker, Math.round(100 * vx.x) / 100, Math.round(100 * vx.y) / 100), "frozenFriend" === px) {
            const px = Px && !bx ? Math.hypot(Px[0] - zx, Px[2] - ax) : 1 / 0,
              gx = this.runThaw(kx, lx, px <= Zx, wx, Nx, Ux);
            px <= Zx && (Fx = Math.max(Fx, gx)), this.drawRing(kx, xx, zx, sx, ax, px)
          }
        }
        this.showBar(Fx), this.turnArrow(xx.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.wq), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(xx, px, gx, Zx, Ux, bx) {
        let Fx = this.thaw.get(xx);
        Fx || (Fx = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(xx, Fx)), gx && !Fx.inRange && (Fx.enteredAt = bx);
        let fx = 0;
        var zx;
        (Ux && (fx = Zx + (bx - this.store.markersAt) / Px * 100), gx && (fx = Math.max(fx, (bx - Fx.enteredAt) / Px * 100)), fx = gx || Ux ? Math.min(100, Math.max(fx, Fx.shownPct)) : 0, gx !== Fx.inRange && (Fx.inRange = gx, px.marker.classList.toggle("InRange", gx)), Math.round(fx) !== Math.round(Fx.shownPct)) && (null === (zx = px.meter) || void 0 === zx || zx.style.setProperty("stroke-dashoffset", String(100 - Math.round(fx))));
        Fx.shownPct = fx;
        const kx = fp(fx);
        return px.seconds && kx !== Fx.seconds && (Fx.seconds = kx, px.seconds.textContent = kx), fx
      }
      showFlags(xx, px, gx, Zx) {
        const Px = (gx ? 1 : 0) | (Zx ? 2 : 0);
        this.shownFlags.get(xx) === Px && this.shownMarkerEls.get(xx) === px || (this.shownFlags.set(xx, Px), this.shownMarkerEls.set(xx, px), px.classList.toggle("AtEdge", gx), px.classList.toggle("NearCentre", Zx))
      }
      spreadOnScreen(xx) {
        const {
          width: px,
          height: gx
        } = this.viewport;
        for (let Zx = 0; Zx < 4; Zx++) {
          const Zx = this.screenPlaced.find((Zx => Math.hypot((Zx.x - xx.x) / 100 * px, (Zx.y - xx.y) / 100 * gx) < 52));
          if (!Zx) break;
          const Px = xx.x >= Zx.x ? 1 : -1;
          xx.x = Math.max(2, Math.min(98, Zx.x + Px * (60 / px) * 100))
        }
        this.screenPlaced.push({
          x: xx.x,
          y: xx.y
        })
      }
      spreadOnEdge(xx) {
        const {
          width: px,
          height: gx
        } = this.viewport, Zx = Math.abs(xx.x - 50) / 100 >= Math.abs(xx.y - 50) / 100 - .001 && (xx.x < 10 || xx.x > 90);
        for (let Px = 0; Px < 6; Px++) {
          if (!this.edgePlaced.some((Zx => Math.hypot((Zx.x - xx.x) / 100 * px, (Zx.y - xx.y) / 100 * gx) < 48))) break;
          Zx ? xx.y = Math.min(90, xx.y + 48 / gx * 100) : xx.x = Math.min(90, xx.x + 48 / px * 100)
        }
        this.edgePlaced.push({
          x: xx.x,
          y: xx.y
        })
      }
      showBar(xx) {
        var px;
        if (!this.bar) return;
        const gx = Math.round(xx);
        if (gx === this.barShownPct) return;
        const Zx = gx >= 0;
        if (Zx !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", Zx), this.barShownPct = gx, gx < 0) return;
        null === (px = this.bar.fill) || void 0 === px || px.style.setProperty("transform", `scaleX(${gx/100})`);
        const Px = fp(xx);
        this.bar.seconds && Px !== this.barSeconds && (this.barSeconds = Px, this.bar.seconds.textContent = Px)
      }
      keepThawFor(xx) {
        xx !== this.shownCount && (this.shownCount = xx, this.thaw.clear())
      }
      drawRing(xx, px, gx, Px, Ux, bx) {
        var Fx;
        const fx = this.rings.get(xx);
        if (!fx) return;
        const zx = bx <= Zx;
        fx.group.classList.contains("InRange") !== zx && fx.group.classList.toggle("InRange", zx);
        let kx = "";
        if (bx <= 24) {
          let xx = !1;
          for (let bx = 0; bx <= 40; bx++) {
            const Fx = bx / 40 * Math.PI * 2;
            this.target[0] = gx + Math.cos(Fx) * Zx, this.target[1] = Px + .06, this.target[2] = Ux + Math.sin(Fx) * Zx;
            const fx = px.projectWorldPosToViewport(this.target);
            fx ? (kx += `${xx?"L":"M"}${fx.x.toFixed(2)} ${fx.y.toFixed(2)}`, xx = !0) : xx = !1
          }
        }
        if ((null === (Fx = fx.paths[0]) || void 0 === Fx ? void 0 : Fx.getAttribute("d")) !== kx)
          for (const Zx of fx.paths) Zx.setAttribute("d", kx)
      }
      turnArrow(xx) {
        const [px, gx, Zx] = this.store.frozenBy;
        if (!this.arrow || !px || !this.api.checkValid(this.localPlayerId)) return;
        const Px = this.api.Qq(this.localPlayerId),
          Ux = Math.round(180 * (Math.atan2(gx - Px[0], Zx - Px[2]) - xx) / Math.PI);
        Ux !== this.shownArrowDeg && (this.shownArrowDeg = Ux, this.arrow.style.transform = `rotate(${Ux}deg)`)
      }
    }
    const Fp = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      fp = xx => `${Math.max(0,(100-xx)/100*1.5).toFixed(1)}s`,
      zp = "FortsHudActive";
    class kp {
      constructor(xx, px, gx) {
        this.api = xx, this.localPlayerId = px, this.store = gx, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = xx => {
          this.element = xx, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = xx => {
          this.frostElement = xx
        }, document.body.classList.add(zp)
      }
      frame() {
        const xx = this.element;
        if (!xx) return;
        const px = performance.now(),
          {
            reloadEndsAt: gx,
            reloadMs: Zx,
            frozenEndsAt: Px
          } = this.store.self,
          Ux = Px > px,
          bx = Math.max(0, gx - px),
          Fx = Math.round(48 * (1 - Math.min(1, bx / Zx))) / 48;
        Fx !== this.shownFill && (this.shownFill = Fx, xx.style.setProperty("--fortsReload", String(Fx)));
        const fx = 0 === bx;
        fx !== this.shownReady && (fx && !1 === this.shownReady && !Ux && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = fx, xx.classList.toggle("Ready", fx)), Ux !== this.shownFrozen && (this.shownFrozen = Ux, xx.classList.toggle("Frozen", Ux))
      }
      hit(xx) {
        let [, px, gx, Zx] = xx;
        if (this.flash("Chip", 250), px) return this.flash("Hit", 450), void this.showTargetFrost(Zx, Zx);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * gx), this.showTargetFrost(gx, Zx)
      }
      showTargetFrost(xx, px) {
        const gx = this.frostElement;
        gx && (gx.replaceChildren(...Array.from({
          length: px
        }, ((px, gx) => {
          const Zx = document.createElement("span");
          return Zx.className = gx < xx ? "Filled" : "", Zx
        }))), gx.classList.toggle("Full", xx >= px), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: xx,
          frozenEndsAt: px
        } = this.store.self, gx = performance.now();
        xx <= gx || px > gx || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const xx of this.timers.values()) window.clearTimeout(xx);
        document.body.classList.remove(zp), this.element = null
      }
      flash(xx, px) {
        const gx = this.element;
        gx && (gx.classList.remove(xx), gx.offsetWidth, gx.classList.add(xx), window.clearTimeout(this.timers.get(xx)), this.timers.set(xx, window.setTimeout((() => {
          gx.classList.remove(xx)
        }), px)))
      }
    }
    var sp = gx(3595),
      ap = gx(110);
    const wp = [22, 7, 22],
      Np = [6, 8],
      lp = .35,
      Ip = 1 / .6,
      cp = {
        light: 30,
        heavy: 120
      },
      vp = {
        light: 12,
        heavy: 50
      };
    class dp {
      constructor(xx) {
        this.store = xx, this.tier = (0, ap.isMobile)() ? vp : cp, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(xx, px) {
        var gx;
        const Zx = performance.now(),
          Px = 0 === this.lastMs ? 0 : Math.min(Zx - this.lastMs, 250) / 1e3;
        this.lastMs = Zx;
        const Ux = this.perS();
        if (Ux <= 0 || !xx.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Ux * Px, Ux / 4);
        const bx = Math.floor(this.budget);
        if (bx < 1) return;
        this.budget -= bx, this.at[0] = px[0], this.at[1] = px[1] + 10, this.at[2] = px[2];
        const Fx = null !== (gx = this.system) && void 0 !== gx ? gx : this.create(xx);
        Fx.moveTo(this.at, wp), Fx.emit(bx)
      }
      dispose() {
        var xx;
        null === (xx = this.system) || void 0 === xx || xx.dispose(), this.system = null
      }
      perS() {
        const xx = this.store.round.wire;
        return "round" !== xx[0] ? 0 : "blizzard" === xx[5] || "suddenDeath" === xx[5] ? this.tier.heavy : this.tier.light
      }
      create(xx) {
        return this.system = xx.createParticles({
          texture: "square_particle",
          capacity: Math.ceil(this.tier.heavy * Np[1]),
          minLifeTime: Np[0] / Ip,
          maxLifeTime: Np[1] / Ip,
          minEmitPower: 2 * Ip,
          maxEmitPower: 2 * Ip * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [lp, -1, lp],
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
          blendMode: sp.g.Standard
        }, {
          pos: this.at,
          half: wp
        }), this.system
      }
    }
    class Yp {
      constructor(xx) {
        this.api = xx, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(xx, px, gx) {
        const Zx = document.createElement("div");
        Zx.className = gx ? "FortsSplat Froze" : "FortsSplat", Zx.hidden = !0;
        for (let Px = 0; Px < 8; Px++) {
          const xx = document.createElement("i");
          xx.style.rotate = 45 * Px + "deg", Zx.append(xx)
        }
        if (gx) {
          const xx = document.createElement("b");
          xx.textContent = "FROZEN!", Zx.append(xx)
        }
        this.root.append(Zx), this.splats.push({
          element: Zx,
          victimId: xx,
          feet: px,
          until: performance.now() + (gx ? 800 : 450)
        })
      }
      frame(xx) {
        if (0 === this.splats.length) return;
        const px = performance.now();
        this.splats = this.splats.filter((gx => {
          var Zx;
          if (px >= gx.until) return gx.element.remove(), !1;
          const Px = null !== (Zx = this.api.getPositionView(gx.victimId)) && void 0 !== Zx ? Zx : gx.feet;
          this.target[0] = Px[0], this.target[1] = Px[1] + 1.1, this.target[2] = Px[2];
          const Ux = xx.projectWorldPosToViewport(this.target);
          return (0, Zp.g)(gx.element, !Ux), Ux && (0, Zp.c)(gx.element, Ux.x, Ux.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const qp = function(xx, px, gx, Zx) {
      let {
        localPlayerId: Px
      } = Zx;
      const Ux = new ox;
      let fx = null,
        zx = null,
        kx = null;
      const sx = new dp(Ux);
      let ax = null,
        wx = null;
      return {
        onCreate: xx => {
          ax = xx, fx = new kp(xx, Px, Ux), zx = new bp(xx, Px, Ux), kx = new Yp(xx), wx = (0, Fx.W)((0, bx.createElement)(rx, {
            store: Ux,
            reticle: fx,
            markers: zx
          }))
        },
        onClose: () => {
          var xx, px, gx, Zx;
          null === (xx = wx) || void 0 === xx || xx(), null === (px = fx) || void 0 === px || px.dispose(), fx = null, null === (gx = zx) || void 0 === gx || gx.dispose(), zx = null, null === (Zx = kx) || void 0 === Zx || Zx.dispose(), kx = null, sx.dispose(), ax = null
        },
        onAfterRender: (xx, px) => {
          var gx, Zx, Ux;
          null === (gx = fx) || void 0 === gx || gx.frame(), null === (Zx = zx) || void 0 === Zx || Zx.frame(px), null === (Ux = kx) || void 0 === Ux || Ux.frame(px), ax && sx.onAfterRender(ax, ax.getPositionView(Px))
        },
        onPlayerClick: xx => {
          var px;
          xx === Px && (null === (px = fx) || void 0 === px || px.tapped())
        },
        onReceivedMessageFromServer: (xx, px) => {
          switch (xx) {
            case "fortsRound":
              Ux.receiveRound(px);
              break;
            case "fortsSelf":
              Ux.receiveSelf(px);
              break;
            case "fortsToast":
              Ux.receiveToast(px);
              break;
            case "fortsHit": {
              var gx, Zx;
              const xx = px;
              null === (gx = fx) || void 0 === gx || gx.hit(xx), null === (Zx = kx) || void 0 === Zx || Zx.add(xx[4], [xx[5], xx[6], xx[7]], xx[1]);
              break
            }
            case "fortsFrozenBy":
              Ux.receiveFrozenBy(px);
              break;
            case "fortsMarkers":
              Ux.receiveMarkers(px);
              break;
            case "fortsBoard":
              Ux.receiveBoard(px);
              break;
            case "fortsItem":
              Ux.receiveItem(px);
              break;
            case "fortsRoundEnd":
              Ux.receiveRoundEnd(px)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);