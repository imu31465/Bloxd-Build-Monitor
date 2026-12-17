export const id = 220;
export const ids = [220];
export const modules = {
  12639: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => XO,
      h: () => PO,
      i: () => xO,
      j: () => EO,
      k: () => zO,
      m: () => gO
    });
    MO(63);
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(706),
      IO = MO(3271),
      uO = MO(1489),
      kO = MO(4925),
      aO = MO(12642),
      QO = MO(1386);

    function LO(OO) {
      return (0, aO.x)(OO, HO.j, aO.i, aO.l, aO.o)
    }

    function gO(OO) {
      const DO = [];
      for (let TO = 0; TO < HO.j; TO++) {
        var MO;
        DO.push(null !== (MO = OO[TO]) && void 0 !== MO ? MO : null)
      }
      return DO
    }

    function zO(OO) {
      return OO.findIndex((OO => null !== OO))
    }

    function EO(OO) {
      let {
        closed: DO,
        closedDrawing: MO,
        closedHighlight: TO,
        pad: HO = !1
      } = OO;
      return SO()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: HO,
        EmoteWheelOverlayClosed: DO,
        EmoteWheelOverlayClosedDrawing: DO && MO,
        EmoteWheelOverlayClosedHighlight: DO && TO
      })
    }

    function PO(OO) {
      return OO.flatMap((OO => {
        const DO = null !== OO ? (0, kO.e)("emote", OO) : null;
        return null !== DO ? [DO] : []
      }))
    }

    function xO(OO, DO, MO) {
      const TO = null !== DO ? OO[DO] : null;
      return null !== TO ? (0, IO.i)(TO).displayName : MO("emotes:pickEmote")
    }

    function XO(OO) {
      let {
        slots: DO,
        highlightedSlotIdx: MO,
        centreLabel: TO,
        onSelect: gO
      } = OO;
      const {
        t: zO
      } = (0, uO.E)();
      return (0, QO.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * aO.t + "rem",
          height: 2 * aO.t + "rem"
        },
        children: [(0, QO.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${aO.p} ${aO.p}`,
          children: [DO.map(((OO, DO) => (0, QO.jsx)("path", {
            d: LO(DO),
            className: SO()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: DO === MO,
              EmoteWheelWedgeDisabled: null === OO
            }),
            onClick: DO => {
              DO.stopPropagation(), null !== OO && (null === gO || void 0 === gO || gO(OO))
            },
            "aria-label": null !== OO ? (0, IO.i)(OO).displayName : zO("emotes:emptySlot")
          }, DO))), (0, QO.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: aO.i,
            cy: aO.i,
            r: aO.o
          }), (0, QO.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: aO.i,
            cy: aO.i,
            r: aO.l
          }), null !== MO && (0, QO.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: LO(MO)
          })]
        }), DO.map(((OO, DO) => {
          const TO = (0, aO.C)(DO, HO.j),
            IO = aO.e * Math.cos(TO),
            uO = aO.e * Math.sin(TO);
          return (0, QO.jsx)("div", {
            className: SO()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: DO === MO,
              EmoteWheelSlotIconDisabled: null === OO
            }),
            style: {
              left: `calc(50% + ${IO}rem)`,
              top: `calc(50% + ${uO}rem)`,
              backgroundImage: null !== OO ? `url(${(0,kO.e)("emote",OO)})` : void 0
            },
            "aria-hidden": !0
          }, DO)
        })), (0, QO.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: TO
        })]
      })
    }
  },
  12632: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => yO,
      g: () => RO,
      j: () => jO
    });
    var TO = MO(63),
      SO = MO(6963),
      HO = MO(1410),
      IO = MO(1926),
      uO = MO(18),
      kO = MO(6353),
      aO = MO(3271),
      QO = MO(706),
      LO = MO(2601),
      gO = MO(2654),
      zO = MO(1489),
      EO = MO(13),
      PO = MO(2146),
      xO = MO(12639),
      XO = MO(12649),
      pO = MO(12642),
      wO = MO(12658),
      CO = MO(12536),
      ZO = MO(12667),
      KO = MO(4486),
      UO = MO(12669),
      sO = (MO(12711), MO(1386));
    let AO = null;

    function RO() {
      return null !== AO
    }

    function jO() {
      return "pad" === AO
    }

    function eO() {
      return "inGame" === EO.e.get("gameState") && !(0, PO.v)()
    }
    const yO = (0, TO.memo)((function() {
      const {
        t: OO
      } = (0, zO.E)(), {
        userContext: DO
      } = (0, HO.d)(), [MO, EO] = (0, TO.useState)(null), [jO, yO] = (0, TO.useState)(null), iO = (0, TO.useRef)(null), YO = (0, TO.useCallback)((OO => {
        iO.current = OO, yO(OO)
      }), []), WO = (0, TO.useRef)(0), fO = (0, TO.useRef)(null), NO = (0, TO.useRef)({
        x: 0,
        y: 0
      }), lO = (0, TO.useRef)(null), [dO, qO] = (0, TO.useState)(0), hO = (0, TO.useMemo)((() => {
        const OO = (0, KO.v)(DO);
        return (0, xO.m)(OO)
      }), [DO, dO, DO.getOwnedCosmeticPacks(), DO.dailyDrop]), {
        keptInPlace: rO,
        closedDrawing: cO,
        closedHighlightSlotIdx: JO,
        faceKey: BO,
        noteOpen: mO,
        noteClose: FO
      } = (0, UO.d)(hO, RO);
      (0, gO.b)("cosmeticsUpdated", (OO => {
        OO.some((OO => OO.local && "emote" === OO.lD)) && qO((OO => OO + 1))
      }));
      const tO = (0, TO.useRef)(!1),
        oO = (0, TO.useCallback)((function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === OO && (0, wO.c)(), tO.current = DO, mO(OO), NO.current = {
            x: 0,
            y: 0
          }, YO(null), EO(OO)
        }), [YO, mO]),
        vO = (0, TO.useCallback)((() => {
          FO(), EO(null), YO(null), NO.current = {
            x: 0,
            y: 0
          }
        }), [YO, FO]),
        VO = (0, TO.useCallback)((OO => {
          if (Date.now() < WO.current) return;
          const DO = (0, aO.i)(OO),
            MO = !!DO.holdUntilMove,
            TO = MO ? 600 : Math.ceil(1e3 * DO.animation.animation_length / aO.d) + 200;
          WO.current = Date.now() + TO, fO.current = OO, LO.gameBridge.send("playEmote", OO), LO.gameBridge.send("applyTemporaryThirdPerson", MO ? {} : {
            durationMs: TO
          })
        }), []);
      (0, IO.f)("requestToggleEmoteWheel", (() => {
        null === MO ? eO() && oO("click") : vO()
      })), (0, IO.f)("requestEmoteWheelHoldOpen", (() => {
        null === MO && eO() && oO((0, XO.b)() ? "hold" : "click")
      })), (0, IO.f)("requestEmoteWheelPadOpen", (OO => {
        null !== MO || !eO() || (0, CO.c)() || (0, ZO.r)() || oO("pad", OO)
      })), (0, IO.f)("requestEmoteRepeatLast", (() => {
        if (null !== MO || !eO() || (0, CO.c)() || (0, ZO.r)()) return;
        const OO = fO.current;
        null !== OO && hO.includes(OO) ? VO(OO) : oO("pad", !0)
      }));
      const bO = () => {
        const OO = iO.current,
          DO = null !== OO ? hO[OO] : null;
        null !== DO && "pad" === MO && Date.now() < WO.current || (vO(), null !== DO && VO(DO))
      };
      (0, IO.f)("emoteWheelPadAim", (OO => {
        if ("pad" !== MO) return;
        const DO = (0, pO.G)(OO, QO.j, iO.current);
        YO(null !== DO && null !== hO[DO] ? DO : null)
      })), (0, IO.f)("requestEmoteWheelPadCommit", (OO => {
        "pad" !== MO || OO && tO.current || bO()
      })), (0, IO.f)("appManagerUpdated|activeInputDevice", (OO => {
        null !== MO && "pad" === MO !== ("gamepad" === OO) && vO()
      })), (0, TO.useLayoutEffect)((() => (AO = MO, (0, kO.t)("emoteWheel", "pad" === MO), uO.k.kL(kO.n), () => {
        AO = null, (0, kO.t)("emoteWheel", !1), uO.k.kL(kO.n)
      })), [MO]), (0, IO.f)("requestEmoteWheelHoldRelease", (() => {
        "hold" === MO && bO()
      })), (0, IO.f)("requestEmoteWheelClose", (() => {
        null !== MO && vO()
      })), (0, IO.f)("appManagerUpdated|gameState", (OO => {
        "inGame" !== OO && vO()
      })), (0, IO.f)("appManagerUpdated|menuStack", (() => {
        (0, PO.v)() && vO()
      })), (0, IO.f)("pointerLockUpdate", (OO => {
        OO || "hold" !== MO || vO()
      })), (0, TO.useEffect)((() => {
        if (null === MO) return;
        const OO = OO => {
          "Escape" === OO.key && (OO.stopImmediatePropagation(), OO.preventDefault(), vO())
        };
        return document.addEventListener("keydown", OO, !0), () => {
          document.removeEventListener("keydown", OO, !0)
        }
      }), [MO, vO]), (0, SO.e)(!0, "click" === MO, "EmoteWheelOverlay"), (0, TO.useEffect)((() => {
        if ("hold" === MO) return LO.gameBridge.send("holdEmoteWheel", !0), () => {
          LO.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [MO]), (0, TO.useEffect)((() => {
        if ("hold" !== MO) return;
        const OO = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          DO = pO.t * OO,
          TO = pO.s * OO,
          SO = OO => {
            let MO = NO.current.x + OO.movementX,
              SO = NO.current.y + OO.movementY;
            const HO = Math.hypot(MO, SO);
            if (HO > DO) {
              const OO = DO / HO;
              MO *= OO, SO *= OO
            }
            NO.current = {
              x: MO,
              y: SO
            }, YO(function(OO, DO, MO, TO) {
              if (Math.hypot(OO, DO) < MO) return null;
              const SO = (0, pO.z)(OO, DO, QO.j);
              return null === TO[SO] ? null : SO
            }(MO, SO, TO, hO))
          };
        return document.addEventListener("mousemove", SO), () => {
          document.removeEventListener("mousemove", SO)
        }
      }), [MO, hO, YO]);
      const GO = null === MO,
        nO = !GO || rO;
      if ((0, TO.useLayoutEffect)((() => {
          var OO;
          null === (OO = lO.current) || void 0 === OO || OO.toggleAttribute("inert", GO)
        }), [GO, nO]), !nO) return null;
      const OD = GO ? JO : "hold" === MO || "pad" === MO ? jO : null,
        DD = (0, xO.i)(hO, GO ? JO : jO, OO);
      return (0, sO.jsx)("div", {
        ref: lO,
        className: (0, xO.j)({
          closed: GO,
          closedDrawing: cO,
          closedHighlight: null !== JO,
          pad: "pad" === MO
        }),
        "aria-hidden": !!GO || void 0,
        onMouseDown: GO ? void 0 : OO => {
          OO.target === OO.currentTarget && vO()
        },
        children: (0, sO.jsx)(xO.e, {
          slots: hO,
          highlightedSlotIdx: OD,
          centreLabel: DD,
          onSelect: GO ? void 0 : OO => {
            vO(), VO(OO)
          }
        }, BO)
      })
    }))
  },
  12580: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      i: () => HO
    });
    var TO = MO(2576);
    const SO = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      HO = OO => "string" === typeof OO.icon && "" !== OO.icon && "string" === typeof OO.keycode && SO.test(OO.keycode),
      IO = OO => "Space" === OO ? "_" : TO.d[OO]
  },
  12649: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO
    });
    var TO = MO(13);

    function SO() {
      return !TO.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12684: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => LO,
      d: () => PO,
      e: () => EO,
      f: () => wO,
      i: () => xO,
      j: () => pO,
      k: () => XO
    });
    var TO = MO(63),
      SO = MO(4241),
      HO = MO(18),
      IO = MO(13),
      uO = MO(12691),
      kO = MO(12677),
      aO = MO(888),
      QO = MO(4882);
    const LO = 2e3,
      gO = 2,
      zO = 8;

    function EO(OO, DO) {
      let {
        lowPriority: MO = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const TO = OO.map((OO => {
        const DO = new Image;
        return MO && (DO.fetchPriority = "low"), DO.src = OO, DO.decode().catch((() => {}))
      }));
      return new Promise((OO => {
        const MO = setTimeout((() => {
          OO("timed out")
        }), DO);
        Promise.all(TO).then((() => {
          clearTimeout(MO), OO("decoded")
        }))
      }))
    }

    function PO(OO) {
      let DO = 0,
        MO = 0;
      const TO = () => {
        DO++, DO > gO ? OO() : MO = requestAnimationFrame(TO)
      };
      return MO = requestAnimationFrame(TO), () => {
        cancelAnimationFrame(MO)
      }
    }

    function xO(OO) {
      let DO = () => {};
      const MO = () => {
        DO = (0, aO.d)((DO => {
          DO.timeRemaining() < zO ? MO() : OO()
        }))
      };
      return MO(), () => {
        DO()
      }
    }

    function XO(OO, DO) {
      let MO = () => {},
        TO = null;
      const SO = () => {
        MO = OO((() => {
          const OO = (0, QO.h)();
          null !== OO ? (TO = OO, DO(OO)) : MO = (0, QO.q)(SO)
        }))
      };
      return SO(), () => {
        var OO;
        MO(), null === (OO = TO) || void 0 === OO || OO()
      }
    }

    function pO(OO, DO) {
      return XO((DO => function(OO, DO) {
        let MO, TO = !1,
          SO = () => {};
        const HO = () => {
          if (TO) return;
          const IO = OO.pollMsUntilIdle();
          IO > 0 ? MO = setTimeout(HO, IO) : SO = (0, aO.d)((MO => {
            TO || (MO.timeRemaining() < zO || OO.pollMsUntilIdle() > 0 ? HO() : DO())
          }))
        };
        return HO(), () => {
          TO = !0, clearTimeout(MO), SO()
        }
      }(OO, DO)), DO)
    }

    function wO(OO, DO) {
      let {
        drawsOnShow: MO = !1,
        keepsWatching: aO = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const QO = MO || aO,
        LO = (0, SO.l)(),
        [gO, zO] = (0, TO.useState)((() => LO.shown || !QO && IO.e.get("isAppSkipped"))),
        [EO, xO] = (0, TO.useState)(!1);
      return (0, TO.useEffect)((() => {
        if (gO) return;
        let MO, TO = !1,
          SO = () => {},
          EO = performance.now(),
          XO = () => {},
          wO = !QO,
          CO = null,
          ZO = null,
          KO = !1,
          UO = null,
          sO = () => {};
        const AO = () => {
            var OO;
            sO(), null === (OO = UO) || void 0 === OO || OO.stop(), UO = null
          },
          RO = DO => {
            TO || (TO = !0, AO(), zO(!0), (0, uO.E)(OO, DO, performance.now() - EO))
          },
          jO = QO ? () => {} : LO.whenShown((() => {
            RO("cut short as the in-game UI showed")
          })),
          eO = HO.k.subscribe("appManagerUpdated|isAppSkipped", (DO => {
            if (DO && wO && aO && null !== ZO) MO = ZO, wO = !1, KO = !0, SO(), SO = () => {}, AO(), sO = () => {}, xO(!0), CO = MO, (0, uO.E)(OO, "paused by a full-screen prompt", performance.now() - EO);
            else if (DO && wO) RO("cut short by a full-screen prompt");
            else if (!DO && null !== CO) {
              const OO = CO;
              CO = null, OO()
            }
            var MO
          }));
        return wO && IO.e.get("isAppSkipped") && RO("cut short by a full-screen prompt"), TO || DO({
          over: () => TO,
          paused: () => KO,
          afterFrames: OO => {
            KO || (SO = PO((() => {
              TO || KO || OO()
            })))
          },
          whenShown: OO => {
            const DO = () => {
              TO || (wO = !0, KO ? (KO = !1, OO(), xO(!1)) : (EO = performance.now(), OO()))
            };
            aO && (ZO = DO), XO = LO.whenShown((() => {
              IO.e.get("isAppSkipped") ? CO = DO : DO()
            }))
          },
          whenIdle: OO => {
            KO || (sO = pO(UO ??= (0, kO.c)(), (DO => {
              TO || KO ? DO() : OO(DO)
            })))
          },
          after: (OO, DO) => {
            MO = setTimeout((() => {
              TO || DO()
            }), OO)
          },
          finish: RO
        }), () => {
          TO = !0, clearTimeout(MO), SO(), AO(), jO(), XO(), HO.k.unsubscribe(eO)
        }
      }), []), !gO && !EO
    }
  },
  12642: (OO, DO, MO) => {
    MO.d(DO, {
      C: () => QO,
      F: () => gO,
      G: () => zO,
      e: () => HO,
      i: () => uO,
      l: () => aO,
      o: () => kO,
      p: () => IO,
      s: () => SO,
      t: () => TO,
      x: () => EO,
      z: () => LO
    });
    const TO = 14,
      SO = 6,
      HO = (TO + SO) / 2,
      IO = 200,
      uO = IO / 2,
      kO = IO / 2 - 1,
      aO = SO / TO * (IO / 2),
      QO = (OO, DO) => -Math.PI / 2 + 2 * OO * Math.PI / DO,
      LO = (OO, DO, MO) => {
        const TO = 2 * Math.PI / MO;
        return (Math.round((Math.atan2(DO, OO) + Math.PI / 2) / TO) % MO + MO) % MO
      },
      gO = .5,
      zO = (OO, DO, MO) => Math.hypot(OO.x, OO.y) < gO ? MO : LO(OO.x, OO.y, DO),
      EO = (OO, DO, MO, TO, SO) => {
        const HO = Math.PI / DO,
          IO = QO(OO, DO),
          uO = IO - HO,
          kO = IO + HO,
          aO = (OO, DO) => `${MO+OO*Math.cos(DO)} ${MO+OO*Math.sin(DO)}`;
        return [`M ${aO(TO,uO)}`, `L ${aO(SO,uO)}`, `A ${SO} ${SO} 0 0 1 ${aO(SO,kO)}`, `L ${aO(TO,kO)}`, `A ${TO} ${TO} 0 0 0 ${aO(TO,uO)}`, "Z"].join(" ")
      }
  },
  12669: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => LO,
      c: () => zO,
      d: () => EO
    });
    var TO = MO(63),
      SO = MO(13),
      HO = MO(12677),
      IO = MO(12684),
      uO = MO(4882),
      kO = MO(12639),
      aO = MO(12691),
      QO = MO(1687);
    const LO = 150,
      gO = 1e3;

    function zO() {
      const OO = (0, QO.i)("wheelClosedDraw");
      return "zero" === OO || "off" === OO ? OO : "nearZero"
    }

    function EO(OO, DO) {
      const [MO, QO] = (0, TO.useState)(!1), [EO, PO] = (0, TO.useState)(!1), [xO, XO] = (0, TO.useState)(null), [pO, wO] = (0, TO.useState)(0), CO = (0, TO.useRef)(null), ZO = (0, TO.useRef)(OO);
      ZO.current = OO;
      const KO = (0, TO.useRef)(DO);
      KO.current = DO;
      const UO = (0, TO.useRef)(!1),
        sO = (0, TO.useCallback)((() => {
          UO.current && (UO.current = !1, (0, aO.k)(ZO.current))
        }), []);
      (0, TO.useEffect)((() => sO), [sO]);
      const AO = (0, TO.useCallback)((OO => {
        const DO = CO.current;
        UO.current = !0, (0, aO.r)(OO, ZO.current, null !== DO), null !== DO && (DO(), wO((OO => OO + 1))), QO(!0)
      }), []);
      return (0, TO.useEffect)((() => {
        const OO = zO();
        if ("off" === OO) return void(0, aO.g)();
        const DO = "nearZero" === OO,
          MO = DO ? "closed draw" : "closed raster at opacity 0",
          TO = (0, HO.c)(),
          EO = performance.now();
        let xO, pO = !1,
          wO = () => {},
          UO = () => {};
        const sO = () => {
            wO(), UO(), clearTimeout(xO)
          },
          AO = OO => {
            pO = !0, TO.stop(), (0, aO.l)(OO, performance.now() - EO, DO ? .004 : 0)
          },
          RO = OO => {
            wO = (0, IO.j)(TO, (DO => {
              if (KO.current() || SO.e.get("isAppSkipped")) return DO(), void(xO = setTimeout((() => {
                RO(OO)
              }), gO));
              OO(DO)
            }))
          },
          jO = () => {
            RO((OO => {
              if ((0, uO.n)("emote wheel highlight")) return OO(), void AO("its highlight drawn in the join's waits");
              const TO = (0, kO.k)(ZO.current);
              if (TO < 0) return OO(), void AO("with no emote to highlight");
              const SO = () => {
                CO.current = null, XO(null), PO(!1)
              };
              CO.current = () => {
                sO(), SO(), jO()
              }, PO(DO), XO(TO);
              const HO = (0, uO.o)("emote wheel highlight");
              UO = (0, IO.d)((() => {
                xO = setTimeout((() => {
                  SO(), (0, aO.p)(MO, ZO.current), DO && HO(), OO(), AO("with its highlight")
                }), LO)
              }))
            }))
          };
        return RO((OO => {
          QO(!0), PO(DO);
          const TO = (0, uO.o)("emote wheel closed");
          UO = (0, IO.d)((() => {
            PO(!1), (0, aO.p)(MO, ZO.current), DO && TO(), OO(), (0, uO.n)("emote wheel highlight") ? AO("its highlight drawn in the join's waits") : (0, IO.e)((0, kO.h)(ZO.current), IO.b).then((() => {
              pO || jO()
            }))
          }))
        })), () => {
          pO = !0, sO(), TO.stop(), CO.current = null
        }
      }), []), {
        keptInPlace: MO,
        closedDrawing: EO,
        closedHighlightSlotIdx: xO,
        faceKey: pO,
        noteOpen: AO,
        noteClose: sO
      }
    }
  },
  12726: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO
    });
    var TO = MO(63),
      SO = MO(12608),
      HO = MO(4238);

    function IO() {
      const OO = (0, HO.i)("shopInfo"),
        [, DO] = (0, TO.useState)((() => (0, SO.e)(OO)));
      return (0, HO.g)("shopInfo", (OO => {
        DO((0, SO.e)(OO))
      })), !(0, SO.e)(OO)
    }
  },
  12573: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      h: () => IO,
      k: () => uO,
      o: () => SO
    });
    var TO = MO(12580);
    const SO = OO => {
        const DO = [];
        OO.holdingGun && DO.push({
          kind: "reload"
        }), OO.touchscreenActionButton && DO.push({
          kind: "touchButton",
          label: OO.touchscreenActionButton
        });
        for (const HO of null !== (MO = null === (SO = OO.customButtons) || void 0 === SO ? void 0 : SO.filter(TO.i)) && void 0 !== MO ? MO : []) {
          var MO, SO;
          DO.push({
            kind: "customButton",
            id: HO.id,
            icon: HO.icon,
            description: HO.description
          })
        }
        return DO
      },
      HO = OO => OO.length >= 2,
      IO = OO => "specialAction" !== OO.kind,
      uO = (OO, DO) => {
        if (null === OO || null === DO) return OO === DO;
        if (OO.kind !== DO.kind) return !1;
        switch (OO.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return OO.action === DO.action;
          case "customButton":
            return OO.id === DO.id && OO.icon === DO.icon;
          case "touchButton":
            return OO.label === DO.label
        }
      }
  },
  12567: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      d: () => zO,
      g: () => LO,
      j: () => EO
    });
    var TO = MO(63),
      SO = MO(18),
      HO = MO(1926),
      IO = MO(12573),
      uO = MO(12585);
    let kO = null;
    const aO = () => kO,
      QO = OO => {
        (0, IO.k)(kO, OO) || (kO = OO, SO.k.kL(uO.d, kO))
      },
      LO = () => {
        const [OO, DO] = (0, TO.useState)(aO);
        return (0, HO.f)(uO.d, DO), OO
      };
    let gO = !1;
    const zO = OO => {
        OO !== gO && (gO = OO, SO.k.kL(uO.h, OO))
      },
      EO = () => {
        const [OO, DO] = (0, TO.useState)(gO);
        return (0, HO.f)(uO.h, DO), OO
      }
  },
  12585: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      d: () => TO,
      h: () => SO,
      i: () => uO,
      k: () => kO,
      n: () => aO,
      p: () => IO
    });
    const TO = "controllerActionHintChanged",
      SO = "controllerActionWheelHintChanged",
      HO = "controllerOpenChat",
      IO = "controllerSneakToggledChanged",
      uO = "controllerAttackLatchedChanged",
      kO = "controllerDropStackHoldChanged",
      aO = "controllerPickBlockHintChanged"
  },
  12499: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      i: () => HO,
      m: () => kO,
      n: () => uO
    });
    var TO = MO(1926),
      SO = MO(1873);
    const HO = "controllerInventoryCursorChanged",
      IO = {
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
      uO = () => {
        var OO, DO;
        return (0, TO.g)(HO, null !== (OO = null === (DO = (0, SO.d)()) || void 0 === DO ? void 0 : DO.getInventoryCursorState()) && void 0 !== OO ? OO : IO)
      },
      kO = () => {
        var OO, DO;
        return null !== (OO = null === (DO = (0, SO.d)()) || void 0 === DO ? void 0 : DO.isPadSteppingSlots()) && void 0 !== OO && OO
      }
  },
  12493: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      g: () => uO,
      k: () => kO,
      n: () => IO,
      o: () => HO,
      s: () => QO,
      t: () => LO
    });
    let TO = null;
    const SO = new Set,
      HO = OO => (TO = OO, () => {
        if (TO === OO) {
          TO = null;
          for (const OO of SO) OO()
        }
      }),
      IO = OO => (SO.add(OO), () => {
        SO.delete(OO)
      }),
      uO = () => TO,
      kO = () => null !== TO;
    let aO = null;
    const QO = OO => {
        aO = OO
      },
      LO = () => {
        const OO = aO;
        return aO = null, OO
      },
      gO = (OO, DO) => {
        var MO, TO;
        return null !== (MO = null !== (TO = OO.find((OO => OO.element === DO))) && void 0 !== TO ? TO : OO.find((OO => OO.element.contains(DO)))) && void 0 !== MO ? MO : null
      }
  },
  12505: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      d: () => IO
    });
    var TO = MO(63);
    const SO = new WeakMap,
      HO = OO => {
        var DO, MO;
        return null !== (DO = null === (MO = SO.get(OO)) || void 0 === MO ? void 0 : MO.current) && void 0 !== DO ? DO : null
      },
      IO = (OO, DO) => {
        const MO = (0, TO.useRef)(DO);
        MO.current = DO;
        const HO = (0, TO.useRef)(null);
        (0, TO.useEffect)((() => {
          const DO = OO.current,
            TO = HO.current;
          DO !== TO && (TO && SO.get(TO) === MO && SO.delete(TO), HO.current = DO, DO && SO.set(DO, MO))
        })), (0, TO.useEffect)((() => () => {
          const OO = HO.current;
          OO && SO.get(OO) === MO && SO.delete(OO), HO.current = null
        }), [])
      }
  },
  12715: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      d: () => kO,
      e: () => uO
    });
    MO(18);
    var TO = MO(2593),
      SO = MO(1873),
      HO = MO(1856);
    const IO = OO => {
        var DO, MO;
        return (0, HO.m)() && null !== (DO = null === (MO = (0, SO.d)()) || void 0 === MO ? void 0 : MO.getGlyphForNoaAction(OO)) && void 0 !== DO ? DO : null
      },
      uO = "controllerGlyph:",
      kO = OO => OO.startsWith(uO);
    HO.d, TO.h, TO.d
  },
  11970: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      d: () => kO,
      h: () => HO
    });
    const TO = (OO, DO) => {
        var MO, TO;
        return null !== (MO = OO && (null === (TO = Object.getOwnPropertyDescriptor(OO, DO)) || void 0 === TO ? void 0 : TO.get)) && void 0 !== MO ? MO : null
      },
      SO = OO => {
        const DO = OO.vendorName;
        return "string" === typeof DO ? DO : void 0
      },
      HO = OO => {
        const DO = OO;
        return {
          index: DO.index,
          id: DO.id,
          connected: DO.connected,
          mapping: DO.mapping,
          buttons: Array.from(DO.buttons, (OO => ({
            pressed: OO.pressed,
            value: OO.value
          }))),
          axes: Array.from(DO.axes),
          vendorName: SO(OO)
        }
      },
      IO = ((OO, DO) => {
        const MO = TO(OO, "index"),
          HO = TO(OO, "id"),
          IO = TO(OO, "connected"),
          uO = TO(OO, "mapping"),
          kO = TO(OO, "buttons"),
          aO = TO(OO, "axes"),
          QO = TO(DO, "pressed"),
          LO = TO(DO, "value");
        return MO && HO && IO && uO && kO && aO && QO && LO ? OO => {
          const DO = kO.call(OO),
            TO = aO.call(OO),
            gO = {
              index: Number(MO.call(OO)),
              id: String(HO.call(OO)),
              connected: !0 === IO.call(OO),
              mapping: String(uO.call(OO)),
              buttons: [],
              axes: [],
              vendorName: SO(OO)
            };
          for (let MO = 0; MO < DO.length; MO++) gO.buttons.push({
            pressed: !0 === QO.call(DO[MO]),
            value: Number(LO.call(DO[MO]))
          });
          for (let MO = 0; MO < TO.length; MO++) gO.axes.push(Number(TO[MO]));
          return gO
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      uO = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      kO = () => uO ? uO.call(navigator) : []
  },
  11962: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      f: () => TO,
      j: () => HO,
      m: () => SO
    });
    const TO = {
        min: .1,
        max: .3
      },
      SO = 1e3,
      HO = 100;
    class IO {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(OO, DO) {
        const MO = null === this.lastMs ? 0 : Math.min(Math.max(0, DO - this.lastMs), HO);
        this.lastMs = DO;
        const IO = Math.hypot(OO.x, OO.y);
        if (IO >= TO.max) return this.anchor = null, void(this.returning = !0);
        IO >= TO.min || (this.returning = !1);
        const uO = this.anchor;
        if (!uO || Math.hypot(OO.x - uO.x, OO.y - uO.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: OO.x,
          y: OO.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += MO, this.steadyMs < SO) return;
        const kO = Math.max(IO, Math.hypot(uO.x, uO.y));
        kO < TO.min ? this.deadzone = 0 : this.returning && (this.deadzone = kO + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(OO) {
        return Math.hypot(OO.x, OO.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : OO
      }
    }
  },
  11974: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO
    });
    const TO = OO => ({
        pressed: OO,
        value: OO ? 1 : 0
      }),
      SO = OO => {
        const DO = DO => {
            var MO;
            return null !== (MO = OO.buttons[DO]) && void 0 !== MO ? MO : TO(!1)
          },
          MO = DO => {
            var MO;
            return null !== (MO = OO.axes[DO]) && void 0 !== MO ? MO : 0
          },
          SO = OO.axes.length > 9,
          HO = SO ? (OO => {
            const DO = 0 !== OO;
            return {
              up: DO && (OO >= -1 && OO < -.7 || OO >= .95 && OO <= 1),
              right: DO && OO >= -.75 && OO < -.1,
              down: DO && OO >= -.2 && OO < .45,
              left: DO && OO >= .4 && OO <= 1
            }
          })(MO(9)) : {
            up: MO(5) < -.5,
            down: MO(5) > .5,
            left: MO(4) < -.5,
            right: MO(4) > .5
          };
        return {
          ...OO,
          mapping: "standard",
          buttons: [DO(1), DO(2), DO(0), DO(3), DO(4), DO(5), DO(6), DO(7), DO(8), DO(9), DO(10), DO(11), TO(HO.up), TO(HO.down), TO(HO.left), TO(HO.right), DO(12)],
          axes: [MO(0), MO(1), MO(2), MO(SO ? 5 : 3)]
        }
      }
  },
  12540: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => SO
    });
    let TO = null;
    const SO = function(OO) {
        const DO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return TO = DO, () => {
          TO === DO && (TO = null)
        }
      },
      HO = () => {
        var OO;
        return null !== (OO = TO) && void 0 !== OO && OO.canCycle() ? TO.cycle : null
      }
  },
  12667: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      g: () => IO,
      i: () => HO,
      m: () => TO,
      n: () => uO,
      r: () => aO,
      t: () => QO
    });
    const TO = "controllerActionWheelOpen",
      SO = "controllerActionWheelAim",
      HO = "controllerActionWheelCommit",
      IO = "controllerActionWheelClose",
      uO = "controllerActionWheelPick";
    let kO = !1;
    const aO = () => kO,
      QO = OO => {
        kO = OO
      }
  },
  12658: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      c: () => SO
    });
    let TO = 0;
    const SO = () => {
        TO++
      },
      HO = () => TO
  },
  12536: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      g: () => SO,
      k: () => IO,
      m: () => HO,
      o: () => TO,
      p: () => aO
    });
    const TO = "controllerQuickChatWheelOpen",
      SO = "controllerQuickChatWheelAim",
      HO = "controllerQuickChatWheelCommit",
      IO = "controllerQuickChatWheelClose";
    let uO = !1;
    const kO = () => uO,
      aO = OO => {
        uO = OO
      }
  },
  12691: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => wO,
      E: () => EO,
      F: () => yO,
      J: () => zO,
      b: () => xO,
      c: () => PO,
      g: () => CO,
      k: () => NO,
      l: () => XO,
      p: () => YO,
      r: () => fO,
      v: () => sO,
      y: () => pO
    });
    var TO = MO(18),
      SO = MO(12694),
      HO = MO(12702),
      IO = MO(1687);
    const uO = 40;
    let kO = !1,
      aO = null,
      QO = null,
      LO = 0;

    function gO() {
      let OO = 0;
      return DO => {
        OO >= uO || (OO++, (0, IO.f)("frame", `${DO} at ${(0,HO.d)(performance.now())} ms${OO===uO?" (last of these lines)":""}`))
      }
    }

    function zO() {
      if (LO = 0, kO) return;
      kO = !0, document.hidden && (aO = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (aO = performance.now(), QO = null) : QO = performance.now()
      }));
      const OO = gO();
      TO.k.subscribe("cameraZoomSet", (DO => {
        0 === LO && DO > 0 ? OO(`zoom left first person (to ${DO.toFixed(1)})`) : LO > 0 && 0 === DO && OO("zoom back to first person"), LO = DO
      }));
      const DO = gO(),
        MO = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [SO, HO] of Object.entries(MO)) TO.k.subscribe(SO, (() => {
        DO(`emote wheel asked for (${HO})`)
      }))
    }

    function EO(OO, DO, MO) {
      (0, IO.k)("frame") && (0, IO.f)("frame", `${OO} prewarm ${DO} after ${Math.round(MO)} ms, at ${(0,HO.d)(performance.now())} ms`)
    }

    function PO(OO, DO) {
      (0, IO.k)("frame") && (0, IO.f)("frame", `chat effect prewarm scope ${OO}, worn in the room: [${DO.join(", ")}], at ${(0,HO.d)(performance.now())} ms`)
    }

    function xO(OO, DO, MO) {
      if ((0, IO.k)("frame")) {
        const TO = "menu" === MO ? "for the menu's tiles" : "for a player present";
        (0, IO.f)("frame", `chat effect prewarm drew ${OO} ${TO} after ${Math.round(DO)} ms, at ${(0,HO.d)(performance.now())} ms`)
      }
    }

    function XO(OO, DO, MO) {
      (0, IO.k)("frame") && (0, IO.f)("frame", `emote wheel drawn closed (opacity ${MO}) ${OO} after ${Math.round(DO)} ms, at ${(0,HO.d)(performance.now())} ms`)
    }

    function pO(OO, DO, MO) {
      (0, IO.k)("frame") && (0, IO.f)("frame", `join wait prewarm ${OO} ${DO} after ${Math.round(MO)} ms, at ${(0,HO.d)(performance.now())} ms`)
    }

    function wO(OO) {
      (0, IO.k)("frame") && (0, IO.f)("frame", `join wait prewarm off (${OO}), at ${(0,HO.d)(performance.now())} ms`)
    }

    function CO() {
      (0, IO.k)("frame") && (0, IO.f)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,HO.d)(performance.now())} ms`)
    }
    const ZO = 1e3,
      KO = 5e3,
      UO = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function sO(OO) {
      var DO;
      UO.watching && (UO.frames++, UO.longestMs = Math.max(UO.longestMs, OO), null !== (DO = jO) && void 0 !== DO && DO.tailOver && WO())
    }
    let AO = "unknown",
      RO = null,
      jO = null,
      eO = 0;

    function yO(OO) {
      AO = OO
    }

    function iO(OO) {
      return OO.join(",")
    }

    function YO(OO, DO) {
      RO = {
        atMs: performance.now(),
        by: OO,
        slots: iO(DO)
      }
    }

    function WO() {
      var OO;
      const DO = jO;
      if (null === DO) return;
      jO = null, null !== DO.timer && clearTimeout(DO.timer);
      const {
        longestMs: MO,
        frames: TO
      } = UO;
      UO.watching = !1;
      const SO = performance.now(),
        kO = null !== (OO = DO.closedMs) && void 0 !== OO ? OO : SO,
        aO = `to ${Math.round(SO-kO)} ms after its close ${Math.round(kO-DO.openedMs)} ms in`,
        QO = 0 === TO ? "no drawn frames counted" : `longest frame ${(0,HO.d)(MO)} ms of ${TO}`;
      eO++, (0, IO.f)("frame", `${DO.text}; ${QO} ${aO}${eO===uO?" (last of these lines)":""}`)
    }

    function fO(OO, DO, MO) {
      if (null !== jO && null === jO.closedMs) return;
      if (WO(), !(0, IO.k)("frame") || eO >= uO) return;
      const TO = performance.now(),
        kO = (0, SO.c)(),
        LO = [`emote wheel opened (${OO}) at ${(0,HO.d)(TO)} ms`];
      null === RO ? LO.push("never drawn before", null === kO ? "no render loss" : "a render loss before") : LO.push(`last drawn ${Math.round(TO-RO.atMs)} ms before (${RO.by})`, RO.slots === iO(DO) ? "slots same" : "slots changed", null !== kO && kO >= RO.atMs ? "a render loss since" : "no render loss since"), LO.push(MO ? "face drawn afresh" : "face same", function(OO) {
        return null === aO ? "page not hidden since the frame topic started" : null === QO ? `page hidden ${Math.round(OO-aO)} ms before, not shown since` : `page last hidden ${Math.round(OO-aO)} ms before (for ${Math.round(QO-aO)} ms)`
      }(TO), `backend ${AO}`), jO = {
        openedMs: TO,
        closedMs: null,
        tailOver: !1,
        text: LO.join(", "),
        timer: null
      }, UO.longestMs = 0, UO.frames = 0, UO.watching = !0
    }

    function NO(OO) {
      YO("open", OO);
      const DO = jO;
      null !== DO && null === DO.closedMs && (DO.closedMs = performance.now(), DO.timer = setTimeout((() => {
        DO.tailOver = !0, DO.timer = setTimeout(WO, KO)
      }), ZO))
    }
  },
  12677: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => EO
    });
    var TO = MO(1609),
      SO = MO(2345),
      HO = MO(11970),
      IO = MO(1879),
      uO = MO(11962),
      kO = MO(1894),
      aO = MO(11974);
    const QO = 2e3,
      LO = 300,
      gO = .25,
      zO = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function EO() {
      let OO = performance.now();
      const DO = function(OO) {
          const DO = new Map,
            MO = (MO, TO, SO) => {
              var HO;
              if ("standard" === MO.mapping) return MO.axes.slice(0, 4);
              if (!(0, IO.b)(MO, OO)) return [];
              const kO = `${TO}:${MO.id}`,
                aO = null !== (HO = DO.get(kO)) && void 0 !== HO ? HO : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return DO.set(kO, aO), MO.axes.slice(0, 4).map(((OO, DO) => {
                if (!aO.counts[DO]) {
                  var MO;
                  const TO = Math.abs(OO) <= gO ? null !== (MO = aO.sinceMs[DO]) && void 0 !== MO ? MO : SO : null;
                  aO.sinceMs[DO] = TO, aO.counts[DO] = null !== TO && SO - TO >= uO.m
                }
                return aO.counts[DO] ? OO : 0
              }))
            };
          return () => function(OO) {
            let DO = [];
            try {
              DO = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const MO = performance.now();
            for (const [TO, SO] of Array.from(DO).entries()) {
              if (!SO) continue;
              const DO = (0, HO.h)(SO),
                IO = (0, kO.g)(DO) ? (0, aO.d)(DO) : DO,
                uO = OO(IO, TO, MO);
              if (IO.buttons.some((OO => OO.pressed)) || uO.some((OO => Math.abs(OO) > gO))) return !0
            }
            return !1
          }(MO)
        }((0, IO.f)()),
        MO = new Set,
        EO = new Set,
        PO = DO => {
          OO = performance.now(), DO instanceof KeyboardEvent ? "keyup" === DO.type ? ("Meta" === DO.key && MO.clear(), MO.delete(DO.code)) : DO.metaKey || MO.add(DO.code) : "pointerdown" === DO.type ? EO.add(DO.pointerId) : "pointerup" !== DO.type && "pointercancel" !== DO.type || EO.delete(DO.pointerId)
        },
        xO = () => {
          MO.clear(), EO.clear()
        };
      for (const TO of zO) window.addEventListener(TO, PO, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", xO), {
        pollMsUntilIdle: () => {
          const HO = performance.now();
          return (MO.size > 0 || EO.size > 0 || "visible" !== document.visibilityState || (0, SO.d)(document.activeElement) || DO()) && (OO = HO), Math.max(0, OO + ((0, TO.k)() ? LO : QO) - HO)
        },
        stop: () => {
          for (const OO of zO) window.removeEventListener(OO, PO, {
            capture: !0
          });
          window.removeEventListener("blur", xO)
        }
      }
    }
  },
  12608: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(12615),
      SO = MO(675),
      HO = MO(761);

    function IO(OO) {
      var DO, MO;
      if ((0, SO.B)(OO)) return !0;
      const IO = null !== (DO = null === (MO = HO.siteUsedData[HO.siteUsed]) || void 0 === MO ? void 0 : MO.adConfig.showRewardedAds) && void 0 !== DO && DO;
      for (const SO in OO) {
        const DO = OO[SO];
        if (null !== DO && void 0 !== DO && DO.items)
          for (const OO in DO.items)
            if ((0, TO.m)(DO.items[OO], IO)) return !1
      }
      return !0
    }
  },
  12711: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);