export const id = 183;
export const ids = [183];
export const modules = {
  11594: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => IN,
      g: () => DN,
      j: () => pN
    });
    var tN = eN(77),
      ON = eN(6499),
      VN = eN(1373),
      uN = eN(1791),
      KN = eN(27),
      HN = eN(5893),
      FN = eN(3072),
      fN = eN(772),
      rN = eN(2428),
      dN = eN(2502),
      LN = eN(1441),
      BN = eN(21),
      jN = eN(2004),
      TN = eN(1354),
      hN = eN.n(TN),
      RN = eN(4635),
      XN = eN(11597),
      YN = eN(1521);

    function gN(NN) {
      return (0, XN.s)(NN, fN.m, XN.g, XN.h, XN.i)
    }

    function JN(NN) {
      let {
        slots: nN,
        highlightedSlotIdx: eN,
        centreLabel: tN,
        onSelect: ON
      } = NN;
      const {
        t: VN
      } = (0, LN.D)();
      return (0, YN.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * XN.q + "rem",
          height: 2 * XN.q + "rem"
        },
        children: [(0, YN.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${XN.j} ${XN.j}`,
          children: [nN.map(((NN, nN) => (0, YN.jsx)("path", {
            d: gN(nN),
            className: hN()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: nN === eN,
              EmoteWheelWedgeDisabled: null === NN
            }),
            onClick: nN => {
              nN.stopPropagation(), null !== NN && (null === ON || void 0 === ON || ON(NN))
            },
            "aria-label": null !== NN ? (0, FN.h)(NN).displayName : VN("emotes:emptySlot")
          }, nN))), (0, YN.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: XN.g,
            cy: XN.g,
            r: XN.i
          }), (0, YN.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: XN.g,
            cy: XN.g,
            r: XN.h
          }), null !== eN && (0, YN.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: gN(eN)
          })]
        }), nN.map(((NN, nN) => {
          const tN = (0, XN.y)(nN, fN.m),
            ON = XN.d * Math.cos(tN),
            VN = XN.d * Math.sin(tN);
          return (0, YN.jsx)("div", {
            className: hN()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: nN === eN,
              EmoteWheelSlotIconDisabled: null === NN
            }),
            style: {
              left: `calc(50% + ${ON}rem)`,
              top: `calc(50% + ${VN}rem)`,
              backgroundImage: null !== NN ? `url(${(0,RN.g)("emote",NN)})` : void 0
            },
            "aria-hidden": !0
          }, nN)
        })), (0, YN.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: tN
        })]
      })
    }
    var iN = eN(11605),
      wN = eN(11608),
      ZN = eN(11502),
      bN = eN(11617),
      GN = eN(4252),
      sN = eN(11625),
      cN = eN(11632),
      oN = eN(11634),
      yN = eN(2892);

    function CN(NN, nN) {
      const [eN, ON] = (0, tN.useState)(!1), [VN, uN] = (0, tN.useState)(!1), [KN, HN] = (0, tN.useState)(null), [FN, fN] = (0, tN.useState)(0), rN = (0, tN.useRef)(null), dN = (0, tN.useRef)(NN);
      dN.current = NN;
      const LN = (0, tN.useRef)(nN);
      LN.current = nN;
      const jN = (0, tN.useCallback)((() => {
        const NN = rN.current;
        null !== NN && (NN(), fN((NN => NN + 1))), ON(!0)
      }), []);
      return (0, tN.useEffect)((() => {
        const NN = function() {
          const NN = (0, yN.m)("wheelClosedDraw");
          return "zero" === NN || "off" === NN ? NN : "nearZero"
        }();
        if ("off" === NN) return void(0, oN.d)();
        const nN = "nearZero" === NN,
          eN = (0, sN.b)(),
          tN = performance.now();
        let VN, KN = !1,
          FN = () => {},
          fN = () => {};
        const jN = () => {
            FN(), fN(), clearTimeout(VN)
          },
          TN = NN => {
            KN = !0, eN.stop(), (0, oN.f)(NN, performance.now() - tN, nN ? .004 : 0)
          },
          hN = NN => {
            FN = (0, cN.j)(eN, (() => {
              LN.current() || BN.d.get("isAppSkipped") ? VN = setTimeout((() => {
                hN(NN)
              }), 1e3) : NN()
            }))
          },
          XN = () => {
            hN((() => {
              const NN = dN.current.findIndex((NN => null !== NN));
              if (NN < 0) return void TN("with no emote to highlight");
              const eN = () => {
                rN.current = null, HN(null), uN(!1)
              };
              rN.current = () => {
                jN(), eN(), XN()
              }, uN(nN), HN(NN), fN = (0, cN.e)((() => {
                VN = setTimeout((() => {
                  eN(), TN("with its highlight")
                }), 150)
              }))
            }))
          };
        return hN((() => {
          ON(!0), uN(nN), fN = (0, cN.e)((() => {
            uN(!1), (0, cN.f)(function(NN) {
              return NN.flatMap((NN => {
                const nN = null !== NN ? (0, RN.g)("emote", NN) : null;
                return null !== nN ? [nN] : []
              }))
            }(dN.current), cN.c).then((() => {
              KN || XN()
            }))
          }))
        })), () => {
          KN = !0, jN(), eN.stop(), rN.current = null
        }
      }), []), {
        keptInPlace: eN,
        closedDrawing: VN,
        closedHighlightSlotIdx: KN,
        faceKey: FN,
        noteOpen: jN
      }
    }
    eN(11649);
    let MN = null;

    function DN() {
      return null !== MN
    }

    function pN() {
      return "pad" === MN
    }

    function vN() {
      return "inGame" === BN.d.get("gameState") && !(0, jN.s)()
    }
    const IN = (0, tN.memo)((function() {
      const {
        t: NN
      } = (0, LN.D)(), {
        userContext: nN
      } = (0, VN.b)(), [eN, BN] = (0, tN.useState)(null), [TN, RN] = (0, tN.useState)(null), gN = (0, tN.useRef)(null), sN = (0, tN.useCallback)((NN => {
        gN.current = NN, RN(NN)
      }), []), cN = (0, tN.useRef)(0), oN = (0, tN.useRef)(null), yN = (0, tN.useRef)({
        x: 0,
        y: 0
      }), pN = (0, tN.useRef)(null), [IN, SN] = (0, tN.useState)(0), kN = (0, tN.useMemo)((() => function(NN) {
        const nN = [];
        for (let tN = 0; tN < fN.m; tN++) {
          var eN;
          nN.push(null !== (eN = NN[tN]) && void 0 !== eN ? eN : null)
        }
        return nN
      }((0, GN.p)(nN))), [nN, IN, nN.getOwnedCosmeticPacks(), nN.dailyDrop]), {
        keptInPlace: UN,
        closedDrawing: QN,
        closedHighlightSlotIdx: lN,
        faceKey: xN,
        noteOpen: aN
      } = CN(kN, DN);
      (0, dN.c)("cosmeticsUpdated", (NN => {
        NN.some((NN => NN.local && "emote" === NN.eO)) && SN((NN => NN + 1))
      }));
      const PN = (0, tN.useRef)(!1),
        EN = (0, tN.useCallback)((function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === NN && (0, wN.h)(), PN.current = nN, aN(), yN.current = {
            x: 0,
            y: 0
          }, sN(null), BN(NN)
        }), [sN, aN]),
        mN = (0, tN.useCallback)((() => {
          BN(null), sN(null), yN.current = {
            x: 0,
            y: 0
          }
        }), [sN]),
        WN = (0, tN.useCallback)((NN => {
          if (Date.now() < cN.current) return;
          const nN = (0, FN.h)(NN),
            eN = !!nN.holdUntilMove,
            tN = eN ? 600 : Math.ceil(1e3 * nN.animation.animation_length / FN.c) + 200;
          cN.current = Date.now() + tN, oN.current = NN, rN.gameBridge.send("playEmote", NN), rN.gameBridge.send("applyTemporaryThirdPerson", eN ? {} : {
            durationMs: tN
          })
        }), []);
      (0, uN.e)("requestToggleEmoteWheel", (() => {
        null === eN ? vN() && EN("click") : mN()
      })), (0, uN.e)("requestEmoteWheelHoldOpen", (() => {
        null === eN && vN() && EN((0, iN.e)() ? "hold" : "click")
      })), (0, uN.e)("requestEmoteWheelPadOpen", (NN => {
        null !== eN || !vN() || (0, ZN.d)() || (0, bN.n)() || EN("pad", NN)
      })), (0, uN.e)("requestEmoteRepeatLast", (() => {
        if (null !== eN || !vN() || (0, ZN.d)() || (0, bN.n)()) return;
        const NN = oN.current;
        null !== NN && kN.includes(NN) ? WN(NN) : EN("pad", !0)
      }));
      const zN = () => {
        const NN = gN.current,
          nN = null !== NN ? kN[NN] : null;
        null !== nN && "pad" === eN && Date.now() < cN.current || (mN(), null !== nN && WN(nN))
      };
      (0, uN.e)("emoteWheelPadAim", (NN => {
        if ("pad" !== eN) return;
        const nN = (0, XN.C)(NN, fN.m, gN.current);
        sN(null !== nN && null !== kN[nN] ? nN : null)
      })), (0, uN.e)("requestEmoteWheelPadCommit", (NN => {
        "pad" !== eN || NN && PN.current || zN()
      })), (0, uN.e)("appManagerUpdated|activeInputDevice", (NN => {
        null !== eN && "pad" === eN !== ("gamepad" === NN) && mN()
      })), (0, tN.useLayoutEffect)((() => (MN = eN, (0, HN.x)("emoteWheel", "pad" === eN), KN.k.dr(HN.o), () => {
        MN = null, (0, HN.x)("emoteWheel", !1), KN.k.dr(HN.o)
      })), [eN]), (0, uN.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === eN && zN()
      })), (0, uN.e)("requestEmoteWheelClose", (() => {
        null !== eN && mN()
      })), (0, uN.e)("appManagerUpdated|gameState", (NN => {
        "inGame" !== NN && mN()
      }));
      const qN = () => {
        (0, jN.s)() && mN()
      };
      (0, uN.e)("appManagerUpdated|openEverythingMenuName", qN), (0, uN.e)("appManagerUpdated|openInGameMenuName", qN), (0, uN.e)("pointerLockUpdate", (NN => {
        NN || "hold" !== eN || mN()
      })), (0, tN.useEffect)((() => {
        if (null === eN) return;
        const NN = NN => {
          "Escape" === NN.key && (NN.stopImmediatePropagation(), NN.preventDefault(), mN())
        };
        return document.addEventListener("keydown", NN, !0), () => {
          document.removeEventListener("keydown", NN, !0)
        }
      }), [eN, mN]), (0, ON.e)(!0, "click" === eN, "EmoteWheelOverlay"), (0, tN.useEffect)((() => {
        if ("hold" === eN) return rN.gameBridge.send("holdEmoteWheel", !0), () => {
          rN.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [eN]), (0, tN.useEffect)((() => {
        if ("hold" !== eN) return;
        const NN = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          nN = XN.q * NN,
          tN = XN.n * NN,
          ON = NN => {
            let eN = yN.current.x + NN.movementX,
              ON = yN.current.y + NN.movementY;
            const VN = Math.hypot(eN, ON);
            if (VN > nN) {
              const NN = nN / VN;
              eN *= NN, ON *= NN
            }
            yN.current = {
              x: eN,
              y: ON
            }, sN(function(NN, nN, eN, tN) {
              if (Math.hypot(NN, nN) < eN) return null;
              const ON = (0, XN.v)(NN, nN, fN.m);
              return null === tN[ON] ? null : ON
            }(eN, ON, tN, kN))
          };
        return document.addEventListener("mousemove", ON), () => {
          document.removeEventListener("mousemove", ON)
        }
      }), [eN, kN, sN]);
      const AN = null === eN,
        Nn = !AN || UN;
      if ((0, tN.useLayoutEffect)((() => {
          var NN;
          null === (NN = pN.current) || void 0 === NN || NN.toggleAttribute("inert", AN)
        }), [AN, Nn]), !Nn) return null;
      const nn = AN ? lN : "hold" === eN || "pad" === eN ? TN : null,
        en = function(NN, nN, eN) {
          const tN = null !== nN ? NN[nN] : null;
          return null !== tN ? (0, FN.h)(tN).displayName : eN("emotes:pickEmote")
        }(kN, AN ? lN : TN, NN);
      return (0, YN.jsx)("div", {
        ref: pN,
        className: hN()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
          EmoteWheelOverlayPad: "pad" === eN,
          EmoteWheelOverlayClosed: AN,
          EmoteWheelOverlayClosedDrawing: AN && QN,
          EmoteWheelOverlayClosedHighlight: AN && null !== lN
        }),
        "aria-hidden": !!AN || void 0,
        onMouseDown: AN ? void 0 : NN => {
          NN.target === NN.currentTarget && mN()
        },
        children: (0, YN.jsx)(JN, {
          slots: kN,
          highlightedSlotIdx: nn,
          centreLabel: en,
          onSelect: AN ? void 0 : NN => {
            mN(), WN(NN)
          }
        }, xN)
      })
    }))
  },
  11545: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      c: () => VN
    });
    var tN = eN(2409);
    const ON = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      VN = NN => "string" === typeof NN.icon && "" !== NN.icon && "string" === typeof NN.keycode && ON.test(NN.keycode),
      uN = NN => "Space" === NN ? "_" : tN.i[NN]
  },
  11605: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(21);

    function ON() {
      return !tN.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11632: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => fN,
      e: () => BN,
      f: () => LN,
      i: () => TN,
      j: () => jN
    });
    var tN = eN(77),
      ON = eN(4013),
      VN = eN(27),
      uN = eN(21),
      KN = eN(11634),
      HN = eN(11625),
      FN = eN(906);
    const fN = 2e3,
      rN = 2,
      dN = 8;

    function LN(NN, nN) {
      let {
        lowPriority: eN = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const tN = NN.map((NN => {
        const nN = new Image;
        return eN && (nN.fetchPriority = "low"), nN.src = NN, nN.decode().catch((() => {}))
      }));
      return new Promise((NN => {
        const eN = setTimeout((() => {
          NN("timed out")
        }), nN);
        Promise.all(tN).then((() => {
          clearTimeout(eN), NN("decoded")
        }))
      }))
    }

    function BN(NN) {
      let nN = 0,
        eN = 0;
      const tN = () => {
        nN++, nN > rN ? NN() : eN = requestAnimationFrame(tN)
      };
      return eN = requestAnimationFrame(tN), () => {
        cancelAnimationFrame(eN)
      }
    }

    function jN(NN, nN) {
      let eN, tN = !1,
        ON = () => {};
      const VN = () => {
        if (tN) return;
        const uN = NN.pollMsUntilIdle();
        uN > 0 ? eN = setTimeout(VN, uN) : ON = (0, FN.b)((eN => {
          tN || (eN.timeRemaining() < dN || NN.pollMsUntilIdle() > 0 ? VN() : nN())
        }))
      };
      return VN(), () => {
        tN = !0, clearTimeout(eN), ON()
      }
    }

    function TN(NN, nN) {
      let {
        drawsOnShow: eN = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const FN = (0, ON.l)(),
        [fN, rN] = (0, tN.useState)((() => FN.shown || !eN && uN.d.get("isAppSkipped")));
      return (0, tN.useEffect)((() => {
        if (fN) return;
        let tN, ON = !1,
          dN = () => {},
          LN = performance.now(),
          TN = () => {},
          hN = !eN,
          RN = null,
          XN = null,
          YN = () => {};
        const gN = () => {
            var NN;
            YN(), null === (NN = XN) || void 0 === NN || NN.stop(), XN = null
          },
          JN = nN => {
            ON || (ON = !0, gN(), rN(!0), (0, KN.j)(NN, nN, performance.now() - LN))
          },
          iN = eN ? () => {} : FN.whenShown((() => {
            JN("cut short as the in-game UI showed")
          })),
          wN = VN.k.subscribe("appManagerUpdated|isAppSkipped", (NN => {
            if (NN && hN) JN("cut short by a full-screen prompt");
            else if (!NN && null !== RN) {
              const NN = RN;
              RN = null, NN()
            }
          }));
        return hN && uN.d.get("isAppSkipped") && JN("cut short by a full-screen prompt"), ON || nN({
          over: () => ON,
          afterFrames: NN => {
            dN = BN((() => {
              ON || NN()
            }))
          },
          whenShown: NN => {
            const nN = () => {
              ON || (hN = !0, LN = performance.now(), NN())
            };
            TN = FN.whenShown((() => {
              uN.d.get("isAppSkipped") ? RN = nN : nN()
            }))
          },
          whenIdle: NN => {
            YN = jN(XN ??= (0, HN.b)(), (() => {
              ON || NN()
            }))
          },
          after: (NN, nN) => {
            tN = setTimeout((() => {
              ON || nN()
            }), NN)
          },
          finish: JN
        }), () => {
          ON = !0, clearTimeout(tN), dN(), gN(), iN(), TN(), VN.k.unsubscribe(wN)
        }
      }), []), !fN
    }
  },
  11597: (NN, nN, eN) => {
    eN.d(nN, {
      B: () => dN,
      C: () => LN,
      d: () => VN,
      g: () => KN,
      h: () => FN,
      i: () => HN,
      j: () => uN,
      n: () => ON,
      q: () => tN,
      s: () => BN,
      v: () => rN,
      y: () => fN
    });
    const tN = 14,
      ON = 6,
      VN = (tN + ON) / 2,
      uN = 200,
      KN = uN / 2,
      HN = uN / 2 - 1,
      FN = ON / tN * (uN / 2),
      fN = (NN, nN) => -Math.PI / 2 + 2 * NN * Math.PI / nN,
      rN = (NN, nN, eN) => {
        const tN = 2 * Math.PI / eN;
        return (Math.round((Math.atan2(nN, NN) + Math.PI / 2) / tN) % eN + eN) % eN
      },
      dN = .5,
      LN = (NN, nN, eN) => Math.hypot(NN.x, NN.y) < dN ? eN : rN(NN.x, NN.y, nN),
      BN = (NN, nN, eN, tN, ON) => {
        const VN = Math.PI / nN,
          uN = fN(NN, nN),
          KN = uN - VN,
          HN = uN + VN,
          FN = (NN, nN) => `${eN+NN*Math.cos(nN)} ${eN+NN*Math.sin(nN)}`;
        return [`M ${FN(tN,KN)}`, `L ${FN(ON,KN)}`, `A ${ON} ${ON} 0 0 1 ${FN(ON,HN)}`, `L ${FN(tN,HN)}`, `A ${tN} ${tN} 0 0 0 ${FN(tN,KN)}`, "Z"].join(" ")
      }
  },
  11658: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN
    });
    var tN = eN(77),
      ON = eN(11572),
      VN = eN(4004);

    function uN() {
      const NN = (0, VN.k)("shopInfo"),
        [, nN] = (0, tN.useState)((() => (0, ON.e)(NN)));
      return (0, VN.i)("shopInfo", (NN => {
        nN((0, ON.e)(NN))
      })), !(0, ON.e)(NN)
    }
  },
  11536: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      i: () => uN,
      m: () => KN,
      n: () => ON
    });
    var tN = eN(11545);
    const ON = NN => {
        const nN = [];
        NN.holdingGun && nN.push({
          kind: "reload"
        }), NN.touchscreenActionButton && nN.push({
          kind: "touchButton",
          label: NN.touchscreenActionButton
        });
        for (const VN of null !== (eN = null === (ON = NN.customButtons) || void 0 === ON ? void 0 : ON.filter(tN.c)) && void 0 !== eN ? eN : []) {
          var eN, ON;
          nN.push({
            kind: "customButton",
            id: VN.id,
            icon: VN.icon,
            description: VN.description
          })
        }
        return nN
      },
      VN = NN => NN.length >= 2,
      uN = NN => "specialAction" !== NN.kind,
      KN = (NN, nN) => {
        if (null === NN || null === nN) return NN === nN;
        if (NN.kind !== nN.kind) return !1;
        switch (NN.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return NN.action === nN.action;
          case "customButton":
            return NN.id === nN.id && NN.icon === nN.icon;
          case "touchButton":
            return NN.label === nN.label
        }
      }
  },
  11528: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      f: () => LN,
      g: () => rN,
      k: () => BN
    });
    var tN = eN(77),
      ON = eN(27),
      VN = eN(1791),
      uN = eN(11536),
      KN = eN(11553);
    let HN = null;
    const FN = () => HN,
      fN = NN => {
        (0, uN.m)(HN, NN) || (HN = NN, ON.k.dr(KN.h, HN))
      },
      rN = () => {
        const [NN, nN] = (0, tN.useState)(FN);
        return (0, VN.e)(KN.h, nN), NN
      };
    let dN = !1;
    const LN = NN => {
        NN !== dN && (dN = NN, ON.k.dr(KN.l, NN))
      },
      BN = () => {
        const [NN, nN] = (0, tN.useState)(dN);
        return (0, VN.e)(KN.l, nN), NN
      }
  },
  11553: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      h: () => tN,
      l: () => ON,
      p: () => KN,
      r: () => HN,
      s: () => FN,
      v: () => uN
    });
    const tN = "controllerActionHintChanged",
      ON = "controllerActionWheelHintChanged",
      VN = "controllerOpenChat",
      uN = "controllerSneakToggledChanged",
      KN = "controllerAttackLatchedChanged",
      HN = "controllerDropStackHoldChanged",
      FN = "controllerPickBlockHintChanged"
  },
  11476: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN,
      h: () => HN,
      j: () => KN
    });
    var tN = eN(1791),
      ON = eN(1745);
    const VN = "controllerInventoryCursorChanged",
      uN = {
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
      KN = () => {
        var NN, nN;
        return (0, tN.f)(VN, null !== (NN = null === (nN = (0, ON.f)()) || void 0 === nN ? void 0 : nN.getInventoryCursorState()) && void 0 !== NN ? NN : uN)
      },
      HN = () => {
        var NN, nN;
        return null !== (NN = null === (nN = (0, ON.f)()) || void 0 === nN ? void 0 : nN.isPadSteppingSlots()) && void 0 !== NN && NN
      }
  },
  11472: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => dN,
      h: () => KN,
      j: () => HN,
      l: () => uN,
      o: () => VN,
      r: () => fN,
      t: () => rN
    });
    let tN = null;
    const ON = new Set,
      VN = NN => (tN = NN, () => {
        if (tN === NN) {
          tN = null;
          for (const NN of ON) NN()
        }
      }),
      uN = NN => (ON.add(NN), () => {
        ON.delete(NN)
      }),
      KN = () => tN,
      HN = () => null !== tN;
    let FN = null;
    const fN = NN => {
        FN = NN
      },
      rN = () => {
        const NN = FN;
        return FN = null, NN
      },
      dN = (NN, nN) => {
        var eN, tN;
        return null !== (eN = null !== (tN = NN.find((NN => NN.element === nN))) && void 0 !== tN ? tN : NN.find((NN => NN.element.contains(nN)))) && void 0 !== eN ? eN : null
      }
  },
  11482: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      g: () => uN
    });
    var tN = eN(77);
    const ON = new WeakMap,
      VN = NN => {
        var nN, eN;
        return null !== (nN = null === (eN = ON.get(NN)) || void 0 === eN ? void 0 : eN.current) && void 0 !== nN ? nN : null
      },
      uN = (NN, nN) => {
        const eN = (0, tN.useRef)(nN);
        eN.current = nN;
        const VN = (0, tN.useRef)(null);
        (0, tN.useEffect)((() => {
          const nN = NN.current,
            tN = VN.current;
          nN !== tN && (tN && ON.get(tN) === eN && ON.delete(tN), VN.current = nN, nN && ON.set(nN, eN))
        })), (0, tN.useEffect)((() => () => {
          const NN = VN.current;
          NN && ON.get(NN) === eN && ON.delete(NN), VN.current = null
        }), [])
      }
  },
  11653: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      g: () => FN,
      h: () => rN,
      i: () => fN,
      m: () => HN,
      o: () => LN
    });
    var tN = eN(27),
      ON = eN(2419),
      VN = eN(1745),
      uN = eN(1729);
    const KN = NN => {
        var nN, eN;
        return (0, uN.g)() && null !== (nN = null === (eN = (0, VN.f)()) || void 0 === eN ? void 0 : eN.getGlyphForNoaAction(NN)) && void 0 !== nN ? nN : null
      },
      HN = "controllerGlyph:",
      FN = NN => {
        var nN, eN;
        return null !== (nN = null === (eN = (0, VN.f)()) || void 0 === eN ? void 0 : eN.getPadGlyphIconName(NN)) && void 0 !== nN ? nN : `${HN}xbox/${NN}`
      },
      fN = NN => NN.startsWith(HN),
      rN = NN => {
        var nN, eN;
        return fN(NN) && null !== (nN = null === (eN = (0, VN.f)()) || void 0 === eN ? void 0 : eN.getPadGlyphIconUrl(NN)) && void 0 !== nN ? nN : null
      },
      dN = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", uN.b, ON.h, ON.d],
      LN = NN => {
        const nN = dN.map((nN => tN.k.subscribe(nN, NN)));
        return () => {
          for (const NN of nN) tN.k.unsubscribe(NN)
        }
      }
  },
  10936: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      f: () => HN,
      h: () => VN
    });
    const tN = (NN, nN) => {
        var eN, tN;
        return null !== (eN = NN && (null === (tN = Object.getOwnPropertyDescriptor(NN, nN)) || void 0 === tN ? void 0 : tN.get)) && void 0 !== eN ? eN : null
      },
      ON = NN => {
        const nN = NN.vendorName;
        return "string" === typeof nN ? nN : void 0
      },
      VN = NN => {
        const nN = NN;
        return {
          index: nN.index,
          id: nN.id,
          connected: nN.connected,
          mapping: nN.mapping,
          buttons: Array.from(nN.buttons, (NN => ({
            pressed: NN.pressed,
            value: NN.value
          }))),
          axes: Array.from(nN.axes),
          vendorName: ON(NN)
        }
      },
      uN = ((NN, nN) => {
        const eN = tN(NN, "index"),
          VN = tN(NN, "id"),
          uN = tN(NN, "connected"),
          KN = tN(NN, "mapping"),
          HN = tN(NN, "buttons"),
          FN = tN(NN, "axes"),
          fN = tN(nN, "pressed"),
          rN = tN(nN, "value");
        return eN && VN && uN && KN && HN && FN && fN && rN ? NN => {
          const nN = HN.call(NN),
            tN = FN.call(NN),
            dN = {
              index: Number(eN.call(NN)),
              id: String(VN.call(NN)),
              connected: !0 === uN.call(NN),
              mapping: String(KN.call(NN)),
              buttons: [],
              axes: [],
              vendorName: ON(NN)
            };
          for (let eN = 0; eN < nN.length; eN++) dN.buttons.push({
            pressed: !0 === fN.call(nN[eN]),
            value: Number(rN.call(nN[eN]))
          });
          for (let eN = 0; eN < tN.length; eN++) dN.axes.push(Number(tN[eN]));
          return dN
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      KN = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      HN = () => KN ? KN.call(navigator) : []
  },
  10944: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON
    });
    const tN = NN => ({
        pressed: NN,
        value: NN ? 1 : 0
      }),
      ON = NN => {
        const nN = nN => {
            var eN;
            return null !== (eN = NN.buttons[nN]) && void 0 !== eN ? eN : tN(!1)
          },
          eN = nN => {
            var eN;
            return null !== (eN = NN.axes[nN]) && void 0 !== eN ? eN : 0
          },
          ON = NN.axes.length > 9,
          VN = ON ? (NN => {
            const nN = 0 !== NN;
            return {
              up: nN && (NN >= -1 && NN < -.7 || NN >= .95 && NN <= 1),
              right: nN && NN >= -.75 && NN < -.1,
              down: nN && NN >= -.2 && NN < .45,
              left: nN && NN >= .4 && NN <= 1
            }
          })(eN(9)) : {
            up: eN(5) < -.5,
            down: eN(5) > .5,
            left: eN(4) < -.5,
            right: eN(4) > .5
          };
        return {
          ...NN,
          mapping: "standard",
          buttons: [nN(1), nN(2), nN(0), nN(3), nN(4), nN(5), nN(6), nN(7), nN(8), nN(9), nN(10), nN(11), tN(VN.up), tN(VN.down), tN(VN.left), tN(VN.right), nN(12)],
          axes: [eN(0), eN(1), eN(2), eN(ON ? 5 : 3)]
        }
      }
  },
  11617: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      c: () => uN,
      e: () => VN,
      i: () => tN,
      m: () => KN,
      n: () => FN,
      q: () => fN
    });
    const tN = "controllerActionWheelOpen",
      ON = "controllerActionWheelAim",
      VN = "controllerActionWheelCommit",
      uN = "controllerActionWheelClose",
      KN = "controllerActionWheelPick";
    let HN = !1;
    const FN = () => HN,
      fN = NN => {
        HN = NN
      }
  },
  11608: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      h: () => ON
    });
    let tN = 0;
    const ON = () => {
        tN++
      },
      VN = () => tN
  },
  11502: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN,
      h: () => ON,
      j: () => uN,
      n: () => VN,
      r: () => tN,
      t: () => FN
    });
    const tN = "controllerQuickChatWheelOpen",
      ON = "controllerQuickChatWheelAim",
      VN = "controllerQuickChatWheelCommit",
      uN = "controllerQuickChatWheelClose";
    let KN = !1;
    const HN = () => KN,
      FN = NN => {
        KN = NN
      }
  },
  11640: (NN, nN, eN) => {
    function tN(NN, nN) {
      return 0 === NN.length ? 0 : NN[Math.min(NN.length - 1, Math.floor(nN * NN.length))]
    }

    function ON(NN) {
      return NN.toFixed(1)
    }
    eN.d(nN, {
      b: () => ON,
      c: () => tN
    })
  },
  11634: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => LN,
      f: () => dN,
      j: () => rN,
      k: () => fN
    });
    var tN = eN(27),
      ON = eN(11640),
      VN = eN(2892);
    const uN = 40;
    let KN = !1,
      HN = 0;

    function FN() {
      let NN = 0;
      return nN => {
        NN >= uN || (NN++, (0, VN.l)("frame", `${nN} at ${(0,ON.b)(performance.now())} ms${NN===uN?" (last of these lines)":""}`))
      }
    }

    function fN() {
      if (HN = 0, KN) return;
      KN = !0;
      const NN = FN();
      tN.k.subscribe("cameraZoomSet", (nN => {
        0 === HN && nN > 0 ? NN(`zoom left first person (to ${nN.toFixed(1)})`) : HN > 0 && 0 === nN && NN("zoom back to first person"), HN = nN
      }));
      const nN = FN(),
        eN = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [ON, VN] of Object.entries(eN)) tN.k.subscribe(ON, (() => {
        nN(`emote wheel asked for (${VN})`)
      }))
    }

    function rN(NN, nN, eN) {
      (0, VN.n)("frame") && (0, VN.l)("frame", `${NN} prewarm ${nN} after ${Math.round(eN)} ms, at ${(0,ON.b)(performance.now())} ms`)
    }

    function dN(NN, nN, eN) {
      (0, VN.n)("frame") && (0, VN.l)("frame", `emote wheel drawn closed (opacity ${eN}) ${NN} after ${Math.round(nN)} ms, at ${(0,ON.b)(performance.now())} ms`)
    }

    function LN() {
      (0, VN.n)("frame") && (0, VN.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ON.b)(performance.now())} ms`)
    }
  },
  11625: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => dN
    });
    var tN = eN(1531),
      ON = eN(2161),
      VN = eN(10936),
      uN = eN(1763),
      KN = eN(10944);
    const HN = 2e3,
      FN = 300,
      fN = .25,
      rN = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function dN() {
      let NN = performance.now();
      const nN = new Set,
        eN = new Set,
        dN = tN => {
          NN = performance.now(), tN instanceof KeyboardEvent ? "keyup" === tN.type ? ("Meta" === tN.key && nN.clear(), nN.delete(tN.code)) : tN.metaKey || nN.add(tN.code) : "pointerdown" === tN.type ? eN.add(tN.pointerId) : "pointerup" !== tN.type && "pointercancel" !== tN.type || eN.delete(tN.pointerId)
        },
        LN = () => {
          nN.clear(), eN.clear()
        };
      for (const tN of rN) window.addEventListener(tN, dN, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", LN), {
        pollMsUntilIdle: () => {
          const rN = performance.now();
          return (nN.size > 0 || eN.size > 0 || "visible" !== document.visibilityState || (0, ON.d)(document.activeElement) || function() {
            let NN = [];
            try {
              NN = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const nN of NN) {
              if (!nN) continue;
              const NN = (0, VN.h)(nN),
                eN = (0, uN.g)(NN) ? (0, KN.c)(NN) : NN,
                tN = "standard" === eN.mapping ? eN.axes.slice(0, 4) : [];
              if (eN.buttons.some((NN => NN.pressed)) || tN.some((NN => Math.abs(NN) > fN))) return !0
            }
            return !1
          }()) && (NN = rN), Math.max(0, NN + ((0, tN.k)() ? FN : HN) - rN)
        },
        stop: () => {
          for (const NN of rN) window.removeEventListener(NN, dN, {
            capture: !0
          });
          window.removeEventListener("blur", LN)
        }
      }
    }
  },
  11572: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(11578),
      ON = eN(742),
      VN = eN(817);

    function uN(NN) {
      var nN, eN;
      if ((0, ON.G)(NN)) return !0;
      const uN = null !== (nN = null === (eN = VN.siteUsedData[VN.siteUsed]) || void 0 === eN ? void 0 : eN.adConfig.showRewardedAds) && void 0 !== nN && nN;
      for (const ON in NN) {
        const nN = NN[ON];
        if (null !== nN && void 0 !== nN && nN.items)
          for (const NN in nN.items)
            if ((0, tN.i)(nN.items[NN], uN)) return !1
      }
      return !0
    }
  },
  11649: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);