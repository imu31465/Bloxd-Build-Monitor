export const id = 183;
export const ids = [183];
export const modules = {
  11412: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => nt,
      e: () => Pt,
      h: () => gt
    });
    var Lt = ht(64),
      Rt = ht(6450),
      At = ht(1345),
      bt = ht(1760),
      Ut = ht(26),
      Gt = ht(5803),
      et = ht(2951),
      kt = ht(752),
      mt = ht(2391),
      Tt = ht(2444),
      Ot = ht(1418),
      rt = ht(22),
      ft = ht(1982),
      Kt = ht(1330),
      it = ht.n(Kt),
      qt = ht(4536),
      ot = ht(11415),
      It = ht(1504);

    function Qt(tt) {
      return (0, ot.u)(tt, kt.m, ot.c, ot.g, ot.i)
    }

    function Yt(tt) {
      let {
        slots: pt,
        highlightedSlotIdx: ht,
        centreLabel: Lt,
        onSelect: Rt
      } = tt;
      const {
        t: At
      } = (0, Ot.A)();
      return (0, It.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * ot.r + "rem",
          height: 2 * ot.r + "rem"
        },
        children: [(0, It.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${ot.l} ${ot.l}`,
          children: [pt.map(((tt, pt) => (0, It.jsx)("path", {
            d: Qt(pt),
            className: it()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: pt === ht,
              EmoteWheelWedgeDisabled: null === tt
            }),
            onClick: pt => {
              pt.stopPropagation(), null !== tt && (null === Rt || void 0 === Rt || Rt(tt))
            },
            "aria-label": null !== tt ? (0, et.f)(tt).displayName : At("emotes:emptySlot")
          }, pt))), (0, It.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: ot.c,
            cy: ot.c,
            r: ot.i
          }), (0, It.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: ot.c,
            cy: ot.c,
            r: ot.g
          }), null !== ht && (0, It.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: Qt(ht)
          })]
        }), pt.map(((tt, pt) => {
          const Lt = (0, ot.y)(pt, kt.m),
            Rt = ot.b * Math.cos(Lt),
            At = ot.b * Math.sin(Lt);
          return (0, It.jsx)("div", {
            className: it()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: pt === ht,
              EmoteWheelSlotIconDisabled: null === tt
            }),
            style: {
              left: `calc(50% + ${Rt}rem)`,
              top: `calc(50% + ${At}rem)`,
              backgroundImage: null !== tt ? `url(${(0,qt.h)("emote",tt)})` : void 0
            },
            "aria-hidden": !0
          }, pt)
        })), (0, It.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: Lt
        })]
      })
    }
    var Bt = ht(11419),
      Dt = ht(11424),
      Mt = ht(11316),
      Ct = ht(11428),
      jt = ht(4198),
      lt = ht(11433),
      Xt = ht(11436),
      st = ht(11442),
      dt = ht(2792);

    function Wt(tt, pt) {
      const [ht, Rt] = (0, Lt.useState)(!1), [At, bt] = (0, Lt.useState)(!1), [Ut, Gt] = (0, Lt.useState)(null), [et, kt] = (0, Lt.useState)(0), mt = (0, Lt.useRef)(null), Tt = (0, Lt.useRef)(tt);
      Tt.current = tt;
      const Ot = (0, Lt.useRef)(pt);
      Ot.current = pt;
      const ft = (0, Lt.useCallback)((() => {
        const tt = mt.current;
        null !== tt && (tt(), kt((tt => tt + 1))), Rt(!0)
      }), []);
      return (0, Lt.useEffect)((() => {
        const tt = function() {
          const tt = (0, dt.k)("wheelClosedDraw");
          return "zero" === tt || "off" === tt ? tt : "nearZero"
        }();
        if ("off" === tt) return void(0, st.c)();
        const pt = "nearZero" === tt,
          ht = (0, lt.d)(),
          Lt = performance.now();
        let At, Ut = !1,
          et = () => {},
          kt = () => {};
        const ft = () => {
            et(), kt(), clearTimeout(At)
          },
          Kt = tt => {
            Ut = !0, ht.stop(), (0, st.g)(tt, performance.now() - Lt, pt ? .004 : 0)
          },
          it = tt => {
            et = (0, Xt.j)(ht, (() => {
              Ot.current() || rt.b.get("isAppSkipped") ? At = setTimeout((() => {
                it(tt)
              }), 1e3) : tt()
            }))
          },
          ot = () => {
            it((() => {
              const tt = Tt.current.findIndex((tt => null !== tt));
              if (tt < 0) return void Kt("with no emote to highlight");
              const ht = () => {
                mt.current = null, Gt(null), bt(!1)
              };
              mt.current = () => {
                ft(), ht(), ot()
              }, bt(pt), Gt(tt), kt = (0, Xt.d)((() => {
                At = setTimeout((() => {
                  ht(), Kt("with its highlight")
                }), 150)
              }))
            }))
          };
        return it((() => {
          Rt(!0), bt(pt), kt = (0, Xt.d)((() => {
            bt(!1), (0, Xt.e)(function(tt) {
              return tt.flatMap((tt => {
                const pt = null !== tt ? (0, qt.h)("emote", tt) : null;
                return null !== pt ? [pt] : []
              }))
            }(Tt.current), Xt.c).then((() => {
              Ut || ot()
            }))
          }))
        })), () => {
          Ut = !0, ft(), ht.stop(), mt.current = null
        }
      }), []), {
        keptInPlace: ht,
        closedDrawing: At,
        closedHighlightSlotIdx: Ut,
        faceKey: et,
        noteOpen: ft
      }
    }
    ht(11449);
    let ut = null;

    function Pt() {
      return null !== ut
    }

    function gt() {
      return "pad" === ut
    }

    function Ft() {
      return "inGame" === rt.b.get("gameState") && !(0, ft.q)()
    }
    const nt = (0, Lt.memo)((function() {
      const {
        t: tt
      } = (0, Ot.A)(), {
        userContext: pt
      } = (0, At.d)(), [ht, rt] = (0, Lt.useState)(null), [Kt, qt] = (0, Lt.useState)(null), Qt = (0, Lt.useRef)(null), lt = (0, Lt.useCallback)((tt => {
        Qt.current = tt, qt(tt)
      }), []), Xt = (0, Lt.useRef)(0), st = (0, Lt.useRef)(null), dt = (0, Lt.useRef)({
        x: 0,
        y: 0
      }), gt = (0, Lt.useRef)(null), [nt, vt] = (0, Lt.useState)(0), Zt = (0, Lt.useMemo)((() => function(tt) {
        const pt = [];
        for (let Lt = 0; Lt < kt.m; Lt++) {
          var ht;
          pt.push(null !== (ht = tt[Lt]) && void 0 !== ht ? ht : null)
        }
        return pt
      }((0, jt.o)(pt))), [pt, nt, pt.getOwnedCosmeticPacks(), pt.dailyDrop]), {
        keptInPlace: yt,
        closedDrawing: Nt,
        closedHighlightSlotIdx: wt,
        faceKey: xt,
        noteOpen: Ht
      } = Wt(Zt, Pt);
      (0, Tt.b)("cosmeticsUpdated", (tt => {
        tt.some((tt => tt.local && "emote" === tt.HL)) && vt((tt => tt + 1))
      }));
      const Vt = (0, Lt.useRef)(!1),
        ct = (0, Lt.useCallback)((function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === tt && (0, Dt.i)(), Vt.current = pt, Ht(), dt.current = {
            x: 0,
            y: 0
          }, lt(null), rt(tt)
        }), [lt, Ht]),
        zt = (0, Lt.useCallback)((() => {
          rt(null), lt(null), dt.current = {
            x: 0,
            y: 0
          }
        }), [lt]),
        Et = (0, Lt.useCallback)((tt => {
          if (Date.now() < Xt.current) return;
          const pt = (0, et.f)(tt),
            ht = !!pt.holdUntilMove,
            Lt = ht ? 600 : Math.ceil(1e3 * pt.animation.animation_length / et.c) + 200;
          Xt.current = Date.now() + Lt, st.current = tt, mt.gameBridge.send("playEmote", tt), mt.gameBridge.send("applyTemporaryThirdPerson", ht ? {} : {
            durationMs: Lt
          })
        }), []);
      (0, bt.e)("requestToggleEmoteWheel", (() => {
        null === ht ? Ft() && ct("click") : zt()
      })), (0, bt.e)("requestEmoteWheelHoldOpen", (() => {
        null === ht && Ft() && ct((0, Bt.b)() ? "hold" : "click")
      })), (0, bt.e)("requestEmoteWheelPadOpen", (tt => {
        null !== ht || !Ft() || (0, Mt.d)() || (0, Ct.s)() || ct("pad", tt)
      })), (0, bt.e)("requestEmoteRepeatLast", (() => {
        if (null !== ht || !Ft() || (0, Mt.d)() || (0, Ct.s)()) return;
        const tt = st.current;
        null !== tt && Zt.includes(tt) ? Et(tt) : ct("pad", !0)
      }));
      const St = () => {
        const tt = Qt.current,
          pt = null !== tt ? Zt[tt] : null;
        null !== pt && "pad" === ht && Date.now() < Xt.current || (zt(), null !== pt && Et(pt))
      };
      (0, bt.e)("emoteWheelPadAim", (tt => {
        if ("pad" !== ht) return;
        const pt = (0, ot.E)(tt, kt.m, Qt.current);
        lt(null !== pt && null !== Zt[pt] ? pt : null)
      })), (0, bt.e)("requestEmoteWheelPadCommit", (tt => {
        "pad" !== ht || tt && Vt.current || St()
      })), (0, bt.e)("appManagerUpdated|activeInputDevice", (tt => {
        null !== ht && "pad" === ht !== ("gamepad" === tt) && zt()
      })), (0, Lt.useLayoutEffect)((() => (ut = ht, (0, Gt.q)("emoteWheel", "pad" === ht), Ut.m.bm(Gt.k), () => {
        ut = null, (0, Gt.q)("emoteWheel", !1), Ut.m.bm(Gt.k)
      })), [ht]), (0, bt.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === ht && St()
      })), (0, bt.e)("requestEmoteWheelClose", (() => {
        null !== ht && zt()
      })), (0, bt.e)("appManagerUpdated|gameState", (tt => {
        "inGame" !== tt && zt()
      }));
      const Jt = () => {
        (0, ft.q)() && zt()
      };
      (0, bt.e)("appManagerUpdated|openEverythingMenuName", Jt), (0, bt.e)("appManagerUpdated|openInGameMenuName", Jt), (0, bt.e)("pointerLockUpdate", (tt => {
        tt || "hold" !== ht || zt()
      })), (0, Lt.useEffect)((() => {
        if (null === ht) return;
        const tt = tt => {
          "Escape" === tt.key && (tt.stopImmediatePropagation(), tt.preventDefault(), zt())
        };
        return document.addEventListener("keydown", tt, !0), () => {
          document.removeEventListener("keydown", tt, !0)
        }
      }), [ht, zt]), (0, Rt.b)(!0, "click" === ht, "EmoteWheelOverlay"), (0, Lt.useEffect)((() => {
        if ("hold" === ht) return mt.gameBridge.send("holdEmoteWheel", !0), () => {
          mt.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [ht]), (0, Lt.useEffect)((() => {
        if ("hold" !== ht) return;
        const tt = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          pt = ot.r * tt,
          Lt = ot.p * tt,
          Rt = tt => {
            let ht = dt.current.x + tt.movementX,
              Rt = dt.current.y + tt.movementY;
            const At = Math.hypot(ht, Rt);
            if (At > pt) {
              const tt = pt / At;
              ht *= tt, Rt *= tt
            }
            dt.current = {
              x: ht,
              y: Rt
            }, lt(function(tt, pt, ht, Lt) {
              if (Math.hypot(tt, pt) < ht) return null;
              const Rt = (0, ot.v)(tt, pt, kt.m);
              return null === Lt[Rt] ? null : Rt
            }(ht, Rt, Lt, Zt))
          };
        return document.addEventListener("mousemove", Rt), () => {
          document.removeEventListener("mousemove", Rt)
        }
      }), [ht, Zt, lt]);
      const tp = null === ht,
        pp = !tp || yt;
      if ((0, Lt.useLayoutEffect)((() => {
          var tt;
          null === (tt = gt.current) || void 0 === tt || tt.toggleAttribute("inert", tp)
        }), [tp, pp]), !pp) return null;
      const hp = tp ? wt : "hold" === ht || "pad" === ht ? Kt : null,
        Lp = function(tt, pt, ht) {
          const Lt = null !== pt ? tt[pt] : null;
          return null !== Lt ? (0, et.f)(Lt).displayName : ht("emotes:pickEmote")
        }(Zt, tp ? wt : Kt, tt);
      return (0, It.jsx)("div", {
        ref: gt,
        className: it()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
          EmoteWheelOverlayPad: "pad" === ht,
          EmoteWheelOverlayClosed: tp,
          EmoteWheelOverlayClosedDrawing: tp && Nt,
          EmoteWheelOverlayClosedHighlight: tp && null !== wt
        }),
        "aria-hidden": !!tp || void 0,
        onMouseDown: tp ? void 0 : tt => {
          tt.target === tt.currentTarget && zt()
        },
        children: (0, It.jsx)(Yt, {
          slots: Zt,
          highlightedSlotIdx: hp,
          centreLabel: Lp,
          onSelect: tp ? void 0 : tt => {
            zt(), Et(tt)
          }
        }, xt)
      })
    }))
  },
  11358: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      c: () => At
    });
    var Lt = ht(2370);
    const Rt = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      At = tt => "string" === typeof tt.icon && "" !== tt.icon && "string" === typeof tt.keycode && Rt.test(tt.keycode),
      bt = tt => "Space" === tt ? "_" : Lt.g[tt]
  },
  11419: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(22);

    function Rt() {
      return !Lt.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11436: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      d: () => rt,
      e: () => Ot,
      i: () => Kt,
      j: () => ft
    });
    var Lt = ht(64),
      Rt = ht(3945),
      At = ht(26),
      bt = ht(22),
      Ut = ht(11442),
      Gt = ht(11433),
      et = ht(886);
    const kt = 2e3,
      mt = 2,
      Tt = 8;

    function Ot(tt, pt) {
      let {
        lowPriority: ht = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Lt = tt.map((tt => {
        const pt = new Image;
        return ht && (pt.fetchPriority = "low"), pt.src = tt, pt.decode().catch((() => {}))
      }));
      return new Promise((tt => {
        const ht = setTimeout((() => {
          tt("timed out")
        }), pt);
        Promise.all(Lt).then((() => {
          clearTimeout(ht), tt("decoded")
        }))
      }))
    }

    function rt(tt) {
      let pt = 0,
        ht = 0;
      const Lt = () => {
        pt++, pt > mt ? tt() : ht = requestAnimationFrame(Lt)
      };
      return ht = requestAnimationFrame(Lt), () => {
        cancelAnimationFrame(ht)
      }
    }

    function ft(tt, pt) {
      let ht, Lt = !1,
        Rt = () => {};
      const At = () => {
        if (Lt) return;
        const bt = tt.pollMsUntilIdle();
        bt > 0 ? ht = setTimeout(At, bt) : Rt = (0, et.e)((ht => {
          Lt || (ht.timeRemaining() < Tt || tt.pollMsUntilIdle() > 0 ? At() : pt())
        }))
      };
      return At(), () => {
        Lt = !0, clearTimeout(ht), Rt()
      }
    }

    function Kt(tt, pt) {
      let {
        drawsOnShow: ht = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const et = (0, Rt.j)(),
        [kt, mt] = (0, Lt.useState)((() => et.shown || !ht && bt.b.get("isAppSkipped")));
      return (0, Lt.useEffect)((() => {
        if (kt) return;
        let Lt, Rt = !1,
          Tt = () => {},
          Ot = performance.now(),
          Kt = () => {},
          it = !ht,
          qt = null,
          ot = null,
          It = () => {};
        const Qt = () => {
            var tt;
            It(), null === (tt = ot) || void 0 === tt || tt.stop(), ot = null
          },
          Yt = pt => {
            Rt || (Rt = !0, Qt(), mt(!0), (0, Ut.i)(tt, pt, performance.now() - Ot))
          },
          Bt = ht ? () => {} : et.whenShown((() => {
            Yt("cut short as the in-game UI showed")
          })),
          Dt = At.m.subscribe("appManagerUpdated|isAppSkipped", (tt => {
            if (tt && it) Yt("cut short by a full-screen prompt");
            else if (!tt && null !== qt) {
              const tt = qt;
              qt = null, tt()
            }
          }));
        return it && bt.b.get("isAppSkipped") && Yt("cut short by a full-screen prompt"), Rt || pt({
          over: () => Rt,
          afterFrames: tt => {
            Tt = rt((() => {
              Rt || tt()
            }))
          },
          whenShown: tt => {
            const pt = () => {
              Rt || (it = !0, Ot = performance.now(), tt())
            };
            Kt = et.whenShown((() => {
              bt.b.get("isAppSkipped") ? qt = pt : pt()
            }))
          },
          whenIdle: tt => {
            It = ft(ot ??= (0, Gt.d)(), (() => {
              Rt || tt()
            }))
          },
          after: (tt, pt) => {
            Lt = setTimeout((() => {
              Rt || pt()
            }), tt)
          },
          finish: Yt
        }), () => {
          Rt = !0, clearTimeout(Lt), Tt(), Qt(), Bt(), Kt(), At.m.unsubscribe(Dt)
        }
      }), []), !kt
    }
  },
  11415: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Tt,
      E: () => Ot,
      b: () => At,
      c: () => Ut,
      g: () => et,
      i: () => Gt,
      l: () => bt,
      p: () => Rt,
      r: () => Lt,
      u: () => rt,
      v: () => mt,
      y: () => kt
    });
    const Lt = 14,
      Rt = 6,
      At = (Lt + Rt) / 2,
      bt = 200,
      Ut = bt / 2,
      Gt = bt / 2 - 1,
      et = Rt / Lt * (bt / 2),
      kt = (tt, pt) => -Math.PI / 2 + 2 * tt * Math.PI / pt,
      mt = (tt, pt, ht) => {
        const Lt = 2 * Math.PI / ht;
        return (Math.round((Math.atan2(pt, tt) + Math.PI / 2) / Lt) % ht + ht) % ht
      },
      Tt = .5,
      Ot = (tt, pt, ht) => Math.hypot(tt.x, tt.y) < Tt ? ht : mt(tt.x, tt.y, pt),
      rt = (tt, pt, ht, Lt, Rt) => {
        const At = Math.PI / pt,
          bt = kt(tt, pt),
          Ut = bt - At,
          Gt = bt + At,
          et = (tt, pt) => `${ht+tt*Math.cos(pt)} ${ht+tt*Math.sin(pt)}`;
        return [`M ${et(Lt,Ut)}`, `L ${et(Rt,Ut)}`, `A ${Rt} ${Rt} 0 0 1 ${et(Rt,Gt)}`, `L ${et(Lt,Gt)}`, `A ${Lt} ${Lt} 0 0 0 ${et(Lt,Ut)}`, "Z"].join(" ")
      }
  },
  11465: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt
    });
    var Lt = ht(64),
      Rt = ht(11387),
      At = ht(3941);

    function bt() {
      const tt = (0, At.j)("shopInfo"),
        [, pt] = (0, Lt.useState)((() => (0, Rt.e)(tt)));
      return (0, At.i)("shopInfo", (tt => {
        pt((0, Rt.e)(tt))
      })), !(0, Rt.e)(tt)
    }
  },
  11349: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      e: () => bt,
      g: () => Ut,
      h: () => Rt
    });
    var Lt = ht(11358);
    const Rt = tt => {
        const pt = [];
        tt.holdingGun && pt.push({
          kind: "reload"
        }), tt.touchscreenActionButton && pt.push({
          kind: "touchButton",
          label: tt.touchscreenActionButton
        });
        for (const At of null !== (ht = null === (Rt = tt.customButtons) || void 0 === Rt ? void 0 : Rt.filter(Lt.c)) && void 0 !== ht ? ht : []) {
          var ht, Rt;
          pt.push({
            kind: "customButton",
            id: At.id,
            icon: At.icon,
            description: At.description
          })
        }
        return pt
      },
      At = tt => tt.length >= 2,
      bt = tt => "specialAction" !== tt.kind,
      Ut = (tt, pt) => {
        if (null === tt || null === pt) return tt === pt;
        if (tt.kind !== pt.kind) return !1;
        switch (tt.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return tt.action === pt.action;
          case "customButton":
            return tt.id === pt.id && tt.icon === pt.icon;
          case "touchButton":
            return tt.label === pt.label
        }
      }
  },
  11345: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      d: () => Ot,
      f: () => mt,
      g: () => rt
    });
    var Lt = ht(64),
      Rt = ht(26),
      At = ht(1760),
      bt = ht(11349),
      Ut = ht(11360);
    let Gt = null;
    const et = () => Gt,
      kt = tt => {
        (0, bt.g)(Gt, tt) || (Gt = tt, Rt.m.bm(Ut.f, Gt))
      },
      mt = () => {
        const [tt, pt] = (0, Lt.useState)(et);
        return (0, At.e)(Ut.f, pt), tt
      };
    let Tt = !1;
    const Ot = tt => {
        tt !== Tt && (Tt = tt, Rt.m.bm(Ut.h, tt))
      },
      rt = () => {
        const [tt, pt] = (0, Lt.useState)(Tt);
        return (0, At.e)(Ut.h, pt), tt
      }
  },
  11360: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      f: () => Lt,
      h: () => Rt,
      k: () => Ut,
      l: () => Gt,
      m: () => et,
      p: () => bt
    });
    const Lt = "controllerActionHintChanged",
      Rt = "controllerActionWheelHintChanged",
      At = "controllerOpenChat",
      bt = "controllerSneakToggledChanged",
      Ut = "controllerAttackLatchedChanged",
      Gt = "controllerDropStackHoldChanged",
      et = "controllerPickBlockHintChanged"
  },
  11291: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      e: () => At,
      g: () => Gt,
      h: () => Ut
    });
    var Lt = ht(1760),
      Rt = ht(1716);
    const At = "controllerInventoryCursorChanged",
      bt = {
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
      Ut = () => {
        var tt, pt;
        return (0, Lt.i)(At, null !== (tt = null === (pt = (0, Rt.g)()) || void 0 === pt ? void 0 : pt.getInventoryCursorState()) && void 0 !== tt ? tt : bt)
      },
      Gt = () => {
        var tt, pt;
        return null !== (tt = null === (pt = (0, Rt.g)()) || void 0 === pt ? void 0 : pt.isPadSteppingSlots()) && void 0 !== tt && tt
      }
  },
  11286: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Tt,
      f: () => Ut,
      g: () => Gt,
      j: () => bt,
      n: () => At,
      p: () => kt,
      s: () => mt
    });
    let Lt = null;
    const Rt = new Set,
      At = tt => (Lt = tt, () => {
        if (Lt === tt) {
          Lt = null;
          for (const tt of Rt) tt()
        }
      }),
      bt = tt => (Rt.add(tt), () => {
        Rt.delete(tt)
      }),
      Ut = () => Lt,
      Gt = () => null !== Lt;
    let et = null;
    const kt = tt => {
        et = tt
      },
      mt = () => {
        const tt = et;
        return et = null, tt
      },
      Tt = (tt, pt) => {
        var ht, Lt;
        return null !== (ht = null !== (Lt = tt.find((tt => tt.element === pt))) && void 0 !== Lt ? Lt : tt.find((tt => tt.element.contains(pt)))) && void 0 !== ht ? ht : null
      }
  },
  11300: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      f: () => bt
    });
    var Lt = ht(64);
    const Rt = new WeakMap,
      At = tt => {
        var pt, ht;
        return null !== (pt = null === (ht = Rt.get(tt)) || void 0 === ht ? void 0 : ht.current) && void 0 !== pt ? pt : null
      },
      bt = (tt, pt) => {
        const ht = (0, Lt.useRef)(pt);
        ht.current = pt;
        const At = (0, Lt.useRef)(null);
        (0, Lt.useEffect)((() => {
          const pt = tt.current,
            Lt = At.current;
          pt !== Lt && (Lt && Rt.get(Lt) === ht && Rt.delete(Lt), At.current = pt, pt && Rt.set(pt, ht))
        })), (0, Lt.useEffect)((() => () => {
          const tt = At.current;
          tt && Rt.get(tt) === ht && Rt.delete(tt), At.current = null
        }), [])
      }
  },
  11457: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      e: () => et,
      g: () => mt,
      h: () => kt,
      i: () => Gt,
      l: () => Ot
    });
    var Lt = ht(26),
      Rt = ht(2385),
      At = ht(1716),
      bt = ht(1702);
    const Ut = tt => {
        var pt, ht;
        return (0, bt.j)() && null !== (pt = null === (ht = (0, At.g)()) || void 0 === ht ? void 0 : ht.getGlyphForNoaAction(tt)) && void 0 !== pt ? pt : null
      },
      Gt = "controllerGlyph:",
      et = tt => {
        var pt, ht;
        return null !== (pt = null === (ht = (0, At.g)()) || void 0 === ht ? void 0 : ht.getPadGlyphIconName(tt)) && void 0 !== pt ? pt : `${Gt}xbox/${tt}`
      },
      kt = tt => tt.startsWith(Gt),
      mt = tt => {
        var pt, ht;
        return kt(tt) && null !== (pt = null === (ht = (0, At.g)()) || void 0 === ht ? void 0 : ht.getPadGlyphIconUrl(tt)) && void 0 !== pt ? pt : null
      },
      Tt = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", bt.b, Rt.g, Rt.d],
      Ot = tt => {
        const pt = Tt.map((pt => Lt.m.subscribe(pt, tt)));
        return () => {
          for (const tt of pt) Lt.m.unsubscribe(tt)
        }
      }
  },
  10790: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      h: () => Gt,
      j: () => At
    });
    const Lt = (tt, pt) => {
        var ht, Lt;
        return null !== (ht = tt && (null === (Lt = Object.getOwnPropertyDescriptor(tt, pt)) || void 0 === Lt ? void 0 : Lt.get)) && void 0 !== ht ? ht : null
      },
      Rt = tt => {
        const pt = tt.vendorName;
        return "string" === typeof pt ? pt : void 0
      },
      At = tt => {
        const pt = tt;
        return {
          index: pt.index,
          id: pt.id,
          connected: pt.connected,
          mapping: pt.mapping,
          buttons: Array.from(pt.buttons, (tt => ({
            pressed: tt.pressed,
            value: tt.value
          }))),
          axes: Array.from(pt.axes),
          vendorName: Rt(tt)
        }
      },
      bt = ((tt, pt) => {
        const ht = Lt(tt, "index"),
          At = Lt(tt, "id"),
          bt = Lt(tt, "connected"),
          Ut = Lt(tt, "mapping"),
          Gt = Lt(tt, "buttons"),
          et = Lt(tt, "axes"),
          kt = Lt(pt, "pressed"),
          mt = Lt(pt, "value");
        return ht && At && bt && Ut && Gt && et && kt && mt ? tt => {
          const pt = Gt.call(tt),
            Lt = et.call(tt),
            Tt = {
              index: Number(ht.call(tt)),
              id: String(At.call(tt)),
              connected: !0 === bt.call(tt),
              mapping: String(Ut.call(tt)),
              buttons: [],
              axes: [],
              vendorName: Rt(tt)
            };
          for (let ht = 0; ht < pt.length; ht++) Tt.buttons.push({
            pressed: !0 === kt.call(pt[ht]),
            value: Number(mt.call(pt[ht]))
          });
          for (let ht = 0; ht < Lt.length; ht++) Tt.axes.push(Number(Lt[ht]));
          return Tt
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Ut = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Gt = () => Ut ? Ut.call(navigator) : []
  },
  10795: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    const Lt = tt => ({
        pressed: tt,
        value: tt ? 1 : 0
      }),
      Rt = tt => {
        const pt = pt => {
            var ht;
            return null !== (ht = tt.buttons[pt]) && void 0 !== ht ? ht : Lt(!1)
          },
          ht = pt => {
            var ht;
            return null !== (ht = tt.axes[pt]) && void 0 !== ht ? ht : 0
          },
          Rt = tt.axes.length > 9,
          At = Rt ? (tt => {
            const pt = 0 !== tt;
            return {
              up: pt && (tt >= -1 && tt < -.7 || tt >= .95 && tt <= 1),
              right: pt && tt >= -.75 && tt < -.1,
              down: pt && tt >= -.2 && tt < .45,
              left: pt && tt >= .4 && tt <= 1
            }
          })(ht(9)) : {
            up: ht(5) < -.5,
            down: ht(5) > .5,
            left: ht(4) < -.5,
            right: ht(4) > .5
          };
        return {
          ...tt,
          mapping: "standard",
          buttons: [pt(1), pt(2), pt(0), pt(3), pt(4), pt(5), pt(6), pt(7), pt(8), pt(9), pt(10), pt(11), Lt(At.up), Lt(At.down), Lt(At.left), Lt(At.right), pt(12)],
          axes: [ht(0), ht(1), ht(2), ht(Rt ? 5 : 3)]
        }
      }
  },
  11428: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      d: () => bt,
      g: () => At,
      k: () => Lt,
      o: () => Ut,
      s: () => et,
      t: () => kt
    });
    const Lt = "controllerActionWheelOpen",
      Rt = "controllerActionWheelAim",
      At = "controllerActionWheelCommit",
      bt = "controllerActionWheelClose",
      Ut = "controllerActionWheelPick";
    let Gt = !1;
    const et = () => Gt,
      kt = tt => {
        Gt = tt
      }
  },
  11424: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      i: () => Rt
    });
    let Lt = 0;
    const Rt = () => {
        Lt++
      },
      At = () => Lt
  },
  11316: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      h: () => Rt,
      j: () => bt,
      n: () => At,
      q: () => Lt,
      s: () => et
    });
    const Lt = "controllerQuickChatWheelOpen",
      Rt = "controllerQuickChatWheelAim",
      At = "controllerQuickChatWheelCommit",
      bt = "controllerQuickChatWheelClose";
    let Ut = !1;
    const Gt = () => Ut,
      et = tt => {
        Ut = tt
      }
  },
  11446: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(pt * tt.length))]
    }

    function Rt(tt) {
      return tt.toFixed(1)
    }
    ht.d(pt, {
      c: () => Rt,
      e: () => Lt
    })
  },
  11442: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ot,
      g: () => Tt,
      i: () => mt,
      k: () => kt
    });
    var Lt = ht(26),
      Rt = ht(11446),
      At = ht(2792);
    const bt = 40;
    let Ut = !1,
      Gt = 0;

    function et() {
      let tt = 0;
      return pt => {
        tt >= bt || (tt++, (0, At.j)("frame", `${pt} at ${(0,Rt.c)(performance.now())} ms${tt===bt?" (last of these lines)":""}`))
      }
    }

    function kt() {
      if (Gt = 0, Ut) return;
      Ut = !0;
      const tt = et();
      Lt.m.subscribe("cameraZoomSet", (pt => {
        0 === Gt && pt > 0 ? tt(`zoom left first person (to ${pt.toFixed(1)})`) : Gt > 0 && 0 === pt && tt("zoom back to first person"), Gt = pt
      }));
      const pt = et(),
        ht = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Rt, At] of Object.entries(ht)) Lt.m.subscribe(Rt, (() => {
        pt(`emote wheel asked for (${At})`)
      }))
    }

    function mt(tt, pt, ht) {
      (0, At.m)("frame") && (0, At.j)("frame", `${tt} prewarm ${pt} after ${Math.round(ht)} ms, at ${(0,Rt.c)(performance.now())} ms`)
    }

    function Tt(tt, pt, ht) {
      (0, At.m)("frame") && (0, At.j)("frame", `emote wheel drawn closed (opacity ${ht}) ${tt} after ${Math.round(pt)} ms, at ${(0,Rt.c)(performance.now())} ms`)
    }

    function Ot() {
      (0, At.m)("frame") && (0, At.j)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Rt.c)(performance.now())} ms`)
    }
  },
  11433: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Tt
    });
    var Lt = ht(1516),
      Rt = ht(2178),
      At = ht(10790),
      bt = ht(1734),
      Ut = ht(10795);
    const Gt = 2e3,
      et = 300,
      kt = .25,
      mt = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function Tt() {
      let tt = performance.now();
      const pt = new Set,
        ht = new Set,
        Tt = Lt => {
          tt = performance.now(), Lt instanceof KeyboardEvent ? "keyup" === Lt.type ? ("Meta" === Lt.key && pt.clear(), pt.delete(Lt.code)) : Lt.metaKey || pt.add(Lt.code) : "pointerdown" === Lt.type ? ht.add(Lt.pointerId) : "pointerup" !== Lt.type && "pointercancel" !== Lt.type || ht.delete(Lt.pointerId)
        },
        Ot = () => {
          pt.clear(), ht.clear()
        };
      for (const Lt of mt) window.addEventListener(Lt, Tt, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", Ot), {
        pollMsUntilIdle: () => {
          const mt = performance.now();
          return (pt.size > 0 || ht.size > 0 || "visible" !== document.visibilityState || (0, Rt.d)(document.activeElement) || function() {
            let tt = [];
            try {
              tt = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const pt of tt) {
              if (!pt) continue;
              const tt = (0, At.j)(pt),
                ht = (0, bt.c)(tt) ? (0, Ut.d)(tt) : tt,
                Lt = "standard" === ht.mapping ? ht.axes.slice(0, 4) : [];
              if (ht.buttons.some((tt => tt.pressed)) || Lt.some((tt => Math.abs(tt) > kt))) return !0
            }
            return !1
          }()) && (tt = mt), Math.max(0, tt + ((0, Lt.j)() ? et : Gt) - mt)
        },
        stop: () => {
          for (const tt of mt) window.removeEventListener(tt, Tt, {
            capture: !0
          });
          window.removeEventListener("blur", Ot)
        }
      }
    }
  },
  11387: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(11389),
      Rt = ht(723),
      At = ht(781);

    function bt(tt) {
      var pt, ht;
      if ((0, Rt.I)(tt)) return !0;
      const bt = null !== (pt = null === (ht = At.siteUsedData[At.siteUsed]) || void 0 === ht ? void 0 : ht.adConfig.showRewardedAds) && void 0 !== pt && pt;
      for (const Rt in tt) {
        const pt = tt[Rt];
        if (null !== pt && void 0 !== pt && pt.items)
          for (const tt in pt.items)
            if ((0, Lt.k)(pt.items[tt], bt)) return !1
      }
      return !0
    }
  },
  11449: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);