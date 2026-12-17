export const id = 220;
export const ids = [220];
export const modules = {
  12968: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => zU,
      g: () => WU,
      j: () => aU,
      k: () => JU,
      o: () => lU,
      q: () => AU
    });
    eU(70);
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(811),
      pU = eU(3373),
      KU = eU(1527),
      TU = eU(5088),
      wU = eU(12970),
      qU = eU(1435);

    function uU(UU) {
      return (0, wU.u)(UU, OU.k, wU.e, wU.g, wU.i)
    }

    function AU(UU) {
      const jU = [];
      for (let nU = 0; nU < OU.k; nU++) {
        var eU;
        jU.push(null !== (eU = UU[nU]) && void 0 !== eU ? eU : null)
      }
      return jU
    }

    function lU(UU) {
      return UU.findIndex((UU => null !== UU))
    }

    function JU(UU) {
      let {
        closed: jU,
        closedDrawing: eU,
        closedHighlight: nU,
        pad: OU = !1
      } = UU;
      return FU()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: OU,
        EmoteWheelOverlayClosed: jU,
        EmoteWheelOverlayClosedDrawing: jU && eU,
        EmoteWheelOverlayClosedHighlight: jU && nU
      })
    }

    function WU(UU) {
      return UU.flatMap((UU => {
        const jU = null !== UU ? (0, TU.g)("emote", UU) : null;
        return null !== jU ? [jU] : []
      }))
    }

    function aU(UU, jU, eU) {
      const nU = null !== jU ? UU[jU] : null;
      return null !== nU ? (0, pU.h)(nU).displayName : eU("emotes:pickEmote")
    }

    function zU(UU) {
      let {
        slots: jU,
        highlightedSlotIdx: eU,
        centreLabel: nU,
        onSelect: AU
      } = UU;
      const {
        t: lU
      } = (0, KU.P)();
      return (0, qU.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * wU.q + "rem",
          height: 2 * wU.q + "rem"
        },
        children: [(0, qU.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${wU.k} ${wU.k}`,
          children: [jU.map(((UU, jU) => (0, qU.jsx)("path", {
            d: uU(jU),
            className: FU()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: jU === eU,
              EmoteWheelWedgeDisabled: null === UU
            }),
            onClick: jU => {
              jU.stopPropagation(), null !== UU && (null === AU || void 0 === AU || AU(UU))
            },
            "aria-label": null !== UU ? (0, pU.h)(UU).displayName : lU("emotes:emptySlot")
          }, jU))), (0, qU.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: wU.e,
            cy: wU.e,
            r: wU.i
          }), (0, qU.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: wU.e,
            cy: wU.e,
            r: wU.g
          }), null !== eU && (0, qU.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: uU(eU)
          })]
        }), jU.map(((UU, jU) => {
          const nU = (0, wU.B)(jU, OU.k),
            pU = wU.c * Math.cos(nU),
            KU = wU.c * Math.sin(nU);
          return (0, qU.jsx)("div", {
            className: FU()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: jU === eU,
              EmoteWheelSlotIconDisabled: null === UU
            }),
            style: {
              left: `calc(50% + ${pU}rem)`,
              top: `calc(50% + ${KU}rem)`,
              backgroundImage: null !== UU ? `url(${(0,TU.g)("emote",UU)})` : void 0
            },
            "aria-hidden": !0
          }, jU)
        })), (0, qU.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: nU
        })]
      })
    }
  },
  12962: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => EU,
      g: () => NU,
      i: () => XU
    });
    var nU = eU(70),
      FU = eU(7132),
      OU = eU(1468),
      pU = eU(1970),
      KU = eU(22),
      TU = eU(6572),
      wU = eU(3373),
      qU = eU(811),
      uU = eU(2690),
      AU = eU(2742),
      lU = eU(1527),
      JU = eU(15),
      WU = eU(2228),
      aU = eU(12968),
      zU = eU(12975),
      fU = eU(12970),
      tU = eU(12984),
      HU = eU(12874),
      DU = eU(12992),
      RU = eU(4630),
      LU = eU(13e3),
      SU = (eU(13034), eU(1435));
    let cU = null;

    function NU() {
      return null !== cU
    }

    function XU() {
      return "pad" === cU
    }

    function oU() {
      return "inGame" === JU.e.get("gameState") && !(0, WU.s)()
    }
    const EU = (0, nU.memo)((function() {
      const {
        t: UU
      } = (0, lU.P)(), {
        userContext: jU
      } = (0, OU.b)(), [eU, JU] = (0, nU.useState)(null), [XU, EU] = (0, nU.useState)(null), BU = (0, nU.useRef)(null), ZU = (0, nU.useCallback)((UU => {
        BU.current = UU, EU(UU)
      }), []), rU = (0, nU.useRef)(0), YU = (0, nU.useRef)(null), IU = (0, nU.useRef)({
        x: 0,
        y: 0
      }), GU = (0, nU.useRef)(null), [hU, VU] = (0, nU.useState)(0), yU = (0, nU.useMemo)((() => {
        const UU = (0, RU.p)(jU);
        return (0, aU.q)(UU)
      }), [jU, hU, jU.getOwnedCosmeticPacks(), jU.dailyDrop]), {
        keptInPlace: iU,
        closedDrawing: gU,
        closedHighlightSlotIdx: QU,
        faceKey: CU,
        noteOpen: mU,
        noteClose: kU
      } = (0, LU.e)(yU, NU);
      (0, AU.b)("cosmeticsUpdated", (UU => {
        UU.some((UU => UU.local && "emote" === UU.Zj)) && VU((UU => UU + 1))
      }));
      const sU = (0, nU.useRef)(!1),
        bU = (0, nU.useCallback)((function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === UU && (0, tU.h)(), sU.current = jU, mU(UU), IU.current = {
            x: 0,
            y: 0
          }, ZU(null), JU(UU)
        }), [ZU, mU]),
        MU = (0, nU.useCallback)((() => {
          kU(), JU(null), ZU(null), IU.current = {
            x: 0,
            y: 0
          }
        }), [ZU, kU]),
        xU = (0, nU.useCallback)((UU => {
          if (Date.now() < rU.current) return;
          const jU = (0, wU.h)(UU),
            eU = !!jU.holdUntilMove,
            nU = eU ? 600 : Math.ceil(1e3 * jU.animation.animation_length / wU.b) + 200;
          rU.current = Date.now() + nU, YU.current = UU, uU.gameBridge.send("playEmote", UU), uU.gameBridge.send("applyTemporaryThirdPerson", eU ? {} : {
            durationMs: nU
          })
        }), []);
      (0, pU.f)("requestToggleEmoteWheel", (() => {
        null === eU ? oU() && bU("click") : MU()
      })), (0, pU.f)("requestEmoteWheelHoldOpen", (() => {
        null === eU && oU() && bU((0, zU.b)() ? "hold" : "click")
      })), (0, pU.f)("requestEmoteWheelPadOpen", (UU => {
        null !== eU || !oU() || (0, HU.d)() || (0, DU.l)() || bU("pad", UU)
      })), (0, pU.f)("requestEmoteRepeatLast", (() => {
        if (null !== eU || !oU() || (0, HU.d)() || (0, DU.l)()) return;
        const UU = YU.current;
        null !== UU && yU.includes(UU) ? xU(UU) : bU("pad", !0)
      }));
      const vU = () => {
        const UU = BU.current,
          jU = null !== UU ? yU[UU] : null;
        null !== jU && "pad" === eU && Date.now() < rU.current || (MU(), null !== jU && xU(jU))
      };
      (0, pU.f)("emoteWheelPadAim", (UU => {
        if ("pad" !== eU) return;
        const jU = (0, fU.H)(UU, qU.k, BU.current);
        ZU(null !== jU && null !== yU[jU] ? jU : null)
      })), (0, pU.f)("requestEmoteWheelPadCommit", (UU => {
        "pad" !== eU || UU && sU.current || vU()
      })), (0, pU.f)("appManagerUpdated|activeInputDevice", (UU => {
        null !== eU && "pad" === eU !== ("gamepad" === UU) && MU()
      })), (0, nU.useLayoutEffect)((() => (cU = eU, (0, TU.s)("emoteWheel", "pad" === eU), KU.m.Au(TU.l), () => {
        cU = null, (0, TU.s)("emoteWheel", !1), KU.m.Au(TU.l)
      })), [eU]), (0, pU.f)("requestEmoteWheelHoldRelease", (() => {
        "hold" === eU && vU()
      })), (0, pU.f)("requestEmoteWheelClose", (() => {
        null !== eU && MU()
      })), (0, pU.f)("appManagerUpdated|gameState", (UU => {
        "inGame" !== UU && MU()
      })), (0, pU.f)("appManagerUpdated|menuStack", (() => {
        (0, WU.s)() && MU()
      })), (0, pU.f)("pointerLockUpdate", (UU => {
        UU || "hold" !== eU || MU()
      })), (0, nU.useEffect)((() => {
        if (null === eU) return;
        const UU = UU => {
          "Escape" === UU.key && (UU.stopImmediatePropagation(), UU.preventDefault(), MU())
        };
        return document.addEventListener("keydown", UU, !0), () => {
          document.removeEventListener("keydown", UU, !0)
        }
      }), [eU, MU]), (0, FU.c)(!0, "click" === eU, "EmoteWheelOverlay"), (0, nU.useEffect)((() => {
        if ("hold" === eU) return uU.gameBridge.send("holdEmoteWheel", !0), () => {
          uU.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [eU]), (0, nU.useEffect)((() => {
        if ("hold" !== eU) return;
        const UU = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          jU = fU.q * UU,
          nU = fU.o * UU,
          FU = UU => {
            let eU = IU.current.x + UU.movementX,
              FU = IU.current.y + UU.movementY;
            const OU = Math.hypot(eU, FU);
            if (OU > jU) {
              const UU = jU / OU;
              eU *= UU, FU *= UU
            }
            IU.current = {
              x: eU,
              y: FU
            }, ZU(function(UU, jU, eU, nU) {
              if (Math.hypot(UU, jU) < eU) return null;
              const FU = (0, fU.x)(UU, jU, qU.k);
              return null === nU[FU] ? null : FU
            }(eU, FU, nU, yU))
          };
        return document.addEventListener("mousemove", FU), () => {
          document.removeEventListener("mousemove", FU)
        }
      }), [eU, yU, ZU]);
      const PU = null === eU,
        dU = !PU || iU;
      if ((0, nU.useLayoutEffect)((() => {
          var UU;
          null === (UU = GU.current) || void 0 === UU || UU.toggleAttribute("inert", PU)
        }), [PU, dU]), !dU) return null;
      const Uj = PU ? QU : "hold" === eU || "pad" === eU ? XU : null,
        jj = (0, aU.j)(yU, PU ? QU : XU, UU);
      return (0, SU.jsx)("div", {
        ref: GU,
        className: (0, aU.k)({
          closed: PU,
          closedDrawing: gU,
          closedHighlight: null !== QU,
          pad: "pad" === eU
        }),
        "aria-hidden": !!PU || void 0,
        onMouseDown: PU ? void 0 : UU => {
          UU.target === UU.currentTarget && MU()
        },
        children: (0, SU.jsx)(aU.e, {
          slots: yU,
          highlightedSlotIdx: Uj,
          centreLabel: jj,
          onSelect: PU ? void 0 : UU => {
            MU(), xU(UU)
          }
        }, CU)
      })
    }))
  },
  12917: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => OU
    });
    var nU = eU(2664);
    const FU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      OU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && FU.test(UU.keycode),
      pU = UU => "Space" === UU ? "_" : nU.f[UU]
  },
  12975: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(15);

    function FU() {
      return !nU.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13010: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU,
      g: () => WU,
      i: () => JU,
      l: () => tU,
      m: () => aU,
      o: () => fU,
      q: () => zU
    });
    var nU = eU(70),
      FU = eU(4348),
      OU = eU(22),
      pU = eU(15),
      KU = eU(13018),
      TU = eU(13007),
      wU = eU(966),
      qU = eU(5045);
    const uU = 2e3,
      AU = 2,
      lU = 8;

    function JU(UU, jU) {
      let {
        lowPriority: eU = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const nU = UU.map((UU => {
        const jU = new Image;
        return eU && (jU.fetchPriority = "low"), jU.src = UU, jU.decode().catch((() => {}))
      }));
      return new Promise((UU => {
        const eU = setTimeout((() => {
          UU("timed out")
        }), jU);
        Promise.all(nU).then((() => {
          clearTimeout(eU), UU("decoded")
        }))
      }))
    }

    function WU(UU) {
      let jU = 0,
        eU = 0;
      const nU = () => {
        jU++, jU > AU ? UU() : eU = requestAnimationFrame(nU)
      };
      return eU = requestAnimationFrame(nU), () => {
        cancelAnimationFrame(eU)
      }
    }

    function aU(UU) {
      let jU = () => {};
      const eU = () => {
        jU = (0, wU.c)((jU => {
          jU.timeRemaining() < lU ? eU() : UU()
        }))
      };
      return eU(), () => {
        jU()
      }
    }

    function zU(UU, jU) {
      let eU = () => {},
        nU = null;
      const FU = () => {
        eU = UU((() => {
          const UU = (0, qU.d)();
          null !== UU ? (nU = UU, jU(UU)) : eU = (0, qU.r)(FU)
        }))
      };
      return FU(), () => {
        var UU;
        eU(), null === (UU = nU) || void 0 === UU || UU()
      }
    }

    function fU(UU, jU) {
      return zU((jU => function(UU, jU) {
        let eU, nU = !1,
          FU = () => {};
        const OU = () => {
          if (nU) return;
          const pU = UU.pollMsUntilIdle();
          pU > 0 ? eU = setTimeout(OU, pU) : FU = (0, wU.c)((eU => {
            nU || (eU.timeRemaining() < lU || UU.pollMsUntilIdle() > 0 ? OU() : jU())
          }))
        };
        return OU(), () => {
          nU = !0, clearTimeout(eU), FU()
        }
      }(UU, jU)), jU)
    }

    function tU(UU, jU) {
      let {
        drawsOnShow: eU = !1,
        keepsWatching: wU = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const qU = eU || wU,
        uU = (0, FU.k)(),
        [AU, lU] = (0, nU.useState)((() => uU.shown || !qU && pU.e.get("isAppSkipped"))),
        [JU, aU] = (0, nU.useState)(!1);
      return (0, nU.useEffect)((() => {
        if (AU) return;
        let eU, nU = !1,
          FU = () => {},
          JU = performance.now(),
          zU = () => {},
          tU = !qU,
          HU = null,
          DU = null,
          RU = !1,
          LU = null,
          SU = () => {};
        const cU = () => {
            var UU;
            SU(), null === (UU = LU) || void 0 === UU || UU.stop(), LU = null
          },
          NU = jU => {
            nU || (nU = !0, cU(), lU(!0), (0, KU.G)(UU, jU, performance.now() - JU))
          },
          XU = qU ? () => {} : uU.whenShown((() => {
            NU("cut short as the in-game UI showed")
          })),
          oU = OU.m.subscribe("appManagerUpdated|isAppSkipped", (jU => {
            if (jU && tU && wU && null !== DU) eU = DU, tU = !1, RU = !0, FU(), FU = () => {}, cU(), SU = () => {}, aU(!0), HU = eU, (0, KU.G)(UU, "paused by a full-screen prompt", performance.now() - JU);
            else if (jU && tU) NU("cut short by a full-screen prompt");
            else if (!jU && null !== HU) {
              const UU = HU;
              HU = null, UU()
            }
            var eU
          }));
        return tU && pU.e.get("isAppSkipped") && NU("cut short by a full-screen prompt"), nU || jU({
          over: () => nU,
          paused: () => RU,
          afterFrames: UU => {
            RU || (FU = WU((() => {
              nU || RU || UU()
            })))
          },
          whenShown: UU => {
            const jU = () => {
              nU || (tU = !0, RU ? (RU = !1, UU(), aU(!1)) : (JU = performance.now(), UU()))
            };
            wU && (DU = jU), zU = uU.whenShown((() => {
              pU.e.get("isAppSkipped") ? HU = jU : jU()
            }))
          },
          whenIdle: UU => {
            RU || (SU = fU(LU ??= (0, TU.e)(), (jU => {
              nU || RU ? jU() : UU(jU)
            })))
          },
          after: (UU, jU) => {
            eU = setTimeout((() => {
              nU || jU()
            }), UU)
          },
          finish: NU
        }), () => {
          nU = !0, clearTimeout(eU), FU(), cU(), XU(), zU(), OU.m.unsubscribe(oU)
        }
      }), []), !AU && !JU
    }
  },
  12970: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => qU,
      E: () => AU,
      H: () => lU,
      c: () => OU,
      e: () => KU,
      g: () => wU,
      i: () => TU,
      k: () => pU,
      o: () => FU,
      q: () => nU,
      u: () => JU,
      x: () => uU
    });
    const nU = 14,
      FU = 6,
      OU = (nU + FU) / 2,
      pU = 200,
      KU = pU / 2,
      TU = pU / 2 - 1,
      wU = FU / nU * (pU / 2),
      qU = (UU, jU) => -Math.PI / 2 + 2 * UU * Math.PI / jU,
      uU = (UU, jU, eU) => {
        const nU = 2 * Math.PI / eU;
        return (Math.round((Math.atan2(jU, UU) + Math.PI / 2) / nU) % eU + eU) % eU
      },
      AU = .5,
      lU = (UU, jU, eU) => Math.hypot(UU.x, UU.y) < AU ? eU : uU(UU.x, UU.y, jU),
      JU = (UU, jU, eU, nU, FU) => {
        const OU = Math.PI / jU,
          pU = qU(UU, jU),
          KU = pU - OU,
          TU = pU + OU,
          wU = (UU, jU) => `${eU+UU*Math.cos(jU)} ${eU+UU*Math.sin(jU)}`;
        return [`M ${wU(nU,KU)}`, `L ${wU(FU,KU)}`, `A ${FU} ${FU} 0 0 1 ${wU(FU,TU)}`, `L ${wU(nU,TU)}`, `A ${nU} ${nU} 0 0 0 ${wU(nU,KU)}`, "Z"].join(" ")
      }
  },
  13e3: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => uU,
      c: () => lU,
      e: () => JU
    });
    var nU = eU(70),
      FU = eU(15),
      OU = eU(13007),
      pU = eU(13010),
      KU = eU(5045),
      TU = eU(12968),
      wU = eU(13018),
      qU = eU(1731);
    const uU = 150,
      AU = 1e3;

    function lU() {
      const UU = (0, qU.i)("wheelClosedDraw");
      return "zero" === UU || "off" === UU ? UU : "nearZero"
    }

    function JU(UU, jU) {
      const [eU, qU] = (0, nU.useState)(!1), [JU, WU] = (0, nU.useState)(!1), [aU, zU] = (0, nU.useState)(null), [fU, tU] = (0, nU.useState)(0), HU = (0, nU.useRef)(null), DU = (0, nU.useRef)(UU);
      DU.current = UU;
      const RU = (0, nU.useRef)(jU);
      RU.current = jU;
      const LU = (0, nU.useRef)(!1),
        SU = (0, nU.useCallback)((() => {
          LU.current && (LU.current = !1, (0, wU.p)(DU.current))
        }), []);
      (0, nU.useEffect)((() => SU), [SU]);
      const cU = (0, nU.useCallback)((UU => {
        const jU = HU.current;
        LU.current = !0, (0, wU.v)(UU, DU.current, null !== jU), null !== jU && (jU(), tU((UU => UU + 1))), qU(!0)
      }), []);
      return (0, nU.useEffect)((() => {
        const UU = lU();
        if ("off" === UU) return void(0, wU.l)();
        const jU = "nearZero" === UU,
          eU = jU ? "closed draw" : "closed raster at opacity 0",
          nU = (0, OU.e)(),
          JU = performance.now();
        let aU, fU = !1,
          tU = () => {},
          LU = () => {};
        const SU = () => {
            tU(), LU(), clearTimeout(aU)
          },
          cU = UU => {
            fU = !0, nU.stop(), (0, wU.r)(UU, performance.now() - JU, jU ? .004 : 0)
          },
          NU = UU => {
            tU = (0, pU.o)(nU, (jU => {
              if (RU.current() || FU.e.get("isAppSkipped")) return jU(), void(aU = setTimeout((() => {
                NU(UU)
              }), AU));
              UU(jU)
            }))
          },
          XU = () => {
            NU((UU => {
              if ((0, KU.m)("emote wheel highlight")) return UU(), void cU("its highlight drawn in the join's waits");
              const nU = (0, TU.o)(DU.current);
              if (nU < 0) return UU(), void cU("with no emote to highlight");
              const FU = () => {
                HU.current = null, zU(null), WU(!1)
              };
              HU.current = () => {
                SU(), FU(), XU()
              }, WU(jU), zU(nU);
              const OU = (0, KU.o)("emote wheel highlight");
              LU = (0, pU.g)((() => {
                aU = setTimeout((() => {
                  FU(), (0, wU.u)(eU, DU.current), jU && OU(), UU(), cU("with its highlight")
                }), uU)
              }))
            }))
          };
        return NU((UU => {
          qU(!0), WU(jU);
          const nU = (0, KU.o)("emote wheel closed");
          LU = (0, pU.g)((() => {
            WU(!1), (0, wU.u)(eU, DU.current), jU && nU(), UU(), (0, KU.m)("emote wheel highlight") ? cU("its highlight drawn in the join's waits") : (0, pU.i)((0, TU.g)(DU.current), pU.d).then((() => {
              fU || XU()
            }))
          }))
        })), () => {
          fU = !0, SU(), nU.stop(), HU.current = null
        }
      }), []), {
        keptInPlace: eU,
        closedDrawing: JU,
        closedHighlightSlotIdx: aU,
        faceKey: fU,
        noteOpen: cU,
        noteClose: SU
      }
    }
  },
  13049: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(70),
      FU = eU(12945),
      OU = eU(4340);

    function pU() {
      const UU = (0, OU.h)("shopInfo"),
        [, jU] = (0, nU.useState)((() => (0, FU.d)(UU)));
      return (0, OU.f)("shopInfo", (UU => {
        jU((0, FU.d)(UU))
      })), !(0, FU.d)(UU)
    }
  },
  12911: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      f: () => pU,
      g: () => KU,
      j: () => FU
    });
    var nU = eU(12917);
    const FU = UU => {
        const jU = [];
        UU.holdingGun && jU.push({
          kind: "reload"
        }), UU.touchscreenActionButton && jU.push({
          kind: "touchButton",
          label: UU.touchscreenActionButton
        });
        for (const OU of null !== (eU = null === (FU = UU.customButtons) || void 0 === FU ? void 0 : FU.filter(nU.e)) && void 0 !== eU ? eU : []) {
          var eU, FU;
          jU.push({
            kind: "customButton",
            id: OU.id,
            icon: OU.icon,
            description: OU.description
          })
        }
        return jU
      },
      OU = UU => UU.length >= 2,
      pU = UU => "specialAction" !== UU.kind,
      KU = (UU, jU) => {
        if (null === UU || null === jU) return UU === jU;
        if (UU.kind !== jU.kind) return !1;
        switch (UU.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return UU.action === jU.action;
          case "customButton":
            return UU.id === jU.id && UU.icon === jU.icon;
          case "touchButton":
            return UU.label === jU.label
        }
      }
  },
  12907: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      e: () => lU,
      g: () => uU,
      h: () => JU
    });
    var nU = eU(70),
      FU = eU(22),
      OU = eU(1970),
      pU = eU(12911),
      KU = eU(12924);
    let TU = null;
    const wU = () => TU,
      qU = UU => {
        (0, pU.g)(TU, UU) || (TU = UU, FU.m.Au(KU.h, TU))
      },
      uU = () => {
        const [UU, jU] = (0, nU.useState)(wU);
        return (0, OU.f)(KU.h, jU), UU
      };
    let AU = !1;
    const lU = UU => {
        UU !== AU && (AU = UU, FU.m.Au(KU.k, UU))
      },
      JU = () => {
        const [UU, jU] = (0, nU.useState)(AU);
        return (0, OU.f)(KU.k, jU), UU
      }
  },
  12924: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      h: () => nU,
      k: () => FU,
      m: () => KU,
      q: () => TU,
      t: () => wU,
      x: () => pU
    });
    const nU = "controllerActionHintChanged",
      FU = "controllerActionWheelHintChanged",
      OU = "controllerOpenChat",
      pU = "controllerSneakToggledChanged",
      KU = "controllerAttackLatchedChanged",
      TU = "controllerDropStackHoldChanged",
      wU = "controllerPickBlockHintChanged"
  },
  12838: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => OU,
      j: () => TU,
      k: () => KU
    });
    var nU = eU(1970),
      FU = eU(1921);
    const OU = "controllerInventoryCursorChanged",
      pU = {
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
      KU = () => {
        var UU, jU;
        return (0, nU.i)(OU, null !== (UU = null === (jU = (0, FU.f)()) || void 0 === jU ? void 0 : jU.getInventoryCursorState()) && void 0 !== UU ? UU : pU)
      },
      TU = () => {
        var UU, jU;
        return null !== (UU = null === (jU = (0, FU.f)()) || void 0 === jU ? void 0 : jU.isPadSteppingSlots()) && void 0 !== UU && UU
      }
  },
  12831: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      d: () => KU,
      f: () => TU,
      j: () => pU,
      k: () => OU,
      l: () => qU,
      m: () => uU
    });
    let nU = null;
    const FU = new Set,
      OU = UU => (nU = UU, () => {
        if (nU === UU) {
          nU = null;
          for (const UU of FU) UU()
        }
      }),
      pU = UU => (FU.add(UU), () => {
        FU.delete(UU)
      }),
      KU = () => nU,
      TU = () => null !== nU;
    let wU = null;
    const qU = UU => {
        wU = UU
      },
      uU = () => {
        const UU = wU;
        return wU = null, UU
      },
      AU = (UU, jU) => {
        var eU, nU;
        return null !== (eU = null !== (nU = UU.find((UU => UU.element === jU))) && void 0 !== nU ? nU : UU.find((UU => UU.element.contains(jU)))) && void 0 !== eU ? eU : null
      }
  },
  12847: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      h: () => pU
    });
    var nU = eU(70);
    const FU = new WeakMap,
      OU = UU => {
        var jU, eU;
        return null !== (jU = null === (eU = FU.get(UU)) || void 0 === eU ? void 0 : eU.current) && void 0 !== jU ? jU : null
      },
      pU = (UU, jU) => {
        const eU = (0, nU.useRef)(jU);
        eU.current = jU;
        const OU = (0, nU.useRef)(null);
        (0, nU.useEffect)((() => {
          const jU = UU.current,
            nU = OU.current;
          jU !== nU && (nU && FU.get(nU) === eU && FU.delete(nU), OU.current = jU, jU && FU.set(jU, eU))
        })), (0, nU.useEffect)((() => () => {
          const UU = OU.current;
          UU && FU.get(UU) === eU && FU.delete(UU), OU.current = null
        }), [])
      }
  },
  13037: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => TU,
      l: () => KU
    });
    eU(22);
    var nU = eU(2686),
      FU = eU(1921),
      OU = eU(1908);
    const pU = UU => {
        var jU, eU;
        return (0, OU.m)() && null !== (jU = null === (eU = (0, FU.f)()) || void 0 === eU ? void 0 : eU.getGlyphForNoaAction(UU)) && void 0 !== jU ? jU : null
      },
      KU = "controllerGlyph:",
      TU = UU => UU.startsWith(KU);
    OU.d, nU.d, nU.c
  },
  12278: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => TU,
      h: () => OU
    });
    const nU = (UU, jU) => {
        var eU, nU;
        return null !== (eU = UU && (null === (nU = Object.getOwnPropertyDescriptor(UU, jU)) || void 0 === nU ? void 0 : nU.get)) && void 0 !== eU ? eU : null
      },
      FU = UU => {
        const jU = UU.vendorName;
        return "string" === typeof jU ? jU : void 0
      },
      OU = UU => {
        const jU = UU;
        return {
          index: jU.index,
          id: jU.id,
          connected: jU.connected,
          mapping: jU.mapping,
          buttons: Array.from(jU.buttons, (UU => ({
            pressed: UU.pressed,
            value: UU.value
          }))),
          axes: Array.from(jU.axes),
          vendorName: FU(UU)
        }
      },
      pU = ((UU, jU) => {
        const eU = nU(UU, "index"),
          OU = nU(UU, "id"),
          pU = nU(UU, "connected"),
          KU = nU(UU, "mapping"),
          TU = nU(UU, "buttons"),
          wU = nU(UU, "axes"),
          qU = nU(jU, "pressed"),
          uU = nU(jU, "value");
        return eU && OU && pU && KU && TU && wU && qU && uU ? UU => {
          const jU = TU.call(UU),
            nU = wU.call(UU),
            AU = {
              index: Number(eU.call(UU)),
              id: String(OU.call(UU)),
              connected: !0 === pU.call(UU),
              mapping: String(KU.call(UU)),
              buttons: [],
              axes: [],
              vendorName: FU(UU)
            };
          for (let eU = 0; eU < jU.length; eU++) AU.buttons.push({
            pressed: !0 === qU.call(jU[eU]),
            value: Number(uU.call(jU[eU]))
          });
          for (let eU = 0; eU < nU.length; eU++) AU.axes.push(Number(nU[eU]));
          return AU
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      KU = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      TU = () => KU ? KU.call(navigator) : []
  },
  12273: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      d: () => nU,
      h: () => OU,
      j: () => FU
    });
    const nU = {
        min: .1,
        max: .3
      },
      FU = 1e3,
      OU = 100;
    class pU {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(UU, jU) {
        const eU = null === this.lastMs ? 0 : Math.min(Math.max(0, jU - this.lastMs), OU);
        this.lastMs = jU;
        const pU = Math.hypot(UU.x, UU.y);
        if (pU >= nU.max) return this.anchor = null, void(this.returning = !0);
        pU >= nU.min || (this.returning = !1);
        const KU = this.anchor;
        if (!KU || Math.hypot(UU.x - KU.x, UU.y - KU.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: UU.x,
          y: UU.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += eU, this.steadyMs < FU) return;
        const TU = Math.max(pU, Math.hypot(KU.x, KU.y));
        TU < nU.min ? this.deadzone = 0 : this.returning && (this.deadzone = TU + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(UU) {
        return Math.hypot(UU.x, UU.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : UU
      }
    }
  },
  12281: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    const nU = UU => ({
        pressed: UU,
        value: UU ? 1 : 0
      }),
      FU = UU => {
        const jU = jU => {
            var eU;
            return null !== (eU = UU.buttons[jU]) && void 0 !== eU ? eU : nU(!1)
          },
          eU = jU => {
            var eU;
            return null !== (eU = UU.axes[jU]) && void 0 !== eU ? eU : 0
          },
          FU = UU.axes.length > 9,
          OU = FU ? (UU => {
            const jU = 0 !== UU;
            return {
              up: jU && (UU >= -1 && UU < -.7 || UU >= .95 && UU <= 1),
              right: jU && UU >= -.75 && UU < -.1,
              down: jU && UU >= -.2 && UU < .45,
              left: jU && UU >= .4 && UU <= 1
            }
          })(eU(9)) : {
            up: eU(5) < -.5,
            down: eU(5) > .5,
            left: eU(4) < -.5,
            right: eU(4) > .5
          };
        return {
          ...UU,
          mapping: "standard",
          buttons: [jU(1), jU(2), jU(0), jU(3), jU(4), jU(5), jU(6), jU(7), jU(8), jU(9), jU(10), jU(11), nU(OU.up), nU(OU.down), nU(OU.left), nU(OU.right), jU(12)],
          axes: [eU(0), eU(1), eU(2), eU(FU ? 5 : 3)]
        }
      }
  },
  12883: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => FU
    });
    let nU = null;
    const FU = function(UU) {
        const jU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return nU = jU, () => {
          nU === jU && (nU = null)
        }
      },
      OU = () => {
        var UU;
        return null !== (UU = nU) && void 0 !== UU && UU.canCycle() ? nU.cycle : null
      }
  },
  12992: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      d: () => pU,
      e: () => OU,
      f: () => nU,
      j: () => KU,
      l: () => wU,
      m: () => qU
    });
    const nU = "controllerActionWheelOpen",
      FU = "controllerActionWheelAim",
      OU = "controllerActionWheelCommit",
      pU = "controllerActionWheelClose",
      KU = "controllerActionWheelPick";
    let TU = !1;
    const wU = () => TU,
      qU = UU => {
        TU = UU
      }
  },
  12984: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      h: () => FU
    });
    let nU = 0;
    const FU = () => {
        nU++
      },
      OU = () => nU
  },
  12874: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      h: () => FU,
      k: () => pU,
      o: () => OU,
      q: () => nU,
      u: () => wU
    });
    const nU = "controllerQuickChatWheelOpen",
      FU = "controllerQuickChatWheelAim",
      OU = "controllerQuickChatWheelCommit",
      pU = "controllerQuickChatWheelClose";
    let KU = !1;
    const TU = () => KU,
      wU = UU => {
        KU = UU
      }
  },
  13018: (UU, jU, eU) => {
    eU.d(jU, {
      D: () => tU,
      G: () => JU,
      J: () => EU,
      L: () => lU,
      e: () => aU,
      i: () => WU,
      l: () => HU,
      p: () => IU,
      r: () => zU,
      u: () => ZU,
      v: () => YU,
      x: () => SU,
      z: () => fU
    });
    var nU = eU(22),
      FU = eU(13024),
      OU = eU(13028),
      pU = eU(1731);
    const KU = 40;
    let TU = !1,
      wU = null,
      qU = null,
      uU = 0;

    function AU() {
      let UU = 0;
      return jU => {
        UU >= KU || (UU++, (0, pU.h)("frame", `${jU} at ${(0,OU.c)(performance.now())} ms${UU===KU?" (last of these lines)":""}`))
      }
    }

    function lU() {
      if (uU = 0, TU) return;
      TU = !0, document.hidden && (wU = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (wU = performance.now(), qU = null) : qU = performance.now()
      }));
      const UU = AU();
      nU.m.subscribe("cameraZoomSet", (jU => {
        0 === uU && jU > 0 ? UU(`zoom left first person (to ${jU.toFixed(1)})`) : uU > 0 && 0 === jU && UU("zoom back to first person"), uU = jU
      }));
      const jU = AU(),
        eU = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [FU, OU] of Object.entries(eU)) nU.m.subscribe(FU, (() => {
        jU(`emote wheel asked for (${OU})`)
      }))
    }

    function JU(UU, jU, eU) {
      (0, pU.k)("frame") && (0, pU.h)("frame", `${UU} prewarm ${jU} after ${Math.round(eU)} ms, at ${(0,OU.c)(performance.now())} ms`)
    }

    function WU(UU, jU) {
      (0, pU.k)("frame") && (0, pU.h)("frame", `chat effect prewarm scope ${UU}, worn in the room: [${jU.join(", ")}], at ${(0,OU.c)(performance.now())} ms`)
    }

    function aU(UU, jU, eU) {
      if ((0, pU.k)("frame")) {
        const nU = "menu" === eU ? "for the menu's tiles" : "for a player present";
        (0, pU.h)("frame", `chat effect prewarm drew ${UU} ${nU} after ${Math.round(jU)} ms, at ${(0,OU.c)(performance.now())} ms`)
      }
    }

    function zU(UU, jU, eU) {
      (0, pU.k)("frame") && (0, pU.h)("frame", `emote wheel drawn closed (opacity ${eU}) ${UU} after ${Math.round(jU)} ms, at ${(0,OU.c)(performance.now())} ms`)
    }

    function fU(UU, jU, eU) {
      (0, pU.k)("frame") && (0, pU.h)("frame", `join wait prewarm ${UU} ${jU} after ${Math.round(eU)} ms, at ${(0,OU.c)(performance.now())} ms`)
    }

    function tU(UU) {
      (0, pU.k)("frame") && (0, pU.h)("frame", `join wait prewarm off (${UU}), at ${(0,OU.c)(performance.now())} ms`)
    }

    function HU() {
      (0, pU.k)("frame") && (0, pU.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,OU.c)(performance.now())} ms`)
    }
    const DU = 1e3,
      RU = 5e3,
      LU = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function SU(UU) {
      var jU;
      LU.watching && (LU.frames++, LU.longestMs = Math.max(LU.longestMs, UU), null !== (jU = XU) && void 0 !== jU && jU.tailOver && rU())
    }
    let cU = "unknown",
      NU = null,
      XU = null,
      oU = 0;

    function EU(UU) {
      cU = UU
    }

    function BU(UU) {
      return UU.join(",")
    }

    function ZU(UU, jU) {
      NU = {
        atMs: performance.now(),
        by: UU,
        slots: BU(jU)
      }
    }

    function rU() {
      var UU;
      const jU = XU;
      if (null === jU) return;
      XU = null, null !== jU.timer && clearTimeout(jU.timer);
      const {
        longestMs: eU,
        frames: nU
      } = LU;
      LU.watching = !1;
      const FU = performance.now(),
        TU = null !== (UU = jU.closedMs) && void 0 !== UU ? UU : FU,
        wU = `to ${Math.round(FU-TU)} ms after its close ${Math.round(TU-jU.openedMs)} ms in`,
        qU = 0 === nU ? "no drawn frames counted" : `longest frame ${(0,OU.c)(eU)} ms of ${nU}`;
      oU++, (0, pU.h)("frame", `${jU.text}; ${qU} ${wU}${oU===KU?" (last of these lines)":""}`)
    }

    function YU(UU, jU, eU) {
      if (null !== XU && null === XU.closedMs) return;
      if (rU(), !(0, pU.k)("frame") || oU >= KU) return;
      const nU = performance.now(),
        TU = (0, FU.b)(),
        uU = [`emote wheel opened (${UU}) at ${(0,OU.c)(nU)} ms`];
      null === NU ? uU.push("never drawn before", null === TU ? "no render loss" : "a render loss before") : uU.push(`last drawn ${Math.round(nU-NU.atMs)} ms before (${NU.by})`, NU.slots === BU(jU) ? "slots same" : "slots changed", null !== TU && TU >= NU.atMs ? "a render loss since" : "no render loss since"), uU.push(eU ? "face drawn afresh" : "face same", function(UU) {
        return null === wU ? "page not hidden since the frame topic started" : null === qU ? `page hidden ${Math.round(UU-wU)} ms before, not shown since` : `page last hidden ${Math.round(UU-wU)} ms before (for ${Math.round(qU-wU)} ms)`
      }(nU), `backend ${cU}`), XU = {
        openedMs: nU,
        closedMs: null,
        tailOver: !1,
        text: uU.join(", "),
        timer: null
      }, LU.longestMs = 0, LU.frames = 0, LU.watching = !0
    }

    function IU(UU) {
      ZU("open", UU);
      const jU = XU;
      null !== jU && null === jU.closedMs && (jU.closedMs = performance.now(), jU.timer = setTimeout((() => {
        jU.tailOver = !0, jU.timer = setTimeout(rU, RU)
      }), DU))
    }
  },
  13007: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => JU
    });
    var nU = eU(1666),
      FU = eU(2436),
      OU = eU(12278),
      pU = eU(1930),
      KU = eU(12273),
      TU = eU(1937),
      wU = eU(12281);
    const qU = 2e3,
      uU = 300,
      AU = .25,
      lU = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function JU() {
      let UU = performance.now();
      const jU = function(UU) {
          const jU = new Map,
            eU = (eU, nU, FU) => {
              var OU;
              if ("standard" === eU.mapping) return eU.axes.slice(0, 4);
              if (!(0, pU.c)(eU, UU)) return [];
              const TU = `${nU}:${eU.id}`,
                wU = null !== (OU = jU.get(TU)) && void 0 !== OU ? OU : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return jU.set(TU, wU), eU.axes.slice(0, 4).map(((UU, jU) => {
                if (!wU.counts[jU]) {
                  var eU;
                  const nU = Math.abs(UU) <= AU ? null !== (eU = wU.sinceMs[jU]) && void 0 !== eU ? eU : FU : null;
                  wU.sinceMs[jU] = nU, wU.counts[jU] = null !== nU && FU - nU >= KU.j
                }
                return wU.counts[jU] ? UU : 0
              }))
            };
          return () => function(UU) {
            let jU = [];
            try {
              jU = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const eU = performance.now();
            for (const [nU, FU] of Array.from(jU).entries()) {
              if (!FU) continue;
              const jU = (0, OU.h)(FU),
                pU = (0, TU.f)(jU) ? (0, wU.c)(jU) : jU,
                KU = UU(pU, nU, eU);
              if (pU.buttons.some((UU => UU.pressed)) || KU.some((UU => Math.abs(UU) > AU))) return !0
            }
            return !1
          }(eU)
        }((0, pU.d)()),
        eU = new Set,
        JU = new Set,
        WU = jU => {
          UU = performance.now(), jU instanceof KeyboardEvent ? "keyup" === jU.type ? ("Meta" === jU.key && eU.clear(), eU.delete(jU.code)) : jU.metaKey || eU.add(jU.code) : "pointerdown" === jU.type ? JU.add(jU.pointerId) : "pointerup" !== jU.type && "pointercancel" !== jU.type || JU.delete(jU.pointerId)
        },
        aU = () => {
          eU.clear(), JU.clear()
        };
      for (const nU of lU) window.addEventListener(nU, WU, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", aU), {
        pollMsUntilIdle: () => {
          const OU = performance.now();
          return (eU.size > 0 || JU.size > 0 || "visible" !== document.visibilityState || (0, FU.g)(document.activeElement) || jU()) && (UU = OU), Math.max(0, UU + ((0, nU.m)() ? uU : qU) - OU)
        },
        stop: () => {
          for (const UU of lU) window.removeEventListener(UU, WU, {
            capture: !0
          });
          window.removeEventListener("blur", aU)
        }
      }
    }
  },
  12945: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(12952),
      FU = eU(783),
      OU = eU(858);

    function pU(UU) {
      var jU, eU;
      if ((0, FU.I)(UU)) return !0;
      const pU = null !== (jU = null === (eU = OU.siteUsedData[OU.siteUsed]) || void 0 === eU ? void 0 : eU.adConfig.showRewardedAds) && void 0 !== jU && jU;
      for (const FU in UU) {
        const jU = UU[FU];
        if (null !== jU && void 0 !== jU && jU.items)
          for (const UU in jU.items)
            if ((0, nU.m)(jU.items[UU], pU)) return !1
      }
      return !0
    }
  },
  13034: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);