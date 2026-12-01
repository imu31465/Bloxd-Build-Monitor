export const id = 295;
export const ids = [295];
export const modules = {
  42124: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => jL
    });
    const pr = 2.5,
      sr = 1500,
      Kr = {
        jingle: 3,
        scatter: 2,
        reindeer: 0,
        mistletoe: 0
      };
    var Cr = tr(72),
      br = tr(3672),
      kr = tr(1218),
      Sr = tr.n(kr),
      Rr = tr(38839),
      Nr = tr(1317),
      yr = tr(1669);

    function qr(rr, Lr) {
      (0, Cr.useLayoutEffect)((() => {
        if (!Lr) return;
        const tr = document.documentElement.classList;
        return tr.add(rr), () => {
          tr.remove(rr)
        }
      }), [rr, Lr])
    }
    var Br = tr(38865),
      ar = tr(33);
    const er = "fortsRoundChanged",
      Zr = "fortsSelfChanged",
      vr = "fortsToastChanged",
      wr = "fortsMarkersChanged",
      xr = "fortsRoundEndChanged",
      jr = "fortsFrozenByChanged",
      gr = "fortsItemChanged",
      cr = "fortsBoardChanged";
    class lr {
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
      receiveRound(rr) {
        let Lr = "round" === rr[0] && "starting" !== rr[5] ? performance.now() + rr[4] : 0;
        const tr = this.round.endsAt;
        0 !== Lr && 0 !== tr && Math.abs(Lr - tr) < 1e3 && (Lr = tr), this.round = {
          wire: rr,
          endsAt: Lr
        }, "round" === rr[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), ar.l.qN(er, this.round, !0)
      }
      receiveSelf(rr) {
        let [Lr, tr, pr, sr, Kr, Cr, br] = rr;
        const kr = performance.now(),
          Sr = this.self.frozenEndsAt > kr;
        this.self = {
          reloadEndsAt: kr + Lr,
          reloadMs: Math.max(1, tr),
          frozenEndsAt: pr > 0 ? kr + pr : 0,
          frozenMs: pr > 0 ? Sr ? this.self.frozenMs : pr : 1,
          thawing: sr,
          protectedEndsAt: Kr > 0 ? kr + Kr : 0,
          frost: Cr,
          frostMax: Math.max(1, br)
        }, ar.l.qN(Zr, this.self, !0)
      }
      receiveToast(rr) {
        this.toasts = {
          ...this.toasts,
          [rr[0]]: {
            wire: rr,
            key: ++this.toastKey,
            until: performance.now() + rr[4]
          }
        }, ar.l.qN(vr, this.toasts, !0)
      }
      receiveMarkers(rr) {
        this.markers = rr, this.markersAt = performance.now(), ar.l.qN(wr, this.markers, !0)
      }
      receiveRoundEnd(rr) {
        const Lr = "roundEnd" === rr[0] ? performance.now() + rr[6] : 0;
        this.roundEnd = {
          wire: rr,
          key: this.roundEnd.key + 1,
          nextAt: Lr
        }, ar.l.qN(xr, this.roundEnd, !0)
      }
      receiveItem(rr) {
        let [Lr, tr, pr, sr] = rr;
        this.item = {
          item: Lr,
          charges: tr,
          endsAt: performance.now() + pr,
          ms: Math.max(1, sr)
        }, ar.l.qN(gr, this.item, !0)
      }
      receiveBoard(rr) {
        this.board = rr, ar.l.qN(cr, this.board, !0)
      }
      receiveFrozenBy(rr) {
        this.frozenBy = rr, ar.l.qN(jr, this.frozenBy, !0)
      }
    }
    var fr = tr(1423);

    function ur(rr) {
      let {
        className: Lr
      } = rr;
      return (0, fr.jsx)("svg", {
        className: Lr,
        viewBox: "-12 -12 24 24",
        "aria-hidden": !0,
        children: (0, fr.jsx)("g", {
          stroke: "currentColor",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [0, 60, 120].map((rr => (0, fr.jsxs)("g", {
            transform: `rotate(${rr})`,
            children: [(0, fr.jsx)("line", {
              x1: "0",
              y1: "-10",
              x2: "0",
              y2: "10"
            }), (0, fr.jsx)("polyline", {
              points: "-3,-8 0,-5 3,-8"
            }), (0, fr.jsx)("polyline", {
              points: "-3,8 0,5 3,8"
            })]
          }, rr)))
        })
      })
    }

    function Hr(rr) {
      let {
        className: Lr
      } = rr;
      return (0, fr.jsxs)("svg", {
        className: Lr,
        viewBox: "0 0 24 28",
        "aria-hidden": !0,
        children: [(0, fr.jsx)("circle", {
          cx: "12",
          cy: "19",
          r: "7.5",
          fill: "currentColor"
        }), (0, fr.jsx)("circle", {
          cx: "12",
          cy: "8.5",
          r: "5",
          fill: "currentColor"
        }), (0, fr.jsx)("rect", {
          x: "7",
          y: "1",
          width: "10",
          height: "3",
          fill: "#2b2f3a"
        }), (0, fr.jsx)("circle", {
          cx: "10.2",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, fr.jsx)("circle", {
          cx: "13.8",
          cy: "8",
          r: "0.9",
          fill: "#2b2f3a"
        }), (0, fr.jsx)("path", {
          d: "M12 9.5 L16.5 10.6 L12 11.1 Z",
          fill: "#f08a24"
        }), (0, fr.jsx)("rect", {
          x: "6.5",
          y: "12.6",
          width: "11",
          height: "2.2",
          fill: "#d7263d"
        })]
      })
    }

    function Er(rr) {
      let {
        className: Lr
      } = rr;
      return (0, fr.jsxs)("svg", {
        className: Lr,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: [(0, fr.jsx)("rect", {
          x: "3",
          y: "9",
          width: "18",
          height: "13",
          fill: "#d7263d"
        }), (0, fr.jsx)("rect", {
          x: "2",
          y: "6",
          width: "20",
          height: "4.5",
          fill: "#e63b50"
        }), (0, fr.jsx)("rect", {
          x: "10.5",
          y: "6",
          width: "3",
          height: "16",
          fill: "#ffd34d"
        }), (0, fr.jsx)("path", {
          d: "M12 6 C9 1 4.5 3 7 6 Z M12 6 C15 1 19.5 3 17 6 Z",
          fill: "#ffd34d"
        })]
      })
    }

    function Yr(rr) {
      let {
        className: Lr
      } = rr;
      return (0, fr.jsx)("svg", {
        className: Lr,
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, fr.jsx)("path", {
          d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
          fill: "#ffd23f",
          stroke: "#12202e",
          strokeWidth: "1.4",
          strokeLinejoin: "round"
        })
      })
    }
    const Fr = {
      gift: {
        Icon: Er,
        fill: "Gold"
      },
      crate: {
        Icon: function(rr) {
          let {
            className: Lr
          } = rr;
          return (0, fr.jsxs)("svg", {
            className: Lr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, fr.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "#c98a4b",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, fr.jsx)("path", {
              d: "M3 4 L21 20 M21 4 L3 20",
              stroke: "#8a5428",
              strokeWidth: "2"
            }), (0, fr.jsx)("rect", {
              x: "3",
              y: "4",
              width: "18",
              height: "16",
              fill: "none",
              stroke: "#8a5428",
              strokeWidth: "2.6",
              transform: "scale(0.86) translate(1.95 1.95)"
            }), (0, fr.jsx)("rect", {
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
        Icon: function(rr) {
          let {
            className: Lr
          } = rr;
          return (0, fr.jsxs)("svg", {
            className: Lr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, fr.jsx)("path", {
              d: "M12 3 C7.5 3 6.5 7 6.5 11 L6 15.5 L4 18 L20 18 L18 15.5 L17.5 11 C17.5 7 16.5 3 12 3 Z",
              fill: "#ffcc4d",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, fr.jsx)("path", {
              d: "M9 6.5 C8.4 8 8.3 10 8.3 12",
              stroke: "#fff3c4",
              strokeWidth: "1.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, fr.jsx)("circle", {
              cx: "12",
              cy: "20",
              r: "2",
              fill: "#c8102e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, fr.jsx)("path", {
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
        Icon: function(rr) {
          let {
            className: Lr
          } = rr;
          return (0, fr.jsxs)("svg", {
            className: Lr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, fr.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#12202e",
              strokeWidth: "5.6",
              strokeLinecap: "round",
              fill: "none"
            }), (0, fr.jsx)("path", {
              d: "M9 22 L9 8 C9 3 17 3 17 8 L17 9.5",
              stroke: "#ffffff",
              strokeWidth: "3.4",
              strokeLinecap: "round",
              fill: "none"
            }), (0, fr.jsx)("path", {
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
        Icon: function(rr) {
          let {
            className: Lr
          } = rr;
          return (0, fr.jsxs)("svg", {
            className: Lr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, fr.jsxs)("g", {
              stroke: "#b9773e",
              strokeWidth: "2.2",
              strokeLinecap: "round",
              fill: "none",
              children: [(0, fr.jsx)("path", {
                d: "M9 13 C7 10 5 8 4 3 M6.2 8.5 L2.5 7.5 M7.8 10.8 L4.5 11.5"
              }), (0, fr.jsx)("path", {
                d: "M15 13 C17 10 19 8 20 3 M17.8 8.5 L21.5 7.5 M16.2 10.8 L19.5 11.5"
              })]
            }), (0, fr.jsx)("ellipse", {
              cx: "12",
              cy: "16",
              rx: "4.2",
              ry: "5",
              fill: "#9b5f2e",
              stroke: "#12202e",
              strokeWidth: "1.2"
            }), (0, fr.jsx)("circle", {
              cx: "12",
              cy: "19.6",
              r: "2.1",
              fill: "#e0334d",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, fr.jsx)("circle", {
              cx: "10.3",
              cy: "14.8",
              r: "0.9",
              fill: "#12202e"
            }), (0, fr.jsx)("circle", {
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
        Icon: function(rr) {
          let {
            className: Lr
          } = rr;
          return (0, fr.jsxs)("svg", {
            className: Lr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, fr.jsx)("path", {
              d: "M12 2 L12 8",
              stroke: "#c8102e",
              strokeWidth: "2",
              strokeLinecap: "round"
            }), (0, fr.jsx)("path", {
              d: "M12 9 C7 6 3 8 2.5 12 C6.5 13 10 12 12 9 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, fr.jsx)("path", {
              d: "M12 9 C17 6 21 8 21.5 12 C17.5 13 14 12 12 9 Z",
              fill: "#2c8a4f",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, fr.jsx)("path", {
              d: "M12 10 C9 13 9 17 11 20 C13.5 17 14 13 12 10 Z",
              fill: "#3fae5a",
              stroke: "#12202e",
              strokeWidth: "1.2",
              strokeLinejoin: "round"
            }), (0, fr.jsx)("circle", {
              cx: "9.5",
              cy: "12.8",
              r: "1.7",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1"
            }), (0, fr.jsx)("circle", {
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
        Icon: function(rr) {
          let {
            className: Lr
          } = rr;
          return (0, fr.jsxs)("svg", {
            className: Lr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, fr.jsx)("path", {
              d: "M12 2 C13 6 18 8 18 14 C18 18.5 15.3 22 12 22 C8.7 22 6 18.5 6 14 C6 11 7.5 9.5 8.5 8.5 C8.7 10.5 9.5 11.5 10.5 12 C10.5 8 11 5 12 2 Z",
              fill: "#ff7a1a",
              stroke: "#12202e",
              strokeWidth: "1.4",
              strokeLinejoin: "round"
            }), (0, fr.jsx)("path", {
              d: "M12 11 C13 13 15 14.5 15 17 C15 19 13.7 20.5 12 20.5 C10.3 20.5 9 19 9 17 C9 15 11 13.5 12 11 Z",
              fill: "#ffd23f"
            })]
          })
        },
        fill: "Berry"
      },
      snowflake: {
        Icon: ur,
        fill: "Ice"
      },
      snowman: {
        Icon: Hr,
        fill: "Ice"
      },
      star: {
        Icon: Yr,
        fill: "Pine"
      },
      wall: {
        Icon: function(rr) {
          let {
            className: Lr
          } = rr;
          return (0, fr.jsxs)("svg", {
            className: Lr,
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            children: [(0, fr.jsx)("rect", {
              x: "2",
              y: "5",
              width: "20",
              height: "15",
              fill: "#ffffff",
              stroke: "#12202e",
              strokeWidth: "1.4"
            }), (0, fr.jsx)("path", {
              d: "M2 10 H22 M2 15 H22 M9 5 V10 M16 5 V10 M5.5 10 V15 M12.5 10 V15 M19 10 V15 M9 15 V20 M16 15 V20",
              stroke: "#8fb4d6",
              strokeWidth: "1.4"
            })]
          })
        },
        fill: "Ice"
      }
    };

    function ir(rr) {
      let {
        icon: Lr,
        className: tr
      } = rr;
      if (!Lr || !(Lr in Fr)) return null;
      const {
        Icon: pr,
        fill: sr
      } = Fr[Lr];
      return (0, fr.jsx)("div", {
        className: `FortsBadge Fill-${sr}${tr?` ${tr}`:""}`,
        children: (0, fr.jsx)(pr, {})
      })
    }
    var nr = tr(36100);

    function Dr(rr) {
      const [Lr, tr] = (0, Cr.useState)(null);
      return (0, Cr.useLayoutEffect)((() => {
        if (!rr) return;
        const Lr = [nr.g, nr.i].map((rr => document.querySelector(`.${rr}`))).filter((rr => null !== rr)),
          pr = () => {
            const pr = rr.getBoundingClientRect();
            let sr = null;
            for (const rr of Lr) {
              const Lr = rr.getBoundingClientRect();
              var Kr;
              if (Lr.width > 0 && pr.left < Lr.right + nr.e && pr.right > Lr.left - nr.e) sr = Math.max(null !== (Kr = sr) && void 0 !== Kr ? Kr : 0, Math.ceil(Lr.bottom) + nr.e / 2)
            }
            tr(sr)
          };
        pr();
        const sr = new ResizeObserver(pr);
        sr.observe(rr);
        for (const rr of Lr) sr.observe(rr);
        return window.addEventListener("resize", pr), () => {
          sr.disconnect(), window.removeEventListener("resize", pr)
        }
      }), [rr]), Lr
    }
    const Tr = {
        victory: "snowballFortsHud:victory",
        defeat: "snowballFortsHud:defeat",
        draw: "snowballFortsHud:draw"
      },
      Jr = {
        freezer: {
          title: "snowballFortsHud:topFreezer",
          count: "snowballFortsHud:freezes"
        },
        thawer: {
          title: "snowballFortsHud:bestFriend",
          count: "snowballFortsHud:thaws"
        }
      };

    function Wr(rr) {
      let {
        toast: Lr,
        team: tr
      } = rr;
      const {
        t: pr
      } = (0, Nr.z)(), sr = function(rr) {
        const [, Lr] = (0, Cr.useState)(0);
        return (0, Cr.useEffect)((() => {
          const tr = rr ? rr.until - performance.now() : 0;
          if (tr <= 0) return;
          const pr = window.setTimeout((() => {
            Lr((rr => rr + 1))
          }), tr);
          return () => {
            window.clearTimeout(pr)
          }
        }), [rr]), null !== rr && rr.until > performance.now()
      }(Lr), [Kr, br] = (0, Cr.useState)(null), kr = Dr(Kr), Rr = Boolean(sr && Lr);
      return qr("FortsStateIntro", Rr), Rr && Lr ? (0, fr.jsxs)("div", {
        ref: br,
        className: Sr()("FortsIntro", `Team-${tr}`),
        style: null === kr ? void 0 : {
          top: kr
        },
        children: [Lr.wire[1] && (0, fr.jsx)("div", {
          className: "FortsIntroMap",
          children: Lr.wire[1]
        }), (0, fr.jsx)("div", {
          className: "FortsIntroLead",
          children: pr("snowballFortsHud:youreOn")
        }), (0, fr.jsxs)("div", {
          className: "FortsIntroTeam",
          children: ["Ice" === tr ? (0, fr.jsx)(ur, {
            className: "FortsIntroCrest"
          }) : (0, fr.jsx)(Hr, {
            className: "FortsIntroCrest"
          }), pr(hr[tr])]
        }), (0, fr.jsx)("div", {
          className: "FortsIntroGoal",
          children: Lr.wire[2]
        }), (0, fr.jsxs)("div", {
          className: "FortsIntroSteps",
          children: [(0, fr.jsx)(Pr, {
            icon: "snowflake",
            text: pr("snowballFortsHud:stepThrow")
          }), (0, fr.jsx)(Pr, {
            icon: "wall",
            text: pr("snowballFortsHud:stepBuild")
          }), (0, fr.jsx)(Pr, {
            icon: "snowman",
            text: pr("snowballFortsHud:stepThaw")
          })]
        })]
      }, Lr.key) : null
    }

    function Pr(rr) {
      let {
        icon: Lr,
        text: tr
      } = rr;
      return (0, fr.jsxs)("div", {
        className: "FortsStep",
        children: [(0, fr.jsx)(ir, {
          icon: Lr,
          className: "FortsStepBadge"
        }), (0, fr.jsx)("span", {
          children: tr
        })]
      })
    }
    const or = (0, Cr.memo)((function(rr) {
      let {
        store: Lr
      } = rr;
      const {
        t: tr
      } = (0, Nr.z)(), pr = (0, yr.g)(xr, Lr.roundEnd), sr = Math.max(0, Math.ceil((0, Br.e)(pr.nextAt))), Kr = "roundEnd" === pr.wire[0];
      if (qr("FortsStateRoundOver", Kr), !Kr) return null;
      const [, Cr, br, kr, Rr, ar, , er] = pr.wire;
      return (0, fr.jsxs)("div", {
        className: Sr()("FortsRoundEnd", `Result-${Cr}`, br && `Winner-${br}`),
        children: [(0, fr.jsx)("div", {
          className: "FortsRibbonWrap",
          children: (0, fr.jsx)("div", {
            className: "FortsRibbon",
            children: (0, fr.jsx)("span", {
              children: tr(Tr[Cr])
            })
          })
        }), br && (0, fr.jsx)("div", {
          className: "FortsRoundEndSub",
          children: tr("snowballFortsHud:teamWins", {
            team: tr(hr[br])
          })
        }), (0, fr.jsxs)("div", {
          className: "FortsRoundEndLine",
          children: [(0, fr.jsx)(ur, {
            className: "FortsRoundEndCrest Ice"
          }), (0, fr.jsxs)("div", {
            className: "FortsRoundEndTrack",
            children: [(0, fr.jsx)("i", {
              style: {
                width: kr / Rr * 100 + "%"
              }
            }), (0, fr.jsx)("b", {
              style: {
                left: kr / Rr * 100 + "%"
              }
            })]
          }), (0, fr.jsx)(Hr, {
            className: "FortsRoundEndCrest Snow"
          })]
        }), ar.length > 0 && (0, fr.jsx)("div", {
          className: "FortsAwards",
          children: ar.map((rr => {
            let [Lr, pr, sr, Kr] = rr;
            return (0, fr.jsxs)("div", {
              className: Sr()("FortsAward", `Team-${Kr}`),
              children: [(0, fr.jsx)("div", {
                className: "FortsAwardTitle",
                children: tr(Jr[Lr].title)
              }), (0, fr.jsx)("div", {
                className: Sr()("FortsAwardName", {
                  Long: pr.length > 14
                }),
                children: pr
              }), (0, fr.jsx)("div", {
                className: "FortsAwardValue",
                children: tr(Jr[Lr].count, {
                  count: sr
                })
              })]
            }, Lr)
          }))
        }), (0, fr.jsxs)("div", {
          className: "FortsNextRound",
          children: [tr("snowballFortsHud:nextRound", {
            seconds: sr
          }), er && (0, fr.jsx)("b", {
            children: tr("snowballFortsHud:nextMap", {
              map: er
            })
          })]
        })]
      }, pr.key)
    }));

    function Or(rr) {
      let {
        store: Lr
      } = rr;
      const {
        t: tr
      } = (0, Nr.z)(), [pr, sr] = (0, yr.g)(cr, Lr.board);
      return pr || 0 !== sr.length ? (0, fr.jsxs)("div", {
        className: "FortsStarBoard",
        children: [pr && (0, fr.jsxs)("div", {
          className: "FortsStarBoardNext",
          children: [tr("snowballFortsHud:nextMapLabel"), (0, fr.jsx)("b", {
            children: pr
          })]
        }), sr.length > 0 && (0, fr.jsxs)("div", {
          className: "FortsStarBoardTitle",
          children: [(0, fr.jsx)(Yr, {
            className: "FortsStarBoardIcon"
          }), tr("snowballFortsHud:starBoard")]
        }), sr.map(((rr, Lr) => {
          let [tr, pr] = rr;
          return (0, fr.jsxs)("div", {
            className: "FortsStarBoardRow",
            children: [(0, fr.jsx)("b", {
              children: Lr + 1
            }), (0, fr.jsx)("span", {
              children: tr
            }), (0, fr.jsxs)("em", {
              children: ["\u2b50 ", pr]
            })]
          }, tr)
        })), sr.length > 0 && (0, fr.jsx)("div", {
          className: "FortsStarBoardHint",
          children: tr("snowballFortsHud:starBoardHint")
        })]
      }) : null
    }
    const Ar = {
        jingle: "snowballFortsHud:itemJingle",
        reindeer: "snowballFortsHud:itemReindeer",
        mistletoe: "snowballFortsHud:itemMistletoe",
        scatter: "snowballFortsHud:itemScatter"
      },
      dr = {
        jingle: "snowballFortsHud:itemJingleHint",
        reindeer: "snowballFortsHud:itemReindeerHint",
        mistletoe: "snowballFortsHud:itemMistletoeHint",
        scatter: "snowballFortsHud:itemScatterHint"
      };

    function Ir(rr) {
      let {
        store: Lr
      } = rr;
      const {
        t: tr
      } = (0, Nr.z)(), pr = (0, yr.g)(gr, Lr.item), sr = (0, Br.e)(pr.endsAt);
      if (!pr.item || sr <= 0) return null;
      const Cr = Kr[pr.item];
      return (0, fr.jsxs)("div", {
        className: Sr()("FortsItemChip", `Item-${pr.item}`),
        children: [(0, fr.jsx)(ir, {
          icon: pr.item,
          className: "FortsItemBadge"
        }), (0, fr.jsxs)("div", {
          className: "FortsItemBody",
          children: [(0, fr.jsxs)("div", {
            className: "FortsItemName",
            children: [tr(Ar[pr.item]), Cr > 0 && (0, fr.jsx)("span", {
              className: "FortsItemPips",
              children: Array.from({
                length: Cr
              }, ((rr, Lr) => (0, fr.jsx)("i", {
                className: Sr()({
                  Spent: Lr >= pr.charges
                })
              }, Lr)))
            })]
          }), (0, fr.jsx)("div", {
            className: "FortsItemHint",
            children: tr(dr[pr.item])
          }), (0, fr.jsx)("div", {
            className: "FortsItemTimer",
            children: (0, fr.jsx)("i", {
              style: {
                animationDuration: `${pr.ms}ms`,
                animationDelay: `${Math.round(1e3*sr-pr.ms)}ms`
              }
            })
          })]
        })]
      }, `${pr.item}${pr.endsAt}`)
    }
    const Xr = (0, Cr.forwardRef)((function(rr, Lr) {
        let {
          item: tr
        } = rr;
        const {
          t: pr
        } = (0, Nr.z)(), {
          Icon: sr,
          fill: Kr
        } = Fr[tr && tr in Fr ? tr : "crate"];
        return (0, fr.jsxs)("div", {
          ref: Lr,
          className: "FortsMarker Kind-crate",
          children: [(0, fr.jsx)("div", {
            className: `FortsCrateBadge Fill-${Kr}`,
            children: (0, fr.jsx)(sr, {
              className: "FortsMarkerIcon"
            })
          }), (0, fr.jsx)("span", {
            children: pr(tr && tr in Ar ? Ar[tr] : "snowballFortsHud:grab")
          })]
        })
      })),
      Mr = 2 * Math.PI * 15,
      hr = {
        Ice: "snowballFortsHud:teamIce",
        Snow: "snowballFortsHud:teamSnow"
      };

    function mr(rr) {
      let {
        store: Lr,
        reticle: tr,
        markers: pr
      } = rr;
      const sr = (0, yr.g)(er, Lr.round),
        Kr = (0, yr.g)(Zr, Lr.self),
        Cr = (0, yr.g)(vr, Lr.toasts),
        br = (0, yr.g)(wr, Lr.markers),
        kr = (0, yr.g)(jr, Lr.frozenBy),
        Sr = "roundEnd" === (0, yr.g)(xr, Lr.roundEnd).wire[0],
        Nr = "round" === sr.wire[0] ? sr.wire[1] : null;
      return (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsx)(rL, {
          wire: br,
          markers: pr
        }), (0, fr.jsx)(Ur, {
          self: Kr,
          frozenByName: kr[0],
          markers: pr
        }), !Sr && (0, fr.jsx)(Gr, {
          round: sr,
          markers: pr
        }), (0, fr.jsx)(Vr, {
          reticle: tr
        }), (0, fr.jsx)(zr, {
          self: Kr
        }), (0, fr.jsx)(tL, {
          toast: Cr.big,
          className: "FortsBig"
        }), Nr && (0, fr.jsx)(Wr, {
          toast: Cr.intro,
          team: Nr
        }), (0, fr.jsx)(or, {
          store: Lr
        }), !Nr && !Sr && (0, fr.jsx)(Or, {
          store: Lr
        }), (0, fr.jsxs)(Rr.g, {
          children: [(0, fr.jsx)(Ir, {
            store: Lr
          }), (0, fr.jsx)(tL, {
            toast: Cr.plate,
            className: "FortsPlate"
          })]
        })]
      })
    }
    const Gr = (0, Cr.memo)((function(rr) {
      let {
        round: Lr,
        markers: tr
      } = rr;
      const {
        t: pr
      } = (0, Nr.z)(), [sr, Kr] = (0, Cr.useState)(null), br = Dr(sr), kr = "round" === Lr.wire[0] ? Lr.wire[5] : null;
      if ((0, Cr.useLayoutEffect)((() => {
          if (!sr) return;
          const rr = sr.querySelector(".FortsClock"),
            Lr = () => {
              tr.setTopBarBottom((null !== rr && void 0 !== rr ? rr : sr).getBoundingClientRect().bottom), tr.refreshRootFont()
            };
          Lr();
          const pr = new ResizeObserver(Lr);
          return pr.observe(sr), rr && pr.observe(rr), () => {
            pr.disconnect(), tr.setTopBarBottom(0)
          }
        }), [sr, br, kr, tr]), "round" !== Lr.wire[0]) return null;
      const [, Rr, yr, qr, , Br] = Lr.wire, ar = yr / qr * 100;
      return (0, fr.jsxs)("div", {
        ref: Kr,
        className: Sr()("FortsTopBar", `You-${Rr}`, `Phase-${Br}`),
        style: null === br ? void 0 : {
          top: br
        },
        children: [(0, fr.jsxs)("div", {
          className: "FortsCrest Ice",
          children: [(0, fr.jsx)(ur, {
            className: "FortsCrestIcon"
          }), (0, fr.jsx)("span", {
            children: pr("snowballFortsHud:ice")
          }), "Ice" === Rr && (0, fr.jsx)("em", {
            children: pr("snowballFortsHud:you")
          })]
        }), (0, fr.jsxs)("div", {
          className: "FortsTrack",
          children: [(0, fr.jsx)("div", {
            className: "FortsTrackIce",
            style: {
              width: `${ar}%`
            }
          }), (0, fr.jsx)("div", {
            className: "FortsTrackLine",
            style: {
              left: `${ar}%`
            }
          }, yr)]
        }), (0, fr.jsxs)("div", {
          className: "FortsCrest Snow",
          children: [(0, fr.jsx)(Hr, {
            className: "FortsCrestIcon"
          }), (0, fr.jsx)("span", {
            children: pr("snowballFortsHud:snow")
          }), "Snow" === Rr && (0, fr.jsx)("em", {
            children: pr("snowballFortsHud:you")
          })]
        }), (0, fr.jsx)(Qr, {
          round: Lr
        })]
      })
    }));

    function Qr(rr) {
      let {
        round: Lr
      } = rr;
      const {
        t: tr
      } = (0, Nr.z)(), pr = Math.max(0, Math.ceil((0, Br.e)(Lr.endsAt)));
      if ("round" !== Lr.wire[0]) return null;
      const sr = Lr.wire[5],
        Kr = "starting" === sr ? Math.ceil(Lr.wire[4] / 1e3) : pr;
      return (0, fr.jsxs)("div", {
        className: Sr()("FortsClock", {
          Urgent: "starting" !== sr && pr <= 10
        }),
        children: ["blizzard" === sr && (0, fr.jsx)("span", {
          className: "FortsClockTag",
          children: tr("snowballFortsHud:blizzard")
        }), "suddenDeath" === sr && (0, fr.jsx)("span", {
          className: "FortsClockTag",
          children: tr("snowballFortsHud:suddenDeath")
        }), (0, fr.jsxs)("span", {
          className: "FortsClockTime",
          children: [Math.floor(Kr / 60), ":", String(Kr % 60).padStart(2, "0")]
        })]
      })
    }
    const Vr = (0, Cr.memo)((function(rr) {
      let {
        reticle: Lr
      } = rr;
      return (0, fr.jsxs)("div", {
        className: "FortsReticle",
        ref: Lr.bindElement,
        children: [(0, fr.jsxs)("svg", {
          viewBox: "-20 -20 40 40",
          children: [(0, fr.jsx)("circle", {
            className: "FortsReticleTrack",
            r: 15
          }), (0, fr.jsx)("circle", {
            className: "FortsReticleFill",
            r: 15,
            style: {
              strokeDasharray: Mr
            }
          }), (0, fr.jsx)("circle", {
            className: "FortsReticleDot",
            r: "2.6"
          }), (0, fr.jsx)("path", {
            className: "FortsReticleTicks",
            d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
          })]
        }), (0, fr.jsx)(ur, {
          className: "FortsReticleHit"
        }), (0, fr.jsx)("div", {
          className: "FortsReticleFrost",
          ref: Lr.bindFrost
        })]
      })
    }));

    function zr(rr) {
      let {
        self: Lr
      } = rr;
      const {
        frost: tr,
        frostMax: pr,
        frozenEndsAt: sr
      } = Lr;
      return tr <= 0 || 0 !== sr ? null : (0, fr.jsxs)(fr.Fragment, {
        children: [(0, fr.jsx)("div", {
          className: "FortsChill",
          style: {
            opacity: tr / pr
          }
        }), (0, fr.jsx)("div", {
          className: Sr()("FortsFrostBar", {
            Danger: tr >= pr - 1
          }),
          children: Array.from({
            length: pr
          }, ((rr, Lr) => (0, fr.jsx)("span", {
            className: Sr()({
              Filled: Lr < tr
            })
          }, Lr)))
        })]
      })
    }

    function Ur(rr) {
      let {
        self: Lr,
        frozenByName: tr,
        markers: pr
      } = rr;
      const {
        t: sr
      } = (0, Nr.z)(), Kr = (0, Br.e)(Lr.frozenEndsAt), Cr = 0 !== Lr.frozenEndsAt && Kr > 0, br = (0, Br.e)(Lr.protectedEndsAt) > 0 && 0 !== Lr.protectedEndsAt;
      return qr("FortsStateFrozen", Cr), Cr ? (0, fr.jsxs)("div", {
        className: Sr()("FortsFrozen", {
          Thawing: Lr.thawing
        }),
        children: [(0, fr.jsx)("div", {
          className: "FortsFrost"
        }), (0, fr.jsxs)("div", {
          className: "FortsFrozenCard",
          children: [(0, fr.jsxs)("div", {
            className: "FortsFrozenTitle",
            children: [(0, fr.jsx)(ur, {
              className: "FortsFrozenIcon"
            }), sr("snowballFortsHud:frozen")]
          }), tr && (0, fr.jsxs)("div", {
            className: "FortsFrozenBy",
            children: [(0, fr.jsx)("span", {
              className: "FortsFrozenArrow",
              ref: pr.bindArrow,
              children: "\u25b2"
            }), sr("snowballFortsHud:frozenBy", {
              name: tr
            })]
          }), (0, fr.jsxs)("div", {
            className: "FortsFrozenMeterRow",
            children: [(0, fr.jsx)("div", {
              className: "FortsFrozenMeter",
              children: (0, fr.jsx)("i", {
                style: {
                  animationDuration: `${Lr.frozenMs}ms`,
                  animationDelay: `${Math.round(1e3*Kr-Lr.frozenMs)}ms`
                }
              }, Lr.frozenEndsAt)
            }), (0, fr.jsx)("b", {
              className: "FortsFrozenSeconds",
              children: Math.ceil(Kr)
            })]
          }), (0, fr.jsx)("div", {
            className: "FortsFrozenHint",
            children: Lr.thawing ? sr("snowballFortsHud:thawing") : sr("snowballFortsHud:friendCanThawFaster")
          })]
        })]
      }) : br ? (0, fr.jsx)("div", {
        className: "FortsSafe",
        children: sr("snowballFortsHud:safe")
      }) : null
    }
    const rL = (0, Cr.memo)((function(rr) {
        let {
          wire: Lr,
          markers: tr
        } = rr;
        const {
          t: pr
        } = (0, Nr.z)();
        return (0, fr.jsxs)("div", {
          ref: tr.bindRoot,
          className: "FortsMarkers",
          children: [(0, fr.jsxs)("div", {
            ref: tr.bindThawBar,
            className: "FortsThawBar",
            children: [(0, fr.jsx)("span", {
              children: pr("snowballFortsHud:thawingFriend")
            }), (0, fr.jsx)("div", {
              className: "FortsThawBarTrack",
              children: (0, fr.jsx)("div", {
                className: "FortsThawBarFill"
              })
            }), (0, fr.jsx)("b", {
              className: "FortsThawBarSeconds"
            })]
          }), (0, fr.jsx)("svg", {
            className: "FortsThawRings",
            viewBox: "0 0 100 100",
            preserveAspectRatio: "none",
            children: Lr.map(((rr, Lr) => {
              let [pr] = rr;
              return "frozenFriend" === pr ? (0, fr.jsxs)("g", {
                ref: tr.bindRing(Lr),
                children: [(0, fr.jsx)("path", {
                  className: "FortsRingShade",
                  vectorEffect: "non-scaling-stroke"
                }), (0, fr.jsx)("path", {
                  className: "FortsRingLine",
                  vectorEffect: "non-scaling-stroke"
                })]
              }, `${pr}${Lr}`) : null
            }))
          }), Lr.map(((rr, Lr) => {
            let [sr, , , , Kr, , Cr] = rr;
            return "streak" === sr ? (0, fr.jsxs)("div", {
              ref: tr.bindMarker(Lr),
              className: "FortsMarker Kind-streak",
              children: [(0, fr.jsx)(Yr, {
                className: "FortsMarkerIcon"
              }), (0, fr.jsx)("span", {
                children: pr("snowballFortsHud:streak", {
                  count: Kr
                })
              })]
            }, `${sr}${Lr}`) : "crate" === sr ? (0, fr.jsx)(Xr, {
              ref: tr.bindMarker(Lr),
              item: null !== Cr && void 0 !== Cr ? Cr : ""
            }, `${sr}${Lr}`) : "present" === sr ? (0, fr.jsxs)("div", {
              ref: tr.bindMarker(Lr),
              className: "FortsMarker Kind-present",
              children: [(0, fr.jsx)(Er, {
                className: "FortsMarkerIcon"
              }), (0, fr.jsx)("span", {
                children: pr("snowballFortsHud:grab")
              })]
            }, `${sr}${Lr}`) : (0, fr.jsxs)("div", {
              ref: tr.bindMarker(Lr),
              className: "FortsMarker Kind-frozenFriend",
              children: [(0, fr.jsxs)("div", {
                className: "FortsThawIcon",
                children: [(0, fr.jsx)(ur, {
                  className: "FortsMarkerIcon"
                }), (0, fr.jsx)("svg", {
                  className: "FortsThawMeter",
                  viewBox: "0 0 40 40",
                  children: (0, fr.jsx)("circle", {
                    className: "FortsThawMeterFill",
                    cx: "20",
                    cy: "20",
                    r: "18",
                    pathLength: 100
                  })
                })]
              }), (0, fr.jsx)("span", {
                className: "FortsThawOut",
                children: pr("snowballFortsHud:thaw")
              }), (0, fr.jsx)("span", {
                className: "FortsThawBlocked",
                children: pr("snowballFortsHud:thawBlocked")
              }), (0, fr.jsxs)("span", {
                className: "FortsThawIn",
                children: [pr("snowballFortsHud:thawStay"), " ", (0, fr.jsx)("b", {
                  className: "FortsThawSeconds"
                })]
              })]
            }, `${sr}${Lr}`)
          }))]
        })
      })),
      LL = 180;

    function tL(rr) {
      let {
        toast: Lr,
        className: tr
      } = rr;
      const pr = function(rr) {
        const [, Lr] = (0, Cr.useState)(0);
        (0, Cr.useEffect)((() => {
          if (!rr) return;
          const tr = [rr.until, rr.until + LL].map((rr => window.setTimeout((() => {
            Lr((rr => rr + 1))
          }), Math.max(0, rr - performance.now()))));
          return () => {
            for (const rr of tr) window.clearTimeout(rr)
          }
        }), [rr]);
        const tr = performance.now();
        if (!rr || tr >= rr.until + LL) return "hidden";
        return tr >= rr.until ? "leaving" : "shown"
      }(Lr);
      if ("hidden" === pr || !Lr) return null;
      const [, sr, Kr, br, , kr] = Lr.wire, Rr = (0, fr.jsxs)("div", {
        className: Sr()(tr, `Tone-${br}`, {
          Leaving: "leaving" === pr,
          HasIcon: !!kr
        }),
        children: [(0, fr.jsx)(ir, {
          icon: kr,
          className: `${tr}Badge`
        }), (0, fr.jsxs)("div", {
          className: `${tr}Text`,
          children: [(0, fr.jsx)("div", {
            className: `${tr}Title`,
            children: sr
          }), Kr && (0, fr.jsx)("div", {
            className: `${tr}Detail`,
            children: Kr
          })]
        })]
      }, Lr.key);
      return "FortsPlate" === tr ? (0, fr.jsx)("div", {
        className: Sr()("FortsPlateWrap", {
          Leaving: "leaving" === pr
        }),
        children: Rr
      }, Lr.key) : Rr
    }
    var pL = tr(40768),
      sL = tr(40825);
    const KL = {
      frozenFriend: 0,
      crate: 1,
      present: 2,
      streak: 3
    };
    class CL {
      constructor(rr, Lr, tr) {
        this.api = rr, this.localPlayerId = Lr, this.store = tr, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1, this.barSeconds = "", this.shownArrowDeg = NaN, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = bL(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = rr => {
          this.bar = rr ? {
            root: rr,
            fill: rr.querySelector(".FortsThawBarFill"),
            seconds: rr.querySelector(".FortsThawBarSeconds")
          } : null, this.barShownPct = -1
        }, this.bindRoot = rr => {
          this.root = rr, this.shownSelfFrozen = !1
        }, this.bindArrow = rr => {
          this.arrow = rr, this.shownArrowDeg = NaN
        }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.vx = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }, this.rootFontPx = bL()
        }, window.addEventListener("resize", this.vx)
      }
      bindMarker(rr) {
        let Lr = this.refs.get(rr);
        return Lr || (Lr = Lr => {
          this.shownFlags.delete(rr), this.shownEdgeDeg.delete(rr), Lr ? this.markers.set(rr, {
            marker: Lr,
            meter: Lr.querySelector(".FortsThawMeterFill"),
            seconds: Lr.querySelector(".FortsThawSeconds")
          }) : this.markers.delete(rr)
        }, this.refs.set(rr, Lr)), Lr
      }
      bindRing(rr) {
        let Lr = this.ringRefs.get(rr);
        return Lr || (Lr = Lr => {
          Lr ? this.rings.set(rr, {
            group: Lr,
            paths: [...Lr.querySelectorAll("path")]
          }) : this.rings.delete(rr)
        }, this.ringRefs.set(rr, Lr)), Lr
      }
      setTopBarBottom(rr) {
        this.topBarBottom = rr
      }
      refreshRootFont() {
        this.rootFontPx = bL()
      }
      frame(rr) {
        const Lr = (50 - rr.screenBandPct.y) / 100 * this.viewport.height,
          tr = {
            x: 30,
            top: Math.max(30, this.topBarBottom + 22),
            bottom: 22 + Lr
          },
          sr = this.api.checkValid(this.localPlayerId) ? this.api.ZH(this.localPlayerId) : null,
          Kr = performance.now(),
          Cr = this.store.self.frozenEndsAt > Kr;
        this.root && Cr !== this.shownSelfFrozen && (this.shownSelfFrozen = Cr, this.root.classList.toggle("SelfFrozen", Cr)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((rr => {
          let [Lr] = rr;
          return "frozenFriend" === Lr
        })).length));
        let br = -1;
        this.edgePlaced.length = 0, this.screenPlaced.length = 0;
        const kr = (this.touch ? 3 : 2.5) * this.rootFontPx,
          Sr = this.store.markers.map(((rr, Lr) => Lr)).sort(((rr, Lr) => {
            var tr, pr;
            return (null !== (tr = KL[this.store.markers[rr][0]]) && void 0 !== tr ? tr : 9) - (null !== (pr = KL[this.store.markers[Lr][0]]) && void 0 !== pr ? pr : 9)
          }));
        for (const Rr of Sr) {
          const [Lr, Sr, Nr, yr, qr, Br] = this.store.markers[Rr], ar = this.markers.get(Rr);
          if (!ar) continue;
          this.target[0] = Sr, this.target[1] = Nr + 3.3, this.target[2] = yr;
          const er = rr.projectWorldPosToViewport(this.target),
            Zr = null !== er && void 0 !== er ? er : rr.projectWorldPosToScreenPos(this.target),
            vr = (0, sL.e)({
              x: Zr.x,
              y: Zr.y,
              text: er
            }, tr, this.viewport),
            wr = !er || vr.x !== Zr.x || vr.y !== Zr.y;
          if (wr && this.touch && vr.y > 55 && (vr.x = Math.min(vr.x, 78)), wr) {
            this.spreadOnEdge(vr);
            const rr = Math.round(180 * Math.atan2((vr.y - 50) / 100 * this.viewport.height, (vr.x - 50) / 100 * this.viewport.width) / Math.PI / 5);
            this.shownEdgeDeg.get(Rr) !== rr && (this.shownEdgeDeg.set(Rr, rr), ar.marker.style.setProperty("--edgeDeg", 5 * rr + "deg"))
          }
          wr || this.spreadOnScreen(vr);
          const xr = !wr && Math.hypot((vr.x - 50) / 100 * this.viewport.width, (vr.y - 50) / 100 * this.viewport.height) < kr;
          if (this.showFlags(Rr, ar.marker, wr, xr), (0, pL.b)(ar.marker, Math.round(100 * vr.x) / 100, Math.round(100 * vr.y) / 100), "frozenFriend" === Lr) {
            const Lr = sr && !Cr ? Math.hypot(sr[0] - Sr, sr[2] - yr) : 1 / 0,
              tr = this.runThaw(Rr, ar, Lr <= pr, qr, Br, Kr);
            Lr <= pr && (br = Math.max(br, tr)), this.drawRing(Rr, rr, Sr, Nr, yr, Lr)
          }
        }
        this.showBar(br), this.turnArrow(rr.cameraHeading)
      }
      dispose() {
        window.removeEventListener("resize", this.vx), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this.bar = null
      }
      runThaw(rr, Lr, tr, pr, Kr, Cr) {
        let br = this.thaw.get(rr);
        br || (br = {
          shownPct: 0,
          enteredAt: 0,
          inRange: !1,
          seconds: ""
        }, this.thaw.set(rr, br)), tr && !br.inRange && (br.enteredAt = Cr);
        let kr = 0;
        var Sr;
        (Kr && (kr = pr + (Cr - this.store.markersAt) / sr * 100), tr && (kr = Math.max(kr, (Cr - br.enteredAt) / sr * 100)), kr = tr || Kr ? Math.min(100, Math.max(kr, br.shownPct)) : 0, tr !== br.inRange && (br.inRange = tr, Lr.marker.classList.toggle("InRange", tr)), Math.round(kr) !== Math.round(br.shownPct)) && (null === (Sr = Lr.meter) || void 0 === Sr || Sr.style.setProperty("stroke-dashoffset", String(100 - Math.round(kr))));
        br.shownPct = kr;
        const Rr = kL(kr);
        return Lr.seconds && Rr !== br.seconds && (br.seconds = Rr, Lr.seconds.textContent = Rr), kr
      }
      showFlags(rr, Lr, tr, pr) {
        const sr = (tr ? 1 : 0) | (pr ? 2 : 0);
        this.shownFlags.get(rr) === sr && this.shownMarkerEls.get(rr) === Lr || (this.shownFlags.set(rr, sr), this.shownMarkerEls.set(rr, Lr), Lr.classList.toggle("AtEdge", tr), Lr.classList.toggle("NearCentre", pr))
      }
      spreadOnScreen(rr) {
        const {
          width: Lr,
          height: tr
        } = this.viewport;
        for (let pr = 0; pr < 4; pr++) {
          const pr = this.screenPlaced.find((pr => Math.hypot((pr.x - rr.x) / 100 * Lr, (pr.y - rr.y) / 100 * tr) < 52));
          if (!pr) break;
          const sr = rr.x >= pr.x ? 1 : -1;
          rr.x = Math.max(2, Math.min(98, pr.x + sr * (60 / Lr) * 100))
        }
        this.screenPlaced.push({
          x: rr.x,
          y: rr.y
        })
      }
      spreadOnEdge(rr) {
        const {
          width: Lr,
          height: tr
        } = this.viewport, pr = Math.abs(rr.x - 50) / 100 >= Math.abs(rr.y - 50) / 100 - .001 && (rr.x < 10 || rr.x > 90);
        for (let sr = 0; sr < 6; sr++) {
          if (!this.edgePlaced.some((pr => Math.hypot((pr.x - rr.x) / 100 * Lr, (pr.y - rr.y) / 100 * tr) < 48))) break;
          pr ? rr.y = Math.min(90, rr.y + 48 / tr * 100) : rr.x = Math.min(90, rr.x + 48 / Lr * 100)
        }
        this.edgePlaced.push({
          x: rr.x,
          y: rr.y
        })
      }
      showBar(rr) {
        var Lr;
        if (!this.bar) return;
        const tr = Math.round(rr);
        if (tr === this.barShownPct) return;
        const pr = tr >= 0;
        if (pr !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", pr), this.barShownPct = tr, tr < 0) return;
        null === (Lr = this.bar.fill) || void 0 === Lr || Lr.style.setProperty("transform", `scaleX(${tr/100})`);
        const sr = kL(rr);
        this.bar.seconds && sr !== this.barSeconds && (this.barSeconds = sr, this.bar.seconds.textContent = sr)
      }
      keepThawFor(rr) {
        rr !== this.shownCount && (this.shownCount = rr, this.thaw.clear())
      }
      drawRing(rr, Lr, tr, sr, Kr, Cr) {
        var br;
        const kr = this.rings.get(rr);
        if (!kr) return;
        const Sr = Cr <= pr;
        kr.group.classList.contains("InRange") !== Sr && kr.group.classList.toggle("InRange", Sr);
        let Rr = "";
        if (Cr <= 24) {
          let rr = !1;
          for (let Cr = 0; Cr <= 40; Cr++) {
            const br = Cr / 40 * Math.PI * 2;
            this.target[0] = tr + Math.cos(br) * pr, this.target[1] = sr + .06, this.target[2] = Kr + Math.sin(br) * pr;
            const kr = Lr.projectWorldPosToViewport(this.target);
            kr ? (Rr += `${rr?"L":"M"}${kr.x.toFixed(2)} ${kr.y.toFixed(2)}`, rr = !0) : rr = !1
          }
        }
        if ((null === (br = kr.paths[0]) || void 0 === br ? void 0 : br.getAttribute("d")) !== Rr)
          for (const pr of kr.paths) pr.setAttribute("d", Rr)
      }
      turnArrow(rr) {
        const [Lr, tr, pr] = this.store.frozenBy;
        if (!this.arrow || !Lr || !this.api.checkValid(this.localPlayerId)) return;
        const sr = this.api.ZH(this.localPlayerId),
          Kr = Math.round(180 * (Math.atan2(tr - sr[0], pr - sr[2]) - rr) / Math.PI);
        Kr !== this.shownArrowDeg && (this.shownArrowDeg = Kr, this.arrow.style.transform = `rotate(${Kr}deg)`)
      }
    }
    const bL = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      kL = rr => `${Math.max(0,(100-rr)/100*1.5).toFixed(1)}s`,
      SL = "FortsHudActive";
    class RL {
      constructor(rr, Lr, tr) {
        this.api = rr, this.localPlayerId = Lr, this.store = tr, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = rr => {
          this.element = rr, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
        }, this.bindFrost = rr => {
          this.frostElement = rr
        }, document.body.classList.add(SL)
      }
      frame() {
        const rr = this.element;
        if (!rr) return;
        const Lr = performance.now(),
          {
            reloadEndsAt: tr,
            reloadMs: pr,
            frozenEndsAt: sr
          } = this.store.self,
          Kr = sr > Lr,
          Cr = Math.max(0, tr - Lr),
          br = Math.round(48 * (1 - Math.min(1, Cr / pr))) / 48;
        br !== this.shownFill && (this.shownFill = br, rr.style.setProperty("--fortsReload", String(br)));
        const kr = 0 === Cr;
        kr !== this.shownReady && (kr && !1 === this.shownReady && !Kr && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = kr, rr.classList.toggle("Ready", kr)), Kr !== this.shownFrozen && (this.shownFrozen = Kr, rr.classList.toggle("Frozen", Kr))
      }
      hit(rr) {
        let [, Lr, tr, pr] = rr;
        if (this.flash("Chip", 250), Lr) return this.flash("Hit", 450), void this.showTargetFrost(pr, pr);
        this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * tr), this.showTargetFrost(tr, pr)
      }
      showTargetFrost(rr, Lr) {
        const tr = this.frostElement;
        tr && (tr.replaceChildren(...Array.from({
          length: Lr
        }, ((Lr, tr) => {
          const pr = document.createElement("span");
          return pr.className = tr < rr ? "Filled" : "", pr
        }))), tr.classList.toggle("Full", rr >= Lr), this.flash("ShowFrost", 1200))
      }
      tapped() {
        const {
          reloadEndsAt: rr,
          frozenEndsAt: Lr
        } = this.store.self, tr = performance.now();
        rr <= tr || Lr > tr || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
      }
      dispose() {
        for (const rr of this.timers.values()) window.clearTimeout(rr);
        document.body.classList.remove(SL), this.element = null
      }
      flash(rr, Lr) {
        const tr = this.element;
        tr && (tr.classList.remove(rr), tr.offsetWidth, tr.classList.add(rr), window.clearTimeout(this.timers.get(rr)), this.timers.set(rr, window.setTimeout((() => {
          tr.classList.remove(rr)
        }), Lr)))
      }
    }
    var NL = tr(3190),
      yL = tr(107);
    const qL = [22, 7, 22],
      BL = [6, 8],
      aL = .35,
      eL = 1 / .6,
      ZL = {
        light: 30,
        heavy: 120
      },
      vL = {
        light: 12,
        heavy: 50
      };
    class wL {
      constructor(rr) {
        this.store = rr, this.tier = (0, yL.isMobile)() ? vL : ZL, this.system = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0]
      }
      onAfterRender(rr, Lr) {
        var tr;
        const pr = performance.now(),
          sr = 0 === this.lastMs ? 0 : Math.min(pr - this.lastMs, 250) / 1e3;
        this.lastMs = pr;
        const Kr = this.perS();
        if (Kr <= 0 || !rr.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Kr * sr, Kr / 4);
        const Cr = Math.floor(this.budget);
        if (Cr < 1) return;
        this.budget -= Cr, this.at[0] = Lr[0], this.at[1] = Lr[1] + 10, this.at[2] = Lr[2];
        const br = null !== (tr = this.system) && void 0 !== tr ? tr : this.create(rr);
        br.moveTo(this.at, qL), br.emit(Cr)
      }
      dispose() {
        var rr;
        null === (rr = this.system) || void 0 === rr || rr.dispose(), this.system = null
      }
      perS() {
        const rr = this.store.round.wire;
        return "round" !== rr[0] ? 0 : "blizzard" === rr[5] || "suddenDeath" === rr[5] ? this.tier.heavy : this.tier.light
      }
      create(rr) {
        return this.system = rr.createParticles({
          texture: "square_particle",
          Ky: Math.ceil(this.tier.heavy * BL[1]),
          minLifeTime: BL[0] / eL,
          maxLifeTime: BL[1] / eL,
          minEmitPower: 2 * eL,
          maxEmitPower: 2 * eL * 1.3,
          minSize: .07,
          maxSize: .15,
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.35, -1, -.35],
          dir2: [aL, -1, aL],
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
          blendMode: NL.f.Standard
        }, {
          pos: this.at,
          half: qL
        }), this.system
      }
    }
    class xL {
      constructor(rr) {
        this.api = rr, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
      }
      add(rr, Lr, tr) {
        const pr = document.createElement("div");
        pr.className = tr ? "FortsSplat Froze" : "FortsSplat", pr.hidden = !0;
        for (let sr = 0; sr < 8; sr++) {
          const rr = document.createElement("i");
          rr.style.rotate = 45 * sr + "deg", pr.append(rr)
        }
        if (tr) {
          const rr = document.createElement("b");
          rr.textContent = "FROZEN!", pr.append(rr)
        }
        this.root.append(pr), this.splats.push({
          element: pr,
          victimId: rr,
          feet: Lr,
          until: performance.now() + (tr ? 800 : 450)
        })
      }
      frame(rr) {
        if (0 === this.splats.length) return;
        const Lr = performance.now();
        this.splats = this.splats.filter((tr => {
          var pr;
          if (Lr >= tr.until) return tr.element.remove(), !1;
          const sr = null !== (pr = this.api.getPositionView(tr.victimId)) && void 0 !== pr ? pr : tr.feet;
          this.target[0] = sr[0], this.target[1] = sr[1] + 1.1, this.target[2] = sr[2];
          const Kr = rr.projectWorldPosToViewport(this.target);
          return (0, pL.c)(tr.element, !Kr), Kr && (0, pL.b)(tr.element, Kr.x, Kr.y), !0
        }))
      }
      dispose() {
        this.root.remove(), this.splats = []
      }
    }
    const jL = function(rr, Lr, tr, pr) {
      let {
        localPlayerId: sr
      } = pr;
      const Kr = new lr;
      let kr = null,
        Sr = null,
        Rr = null;
      const Nr = new wL(Kr);
      let yr = null,
        qr = null;
      return {
        onCreate: rr => {
          yr = rr, kr = new RL(rr, sr, Kr), Sr = new CL(rr, sr, Kr), Rr = new xL(rr), qr = (0, br.P)((0, Cr.createElement)(mr, {
            store: Kr,
            reticle: kr,
            markers: Sr
          }))
        },
        onClose: () => {
          var rr, Lr, tr, pr;
          null === (rr = qr) || void 0 === rr || rr(), null === (Lr = kr) || void 0 === Lr || Lr.dispose(), kr = null, null === (tr = Sr) || void 0 === tr || tr.dispose(), Sr = null, null === (pr = Rr) || void 0 === pr || pr.dispose(), Rr = null, Nr.dispose(), yr = null
        },
        onAfterRender: (rr, Lr) => {
          var tr, pr, Kr;
          null === (tr = kr) || void 0 === tr || tr.frame(), null === (pr = Sr) || void 0 === pr || pr.frame(Lr), null === (Kr = Rr) || void 0 === Kr || Kr.frame(Lr), yr && Nr.onAfterRender(yr, yr.getPositionView(sr))
        },
        onPlayerClick: rr => {
          var Lr;
          rr === sr && (null === (Lr = kr) || void 0 === Lr || Lr.tapped())
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          switch (rr) {
            case "fortsRound":
              Kr.receiveRound(Lr);
              break;
            case "fortsSelf":
              Kr.receiveSelf(Lr);
              break;
            case "fortsToast":
              Kr.receiveToast(Lr);
              break;
            case "fortsHit": {
              var tr, pr;
              const rr = Lr;
              null === (tr = kr) || void 0 === tr || tr.hit(rr), null === (pr = Rr) || void 0 === pr || pr.add(rr[4], [rr[5], rr[6], rr[7]], rr[1]);
              break
            }
            case "fortsFrozenBy":
              Kr.receiveFrozenBy(Lr);
              break;
            case "fortsMarkers":
              Kr.receiveMarkers(Lr);
              break;
            case "fortsBoard":
              Kr.receiveBoard(Lr);
              break;
            case "fortsItem":
              Kr.receiveItem(Lr);
              break;
            case "fortsRoundEnd":
              Kr.receiveRoundEnd(Lr)
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);