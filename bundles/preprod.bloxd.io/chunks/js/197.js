export const id = 197;
export const ids = [197];
export const modules = {
  11484: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => ST,
      e: () => FT,
      h: () => RT,
      i: () => BT,
      l: () => WT,
      m: () => mT
    });
    NT(78);
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(757),
      xT = NT(3131),
      YT = NT(1414),
      GT = NT(4709),
      oT = NT(11486),
      VT = NT(1513);

    function hT(TT) {
      return (0, oT.x)(TT, rT.n, oT.h, oT.k, oT.o)
    }

    function mT(TT) {
      const wT = [];
      for (let dT = 0; dT < rT.n; dT++) {
        var NT;
        wT.push(null !== (NT = TT[dT]) && void 0 !== NT ? NT : null)
      }
      return wT
    }

    function WT(TT) {
      return TT.findIndex((TT => null !== TT))
    }

    function BT(TT) {
      let {
        closed: wT,
        closedDrawing: NT,
        closedHighlight: dT,
        pad: rT = !1
      } = TT;
      return yT()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: rT,
        EmoteWheelOverlayClosed: wT,
        EmoteWheelOverlayClosedDrawing: wT && NT,
        EmoteWheelOverlayClosedHighlight: wT && dT
      })
    }

    function FT(TT) {
      return TT.flatMap((TT => {
        const wT = null !== TT ? (0, GT.h)("emote", TT) : null;
        return null !== wT ? [wT] : []
      }))
    }

    function RT(TT, wT, NT) {
      const dT = null !== wT ? TT[wT] : null;
      return null !== dT ? (0, xT.j)(dT).displayName : NT("emotes:pickEmote")
    }

    function ST(TT) {
      let {
        slots: wT,
        highlightedSlotIdx: NT,
        centreLabel: dT,
        onSelect: mT
      } = TT;
      const {
        t: WT
      } = (0, YT.G)();
      return (0, VT.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * oT.t + "rem",
          height: 2 * oT.t + "rem"
        },
        children: [(0, VT.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${oT.p} ${oT.p}`,
          children: [wT.map(((TT, wT) => (0, VT.jsx)("path", {
            d: hT(wT),
            className: yT()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: wT === NT,
              EmoteWheelWedgeDisabled: null === TT
            }),
            onClick: wT => {
              wT.stopPropagation(), null !== TT && (null === mT || void 0 === mT || mT(TT))
            },
            "aria-label": null !== TT ? (0, xT.j)(TT).displayName : WT("emotes:emptySlot")
          }, wT))), (0, VT.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: oT.h,
            cy: oT.h,
            r: oT.o
          }), (0, VT.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: oT.h,
            cy: oT.h,
            r: oT.k
          }), null !== NT && (0, VT.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: hT(NT)
          })]
        }), wT.map(((TT, wT) => {
          const dT = (0, oT.B)(wT, rT.n),
            xT = oT.e * Math.cos(dT),
            YT = oT.e * Math.sin(dT);
          return (0, VT.jsx)("div", {
            className: yT()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: wT === NT,
              EmoteWheelSlotIconDisabled: null === TT
            }),
            style: {
              left: `calc(50% + ${xT}rem)`,
              top: `calc(50% + ${YT}rem)`,
              backgroundImage: null !== TT ? `url(${(0,GT.h)("emote",TT)})` : void 0
            },
            "aria-hidden": !0
          }, wT)
        })), (0, VT.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: dT
        })]
      })
    }
  },
  11477: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => eT,
      e: () => lT,
      i: () => bT
    });
    var dT = NT(78),
      yT = NT(6485),
      rT = NT(1337),
      xT = NT(1826),
      YT = NT(32),
      GT = NT(5946),
      oT = NT(3131),
      VT = NT(757),
      hT = NT(2496),
      mT = NT(2541),
      WT = NT(1414),
      BT = NT(26),
      FT = NT(2026),
      RT = NT(11484),
      ST = NT(11495),
      AT = NT(11486),
      DT = NT(11498),
      MT = NT(11375),
      uT = NT(11502),
      fT = NT(4314),
      kT = NT(11506),
      XT = (NT(11544), NT(1513));
    let UT = null;

    function lT() {
      return null !== UT
    }

    function bT() {
      return "pad" === UT
    }

    function gT() {
      return "inGame" === BT.b.get("gameState") && !(0, FT.u)()
    }
    const eT = (0, dT.memo)((function() {
      const {
        t: TT
      } = (0, WT.G)(), {
        userContext: wT
      } = (0, rT.b)(), [NT, BT] = (0, dT.useState)(null), [bT, eT] = (0, dT.useState)(null), LT = (0, dT.useRef)(null), ET = (0, dT.useCallback)((TT => {
        LT.current = TT, eT(TT)
      }), []), iT = (0, dT.useRef)(0), cT = (0, dT.useRef)(null), KT = (0, dT.useRef)({
        x: 0,
        y: 0
      }), jT = (0, dT.useRef)(null), [PT, qT] = (0, dT.useState)(0), zT = (0, dT.useMemo)((() => {
        const TT = (0, fT.s)(wT);
        return (0, RT.m)(TT)
      }), [wT, PT, wT.getOwnedCosmeticPacks(), wT.dailyDrop]), {
        keptInPlace: sT,
        closedDrawing: aT,
        closedHighlightSlotIdx: pT,
        faceKey: nT,
        noteOpen: vT,
        noteClose: JT
      } = (0, kT.j)(zT, lT);
      (0, mT.e)("cosmeticsUpdated", (TT => {
        TT.some((TT => TT.local && "emote" === TT.uN)) && qT((TT => TT + 1))
      }));
      const OT = (0, dT.useRef)(!1),
        CT = (0, dT.useCallback)((function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === TT && (0, DT.h)(), OT.current = wT, vT(TT), KT.current = {
            x: 0,
            y: 0
          }, ET(null), BT(TT)
        }), [ET, vT]),
        ZT = (0, dT.useCallback)((() => {
          JT(), BT(null), ET(null), KT.current = {
            x: 0,
            y: 0
          }
        }), [ET, JT]),
        IT = (0, dT.useCallback)((TT => {
          if (Date.now() < iT.current) return;
          const wT = (0, oT.j)(TT),
            NT = !!wT.holdUntilMove,
            dT = NT ? 600 : Math.ceil(1e3 * wT.animation.animation_length / oT.d) + 200;
          iT.current = Date.now() + dT, cT.current = TT, hT.gameBridge.send("playEmote", TT), hT.gameBridge.send("applyTemporaryThirdPerson", NT ? {} : {
            durationMs: dT
          })
        }), []);
      (0, xT.i)("requestToggleEmoteWheel", (() => {
        null === NT ? gT() && CT("click") : ZT()
      })), (0, xT.i)("requestEmoteWheelHoldOpen", (() => {
        null === NT && gT() && CT((0, ST.b)() ? "hold" : "click")
      })), (0, xT.i)("requestEmoteWheelPadOpen", (TT => {
        null !== NT || !gT() || (0, MT.b)() || (0, uT.m)() || CT("pad", TT)
      })), (0, xT.i)("requestEmoteRepeatLast", (() => {
        if (null !== NT || !gT() || (0, MT.b)() || (0, uT.m)()) return;
        const TT = cT.current;
        null !== TT && zT.includes(TT) ? IT(TT) : CT("pad", !0)
      }));
      const tT = () => {
        const TT = LT.current,
          wT = null !== TT ? zT[TT] : null;
        null !== wT && "pad" === NT && Date.now() < iT.current || (ZT(), null !== wT && IT(wT))
      };
      (0, xT.i)("emoteWheelPadAim", (TT => {
        if ("pad" !== NT) return;
        const wT = (0, AT.G)(TT, VT.n, LT.current);
        ET(null !== wT && null !== zT[wT] ? wT : null)
      })), (0, xT.i)("requestEmoteWheelPadCommit", (TT => {
        "pad" !== NT || TT && OT.current || tT()
      })), (0, xT.i)("appManagerUpdated|activeInputDevice", (TT => {
        null !== NT && "pad" === NT !== ("gamepad" === TT) && ZT()
      })), (0, dT.useLayoutEffect)((() => (UT = NT, (0, GT.s)("emoteWheel", "pad" === NT), YT.h.Xh(GT.o), () => {
        UT = null, (0, GT.s)("emoteWheel", !1), YT.h.Xh(GT.o)
      })), [NT]), (0, xT.i)("requestEmoteWheelHoldRelease", (() => {
        "hold" === NT && tT()
      })), (0, xT.i)("requestEmoteWheelClose", (() => {
        null !== NT && ZT()
      })), (0, xT.i)("appManagerUpdated|gameState", (TT => {
        "inGame" !== TT && ZT()
      }));
      const QT = () => {
        (0, FT.u)() && ZT()
      };
      (0, xT.i)("appManagerUpdated|openEverythingMenuName", QT), (0, xT.i)("appManagerUpdated|openInGameMenuName", QT), (0, xT.i)("pointerLockUpdate", (TT => {
        TT || "hold" !== NT || ZT()
      })), (0, dT.useEffect)((() => {
        if (null === NT) return;
        const TT = TT => {
          "Escape" === TT.key && (TT.stopImmediatePropagation(), TT.preventDefault(), ZT())
        };
        return document.addEventListener("keydown", TT, !0), () => {
          document.removeEventListener("keydown", TT, !0)
        }
      }), [NT, ZT]), (0, yT.b)(!0, "click" === NT, "EmoteWheelOverlay"), (0, dT.useEffect)((() => {
        if ("hold" === NT) return hT.gameBridge.send("holdEmoteWheel", !0), () => {
          hT.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [NT]), (0, dT.useEffect)((() => {
        if ("hold" !== NT) return;
        const TT = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          wT = AT.t * TT,
          dT = AT.q * TT,
          yT = TT => {
            let NT = KT.current.x + TT.movementX,
              yT = KT.current.y + TT.movementY;
            const rT = Math.hypot(NT, yT);
            if (rT > wT) {
              const TT = wT / rT;
              NT *= TT, yT *= TT
            }
            KT.current = {
              x: NT,
              y: yT
            }, ET(function(TT, wT, NT, dT) {
              if (Math.hypot(TT, wT) < NT) return null;
              const yT = (0, AT.y)(TT, wT, VT.n);
              return null === dT[yT] ? null : yT
            }(NT, yT, dT, zT))
          };
        return document.addEventListener("mousemove", yT), () => {
          document.removeEventListener("mousemove", yT)
        }
      }), [NT, zT, ET]);
      const HT = null === NT,
        Tw = !HT || sT;
      if ((0, dT.useLayoutEffect)((() => {
          var TT;
          null === (TT = jT.current) || void 0 === TT || TT.toggleAttribute("inert", HT)
        }), [HT, Tw]), !Tw) return null;
      const ww = HT ? pT : "hold" === NT || "pad" === NT ? bT : null,
        Nw = (0, RT.h)(zT, HT ? pT : bT, TT);
      return (0, XT.jsx)("div", {
        ref: jT,
        className: (0, RT.i)({
          closed: HT,
          closedDrawing: aT,
          closedHighlight: null !== pT,
          pad: "pad" === NT
        }),
        "aria-hidden": !!HT || void 0,
        onMouseDown: HT ? void 0 : TT => {
          TT.target === TT.currentTarget && ZT()
        },
        children: (0, XT.jsx)(RT.d, {
          slots: zT,
          highlightedSlotIdx: ww,
          centreLabel: Nw,
          onSelect: HT ? void 0 : TT => {
            ZT(), IT(TT)
          }
        }, nT)
      })
    }))
  },
  11424: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      d: () => rT
    });
    var dT = NT(2470);
    const yT = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      rT = TT => "string" === typeof TT.icon && "" !== TT.icon && "string" === typeof TT.keycode && yT.test(TT.keycode),
      xT = TT => "Space" === TT ? "_" : dT.j[TT]
  },
  11495: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(26);

    function yT() {
      return !dT.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11521: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => hT,
      e: () => FT,
      h: () => BT,
      i: () => DT,
      j: () => RT,
      l: () => AT,
      n: () => ST
    });
    var dT = NT(78),
      yT = NT(4086),
      rT = NT(32),
      xT = NT(26),
      YT = NT(11528),
      GT = NT(11515),
      oT = NT(904),
      VT = NT(4684);
    const hT = 2e3,
      mT = 2,
      WT = 8;

    function BT(TT, wT) {
      let {
        lowPriority: NT = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dT = TT.map((TT => {
        const wT = new Image;
        return NT && (wT.fetchPriority = "low"), wT.src = TT, wT.decode().catch((() => {}))
      }));
      return new Promise((TT => {
        const NT = setTimeout((() => {
          TT("timed out")
        }), wT);
        Promise.all(dT).then((() => {
          clearTimeout(NT), TT("decoded")
        }))
      }))
    }

    function FT(TT) {
      let wT = 0,
        NT = 0;
      const dT = () => {
        wT++, wT > mT ? TT() : NT = requestAnimationFrame(dT)
      };
      return NT = requestAnimationFrame(dT), () => {
        cancelAnimationFrame(NT)
      }
    }

    function RT(TT) {
      let wT = () => {};
      const NT = () => {
        wT = (0, oT.e)((wT => {
          wT.timeRemaining() < WT ? NT() : TT()
        }))
      };
      return NT(), () => {
        wT()
      }
    }

    function ST(TT, wT) {
      let NT = () => {},
        dT = null;
      const yT = () => {
        NT = TT((() => {
          const TT = (0, VT.e)();
          null !== TT ? (dT = TT, wT(TT)) : NT = (0, VT.w)(yT)
        }))
      };
      return yT(), () => {
        var TT;
        NT(), null === (TT = dT) || void 0 === TT || TT()
      }
    }

    function AT(TT, wT) {
      return ST((wT => function(TT, wT) {
        let NT, dT = !1,
          yT = () => {};
        const rT = () => {
          if (dT) return;
          const xT = TT.pollMsUntilIdle();
          xT > 0 ? NT = setTimeout(rT, xT) : yT = (0, oT.e)((NT => {
            dT || (NT.timeRemaining() < WT || TT.pollMsUntilIdle() > 0 ? rT() : wT())
          }))
        };
        return rT(), () => {
          dT = !0, clearTimeout(NT), yT()
        }
      }(TT, wT)), wT)
    }

    function DT(TT, wT) {
      let {
        drawsOnShow: NT = !1,
        keepsWatching: oT = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const VT = NT || oT,
        hT = (0, yT.o)(),
        [mT, WT] = (0, dT.useState)((() => hT.shown || !VT && xT.b.get("isAppSkipped"))),
        [BT, RT] = (0, dT.useState)(!1);
      return (0, dT.useEffect)((() => {
        if (mT) return;
        let NT, dT = !1,
          yT = () => {},
          BT = performance.now(),
          ST = () => {},
          DT = !VT,
          MT = null,
          uT = null,
          fT = !1,
          kT = null,
          XT = () => {};
        const UT = () => {
            var TT;
            XT(), null === (TT = kT) || void 0 === TT || TT.stop(), kT = null
          },
          lT = wT => {
            dT || (dT = !0, UT(), WT(!0), (0, YT.w)(TT, wT, performance.now() - BT))
          },
          bT = VT ? () => {} : hT.whenShown((() => {
            lT("cut short as the in-game UI showed")
          })),
          gT = rT.h.subscribe("appManagerUpdated|isAppSkipped", (wT => {
            if (wT && DT && oT && null !== uT) NT = uT, DT = !1, fT = !0, yT(), yT = () => {}, UT(), XT = () => {}, RT(!0), MT = NT, (0, YT.w)(TT, "paused by a full-screen prompt", performance.now() - BT);
            else if (wT && DT) lT("cut short by a full-screen prompt");
            else if (!wT && null !== MT) {
              const TT = MT;
              MT = null, TT()
            }
            var NT
          }));
        return DT && xT.b.get("isAppSkipped") && lT("cut short by a full-screen prompt"), dT || wT({
          over: () => dT,
          paused: () => fT,
          afterFrames: TT => {
            fT || (yT = FT((() => {
              dT || fT || TT()
            })))
          },
          whenShown: TT => {
            const wT = () => {
              dT || (DT = !0, fT ? (fT = !1, TT(), RT(!1)) : (BT = performance.now(), TT()))
            };
            oT && (uT = wT), ST = hT.whenShown((() => {
              xT.b.get("isAppSkipped") ? MT = wT : wT()
            }))
          },
          whenIdle: TT => {
            fT || (XT = AT(kT ??= (0, GT.b)(), (wT => {
              dT || fT ? wT() : TT(wT)
            })))
          },
          after: (TT, wT) => {
            NT = setTimeout((() => {
              dT || wT()
            }), TT)
          },
          finish: lT
        }), () => {
          dT = !0, clearTimeout(NT), yT(), UT(), bT(), ST(), rT.h.unsubscribe(gT)
        }
      }), []), !mT && !BT
    }
  },
  11486: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => VT,
      E: () => mT,
      G: () => WT,
      e: () => rT,
      h: () => YT,
      k: () => oT,
      o: () => GT,
      p: () => xT,
      q: () => yT,
      t: () => dT,
      x: () => BT,
      y: () => hT
    });
    const dT = 14,
      yT = 6,
      rT = (dT + yT) / 2,
      xT = 200,
      YT = xT / 2,
      GT = xT / 2 - 1,
      oT = yT / dT * (xT / 2),
      VT = (TT, wT) => -Math.PI / 2 + 2 * TT * Math.PI / wT,
      hT = (TT, wT, NT) => {
        const dT = 2 * Math.PI / NT;
        return (Math.round((Math.atan2(wT, TT) + Math.PI / 2) / dT) % NT + NT) % NT
      },
      mT = .5,
      WT = (TT, wT, NT) => Math.hypot(TT.x, TT.y) < mT ? NT : hT(TT.x, TT.y, wT),
      BT = (TT, wT, NT, dT, yT) => {
        const rT = Math.PI / wT,
          xT = VT(TT, wT),
          YT = xT - rT,
          GT = xT + rT,
          oT = (TT, wT) => `${NT+TT*Math.cos(wT)} ${NT+TT*Math.sin(wT)}`;
        return [`M ${oT(dT,YT)}`, `L ${oT(yT,YT)}`, `A ${yT} ${yT} 0 0 1 ${oT(yT,GT)}`, `L ${oT(dT,GT)}`, `A ${dT} ${dT} 0 0 0 ${oT(dT,YT)}`, "Z"].join(" ")
      }
  },
  11506: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => hT,
      f: () => WT,
      j: () => BT
    });
    var dT = NT(78),
      yT = NT(26),
      rT = NT(11515),
      xT = NT(11521),
      YT = NT(4684),
      GT = NT(11484),
      oT = NT(11528),
      VT = NT(1608);
    const hT = 150,
      mT = 1e3;

    function WT() {
      const TT = (0, VT.k)("wheelClosedDraw");
      return "zero" === TT || "off" === TT ? TT : "nearZero"
    }

    function BT(TT, wT) {
      const [NT, VT] = (0, dT.useState)(!1), [BT, FT] = (0, dT.useState)(!1), [RT, ST] = (0, dT.useState)(null), [AT, DT] = (0, dT.useState)(0), MT = (0, dT.useRef)(null), uT = (0, dT.useRef)(TT);
      uT.current = TT;
      const fT = (0, dT.useRef)(wT);
      fT.current = wT;
      const kT = (0, dT.useRef)(!1),
        XT = (0, dT.useCallback)((() => {
          kT.current && (kT.current = !1, (0, oT.h)(uT.current))
        }), []);
      (0, dT.useEffect)((() => XT), [XT]);
      const UT = (0, dT.useCallback)((TT => {
        const wT = MT.current;
        kT.current = !0, (0, oT.m)(TT, uT.current, null !== wT), null !== wT && (wT(), DT((TT => TT + 1))), VT(!0)
      }), []);
      return (0, dT.useEffect)((() => {
        const TT = WT();
        if ("off" === TT) return void(0, oT.g)();
        const wT = "nearZero" === TT,
          NT = wT ? "closed draw" : "closed raster at opacity 0",
          dT = (0, rT.b)(),
          BT = performance.now();
        let RT, AT = !1,
          DT = () => {},
          kT = () => {};
        const XT = () => {
            DT(), kT(), clearTimeout(RT)
          },
          UT = TT => {
            AT = !0, dT.stop(), (0, oT.k)(TT, performance.now() - BT, wT ? .004 : 0)
          },
          lT = TT => {
            DT = (0, xT.l)(dT, (wT => {
              if (fT.current() || yT.b.get("isAppSkipped")) return wT(), void(RT = setTimeout((() => {
                lT(TT)
              }), mT));
              TT(wT)
            }))
          },
          bT = () => {
            lT((TT => {
              if ((0, YT.m)("emote wheel highlight")) return TT(), void UT("its highlight drawn in the join's waits");
              const dT = (0, GT.l)(uT.current);
              if (dT < 0) return TT(), void UT("with no emote to highlight");
              const yT = () => {
                MT.current = null, ST(null), FT(!1)
              };
              MT.current = () => {
                XT(), yT(), bT()
              }, FT(wT), ST(dT);
              const rT = (0, YT.q)("emote wheel highlight");
              kT = (0, xT.e)((() => {
                RT = setTimeout((() => {
                  yT(), (0, oT.l)(NT, uT.current), wT && rT(), TT(), UT("with its highlight")
                }), hT)
              }))
            }))
          };
        return lT((TT => {
          VT(!0), FT(wT);
          const dT = (0, YT.q)("emote wheel closed");
          kT = (0, xT.e)((() => {
            FT(!1), (0, oT.l)(NT, uT.current), wT && dT(), TT(), (0, YT.m)("emote wheel highlight") ? UT("its highlight drawn in the join's waits") : (0, xT.h)((0, GT.e)(uT.current), xT.d).then((() => {
              AT || bT()
            }))
          }))
        })), () => {
          AT = !0, XT(), dT.stop(), MT.current = null
        }
      }), []), {
        keptInPlace: NT,
        closedDrawing: BT,
        closedHighlightSlotIdx: RT,
        faceKey: AT,
        noteOpen: UT,
        noteClose: XT
      }
    }
  },
  11557: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(78),
      yT = NT(11458),
      rT = NT(4081);

    function xT() {
      const TT = (0, rT.l)("shopInfo"),
        [, wT] = (0, dT.useState)((() => (0, yT.c)(TT)));
      return (0, rT.h)("shopInfo", (TT => {
        wT((0, yT.c)(TT))
      })), !(0, yT.c)(TT)
    }
  },
  11418: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => rT,
      d: () => xT,
      h: () => YT,
      l: () => yT
    });
    var dT = NT(11424);
    const yT = TT => {
        const wT = [];
        TT.holdingGun && wT.push({
          kind: "reload"
        }), TT.touchscreenActionButton && wT.push({
          kind: "touchButton",
          label: TT.touchscreenActionButton
        });
        for (const rT of null !== (NT = null === (yT = TT.customButtons) || void 0 === yT ? void 0 : yT.filter(dT.d)) && void 0 !== NT ? NT : []) {
          var NT, yT;
          wT.push({
            kind: "customButton",
            id: rT.id,
            icon: rT.icon,
            description: rT.description
          })
        }
        return wT
      },
      rT = TT => TT.length >= 2,
      xT = TT => "specialAction" !== TT.kind,
      YT = (TT, wT) => {
        if (null === TT || null === wT) return TT === wT;
        if (TT.kind !== wT.kind) return !1;
        switch (TT.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return TT.action === wT.action;
          case "customButton":
            return TT.id === wT.id && TT.icon === wT.icon;
          case "touchButton":
            return TT.label === wT.label
        }
      }
  },
  11416: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      g: () => WT,
      k: () => hT,
      o: () => BT
    });
    var dT = NT(78),
      yT = NT(32),
      rT = NT(1826),
      xT = NT(11418),
      YT = NT(11426);
    let GT = null;
    const oT = () => GT,
      VT = TT => {
        (0, xT.h)(GT, TT) || (GT = TT, yT.h.Xh(YT.f, GT))
      },
      hT = () => {
        const [TT, wT] = (0, dT.useState)(oT);
        return (0, rT.i)(YT.f, wT), TT
      };
    let mT = !1;
    const WT = TT => {
        TT !== mT && (mT = TT, yT.h.Xh(YT.i, TT))
      },
      BT = () => {
        const [TT, wT] = (0, dT.useState)(mT);
        return (0, rT.i)(YT.i, wT), TT
      }
  },
  11426: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      f: () => dT,
      i: () => yT,
      m: () => YT,
      n: () => GT,
      q: () => oT,
      r: () => xT
    });
    const dT = "controllerActionHintChanged",
      yT = "controllerActionWheelHintChanged",
      rT = "controllerOpenChat",
      xT = "controllerSneakToggledChanged",
      YT = "controllerAttackLatchedChanged",
      GT = "controllerDropStackHoldChanged",
      oT = "controllerPickBlockHintChanged"
  },
  11352: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT,
      g: () => rT,
      j: () => GT,
      l: () => YT
    });
    var dT = NT(1826),
      yT = NT(1793);
    const rT = "controllerInventoryCursorChanged",
      xT = {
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
      YT = () => {
        var TT, wT;
        return (0, dT.j)(rT, null !== (TT = null === (wT = (0, yT.e)()) || void 0 === wT ? void 0 : wT.getInventoryCursorState()) && void 0 !== TT ? TT : xT)
      },
      GT = () => {
        var TT, wT;
        return null !== (TT = null === (wT = (0, yT.e)()) || void 0 === wT ? void 0 : wT.isPadSteppingSlots()) && void 0 !== TT && TT
      }
  },
  11343: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => mT,
      d: () => YT,
      f: () => GT,
      h: () => xT,
      k: () => rT,
      o: () => VT,
      s: () => hT
    });
    let dT = null;
    const yT = new Set,
      rT = TT => (dT = TT, () => {
        if (dT === TT) {
          dT = null;
          for (const TT of yT) TT()
        }
      }),
      xT = TT => (yT.add(TT), () => {
        yT.delete(TT)
      }),
      YT = () => dT,
      GT = () => null !== dT;
    let oT = null;
    const VT = TT => {
        oT = TT
      },
      hT = () => {
        const TT = oT;
        return oT = null, TT
      },
      mT = (TT, wT) => {
        var NT, dT;
        return null !== (NT = null !== (dT = TT.find((TT => TT.element === wT))) && void 0 !== dT ? dT : TT.find((TT => TT.element.contains(wT)))) && void 0 !== NT ? NT : null
      }
  },
  11355: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      e: () => xT
    });
    var dT = NT(78);
    const yT = new WeakMap,
      rT = TT => {
        var wT, NT;
        return null !== (wT = null === (NT = yT.get(TT)) || void 0 === NT ? void 0 : NT.current) && void 0 !== wT ? wT : null
      },
      xT = (TT, wT) => {
        const NT = (0, dT.useRef)(wT);
        NT.current = wT;
        const rT = (0, dT.useRef)(null);
        (0, dT.useEffect)((() => {
          const wT = TT.current,
            dT = rT.current;
          wT !== dT && (dT && yT.get(dT) === NT && yT.delete(dT), rT.current = wT, wT && yT.set(wT, NT))
        })), (0, dT.useEffect)((() => () => {
          const TT = rT.current;
          TT && yT.get(TT) === NT && yT.delete(TT), rT.current = null
        }), [])
      }
  },
  11546: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      d: () => GT,
      e: () => YT
    });
    NT(32);
    var dT = NT(2490),
      yT = NT(1793),
      rT = NT(1777);
    const xT = TT => {
        var wT, NT;
        return (0, rT.j)() && null !== (wT = null === (NT = (0, yT.e)()) || void 0 === NT ? void 0 : NT.getGlyphForNoaAction(TT)) && void 0 !== wT ? wT : null
      },
      YT = "controllerGlyph:",
      GT = TT => TT.startsWith(YT);
    rT.c, dT.g, dT.c
  },
  10850: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      g: () => GT,
      i: () => rT
    });
    const dT = (TT, wT) => {
        var NT, dT;
        return null !== (NT = TT && (null === (dT = Object.getOwnPropertyDescriptor(TT, wT)) || void 0 === dT ? void 0 : dT.get)) && void 0 !== NT ? NT : null
      },
      yT = TT => {
        const wT = TT.vendorName;
        return "string" === typeof wT ? wT : void 0
      },
      rT = TT => {
        const wT = TT;
        return {
          index: wT.index,
          id: wT.id,
          connected: wT.connected,
          mapping: wT.mapping,
          buttons: Array.from(wT.buttons, (TT => ({
            pressed: TT.pressed,
            value: TT.value
          }))),
          axes: Array.from(wT.axes),
          vendorName: yT(TT)
        }
      },
      xT = ((TT, wT) => {
        const NT = dT(TT, "index"),
          rT = dT(TT, "id"),
          xT = dT(TT, "connected"),
          YT = dT(TT, "mapping"),
          GT = dT(TT, "buttons"),
          oT = dT(TT, "axes"),
          VT = dT(wT, "pressed"),
          hT = dT(wT, "value");
        return NT && rT && xT && YT && GT && oT && VT && hT ? TT => {
          const wT = GT.call(TT),
            dT = oT.call(TT),
            mT = {
              index: Number(NT.call(TT)),
              id: String(rT.call(TT)),
              connected: !0 === xT.call(TT),
              mapping: String(YT.call(TT)),
              buttons: [],
              axes: [],
              vendorName: yT(TT)
            };
          for (let NT = 0; NT < wT.length; NT++) mT.buttons.push({
            pressed: !0 === VT.call(wT[NT]),
            value: Number(hT.call(wT[NT]))
          });
          for (let NT = 0; NT < dT.length; NT++) mT.axes.push(Number(dT[NT]));
          return mT
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      YT = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      GT = () => YT ? YT.call(navigator) : []
  },
  10858: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT
    });
    const dT = TT => ({
        pressed: TT,
        value: TT ? 1 : 0
      }),
      yT = TT => {
        const wT = wT => {
            var NT;
            return null !== (NT = TT.buttons[wT]) && void 0 !== NT ? NT : dT(!1)
          },
          NT = wT => {
            var NT;
            return null !== (NT = TT.axes[wT]) && void 0 !== NT ? NT : 0
          },
          yT = TT.axes.length > 9,
          rT = yT ? (TT => {
            const wT = 0 !== TT;
            return {
              up: wT && (TT >= -1 && TT < -.7 || TT >= .95 && TT <= 1),
              right: wT && TT >= -.75 && TT < -.1,
              down: wT && TT >= -.2 && TT < .45,
              left: wT && TT >= .4 && TT <= 1
            }
          })(NT(9)) : {
            up: NT(5) < -.5,
            down: NT(5) > .5,
            left: NT(4) < -.5,
            right: NT(4) > .5
          };
        return {
          ...TT,
          mapping: "standard",
          buttons: [wT(1), wT(2), wT(0), wT(3), wT(4), wT(5), wT(6), wT(7), wT(8), wT(9), wT(10), wT(11), dT(rT.up), dT(rT.down), dT(rT.left), dT(rT.right), wT(12)],
          axes: [NT(0), NT(1), NT(2), NT(yT ? 5 : 3)]
        }
      }
  },
  11384: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => yT
    });
    let dT = null;
    const yT = function(TT) {
        const wT = {
          cycle: TT,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dT = wT, () => {
          dT === wT && (dT = null)
        }
      },
      rT = () => {
        var TT;
        return null !== (TT = dT) && void 0 !== TT && TT.canCycle() ? dT.cycle : null
      }
  },
  11502: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      f: () => xT,
      i: () => rT,
      j: () => dT,
      l: () => YT,
      m: () => oT,
      p: () => VT
    });
    const dT = "controllerActionWheelOpen",
      yT = "controllerActionWheelAim",
      rT = "controllerActionWheelCommit",
      xT = "controllerActionWheelClose",
      YT = "controllerActionWheelPick";
    let GT = !1;
    const oT = () => GT,
      VT = TT => {
        GT = TT
      }
  },
  11498: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      h: () => yT
    });
    let dT = 0;
    const yT = () => {
        dT++
      },
      rT = () => dT
  },
  11375: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      d: () => yT,
      h: () => xT,
      i: () => rT,
      k: () => dT,
      m: () => oT
    });
    const dT = "controllerQuickChatWheelOpen",
      yT = "controllerQuickChatWheelAim",
      rT = "controllerQuickChatWheelCommit",
      xT = "controllerQuickChatWheelClose";
    let YT = !1;
    const GT = () => YT,
      oT = TT => {
        YT = TT
      }
  },
  11528: (TT, wT, NT) => {
    NT.d(wT, {
      D: () => WT,
      c: () => RT,
      e: () => FT,
      g: () => MT,
      h: () => KT,
      k: () => ST,
      l: () => ET,
      m: () => cT,
      q: () => XT,
      t: () => AT,
      v: () => DT,
      w: () => BT,
      z: () => eT
    });
    var dT = NT(32),
      yT = NT(11534),
      rT = NT(11539),
      xT = NT(1608);
    const YT = 40;
    let GT = !1,
      oT = null,
      VT = null,
      hT = 0;

    function mT() {
      let TT = 0;
      return wT => {
        TT >= YT || (TT++, (0, xT.h)("frame", `${wT} at ${(0,rT.d)(performance.now())} ms${TT===YT?" (last of these lines)":""}`))
      }
    }

    function WT() {
      if (hT = 0, GT) return;
      GT = !0, document.hidden && (oT = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (oT = performance.now(), VT = null) : VT = performance.now()
      }));
      const TT = mT();
      dT.h.subscribe("cameraZoomSet", (wT => {
        0 === hT && wT > 0 ? TT(`zoom left first person (to ${wT.toFixed(1)})`) : hT > 0 && 0 === wT && TT("zoom back to first person"), hT = wT
      }));
      const wT = mT(),
        NT = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [yT, rT] of Object.entries(NT)) dT.h.subscribe(yT, (() => {
        wT(`emote wheel asked for (${rT})`)
      }))
    }

    function BT(TT, wT, NT) {
      (0, xT.o)("frame") && (0, xT.h)("frame", `${TT} prewarm ${wT} after ${Math.round(NT)} ms, at ${(0,rT.d)(performance.now())} ms`)
    }

    function FT(TT, wT) {
      (0, xT.o)("frame") && (0, xT.h)("frame", `chat effect prewarm scope ${TT}, worn in the room: [${wT.join(", ")}], at ${(0,rT.d)(performance.now())} ms`)
    }

    function RT(TT, wT, NT) {
      if ((0, xT.o)("frame")) {
        const dT = "menu" === NT ? "for the menu's tiles" : "for a player present";
        (0, xT.h)("frame", `chat effect prewarm drew ${TT} ${dT} after ${Math.round(wT)} ms, at ${(0,rT.d)(performance.now())} ms`)
      }
    }

    function ST(TT, wT, NT) {
      (0, xT.o)("frame") && (0, xT.h)("frame", `emote wheel drawn closed (opacity ${NT}) ${TT} after ${Math.round(wT)} ms, at ${(0,rT.d)(performance.now())} ms`)
    }

    function AT(TT, wT, NT) {
      (0, xT.o)("frame") && (0, xT.h)("frame", `join wait prewarm ${TT} ${wT} after ${Math.round(NT)} ms, at ${(0,rT.d)(performance.now())} ms`)
    }

    function DT(TT) {
      (0, xT.o)("frame") && (0, xT.h)("frame", `join wait prewarm off (${TT}), at ${(0,rT.d)(performance.now())} ms`)
    }

    function MT() {
      (0, xT.o)("frame") && (0, xT.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,rT.d)(performance.now())} ms`)
    }
    const uT = 1e3,
      fT = 5e3,
      kT = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function XT(TT) {
      var wT;
      kT.watching && (kT.frames++, kT.longestMs = Math.max(kT.longestMs, TT), null !== (wT = bT) && void 0 !== wT && wT.tailOver && iT())
    }
    let UT = "unknown",
      lT = null,
      bT = null,
      gT = 0;

    function eT(TT) {
      UT = TT
    }

    function LT(TT) {
      return TT.join(",")
    }

    function ET(TT, wT) {
      lT = {
        atMs: performance.now(),
        by: TT,
        slots: LT(wT)
      }
    }

    function iT() {
      var TT;
      const wT = bT;
      if (null === wT) return;
      bT = null, null !== wT.timer && clearTimeout(wT.timer);
      const {
        longestMs: NT,
        frames: dT
      } = kT;
      kT.watching = !1;
      const yT = performance.now(),
        GT = null !== (TT = wT.closedMs) && void 0 !== TT ? TT : yT,
        oT = `to ${Math.round(yT-GT)} ms after its close ${Math.round(GT-wT.openedMs)} ms in`,
        VT = 0 === dT ? "no drawn frames counted" : `longest frame ${(0,rT.d)(NT)} ms of ${dT}`;
      gT++, (0, xT.h)("frame", `${wT.text}; ${VT} ${oT}${gT===YT?" (last of these lines)":""}`)
    }

    function cT(TT, wT, NT) {
      if (null !== bT && null === bT.closedMs) return;
      if (iT(), !(0, xT.o)("frame") || gT >= YT) return;
      const dT = performance.now(),
        GT = (0, yT.e)(),
        hT = [`emote wheel opened (${TT}) at ${(0,rT.d)(dT)} ms`];
      null === lT ? hT.push("never drawn before", null === GT ? "no render loss" : "a render loss before") : hT.push(`last drawn ${Math.round(dT-lT.atMs)} ms before (${lT.by})`, lT.slots === LT(wT) ? "slots same" : "slots changed", null !== GT && GT >= lT.atMs ? "a render loss since" : "no render loss since"), hT.push(NT ? "face drawn afresh" : "face same", function(TT) {
        return null === oT ? "page not hidden since the frame topic started" : null === VT ? `page hidden ${Math.round(TT-oT)} ms before, not shown since` : `page last hidden ${Math.round(TT-oT)} ms before (for ${Math.round(VT-oT)} ms)`
      }(dT), `backend ${UT}`), bT = {
        openedMs: dT,
        closedMs: null,
        tailOver: !1,
        text: hT.join(", "),
        timer: null
      }, kT.longestMs = 0, kT.frames = 0, kT.watching = !0
    }

    function KT(TT) {
      ET("open", TT);
      const wT = bT;
      null !== wT && null === wT.closedMs && (wT.closedMs = performance.now(), wT.timer = setTimeout((() => {
        wT.tailOver = !0, wT.timer = setTimeout(iT, fT)
      }), uT))
    }
  },
  11515: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => mT
    });
    var dT = NT(1538),
      yT = NT(2237),
      rT = NT(10850),
      xT = NT(1804),
      YT = NT(10858);
    const GT = 2e3,
      oT = 300,
      VT = .25,
      hT = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function mT() {
      let TT = performance.now();
      const wT = new Set,
        NT = new Set,
        mT = dT => {
          TT = performance.now(), dT instanceof KeyboardEvent ? "keyup" === dT.type ? ("Meta" === dT.key && wT.clear(), wT.delete(dT.code)) : dT.metaKey || wT.add(dT.code) : "pointerdown" === dT.type ? NT.add(dT.pointerId) : "pointerup" !== dT.type && "pointercancel" !== dT.type || NT.delete(dT.pointerId)
        },
        WT = () => {
          wT.clear(), NT.clear()
        };
      for (const dT of hT) window.addEventListener(dT, mT, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", WT), {
        pollMsUntilIdle: () => {
          const hT = performance.now();
          return (wT.size > 0 || NT.size > 0 || "visible" !== document.visibilityState || (0, yT.d)(document.activeElement) || function() {
            let TT = [];
            try {
              TT = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const wT of TT) {
              if (!wT) continue;
              const TT = (0, rT.i)(wT),
                NT = (0, xT.e)(TT) ? (0, YT.e)(TT) : TT,
                dT = "standard" === NT.mapping ? NT.axes.slice(0, 4) : [];
              if (NT.buttons.some((TT => TT.pressed)) || dT.some((TT => Math.abs(TT) > VT))) return !0
            }
            return !1
          }()) && (TT = hT), Math.max(0, TT + ((0, dT.e)() ? oT : GT) - hT)
        },
        stop: () => {
          for (const TT of hT) window.removeEventListener(TT, mT, {
            capture: !0
          });
          window.removeEventListener("blur", WT)
        }
      }
    }
  },
  11458: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT
    });
    var dT = NT(11462),
      yT = NT(727),
      rT = NT(792);

    function xT(TT) {
      var wT, NT;
      if ((0, yT.s)(TT)) return !0;
      const xT = null !== (wT = null === (NT = rT.siteUsedData[rT.siteUsed]) || void 0 === NT ? void 0 : NT.adConfig.showRewardedAds) && void 0 !== wT && wT;
      for (const yT in TT) {
        const wT = TT[yT];
        if (null !== wT && void 0 !== wT && wT.items)
          for (const TT in wT.items)
            if ((0, dT.m)(wT.items[TT], xT)) return !1
      }
      return !0
    }
  },
  11544: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);