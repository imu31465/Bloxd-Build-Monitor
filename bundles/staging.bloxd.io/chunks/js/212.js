export const id = 212;
export const ids = [212];
export const modules = {
  12360: (II, JI, iI) => {
    iI.d(JI, {
      c: () => XI,
      e: () => DI,
      h: () => LI,
      k: () => PI,
      m: () => eI,
      p: () => kI
    });
    iI(66);
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(813),
      EI = iI(3371),
      gI = iI(1566),
      wI = iI(5093),
      MI = iI(12363),
      uI = iI(1453);

    function xI(II) {
      return (0, MI.u)(II, mI.l, MI.d, MI.h, MI.i)
    }

    function kI(II) {
      const JI = [];
      for (let pI = 0; pI < mI.l; pI++) {
        var iI;
        JI.push(null !== (iI = II[pI]) && void 0 !== iI ? iI : null)
      }
      return JI
    }

    function eI(II) {
      return II.findIndex((II => null !== II))
    }

    function PI(II) {
      let {
        closed: JI,
        closedDrawing: iI,
        closedHighlight: pI,
        pad: mI = !1
      } = II;
      return rI()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: mI,
        EmoteWheelOverlayClosed: JI,
        EmoteWheelOverlayClosedDrawing: JI && iI,
        EmoteWheelOverlayClosedHighlight: JI && pI
      })
    }

    function DI(II) {
      return II.flatMap((II => {
        const JI = null !== II ? (0, wI.g)("emote", II) : null;
        return null !== JI ? [JI] : []
      }))
    }

    function LI(II, JI, iI) {
      const pI = null !== JI ? II[JI] : null;
      return null !== pI ? (0, EI.f)(pI).displayName : iI("emotes:pickEmote")
    }

    function XI(II) {
      let {
        slots: JI,
        highlightedSlotIdx: iI,
        centreLabel: pI,
        onSelect: kI
      } = II;
      const {
        t: eI
      } = (0, gI.D)();
      return (0, uI.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * MI.s + "rem",
          height: 2 * MI.s + "rem"
        },
        children: [(0, uI.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${MI.m} ${MI.m}`,
          children: [JI.map(((II, JI) => (0, uI.jsx)("path", {
            d: xI(JI),
            className: rI()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: JI === iI,
              EmoteWheelWedgeDisabled: null === II
            }),
            onClick: JI => {
              JI.stopPropagation(), null !== II && (null === kI || void 0 === kI || kI(II))
            },
            "aria-label": null !== II ? (0, EI.f)(II).displayName : eI("emotes:emptySlot")
          }, JI))), (0, uI.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: MI.d,
            cy: MI.d,
            r: MI.i
          }), (0, uI.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: MI.d,
            cy: MI.d,
            r: MI.h
          }), null !== iI && (0, uI.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: xI(iI)
          })]
        }), JI.map(((II, JI) => {
          const pI = (0, MI.y)(JI, mI.l),
            EI = MI.b * Math.cos(pI),
            gI = MI.b * Math.sin(pI);
          return (0, uI.jsx)("div", {
            className: rI()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: JI === iI,
              EmoteWheelSlotIconDisabled: null === II
            }),
            style: {
              left: `calc(50% + ${EI}rem)`,
              top: `calc(50% + ${gI}rem)`,
              backgroundImage: null !== II ? `url(${(0,wI.g)("emote",II)})` : void 0
            },
            "aria-hidden": !0
          }, JI)
        })), (0, uI.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: pI
        })]
      })
    }
  },
  12358: (II, JI, iI) => {
    iI.d(JI, {
      e: () => AI,
      g: () => CI,
      i: () => FI
    });
    var pI = iI(66),
      rI = iI(7064),
      mI = iI(1481),
      EI = iI(2002),
      gI = iI(19),
      wI = iI(6454),
      MI = iI(3371),
      uI = iI(813),
      xI = iI(2679),
      kI = iI(2734),
      eI = iI(1566),
      PI = iI(12),
      DI = iI(2228),
      LI = iI(12360),
      XI = iI(12370),
      HI = iI(12363),
      qI = iI(12378),
      hI = iI(12262),
      ZI = iI(12385),
      KI = iI(4672),
      yI = iI(12392),
      cI = (iI(12420), iI(1453));
    let nI = null;

    function CI() {
      return null !== nI
    }

    function FI() {
      return "pad" === nI
    }

    function NI() {
      return "inGame" === PI.d.get("gameState") && !(0, DI.v)()
    }
    const AI = (0, pI.memo)((function() {
      const {
        t: II
      } = (0, eI.D)(), {
        userContext: JI
      } = (0, mI.b)(), [iI, PI] = (0, pI.useState)(null), [FI, AI] = (0, pI.useState)(null), VI = (0, pI.useRef)(null), bI = (0, pI.useCallback)((II => {
        VI.current = II, AI(II)
      }), []), WI = (0, pI.useRef)(0), GI = (0, pI.useRef)(null), jI = (0, pI.useRef)({
        x: 0,
        y: 0
      }), oI = (0, pI.useRef)(null), [fI, sI] = (0, pI.useState)(0), tI = (0, pI.useMemo)((() => {
        const II = (0, KI.y)(JI);
        return (0, LI.p)(II)
      }), [JI, fI, JI.getOwnedCosmeticPacks(), JI.dailyDrop]), {
        keptInPlace: SI,
        closedDrawing: TI,
        closedHighlightSlotIdx: dI,
        faceKey: aI,
        noteOpen: OI,
        noteClose: YI
      } = (0, yI.e)(tI, CI);
      (0, kI.e)("cosmeticsUpdated", (II => {
        II.some((II => II.local && "emote" === II.EI)) && sI((II => II + 1))
      }));
      const RI = (0, pI.useRef)(!1),
        QI = (0, pI.useCallback)((function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === II && (0, qI.d)(), RI.current = JI, OI(II), jI.current = {
            x: 0,
            y: 0
          }, bI(null), PI(II)
        }), [bI, OI]),
        UI = (0, pI.useCallback)((() => {
          YI(), PI(null), bI(null), jI.current = {
            x: 0,
            y: 0
          }
        }), [bI, YI]),
        lI = (0, pI.useCallback)((II => {
          if (Date.now() < WI.current) return;
          const JI = (0, MI.f)(II),
            iI = !!JI.holdUntilMove,
            pI = iI ? 600 : Math.ceil(1e3 * JI.animation.animation_length / MI.d) + 200;
          WI.current = Date.now() + pI, GI.current = II, xI.gameBridge.send("playEmote", II), xI.gameBridge.send("applyTemporaryThirdPerson", iI ? {} : {
            durationMs: pI
          })
        }), []);
      (0, EI.d)("requestToggleEmoteWheel", (() => {
        null === iI ? NI() && QI("click") : UI()
      })), (0, EI.d)("requestEmoteWheelHoldOpen", (() => {
        null === iI && NI() && QI((0, XI.b)() ? "hold" : "click")
      })), (0, EI.d)("requestEmoteWheelPadOpen", (II => {
        null !== iI || !NI() || (0, hI.e)() || (0, ZI.r)() || QI("pad", II)
      })), (0, EI.d)("requestEmoteRepeatLast", (() => {
        if (null !== iI || !NI() || (0, hI.e)() || (0, ZI.r)()) return;
        const II = GI.current;
        null !== II && tI.includes(II) ? lI(II) : QI("pad", !0)
      }));
      const vI = () => {
        const II = VI.current,
          JI = null !== II ? tI[II] : null;
        null !== JI && "pad" === iI && Date.now() < WI.current || (UI(), null !== JI && lI(JI))
      };
      (0, EI.d)("emoteWheelPadAim", (II => {
        if ("pad" !== iI) return;
        const JI = (0, HI.D)(II, uI.l, VI.current);
        bI(null !== JI && null !== tI[JI] ? JI : null)
      })), (0, EI.d)("requestEmoteWheelPadCommit", (II => {
        "pad" !== iI || II && RI.current || vI()
      })), (0, EI.d)("appManagerUpdated|activeInputDevice", (II => {
        null !== iI && "pad" === iI !== ("gamepad" === II) && UI()
      })), (0, pI.useLayoutEffect)((() => (nI = iI, (0, wI.t)("emoteWheel", "pad" === iI), gI.p.Mx(wI.n), () => {
        nI = null, (0, wI.t)("emoteWheel", !1), gI.p.Mx(wI.n)
      })), [iI]), (0, EI.d)("requestEmoteWheelHoldRelease", (() => {
        "hold" === iI && vI()
      })), (0, EI.d)("requestEmoteWheelClose", (() => {
        null !== iI && UI()
      })), (0, EI.d)("appManagerUpdated|gameState", (II => {
        "inGame" !== II && UI()
      })), (0, EI.d)("appManagerUpdated|menuStack", (() => {
        (0, DI.v)() && UI()
      })), (0, EI.d)("pointerLockUpdate", (II => {
        II || "hold" !== iI || UI()
      })), (0, pI.useEffect)((() => {
        if (null === iI) return;
        const II = II => {
          "Escape" === II.key && (II.stopImmediatePropagation(), II.preventDefault(), UI())
        };
        return document.addEventListener("keydown", II, !0), () => {
          document.removeEventListener("keydown", II, !0)
        }
      }), [iI, UI]), (0, rI.e)(!0, "click" === iI, "EmoteWheelOverlay"), (0, pI.useEffect)((() => {
        if ("hold" === iI) return xI.gameBridge.send("holdEmoteWheel", !0), () => {
          xI.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [iI]), (0, pI.useEffect)((() => {
        if ("hold" !== iI) return;
        const II = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          JI = HI.s * II,
          pI = HI.p * II,
          rI = II => {
            let iI = jI.current.x + II.movementX,
              rI = jI.current.y + II.movementY;
            const mI = Math.hypot(iI, rI);
            if (mI > JI) {
              const II = JI / mI;
              iI *= II, rI *= II
            }
            jI.current = {
              x: iI,
              y: rI
            }, bI(function(II, JI, iI, pI) {
              if (Math.hypot(II, JI) < iI) return null;
              const rI = (0, HI.x)(II, JI, uI.l);
              return null === pI[rI] ? null : rI
            }(iI, rI, pI, tI))
          };
        return document.addEventListener("mousemove", rI), () => {
          document.removeEventListener("mousemove", rI)
        }
      }), [iI, tI, bI]);
      const zI = null === iI,
        BI = !zI || SI;
      if ((0, pI.useLayoutEffect)((() => {
          var II;
          null === (II = oI.current) || void 0 === II || II.toggleAttribute("inert", zI)
        }), [zI, BI]), !BI) return null;
      const IJ = zI ? dI : "hold" === iI || "pad" === iI ? FI : null,
        JJ = (0, LI.h)(tI, zI ? dI : FI, II);
      return (0, cI.jsx)("div", {
        ref: oI,
        className: (0, LI.k)({
          closed: zI,
          closedDrawing: TI,
          closedHighlight: null !== dI,
          pad: "pad" === iI
        }),
        "aria-hidden": !!zI || void 0,
        onMouseDown: zI ? void 0 : II => {
          II.target === II.currentTarget && UI()
        },
        children: (0, cI.jsx)(LI.c, {
          slots: tI,
          highlightedSlotIdx: IJ,
          centreLabel: JJ,
          onSelect: zI ? void 0 : II => {
            UI(), lI(II)
          }
        }, aI)
      })
    }))
  },
  12309: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      d: () => mI
    });
    var pI = iI(2658);
    const rI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      mI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && rI.test(II.keycode),
      EI = II => "Space" === II ? "_" : pI.g[II]
  },
  12370: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    var pI = iI(12);

    function rI() {
      return !pI.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12401: (II, JI, iI) => {
    iI.d(JI, {
      b: () => xI,
      f: () => DI,
      i: () => PI,
      k: () => qI,
      o: () => LI,
      r: () => HI,
      s: () => XI
    });
    var pI = iI(66),
      rI = iI(4383),
      mI = iI(19),
      EI = iI(12),
      gI = iI(12410),
      wI = iI(12396),
      MI = iI(976),
      uI = iI(5064);
    const xI = 2e3,
      kI = 2,
      eI = 8;

    function PI(II, JI) {
      let {
        lowPriority: iI = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pI = II.map((II => {
        const JI = new Image;
        return iI && (JI.fetchPriority = "low"), JI.src = II, JI.decode().catch((() => {}))
      }));
      return new Promise((II => {
        const iI = setTimeout((() => {
          II("timed out")
        }), JI);
        Promise.all(pI).then((() => {
          clearTimeout(iI), II("decoded")
        }))
      }))
    }

    function DI(II) {
      let JI = 0,
        iI = 0;
      const pI = () => {
        JI++, JI > kI ? II() : iI = requestAnimationFrame(pI)
      };
      return iI = requestAnimationFrame(pI), () => {
        cancelAnimationFrame(iI)
      }
    }

    function LI(II) {
      let JI = () => {};
      const iI = () => {
        JI = (0, MI.b)((JI => {
          JI.timeRemaining() < eI ? iI() : II()
        }))
      };
      return iI(), () => {
        JI()
      }
    }

    function XI(II, JI) {
      let iI = () => {},
        pI = null;
      const rI = () => {
        iI = II((() => {
          const II = (0, uI.f)();
          null !== II ? (pI = II, JI(II)) : iI = (0, uI.s)(rI)
        }))
      };
      return rI(), () => {
        var II;
        iI(), null === (II = pI) || void 0 === II || II()
      }
    }

    function HI(II, JI) {
      return XI((JI => function(II, JI) {
        let iI, pI = !1,
          rI = () => {};
        const mI = () => {
          if (pI) return;
          const EI = II.pollMsUntilIdle();
          EI > 0 ? iI = setTimeout(mI, EI) : rI = (0, MI.b)((iI => {
            pI || (iI.timeRemaining() < eI || II.pollMsUntilIdle() > 0 ? mI() : JI())
          }))
        };
        return mI(), () => {
          pI = !0, clearTimeout(iI), rI()
        }
      }(II, JI)), JI)
    }

    function qI(II, JI) {
      let {
        drawsOnShow: iI = !1,
        keepsWatching: MI = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const uI = iI || MI,
        xI = (0, rI.n)(),
        [kI, eI] = (0, pI.useState)((() => xI.shown || !uI && EI.d.get("isAppSkipped"))),
        [PI, LI] = (0, pI.useState)(!1);
      return (0, pI.useEffect)((() => {
        if (kI) return;
        let iI, pI = !1,
          rI = () => {},
          PI = performance.now(),
          XI = () => {},
          qI = !uI,
          hI = null,
          ZI = null,
          KI = !1,
          yI = null,
          cI = () => {};
        const nI = () => {
            var II;
            cI(), null === (II = yI) || void 0 === II || II.stop(), yI = null
          },
          CI = JI => {
            pI || (pI = !0, nI(), eI(!0), (0, gI.E)(II, JI, performance.now() - PI))
          },
          FI = uI ? () => {} : xI.whenShown((() => {
            CI("cut short as the in-game UI showed")
          })),
          NI = mI.p.subscribe("appManagerUpdated|isAppSkipped", (JI => {
            if (JI && qI && MI && null !== ZI) iI = ZI, qI = !1, KI = !0, rI(), rI = () => {}, nI(), cI = () => {}, LI(!0), hI = iI, (0, gI.E)(II, "paused by a full-screen prompt", performance.now() - PI);
            else if (JI && qI) CI("cut short by a full-screen prompt");
            else if (!JI && null !== hI) {
              const II = hI;
              hI = null, II()
            }
            var iI
          }));
        return qI && EI.d.get("isAppSkipped") && CI("cut short by a full-screen prompt"), pI || JI({
          over: () => pI,
          paused: () => KI,
          afterFrames: II => {
            KI || (rI = DI((() => {
              pI || KI || II()
            })))
          },
          whenShown: II => {
            const JI = () => {
              pI || (qI = !0, KI ? (KI = !1, II(), LI(!1)) : (PI = performance.now(), II()))
            };
            MI && (ZI = JI), XI = xI.whenShown((() => {
              EI.d.get("isAppSkipped") ? hI = JI : JI()
            }))
          },
          whenIdle: II => {
            KI || (cI = HI(yI ??= (0, wI.c)(), (JI => {
              pI || KI ? JI() : II(JI)
            })))
          },
          after: (II, JI) => {
            iI = setTimeout((() => {
              pI || JI()
            }), II)
          },
          finish: CI
        }), () => {
          pI = !0, clearTimeout(iI), rI(), nI(), FI(), XI(), mI.p.unsubscribe(NI)
        }
      }), []), !kI && !PI
    }
  },
  12363: (II, JI, iI) => {
    iI.d(JI, {
      C: () => kI,
      D: () => eI,
      b: () => mI,
      d: () => gI,
      h: () => MI,
      i: () => wI,
      m: () => EI,
      p: () => rI,
      s: () => pI,
      u: () => PI,
      x: () => xI,
      y: () => uI
    });
    const pI = 14,
      rI = 6,
      mI = (pI + rI) / 2,
      EI = 200,
      gI = EI / 2,
      wI = EI / 2 - 1,
      MI = rI / pI * (EI / 2),
      uI = (II, JI) => -Math.PI / 2 + 2 * II * Math.PI / JI,
      xI = (II, JI, iI) => {
        const pI = 2 * Math.PI / iI;
        return (Math.round((Math.atan2(JI, II) + Math.PI / 2) / pI) % iI + iI) % iI
      },
      kI = .5,
      eI = (II, JI, iI) => Math.hypot(II.x, II.y) < kI ? iI : xI(II.x, II.y, JI),
      PI = (II, JI, iI, pI, rI) => {
        const mI = Math.PI / JI,
          EI = uI(II, JI),
          gI = EI - mI,
          wI = EI + mI,
          MI = (II, JI) => `${iI+II*Math.cos(JI)} ${iI+II*Math.sin(JI)}`;
        return [`M ${MI(pI,gI)}`, `L ${MI(rI,gI)}`, `A ${rI} ${rI} 0 0 1 ${MI(rI,wI)}`, `L ${MI(pI,wI)}`, `A ${pI} ${pI} 0 0 0 ${MI(pI,gI)}`, "Z"].join(" ")
      }
  },
  12392: (II, JI, iI) => {
    iI.d(JI, {
      b: () => xI,
      c: () => eI,
      e: () => PI
    });
    var pI = iI(66),
      rI = iI(12),
      mI = iI(12396),
      EI = iI(12401),
      gI = iI(5064),
      wI = iI(12360),
      MI = iI(12410),
      uI = iI(1746);
    const xI = 150,
      kI = 1e3;

    function eI() {
      const II = (0, uI.n)("wheelClosedDraw");
      return "zero" === II || "off" === II ? II : "nearZero"
    }

    function PI(II, JI) {
      const [iI, uI] = (0, pI.useState)(!1), [PI, DI] = (0, pI.useState)(!1), [LI, XI] = (0, pI.useState)(null), [HI, qI] = (0, pI.useState)(0), hI = (0, pI.useRef)(null), ZI = (0, pI.useRef)(II);
      ZI.current = II;
      const KI = (0, pI.useRef)(JI);
      KI.current = JI;
      const yI = (0, pI.useRef)(!1),
        cI = (0, pI.useCallback)((() => {
          yI.current && (yI.current = !1, (0, MI.h)(ZI.current))
        }), []);
      (0, pI.useEffect)((() => cI), [cI]);
      const nI = (0, pI.useCallback)((II => {
        const JI = hI.current;
        yI.current = !0, (0, MI.q)(II, ZI.current, null !== JI), null !== JI && (JI(), qI((II => II + 1))), uI(!0)
      }), []);
      return (0, pI.useEffect)((() => {
        const II = eI();
        if ("off" === II) return void(0, MI.e)();
        const JI = "nearZero" === II,
          iI = JI ? "closed draw" : "closed raster at opacity 0",
          pI = (0, mI.c)(),
          PI = performance.now();
        let LI, HI = !1,
          qI = () => {},
          yI = () => {};
        const cI = () => {
            qI(), yI(), clearTimeout(LI)
          },
          nI = II => {
            HI = !0, pI.stop(), (0, MI.l)(II, performance.now() - PI, JI ? .004 : 0)
          },
          CI = II => {
            qI = (0, EI.r)(pI, (JI => {
              if (KI.current() || rI.d.get("isAppSkipped")) return JI(), void(LI = setTimeout((() => {
                CI(II)
              }), kI));
              II(JI)
            }))
          },
          FI = () => {
            CI((II => {
              if ((0, gI.k)("emote wheel highlight")) return II(), void nI("its highlight drawn in the join's waits");
              const pI = (0, wI.m)(ZI.current);
              if (pI < 0) return II(), void nI("with no emote to highlight");
              const rI = () => {
                hI.current = null, XI(null), DI(!1)
              };
              hI.current = () => {
                cI(), rI(), FI()
              }, DI(JI), XI(pI);
              const mI = (0, gI.m)("emote wheel highlight");
              yI = (0, EI.f)((() => {
                LI = setTimeout((() => {
                  rI(), (0, MI.m)(iI, ZI.current), JI && mI(), II(), nI("with its highlight")
                }), xI)
              }))
            }))
          };
        return CI((II => {
          uI(!0), DI(JI);
          const pI = (0, gI.m)("emote wheel closed");
          yI = (0, EI.f)((() => {
            DI(!1), (0, MI.m)(iI, ZI.current), JI && pI(), II(), (0, gI.k)("emote wheel highlight") ? nI("its highlight drawn in the join's waits") : (0, EI.i)((0, wI.e)(ZI.current), EI.b).then((() => {
              HI || FI()
            }))
          }))
        })), () => {
          HI = !0, cI(), pI.stop(), hI.current = null
        }
      }), []), {
        keptInPlace: iI,
        closedDrawing: PI,
        closedHighlightSlotIdx: LI,
        faceKey: HI,
        noteOpen: nI,
        noteClose: cI
      }
    }
  },
  12442: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(66),
      rI = iI(12340),
      mI = iI(4376);

    function EI() {
      const II = (0, mI.m)("shopInfo"),
        [, JI] = (0, pI.useState)((() => (0, rI.c)(II)));
      return (0, mI.i)("shopInfo", (II => {
        JI((0, rI.c)(II))
      })), !(0, rI.c)(II)
    }
  },
  12305: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      e: () => EI,
      h: () => gI,
      j: () => rI
    });
    var pI = iI(12309);
    const rI = II => {
        const JI = [];
        II.holdingGun && JI.push({
          kind: "reload"
        }), II.touchscreenActionButton && JI.push({
          kind: "touchButton",
          label: II.touchscreenActionButton
        });
        for (const mI of null !== (iI = null === (rI = II.customButtons) || void 0 === rI ? void 0 : rI.filter(pI.d)) && void 0 !== iI ? iI : []) {
          var iI, rI;
          JI.push({
            kind: "customButton",
            id: mI.id,
            icon: mI.icon,
            description: mI.description
          })
        }
        return JI
      },
      mI = II => II.length >= 2,
      EI = II => "specialAction" !== II.kind,
      gI = (II, JI) => {
        if (null === II || null === JI) return II === JI;
        if (II.kind !== JI.kind) return !1;
        switch (II.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return II.action === JI.action;
          case "customButton":
            return II.id === JI.id && II.icon === JI.icon;
          case "touchButton":
            return II.label === JI.label
        }
      }
  },
  12296: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      g: () => eI,
      h: () => xI,
      l: () => PI
    });
    var pI = iI(66),
      rI = iI(19),
      mI = iI(2002),
      EI = iI(12305),
      gI = iI(12316);
    let wI = null;
    const MI = () => wI,
      uI = II => {
        (0, EI.h)(wI, II) || (wI = II, rI.p.Mx(gI.f, wI))
      },
      xI = () => {
        const [II, JI] = (0, pI.useState)(MI);
        return (0, mI.d)(gI.f, JI), II
      };
    let kI = !1;
    const eI = II => {
        II !== kI && (kI = II, rI.p.Mx(gI.i, II))
      },
      PI = () => {
        const [II, JI] = (0, pI.useState)(kI);
        return (0, mI.d)(gI.i, JI), II
      }
  },
  12316: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      f: () => pI,
      i: () => rI,
      k: () => gI,
      l: () => wI,
      m: () => MI,
      q: () => EI
    });
    const pI = "controllerActionHintChanged",
      rI = "controllerActionWheelHintChanged",
      mI = "controllerOpenChat",
      EI = "controllerSneakToggledChanged",
      gI = "controllerAttackLatchedChanged",
      wI = "controllerDropStackHoldChanged",
      MI = "controllerPickBlockHintChanged"
  },
  12239: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => mI,
      i: () => wI,
      m: () => gI
    });
    var pI = iI(2002),
      rI = iI(1946);
    const mI = "controllerInventoryCursorChanged",
      EI = {
        showing: !1,
        kind: null,
        holding: !1,
        slotHasItem: !1,
        pressHints: null,
        hasCategories: !1,
        hasList: !1,
        openButtonCloses: !1,
        steppingSlots: !1,
        quickMoveToHotbar: !1,
        dropStackHold: null,
        hotbarPicking: !1
      },
      gI = () => {
        var II, JI;
        return (0, pI.h)(mI, null !== (II = null === (JI = (0, rI.g)()) || void 0 === JI ? void 0 : JI.getInventoryCursorState()) && void 0 !== II ? II : EI)
      },
      wI = () => {
        var II, JI;
        return null !== (II = null === (JI = (0, rI.g)()) || void 0 === JI ? void 0 : JI.isPadSteppingSlots()) && void 0 !== II && II
      }
  },
  12237: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI,
      h: () => gI,
      l: () => wI,
      n: () => EI,
      q: () => mI,
      s: () => uI,
      v: () => xI
    });
    let pI = null;
    const rI = new Set,
      mI = II => (pI = II, () => {
        if (pI === II) {
          pI = null;
          for (const II of rI) II()
        }
      }),
      EI = II => (rI.add(II), () => {
        rI.delete(II)
      }),
      gI = () => pI,
      wI = () => null !== pI;
    let MI = null;
    const uI = II => {
        MI = II
      },
      xI = () => {
        const II = MI;
        return MI = null, II
      },
      kI = (II, JI) => {
        var iI, pI;
        return null !== (iI = null !== (pI = II.find((II => II.element === JI))) && void 0 !== pI ? pI : II.find((II => II.element.contains(JI)))) && void 0 !== iI ? iI : null
      }
  },
  12243: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => EI
    });
    var pI = iI(66);
    const rI = new WeakMap,
      mI = II => {
        var JI, iI;
        return null !== (JI = null === (iI = rI.get(II)) || void 0 === iI ? void 0 : iI.current) && void 0 !== JI ? JI : null
      },
      EI = (II, JI) => {
        const iI = (0, pI.useRef)(JI);
        iI.current = JI;
        const mI = (0, pI.useRef)(null);
        (0, pI.useEffect)((() => {
          const JI = II.current,
            pI = mI.current;
          JI !== pI && (pI && rI.get(pI) === iI && rI.delete(pI), mI.current = JI, JI && rI.set(JI, iI))
        })), (0, pI.useEffect)((() => () => {
          const II = mI.current;
          II && rI.get(II) === iI && rI.delete(II), mI.current = null
        }), [])
      }
  },
  12428: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => wI,
      i: () => gI
    });
    iI(19);
    var pI = iI(2670),
      rI = iI(1946),
      mI = iI(1928);
    const EI = II => {
        var JI, iI;
        return (0, mI.l)() && null !== (JI = null === (iI = (0, rI.g)()) || void 0 === iI ? void 0 : iI.getGlyphForNoaAction(II)) && void 0 !== JI ? JI : null
      },
      gI = "controllerGlyph:",
      wI = II => II.startsWith(gI);
    mI.b, pI.h, pI.e
  },
  11709: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      e: () => wI,
      g: () => mI
    });
    const pI = (II, JI) => {
        var iI, pI;
        return null !== (iI = II && (null === (pI = Object.getOwnPropertyDescriptor(II, JI)) || void 0 === pI ? void 0 : pI.get)) && void 0 !== iI ? iI : null
      },
      rI = II => {
        const JI = II.vendorName;
        return "string" === typeof JI ? JI : void 0
      },
      mI = II => {
        const JI = II;
        return {
          index: JI.index,
          id: JI.id,
          connected: JI.connected,
          mapping: JI.mapping,
          buttons: Array.from(JI.buttons, (II => ({
            pressed: II.pressed,
            value: II.value
          }))),
          axes: Array.from(JI.axes),
          vendorName: rI(II)
        }
      },
      EI = ((II, JI) => {
        const iI = pI(II, "index"),
          mI = pI(II, "id"),
          EI = pI(II, "connected"),
          gI = pI(II, "mapping"),
          wI = pI(II, "buttons"),
          MI = pI(II, "axes"),
          uI = pI(JI, "pressed"),
          xI = pI(JI, "value");
        return iI && mI && EI && gI && wI && MI && uI && xI ? II => {
          const JI = wI.call(II),
            pI = MI.call(II),
            kI = {
              index: Number(iI.call(II)),
              id: String(mI.call(II)),
              connected: !0 === EI.call(II),
              mapping: String(gI.call(II)),
              buttons: [],
              axes: [],
              vendorName: rI(II)
            };
          for (let iI = 0; iI < JI.length; iI++) kI.buttons.push({
            pressed: !0 === uI.call(JI[iI]),
            value: Number(xI.call(JI[iI]))
          });
          for (let iI = 0; iI < pI.length; iI++) kI.axes.push(Number(pI[iI]));
          return kI
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      gI = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      wI = () => gI ? gI.call(navigator) : []
  },
  11705: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => pI,
      f: () => mI,
      g: () => rI
    });
    const pI = {
        min: .1,
        max: .3
      },
      rI = 1e3,
      mI = 100;
    class EI {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(II, JI) {
        const iI = null === this.lastMs ? 0 : Math.min(Math.max(0, JI - this.lastMs), mI);
        this.lastMs = JI;
        const EI = Math.hypot(II.x, II.y);
        if (EI >= pI.max) return this.anchor = null, void(this.returning = !0);
        EI >= pI.min || (this.returning = !1);
        const gI = this.anchor;
        if (!gI || Math.hypot(II.x - gI.x, II.y - gI.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: II.x,
          y: II.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += iI, this.steadyMs < rI) return;
        const wI = Math.max(EI, Math.hypot(gI.x, gI.y));
        wI < pI.min ? this.deadzone = 0 : this.returning && (this.deadzone = wI + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(II) {
        return Math.hypot(II.x, II.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : II
      }
    }
  },
  11712: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    const pI = II => ({
        pressed: II,
        value: II ? 1 : 0
      }),
      rI = II => {
        const JI = JI => {
            var iI;
            return null !== (iI = II.buttons[JI]) && void 0 !== iI ? iI : pI(!1)
          },
          iI = JI => {
            var iI;
            return null !== (iI = II.axes[JI]) && void 0 !== iI ? iI : 0
          },
          rI = II.axes.length > 9,
          mI = rI ? (II => {
            const JI = 0 !== II;
            return {
              up: JI && (II >= -1 && II < -.7 || II >= .95 && II <= 1),
              right: JI && II >= -.75 && II < -.1,
              down: JI && II >= -.2 && II < .45,
              left: JI && II >= .4 && II <= 1
            }
          })(iI(9)) : {
            up: iI(5) < -.5,
            down: iI(5) > .5,
            left: iI(4) < -.5,
            right: iI(4) > .5
          };
        return {
          ...II,
          mapping: "standard",
          buttons: [JI(1), JI(2), JI(0), JI(3), JI(4), JI(5), JI(6), JI(7), JI(8), JI(9), JI(10), JI(11), pI(mI.up), pI(mI.down), pI(mI.left), pI(mI.right), JI(12)],
          axes: [iI(0), iI(1), iI(2), iI(rI ? 5 : 3)]
        }
      }
  },
  12267: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      g: () => rI
    });
    let pI = null;
    const rI = function(II) {
        const JI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pI = JI, () => {
          pI === JI && (pI = null)
        }
      },
      mI = () => {
        var II;
        return null !== (II = pI) && void 0 !== II && II.canCycle() ? pI.cycle : null
      }
  },
  12385: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      g: () => EI,
      h: () => mI,
      l: () => pI,
      n: () => gI,
      r: () => MI,
      t: () => uI
    });
    const pI = "controllerActionWheelOpen",
      rI = "controllerActionWheelAim",
      mI = "controllerActionWheelCommit",
      EI = "controllerActionWheelClose",
      gI = "controllerActionWheelPick";
    let wI = !1;
    const MI = () => wI,
      uI = II => {
        wI = II
      }
  },
  12378: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => rI
    });
    let pI = 0;
    const rI = () => {
        pI++
      },
      mI = () => pI
  },
  12262: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      h: () => rI,
      k: () => EI,
      n: () => mI,
      o: () => pI,
      r: () => MI
    });
    const pI = "controllerQuickChatWheelOpen",
      rI = "controllerQuickChatWheelAim",
      mI = "controllerQuickChatWheelCommit",
      EI = "controllerQuickChatWheelClose";
    let gI = !1;
    const wI = () => gI,
      MI = II => {
        gI = II
      }
  },
  12410: (II, JI, iI) => {
    iI.d(JI, {
      A: () => qI,
      E: () => PI,
      I: () => AI,
      M: () => eI,
      b: () => LI,
      d: () => DI,
      e: () => hI,
      h: () => jI,
      l: () => XI,
      m: () => bI,
      q: () => GI,
      t: () => cI,
      w: () => HI
    });
    var pI = iI(19),
      rI = iI(12414),
      mI = iI(12418),
      EI = iI(1746);
    const gI = 40;
    let wI = !1,
      MI = null,
      uI = null,
      xI = 0;

    function kI() {
      let II = 0;
      return JI => {
        II >= gI || (II++, (0, EI.k)("frame", `${JI} at ${(0,mI.c)(performance.now())} ms${II===gI?" (last of these lines)":""}`))
      }
    }

    function eI() {
      if (xI = 0, wI) return;
      wI = !0, document.hidden && (MI = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (MI = performance.now(), uI = null) : uI = performance.now()
      }));
      const II = kI();
      pI.p.subscribe("cameraZoomSet", (JI => {
        0 === xI && JI > 0 ? II(`zoom left first person (to ${JI.toFixed(1)})`) : xI > 0 && 0 === JI && II("zoom back to first person"), xI = JI
      }));
      const JI = kI(),
        iI = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [rI, mI] of Object.entries(iI)) pI.p.subscribe(rI, (() => {
        JI(`emote wheel asked for (${mI})`)
      }))
    }

    function PI(II, JI, iI) {
      (0, EI.r)("frame") && (0, EI.k)("frame", `${II} prewarm ${JI} after ${Math.round(iI)} ms, at ${(0,mI.c)(performance.now())} ms`)
    }

    function DI(II, JI) {
      (0, EI.r)("frame") && (0, EI.k)("frame", `chat effect prewarm scope ${II}, worn in the room: [${JI.join(", ")}], at ${(0,mI.c)(performance.now())} ms`)
    }

    function LI(II, JI, iI) {
      if ((0, EI.r)("frame")) {
        const pI = "menu" === iI ? "for the menu's tiles" : "for a player present";
        (0, EI.k)("frame", `chat effect prewarm drew ${II} ${pI} after ${Math.round(JI)} ms, at ${(0,mI.c)(performance.now())} ms`)
      }
    }

    function XI(II, JI, iI) {
      (0, EI.r)("frame") && (0, EI.k)("frame", `emote wheel drawn closed (opacity ${iI}) ${II} after ${Math.round(JI)} ms, at ${(0,mI.c)(performance.now())} ms`)
    }

    function HI(II, JI, iI) {
      (0, EI.r)("frame") && (0, EI.k)("frame", `join wait prewarm ${II} ${JI} after ${Math.round(iI)} ms, at ${(0,mI.c)(performance.now())} ms`)
    }

    function qI(II) {
      (0, EI.r)("frame") && (0, EI.k)("frame", `join wait prewarm off (${II}), at ${(0,mI.c)(performance.now())} ms`)
    }

    function hI() {
      (0, EI.r)("frame") && (0, EI.k)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,mI.c)(performance.now())} ms`)
    }
    const ZI = 1e3,
      KI = 5e3,
      yI = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function cI(II) {
      var JI;
      yI.watching && (yI.frames++, yI.longestMs = Math.max(yI.longestMs, II), null !== (JI = FI) && void 0 !== JI && JI.tailOver && WI())
    }
    let nI = "unknown",
      CI = null,
      FI = null,
      NI = 0;

    function AI(II) {
      nI = II
    }

    function VI(II) {
      return II.join(",")
    }

    function bI(II, JI) {
      CI = {
        atMs: performance.now(),
        by: II,
        slots: VI(JI)
      }
    }

    function WI() {
      var II;
      const JI = FI;
      if (null === JI) return;
      FI = null, null !== JI.timer && clearTimeout(JI.timer);
      const {
        longestMs: iI,
        frames: pI
      } = yI;
      yI.watching = !1;
      const rI = performance.now(),
        wI = null !== (II = JI.closedMs) && void 0 !== II ? II : rI,
        MI = `to ${Math.round(rI-wI)} ms after its close ${Math.round(wI-JI.openedMs)} ms in`,
        uI = 0 === pI ? "no drawn frames counted" : `longest frame ${(0,mI.c)(iI)} ms of ${pI}`;
      NI++, (0, EI.k)("frame", `${JI.text}; ${uI} ${MI}${NI===gI?" (last of these lines)":""}`)
    }

    function GI(II, JI, iI) {
      if (null !== FI && null === FI.closedMs) return;
      if (WI(), !(0, EI.r)("frame") || NI >= gI) return;
      const pI = performance.now(),
        wI = (0, rI.d)(),
        xI = [`emote wheel opened (${II}) at ${(0,mI.c)(pI)} ms`];
      null === CI ? xI.push("never drawn before", null === wI ? "no render loss" : "a render loss before") : xI.push(`last drawn ${Math.round(pI-CI.atMs)} ms before (${CI.by})`, CI.slots === VI(JI) ? "slots same" : "slots changed", null !== wI && wI >= CI.atMs ? "a render loss since" : "no render loss since"), xI.push(iI ? "face drawn afresh" : "face same", function(II) {
        return null === MI ? "page not hidden since the frame topic started" : null === uI ? `page hidden ${Math.round(II-MI)} ms before, not shown since` : `page last hidden ${Math.round(II-MI)} ms before (for ${Math.round(uI-MI)} ms)`
      }(pI), `backend ${nI}`), FI = {
        openedMs: pI,
        closedMs: null,
        tailOver: !1,
        text: xI.join(", "),
        timer: null
      }, yI.longestMs = 0, yI.frames = 0, yI.watching = !0
    }

    function jI(II) {
      bI("open", II);
      const JI = FI;
      null !== JI && null === JI.closedMs && (JI.closedMs = performance.now(), JI.timer = setTimeout((() => {
        JI.tailOver = !0, JI.timer = setTimeout(WI, KI)
      }), ZI))
    }
  },
  12396: (II, JI, iI) => {
    iI.d(JI, {
      c: () => PI
    });
    var pI = iI(1680),
      rI = iI(2424),
      mI = iI(11709),
      EI = iI(1950),
      gI = iI(11705),
      wI = iI(1959),
      MI = iI(11712);
    const uI = 2e3,
      xI = 300,
      kI = .25,
      eI = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function PI() {
      let II = performance.now();
      const JI = function(II) {
          const JI = new Map,
            iI = (iI, pI, rI) => {
              var mI;
              if ("standard" === iI.mapping) return iI.axes.slice(0, 4);
              if (!(0, EI.e)(iI, II)) return [];
              const wI = `${pI}:${iI.id}`,
                MI = null !== (mI = JI.get(wI)) && void 0 !== mI ? mI : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return JI.set(wI, MI), iI.axes.slice(0, 4).map(((II, JI) => {
                if (!MI.counts[JI]) {
                  var iI;
                  const pI = Math.abs(II) <= kI ? null !== (iI = MI.sinceMs[JI]) && void 0 !== iI ? iI : rI : null;
                  MI.sinceMs[JI] = pI, MI.counts[JI] = null !== pI && rI - pI >= gI.g
                }
                return MI.counts[JI] ? II : 0
              }))
            };
          return () => function(II) {
            let JI = [];
            try {
              JI = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const iI = performance.now();
            for (const [pI, rI] of JI.entries()) {
              if (!rI) continue;
              const JI = (0, mI.g)(rI),
                EI = (0, wI.h)(JI) ? (0, MI.c)(JI) : JI,
                gI = II(EI, pI, iI);
              if (EI.buttons.some((II => II.pressed)) || gI.some((II => Math.abs(II) > kI))) return !0
            }
            return !1
          }(iI)
        }((0, EI.g)()),
        iI = new Set,
        PI = new Set,
        DI = JI => {
          II = performance.now(), JI instanceof KeyboardEvent ? "keyup" === JI.type ? ("Meta" === JI.key && iI.clear(), iI.delete(JI.code)) : JI.metaKey || iI.add(JI.code) : "pointerdown" === JI.type ? PI.add(JI.pointerId) : "pointerup" !== JI.type && "pointercancel" !== JI.type || PI.delete(JI.pointerId)
        },
        LI = () => {
          iI.clear(), PI.clear()
        };
      for (const pI of eI) window.addEventListener(pI, DI, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", LI), {
        pollMsUntilIdle: () => {
          const mI = performance.now();
          return (iI.size > 0 || PI.size > 0 || "visible" !== document.visibilityState || (0, rI.g)(document.activeElement) || JI()) && (II = mI), Math.max(0, II + ((0, pI.j)() ? xI : uI) - mI)
        },
        stop: () => {
          for (const II of eI) window.removeEventListener(II, DI, {
            capture: !0
          });
          window.removeEventListener("blur", LI)
        }
      }
    }
  },
  12340: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(12343),
      rI = iI(784),
      mI = iI(870);

    function EI(II) {
      var JI, iI;
      if ((0, rI.G)(II)) return !0;
      const EI = null !== (JI = null === (iI = mI.siteUsedData[mI.siteUsed]) || void 0 === iI ? void 0 : iI.adConfig.showRewardedAds) && void 0 !== JI && JI;
      for (const rI in II) {
        const JI = II[rI];
        if (null !== JI && void 0 !== JI && JI.items)
          for (const II in JI.items)
            if ((0, pI.j)(JI.items[II], EI)) return !1
      }
      return !0
    }
  },
  12420: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);