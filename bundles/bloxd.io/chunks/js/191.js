export const id = 191;
export const ids = [191];
export const modules = {
  11290: (ff, tf, If) => {
    If.d(tf, {
      d: () => hf,
      f: () => Pf,
      j: () => yf
    });
    var bf = If(77),
      ef = If(6282),
      Lf = If(1299),
      nf = If(1761),
      Ef = If(28),
      af = If(5734),
      df = If(3025),
      sf = If(755),
      Df = If(2412),
      zf = If(2455),
      uf = If(1379),
      Xf = If(22),
      of = If(1975),
      Cf = If(1293),
      wf = If.n(Cf),
      Uf = If(4520),
      Jf = If(11299),
      rf = If(1474);

    function Tf(ff) {
      return (0, Jf.u)(ff, sf.l, Jf.f, Jf.j, Jf.l)
    }

    function Of(ff) {
      let {
        slots: tf,
        highlightedSlotIdx: If,
        centreLabel: bf,
        onSelect: ef
      } = ff;
      const {
        t: Lf
      } = (0, uf.B)();
      return (0, rf.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * Jf.r + "rem",
          height: 2 * Jf.r + "rem"
        },
        children: [(0, rf.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${Jf.m} ${Jf.m}`,
          children: [tf.map(((ff, tf) => (0, rf.jsx)("path", {
            d: Tf(tf),
            className: wf()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: tf === If,
              EmoteWheelWedgeDisabled: null === ff
            }),
            onClick: tf => {
              tf.stopPropagation(), null !== ff && (null === ef || void 0 === ef || ef(ff))
            },
            "aria-label": null !== ff ? (0, df.g)(ff).displayName : Lf("emotes:emptySlot")
          }, tf))), (0, rf.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: Jf.f,
            cy: Jf.f,
            r: Jf.l
          }), (0, rf.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: Jf.f,
            cy: Jf.f,
            r: Jf.j
          }), null !== If && (0, rf.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: Tf(If)
          })]
        }), tf.map(((ff, tf) => {
          const bf = (0, Jf.x)(tf, sf.l),
            ef = Jf.e * Math.cos(bf),
            Lf = Jf.e * Math.sin(bf);
          return (0, rf.jsx)("div", {
            className: wf()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: tf === If,
              EmoteWheelSlotIconDisabled: null === ff
            }),
            style: {
              left: `calc(50% + ${ef}rem)`,
              top: `calc(50% + ${Lf}rem)`,
              backgroundImage: null !== ff ? `url(${(0,Uf.g)("emote",ff)})` : void 0
            },
            "aria-hidden": !0
          }, tf)
        })), (0, rf.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: bf
        })]
      })
    }
    var kf = If(11307),
      Kf = If(11314),
      lf = If(11206),
      Bf = If(11318),
      Qf = If(4217),
      Yf = If(11321),
      Af = If(11326),
      Sf = If(11330),
      Vf = If(2847);

    function jf(ff, tf) {
      const [If, ef] = (0, bf.useState)(!1), [Lf, nf] = (0, bf.useState)(!1), [Ef, af] = (0, bf.useState)(null), [df, sf] = (0, bf.useState)(0), Df = (0, bf.useRef)(null), zf = (0, bf.useRef)(ff);
      zf.current = ff;
      const uf = (0, bf.useRef)(tf);
      uf.current = tf;
      const of = (0, bf.useCallback)((() => {
        const ff = Df.current;
        null !== ff && (ff(), sf((ff => ff + 1))), ef(!0)
      }), []);
      return (0, bf.useEffect)((() => {
        const ff = function() {
          const ff = (0, Vf.k)("wheelClosedDraw");
          return "zero" === ff || "off" === ff ? ff : "nearZero"
        }();
        if ("off" === ff) return void(0, Sf.d)();
        const tf = "nearZero" === ff,
          If = (0, Yf.c)(),
          bf = performance.now();
        let Lf, Ef = !1,
          df = () => {},
          sf = () => {};
        const of = () => {
          df(), sf(), clearTimeout(Lf)
        }, Cf = ff => {
          Ef = !0, If.stop(), (0, Sf.h)(ff, performance.now() - bf, tf ? .004 : 0)
        }, wf = ff => {
          df = (0, Af.o)(If, (() => {
            uf.current() || Xf.c.get("isAppSkipped") ? Lf = setTimeout((() => {
              wf(ff)
            }), 1e3) : ff()
          }))
        }, Jf = () => {
          wf((() => {
            const ff = zf.current.findIndex((ff => null !== ff));
            if (ff < 0) return void Cf("with no emote to highlight");
            const If = () => {
              Df.current = null, af(null), nf(!1)
            };
            Df.current = () => {
              of(), If(), Jf()
            }, nf(tf), af(ff), sf = (0, Af.f)((() => {
              Lf = setTimeout((() => {
                If(), Cf("with its highlight")
              }), 150)
            }))
          }))
        };
        return wf((() => {
          ef(!0), nf(tf), sf = (0, Af.f)((() => {
            nf(!1), (0, Af.g)(function(ff) {
              return ff.flatMap((ff => {
                const tf = null !== ff ? (0, Uf.g)("emote", ff) : null;
                return null !== tf ? [tf] : []
              }))
            }(zf.current), Af.e).then((() => {
              Ef || Jf()
            }))
          }))
        })), () => {
          Ef = !0, of(), If.stop(), Df.current = null
        }
      }), []), {
        keptInPlace: If,
        closedDrawing: Lf,
        closedHighlightSlotIdx: Ef,
        faceKey: df,
        noteOpen: of
      }
    }
    If(11338);
    let Rf = null;

    function Pf() {
      return null !== Rf
    }

    function yf() {
      return "pad" === Rf
    }

    function mf() {
      return "inGame" === Xf.c.get("gameState") && !(0, of.l)()
    }
    const hf = (0, bf.memo)((function() {
      const {
        t: ff
      } = (0, uf.B)(), {
        userContext: tf
      } = (0, Lf.c)(), [If, Xf] = (0, bf.useState)(null), [Cf, Uf] = (0, bf.useState)(null), Tf = (0, bf.useRef)(null), Yf = (0, bf.useCallback)((ff => {
        Tf.current = ff, Uf(ff)
      }), []), Af = (0, bf.useRef)(0), Sf = (0, bf.useRef)(null), Vf = (0, bf.useRef)({
        x: 0,
        y: 0
      }), yf = (0, bf.useRef)(null), [hf, vf] = (0, bf.useState)(0), Nf = (0, bf.useMemo)((() => function(ff) {
        const tf = [];
        for (let bf = 0; bf < sf.l; bf++) {
          var If;
          tf.push(null !== (If = ff[bf]) && void 0 !== If ? If : null)
        }
        return tf
      }((0, Qf.o)(tf))), [tf, hf, tf.getOwnedCosmeticPacks(), tf.dailyDrop]), {
        keptInPlace: Gf,
        closedDrawing: Zf,
        closedHighlightSlotIdx: xf,
        faceKey: Mf,
        noteOpen: Wf
      } = jf(Nf, Pf);
      (0, zf.c)("cosmeticsUpdated", (ff => {
        ff.some((ff => ff.local && "emote" === ff.JL)) && vf((ff => ff + 1))
      }));
      const qf = (0, bf.useRef)(!1),
        gf = (0, bf.useCallback)((function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ff && (0, Kf.g)(), qf.current = tf, Wf(), Vf.current = {
            x: 0,
            y: 0
          }, Yf(null), Xf(ff)
        }), [Yf, Wf]),
        pf = (0, bf.useCallback)((() => {
          Xf(null), Yf(null), Vf.current = {
            x: 0,
            y: 0
          }
        }), [Yf]),
        Ff = (0, bf.useCallback)((ff => {
          if (Date.now() < Af.current) return;
          const tf = (0, df.g)(ff),
            If = !!tf.holdUntilMove,
            bf = If ? 600 : Math.ceil(1e3 * tf.animation.animation_length / df.d) + 200;
          Af.current = Date.now() + bf, Sf.current = ff, Df.gameBridge.send("playEmote", ff), Df.gameBridge.send("applyTemporaryThirdPerson", If ? {} : {
            durationMs: bf
          })
        }), []);
      (0, nf.e)("requestToggleEmoteWheel", (() => {
        null === If ? mf() && gf("click") : pf()
      })), (0, nf.e)("requestEmoteWheelHoldOpen", (() => {
        null === If && mf() && gf((0, kf.b)() ? "hold" : "click")
      })), (0, nf.e)("requestEmoteWheelPadOpen", (ff => {
        null !== If || !mf() || (0, lf.b)() || (0, Bf.r)() || gf("pad", ff)
      })), (0, nf.e)("requestEmoteRepeatLast", (() => {
        if (null !== If || !mf() || (0, lf.b)() || (0, Bf.r)()) return;
        const ff = Sf.current;
        null !== ff && Nf.includes(ff) ? Ff(ff) : gf("pad", !0)
      }));
      const Hf = () => {
        const ff = Tf.current,
          tf = null !== ff ? Nf[ff] : null;
        null !== tf && "pad" === If && Date.now() < Af.current || (pf(), null !== tf && Ff(tf))
      };
      (0, nf.e)("emoteWheelPadAim", (ff => {
        if ("pad" !== If) return;
        const tf = (0, Jf.D)(ff, sf.l, Tf.current);
        Yf(null !== tf && null !== Nf[tf] ? tf : null)
      })), (0, nf.e)("requestEmoteWheelPadCommit", (ff => {
        "pad" !== If || ff && qf.current || Hf()
      })), (0, nf.e)("appManagerUpdated|activeInputDevice", (ff => {
        null !== If && "pad" === If !== ("gamepad" === ff) && pf()
      })), (0, bf.useLayoutEffect)((() => (Rf = If, (0, af.u)("emoteWheel", "pad" === If), Ef.f.Os(af.l), () => {
        Rf = null, (0, af.u)("emoteWheel", !1), Ef.f.Os(af.l)
      })), [If]), (0, nf.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === If && Hf()
      })), (0, nf.e)("requestEmoteWheelClose", (() => {
        null !== If && pf()
      })), (0, nf.e)("appManagerUpdated|gameState", (ff => {
        "inGame" !== ff && pf()
      }));
      const ft = () => {
        (0, of.l)() && pf()
      };
      (0, nf.e)("appManagerUpdated|openEverythingMenuName", ft), (0, nf.e)("appManagerUpdated|openInGameMenuName", ft), (0, nf.e)("pointerLockUpdate", (ff => {
        ff || "hold" !== If || pf()
      })), (0, bf.useEffect)((() => {
        if (null === If) return;
        const ff = ff => {
          "Escape" === ff.key && (ff.stopImmediatePropagation(), ff.preventDefault(), pf())
        };
        return document.addEventListener("keydown", ff, !0), () => {
          document.removeEventListener("keydown", ff, !0)
        }
      }), [If, pf]), (0, ef.d)(!0, "click" === If, "EmoteWheelOverlay"), (0, bf.useEffect)((() => {
        if ("hold" === If) return Df.gameBridge.send("holdEmoteWheel", !0), () => {
          Df.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [If]), (0, bf.useEffect)((() => {
        if ("hold" !== If) return;
        const ff = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          tf = Jf.r * ff,
          bf = Jf.n * ff,
          ef = ff => {
            let If = Vf.current.x + ff.movementX,
              ef = Vf.current.y + ff.movementY;
            const Lf = Math.hypot(If, ef);
            if (Lf > tf) {
              const ff = tf / Lf;
              If *= ff, ef *= ff
            }
            Vf.current = {
              x: If,
              y: ef
            }, Yf(function(ff, tf, If, bf) {
              if (Math.hypot(ff, tf) < If) return null;
              const ef = (0, Jf.w)(ff, tf, sf.l);
              return null === bf[ef] ? null : ef
            }(If, ef, bf, Nf))
          };
        return document.addEventListener("mousemove", ef), () => {
          document.removeEventListener("mousemove", ef)
        }
      }), [If, Nf, Yf]);
      const tt = null === If,
        It = !tt || Gf;
      if ((0, bf.useLayoutEffect)((() => {
          var ff;
          null === (ff = yf.current) || void 0 === ff || ff.toggleAttribute("inert", tt)
        }), [tt, It]), !It) return null;
      const bt = tt ? xf : "hold" === If || "pad" === If ? Cf : null,
        et = function(ff, tf, If) {
          const bf = null !== tf ? ff[tf] : null;
          return null !== bf ? (0, df.g)(bf).displayName : If("emotes:pickEmote")
        }(Nf, tt ? xf : Cf, ff);
      return (0, rf.jsx)("div", {
        ref: yf,
        className: wf()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
          EmoteWheelOverlayPad: "pad" === If,
          EmoteWheelOverlayClosed: tt,
          EmoteWheelOverlayClosedDrawing: tt && Zf,
          EmoteWheelOverlayClosedHighlight: tt && null !== xf
        }),
        "aria-hidden": !!tt || void 0,
        onMouseDown: tt ? void 0 : ff => {
          ff.target === ff.currentTarget && pf()
        },
        children: (0, rf.jsx)(Of, {
          slots: Nf,
          highlightedSlotIdx: bt,
          centreLabel: et,
          onSelect: tt ? void 0 : ff => {
            pf(), Ff(ff)
          }
        }, Mf)
      })
    }))
  },
  11236: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      e: () => Lf
    });
    var bf = If(2389);
    const ef = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Lf = ff => "string" === typeof ff.icon && "" !== ff.icon && "string" === typeof ff.keycode && ef.test(ff.keycode),
      nf = ff => "Space" === ff ? "_" : bf.g[ff]
  },
  11307: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef
    });
    var bf = If(22);

    function ef() {
      return !bf.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11326: (ff, tf, If) => {
    If.d(tf, {
      e: () => sf,
      f: () => Xf,
      g: () => uf,
      k: () => Cf,
      o: () => of
    });
    var bf = If(77),
      ef = If(3955),
      Lf = If(28),
      nf = If(22),
      Ef = If(11330),
      af = If(11321),
      df = If(912);
    const sf = 2e3,
      Df = 2,
      zf = 8;

    function uf(ff, tf) {
      let {
        lowPriority: If = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const bf = ff.map((ff => {
        const tf = new Image;
        return If && (tf.fetchPriority = "low"), tf.src = ff, tf.decode().catch((() => {}))
      }));
      return new Promise((ff => {
        const If = setTimeout((() => {
          ff("timed out")
        }), tf);
        Promise.all(bf).then((() => {
          clearTimeout(If), ff("decoded")
        }))
      }))
    }

    function Xf(ff) {
      let tf = 0,
        If = 0;
      const bf = () => {
        tf++, tf > Df ? ff() : If = requestAnimationFrame(bf)
      };
      return If = requestAnimationFrame(bf), () => {
        cancelAnimationFrame(If)
      }
    }

    function of(ff, tf) {
      let If, bf = !1,
        ef = () => {};
      const Lf = () => {
        if (bf) return;
        const nf = ff.pollMsUntilIdle();
        nf > 0 ? If = setTimeout(Lf, nf) : ef = (0, df.e)((If => {
          bf || (If.timeRemaining() < zf || ff.pollMsUntilIdle() > 0 ? Lf() : tf())
        }))
      };
      return Lf(), () => {
        bf = !0, clearTimeout(If), ef()
      }
    }

    function Cf(ff, tf) {
      let {
        drawsOnShow: If = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const df = (0, ef.p)(),
        [sf, Df] = (0, bf.useState)((() => df.shown || !If && nf.c.get("isAppSkipped")));
      return (0, bf.useEffect)((() => {
        if (sf) return;
        let bf, ef = !1,
          zf = () => {},
          uf = performance.now(),
          Cf = () => {},
          wf = !If,
          Uf = null,
          Jf = null,
          rf = () => {};
        const Tf = () => {
            var ff;
            rf(), null === (ff = Jf) || void 0 === ff || ff.stop(), Jf = null
          },
          Of = tf => {
            ef || (ef = !0, Tf(), Df(!0), (0, Ef.k)(ff, tf, performance.now() - uf))
          },
          kf = If ? () => {} : df.whenShown((() => {
            Of("cut short as the in-game UI showed")
          })),
          Kf = Lf.f.subscribe("appManagerUpdated|isAppSkipped", (ff => {
            if (ff && wf) Of("cut short by a full-screen prompt");
            else if (!ff && null !== Uf) {
              const ff = Uf;
              Uf = null, ff()
            }
          }));
        return wf && nf.c.get("isAppSkipped") && Of("cut short by a full-screen prompt"), ef || tf({
          over: () => ef,
          afterFrames: ff => {
            zf = Xf((() => {
              ef || ff()
            }))
          },
          whenShown: ff => {
            const tf = () => {
              ef || (wf = !0, uf = performance.now(), ff())
            };
            Cf = df.whenShown((() => {
              nf.c.get("isAppSkipped") ? Uf = tf : tf()
            }))
          },
          whenIdle: ff => {
            rf = of(Jf ??= (0, af.c)(), (() => {
              ef || ff()
            }))
          },
          after: (ff, tf) => {
            bf = setTimeout((() => {
              ef || tf()
            }), ff)
          },
          finish: Of
        }), () => {
          ef = !0, clearTimeout(bf), zf(), Tf(), kf(), Cf(), Lf.f.unsubscribe(Kf)
        }
      }), []), !sf
    }
  },
  11299: (ff, tf, If) => {
    If.d(tf, {
      B: () => zf,
      D: () => uf,
      e: () => Lf,
      f: () => Ef,
      j: () => df,
      l: () => af,
      m: () => nf,
      n: () => ef,
      r: () => bf,
      u: () => Xf,
      w: () => Df,
      x: () => sf
    });
    const bf = 14,
      ef = 6,
      Lf = (bf + ef) / 2,
      nf = 200,
      Ef = nf / 2,
      af = nf / 2 - 1,
      df = ef / bf * (nf / 2),
      sf = (ff, tf) => -Math.PI / 2 + 2 * ff * Math.PI / tf,
      Df = (ff, tf, If) => {
        const bf = 2 * Math.PI / If;
        return (Math.round((Math.atan2(tf, ff) + Math.PI / 2) / bf) % If + If) % If
      },
      zf = .5,
      uf = (ff, tf, If) => Math.hypot(ff.x, ff.y) < zf ? If : Df(ff.x, ff.y, tf),
      Xf = (ff, tf, If, bf, ef) => {
        const Lf = Math.PI / tf,
          nf = sf(ff, tf),
          Ef = nf - Lf,
          af = nf + Lf,
          df = (ff, tf) => `${If+ff*Math.cos(tf)} ${If+ff*Math.sin(tf)}`;
        return [`M ${df(bf,Ef)}`, `L ${df(ef,Ef)}`, `A ${ef} ${ef} 0 0 1 ${df(ef,af)}`, `L ${df(bf,af)}`, `A ${bf} ${bf} 0 0 0 ${df(bf,Ef)}`, "Z"].join(" ")
      }
  },
  11350: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf
    });
    var bf = If(77),
      ef = If(11265),
      Lf = If(3952);

    function nf() {
      const ff = (0, Lf.j)("shopInfo"),
        [, tf] = (0, bf.useState)((() => (0, ef.d)(ff)));
      return (0, Lf.i)("shopInfo", (ff => {
        tf((0, ef.d)(ff))
      })), !(0, ef.d)(ff)
    }
  },
  11234: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      d: () => nf,
      f: () => Ef,
      j: () => ef
    });
    var bf = If(11236);
    const ef = ff => {
        const tf = [];
        ff.holdingGun && tf.push({
          kind: "reload"
        }), ff.touchscreenActionButton && tf.push({
          kind: "touchButton",
          label: ff.touchscreenActionButton
        });
        for (const Lf of null !== (If = null === (ef = ff.customButtons) || void 0 === ef ? void 0 : ef.filter(bf.e)) && void 0 !== If ? If : []) {
          var If, ef;
          tf.push({
            kind: "customButton",
            id: Lf.id,
            icon: Lf.icon,
            description: Lf.description
          })
        }
        return tf
      },
      Lf = ff => ff.length >= 2,
      nf = ff => "specialAction" !== ff.kind,
      Ef = (ff, tf) => {
        if (null === ff || null === tf) return ff === tf;
        if (ff.kind !== tf.kind) return !1;
        switch (ff.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ff.action === tf.action;
          case "customButton":
            return ff.id === tf.id && ff.icon === tf.icon;
          case "touchButton":
            return ff.label === tf.label
        }
      }
  },
  11227: (ff, tf, If) => {
    If.d(tf, {
      b: () => sf,
      d: () => uf,
      g: () => Df,
      h: () => Xf
    });
    var bf = If(77),
      ef = If(28),
      Lf = If(1761),
      nf = If(11234),
      Ef = If(11238);
    let af = null;
    const df = () => af,
      sf = ff => {
        (0, nf.f)(af, ff) || (af = ff, ef.f.Os(Ef.e, af))
      },
      Df = () => {
        const [ff, tf] = (0, bf.useState)(df);
        return (0, Lf.e)(Ef.e, tf), ff
      };
    let zf = !1;
    const uf = ff => {
        ff !== zf && (zf = ff, ef.f.Os(Ef.g, ff))
      },
      Xf = () => {
        const [ff, tf] = (0, bf.useState)(zf);
        return (0, Lf.e)(Ef.g, tf), ff
      }
  },
  11238: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      e: () => bf,
      g: () => ef,
      h: () => Ef,
      l: () => af,
      p: () => df,
      t: () => nf
    });
    const bf = "controllerActionHintChanged",
      ef = "controllerActionWheelHintChanged",
      Lf = "controllerOpenChat",
      nf = "controllerSneakToggledChanged",
      Ef = "controllerAttackLatchedChanged",
      af = "controllerDropStackHoldChanged",
      df = "controllerPickBlockHintChanged"
  },
  11178: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      g: () => Lf,
      h: () => af,
      j: () => Ef
    });
    var bf = If(1761),
      ef = If(1720);
    const Lf = "controllerInventoryCursorChanged",
      nf = {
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
      Ef = () => {
        var ff, tf;
        return (0, bf.f)(Lf, null !== (ff = null === (tf = (0, ef.d)()) || void 0 === tf ? void 0 : tf.getInventoryCursorState()) && void 0 !== ff ? ff : nf)
      },
      af = () => {
        var ff, tf;
        return null !== (ff = null === (tf = (0, ef.d)()) || void 0 === tf ? void 0 : tf.isPadSteppingSlots()) && void 0 !== ff && ff
      }
  },
  11176: (ff, tf, If) => {
    If.d(tf, {
      d: () => zf,
      g: () => Ef,
      j: () => af,
      k: () => nf,
      l: () => Lf,
      p: () => sf,
      t: () => Df
    });
    let bf = null;
    const ef = new Set,
      Lf = ff => (bf = ff, () => {
        if (bf === ff) {
          bf = null;
          for (const ff of ef) ff()
        }
      }),
      nf = ff => (ef.add(ff), () => {
        ef.delete(ff)
      }),
      Ef = () => bf,
      af = () => null !== bf;
    let df = null;
    const sf = ff => {
        df = ff
      },
      Df = () => {
        const ff = df;
        return df = null, ff
      },
      zf = (ff, tf) => {
        var If, bf;
        return null !== (If = null !== (bf = ff.find((ff => ff.element === tf))) && void 0 !== bf ? bf : ff.find((ff => ff.element.contains(tf)))) && void 0 !== If ? If : null
      }
  },
  11183: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      f: () => nf
    });
    var bf = If(77);
    const ef = new WeakMap,
      Lf = ff => {
        var tf, If;
        return null !== (tf = null === (If = ef.get(ff)) || void 0 === If ? void 0 : If.current) && void 0 !== tf ? tf : null
      },
      nf = (ff, tf) => {
        const If = (0, bf.useRef)(tf);
        If.current = tf;
        const Lf = (0, bf.useRef)(null);
        (0, bf.useEffect)((() => {
          const tf = ff.current,
            bf = Lf.current;
          tf !== bf && (bf && ef.get(bf) === If && ef.delete(bf), Lf.current = tf, tf && ef.set(tf, If))
        })), (0, bf.useEffect)((() => () => {
          const ff = Lf.current;
          ff && ef.get(ff) === If && ef.delete(ff), Lf.current = null
        }), [])
      }
  },
  11342: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      f: () => af,
      j: () => Ef
    });
    If(28);
    var bf = If(2408),
      ef = If(1720),
      Lf = If(1708);
    const nf = ff => {
        var tf, If;
        return (0, Lf.i)() && null !== (tf = null === (If = (0, ef.d)()) || void 0 === If ? void 0 : If.getGlyphForNoaAction(ff)) && void 0 !== tf ? tf : null
      },
      Ef = "controllerGlyph:",
      af = ff => ff.startsWith(Ef);
    Lf.c, bf.i, bf.e
  },
  10661: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      e: () => af,
      f: () => Lf
    });
    const bf = (ff, tf) => {
        var If, bf;
        return null !== (If = ff && (null === (bf = Object.getOwnPropertyDescriptor(ff, tf)) || void 0 === bf ? void 0 : bf.get)) && void 0 !== If ? If : null
      },
      ef = ff => {
        const tf = ff.vendorName;
        return "string" === typeof tf ? tf : void 0
      },
      Lf = ff => {
        const tf = ff;
        return {
          index: tf.index,
          id: tf.id,
          connected: tf.connected,
          mapping: tf.mapping,
          buttons: Array.from(tf.buttons, (ff => ({
            pressed: ff.pressed,
            value: ff.value
          }))),
          axes: Array.from(tf.axes),
          vendorName: ef(ff)
        }
      },
      nf = ((ff, tf) => {
        const If = bf(ff, "index"),
          Lf = bf(ff, "id"),
          nf = bf(ff, "connected"),
          Ef = bf(ff, "mapping"),
          af = bf(ff, "buttons"),
          df = bf(ff, "axes"),
          sf = bf(tf, "pressed"),
          Df = bf(tf, "value");
        return If && Lf && nf && Ef && af && df && sf && Df ? ff => {
          const tf = af.call(ff),
            bf = df.call(ff),
            zf = {
              index: Number(If.call(ff)),
              id: String(Lf.call(ff)),
              connected: !0 === nf.call(ff),
              mapping: String(Ef.call(ff)),
              buttons: [],
              axes: [],
              vendorName: ef(ff)
            };
          for (let If = 0; If < tf.length; If++) zf.buttons.push({
            pressed: !0 === sf.call(tf[If]),
            value: Number(Df.call(tf[If]))
          });
          for (let If = 0; If < bf.length; If++) zf.axes.push(Number(bf[If]));
          return zf
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Ef = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      af = () => Ef ? Ef.call(navigator) : []
  },
  10665: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef
    });
    const bf = ff => ({
        pressed: ff,
        value: ff ? 1 : 0
      }),
      ef = ff => {
        const tf = tf => {
            var If;
            return null !== (If = ff.buttons[tf]) && void 0 !== If ? If : bf(!1)
          },
          If = tf => {
            var If;
            return null !== (If = ff.axes[tf]) && void 0 !== If ? If : 0
          },
          ef = ff.axes.length > 9,
          Lf = ef ? (ff => {
            const tf = 0 !== ff;
            return {
              up: tf && (ff >= -1 && ff < -.7 || ff >= .95 && ff <= 1),
              right: tf && ff >= -.75 && ff < -.1,
              down: tf && ff >= -.2 && ff < .45,
              left: tf && ff >= .4 && ff <= 1
            }
          })(If(9)) : {
            up: If(5) < -.5,
            down: If(5) > .5,
            left: If(4) < -.5,
            right: If(4) > .5
          };
        return {
          ...ff,
          mapping: "standard",
          buttons: [tf(1), tf(2), tf(0), tf(3), tf(4), tf(5), tf(6), tf(7), tf(8), tf(9), tf(10), tf(11), bf(Lf.up), bf(Lf.down), bf(Lf.left), bf(Lf.right), tf(12)],
          axes: [If(0), If(1), If(2), If(ef ? 5 : 3)]
        }
      }
  },
  11211: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      e: () => ef
    });
    let bf = null;
    const ef = function(ff) {
        const tf = {
          cycle: ff,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return bf = tf, () => {
          bf === tf && (bf = null)
        }
      },
      Lf = () => {
        var ff;
        return null !== (ff = bf) && void 0 !== ff && ff.canCycle() ? bf.cycle : null
      }
  },
  11318: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      g: () => nf,
      j: () => Lf,
      m: () => bf,
      p: () => Ef,
      r: () => df,
      u: () => sf
    });
    const bf = "controllerActionWheelOpen",
      ef = "controllerActionWheelAim",
      Lf = "controllerActionWheelCommit",
      nf = "controllerActionWheelClose",
      Ef = "controllerActionWheelPick";
    let af = !1;
    const df = () => af,
      sf = ff => {
        af = ff
      }
  },
  11314: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      g: () => ef
    });
    let bf = 0;
    const ef = () => {
        bf++
      },
      Lf = () => bf
  },
  11206: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      e: () => ef,
      i: () => nf,
      k: () => Lf,
      m: () => bf,
      q: () => df
    });
    const bf = "controllerQuickChatWheelOpen",
      ef = "controllerQuickChatWheelAim",
      Lf = "controllerQuickChatWheelCommit",
      nf = "controllerQuickChatWheelClose";
    let Ef = !1;
    const af = () => Ef,
      df = ff => {
        Ef = ff
      }
  },
  11330: (ff, tf, If) => {
    If.d(tf, {
      d: () => uf,
      h: () => zf,
      k: () => Df,
      m: () => sf
    });
    var bf = If(28),
      ef = If(11335),
      Lf = If(2847);
    const nf = 40;
    let Ef = !1,
      af = 0;

    function df() {
      let ff = 0;
      return tf => {
        ff >= nf || (ff++, (0, Lf.i)("frame", `${tf} at ${(0,ef.b)(performance.now())} ms${ff===nf?" (last of these lines)":""}`))
      }
    }

    function sf() {
      if (af = 0, Ef) return;
      Ef = !0;
      const ff = df();
      bf.f.subscribe("cameraZoomSet", (tf => {
        0 === af && tf > 0 ? ff(`zoom left first person (to ${tf.toFixed(1)})`) : af > 0 && 0 === tf && ff("zoom back to first person"), af = tf
      }));
      const tf = df(),
        If = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [ef, Lf] of Object.entries(If)) bf.f.subscribe(ef, (() => {
        tf(`emote wheel asked for (${Lf})`)
      }))
    }

    function Df(ff, tf, If) {
      (0, Lf.n)("frame") && (0, Lf.i)("frame", `${ff} prewarm ${tf} after ${Math.round(If)} ms, at ${(0,ef.b)(performance.now())} ms`)
    }

    function zf(ff, tf, If) {
      (0, Lf.n)("frame") && (0, Lf.i)("frame", `emote wheel drawn closed (opacity ${If}) ${ff} after ${Math.round(tf)} ms, at ${(0,ef.b)(performance.now())} ms`)
    }

    function uf() {
      (0, Lf.n)("frame") && (0, Lf.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ef.b)(performance.now())} ms`)
    }
  },
  11321: (ff, tf, If) => {
    If.d(tf, {
      c: () => zf
    });
    var bf = If(1480),
      ef = If(2149),
      Lf = If(10661),
      nf = If(1735),
      Ef = If(10665);
    const af = 2e3,
      df = 300,
      sf = .25,
      Df = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function zf() {
      let ff = performance.now();
      const tf = new Set,
        If = new Set,
        zf = bf => {
          ff = performance.now(), bf instanceof KeyboardEvent ? "keyup" === bf.type ? ("Meta" === bf.key && tf.clear(), tf.delete(bf.code)) : bf.metaKey || tf.add(bf.code) : "pointerdown" === bf.type ? If.add(bf.pointerId) : "pointerup" !== bf.type && "pointercancel" !== bf.type || If.delete(bf.pointerId)
        },
        uf = () => {
          tf.clear(), If.clear()
        };
      for (const bf of Df) window.addEventListener(bf, zf, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", uf), {
        pollMsUntilIdle: () => {
          const Df = performance.now();
          return (tf.size > 0 || If.size > 0 || "visible" !== document.visibilityState || (0, ef.e)(document.activeElement) || function() {
            let ff = [];
            try {
              ff = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const tf of ff) {
              if (!tf) continue;
              const ff = (0, Lf.f)(tf),
                If = (0, nf.f)(ff) ? (0, Ef.c)(ff) : ff,
                bf = "standard" === If.mapping ? If.axes.slice(0, 4) : [];
              if (If.buttons.some((ff => ff.pressed)) || bf.some((ff => Math.abs(ff) > sf))) return !0
            }
            return !1
          }()) && (ff = Df), Math.max(0, ff + ((0, bf.j)() ? df : af) - Df)
        },
        stop: () => {
          for (const ff of Df) window.removeEventListener(ff, zf, {
            capture: !0
          });
          window.removeEventListener("blur", uf)
        }
      }
    }
  },
  11265: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf
    });
    var bf = If(11267),
      ef = If(730),
      Lf = If(799);

    function nf(ff) {
      var tf, If;
      if ((0, ef.D)(ff)) return !0;
      const nf = null !== (tf = null === (If = Lf.siteUsedData[Lf.siteUsed]) || void 0 === If ? void 0 : If.adConfig.showRewardedAds) && void 0 !== tf && tf;
      for (const ef in ff) {
        const tf = ff[ef];
        if (null !== tf && void 0 !== tf && tf.items)
          for (const ff in tf.items)
            if ((0, bf.g)(tf.items[ff], nf)) return !1
      }
      return !0
    }
  },
  11338: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);