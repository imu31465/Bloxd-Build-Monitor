export const id = 200;
export const ids = [200];
export const modules = {
  11675: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => DO,
      i: () => wO,
      l: () => bO,
      m: () => gO,
      q: () => tO,
      u: () => VO
    });
    EO(58);
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(709),
      nO = EO(3088),
      dO = EO(1358),
      BO = EO(4684),
      HO = EO(11680),
      QO = EO(1265);

    function hO(OO) {
      return (0, HO.y)(OO, zO.k, HO.i, HO.j, HO.l)
    }

    function VO(OO) {
      const yO = [];
      for (let kO = 0; kO < zO.k; kO++) {
        var EO;
        yO.push(null !== (EO = OO[kO]) && void 0 !== EO ? EO : null)
      }
      return yO
    }

    function tO(OO) {
      return OO.findIndex((OO => null !== OO))
    }

    function gO(OO) {
      let {
        closed: yO,
        closedDrawing: EO,
        closedHighlight: kO,
        pad: zO = !1
      } = OO;
      return LO()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: zO,
        EmoteWheelOverlayClosed: yO,
        EmoteWheelOverlayClosedDrawing: yO && EO,
        EmoteWheelOverlayClosedHighlight: yO && kO
      })
    }

    function wO(OO) {
      return OO.flatMap((OO => {
        const yO = null !== OO ? (0, BO.f)("emote", OO) : null;
        return null !== yO ? [yO] : []
      }))
    }

    function bO(OO, yO, EO) {
      const kO = null !== yO ? OO[yO] : null;
      return null !== kO ? (0, nO.i)(kO).displayName : EO("emotes:pickEmote")
    }

    function DO(OO) {
      let {
        slots: yO,
        highlightedSlotIdx: EO,
        centreLabel: kO,
        onSelect: VO
      } = OO;
      const {
        t: tO
      } = (0, dO.B)();
      return (0, QO.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * HO.u + "rem",
          height: 2 * HO.u + "rem"
        },
        children: [(0, QO.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${HO.p} ${HO.p}`,
          children: [yO.map(((OO, yO) => (0, QO.jsx)("path", {
            d: hO(yO),
            className: LO()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: yO === EO,
              EmoteWheelWedgeDisabled: null === OO
            }),
            onClick: yO => {
              yO.stopPropagation(), null !== OO && (null === VO || void 0 === VO || VO(OO))
            },
            "aria-label": null !== OO ? (0, nO.i)(OO).displayName : tO("emotes:emptySlot")
          }, yO))), (0, QO.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: HO.i,
            cy: HO.i,
            r: HO.l
          }), (0, QO.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: HO.i,
            cy: HO.i,
            r: HO.j
          }), null !== EO && (0, QO.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: hO(EO)
          })]
        }), yO.map(((OO, yO) => {
          const kO = (0, HO.C)(yO, zO.k),
            nO = HO.e * Math.cos(kO),
            dO = HO.e * Math.sin(kO);
          return (0, QO.jsx)("div", {
            className: LO()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: yO === EO,
              EmoteWheelSlotIconDisabled: null === OO
            }),
            style: {
              left: `calc(50% + ${nO}rem)`,
              top: `calc(50% + ${dO}rem)`,
              backgroundImage: null !== OO ? `url(${(0,BO.f)("emote",OO)})` : void 0
            },
            "aria-hidden": !0
          }, yO)
        })), (0, QO.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: kO
        })]
      })
    }
  },
  11673: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => mO,
      d: () => vO,
      h: () => JO
    });
    var kO = EO(58),
      LO = EO(6496),
      zO = EO(1284),
      nO = EO(1759),
      dO = EO(24),
      BO = EO(5927),
      HO = EO(3088),
      QO = EO(709),
      hO = EO(2436),
      VO = EO(2498),
      tO = EO(1358),
      gO = EO(21),
      wO = EO(1962),
      bO = EO(11675),
      DO = EO(11683),
      UO = EO(11680),
      RO = EO(11685),
      KO = EO(11582),
      cO = EO(11694),
      FO = EO(4288),
      fO = EO(11701),
      GO = (EO(11729), EO(1265));
    let ZO = null;

    function vO() {
      return null !== ZO
    }

    function JO() {
      return "pad" === ZO
    }

    function pO() {
      return "inGame" === gO.e.get("gameState") && !(0, wO.o)()
    }
    const mO = (0, kO.memo)((function() {
      const {
        t: OO
      } = (0, tO.B)(), {
        userContext: yO
      } = (0, zO.d)(), [EO, gO] = (0, kO.useState)(null), [JO, mO] = (0, kO.useState)(null), jO = (0, kO.useRef)(null), sO = (0, kO.useCallback)((OO => {
        jO.current = OO, mO(OO)
      }), []), oO = (0, kO.useRef)(0), iO = (0, kO.useRef)(null), lO = (0, kO.useRef)({
        x: 0,
        y: 0
      }), TO = (0, kO.useRef)(null), [uO, qO] = (0, kO.useState)(0), xO = (0, kO.useMemo)((() => {
        const OO = (0, FO.u)(yO);
        return (0, bO.u)(OO)
      }), [yO, uO, yO.getOwnedCosmeticPacks(), yO.dailyDrop]), {
        keptInPlace: NO,
        closedDrawing: IO,
        closedHighlightSlotIdx: YO,
        faceKey: XO,
        noteOpen: aO,
        noteClose: CO
      } = (0, fO.h)(xO, vO);
      (0, VO.c)("cosmeticsUpdated", (OO => {
        OO.some((OO => OO.local && "emote" === OO.nk)) && qO((OO => OO + 1))
      }));
      const PO = (0, kO.useRef)(!1),
        rO = (0, kO.useCallback)((function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === OO && (0, RO.i)(), PO.current = yO, aO(OO), lO.current = {
            x: 0,
            y: 0
          }, sO(null), gO(OO)
        }), [sO, aO]),
        WO = (0, kO.useCallback)((() => {
          CO(), gO(null), sO(null), lO.current = {
            x: 0,
            y: 0
          }
        }), [sO, CO]),
        AO = (0, kO.useCallback)((OO => {
          if (Date.now() < oO.current) return;
          const yO = (0, HO.i)(OO),
            EO = !!yO.holdUntilMove,
            kO = EO ? 600 : Math.ceil(1e3 * yO.animation.animation_length / HO.e) + 200;
          oO.current = Date.now() + kO, iO.current = OO, hO.gameBridge.send("playEmote", OO), hO.gameBridge.send("applyTemporaryThirdPerson", EO ? {} : {
            durationMs: kO
          })
        }), []);
      (0, nO.g)("requestToggleEmoteWheel", (() => {
        null === EO ? pO() && rO("click") : WO()
      })), (0, nO.g)("requestEmoteWheelHoldOpen", (() => {
        null === EO && pO() && rO((0, DO.d)() ? "hold" : "click")
      })), (0, nO.g)("requestEmoteWheelPadOpen", (OO => {
        null !== EO || !pO() || (0, KO.b)() || (0, cO.u)() || rO("pad", OO)
      })), (0, nO.g)("requestEmoteRepeatLast", (() => {
        if (null !== EO || !pO() || (0, KO.b)() || (0, cO.u)()) return;
        const OO = iO.current;
        null !== OO && xO.includes(OO) ? AO(OO) : rO("pad", !0)
      }));
      const eO = () => {
        const OO = jO.current,
          yO = null !== OO ? xO[OO] : null;
        null !== yO && "pad" === EO && Date.now() < oO.current || (WO(), null !== yO && AO(yO))
      };
      (0, nO.g)("emoteWheelPadAim", (OO => {
        if ("pad" !== EO) return;
        const yO = (0, UO.H)(OO, QO.k, jO.current);
        sO(null !== yO && null !== xO[yO] ? yO : null)
      })), (0, nO.g)("requestEmoteWheelPadCommit", (OO => {
        "pad" !== EO || OO && PO.current || eO()
      })), (0, nO.g)("appManagerUpdated|activeInputDevice", (OO => {
        null !== EO && "pad" === EO !== ("gamepad" === OO) && WO()
      })), (0, kO.useLayoutEffect)((() => (ZO = EO, (0, BO.r)("emoteWheel", "pad" === EO), dO.l.Bh(BO.m), () => {
        ZO = null, (0, BO.r)("emoteWheel", !1), dO.l.Bh(BO.m)
      })), [EO]), (0, nO.g)("requestEmoteWheelHoldRelease", (() => {
        "hold" === EO && eO()
      })), (0, nO.g)("requestEmoteWheelClose", (() => {
        null !== EO && WO()
      })), (0, nO.g)("appManagerUpdated|gameState", (OO => {
        "inGame" !== OO && WO()
      })), (0, nO.g)("appManagerUpdated|menuStack", (() => {
        (0, wO.o)() && WO()
      })), (0, nO.g)("pointerLockUpdate", (OO => {
        OO || "hold" !== EO || WO()
      })), (0, kO.useEffect)((() => {
        if (null === EO) return;
        const OO = OO => {
          "Escape" === OO.key && (OO.stopImmediatePropagation(), OO.preventDefault(), WO())
        };
        return document.addEventListener("keydown", OO, !0), () => {
          document.removeEventListener("keydown", OO, !0)
        }
      }), [EO, WO]), (0, LO.b)(!0, "click" === EO, "EmoteWheelOverlay"), (0, kO.useEffect)((() => {
        if ("hold" === EO) return hO.gameBridge.send("holdEmoteWheel", !0), () => {
          hO.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [EO]), (0, kO.useEffect)((() => {
        if ("hold" !== EO) return;
        const OO = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          yO = UO.u * OO,
          kO = UO.r * OO,
          LO = OO => {
            let EO = lO.current.x + OO.movementX,
              LO = lO.current.y + OO.movementY;
            const zO = Math.hypot(EO, LO);
            if (zO > yO) {
              const OO = yO / zO;
              EO *= OO, LO *= OO
            }
            lO.current = {
              x: EO,
              y: LO
            }, sO(function(OO, yO, EO, kO) {
              if (Math.hypot(OO, yO) < EO) return null;
              const LO = (0, UO.A)(OO, yO, QO.k);
              return null === kO[LO] ? null : LO
            }(EO, LO, kO, xO))
          };
        return document.addEventListener("mousemove", LO), () => {
          document.removeEventListener("mousemove", LO)
        }
      }), [EO, xO, sO]);
      const SO = null === EO,
        MO = !SO || NO;
      if ((0, kO.useLayoutEffect)((() => {
          var OO;
          null === (OO = TO.current) || void 0 === OO || OO.toggleAttribute("inert", SO)
        }), [SO, MO]), !MO) return null;
      const Oy = SO ? YO : "hold" === EO || "pad" === EO ? JO : null,
        yy = (0, bO.l)(xO, SO ? YO : JO, OO);
      return (0, GO.jsx)("div", {
        ref: TO,
        className: (0, bO.m)({
          closed: SO,
          closedDrawing: IO,
          closedHighlight: null !== YO,
          pad: "pad" === EO
        }),
        "aria-hidden": !!SO || void 0,
        onMouseDown: SO ? void 0 : OO => {
          OO.target === OO.currentTarget && WO()
        },
        children: (0, GO.jsx)(bO.e, {
          slots: xO,
          highlightedSlotIdx: Oy,
          centreLabel: yy,
          onSelect: SO ? void 0 : OO => {
            WO(), AO(OO)
          }
        }, XO)
      })
    }))
  },
  11625: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      e: () => zO
    });
    var kO = EO(2411);
    const LO = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      zO = OO => "string" === typeof OO.icon && "" !== OO.icon && "string" === typeof OO.keycode && LO.test(OO.keycode),
      nO = OO => "Space" === OO ? "_" : kO.i[OO]
  },
  11683: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(21);

    function LO() {
      return !kO.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11716: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => hO,
      g: () => wO,
      j: () => gO,
      n: () => RO,
      r: () => bO,
      u: () => UO,
      x: () => DO
    });
    var kO = EO(58),
      LO = EO(4085),
      zO = EO(24),
      nO = EO(21),
      dO = EO(11718),
      BO = EO(11707),
      HO = EO(834),
      QO = EO(4652);
    const hO = 2e3,
      VO = 2,
      tO = 8;

    function gO(OO, yO) {
      let {
        lowPriority: EO = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kO = OO.map((OO => {
        const yO = new Image;
        return EO && (yO.fetchPriority = "low"), yO.src = OO, yO.decode().catch((() => {}))
      }));
      return new Promise((OO => {
        const EO = setTimeout((() => {
          OO("timed out")
        }), yO);
        Promise.all(kO).then((() => {
          clearTimeout(EO), OO("decoded")
        }))
      }))
    }

    function wO(OO) {
      let yO = 0,
        EO = 0;
      const kO = () => {
        yO++, yO > VO ? OO() : EO = requestAnimationFrame(kO)
      };
      return EO = requestAnimationFrame(kO), () => {
        cancelAnimationFrame(EO)
      }
    }

    function bO(OO) {
      let yO = () => {};
      const EO = () => {
        yO = (0, HO.b)((yO => {
          yO.timeRemaining() < tO ? EO() : OO()
        }))
      };
      return EO(), () => {
        yO()
      }
    }

    function DO(OO, yO) {
      let EO = () => {},
        kO = null;
      const LO = () => {
        EO = OO((() => {
          const OO = (0, QO.e)();
          null !== OO ? (kO = OO, yO(OO)) : EO = (0, QO.s)(LO)
        }))
      };
      return LO(), () => {
        var OO;
        EO(), null === (OO = kO) || void 0 === OO || OO()
      }
    }

    function UO(OO, yO) {
      return DO((yO => function(OO, yO) {
        let EO, kO = !1,
          LO = () => {};
        const zO = () => {
          if (kO) return;
          const nO = OO.pollMsUntilIdle();
          nO > 0 ? EO = setTimeout(zO, nO) : LO = (0, HO.b)((EO => {
            kO || (EO.timeRemaining() < tO || OO.pollMsUntilIdle() > 0 ? zO() : yO())
          }))
        };
        return zO(), () => {
          kO = !0, clearTimeout(EO), LO()
        }
      }(OO, yO)), yO)
    }

    function RO(OO, yO) {
      let {
        drawsOnShow: EO = !1,
        keepsWatching: HO = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const QO = EO || HO,
        hO = (0, LO.l)(),
        [VO, tO] = (0, kO.useState)((() => hO.shown || !QO && nO.e.get("isAppSkipped"))),
        [gO, bO] = (0, kO.useState)(!1);
      return (0, kO.useEffect)((() => {
        if (VO) return;
        let EO, kO = !1,
          LO = () => {},
          gO = performance.now(),
          DO = () => {},
          RO = !QO,
          KO = null,
          cO = null,
          FO = !1,
          fO = null,
          GO = () => {};
        const ZO = () => {
            var OO;
            GO(), null === (OO = fO) || void 0 === OO || OO.stop(), fO = null
          },
          vO = yO => {
            kO || (kO = !0, ZO(), tO(!0), (0, dO.B)(OO, yO, performance.now() - gO))
          },
          JO = QO ? () => {} : hO.whenShown((() => {
            vO("cut short as the in-game UI showed")
          })),
          pO = zO.l.subscribe("appManagerUpdated|isAppSkipped", (yO => {
            if (yO && RO && HO && null !== cO) EO = cO, RO = !1, FO = !0, LO(), LO = () => {}, ZO(), GO = () => {}, bO(!0), KO = EO, (0, dO.B)(OO, "paused by a full-screen prompt", performance.now() - gO);
            else if (yO && RO) vO("cut short by a full-screen prompt");
            else if (!yO && null !== KO) {
              const OO = KO;
              KO = null, OO()
            }
            var EO
          }));
        return RO && nO.e.get("isAppSkipped") && vO("cut short by a full-screen prompt"), kO || yO({
          over: () => kO,
          paused: () => FO,
          afterFrames: OO => {
            FO || (LO = wO((() => {
              kO || FO || OO()
            })))
          },
          whenShown: OO => {
            const yO = () => {
              kO || (RO = !0, FO ? (FO = !1, OO(), bO(!1)) : (gO = performance.now(), OO()))
            };
            HO && (cO = yO), DO = hO.whenShown((() => {
              nO.e.get("isAppSkipped") ? KO = yO : yO()
            }))
          },
          whenIdle: OO => {
            FO || (GO = UO(fO ??= (0, BO.c)(), (yO => {
              kO || FO ? yO() : OO(yO)
            })))
          },
          after: (OO, yO) => {
            EO = setTimeout((() => {
              kO || yO()
            }), OO)
          },
          finish: vO
        }), () => {
          kO = !0, clearTimeout(EO), LO(), ZO(), JO(), DO(), zO.l.unsubscribe(pO)
        }
      }), []), !VO && !gO
    }
  },
  11680: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => hO,
      C: () => QO,
      E: () => VO,
      H: () => tO,
      e: () => zO,
      i: () => dO,
      j: () => HO,
      l: () => BO,
      p: () => nO,
      r: () => LO,
      u: () => kO,
      y: () => gO
    });
    const kO = 14,
      LO = 6,
      zO = (kO + LO) / 2,
      nO = 200,
      dO = nO / 2,
      BO = nO / 2 - 1,
      HO = LO / kO * (nO / 2),
      QO = (OO, yO) => -Math.PI / 2 + 2 * OO * Math.PI / yO,
      hO = (OO, yO, EO) => {
        const kO = 2 * Math.PI / EO;
        return (Math.round((Math.atan2(yO, OO) + Math.PI / 2) / kO) % EO + EO) % EO
      },
      VO = .5,
      tO = (OO, yO, EO) => Math.hypot(OO.x, OO.y) < VO ? EO : hO(OO.x, OO.y, yO),
      gO = (OO, yO, EO, kO, LO) => {
        const zO = Math.PI / yO,
          nO = QO(OO, yO),
          dO = nO - zO,
          BO = nO + zO,
          HO = (OO, yO) => `${EO+OO*Math.cos(yO)} ${EO+OO*Math.sin(yO)}`;
        return [`M ${HO(kO,dO)}`, `L ${HO(LO,dO)}`, `A ${LO} ${LO} 0 0 1 ${HO(LO,BO)}`, `L ${HO(kO,BO)}`, `A ${kO} ${kO} 0 0 0 ${HO(kO,dO)}`, "Z"].join(" ")
      }
  },
  11701: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => hO,
      g: () => tO,
      h: () => gO
    });
    var kO = EO(58),
      LO = EO(21),
      zO = EO(11707),
      nO = EO(11716),
      dO = EO(4652),
      BO = EO(11675),
      HO = EO(11718),
      QO = EO(1527);
    const hO = 150,
      VO = 1e3;

    function tO() {
      const OO = (0, QO.m)("wheelClosedDraw");
      return "zero" === OO || "off" === OO ? OO : "nearZero"
    }

    function gO(OO, yO) {
      const [EO, QO] = (0, kO.useState)(!1), [gO, wO] = (0, kO.useState)(!1), [bO, DO] = (0, kO.useState)(null), [UO, RO] = (0, kO.useState)(0), KO = (0, kO.useRef)(null), cO = (0, kO.useRef)(OO);
      cO.current = OO;
      const FO = (0, kO.useRef)(yO);
      FO.current = yO;
      const fO = (0, kO.useRef)(!1),
        GO = (0, kO.useCallback)((() => {
          fO.current && (fO.current = !1, (0, HO.k)(cO.current))
        }), []);
      (0, kO.useEffect)((() => GO), [GO]);
      const ZO = (0, kO.useCallback)((OO => {
        const yO = KO.current;
        fO.current = !0, (0, HO.q)(OO, cO.current, null !== yO), null !== yO && (yO(), RO((OO => OO + 1))), QO(!0)
      }), []);
      return (0, kO.useEffect)((() => {
        const OO = tO();
        if ("off" === OO) return void(0, HO.j)();
        const yO = "nearZero" === OO,
          EO = yO ? "closed draw" : "closed raster at opacity 0",
          kO = (0, zO.c)(),
          gO = performance.now();
        let bO, UO = !1,
          RO = () => {},
          fO = () => {};
        const GO = () => {
            RO(), fO(), clearTimeout(bO)
          },
          ZO = OO => {
            UO = !0, kO.stop(), (0, HO.l)(OO, performance.now() - gO, yO ? .004 : 0)
          },
          vO = OO => {
            RO = (0, nO.u)(kO, (yO => {
              if (FO.current() || LO.e.get("isAppSkipped")) return yO(), void(bO = setTimeout((() => {
                vO(OO)
              }), VO));
              OO(yO)
            }))
          },
          JO = () => {
            vO((OO => {
              if ((0, dO.m)("emote wheel highlight")) return OO(), void ZO("its highlight drawn in the join's waits");
              const kO = (0, BO.q)(cO.current);
              if (kO < 0) return OO(), void ZO("with no emote to highlight");
              const LO = () => {
                KO.current = null, DO(null), wO(!1)
              };
              KO.current = () => {
                GO(), LO(), JO()
              }, wO(yO), DO(kO);
              const zO = (0, dO.n)("emote wheel highlight");
              fO = (0, nO.g)((() => {
                bO = setTimeout((() => {
                  LO(), (0, HO.m)(EO, cO.current), yO && zO(), OO(), ZO("with its highlight")
                }), hO)
              }))
            }))
          };
        return vO((OO => {
          QO(!0), wO(yO);
          const kO = (0, dO.n)("emote wheel closed");
          fO = (0, nO.g)((() => {
            wO(!1), (0, HO.m)(EO, cO.current), yO && kO(), OO(), (0, dO.m)("emote wheel highlight") ? ZO("its highlight drawn in the join's waits") : (0, nO.j)((0, BO.i)(cO.current), nO.e).then((() => {
              UO || JO()
            }))
          }))
        })), () => {
          UO = !0, GO(), kO.stop(), KO.current = null
        }
      }), []), {
        keptInPlace: EO,
        closedDrawing: gO,
        closedHighlightSlotIdx: bO,
        faceKey: UO,
        noteOpen: ZO,
        noteClose: GO
      }
    }
  },
  11753: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(58),
      LO = EO(11655),
      zO = EO(4082);

    function nO() {
      const OO = (0, zO.k)("shopInfo"),
        [, yO] = (0, kO.useState)((() => (0, LO.c)(OO)));
      return (0, zO.h)("shopInfo", (OO => {
        yO((0, LO.c)(OO))
      })), !(0, LO.c)(OO)
    }
  },
  11616: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      f: () => nO,
      i: () => dO,
      k: () => LO
    });
    var kO = EO(11625);
    const LO = OO => {
        const yO = [];
        OO.holdingGun && yO.push({
          kind: "reload"
        }), OO.touchscreenActionButton && yO.push({
          kind: "touchButton",
          label: OO.touchscreenActionButton
        });
        for (const zO of null !== (EO = null === (LO = OO.customButtons) || void 0 === LO ? void 0 : LO.filter(kO.e)) && void 0 !== EO ? EO : []) {
          var EO, LO;
          yO.push({
            kind: "customButton",
            id: zO.id,
            icon: zO.icon,
            description: zO.description
          })
        }
        return yO
      },
      zO = OO => OO.length >= 2,
      nO = OO => "specialAction" !== OO.kind,
      dO = (OO, yO) => {
        if (null === OO || null === yO) return OO === yO;
        if (OO.kind !== yO.kind) return !1;
        switch (OO.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return OO.action === yO.action;
          case "customButton":
            return OO.id === yO.id && OO.icon === yO.icon;
          case "touchButton":
            return OO.label === yO.label
        }
      }
  },
  11609: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO,
      h: () => tO,
      l: () => hO,
      n: () => gO
    });
    var kO = EO(58),
      LO = EO(24),
      zO = EO(1759),
      nO = EO(11616),
      dO = EO(11628);
    let BO = null;
    const HO = () => BO,
      QO = OO => {
        (0, nO.i)(BO, OO) || (BO = OO, LO.l.Bh(dO.i, BO))
      },
      hO = () => {
        const [OO, yO] = (0, kO.useState)(HO);
        return (0, zO.g)(dO.i, yO), OO
      };
    let VO = !1;
    const tO = OO => {
        OO !== VO && (VO = OO, LO.l.Bh(dO.l, OO))
      },
      gO = () => {
        const [OO, yO] = (0, kO.useState)(VO);
        return (0, zO.g)(dO.l, yO), OO
      }
  },
  11628: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      i: () => kO,
      l: () => LO,
      n: () => dO,
      p: () => BO,
      r: () => HO,
      v: () => nO
    });
    const kO = "controllerActionHintChanged",
      LO = "controllerActionWheelHintChanged",
      zO = "controllerOpenChat",
      nO = "controllerSneakToggledChanged",
      dO = "controllerAttackLatchedChanged",
      BO = "controllerDropStackHoldChanged",
      HO = "controllerPickBlockHintChanged"
  },
  11552: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      f: () => zO,
      h: () => BO,
      j: () => dO
    });
    var kO = EO(1759),
      LO = EO(1710);
    const zO = "controllerInventoryCursorChanged",
      nO = {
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
      dO = () => {
        var OO, yO;
        return (0, kO.k)(zO, null !== (OO = null === (yO = (0, LO.h)()) || void 0 === yO ? void 0 : yO.getInventoryCursorState()) && void 0 !== OO ? OO : nO)
      },
      BO = () => {
        var OO, yO;
        return null !== (OO = null === (yO = (0, LO.h)()) || void 0 === yO ? void 0 : yO.isPadSteppingSlots()) && void 0 !== OO && OO
      }
  },
  11545: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO,
      g: () => dO,
      i: () => BO,
      j: () => nO,
      n: () => zO,
      o: () => QO,
      s: () => hO
    });
    let kO = null;
    const LO = new Set,
      zO = OO => (kO = OO, () => {
        if (kO === OO) {
          kO = null;
          for (const OO of LO) OO()
        }
      }),
      nO = OO => (LO.add(OO), () => {
        LO.delete(OO)
      }),
      dO = () => kO,
      BO = () => null !== kO;
    let HO = null;
    const QO = OO => {
        HO = OO
      },
      hO = () => {
        const OO = HO;
        return HO = null, OO
      },
      VO = (OO, yO) => {
        var EO, kO;
        return null !== (EO = null !== (kO = OO.find((OO => OO.element === yO))) && void 0 !== kO ? kO : OO.find((OO => OO.element.contains(yO)))) && void 0 !== EO ? EO : null
      }
  },
  11559: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      e: () => nO
    });
    var kO = EO(58);
    const LO = new WeakMap,
      zO = OO => {
        var yO, EO;
        return null !== (yO = null === (EO = LO.get(OO)) || void 0 === EO ? void 0 : EO.current) && void 0 !== yO ? yO : null
      },
      nO = (OO, yO) => {
        const EO = (0, kO.useRef)(yO);
        EO.current = yO;
        const zO = (0, kO.useRef)(null);
        (0, kO.useEffect)((() => {
          const yO = OO.current,
            kO = zO.current;
          yO !== kO && (kO && LO.get(kO) === EO && LO.delete(kO), zO.current = yO, yO && LO.set(yO, EO))
        })), (0, kO.useEffect)((() => () => {
          const OO = zO.current;
          OO && LO.get(OO) === EO && LO.delete(OO), zO.current = null
        }), [])
      }
  },
  11737: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      g: () => BO,
      h: () => dO
    });
    EO(24);
    var kO = EO(2428),
      LO = EO(1710),
      zO = EO(1693);
    const nO = OO => {
        var yO, EO;
        return (0, zO.k)() && null !== (yO = null === (EO = (0, LO.h)()) || void 0 === EO ? void 0 : EO.getGlyphForNoaAction(OO)) && void 0 !== yO ? yO : null
      },
      dO = "controllerGlyph:",
      BO = OO => OO.startsWith(dO);
    zO.b, kO.d, kO.c
  },
  11014: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      i: () => BO,
      l: () => zO
    });
    const kO = (OO, yO) => {
        var EO, kO;
        return null !== (EO = OO && (null === (kO = Object.getOwnPropertyDescriptor(OO, yO)) || void 0 === kO ? void 0 : kO.get)) && void 0 !== EO ? EO : null
      },
      LO = OO => {
        const yO = OO.vendorName;
        return "string" === typeof yO ? yO : void 0
      },
      zO = OO => {
        const yO = OO;
        return {
          index: yO.index,
          id: yO.id,
          connected: yO.connected,
          mapping: yO.mapping,
          buttons: Array.from(yO.buttons, (OO => ({
            pressed: OO.pressed,
            value: OO.value
          }))),
          axes: Array.from(yO.axes),
          vendorName: LO(OO)
        }
      },
      nO = ((OO, yO) => {
        const EO = kO(OO, "index"),
          zO = kO(OO, "id"),
          nO = kO(OO, "connected"),
          dO = kO(OO, "mapping"),
          BO = kO(OO, "buttons"),
          HO = kO(OO, "axes"),
          QO = kO(yO, "pressed"),
          hO = kO(yO, "value");
        return EO && zO && nO && dO && BO && HO && QO && hO ? OO => {
          const yO = BO.call(OO),
            kO = HO.call(OO),
            VO = {
              index: Number(EO.call(OO)),
              id: String(zO.call(OO)),
              connected: !0 === nO.call(OO),
              mapping: String(dO.call(OO)),
              buttons: [],
              axes: [],
              vendorName: LO(OO)
            };
          for (let EO = 0; EO < yO.length; EO++) VO.buttons.push({
            pressed: !0 === QO.call(yO[EO]),
            value: Number(hO.call(yO[EO]))
          });
          for (let EO = 0; EO < kO.length; EO++) VO.axes.push(Number(kO[EO]));
          return VO
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      dO = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      BO = () => dO ? dO.call(navigator) : []
  },
  11020: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO
    });
    const kO = OO => ({
        pressed: OO,
        value: OO ? 1 : 0
      }),
      LO = OO => {
        const yO = yO => {
            var EO;
            return null !== (EO = OO.buttons[yO]) && void 0 !== EO ? EO : kO(!1)
          },
          EO = yO => {
            var EO;
            return null !== (EO = OO.axes[yO]) && void 0 !== EO ? EO : 0
          },
          LO = OO.axes.length > 9,
          zO = LO ? (OO => {
            const yO = 0 !== OO;
            return {
              up: yO && (OO >= -1 && OO < -.7 || OO >= .95 && OO <= 1),
              right: yO && OO >= -.75 && OO < -.1,
              down: yO && OO >= -.2 && OO < .45,
              left: yO && OO >= .4 && OO <= 1
            }
          })(EO(9)) : {
            up: EO(5) < -.5,
            down: EO(5) > .5,
            left: EO(4) < -.5,
            right: EO(4) > .5
          };
        return {
          ...OO,
          mapping: "standard",
          buttons: [yO(1), yO(2), yO(0), yO(3), yO(4), yO(5), yO(6), yO(7), yO(8), yO(9), yO(10), yO(11), kO(zO.up), kO(zO.down), kO(zO.left), kO(zO.right), yO(12)],
          axes: [EO(0), EO(1), EO(2), EO(LO ? 5 : 3)]
        }
      }
  },
  11585: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      f: () => LO
    });
    let kO = null;
    const LO = function(OO) {
        const yO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kO = yO, () => {
          kO === yO && (kO = null)
        }
      },
      zO = () => {
        var OO;
        return null !== (OO = kO) && void 0 !== OO && OO.canCycle() ? kO.cycle : null
      }
  },
  11694: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      e: () => nO,
      i: () => zO,
      m: () => kO,
      q: () => dO,
      u: () => HO,
      v: () => QO
    });
    const kO = "controllerActionWheelOpen",
      LO = "controllerActionWheelAim",
      zO = "controllerActionWheelCommit",
      nO = "controllerActionWheelClose",
      dO = "controllerActionWheelPick";
    let BO = !1;
    const HO = () => BO,
      QO = OO => {
        BO = OO
      }
  },
  11685: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      i: () => LO
    });
    let kO = 0;
    const LO = () => {
        kO++
      },
      zO = () => kO
  },
  11582: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      e: () => LO,
      g: () => nO,
      j: () => zO,
      k: () => kO,
      l: () => HO
    });
    const kO = "controllerQuickChatWheelOpen",
      LO = "controllerQuickChatWheelAim",
      zO = "controllerQuickChatWheelCommit",
      nO = "controllerQuickChatWheelClose";
    let dO = !1;
    const BO = () => dO,
      HO = OO => {
        dO = OO
      }
  },
  11718: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => gO,
      D: () => mO,
      E: () => tO,
      e: () => bO,
      f: () => wO,
      j: () => KO,
      k: () => lO,
      l: () => DO,
      m: () => sO,
      q: () => iO,
      r: () => GO,
      v: () => UO,
      z: () => RO
    });
    var kO = EO(24),
      LO = EO(11721),
      zO = EO(11727),
      nO = EO(1527);
    const dO = 40;
    let BO = !1,
      HO = null,
      QO = null,
      hO = 0;

    function VO() {
      let OO = 0;
      return yO => {
        OO >= dO || (OO++, (0, nO.j)("frame", `${yO} at ${(0,zO.d)(performance.now())} ms${OO===dO?" (last of these lines)":""}`))
      }
    }

    function tO() {
      if (hO = 0, BO) return;
      BO = !0, document.hidden && (HO = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (HO = performance.now(), QO = null) : QO = performance.now()
      }));
      const OO = VO();
      kO.l.subscribe("cameraZoomSet", (yO => {
        0 === hO && yO > 0 ? OO(`zoom left first person (to ${yO.toFixed(1)})`) : hO > 0 && 0 === yO && OO("zoom back to first person"), hO = yO
      }));
      const yO = VO(),
        EO = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [LO, zO] of Object.entries(EO)) kO.l.subscribe(LO, (() => {
        yO(`emote wheel asked for (${zO})`)
      }))
    }

    function gO(OO, yO, EO) {
      (0, nO.n)("frame") && (0, nO.j)("frame", `${OO} prewarm ${yO} after ${Math.round(EO)} ms, at ${(0,zO.d)(performance.now())} ms`)
    }

    function wO(OO, yO) {
      (0, nO.n)("frame") && (0, nO.j)("frame", `chat effect prewarm scope ${OO}, worn in the room: [${yO.join(", ")}], at ${(0,zO.d)(performance.now())} ms`)
    }

    function bO(OO, yO, EO) {
      if ((0, nO.n)("frame")) {
        const kO = "menu" === EO ? "for the menu's tiles" : "for a player present";
        (0, nO.j)("frame", `chat effect prewarm drew ${OO} ${kO} after ${Math.round(yO)} ms, at ${(0,zO.d)(performance.now())} ms`)
      }
    }

    function DO(OO, yO, EO) {
      (0, nO.n)("frame") && (0, nO.j)("frame", `emote wheel drawn closed (opacity ${EO}) ${OO} after ${Math.round(yO)} ms, at ${(0,zO.d)(performance.now())} ms`)
    }

    function UO(OO, yO, EO) {
      (0, nO.n)("frame") && (0, nO.j)("frame", `join wait prewarm ${OO} ${yO} after ${Math.round(EO)} ms, at ${(0,zO.d)(performance.now())} ms`)
    }

    function RO(OO) {
      (0, nO.n)("frame") && (0, nO.j)("frame", `join wait prewarm off (${OO}), at ${(0,zO.d)(performance.now())} ms`)
    }

    function KO() {
      (0, nO.n)("frame") && (0, nO.j)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,zO.d)(performance.now())} ms`)
    }
    const cO = 1e3,
      FO = 5e3,
      fO = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function GO(OO) {
      var yO;
      fO.watching && (fO.frames++, fO.longestMs = Math.max(fO.longestMs, OO), null !== (yO = JO) && void 0 !== yO && yO.tailOver && oO())
    }
    let ZO = "unknown",
      vO = null,
      JO = null,
      pO = 0;

    function mO(OO) {
      ZO = OO
    }

    function jO(OO) {
      return OO.join(",")
    }

    function sO(OO, yO) {
      vO = {
        atMs: performance.now(),
        by: OO,
        slots: jO(yO)
      }
    }

    function oO() {
      var OO;
      const yO = JO;
      if (null === yO) return;
      JO = null, null !== yO.timer && clearTimeout(yO.timer);
      const {
        longestMs: EO,
        frames: kO
      } = fO;
      fO.watching = !1;
      const LO = performance.now(),
        BO = null !== (OO = yO.closedMs) && void 0 !== OO ? OO : LO,
        HO = `to ${Math.round(LO-BO)} ms after its close ${Math.round(BO-yO.openedMs)} ms in`,
        QO = 0 === kO ? "no drawn frames counted" : `longest frame ${(0,zO.d)(EO)} ms of ${kO}`;
      pO++, (0, nO.j)("frame", `${yO.text}; ${QO} ${HO}${pO===dO?" (last of these lines)":""}`)
    }

    function iO(OO, yO, EO) {
      if (null !== JO && null === JO.closedMs) return;
      if (oO(), !(0, nO.n)("frame") || pO >= dO) return;
      const kO = performance.now(),
        BO = (0, LO.e)(),
        hO = [`emote wheel opened (${OO}) at ${(0,zO.d)(kO)} ms`];
      null === vO ? hO.push("never drawn before", null === BO ? "no render loss" : "a render loss before") : hO.push(`last drawn ${Math.round(kO-vO.atMs)} ms before (${vO.by})`, vO.slots === jO(yO) ? "slots same" : "slots changed", null !== BO && BO >= vO.atMs ? "a render loss since" : "no render loss since"), hO.push(EO ? "face drawn afresh" : "face same", function(OO) {
        return null === HO ? "page not hidden since the frame topic started" : null === QO ? `page hidden ${Math.round(OO-HO)} ms before, not shown since` : `page last hidden ${Math.round(OO-HO)} ms before (for ${Math.round(QO-HO)} ms)`
      }(kO), `backend ${ZO}`), JO = {
        openedMs: kO,
        closedMs: null,
        tailOver: !1,
        text: hO.join(", "),
        timer: null
      }, fO.longestMs = 0, fO.frames = 0, fO.watching = !0
    }

    function lO(OO) {
      sO("open", OO);
      const yO = JO;
      null !== yO && null === yO.closedMs && (yO.closedMs = performance.now(), yO.timer = setTimeout((() => {
        yO.tailOver = !0, yO.timer = setTimeout(oO, FO)
      }), cO))
    }
  },
  11707: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO
    });
    var kO = EO(1468),
      LO = EO(2167),
      zO = EO(11014),
      nO = EO(1726),
      dO = EO(11020);
    const BO = 2e3,
      HO = 300,
      QO = .25,
      hO = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function VO() {
      let OO = performance.now();
      const yO = new Set,
        EO = new Set,
        VO = kO => {
          OO = performance.now(), kO instanceof KeyboardEvent ? "keyup" === kO.type ? ("Meta" === kO.key && yO.clear(), yO.delete(kO.code)) : kO.metaKey || yO.add(kO.code) : "pointerdown" === kO.type ? EO.add(kO.pointerId) : "pointerup" !== kO.type && "pointercancel" !== kO.type || EO.delete(kO.pointerId)
        },
        tO = () => {
          yO.clear(), EO.clear()
        };
      for (const kO of hO) window.addEventListener(kO, VO, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", tO), {
        pollMsUntilIdle: () => {
          const hO = performance.now();
          return (yO.size > 0 || EO.size > 0 || "visible" !== document.visibilityState || (0, LO.f)(document.activeElement) || function() {
            let OO = [];
            try {
              OO = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const yO of OO) {
              if (!yO) continue;
              const OO = (0, zO.l)(yO),
                EO = (0, nO.i)(OO) ? (0, dO.b)(OO) : OO,
                kO = "standard" === EO.mapping ? EO.axes.slice(0, 4) : [];
              if (EO.buttons.some((OO => OO.pressed)) || kO.some((OO => Math.abs(OO) > QO))) return !0
            }
            return !1
          }()) && (OO = hO), Math.max(0, OO + ((0, kO.k)() ? HO : BO) - hO)
        },
        stop: () => {
          for (const OO of hO) window.removeEventListener(OO, VO, {
            capture: !0
          });
          window.removeEventListener("blur", tO)
        }
      }
    }
  },
  11655: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(11658),
      LO = EO(692),
      zO = EO(741);

    function nO(OO) {
      var yO, EO;
      if ((0, LO.C)(OO)) return !0;
      const nO = null !== (yO = null === (EO = zO.siteUsedData[zO.siteUsed]) || void 0 === EO ? void 0 : EO.adConfig.showRewardedAds) && void 0 !== yO && yO;
      for (const LO in OO) {
        const yO = OO[LO];
        if (null !== yO && void 0 !== yO && yO.items)
          for (const OO in yO.items)
            if ((0, kO.e)(yO.items[OO], nO)) return !1
      }
      return !0
    }
  },
  11729: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);