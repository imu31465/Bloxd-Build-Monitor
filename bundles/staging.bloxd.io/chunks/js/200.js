export const id = 200;
export const ids = [200];
export const modules = {
  11913: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => KY,
      f: () => FY,
      j: () => xY,
      m: () => oY,
      n: () => CY,
      o: () => fY
    });
    bY(64);
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(769),
      qY = bY(3152),
      BY = bY(1517),
      VY = bY(4801),
      yY = bY(11920),
      pY = bY(1418);

    function ZY(YY) {
      return (0, yY.p)(YY, vY.l, yY.c, yY.d, yY.e)
    }

    function fY(YY) {
      const QY = [];
      for (let lY = 0; lY < vY.l; lY++) {
        var bY;
        QY.push(null !== (bY = YY[lY]) && void 0 !== bY ? bY : null)
      }
      return QY
    }

    function CY(YY) {
      return YY.findIndex((YY => null !== YY))
    }

    function oY(YY) {
      let {
        closed: QY,
        closedDrawing: bY,
        closedHighlight: lY,
        pad: vY = !1
      } = YY;
      return HY()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: vY,
        EmoteWheelOverlayClosed: QY,
        EmoteWheelOverlayClosedDrawing: QY && bY,
        EmoteWheelOverlayClosedHighlight: QY && lY
      })
    }

    function FY(YY) {
      return YY.flatMap((YY => {
        const QY = null !== YY ? (0, VY.d)("emote", YY) : null;
        return null !== QY ? [QY] : []
      }))
    }

    function xY(YY, QY, bY) {
      const lY = null !== QY ? YY[QY] : null;
      return null !== lY ? (0, qY.g)(lY).displayName : bY("emotes:pickEmote")
    }

    function KY(YY) {
      let {
        slots: QY,
        highlightedSlotIdx: bY,
        centreLabel: lY,
        onSelect: fY
      } = YY;
      const {
        t: CY
      } = (0, BY.B)();
      return (0, pY.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * yY.o + "rem",
          height: 2 * yY.o + "rem"
        },
        children: [(0, pY.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${yY.h} ${yY.h}`,
          children: [QY.map(((YY, QY) => (0, pY.jsx)("path", {
            d: ZY(QY),
            className: HY()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: QY === bY,
              EmoteWheelWedgeDisabled: null === YY
            }),
            onClick: QY => {
              QY.stopPropagation(), null !== YY && (null === fY || void 0 === fY || fY(YY))
            },
            "aria-label": null !== YY ? (0, qY.g)(YY).displayName : CY("emotes:emptySlot")
          }, QY))), (0, pY.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: yY.c,
            cy: yY.c,
            r: yY.e
          }), (0, pY.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: yY.c,
            cy: yY.c,
            r: yY.d
          }), null !== bY && (0, pY.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: ZY(bY)
          })]
        }), QY.map(((YY, QY) => {
          const lY = (0, yY.s)(QY, vY.l),
            qY = yY.b * Math.cos(lY),
            BY = yY.b * Math.sin(lY);
          return (0, pY.jsx)("div", {
            className: HY()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: QY === bY,
              EmoteWheelSlotIconDisabled: null === YY
            }),
            style: {
              left: `calc(50% + ${qY}rem)`,
              top: `calc(50% + ${BY}rem)`,
              backgroundImage: null !== YY ? `url(${(0,VY.d)("emote",YY)})` : void 0
            },
            "aria-hidden": !0
          }, QY)
        })), (0, pY.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: lY
        })]
      })
    }
  },
  11907: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => wY,
      g: () => jY,
      k: () => cY
    });
    var lY = bY(64),
      HY = bY(6673),
      vY = bY(1440),
      qY = bY(1897),
      BY = bY(18),
      VY = bY(6059),
      yY = bY(3152),
      pY = bY(769),
      ZY = bY(2547),
      fY = bY(2596),
      CY = bY(1517),
      oY = bY(16),
      FY = bY(2092),
      xY = bY(11913),
      KY = bY(11927),
      eY = bY(11920),
      DY = bY(11929),
      GY = bY(11839),
      AY = bY(11938),
      LY = bY(4419),
      mY = bY(11945),
      PY = (bY(11976), bY(1418));
    let rY = null;

    function jY() {
      return null !== rY
    }

    function cY() {
      return "pad" === rY
    }

    function hY() {
      return "inGame" === oY.d.get("gameState") && !(0, FY.w)()
    }
    const wY = (0, lY.memo)((function() {
      const {
        t: YY
      } = (0, CY.B)(), {
        userContext: QY
      } = (0, vY.c)(), [bY, oY] = (0, lY.useState)(null), [cY, wY] = (0, lY.useState)(null), dY = (0, lY.useRef)(null), gY = (0, lY.useCallback)((YY => {
        dY.current = YY, wY(YY)
      }), []), zY = (0, lY.useRef)(0), iY = (0, lY.useRef)(null), uY = (0, lY.useRef)({
        x: 0,
        y: 0
      }), OY = (0, lY.useRef)(null), [WY, tY] = (0, lY.useState)(0), EY = (0, lY.useMemo)((() => {
        const YY = (0, LY.z)(QY);
        return (0, xY.o)(YY)
      }), [QY, WY, QY.getOwnedCosmeticPacks(), QY.dailyDrop]), {
        keptInPlace: UY,
        closedDrawing: NY,
        closedHighlightSlotIdx: IY,
        faceKey: sY,
        noteOpen: nY,
        noteClose: MY
      } = (0, mY.k)(EY, jY);
      (0, fY.c)("cosmeticsUpdated", (YY => {
        YY.some((YY => YY.local && "emote" === YY.Yl)) && tY((YY => YY + 1))
      }));
      const aY = (0, lY.useRef)(!1),
        XY = (0, lY.useCallback)((function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === YY && (0, DY.e)(), aY.current = QY, nY(YY), uY.current = {
            x: 0,
            y: 0
          }, gY(null), oY(YY)
        }), [gY, nY]),
        TY = (0, lY.useCallback)((() => {
          MY(), oY(null), gY(null), uY.current = {
            x: 0,
            y: 0
          }
        }), [gY, MY]),
        RY = (0, lY.useCallback)((YY => {
          if (Date.now() < zY.current) return;
          const QY = (0, yY.g)(YY),
            bY = !!QY.holdUntilMove,
            lY = bY ? 600 : Math.ceil(1e3 * QY.animation.animation_length / yY.b) + 200;
          zY.current = Date.now() + lY, iY.current = YY, ZY.gameBridge.send("playEmote", YY), ZY.gameBridge.send("applyTemporaryThirdPerson", bY ? {} : {
            durationMs: lY
          })
        }), []);
      (0, qY.e)("requestToggleEmoteWheel", (() => {
        null === bY ? hY() && XY("click") : TY()
      })), (0, qY.e)("requestEmoteWheelHoldOpen", (() => {
        null === bY && hY() && XY((0, KY.c)() ? "hold" : "click")
      })), (0, qY.e)("requestEmoteWheelPadOpen", (YY => {
        null !== bY || !hY() || (0, GY.c)() || (0, AY.o)() || XY("pad", YY)
      })), (0, qY.e)("requestEmoteRepeatLast", (() => {
        if (null !== bY || !hY() || (0, GY.c)() || (0, AY.o)()) return;
        const YY = iY.current;
        null !== YY && EY.includes(YY) ? RY(YY) : XY("pad", !0)
      }));
      const SY = () => {
        const YY = dY.current,
          QY = null !== YY ? EY[YY] : null;
        null !== QY && "pad" === bY && Date.now() < zY.current || (TY(), null !== QY && RY(QY))
      };
      (0, qY.e)("emoteWheelPadAim", (YY => {
        if ("pad" !== bY) return;
        const QY = (0, eY.x)(YY, pY.l, dY.current);
        gY(null !== QY && null !== EY[QY] ? QY : null)
      })), (0, qY.e)("requestEmoteWheelPadCommit", (YY => {
        "pad" !== bY || YY && aY.current || SY()
      })), (0, qY.e)("appManagerUpdated|activeInputDevice", (YY => {
        null !== bY && "pad" === bY !== ("gamepad" === YY) && TY()
      })), (0, lY.useLayoutEffect)((() => (rY = bY, (0, VY.r)("emoteWheel", "pad" === bY), BY.n.Rp(VY.l), () => {
        rY = null, (0, VY.r)("emoteWheel", !1), BY.n.Rp(VY.l)
      })), [bY]), (0, qY.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === bY && SY()
      })), (0, qY.e)("requestEmoteWheelClose", (() => {
        null !== bY && TY()
      })), (0, qY.e)("appManagerUpdated|gameState", (YY => {
        "inGame" !== YY && TY()
      })), (0, qY.e)("appManagerUpdated|menuStack", (() => {
        (0, FY.w)() && TY()
      })), (0, qY.e)("pointerLockUpdate", (YY => {
        YY || "hold" !== bY || TY()
      })), (0, lY.useEffect)((() => {
        if (null === bY) return;
        const YY = YY => {
          "Escape" === YY.key && (YY.stopImmediatePropagation(), YY.preventDefault(), TY())
        };
        return document.addEventListener("keydown", YY, !0), () => {
          document.removeEventListener("keydown", YY, !0)
        }
      }), [bY, TY]), (0, HY.d)(!0, "click" === bY, "EmoteWheelOverlay"), (0, lY.useEffect)((() => {
        if ("hold" === bY) return ZY.gameBridge.send("holdEmoteWheel", !0), () => {
          ZY.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [bY]), (0, lY.useEffect)((() => {
        if ("hold" !== bY) return;
        const YY = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          QY = eY.o * YY,
          lY = eY.l * YY,
          HY = YY => {
            let bY = uY.current.x + YY.movementX,
              HY = uY.current.y + YY.movementY;
            const vY = Math.hypot(bY, HY);
            if (vY > QY) {
              const YY = QY / vY;
              bY *= YY, HY *= YY
            }
            uY.current = {
              x: bY,
              y: HY
            }, gY(function(YY, QY, bY, lY) {
              if (Math.hypot(YY, QY) < bY) return null;
              const HY = (0, eY.q)(YY, QY, pY.l);
              return null === lY[HY] ? null : HY
            }(bY, HY, lY, EY))
          };
        return document.addEventListener("mousemove", HY), () => {
          document.removeEventListener("mousemove", HY)
        }
      }), [bY, EY, gY]);
      const JY = null === bY,
        kY = !JY || UY;
      if ((0, lY.useLayoutEffect)((() => {
          var YY;
          null === (YY = OY.current) || void 0 === YY || YY.toggleAttribute("inert", JY)
        }), [JY, kY]), !kY) return null;
      const YQ = JY ? IY : "hold" === bY || "pad" === bY ? cY : null,
        QQ = (0, xY.j)(EY, JY ? IY : cY, YY);
      return (0, PY.jsx)("div", {
        ref: OY,
        className: (0, xY.m)({
          closed: JY,
          closedDrawing: NY,
          closedHighlight: null !== IY,
          pad: "pad" === bY
        }),
        "aria-hidden": !!JY || void 0,
        onMouseDown: JY ? void 0 : YY => {
          YY.target === YY.currentTarget && TY()
        },
        children: (0, PY.jsx)(xY.b, {
          slots: EY,
          highlightedSlotIdx: YQ,
          centreLabel: QQ,
          onSelect: JY ? void 0 : YY => {
            TY(), RY(YY)
          }
        }, sY)
      })
    }))
  },
  11876: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      g: () => vY
    });
    var lY = bY(2525);
    const HY = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      vY = YY => "string" === typeof YY.icon && "" !== YY.icon && "string" === typeof YY.keycode && HY.test(YY.keycode),
      qY = YY => "Space" === YY ? "_" : lY.j[YY]
  },
  11927: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY
    });
    var lY = bY(16);

    function HY() {
      return !lY.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11957: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      h: () => FY,
      i: () => oY,
      k: () => DY,
      l: () => xY,
      m: () => eY,
      o: () => KY
    });
    var lY = bY(64),
      HY = bY(4163),
      vY = bY(18),
      qY = bY(16),
      BY = bY(11960),
      VY = bY(11948),
      yY = bY(945),
      pY = bY(4770);
    const ZY = 2e3,
      fY = 2,
      CY = 8;

    function oY(YY, QY) {
      let {
        lowPriority: bY = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const lY = YY.map((YY => {
        const QY = new Image;
        return bY && (QY.fetchPriority = "low"), QY.src = YY, QY.decode().catch((() => {}))
      }));
      return new Promise((YY => {
        const bY = setTimeout((() => {
          YY("timed out")
        }), QY);
        Promise.all(lY).then((() => {
          clearTimeout(bY), YY("decoded")
        }))
      }))
    }

    function FY(YY) {
      let QY = 0,
        bY = 0;
      const lY = () => {
        QY++, QY > fY ? YY() : bY = requestAnimationFrame(lY)
      };
      return bY = requestAnimationFrame(lY), () => {
        cancelAnimationFrame(bY)
      }
    }

    function xY(YY) {
      let QY = () => {};
      const bY = () => {
        QY = (0, yY.d)((QY => {
          QY.timeRemaining() < CY ? bY() : YY()
        }))
      };
      return bY(), () => {
        QY()
      }
    }

    function KY(YY, QY) {
      let bY = () => {},
        lY = null;
      const HY = () => {
        bY = YY((() => {
          const YY = (0, pY.h)();
          null !== YY ? (lY = YY, QY(YY)) : bY = (0, pY.A)(HY)
        }))
      };
      return HY(), () => {
        var YY;
        bY(), null === (YY = lY) || void 0 === YY || YY()
      }
    }

    function eY(YY, QY) {
      return KY((QY => function(YY, QY) {
        let bY, lY = !1,
          HY = () => {};
        const vY = () => {
          if (lY) return;
          const qY = YY.pollMsUntilIdle();
          qY > 0 ? bY = setTimeout(vY, qY) : HY = (0, yY.d)((bY => {
            lY || (bY.timeRemaining() < CY || YY.pollMsUntilIdle() > 0 ? vY() : QY())
          }))
        };
        return vY(), () => {
          lY = !0, clearTimeout(bY), HY()
        }
      }(YY, QY)), QY)
    }

    function DY(YY, QY) {
      let {
        drawsOnShow: bY = !1,
        keepsWatching: yY = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pY = bY || yY,
        ZY = (0, HY.h)(),
        [fY, CY] = (0, lY.useState)((() => ZY.shown || !pY && qY.d.get("isAppSkipped"))),
        [oY, xY] = (0, lY.useState)(!1);
      return (0, lY.useEffect)((() => {
        if (fY) return;
        let bY, lY = !1,
          HY = () => {},
          oY = performance.now(),
          KY = () => {},
          DY = !pY,
          GY = null,
          AY = null,
          LY = !1,
          mY = null,
          PY = () => {};
        const rY = () => {
            var YY;
            PY(), null === (YY = mY) || void 0 === YY || YY.stop(), mY = null
          },
          jY = QY => {
            lY || (lY = !0, rY(), CY(!0), (0, BY.A)(YY, QY, performance.now() - oY))
          },
          cY = pY ? () => {} : ZY.whenShown((() => {
            jY("cut short as the in-game UI showed")
          })),
          hY = vY.n.subscribe("appManagerUpdated|isAppSkipped", (QY => {
            if (QY && DY && yY && null !== AY) bY = AY, DY = !1, LY = !0, HY(), HY = () => {}, rY(), PY = () => {}, xY(!0), GY = bY, (0, BY.A)(YY, "paused by a full-screen prompt", performance.now() - oY);
            else if (QY && DY) jY("cut short by a full-screen prompt");
            else if (!QY && null !== GY) {
              const YY = GY;
              GY = null, YY()
            }
            var bY
          }));
        return DY && qY.d.get("isAppSkipped") && jY("cut short by a full-screen prompt"), lY || QY({
          over: () => lY,
          paused: () => LY,
          afterFrames: YY => {
            LY || (HY = FY((() => {
              lY || LY || YY()
            })))
          },
          whenShown: YY => {
            const QY = () => {
              lY || (DY = !0, LY ? (LY = !1, YY(), xY(!1)) : (oY = performance.now(), YY()))
            };
            yY && (AY = QY), KY = ZY.whenShown((() => {
              qY.d.get("isAppSkipped") ? GY = QY : QY()
            }))
          },
          whenIdle: YY => {
            LY || (PY = eY(mY ??= (0, VY.e)(), (QY => {
              lY || LY ? QY() : YY(QY)
            })))
          },
          after: (YY, QY) => {
            bY = setTimeout((() => {
              lY || QY()
            }), YY)
          },
          finish: jY
        }), () => {
          lY = !0, clearTimeout(bY), HY(), rY(), cY(), KY(), vY.n.unsubscribe(hY)
        }
      }), []), !fY && !oY
    }
  },
  11920: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      c: () => BY,
      d: () => yY,
      e: () => VY,
      h: () => qY,
      l: () => HY,
      o: () => lY,
      p: () => oY,
      q: () => ZY,
      s: () => pY,
      t: () => fY,
      x: () => CY
    });
    const lY = 14,
      HY = 6,
      vY = (lY + HY) / 2,
      qY = 200,
      BY = qY / 2,
      VY = qY / 2 - 1,
      yY = HY / lY * (qY / 2),
      pY = (YY, QY) => -Math.PI / 2 + 2 * YY * Math.PI / QY,
      ZY = (YY, QY, bY) => {
        const lY = 2 * Math.PI / bY;
        return (Math.round((Math.atan2(QY, YY) + Math.PI / 2) / lY) % bY + bY) % bY
      },
      fY = .5,
      CY = (YY, QY, bY) => Math.hypot(YY.x, YY.y) < fY ? bY : ZY(YY.x, YY.y, QY),
      oY = (YY, QY, bY, lY, HY) => {
        const vY = Math.PI / QY,
          qY = pY(YY, QY),
          BY = qY - vY,
          VY = qY + vY,
          yY = (YY, QY) => `${bY+YY*Math.cos(QY)} ${bY+YY*Math.sin(QY)}`;
        return [`M ${yY(lY,BY)}`, `L ${yY(HY,BY)}`, `A ${HY} ${HY} 0 0 1 ${yY(HY,VY)}`, `L ${yY(lY,VY)}`, `A ${lY} ${lY} 0 0 0 ${yY(lY,BY)}`, "Z"].join(" ")
      }
  },
  11945: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY,
      g: () => CY,
      k: () => oY
    });
    var lY = bY(64),
      HY = bY(16),
      vY = bY(11948),
      qY = bY(11957),
      BY = bY(4770),
      VY = bY(11913),
      yY = bY(11960),
      pY = bY(1688);
    const ZY = 150,
      fY = 1e3;

    function CY() {
      const YY = (0, pY.m)("wheelClosedDraw");
      return "zero" === YY || "off" === YY ? YY : "nearZero"
    }

    function oY(YY, QY) {
      const [bY, pY] = (0, lY.useState)(!1), [oY, FY] = (0, lY.useState)(!1), [xY, KY] = (0, lY.useState)(null), [eY, DY] = (0, lY.useState)(0), GY = (0, lY.useRef)(null), AY = (0, lY.useRef)(YY);
      AY.current = YY;
      const LY = (0, lY.useRef)(QY);
      LY.current = QY;
      const mY = (0, lY.useRef)(!1),
        PY = (0, lY.useCallback)((() => {
          mY.current && (mY.current = !1, (0, yY.j)(AY.current))
        }), []);
      (0, lY.useEffect)((() => PY), [PY]);
      const rY = (0, lY.useCallback)((YY => {
        const QY = GY.current;
        mY.current = !0, (0, yY.p)(YY, AY.current, null !== QY), null !== QY && (QY(), DY((YY => YY + 1))), pY(!0)
      }), []);
      return (0, lY.useEffect)((() => {
        const YY = CY();
        if ("off" === YY) return void(0, yY.i)();
        const QY = "nearZero" === YY,
          bY = QY ? "closed draw" : "closed raster at opacity 0",
          lY = (0, vY.e)(),
          oY = performance.now();
        let xY, eY = !1,
          DY = () => {},
          mY = () => {};
        const PY = () => {
            DY(), mY(), clearTimeout(xY)
          },
          rY = YY => {
            eY = !0, lY.stop(), (0, yY.l)(YY, performance.now() - oY, QY ? .004 : 0)
          },
          jY = YY => {
            DY = (0, qY.m)(lY, (QY => {
              if (LY.current() || HY.d.get("isAppSkipped")) return QY(), void(xY = setTimeout((() => {
                jY(YY)
              }), fY));
              YY(QY)
            }))
          },
          cY = () => {
            jY((YY => {
              if ((0, BY.r)("emote wheel highlight")) return YY(), void rY("its highlight drawn in the join's waits");
              const lY = (0, VY.n)(AY.current);
              if (lY < 0) return YY(), void rY("with no emote to highlight");
              const HY = () => {
                GY.current = null, KY(null), FY(!1)
              };
              GY.current = () => {
                PY(), HY(), cY()
              }, FY(QY), KY(lY);
              const vY = (0, BY.v)("emote wheel highlight");
              mY = (0, qY.h)((() => {
                xY = setTimeout((() => {
                  HY(), (0, yY.o)(bY, AY.current), QY && vY(), YY(), rY("with its highlight")
                }), ZY)
              }))
            }))
          };
        return jY((YY => {
          pY(!0), FY(QY);
          const lY = (0, BY.v)("emote wheel closed");
          mY = (0, qY.h)((() => {
            FY(!1), (0, yY.o)(bY, AY.current), QY && lY(), YY(), (0, BY.r)("emote wheel highlight") ? rY("its highlight drawn in the join's waits") : (0, qY.i)((0, VY.f)(AY.current), qY.e).then((() => {
              eY || cY()
            }))
          }))
        })), () => {
          eY = !0, PY(), lY.stop(), GY.current = null
        }
      }), []), {
        keptInPlace: bY,
        closedDrawing: oY,
        closedHighlightSlotIdx: xY,
        faceKey: eY,
        noteOpen: rY,
        noteClose: PY
      }
    }
  },
  11995: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY
    });
    var lY = bY(64),
      HY = bY(11894),
      vY = bY(4158);

    function qY() {
      const YY = (0, vY.k)("shopInfo"),
        [, QY] = (0, lY.useState)((() => (0, HY.e)(YY)));
      return (0, vY.h)("shopInfo", (YY => {
        QY((0, HY.e)(YY))
      })), !(0, HY.e)(YY)
    }
  },
  11874: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      h: () => qY,
      i: () => BY,
      k: () => HY
    });
    var lY = bY(11876);
    const HY = YY => {
        const QY = [];
        YY.holdingGun && QY.push({
          kind: "reload"
        }), YY.touchscreenActionButton && QY.push({
          kind: "touchButton",
          label: YY.touchscreenActionButton
        });
        for (const vY of null !== (bY = null === (HY = YY.customButtons) || void 0 === HY ? void 0 : HY.filter(lY.g)) && void 0 !== bY ? bY : []) {
          var bY, HY;
          QY.push({
            kind: "customButton",
            id: vY.id,
            icon: vY.icon,
            description: vY.description
          })
        }
        return QY
      },
      vY = YY => YY.length >= 2,
      qY = YY => "specialAction" !== YY.kind,
      BY = (YY, QY) => {
        if (null === YY || null === QY) return YY === QY;
        if (YY.kind !== QY.kind) return !1;
        switch (YY.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return YY.action === QY.action;
          case "customButton":
            return YY.id === QY.id && YY.icon === QY.icon;
          case "touchButton":
            return YY.label === QY.label
        }
      }
  },
  11866: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      h: () => CY,
      k: () => ZY,
      n: () => oY
    });
    var lY = bY(64),
      HY = bY(18),
      vY = bY(1897),
      qY = bY(11874),
      BY = bY(11884);
    let VY = null;
    const yY = () => VY,
      pY = YY => {
        (0, qY.i)(VY, YY) || (VY = YY, HY.n.Rp(BY.e, VY))
      },
      ZY = () => {
        const [YY, QY] = (0, lY.useState)(yY);
        return (0, vY.e)(BY.e, QY), YY
      };
    let fY = !1;
    const CY = YY => {
        YY !== fY && (fY = YY, HY.n.Rp(BY.i, YY))
      },
      oY = () => {
        const [YY, QY] = (0, lY.useState)(fY);
        return (0, vY.e)(BY.i, QY), YY
      }
  },
  11884: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      e: () => lY,
      i: () => HY,
      j: () => BY,
      m: () => VY,
      q: () => yY,
      r: () => qY
    });
    const lY = "controllerActionHintChanged",
      HY = "controllerActionWheelHintChanged",
      vY = "controllerOpenChat",
      qY = "controllerSneakToggledChanged",
      BY = "controllerAttackLatchedChanged",
      VY = "controllerDropStackHoldChanged",
      yY = "controllerPickBlockHintChanged"
  },
  11818: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => vY,
      l: () => VY,
      o: () => BY
    });
    var lY = bY(1897),
      HY = bY(1853);
    const vY = "controllerInventoryCursorChanged",
      qY = {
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
      BY = () => {
        var YY, QY;
        return (0, lY.f)(vY, null !== (YY = null === (QY = (0, HY.e)()) || void 0 === QY ? void 0 : QY.getInventoryCursorState()) && void 0 !== YY ? YY : qY)
      },
      VY = () => {
        var YY, QY;
        return null !== (YY = null === (QY = (0, HY.e)()) || void 0 === QY ? void 0 : QY.isPadSteppingSlots()) && void 0 !== YY && YY
      }
  },
  11813: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      d: () => BY,
      f: () => VY,
      i: () => qY,
      l: () => vY,
      p: () => pY,
      t: () => ZY
    });
    let lY = null;
    const HY = new Set,
      vY = YY => (lY = YY, () => {
        if (lY === YY) {
          lY = null;
          for (const YY of HY) YY()
        }
      }),
      qY = YY => (HY.add(YY), () => {
        HY.delete(YY)
      }),
      BY = () => lY,
      VY = () => null !== lY;
    let yY = null;
    const pY = YY => {
        yY = YY
      },
      ZY = () => {
        const YY = yY;
        return yY = null, YY
      },
      fY = (YY, QY) => {
        var bY, lY;
        return null !== (bY = null !== (lY = YY.find((YY => YY.element === QY))) && void 0 !== lY ? lY : YY.find((YY => YY.element.contains(QY)))) && void 0 !== bY ? bY : null
      }
  },
  11822: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      e: () => qY
    });
    var lY = bY(64);
    const HY = new WeakMap,
      vY = YY => {
        var QY, bY;
        return null !== (QY = null === (bY = HY.get(YY)) || void 0 === bY ? void 0 : bY.current) && void 0 !== QY ? QY : null
      },
      qY = (YY, QY) => {
        const bY = (0, lY.useRef)(QY);
        bY.current = QY;
        const vY = (0, lY.useRef)(null);
        (0, lY.useEffect)((() => {
          const QY = YY.current,
            lY = vY.current;
          QY !== lY && (lY && HY.get(lY) === bY && HY.delete(lY), vY.current = QY, QY && HY.set(QY, bY))
        })), (0, lY.useEffect)((() => () => {
          const YY = vY.current;
          YY && HY.get(YY) === bY && HY.delete(YY), vY.current = null
        }), [])
      }
  },
  11978: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      e: () => VY,
      f: () => BY
    });
    bY(18);
    var lY = bY(2540),
      HY = bY(1853),
      vY = bY(1843);
    const qY = YY => {
        var QY, bY;
        return (0, vY.k)() && null !== (QY = null === (bY = (0, HY.e)()) || void 0 === bY ? void 0 : bY.getGlyphForNoaAction(YY)) && void 0 !== QY ? QY : null
      },
      BY = "controllerGlyph:",
      VY = YY => YY.startsWith(BY);
    vY.e, lY.f, lY.d
  },
  11256: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      i: () => VY,
      l: () => vY
    });
    const lY = (YY, QY) => {
        var bY, lY;
        return null !== (bY = YY && (null === (lY = Object.getOwnPropertyDescriptor(YY, QY)) || void 0 === lY ? void 0 : lY.get)) && void 0 !== bY ? bY : null
      },
      HY = YY => {
        const QY = YY.vendorName;
        return "string" === typeof QY ? QY : void 0
      },
      vY = YY => {
        const QY = YY;
        return {
          index: QY.index,
          id: QY.id,
          connected: QY.connected,
          mapping: QY.mapping,
          buttons: Array.from(QY.buttons, (YY => ({
            pressed: YY.pressed,
            value: YY.value
          }))),
          axes: Array.from(QY.axes),
          vendorName: HY(YY)
        }
      },
      qY = ((YY, QY) => {
        const bY = lY(YY, "index"),
          vY = lY(YY, "id"),
          qY = lY(YY, "connected"),
          BY = lY(YY, "mapping"),
          VY = lY(YY, "buttons"),
          yY = lY(YY, "axes"),
          pY = lY(QY, "pressed"),
          ZY = lY(QY, "value");
        return bY && vY && qY && BY && VY && yY && pY && ZY ? YY => {
          const QY = VY.call(YY),
            lY = yY.call(YY),
            fY = {
              index: Number(bY.call(YY)),
              id: String(vY.call(YY)),
              connected: !0 === qY.call(YY),
              mapping: String(BY.call(YY)),
              buttons: [],
              axes: [],
              vendorName: HY(YY)
            };
          for (let bY = 0; bY < QY.length; bY++) fY.buttons.push({
            pressed: !0 === pY.call(QY[bY]),
            value: Number(ZY.call(QY[bY]))
          });
          for (let bY = 0; bY < lY.length; bY++) fY.axes.push(Number(lY[bY]));
          return fY
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      BY = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      VY = () => BY ? BY.call(navigator) : []
  },
  11265: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY
    });
    const lY = YY => ({
        pressed: YY,
        value: YY ? 1 : 0
      }),
      HY = YY => {
        const QY = QY => {
            var bY;
            return null !== (bY = YY.buttons[QY]) && void 0 !== bY ? bY : lY(!1)
          },
          bY = QY => {
            var bY;
            return null !== (bY = YY.axes[QY]) && void 0 !== bY ? bY : 0
          },
          HY = YY.axes.length > 9,
          vY = HY ? (YY => {
            const QY = 0 !== YY;
            return {
              up: QY && (YY >= -1 && YY < -.7 || YY >= .95 && YY <= 1),
              right: QY && YY >= -.75 && YY < -.1,
              down: QY && YY >= -.2 && YY < .45,
              left: QY && YY >= .4 && YY <= 1
            }
          })(bY(9)) : {
            up: bY(5) < -.5,
            down: bY(5) > .5,
            left: bY(4) < -.5,
            right: bY(4) > .5
          };
        return {
          ...YY,
          mapping: "standard",
          buttons: [QY(1), QY(2), QY(0), QY(3), QY(4), QY(5), QY(6), QY(7), QY(8), QY(9), QY(10), QY(11), lY(vY.up), lY(vY.down), lY(vY.left), lY(vY.right), QY(12)],
          axes: [bY(0), bY(1), bY(2), bY(HY ? 5 : 3)]
        }
      }
  },
  11844: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      f: () => HY
    });
    let lY = null;
    const HY = function(YY) {
        const QY = {
          cycle: YY,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return lY = QY, () => {
          lY === QY && (lY = null)
        }
      },
      vY = () => {
        var YY;
        return null !== (YY = lY) && void 0 !== YY && YY.canCycle() ? lY.cycle : null
      }
  },
  11938: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      e: () => qY,
      g: () => vY,
      k: () => lY,
      n: () => BY,
      o: () => yY,
      q: () => pY
    });
    const lY = "controllerActionWheelOpen",
      HY = "controllerActionWheelAim",
      vY = "controllerActionWheelCommit",
      qY = "controllerActionWheelClose",
      BY = "controllerActionWheelPick";
    let VY = !1;
    const yY = () => VY,
      pY = YY => {
        VY = YY
      }
  },
  11929: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      e: () => HY
    });
    let lY = 0;
    const HY = () => {
        lY++
      },
      vY = () => lY
  },
  11839: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      f: () => HY,
      g: () => qY,
      i: () => vY,
      m: () => lY,
      p: () => yY
    });
    const lY = "controllerQuickChatWheelOpen",
      HY = "controllerQuickChatWheelAim",
      vY = "controllerQuickChatWheelCommit",
      qY = "controllerQuickChatWheelClose";
    let BY = !1;
    const VY = () => BY,
      yY = YY => {
        BY = YY
      }
  },
  11960: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => oY,
      C: () => wY,
      F: () => CY,
      c: () => xY,
      f: () => FY,
      i: () => GY,
      j: () => uY,
      l: () => KY,
      o: () => gY,
      p: () => iY,
      t: () => PY,
      w: () => eY,
      x: () => DY
    });
    var lY = bY(18),
      HY = bY(11963),
      vY = bY(11968),
      qY = bY(1688);
    const BY = 40;
    let VY = !1,
      yY = null,
      pY = null,
      ZY = 0;

    function fY() {
      let YY = 0;
      return QY => {
        YY >= BY || (YY++, (0, qY.j)("frame", `${QY} at ${(0,vY.d)(performance.now())} ms${YY===BY?" (last of these lines)":""}`))
      }
    }

    function CY() {
      if (ZY = 0, VY) return;
      VY = !0, document.hidden && (yY = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (yY = performance.now(), pY = null) : pY = performance.now()
      }));
      const YY = fY();
      lY.n.subscribe("cameraZoomSet", (QY => {
        0 === ZY && QY > 0 ? YY(`zoom left first person (to ${QY.toFixed(1)})`) : ZY > 0 && 0 === QY && YY("zoom back to first person"), ZY = QY
      }));
      const QY = fY(),
        bY = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [HY, vY] of Object.entries(bY)) lY.n.subscribe(HY, (() => {
        QY(`emote wheel asked for (${vY})`)
      }))
    }

    function oY(YY, QY, bY) {
      (0, qY.p)("frame") && (0, qY.j)("frame", `${YY} prewarm ${QY} after ${Math.round(bY)} ms, at ${(0,vY.d)(performance.now())} ms`)
    }

    function FY(YY, QY) {
      (0, qY.p)("frame") && (0, qY.j)("frame", `chat effect prewarm scope ${YY}, worn in the room: [${QY.join(", ")}], at ${(0,vY.d)(performance.now())} ms`)
    }

    function xY(YY, QY, bY) {
      if ((0, qY.p)("frame")) {
        const lY = "menu" === bY ? "for the menu's tiles" : "for a player present";
        (0, qY.j)("frame", `chat effect prewarm drew ${YY} ${lY} after ${Math.round(QY)} ms, at ${(0,vY.d)(performance.now())} ms`)
      }
    }

    function KY(YY, QY, bY) {
      (0, qY.p)("frame") && (0, qY.j)("frame", `emote wheel drawn closed (opacity ${bY}) ${YY} after ${Math.round(QY)} ms, at ${(0,vY.d)(performance.now())} ms`)
    }

    function eY(YY, QY, bY) {
      (0, qY.p)("frame") && (0, qY.j)("frame", `join wait prewarm ${YY} ${QY} after ${Math.round(bY)} ms, at ${(0,vY.d)(performance.now())} ms`)
    }

    function DY(YY) {
      (0, qY.p)("frame") && (0, qY.j)("frame", `join wait prewarm off (${YY}), at ${(0,vY.d)(performance.now())} ms`)
    }

    function GY() {
      (0, qY.p)("frame") && (0, qY.j)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,vY.d)(performance.now())} ms`)
    }
    const AY = 1e3,
      LY = 5e3,
      mY = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function PY(YY) {
      var QY;
      mY.watching && (mY.frames++, mY.longestMs = Math.max(mY.longestMs, YY), null !== (QY = cY) && void 0 !== QY && QY.tailOver && zY())
    }
    let rY = "unknown",
      jY = null,
      cY = null,
      hY = 0;

    function wY(YY) {
      rY = YY
    }

    function dY(YY) {
      return YY.join(",")
    }

    function gY(YY, QY) {
      jY = {
        atMs: performance.now(),
        by: YY,
        slots: dY(QY)
      }
    }

    function zY() {
      var YY;
      const QY = cY;
      if (null === QY) return;
      cY = null, null !== QY.timer && clearTimeout(QY.timer);
      const {
        longestMs: bY,
        frames: lY
      } = mY;
      mY.watching = !1;
      const HY = performance.now(),
        VY = null !== (YY = QY.closedMs) && void 0 !== YY ? YY : HY,
        yY = `to ${Math.round(HY-VY)} ms after its close ${Math.round(VY-QY.openedMs)} ms in`,
        pY = 0 === lY ? "no drawn frames counted" : `longest frame ${(0,vY.d)(bY)} ms of ${lY}`;
      hY++, (0, qY.j)("frame", `${QY.text}; ${pY} ${yY}${hY===BY?" (last of these lines)":""}`)
    }

    function iY(YY, QY, bY) {
      if (null !== cY && null === cY.closedMs) return;
      if (zY(), !(0, qY.p)("frame") || hY >= BY) return;
      const lY = performance.now(),
        VY = (0, HY.e)(),
        ZY = [`emote wheel opened (${YY}) at ${(0,vY.d)(lY)} ms`];
      null === jY ? ZY.push("never drawn before", null === VY ? "no render loss" : "a render loss before") : ZY.push(`last drawn ${Math.round(lY-jY.atMs)} ms before (${jY.by})`, jY.slots === dY(QY) ? "slots same" : "slots changed", null !== VY && VY >= jY.atMs ? "a render loss since" : "no render loss since"), ZY.push(bY ? "face drawn afresh" : "face same", function(YY) {
        return null === yY ? "page not hidden since the frame topic started" : null === pY ? `page hidden ${Math.round(YY-yY)} ms before, not shown since` : `page last hidden ${Math.round(YY-yY)} ms before (for ${Math.round(pY-yY)} ms)`
      }(lY), `backend ${rY}`), cY = {
        openedMs: lY,
        closedMs: null,
        tailOver: !1,
        text: ZY.join(", "),
        timer: null
      }, mY.longestMs = 0, mY.frames = 0, mY.watching = !0
    }

    function uY(YY) {
      gY("open", YY);
      const QY = cY;
      null !== QY && null === QY.closedMs && (QY.closedMs = performance.now(), QY.timer = setTimeout((() => {
        QY.tailOver = !0, QY.timer = setTimeout(zY, LY)
      }), AY))
    }
  },
  11948: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => fY
    });
    var lY = bY(1626),
      HY = bY(2305),
      vY = bY(11256),
      qY = bY(1867),
      BY = bY(11265);
    const VY = 2e3,
      yY = 300,
      pY = .25,
      ZY = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function fY() {
      let YY = performance.now();
      const QY = new Set,
        bY = new Set,
        fY = lY => {
          YY = performance.now(), lY instanceof KeyboardEvent ? "keyup" === lY.type ? ("Meta" === lY.key && QY.clear(), QY.delete(lY.code)) : lY.metaKey || QY.add(lY.code) : "pointerdown" === lY.type ? bY.add(lY.pointerId) : "pointerup" !== lY.type && "pointercancel" !== lY.type || bY.delete(lY.pointerId)
        },
        CY = () => {
          QY.clear(), bY.clear()
        };
      for (const lY of ZY) window.addEventListener(lY, fY, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", CY), {
        pollMsUntilIdle: () => {
          const ZY = performance.now();
          return (QY.size > 0 || bY.size > 0 || "visible" !== document.visibilityState || (0, HY.i)(document.activeElement) || function() {
            let YY = [];
            try {
              YY = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const QY of YY) {
              if (!QY) continue;
              const YY = (0, vY.l)(QY),
                bY = (0, qY.c)(YY) ? (0, BY.b)(YY) : YY,
                lY = "standard" === bY.mapping ? bY.axes.slice(0, 4) : [];
              if (bY.buttons.some((YY => YY.pressed)) || lY.some((YY => Math.abs(YY) > pY))) return !0
            }
            return !1
          }()) && (YY = ZY), Math.max(0, YY + ((0, lY.n)() ? yY : VY) - ZY)
        },
        stop: () => {
          for (const YY of ZY) window.removeEventListener(YY, fY, {
            capture: !0
          });
          window.removeEventListener("blur", CY)
        }
      }
    }
  },
  11894: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY
    });
    var lY = bY(11898),
      HY = bY(739),
      vY = bY(802);

    function qY(YY) {
      var QY, bY;
      if ((0, HY.E)(YY)) return !0;
      const qY = null !== (QY = null === (bY = vY.siteUsedData[vY.siteUsed]) || void 0 === bY ? void 0 : bY.adConfig.showRewardedAds) && void 0 !== QY && QY;
      for (const HY in YY) {
        const QY = YY[HY];
        if (null !== QY && void 0 !== QY && QY.items)
          for (const YY in QY.items)
            if ((0, lY.n)(QY.items[YY], qY)) return !1
      }
      return !0
    }
  },
  11976: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);