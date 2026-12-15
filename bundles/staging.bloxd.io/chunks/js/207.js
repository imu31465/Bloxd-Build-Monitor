export const id = 207;
export const ids = [207];
export const modules = {
  12018: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => GD,
      f: () => hD,
      g: () => rD,
      i: () => yD,
      k: () => eD,
      o: () => tD
    });
    FD(66);
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(757),
      xD = FD(2432),
      dD = FD(1447),
      uD = FD(4801),
      pD = FD(12024),
      zD = FD(1349);

    function jD(DD) {
      return (0, pD.v)(DD, UD.n, pD.f, pD.i, pD.l)
    }

    function tD(DD) {
      const JD = [];
      for (let kD = 0; kD < UD.n; kD++) {
        var FD;
        JD.push(null !== (FD = DD[kD]) && void 0 !== FD ? FD : null)
      }
      return JD
    }

    function eD(DD) {
      return DD.findIndex((DD => null !== DD))
    }

    function yD(DD) {
      let {
        closed: JD,
        closedDrawing: FD,
        closedHighlight: kD,
        pad: UD = !1
      } = DD;
      return sD()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: UD,
        EmoteWheelOverlayClosed: JD,
        EmoteWheelOverlayClosedDrawing: JD && FD,
        EmoteWheelOverlayClosedHighlight: JD && kD
      })
    }

    function hD(DD) {
      return DD.flatMap((DD => {
        const JD = null !== DD ? (0, uD.g)("emote", DD) : null;
        return null !== JD ? [JD] : []
      }))
    }

    function rD(DD, JD, FD) {
      const kD = null !== JD ? DD[JD] : null;
      return null !== kD ? (0, xD.k)(kD).displayName : FD("emotes:pickEmote")
    }

    function GD(DD) {
      let {
        slots: JD,
        highlightedSlotIdx: FD,
        centreLabel: kD,
        onSelect: tD
      } = DD;
      const {
        t: eD
      } = (0, dD.I)();
      return (0, zD.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * pD.r + "rem",
          height: 2 * pD.r + "rem"
        },
        children: [(0, zD.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${pD.o} ${pD.o}`,
          children: [JD.map(((DD, JD) => (0, zD.jsx)("path", {
            d: jD(JD),
            className: sD()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: JD === FD,
              EmoteWheelWedgeDisabled: null === DD
            }),
            onClick: JD => {
              JD.stopPropagation(), null !== DD && (null === tD || void 0 === tD || tD(DD))
            },
            "aria-label": null !== DD ? (0, xD.k)(DD).displayName : eD("emotes:emptySlot")
          }, JD))), (0, zD.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: pD.f,
            cy: pD.f,
            r: pD.l
          }), (0, zD.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: pD.f,
            cy: pD.f,
            r: pD.i
          }), null !== FD && (0, zD.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: jD(FD)
          })]
        }), JD.map(((DD, JD) => {
          const kD = (0, pD.B)(JD, UD.n),
            xD = pD.e * Math.cos(kD),
            dD = pD.e * Math.sin(kD);
          return (0, zD.jsx)("div", {
            className: sD()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: JD === FD,
              EmoteWheelSlotIconDisabled: null === DD
            }),
            style: {
              left: `calc(50% + ${xD}rem)`,
              top: `calc(50% + ${dD}rem)`,
              backgroundImage: null !== DD ? `url(${(0,uD.g)("emote",DD)})` : void 0
            },
            "aria-hidden": !0
          }, JD)
        })), (0, zD.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: kD
        })]
      })
    }
  },
  12013: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => bD,
      d: () => CD,
      g: () => ZD
    });
    var kD = FD(66),
      sD = FD(6733),
      UD = FD(1385),
      xD = FD(1855),
      dD = FD(22),
      uD = FD(6167),
      pD = FD(2432),
      zD = FD(757),
      jD = FD(2711),
      tD = FD(2772),
      eD = FD(1447),
      yD = FD(18),
      hD = FD(2088),
      rD = FD(12018),
      GD = FD(12028),
      BD = FD(12024),
      LD = FD(12036),
      SD = FD(11916),
      fD = FD(12038),
      nD = FD(4401),
      qD = FD(12045),
      ID = (FD(12079), FD(1349));
    let cD = null;

    function CD() {
      return null !== cD
    }

    function ZD() {
      return "pad" === cD
    }

    function VD() {
      return "inGame" === yD.e.get("gameState") && !(0, hD.t)()
    }
    const bD = (0, kD.memo)((function() {
      const {
        t: DD
      } = (0, eD.I)(), {
        userContext: JD
      } = (0, UD.b)(), [FD, yD] = (0, kD.useState)(null), [ZD, bD] = (0, kD.useState)(null), TD = (0, kD.useRef)(null), iD = (0, kD.useCallback)((DD => {
        TD.current = DD, bD(DD)
      }), []), mD = (0, kD.useRef)(0), KD = (0, kD.useRef)(null), ED = (0, kD.useRef)({
        x: 0,
        y: 0
      }), YD = (0, kD.useRef)(null), [MD, ND] = (0, kD.useState)(0), aD = (0, kD.useMemo)((() => {
        const DD = (0, nD.x)(JD);
        return (0, rD.o)(DD)
      }), [JD, MD, JD.getOwnedCosmeticPacks(), JD.dailyDrop]), {
        keptInPlace: RD,
        closedDrawing: HD,
        closedHighlightSlotIdx: oD,
        faceKey: gD,
        noteOpen: vD,
        noteClose: PD
      } = (0, qD.f)(aD, CD);
      (0, tD.e)("cosmeticsUpdated", (DD => {
        DD.some((DD => DD.local && "emote" === DD.BD)) && ND((DD => DD + 1))
      }));
      const lD = (0, kD.useRef)(!1),
        OD = (0, kD.useCallback)((function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === DD && (0, LD.f)(), lD.current = JD, vD(DD), ED.current = {
            x: 0,
            y: 0
          }, iD(null), yD(DD)
        }), [iD, vD]),
        QD = (0, kD.useCallback)((() => {
          PD(), yD(null), iD(null), ED.current = {
            x: 0,
            y: 0
          }
        }), [iD, PD]),
        XD = (0, kD.useCallback)((DD => {
          if (Date.now() < mD.current) return;
          const JD = (0, pD.k)(DD),
            FD = !!JD.holdUntilMove,
            kD = FD ? 600 : Math.ceil(1e3 * JD.animation.animation_length / pD.e) + 200;
          mD.current = Date.now() + kD, KD.current = DD, jD.gameBridge.send("playEmote", DD), jD.gameBridge.send("applyTemporaryThirdPerson", FD ? {} : {
            durationMs: kD
          })
        }), []);
      (0, xD.f)("requestToggleEmoteWheel", (() => {
        null === FD ? VD() && OD("click") : QD()
      })), (0, xD.f)("requestEmoteWheelHoldOpen", (() => {
        null === FD && VD() && OD((0, GD.d)() ? "hold" : "click")
      })), (0, xD.f)("requestEmoteWheelPadOpen", (DD => {
        null !== FD || !VD() || (0, SD.c)() || (0, fD.o)() || OD("pad", DD)
      })), (0, xD.f)("requestEmoteRepeatLast", (() => {
        if (null !== FD || !VD() || (0, SD.c)() || (0, fD.o)()) return;
        const DD = KD.current;
        null !== DD && aD.includes(DD) ? XD(DD) : OD("pad", !0)
      }));
      const wD = () => {
        const DD = TD.current,
          JD = null !== DD ? aD[DD] : null;
        null !== JD && "pad" === FD && Date.now() < mD.current || (QD(), null !== JD && XD(JD))
      };
      (0, xD.f)("emoteWheelPadAim", (DD => {
        if ("pad" !== FD) return;
        const JD = (0, BD.E)(DD, zD.n, TD.current);
        iD(null !== JD && null !== aD[JD] ? JD : null)
      })), (0, xD.f)("requestEmoteWheelPadCommit", (DD => {
        "pad" !== FD || DD && lD.current || wD()
      })), (0, xD.f)("appManagerUpdated|activeInputDevice", (DD => {
        null !== FD && "pad" === FD !== ("gamepad" === DD) && QD()
      })), (0, kD.useLayoutEffect)((() => (cD = FD, (0, uD.u)("emoteWheel", "pad" === FD), dD.h.zj(uD.n), () => {
        cD = null, (0, uD.u)("emoteWheel", !1), dD.h.zj(uD.n)
      })), [FD]), (0, xD.f)("requestEmoteWheelHoldRelease", (() => {
        "hold" === FD && wD()
      })), (0, xD.f)("requestEmoteWheelClose", (() => {
        null !== FD && QD()
      })), (0, xD.f)("appManagerUpdated|gameState", (DD => {
        "inGame" !== DD && QD()
      })), (0, xD.f)("appManagerUpdated|menuStack", (() => {
        (0, hD.t)() && QD()
      })), (0, xD.f)("pointerLockUpdate", (DD => {
        DD || "hold" !== FD || QD()
      })), (0, kD.useEffect)((() => {
        if (null === FD) return;
        const DD = DD => {
          "Escape" === DD.key && (DD.stopImmediatePropagation(), DD.preventDefault(), QD())
        };
        return document.addEventListener("keydown", DD, !0), () => {
          document.removeEventListener("keydown", DD, !0)
        }
      }), [FD, QD]), (0, sD.b)(!0, "click" === FD, "EmoteWheelOverlay"), (0, kD.useEffect)((() => {
        if ("hold" === FD) return jD.gameBridge.send("holdEmoteWheel", !0), () => {
          jD.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [FD]), (0, kD.useEffect)((() => {
        if ("hold" !== FD) return;
        const DD = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          JD = BD.r * DD,
          kD = BD.p * DD,
          sD = DD => {
            let FD = ED.current.x + DD.movementX,
              sD = ED.current.y + DD.movementY;
            const UD = Math.hypot(FD, sD);
            if (UD > JD) {
              const DD = JD / UD;
              FD *= DD, sD *= DD
            }
            ED.current = {
              x: FD,
              y: sD
            }, iD(function(DD, JD, FD, kD) {
              if (Math.hypot(DD, JD) < FD) return null;
              const sD = (0, BD.z)(DD, JD, zD.n);
              return null === kD[sD] ? null : sD
            }(FD, sD, kD, aD))
          };
        return document.addEventListener("mousemove", sD), () => {
          document.removeEventListener("mousemove", sD)
        }
      }), [FD, aD, iD]);
      const WD = null === FD,
        AD = !WD || RD;
      if ((0, kD.useLayoutEffect)((() => {
          var DD;
          null === (DD = YD.current) || void 0 === DD || DD.toggleAttribute("inert", WD)
        }), [WD, AD]), !AD) return null;
      const DJ = WD ? oD : "hold" === FD || "pad" === FD ? ZD : null,
        JJ = (0, rD.g)(aD, WD ? oD : ZD, DD);
      return (0, ID.jsx)("div", {
        ref: YD,
        className: (0, rD.i)({
          closed: WD,
          closedDrawing: HD,
          closedHighlight: null !== oD,
          pad: "pad" === FD
        }),
        "aria-hidden": !!WD || void 0,
        onMouseDown: WD ? void 0 : DD => {
          DD.target === DD.currentTarget && QD()
        },
        children: (0, ID.jsx)(rD.b, {
          slots: aD,
          highlightedSlotIdx: DJ,
          centreLabel: JJ,
          onSelect: WD ? void 0 : DD => {
            QD(), XD(DD)
          }
        }, gD)
      })
    }))
  },
  11966: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      d: () => UD
    });
    var kD = FD(2688);
    const sD = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      UD = DD => "string" === typeof DD.icon && "" !== DD.icon && "string" === typeof DD.keycode && sD.test(DD.keycode),
      xD = DD => "Space" === DD ? "_" : kD.i[DD]
  },
  12028: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(18);

    function sD() {
      return !kD.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12054: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      e: () => hD,
      h: () => yD,
      l: () => LD,
      n: () => rD,
      r: () => BD,
      u: () => GD
    });
    var kD = FD(66),
      sD = FD(4157),
      UD = FD(22),
      xD = FD(18),
      dD = FD(12062),
      uD = FD(12050),
      pD = FD(892),
      zD = FD(4764);
    const jD = 2e3,
      tD = 2,
      eD = 8;

    function yD(DD, JD) {
      let {
        lowPriority: FD = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kD = DD.map((DD => {
        const JD = new Image;
        return FD && (JD.fetchPriority = "low"), JD.src = DD, JD.decode().catch((() => {}))
      }));
      return new Promise((DD => {
        const FD = setTimeout((() => {
          DD("timed out")
        }), JD);
        Promise.all(kD).then((() => {
          clearTimeout(FD), DD("decoded")
        }))
      }))
    }

    function hD(DD) {
      let JD = 0,
        FD = 0;
      const kD = () => {
        JD++, JD > tD ? DD() : FD = requestAnimationFrame(kD)
      };
      return FD = requestAnimationFrame(kD), () => {
        cancelAnimationFrame(FD)
      }
    }

    function rD(DD) {
      let JD = () => {};
      const FD = () => {
        JD = (0, pD.d)((JD => {
          JD.timeRemaining() < eD ? FD() : DD()
        }))
      };
      return FD(), () => {
        JD()
      }
    }

    function GD(DD, JD) {
      let FD = () => {},
        kD = null;
      const sD = () => {
        FD = DD((() => {
          const DD = (0, zD.c)();
          null !== DD ? (kD = DD, JD(DD)) : FD = (0, zD.m)(sD)
        }))
      };
      return sD(), () => {
        var DD;
        FD(), null === (DD = kD) || void 0 === DD || DD()
      }
    }

    function BD(DD, JD) {
      return GD((JD => function(DD, JD) {
        let FD, kD = !1,
          sD = () => {};
        const UD = () => {
          if (kD) return;
          const xD = DD.pollMsUntilIdle();
          xD > 0 ? FD = setTimeout(UD, xD) : sD = (0, pD.d)((FD => {
            kD || (FD.timeRemaining() < eD || DD.pollMsUntilIdle() > 0 ? UD() : JD())
          }))
        };
        return UD(), () => {
          kD = !0, clearTimeout(FD), sD()
        }
      }(DD, JD)), JD)
    }

    function LD(DD, JD) {
      let {
        drawsOnShow: FD = !1,
        keepsWatching: pD = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const zD = FD || pD,
        jD = (0, sD.o)(),
        [tD, eD] = (0, kD.useState)((() => jD.shown || !zD && xD.e.get("isAppSkipped"))),
        [yD, rD] = (0, kD.useState)(!1);
      return (0, kD.useEffect)((() => {
        if (tD) return;
        let FD, kD = !1,
          sD = () => {},
          yD = performance.now(),
          GD = () => {},
          LD = !zD,
          SD = null,
          fD = null,
          nD = !1,
          qD = null,
          ID = () => {};
        const cD = () => {
            var DD;
            ID(), null === (DD = qD) || void 0 === DD || DD.stop(), qD = null
          },
          CD = JD => {
            kD || (kD = !0, cD(), eD(!0), (0, dD.D)(DD, JD, performance.now() - yD))
          },
          ZD = zD ? () => {} : jD.whenShown((() => {
            CD("cut short as the in-game UI showed")
          })),
          VD = UD.h.subscribe("appManagerUpdated|isAppSkipped", (JD => {
            if (JD && LD && pD && null !== fD) FD = fD, LD = !1, nD = !0, sD(), sD = () => {}, cD(), ID = () => {}, rD(!0), SD = FD, (0, dD.D)(DD, "paused by a full-screen prompt", performance.now() - yD);
            else if (JD && LD) CD("cut short by a full-screen prompt");
            else if (!JD && null !== SD) {
              const DD = SD;
              SD = null, DD()
            }
            var FD
          }));
        return LD && xD.e.get("isAppSkipped") && CD("cut short by a full-screen prompt"), kD || JD({
          over: () => kD,
          paused: () => nD,
          afterFrames: DD => {
            nD || (sD = hD((() => {
              kD || nD || DD()
            })))
          },
          whenShown: DD => {
            const JD = () => {
              kD || (LD = !0, nD ? (nD = !1, DD(), rD(!1)) : (yD = performance.now(), DD()))
            };
            pD && (fD = JD), GD = jD.whenShown((() => {
              xD.e.get("isAppSkipped") ? SD = JD : JD()
            }))
          },
          whenIdle: DD => {
            nD || (ID = BD(qD ??= (0, uD.e)(), (JD => {
              kD || nD ? JD() : DD(JD)
            })))
          },
          after: (DD, JD) => {
            FD = setTimeout((() => {
              kD || JD()
            }), DD)
          },
          finish: CD
        }), () => {
          kD = !0, clearTimeout(FD), sD(), cD(), ZD(), GD(), UD.h.unsubscribe(VD)
        }
      }), []), !tD && !yD
    }
  },
  12024: (DD, JD, FD) => {
    FD.d(JD, {
      B: () => zD,
      D: () => tD,
      E: () => eD,
      e: () => UD,
      f: () => dD,
      i: () => pD,
      l: () => uD,
      o: () => xD,
      p: () => sD,
      r: () => kD,
      v: () => yD,
      z: () => jD
    });
    const kD = 14,
      sD = 6,
      UD = (kD + sD) / 2,
      xD = 200,
      dD = xD / 2,
      uD = xD / 2 - 1,
      pD = sD / kD * (xD / 2),
      zD = (DD, JD) => -Math.PI / 2 + 2 * DD * Math.PI / JD,
      jD = (DD, JD, FD) => {
        const kD = 2 * Math.PI / FD;
        return (Math.round((Math.atan2(JD, DD) + Math.PI / 2) / kD) % FD + FD) % FD
      },
      tD = .5,
      eD = (DD, JD, FD) => Math.hypot(DD.x, DD.y) < tD ? FD : jD(DD.x, DD.y, JD),
      yD = (DD, JD, FD, kD, sD) => {
        const UD = Math.PI / JD,
          xD = zD(DD, JD),
          dD = xD - UD,
          uD = xD + UD,
          pD = (DD, JD) => `${FD+DD*Math.cos(JD)} ${FD+DD*Math.sin(JD)}`;
        return [`M ${pD(kD,dD)}`, `L ${pD(sD,dD)}`, `A ${sD} ${sD} 0 0 1 ${pD(sD,uD)}`, `L ${pD(kD,uD)}`, `A ${kD} ${kD} 0 0 0 ${pD(kD,dD)}`, "Z"].join(" ")
      }
  },
  12045: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => jD,
      c: () => eD,
      f: () => yD
    });
    var kD = FD(66),
      sD = FD(18),
      UD = FD(12050),
      xD = FD(12054),
      dD = FD(4764),
      uD = FD(12018),
      pD = FD(12062),
      zD = FD(1633);
    const jD = 150,
      tD = 1e3;

    function eD() {
      const DD = (0, zD.j)("wheelClosedDraw");
      return "zero" === DD || "off" === DD ? DD : "nearZero"
    }

    function yD(DD, JD) {
      const [FD, zD] = (0, kD.useState)(!1), [yD, hD] = (0, kD.useState)(!1), [rD, GD] = (0, kD.useState)(null), [BD, LD] = (0, kD.useState)(0), SD = (0, kD.useRef)(null), fD = (0, kD.useRef)(DD);
      fD.current = DD;
      const nD = (0, kD.useRef)(JD);
      nD.current = JD;
      const qD = (0, kD.useRef)(!1),
        ID = (0, kD.useCallback)((() => {
          qD.current && (qD.current = !1, (0, pD.j)(fD.current))
        }), []);
      (0, kD.useEffect)((() => ID), [ID]);
      const cD = (0, kD.useCallback)((DD => {
        const JD = SD.current;
        qD.current = !0, (0, pD.p)(DD, fD.current, null !== JD), null !== JD && (JD(), LD((DD => DD + 1))), zD(!0)
      }), []);
      return (0, kD.useEffect)((() => {
        const DD = eD();
        if ("off" === DD) return void(0, pD.f)();
        const JD = "nearZero" === DD,
          FD = JD ? "closed draw" : "closed raster at opacity 0",
          kD = (0, UD.e)(),
          yD = performance.now();
        let rD, BD = !1,
          LD = () => {},
          qD = () => {};
        const ID = () => {
            LD(), qD(), clearTimeout(rD)
          },
          cD = DD => {
            BD = !0, kD.stop(), (0, pD.l)(DD, performance.now() - yD, JD ? .004 : 0)
          },
          CD = DD => {
            LD = (0, xD.r)(kD, (JD => {
              if (nD.current() || sD.e.get("isAppSkipped")) return JD(), void(rD = setTimeout((() => {
                CD(DD)
              }), tD));
              DD(JD)
            }))
          },
          ZD = () => {
            CD((DD => {
              if ((0, dD.i)("emote wheel highlight")) return DD(), void cD("its highlight drawn in the join's waits");
              const kD = (0, uD.k)(fD.current);
              if (kD < 0) return DD(), void cD("with no emote to highlight");
              const sD = () => {
                SD.current = null, GD(null), hD(!1)
              };
              SD.current = () => {
                ID(), sD(), ZD()
              }, hD(JD), GD(kD);
              const UD = (0, dD.k)("emote wheel highlight");
              qD = (0, xD.e)((() => {
                rD = setTimeout((() => {
                  sD(), (0, pD.m)(FD, fD.current), JD && UD(), DD(), cD("with its highlight")
                }), jD)
              }))
            }))
          };
        return CD((DD => {
          zD(!0), hD(JD);
          const kD = (0, dD.k)("emote wheel closed");
          qD = (0, xD.e)((() => {
            hD(!1), (0, pD.m)(FD, fD.current), JD && kD(), DD(), (0, dD.i)("emote wheel highlight") ? cD("its highlight drawn in the join's waits") : (0, xD.h)((0, uD.f)(fD.current), xD.d).then((() => {
              BD || ZD()
            }))
          }))
        })), () => {
          BD = !0, ID(), kD.stop(), SD.current = null
        }
      }), []), {
        keptInPlace: FD,
        closedDrawing: yD,
        closedHighlightSlotIdx: rD,
        faceKey: BD,
        noteOpen: cD,
        noteClose: ID
      }
    }
  },
  12094: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(66),
      sD = FD(11990),
      UD = FD(4150);

    function xD() {
      const DD = (0, UD.n)("shopInfo"),
        [, JD] = (0, kD.useState)((() => (0, sD.e)(DD)));
      return (0, UD.j)("shopInfo", (DD => {
        JD((0, sD.e)(DD))
      })), !(0, sD.e)(DD)
    }
  },
  11961: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      c: () => xD,
      e: () => dD,
      i: () => sD
    });
    var kD = FD(11966);
    const sD = DD => {
        const JD = [];
        DD.holdingGun && JD.push({
          kind: "reload"
        }), DD.touchscreenActionButton && JD.push({
          kind: "touchButton",
          label: DD.touchscreenActionButton
        });
        for (const UD of null !== (FD = null === (sD = DD.customButtons) || void 0 === sD ? void 0 : sD.filter(kD.d)) && void 0 !== FD ? FD : []) {
          var FD, sD;
          JD.push({
            kind: "customButton",
            id: UD.id,
            icon: UD.icon,
            description: UD.description
          })
        }
        return JD
      },
      UD = DD => DD.length >= 2,
      xD = DD => "specialAction" !== DD.kind,
      dD = (DD, JD) => {
        if (null === DD || null === JD) return DD === JD;
        if (DD.kind !== JD.kind) return !1;
        switch (DD.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return DD.action === JD.action;
          case "customButton":
            return DD.id === JD.id && DD.icon === JD.icon;
          case "touchButton":
            return DD.label === JD.label
        }
      }
  },
  11955: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => zD,
      d: () => eD,
      g: () => jD,
      h: () => yD
    });
    var kD = FD(66),
      sD = FD(22),
      UD = FD(1855),
      xD = FD(11961),
      dD = FD(11969);
    let uD = null;
    const pD = () => uD,
      zD = DD => {
        (0, xD.e)(uD, DD) || (uD = DD, sD.h.zj(dD.f, uD))
      },
      jD = () => {
        const [DD, JD] = (0, kD.useState)(pD);
        return (0, UD.f)(dD.f, JD), DD
      };
    let tD = !1;
    const eD = DD => {
        DD !== tD && (tD = DD, sD.h.zj(dD.i, DD))
      },
      yD = () => {
        const [DD, JD] = (0, kD.useState)(tD);
        return (0, UD.f)(dD.i, JD), DD
      }
  },
  11969: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      f: () => kD,
      i: () => sD,
      l: () => dD,
      p: () => uD,
      s: () => pD,
      u: () => xD
    });
    const kD = "controllerActionHintChanged",
      sD = "controllerActionWheelHintChanged",
      UD = "controllerOpenChat",
      xD = "controllerSneakToggledChanged",
      dD = "controllerAttackLatchedChanged",
      uD = "controllerDropStackHoldChanged",
      pD = "controllerPickBlockHintChanged"
  },
  11879: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      f: () => UD,
      h: () => uD,
      k: () => dD
    });
    var kD = FD(1855),
      sD = FD(1825);
    const UD = "controllerInventoryCursorChanged",
      xD = {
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
      dD = () => {
        var DD, JD;
        return (0, kD.i)(UD, null !== (DD = null === (JD = (0, sD.g)()) || void 0 === JD ? void 0 : JD.getInventoryCursorState()) && void 0 !== DD ? DD : xD)
      },
      uD = () => {
        var DD, JD;
        return null !== (DD = null === (JD = (0, sD.g)()) || void 0 === JD ? void 0 : JD.isPadSteppingSlots()) && void 0 !== DD && DD
      }
  },
  11870: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      e: () => dD,
      g: () => uD,
      k: () => xD,
      o: () => UD,
      s: () => zD,
      t: () => jD
    });
    let kD = null;
    const sD = new Set,
      UD = DD => (kD = DD, () => {
        if (kD === DD) {
          kD = null;
          for (const DD of sD) DD()
        }
      }),
      xD = DD => (sD.add(DD), () => {
        sD.delete(DD)
      }),
      dD = () => kD,
      uD = () => null !== kD;
    let pD = null;
    const zD = DD => {
        pD = DD
      },
      jD = () => {
        const DD = pD;
        return pD = null, DD
      },
      tD = (DD, JD) => {
        var FD, kD;
        return null !== (FD = null !== (kD = DD.find((DD => DD.element === JD))) && void 0 !== kD ? kD : DD.find((DD => DD.element.contains(JD)))) && void 0 !== FD ? FD : null
      }
  },
  11887: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      f: () => xD
    });
    var kD = FD(66);
    const sD = new WeakMap,
      UD = DD => {
        var JD, FD;
        return null !== (JD = null === (FD = sD.get(DD)) || void 0 === FD ? void 0 : FD.current) && void 0 !== JD ? JD : null
      },
      xD = (DD, JD) => {
        const FD = (0, kD.useRef)(JD);
        FD.current = JD;
        const UD = (0, kD.useRef)(null);
        (0, kD.useEffect)((() => {
          const JD = DD.current,
            kD = UD.current;
          JD !== kD && (kD && sD.get(kD) === FD && sD.delete(kD), UD.current = JD, JD && sD.set(JD, FD))
        })), (0, kD.useEffect)((() => () => {
          const DD = UD.current;
          DD && sD.get(DD) === FD && sD.delete(DD), UD.current = null
        }), [])
      }
  },
  12082: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      i: () => uD,
      l: () => dD
    });
    FD(22);
    var kD = FD(2705),
      sD = FD(1825),
      UD = FD(1812);
    const xD = DD => {
        var JD, FD;
        return (0, UD.j)() && null !== (JD = null === (FD = (0, sD.g)()) || void 0 === FD ? void 0 : FD.getGlyphForNoaAction(DD)) && void 0 !== JD ? JD : null
      },
      dD = "controllerGlyph:",
      uD = DD => DD.startsWith(dD);
    UD.d, kD.e, kD.d
  },
  11342: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      f: () => uD,
      g: () => UD
    });
    const kD = (DD, JD) => {
        var FD, kD;
        return null !== (FD = DD && (null === (kD = Object.getOwnPropertyDescriptor(DD, JD)) || void 0 === kD ? void 0 : kD.get)) && void 0 !== FD ? FD : null
      },
      sD = DD => {
        const JD = DD.vendorName;
        return "string" === typeof JD ? JD : void 0
      },
      UD = DD => {
        const JD = DD;
        return {
          index: JD.index,
          id: JD.id,
          connected: JD.connected,
          mapping: JD.mapping,
          buttons: Array.from(JD.buttons, (DD => ({
            pressed: DD.pressed,
            value: DD.value
          }))),
          axes: Array.from(JD.axes),
          vendorName: sD(DD)
        }
      },
      xD = ((DD, JD) => {
        const FD = kD(DD, "index"),
          UD = kD(DD, "id"),
          xD = kD(DD, "connected"),
          dD = kD(DD, "mapping"),
          uD = kD(DD, "buttons"),
          pD = kD(DD, "axes"),
          zD = kD(JD, "pressed"),
          jD = kD(JD, "value");
        return FD && UD && xD && dD && uD && pD && zD && jD ? DD => {
          const JD = uD.call(DD),
            kD = pD.call(DD),
            tD = {
              index: Number(FD.call(DD)),
              id: String(UD.call(DD)),
              connected: !0 === xD.call(DD),
              mapping: String(dD.call(DD)),
              buttons: [],
              axes: [],
              vendorName: sD(DD)
            };
          for (let FD = 0; FD < JD.length; FD++) tD.buttons.push({
            pressed: !0 === zD.call(JD[FD]),
            value: Number(jD.call(JD[FD]))
          });
          for (let FD = 0; FD < kD.length; FD++) tD.axes.push(Number(kD[FD]));
          return tD
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      dD = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      uD = () => dD ? dD.call(navigator) : []
  },
  11348: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    const kD = DD => ({
        pressed: DD,
        value: DD ? 1 : 0
      }),
      sD = DD => {
        const JD = JD => {
            var FD;
            return null !== (FD = DD.buttons[JD]) && void 0 !== FD ? FD : kD(!1)
          },
          FD = JD => {
            var FD;
            return null !== (FD = DD.axes[JD]) && void 0 !== FD ? FD : 0
          },
          sD = DD.axes.length > 9,
          UD = sD ? (DD => {
            const JD = 0 !== DD;
            return {
              up: JD && (DD >= -1 && DD < -.7 || DD >= .95 && DD <= 1),
              right: JD && DD >= -.75 && DD < -.1,
              down: JD && DD >= -.2 && DD < .45,
              left: JD && DD >= .4 && DD <= 1
            }
          })(FD(9)) : {
            up: FD(5) < -.5,
            down: FD(5) > .5,
            left: FD(4) < -.5,
            right: FD(4) > .5
          };
        return {
          ...DD,
          mapping: "standard",
          buttons: [JD(1), JD(2), JD(0), JD(3), JD(4), JD(5), JD(6), JD(7), JD(8), JD(9), JD(10), JD(11), kD(UD.up), kD(UD.down), kD(UD.left), kD(UD.right), JD(12)],
          axes: [FD(0), FD(1), FD(2), FD(sD ? 5 : 3)]
        }
      }
  },
  11924: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => sD
    });
    let kD = null;
    const sD = function(DD) {
        const JD = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kD = JD, () => {
          kD === JD && (kD = null)
        }
      },
      UD = () => {
        var DD;
        return null !== (DD = kD) && void 0 !== DD && DD.canCycle() ? kD.cycle : null
      }
  },
  12038: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      h: () => xD,
      j: () => UD,
      l: () => kD,
      n: () => dD,
      o: () => pD,
      r: () => zD
    });
    const kD = "controllerActionWheelOpen",
      sD = "controllerActionWheelAim",
      UD = "controllerActionWheelCommit",
      xD = "controllerActionWheelClose",
      dD = "controllerActionWheelPick";
    let uD = !1;
    const pD = () => uD,
      zD = DD => {
        uD = DD
      }
  },
  12036: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      f: () => sD
    });
    let kD = 0;
    const sD = () => {
        kD++
      },
      UD = () => kD
  },
  11916: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      e: () => sD,
      f: () => xD,
      j: () => UD,
      m: () => kD,
      n: () => pD
    });
    const kD = "controllerQuickChatWheelOpen",
      sD = "controllerQuickChatWheelAim",
      UD = "controllerQuickChatWheelCommit",
      xD = "controllerQuickChatWheelClose";
    let dD = !1;
    const uD = () => dD,
      pD = DD => {
        dD = DD
      }
  },
  12062: (DD, JD, FD) => {
    FD.d(JD, {
      D: () => yD,
      G: () => bD,
      H: () => eD,
      c: () => rD,
      e: () => hD,
      f: () => SD,
      j: () => ED,
      l: () => GD,
      m: () => iD,
      p: () => KD,
      s: () => ID,
      v: () => BD,
      z: () => LD
    });
    var kD = FD(22),
      sD = FD(12067),
      UD = FD(12071),
      xD = FD(1633);
    const dD = 40;
    let uD = !1,
      pD = null,
      zD = null,
      jD = 0;

    function tD() {
      let DD = 0;
      return JD => {
        DD >= dD || (DD++, (0, xD.h)("frame", `${JD} at ${(0,UD.d)(performance.now())} ms${DD===dD?" (last of these lines)":""}`))
      }
    }

    function eD() {
      if (jD = 0, uD) return;
      uD = !0, document.hidden && (pD = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (pD = performance.now(), zD = null) : zD = performance.now()
      }));
      const DD = tD();
      kD.h.subscribe("cameraZoomSet", (JD => {
        0 === jD && JD > 0 ? DD(`zoom left first person (to ${JD.toFixed(1)})`) : jD > 0 && 0 === JD && DD("zoom back to first person"), jD = JD
      }));
      const JD = tD(),
        FD = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [sD, UD] of Object.entries(FD)) kD.h.subscribe(sD, (() => {
        JD(`emote wheel asked for (${UD})`)
      }))
    }

    function yD(DD, JD, FD) {
      (0, xD.n)("frame") && (0, xD.h)("frame", `${DD} prewarm ${JD} after ${Math.round(FD)} ms, at ${(0,UD.d)(performance.now())} ms`)
    }

    function hD(DD, JD) {
      (0, xD.n)("frame") && (0, xD.h)("frame", `chat effect prewarm scope ${DD}, worn in the room: [${JD.join(", ")}], at ${(0,UD.d)(performance.now())} ms`)
    }

    function rD(DD, JD, FD) {
      if ((0, xD.n)("frame")) {
        const kD = "menu" === FD ? "for the menu's tiles" : "for a player present";
        (0, xD.h)("frame", `chat effect prewarm drew ${DD} ${kD} after ${Math.round(JD)} ms, at ${(0,UD.d)(performance.now())} ms`)
      }
    }

    function GD(DD, JD, FD) {
      (0, xD.n)("frame") && (0, xD.h)("frame", `emote wheel drawn closed (opacity ${FD}) ${DD} after ${Math.round(JD)} ms, at ${(0,UD.d)(performance.now())} ms`)
    }

    function BD(DD, JD, FD) {
      (0, xD.n)("frame") && (0, xD.h)("frame", `join wait prewarm ${DD} ${JD} after ${Math.round(FD)} ms, at ${(0,UD.d)(performance.now())} ms`)
    }

    function LD(DD) {
      (0, xD.n)("frame") && (0, xD.h)("frame", `join wait prewarm off (${DD}), at ${(0,UD.d)(performance.now())} ms`)
    }

    function SD() {
      (0, xD.n)("frame") && (0, xD.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,UD.d)(performance.now())} ms`)
    }
    const fD = 1e3,
      nD = 5e3,
      qD = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function ID(DD) {
      var JD;
      qD.watching && (qD.frames++, qD.longestMs = Math.max(qD.longestMs, DD), null !== (JD = ZD) && void 0 !== JD && JD.tailOver && mD())
    }
    let cD = "unknown",
      CD = null,
      ZD = null,
      VD = 0;

    function bD(DD) {
      cD = DD
    }

    function TD(DD) {
      return DD.join(",")
    }

    function iD(DD, JD) {
      CD = {
        atMs: performance.now(),
        by: DD,
        slots: TD(JD)
      }
    }

    function mD() {
      var DD;
      const JD = ZD;
      if (null === JD) return;
      ZD = null, null !== JD.timer && clearTimeout(JD.timer);
      const {
        longestMs: FD,
        frames: kD
      } = qD;
      qD.watching = !1;
      const sD = performance.now(),
        uD = null !== (DD = JD.closedMs) && void 0 !== DD ? DD : sD,
        pD = `to ${Math.round(sD-uD)} ms after its close ${Math.round(uD-JD.openedMs)} ms in`,
        zD = 0 === kD ? "no drawn frames counted" : `longest frame ${(0,UD.d)(FD)} ms of ${kD}`;
      VD++, (0, xD.h)("frame", `${JD.text}; ${zD} ${pD}${VD===dD?" (last of these lines)":""}`)
    }

    function KD(DD, JD, FD) {
      if (null !== ZD && null === ZD.closedMs) return;
      if (mD(), !(0, xD.n)("frame") || VD >= dD) return;
      const kD = performance.now(),
        uD = (0, sD.c)(),
        jD = [`emote wheel opened (${DD}) at ${(0,UD.d)(kD)} ms`];
      null === CD ? jD.push("never drawn before", null === uD ? "no render loss" : "a render loss before") : jD.push(`last drawn ${Math.round(kD-CD.atMs)} ms before (${CD.by})`, CD.slots === TD(JD) ? "slots same" : "slots changed", null !== uD && uD >= CD.atMs ? "a render loss since" : "no render loss since"), jD.push(FD ? "face drawn afresh" : "face same", function(DD) {
        return null === pD ? "page not hidden since the frame topic started" : null === zD ? `page hidden ${Math.round(DD-pD)} ms before, not shown since` : `page last hidden ${Math.round(DD-pD)} ms before (for ${Math.round(zD-pD)} ms)`
      }(kD), `backend ${cD}`), ZD = {
        openedMs: kD,
        closedMs: null,
        tailOver: !1,
        text: jD.join(", "),
        timer: null
      }, qD.longestMs = 0, qD.frames = 0, qD.watching = !0
    }

    function ED(DD) {
      iD("open", DD);
      const JD = ZD;
      null !== JD && null === JD.closedMs && (JD.closedMs = performance.now(), JD.timer = setTimeout((() => {
        JD.tailOver = !0, JD.timer = setTimeout(mD, nD)
      }), fD))
    }
  },
  12050: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => tD
    });
    var kD = FD(1564),
      sD = FD(2484),
      UD = FD(11342),
      xD = FD(1837),
      dD = FD(11348);
    const uD = 2e3,
      pD = 300,
      zD = .25,
      jD = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function tD() {
      let DD = performance.now();
      const JD = new Set,
        FD = new Set,
        tD = kD => {
          DD = performance.now(), kD instanceof KeyboardEvent ? "keyup" === kD.type ? ("Meta" === kD.key && JD.clear(), JD.delete(kD.code)) : kD.metaKey || JD.add(kD.code) : "pointerdown" === kD.type ? FD.add(kD.pointerId) : "pointerup" !== kD.type && "pointercancel" !== kD.type || FD.delete(kD.pointerId)
        },
        eD = () => {
          JD.clear(), FD.clear()
        };
      for (const kD of jD) window.addEventListener(kD, tD, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", eD), {
        pollMsUntilIdle: () => {
          const jD = performance.now();
          return (JD.size > 0 || FD.size > 0 || "visible" !== document.visibilityState || (0, sD.g)(document.activeElement) || function() {
            let DD = [];
            try {
              DD = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const JD of DD) {
              if (!JD) continue;
              const DD = (0, UD.g)(JD),
                FD = (0, xD.i)(DD) ? (0, dD.c)(DD) : DD,
                kD = "standard" === FD.mapping ? FD.axes.slice(0, 4) : [];
              if (FD.buttons.some((DD => DD.pressed)) || kD.some((DD => Math.abs(DD) > zD))) return !0
            }
            return !1
          }()) && (DD = jD), Math.max(0, DD + ((0, kD.l)() ? pD : uD) - jD)
        },
        stop: () => {
          for (const DD of jD) window.removeEventListener(DD, tD, {
            capture: !0
          });
          window.removeEventListener("blur", eD)
        }
      }
    }
  },
  11990: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(11994),
      sD = FD(723),
      UD = FD(791);

    function xD(DD) {
      var JD, FD;
      if ((0, sD.B)(DD)) return !0;
      const xD = null !== (JD = null === (FD = UD.siteUsedData[UD.siteUsed]) || void 0 === FD ? void 0 : FD.adConfig.showRewardedAds) && void 0 !== JD && JD;
      for (const sD in DD) {
        const JD = DD[sD];
        if (null !== JD && void 0 !== JD && JD.items)
          for (const DD in JD.items)
            if ((0, kD.n)(JD.items[DD], xD)) return !1
      }
      return !0
    }
  },
  12079: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);