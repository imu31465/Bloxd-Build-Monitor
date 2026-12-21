export const id = 220;
export const ids = [220];
export const modules = {
  12672: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => bk,
      i: () => Lk,
      l: () => Dk,
      m: () => Gk,
      p: () => Ek,
      q: () => Ck
    });
    jk(76);
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(791),
      wk = jk(3287),
      Tk = jk(1528),
      ck = jk(5e3),
      yk = jk(12678),
      Uk = jk(1413);

    function Ak(kk) {
      return (0, yk.u)(kk, Qk.l, yk.f, yk.j, yk.l)
    }

    function Ck(kk) {
      const Rk = [];
      for (let rk = 0; rk < Qk.l; rk++) {
        var jk;
        Rk.push(null !== (jk = kk[rk]) && void 0 !== jk ? jk : null)
      }
      return Rk
    }

    function Ek(kk) {
      return kk.findIndex((kk => null !== kk))
    }

    function Gk(kk) {
      let {
        closed: Rk,
        closedDrawing: jk,
        closedHighlight: rk,
        pad: Qk = !1
      } = kk;
      return Yk()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: Qk,
        EmoteWheelOverlayClosed: Rk,
        EmoteWheelOverlayClosedDrawing: Rk && jk,
        EmoteWheelOverlayClosedHighlight: Rk && rk
      })
    }

    function Lk(kk) {
      return kk.flatMap((kk => {
        const Rk = null !== kk ? (0, ck.f)("emote", kk) : null;
        return null !== Rk ? [Rk] : []
      }))
    }

    function Dk(kk, Rk, jk) {
      const rk = null !== Rk ? kk[Rk] : null;
      return null !== rk ? (0, wk.j)(rk).displayName : jk("emotes:pickEmote")
    }

    function bk(kk) {
      let {
        slots: Rk,
        highlightedSlotIdx: jk,
        centreLabel: rk,
        onSelect: Ck
      } = kk;
      const {
        t: Ek
      } = (0, Tk.D)();
      return (0, Uk.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * yk.r + "rem",
          height: 2 * yk.r + "rem"
        },
        children: [(0, Uk.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${yk.p} ${yk.p}`,
          children: [Rk.map(((kk, Rk) => (0, Uk.jsx)("path", {
            d: Ak(Rk),
            className: Yk()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: Rk === jk,
              EmoteWheelWedgeDisabled: null === kk
            }),
            onClick: Rk => {
              Rk.stopPropagation(), null !== kk && (null === Ck || void 0 === Ck || Ck(kk))
            },
            "aria-label": null !== kk ? (0, wk.j)(kk).displayName : Ek("emotes:emptySlot")
          }, Rk))), (0, Uk.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: yk.f,
            cy: yk.f,
            r: yk.l
          }), (0, Uk.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: yk.f,
            cy: yk.f,
            r: yk.j
          }), null !== jk && (0, Uk.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: Ak(jk)
          })]
        }), Rk.map(((kk, Rk) => {
          const rk = (0, yk.B)(Rk, Qk.l),
            wk = yk.e * Math.cos(rk),
            Tk = yk.e * Math.sin(rk);
          return (0, Uk.jsx)("div", {
            className: Yk()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: Rk === jk,
              EmoteWheelSlotIconDisabled: null === kk
            }),
            style: {
              left: `calc(50% + ${wk}rem)`,
              top: `calc(50% + ${Tk}rem)`,
              backgroundImage: null !== kk ? `url(${(0,ck.f)("emote",kk)})` : void 0
            },
            "aria-hidden": !0
          }, Rk)
        })), (0, Uk.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: rk
        })]
      })
    }
  },
  12669: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Fk,
      f: () => ak,
      h: () => pk
    });
    var rk = jk(76),
      Yk = jk(6978),
      Qk = jk(1454),
      wk = jk(1963),
      Tk = jk(29),
      ck = jk(6433),
      yk = jk(3287),
      Uk = jk(791),
      Ak = jk(2604),
      Ck = jk(2663),
      Ek = jk(1528),
      Gk = jk(21),
      Lk = jk(2194),
      Dk = jk(12672),
      bk = jk(12684),
      Bk = jk(12678),
      Ik = jk(12692),
      dk = jk(12569),
      lk = jk(12697),
      Sk = jk(4580),
      qk = jk(12701),
      nk = (jk(12734), jk(1413));
    let Kk = null;

    function ak() {
      return null !== Kk
    }

    function pk() {
      return "pad" === Kk
    }

    function zk() {
      return "inGame" === Gk.c.get("gameState") && !(0, Lk.w)()
    }
    const Fk = (0, rk.memo)((function() {
      const {
        t: kk
      } = (0, Ek.D)(), {
        userContext: Rk
      } = (0, Qk.d)(), [jk, Gk] = (0, rk.useState)(null), [pk, Fk] = (0, rk.useState)(null), Hk = (0, rk.useRef)(null), Zk = (0, rk.useCallback)((kk => {
        Hk.current = kk, Fk(kk)
      }), []), tk = (0, rk.useRef)(0), Xk = (0, rk.useRef)(null), xk = (0, rk.useRef)({
        x: 0,
        y: 0
      }), Jk = (0, rk.useRef)(null), [Nk, vk] = (0, rk.useState)(0), fk = (0, rk.useMemo)((() => {
        const kk = (0, Sk.q)(Rk);
        return (0, Dk.q)(kk)
      }), [Rk, Nk, Rk.getOwnedCosmeticPacks(), Rk.dailyDrop]), {
        keptInPlace: ik,
        closedDrawing: Vk,
        closedHighlightSlotIdx: sk,
        faceKey: uk,
        noteOpen: Pk,
        noteClose: mk
      } = (0, qk.h)(fk, ak);
      (0, Ck.d)("cosmeticsUpdated", (kk => {
        kk.some((kk => kk.local && "emote" === kk.lj)) && vk((kk => kk + 1))
      }));
      const hk = (0, rk.useRef)(!1),
        gk = (0, rk.useCallback)((function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === kk && (0, Ik.g)(), hk.current = Rk, Pk(kk), xk.current = {
            x: 0,
            y: 0
          }, Zk(null), Gk(kk)
        }), [Zk, Pk]),
        ek = (0, rk.useCallback)((() => {
          mk(), Gk(null), Zk(null), xk.current = {
            x: 0,
            y: 0
          }
        }), [Zk, mk]),
        Wk = (0, rk.useCallback)((kk => {
          if (Date.now() < tk.current) return;
          const Rk = (0, yk.j)(kk),
            jk = !!Rk.holdUntilMove,
            rk = jk ? 600 : Math.ceil(1e3 * Rk.animation.animation_length / yk.b) + 200;
          tk.current = Date.now() + rk, Xk.current = kk, Ak.gameBridge.send("playEmote", kk), Ak.gameBridge.send("applyTemporaryThirdPerson", jk ? {} : {
            durationMs: rk
          })
        }), []);
      (0, wk.e)("requestToggleEmoteWheel", (() => {
        null === jk ? zk() && gk("click") : ek()
      })), (0, wk.e)("requestEmoteWheelHoldOpen", (() => {
        null === jk && zk() && gk((0, bk.e)() ? "hold" : "click")
      })), (0, wk.e)("requestEmoteWheelPadOpen", (kk => {
        null !== jk || !zk() || (0, dk.c)() || (0, lk.l)() || gk("pad", kk)
      })), (0, wk.e)("requestEmoteRepeatLast", (() => {
        if (null !== jk || !zk() || (0, dk.c)() || (0, lk.l)()) return;
        const kk = Xk.current;
        null !== kk && fk.includes(kk) ? Wk(kk) : gk("pad", !0)
      }));
      const Ok = () => {
        const kk = Hk.current,
          Rk = null !== kk ? fk[kk] : null;
        null !== Rk && "pad" === jk && Date.now() < tk.current || (ek(), null !== Rk && Wk(Rk))
      };
      (0, wk.e)("emoteWheelPadAim", (kk => {
        if ("pad" !== jk) return;
        const Rk = (0, Bk.E)(kk, Uk.l, Hk.current);
        Zk(null !== Rk && null !== fk[Rk] ? Rk : null)
      })), (0, wk.e)("requestEmoteWheelPadCommit", (kk => {
        "pad" !== jk || kk && hk.current || Ok()
      })), (0, wk.e)("appManagerUpdated|activeInputDevice", (kk => {
        null !== jk && "pad" === jk !== ("gamepad" === kk) && ek()
      })), (0, rk.useLayoutEffect)((() => (Kk = jk, (0, ck.v)("emoteWheel", "pad" === jk), Tk.l.EA(ck.j), () => {
        Kk = null, (0, ck.v)("emoteWheel", !1), Tk.l.EA(ck.j)
      })), [jk]), (0, wk.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === jk && Ok()
      })), (0, wk.e)("requestEmoteWheelClose", (() => {
        null !== jk && ek()
      })), (0, wk.e)("appManagerUpdated|gameState", (kk => {
        "inGame" !== kk && ek()
      })), (0, wk.e)("appManagerUpdated|menuStack", (() => {
        (0, Lk.w)() && ek()
      })), (0, wk.e)("pointerLockUpdate", (kk => {
        kk || "hold" !== jk || ek()
      })), (0, rk.useEffect)((() => {
        if (null === jk) return;
        const kk = kk => {
          "Escape" === kk.key && (kk.stopImmediatePropagation(), kk.preventDefault(), ek())
        };
        return document.addEventListener("keydown", kk, !0), () => {
          document.removeEventListener("keydown", kk, !0)
        }
      }), [jk, ek]), (0, Yk.d)(!0, "click" === jk, "EmoteWheelOverlay"), (0, rk.useEffect)((() => {
        if ("hold" === jk) return Ak.gameBridge.send("holdEmoteWheel", !0), () => {
          Ak.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [jk]), (0, rk.useEffect)((() => {
        if ("hold" !== jk) return;
        const kk = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          Rk = Bk.r * kk,
          rk = Bk.q * kk,
          Yk = kk => {
            let jk = xk.current.x + kk.movementX,
              Yk = xk.current.y + kk.movementY;
            const Qk = Math.hypot(jk, Yk);
            if (Qk > Rk) {
              const kk = Rk / Qk;
              jk *= kk, Yk *= kk
            }
            xk.current = {
              x: jk,
              y: Yk
            }, Zk(function(kk, Rk, jk, rk) {
              if (Math.hypot(kk, Rk) < jk) return null;
              const Yk = (0, Bk.y)(kk, Rk, Uk.l);
              return null === rk[Yk] ? null : Yk
            }(jk, Yk, rk, fk))
          };
        return document.addEventListener("mousemove", Yk), () => {
          document.removeEventListener("mousemove", Yk)
        }
      }), [jk, fk, Zk]);
      const Mk = null === jk,
        kR = !Mk || ik;
      if ((0, rk.useLayoutEffect)((() => {
          var kk;
          null === (kk = Jk.current) || void 0 === kk || kk.toggleAttribute("inert", Mk)
        }), [Mk, kR]), !kR) return null;
      const RR = Mk ? sk : "hold" === jk || "pad" === jk ? pk : null,
        jR = (0, Dk.l)(fk, Mk ? sk : pk, kk);
      return (0, nk.jsx)("div", {
        ref: Jk,
        className: (0, Dk.m)({
          closed: Mk,
          closedDrawing: Vk,
          closedHighlight: null !== sk,
          pad: "pad" === jk
        }),
        "aria-hidden": !!Mk || void 0,
        onMouseDown: Mk ? void 0 : kk => {
          kk.target === kk.currentTarget && ek()
        },
        children: (0, nk.jsx)(Dk.e, {
          slots: fk,
          highlightedSlotIdx: RR,
          centreLabel: jR,
          onSelect: Mk ? void 0 : kk => {
            ek(), Wk(kk)
          }
        }, uk)
      })
    }))
  },
  12613: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      f: () => Qk
    });
    var rk = jk(2588);
    const Yk = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Qk = kk => "string" === typeof kk.icon && "" !== kk.icon && "string" === typeof kk.keycode && Yk.test(kk.keycode),
      wk = kk => "Space" === kk ? "_" : rk.h[kk]
  },
  12684: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(21);

    function Yk() {
      return !rk.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12708: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak,
      f: () => Lk,
      h: () => Gk,
      k: () => Ik,
      n: () => Dk,
      q: () => Bk,
      t: () => bk
    });
    var rk = jk(76),
      Yk = jk(4316),
      Qk = jk(29),
      wk = jk(21),
      Tk = jk(12717),
      ck = jk(12706),
      yk = jk(961),
      Uk = jk(4970);
    const Ak = 2e3,
      Ck = 2,
      Ek = 8;

    function Gk(kk, Rk) {
      let {
        lowPriority: jk = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const rk = kk.map((kk => {
        const Rk = new Image;
        return jk && (Rk.fetchPriority = "low"), Rk.src = kk, Rk.decode().catch((() => {}))
      }));
      return new Promise((kk => {
        const jk = setTimeout((() => {
          kk("timed out")
        }), Rk);
        Promise.all(rk).then((() => {
          clearTimeout(jk), kk("decoded")
        }))
      }))
    }

    function Lk(kk) {
      let Rk = 0,
        jk = 0;
      const rk = () => {
        Rk++, Rk > Ck ? kk() : jk = requestAnimationFrame(rk)
      };
      return jk = requestAnimationFrame(rk), () => {
        cancelAnimationFrame(jk)
      }
    }

    function Dk(kk) {
      let Rk = () => {};
      const jk = () => {
        Rk = (0, yk.d)((Rk => {
          Rk.timeRemaining() < Ek ? jk() : kk()
        }))
      };
      return jk(), () => {
        Rk()
      }
    }

    function bk(kk, Rk) {
      let jk = () => {},
        rk = null;
      const Yk = () => {
        jk = kk((() => {
          const kk = (0, Uk.d)();
          null !== kk ? (rk = kk, Rk(kk)) : jk = (0, Uk.u)(Yk)
        }))
      };
      return Yk(), () => {
        var kk;
        jk(), null === (kk = rk) || void 0 === kk || kk()
      }
    }

    function Bk(kk, Rk) {
      return bk((Rk => function(kk, Rk) {
        let jk, rk = !1,
          Yk = () => {};
        const Qk = () => {
          if (rk) return;
          const wk = kk.pollMsUntilIdle();
          wk > 0 ? jk = setTimeout(Qk, wk) : Yk = (0, yk.d)((jk => {
            rk || (jk.timeRemaining() < Ek || kk.pollMsUntilIdle() > 0 ? Qk() : Rk())
          }))
        };
        return Qk(), () => {
          rk = !0, clearTimeout(jk), Yk()
        }
      }(kk, Rk)), Rk)
    }

    function Ik(kk, Rk) {
      let {
        drawsOnShow: jk = !1,
        keepsWatching: yk = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Uk = jk || yk,
        Ak = (0, Yk.i)(),
        [Ck, Ek] = (0, rk.useState)((() => Ak.shown || !Uk && wk.c.get("isAppSkipped"))),
        [Gk, Dk] = (0, rk.useState)(!1);
      return (0, rk.useEffect)((() => {
        if (Ck) return;
        let jk, rk = !1,
          Yk = () => {},
          Gk = performance.now(),
          bk = () => {},
          Ik = !Uk,
          dk = null,
          lk = null,
          Sk = !1,
          qk = null,
          nk = () => {};
        const Kk = () => {
            var kk;
            nk(), null === (kk = qk) || void 0 === kk || kk.stop(), qk = null
          },
          ak = Rk => {
            rk || (rk = !0, Kk(), Ek(!0), (0, Tk.D)(kk, Rk, performance.now() - Gk))
          },
          pk = Uk ? () => {} : Ak.whenShown((() => {
            ak("cut short as the in-game UI showed")
          })),
          zk = Qk.l.subscribe("appManagerUpdated|isAppSkipped", (Rk => {
            if (Rk && Ik && yk && null !== lk) jk = lk, Ik = !1, Sk = !0, Yk(), Yk = () => {}, Kk(), nk = () => {}, Dk(!0), dk = jk, (0, Tk.D)(kk, "paused by a full-screen prompt", performance.now() - Gk);
            else if (Rk && Ik) ak("cut short by a full-screen prompt");
            else if (!Rk && null !== dk) {
              const kk = dk;
              dk = null, kk()
            }
            var jk
          }));
        return Ik && wk.c.get("isAppSkipped") && ak("cut short by a full-screen prompt"), rk || Rk({
          over: () => rk,
          paused: () => Sk,
          afterFrames: kk => {
            Sk || (Yk = Lk((() => {
              rk || Sk || kk()
            })))
          },
          whenShown: kk => {
            const Rk = () => {
              rk || (Ik = !0, Sk ? (Sk = !1, kk(), Dk(!1)) : (Gk = performance.now(), kk()))
            };
            yk && (lk = Rk), bk = Ak.whenShown((() => {
              wk.c.get("isAppSkipped") ? dk = Rk : Rk()
            }))
          },
          whenIdle: kk => {
            Sk || (nk = Bk(qk ??= (0, ck.c)(), (Rk => {
              rk || Sk ? Rk() : kk(Rk)
            })))
          },
          after: (kk, Rk) => {
            jk = setTimeout((() => {
              rk || Rk()
            }), kk)
          },
          finish: ak
        }), () => {
          rk = !0, clearTimeout(jk), Yk(), Kk(), pk(), bk(), Qk.l.unsubscribe(zk)
        }
      }), []), !Ck && !Gk
    }
  },
  12678: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Uk,
      D: () => Ck,
      E: () => Ek,
      e: () => Qk,
      f: () => Tk,
      j: () => yk,
      l: () => ck,
      p: () => wk,
      q: () => Yk,
      r: () => rk,
      u: () => Gk,
      y: () => Ak
    });
    const rk = 14,
      Yk = 6,
      Qk = (rk + Yk) / 2,
      wk = 200,
      Tk = wk / 2,
      ck = wk / 2 - 1,
      yk = Yk / rk * (wk / 2),
      Uk = (kk, Rk) => -Math.PI / 2 + 2 * kk * Math.PI / Rk,
      Ak = (kk, Rk, jk) => {
        const rk = 2 * Math.PI / jk;
        return (Math.round((Math.atan2(Rk, kk) + Math.PI / 2) / rk) % jk + jk) % jk
      },
      Ck = .5,
      Ek = (kk, Rk, jk) => Math.hypot(kk.x, kk.y) < Ck ? jk : Ak(kk.x, kk.y, Rk),
      Gk = (kk, Rk, jk, rk, Yk) => {
        const Qk = Math.PI / Rk,
          wk = Uk(kk, Rk),
          Tk = wk - Qk,
          ck = wk + Qk,
          yk = (kk, Rk) => `${jk+kk*Math.cos(Rk)} ${jk+kk*Math.sin(Rk)}`;
        return [`M ${yk(rk,Tk)}`, `L ${yk(Yk,Tk)}`, `A ${Yk} ${Yk} 0 0 1 ${yk(Yk,ck)}`, `L ${yk(rk,ck)}`, `A ${rk} ${rk} 0 0 0 ${yk(rk,Tk)}`, "Z"].join(" ")
      }
  },
  12701: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ak,
      e: () => Ek,
      h: () => Gk
    });
    var rk = jk(76),
      Yk = jk(21),
      Qk = jk(12706),
      wk = jk(12708),
      Tk = jk(4970),
      ck = jk(12672),
      yk = jk(12717),
      Uk = jk(1720);
    const Ak = 150,
      Ck = 1e3;

    function Ek() {
      const kk = (0, Uk.o)("wheelClosedDraw");
      return "zero" === kk || "off" === kk ? kk : "nearZero"
    }

    function Gk(kk, Rk) {
      const [jk, Uk] = (0, rk.useState)(!1), [Gk, Lk] = (0, rk.useState)(!1), [Dk, bk] = (0, rk.useState)(null), [Bk, Ik] = (0, rk.useState)(0), dk = (0, rk.useRef)(null), lk = (0, rk.useRef)(kk);
      lk.current = kk;
      const Sk = (0, rk.useRef)(Rk);
      Sk.current = Rk;
      const qk = (0, rk.useRef)(!1),
        nk = (0, rk.useCallback)((() => {
          qk.current && (qk.current = !1, (0, yk.k)(lk.current))
        }), []);
      (0, rk.useEffect)((() => nk), [nk]);
      const Kk = (0, rk.useCallback)((kk => {
        const Rk = dk.current;
        qk.current = !0, (0, yk.t)(kk, lk.current, null !== Rk), null !== Rk && (Rk(), Ik((kk => kk + 1))), Uk(!0)
      }), []);
      return (0, rk.useEffect)((() => {
        const kk = Ek();
        if ("off" === kk) return void(0, yk.i)();
        const Rk = "nearZero" === kk,
          jk = Rk ? "closed draw" : "closed raster at opacity 0",
          rk = (0, Qk.c)(),
          Gk = performance.now();
        let Dk, Bk = !1,
          Ik = () => {},
          qk = () => {};
        const nk = () => {
            Ik(), qk(), clearTimeout(Dk)
          },
          Kk = kk => {
            Bk = !0, rk.stop(), (0, yk.o)(kk, performance.now() - Gk, Rk ? .004 : 0)
          },
          ak = kk => {
            Ik = (0, wk.q)(rk, (Rk => {
              if (Sk.current() || Yk.c.get("isAppSkipped")) return Rk(), void(Dk = setTimeout((() => {
                ak(kk)
              }), Ck));
              kk(Rk)
            }))
          },
          pk = () => {
            ak((kk => {
              if ((0, Tk.k)("emote wheel highlight")) return kk(), void Kk("its highlight drawn in the join's waits");
              const rk = (0, ck.p)(lk.current);
              if (rk < 0) return kk(), void Kk("with no emote to highlight");
              const Yk = () => {
                dk.current = null, bk(null), Lk(!1)
              };
              dk.current = () => {
                nk(), Yk(), pk()
              }, Lk(Rk), bk(rk);
              const Qk = (0, Tk.n)("emote wheel highlight");
              qk = (0, wk.f)((() => {
                Dk = setTimeout((() => {
                  Yk(), (0, yk.p)(jk, lk.current), Rk && Qk(), kk(), Kk("with its highlight")
                }), Ak)
              }))
            }))
          };
        return ak((kk => {
          Uk(!0), Lk(Rk);
          const rk = (0, Tk.n)("emote wheel closed");
          qk = (0, wk.f)((() => {
            Lk(!1), (0, yk.p)(jk, lk.current), Rk && rk(), kk(), (0, Tk.k)("emote wheel highlight") ? Kk("its highlight drawn in the join's waits") : (0, wk.h)((0, ck.i)(lk.current), wk.d).then((() => {
              Bk || pk()
            }))
          }))
        })), () => {
          Bk = !0, nk(), rk.stop(), dk.current = null
        }
      }), []), {
        keptInPlace: jk,
        closedDrawing: Gk,
        closedHighlightSlotIdx: Dk,
        faceKey: Bk,
        noteOpen: Kk,
        noteClose: nk
      }
    }
  },
  12758: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk
    });
    var rk = jk(76),
      Yk = jk(12639),
      Qk = jk(4311);

    function wk() {
      const kk = (0, Qk.i)("shopInfo"),
        [, Rk] = (0, rk.useState)((() => (0, Yk.b)(kk)));
      return (0, Qk.h)("shopInfo", (kk => {
        Rk((0, Yk.b)(kk))
      })), !(0, Yk.b)(kk)
    }
  },
  12608: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk,
      j: () => Tk,
      l: () => Yk
    });
    var rk = jk(12613);
    const Yk = kk => {
        const Rk = [];
        kk.holdingGun && Rk.push({
          kind: "reload"
        }), kk.touchscreenActionButton && Rk.push({
          kind: "touchButton",
          label: kk.touchscreenActionButton
        });
        for (const Qk of null !== (jk = null === (Yk = kk.customButtons) || void 0 === Yk ? void 0 : Yk.filter(rk.f)) && void 0 !== jk ? jk : []) {
          var jk, Yk;
          Rk.push({
            kind: "customButton",
            id: Qk.id,
            icon: Qk.icon,
            description: Qk.description
          })
        }
        return Rk
      },
      Qk = kk => kk.length >= 2,
      wk = kk => "specialAction" !== kk.kind,
      Tk = (kk, Rk) => {
        if (null === kk || null === Rk) return kk === Rk;
        if (kk.kind !== Rk.kind) return !1;
        switch (kk.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return kk.action === Rk.action;
          case "customButton":
            return kk.id === Rk.id && kk.icon === Rk.icon;
          case "touchButton":
            return kk.label === Rk.label
        }
      }
  },
  12604: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      g: () => Ek,
      h: () => Ak,
      i: () => Gk
    });
    var rk = jk(76),
      Yk = jk(29),
      Qk = jk(1963),
      wk = jk(12608),
      Tk = jk(12621);
    let ck = null;
    const yk = () => ck,
      Uk = kk => {
        (0, wk.j)(ck, kk) || (ck = kk, Yk.l.EA(Tk.h, ck))
      },
      Ak = () => {
        const [kk, Rk] = (0, rk.useState)(yk);
        return (0, Qk.e)(Tk.h, Rk), kk
      };
    let Ck = !1;
    const Ek = kk => {
        kk !== Ck && (Ck = kk, Yk.l.EA(Tk.l, kk))
      },
      Gk = () => {
        const [kk, Rk] = (0, rk.useState)(Ck);
        return (0, Qk.e)(Tk.l, Rk), kk
      }
  },
  12621: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => wk,
      e: () => Qk,
      h: () => rk,
      l: () => Yk,
      p: () => Tk,
      t: () => ck,
      x: () => yk
    });
    const rk = "controllerActionHintChanged",
      Yk = "controllerActionWheelHintChanged",
      Qk = "controllerOpenChat",
      wk = "controllerSneakToggledChanged",
      Tk = "controllerAttackLatchedChanged",
      ck = "controllerDropStackHoldChanged",
      yk = "controllerPickBlockHintChanged"
  },
  12536: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      g: () => Qk,
      k: () => ck,
      m: () => Tk
    });
    var rk = jk(1963),
      Yk = jk(1907);
    const Qk = "controllerInventoryCursorChanged",
      wk = {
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
      Tk = () => {
        var kk, Rk;
        return (0, rk.h)(Qk, null !== (kk = null === (Rk = (0, Yk.c)()) || void 0 === Rk ? void 0 : Rk.getInventoryCursorState()) && void 0 !== kk ? kk : wk)
      },
      ck = () => {
        var kk, Rk;
        return null !== (kk = null === (Rk = (0, Yk.c)()) || void 0 === Rk ? void 0 : Rk.isPadSteppingSlots()) && void 0 !== kk && kk
      }
  },
  12533: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      g: () => Tk,
      h: () => ck,
      l: () => wk,
      o: () => Qk,
      q: () => Uk,
      r: () => Ak
    });
    let rk = null;
    const Yk = new Set,
      Qk = kk => (rk = kk, () => {
        if (rk === kk) {
          rk = null;
          for (const kk of Yk) kk()
        }
      }),
      wk = kk => (Yk.add(kk), () => {
        Yk.delete(kk)
      }),
      Tk = () => rk,
      ck = () => null !== rk;
    let yk = null;
    const Uk = kk => {
        yk = kk
      },
      Ak = () => {
        const kk = yk;
        return yk = null, kk
      },
      Ck = (kk, Rk) => {
        var jk, rk;
        return null !== (jk = null !== (rk = kk.find((kk => kk.element === Rk))) && void 0 !== rk ? rk : kk.find((kk => kk.element.contains(Rk)))) && void 0 !== jk ? jk : null
      }
  },
  12538: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk
    });
    var rk = jk(76);
    const Yk = new WeakMap,
      Qk = kk => {
        var Rk, jk;
        return null !== (Rk = null === (jk = Yk.get(kk)) || void 0 === jk ? void 0 : jk.current) && void 0 !== Rk ? Rk : null
      },
      wk = (kk, Rk) => {
        const jk = (0, rk.useRef)(Rk);
        jk.current = Rk;
        const Qk = (0, rk.useRef)(null);
        (0, rk.useEffect)((() => {
          const Rk = kk.current,
            rk = Qk.current;
          Rk !== rk && (rk && Yk.get(rk) === jk && Yk.delete(rk), Qk.current = Rk, Rk && Yk.set(Rk, jk))
        })), (0, rk.useEffect)((() => () => {
          const kk = Qk.current;
          kk && Yk.get(kk) === jk && Yk.delete(kk), Qk.current = null
        }), [])
      }
  },
  12741: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      e: () => ck,
      h: () => Tk
    });
    jk(29);
    var rk = jk(2602),
      Yk = jk(1907),
      Qk = jk(1888);
    const wk = kk => {
        var Rk, jk;
        return (0, Qk.l)() && null !== (Rk = null === (jk = (0, Yk.c)()) || void 0 === jk ? void 0 : jk.getGlyphForNoaAction(kk)) && void 0 !== Rk ? Rk : null
      },
      Tk = "controllerGlyph:",
      ck = kk => kk.startsWith(Tk);
    Qk.d, rk.e, rk.b
  },
  11967: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      g: () => ck,
      k: () => Qk
    });
    const rk = (kk, Rk) => {
        var jk, rk;
        return null !== (jk = kk && (null === (rk = Object.getOwnPropertyDescriptor(kk, Rk)) || void 0 === rk ? void 0 : rk.get)) && void 0 !== jk ? jk : null
      },
      Yk = kk => {
        const Rk = kk.vendorName;
        return "string" === typeof Rk ? Rk : void 0
      },
      Qk = kk => {
        const Rk = kk;
        return {
          index: Rk.index,
          id: Rk.id,
          connected: Rk.connected,
          mapping: Rk.mapping,
          buttons: Array.from(Rk.buttons, (kk => ({
            pressed: kk.pressed,
            value: kk.value
          }))),
          axes: Array.from(Rk.axes),
          vendorName: Yk(kk)
        }
      },
      wk = ((kk, Rk) => {
        const jk = rk(kk, "index"),
          Qk = rk(kk, "id"),
          wk = rk(kk, "connected"),
          Tk = rk(kk, "mapping"),
          ck = rk(kk, "buttons"),
          yk = rk(kk, "axes"),
          Uk = rk(Rk, "pressed"),
          Ak = rk(Rk, "value");
        return jk && Qk && wk && Tk && ck && yk && Uk && Ak ? kk => {
          const Rk = ck.call(kk),
            rk = yk.call(kk),
            Ck = {
              index: Number(jk.call(kk)),
              id: String(Qk.call(kk)),
              connected: !0 === wk.call(kk),
              mapping: String(Tk.call(kk)),
              buttons: [],
              axes: [],
              vendorName: Yk(kk)
            };
          for (let jk = 0; jk < Rk.length; jk++) Ck.buttons.push({
            pressed: !0 === Uk.call(Rk[jk]),
            value: Number(Ak.call(Rk[jk]))
          });
          for (let jk = 0; jk < rk.length; jk++) Ck.axes.push(Number(rk[jk]));
          return Ck
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Tk = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      ck = () => Tk ? Tk.call(navigator) : []
  },
  11958: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      i: () => rk,
      j: () => Qk,
      l: () => Yk
    });
    const rk = {
        min: .1,
        max: .3
      },
      Yk = 1e3,
      Qk = 100;
    class wk {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(kk, Rk) {
        const jk = null === this.lastMs ? 0 : Math.min(Math.max(0, Rk - this.lastMs), Qk);
        this.lastMs = Rk;
        const wk = Math.hypot(kk.x, kk.y);
        if (wk >= rk.max) return this.anchor = null, void(this.returning = !0);
        wk >= rk.min || (this.returning = !1);
        const Tk = this.anchor;
        if (!Tk || Math.hypot(kk.x - Tk.x, kk.y - Tk.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: kk.x,
          y: kk.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += jk, this.steadyMs < Yk) return;
        const ck = Math.max(wk, Math.hypot(Tk.x, Tk.y));
        ck < rk.min ? this.deadzone = 0 : this.returning && (this.deadzone = ck + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(kk) {
        return Math.hypot(kk.x, kk.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : kk
      }
    }
  },
  11973: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    const rk = kk => ({
        pressed: kk,
        value: kk ? 1 : 0
      }),
      Yk = kk => {
        const Rk = Rk => {
            var jk;
            return null !== (jk = kk.buttons[Rk]) && void 0 !== jk ? jk : rk(!1)
          },
          jk = Rk => {
            var jk;
            return null !== (jk = kk.axes[Rk]) && void 0 !== jk ? jk : 0
          },
          Yk = kk.axes.length > 9,
          Qk = Yk ? (kk => {
            const Rk = 0 !== kk;
            return {
              up: Rk && (kk >= -1 && kk < -.7 || kk >= .95 && kk <= 1),
              right: Rk && kk >= -.75 && kk < -.1,
              down: Rk && kk >= -.2 && kk < .45,
              left: Rk && kk >= .4 && kk <= 1
            }
          })(jk(9)) : {
            up: jk(5) < -.5,
            down: jk(5) > .5,
            left: jk(4) < -.5,
            right: jk(4) > .5
          };
        return {
          ...kk,
          mapping: "standard",
          buttons: [Rk(1), Rk(2), Rk(0), Rk(3), Rk(4), Rk(5), Rk(6), Rk(7), Rk(8), Rk(9), Rk(10), Rk(11), rk(Qk.up), rk(Qk.down), rk(Qk.left), rk(Qk.right), Rk(12)],
          axes: [jk(0), jk(1), jk(2), jk(Yk ? 5 : 3)]
        }
      }
  },
  12575: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      g: () => Yk
    });
    let rk = null;
    const Yk = function(kk) {
        const Rk = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rk = Rk, () => {
          rk === Rk && (rk = null)
        }
      },
      Qk = () => {
        var kk;
        return null !== (kk = rk) && void 0 !== kk && kk.canCycle() ? rk.cycle : null
      }
  },
  12697: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk,
      e: () => wk,
      f: () => Qk,
      g: () => rk,
      k: () => Tk,
      l: () => yk,
      o: () => Uk
    });
    const rk = "controllerActionWheelOpen",
      Yk = "controllerActionWheelAim",
      Qk = "controllerActionWheelCommit",
      wk = "controllerActionWheelClose",
      Tk = "controllerActionWheelPick";
    let ck = !1;
    const yk = () => ck,
      Uk = kk => {
        ck = kk
      }
  },
  12692: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      g: () => Yk
    });
    let rk = 0;
    const Yk = () => {
        rk++
      },
      Qk = () => rk
  },
  12569: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      f: () => Yk,
      i: () => wk,
      k: () => Qk,
      l: () => rk,
      m: () => yk
    });
    const rk = "controllerQuickChatWheelOpen",
      Yk = "controllerQuickChatWheelAim",
      Qk = "controllerQuickChatWheelCommit",
      wk = "controllerQuickChatWheelClose";
    let Tk = !1;
    const ck = () => Tk,
      yk = kk => {
        Tk = kk
      }
  },
  12717: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => Ik,
      D: () => Gk,
      E: () => Fk,
      I: () => Ek,
      e: () => Dk,
      h: () => Lk,
      i: () => dk,
      k: () => xk,
      o: () => bk,
      p: () => Zk,
      t: () => Xk,
      u: () => nk,
      w: () => Bk
    });
    var rk = jk(29),
      Yk = jk(12719),
      Qk = jk(12726),
      wk = jk(1720);
    const Tk = 40;
    let ck = !1,
      yk = null,
      Uk = null,
      Ak = 0;

    function Ck() {
      let kk = 0;
      return Rk => {
        kk >= Tk || (kk++, (0, wk.k)("frame", `${Rk} at ${(0,Qk.c)(performance.now())} ms${kk===Tk?" (last of these lines)":""}`))
      }
    }

    function Ek() {
      if (Ak = 0, ck) return;
      ck = !0, document.hidden && (yk = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (yk = performance.now(), Uk = null) : Uk = performance.now()
      }));
      const kk = Ck();
      rk.l.subscribe("cameraZoomSet", (Rk => {
        0 === Ak && Rk > 0 ? kk(`zoom left first person (to ${Rk.toFixed(1)})`) : Ak > 0 && 0 === Rk && kk("zoom back to first person"), Ak = Rk
      }));
      const Rk = Ck(),
        jk = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Yk, Qk] of Object.entries(jk)) rk.l.subscribe(Yk, (() => {
        Rk(`emote wheel asked for (${Qk})`)
      }))
    }

    function Gk(kk, Rk, jk) {
      (0, wk.s)("frame") && (0, wk.k)("frame", `${kk} prewarm ${Rk} after ${Math.round(jk)} ms, at ${(0,Qk.c)(performance.now())} ms`)
    }

    function Lk(kk, Rk) {
      (0, wk.s)("frame") && (0, wk.k)("frame", `chat effect prewarm scope ${kk}, worn in the room: [${Rk.join(", ")}], at ${(0,Qk.c)(performance.now())} ms`)
    }

    function Dk(kk, Rk, jk) {
      if ((0, wk.s)("frame")) {
        const rk = "menu" === jk ? "for the menu's tiles" : "for a player present";
        (0, wk.k)("frame", `chat effect prewarm drew ${kk} ${rk} after ${Math.round(Rk)} ms, at ${(0,Qk.c)(performance.now())} ms`)
      }
    }

    function bk(kk, Rk, jk) {
      (0, wk.s)("frame") && (0, wk.k)("frame", `emote wheel drawn closed (opacity ${jk}) ${kk} after ${Math.round(Rk)} ms, at ${(0,Qk.c)(performance.now())} ms`)
    }

    function Bk(kk, Rk, jk) {
      (0, wk.s)("frame") && (0, wk.k)("frame", `join wait prewarm ${kk} ${Rk} after ${Math.round(jk)} ms, at ${(0,Qk.c)(performance.now())} ms`)
    }

    function Ik(kk) {
      (0, wk.s)("frame") && (0, wk.k)("frame", `join wait prewarm off (${kk}), at ${(0,Qk.c)(performance.now())} ms`)
    }

    function dk() {
      (0, wk.s)("frame") && (0, wk.k)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Qk.c)(performance.now())} ms`)
    }
    const lk = 1e3,
      Sk = 5e3,
      qk = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function nk(kk) {
      var Rk;
      qk.watching && (qk.frames++, qk.longestMs = Math.max(qk.longestMs, kk), null !== (Rk = pk) && void 0 !== Rk && Rk.tailOver && tk())
    }
    let Kk = "unknown",
      ak = null,
      pk = null,
      zk = 0;

    function Fk(kk) {
      Kk = kk
    }

    function Hk(kk) {
      return kk.join(",")
    }

    function Zk(kk, Rk) {
      ak = {
        atMs: performance.now(),
        by: kk,
        slots: Hk(Rk)
      }
    }

    function tk() {
      var kk;
      const Rk = pk;
      if (null === Rk) return;
      pk = null, null !== Rk.timer && clearTimeout(Rk.timer);
      const {
        longestMs: jk,
        frames: rk
      } = qk;
      qk.watching = !1;
      const Yk = performance.now(),
        ck = null !== (kk = Rk.closedMs) && void 0 !== kk ? kk : Yk,
        yk = `to ${Math.round(Yk-ck)} ms after its close ${Math.round(ck-Rk.openedMs)} ms in`,
        Uk = 0 === rk ? "no drawn frames counted" : `longest frame ${(0,Qk.c)(jk)} ms of ${rk}`;
      zk++, (0, wk.k)("frame", `${Rk.text}; ${Uk} ${yk}${zk===Tk?" (last of these lines)":""}`)
    }

    function Xk(kk, Rk, jk) {
      if (null !== pk && null === pk.closedMs) return;
      if (tk(), !(0, wk.s)("frame") || zk >= Tk) return;
      const rk = performance.now(),
        ck = (0, Yk.b)(),
        Ak = [`emote wheel opened (${kk}) at ${(0,Qk.c)(rk)} ms`];
      null === ak ? Ak.push("never drawn before", null === ck ? "no render loss" : "a render loss before") : Ak.push(`last drawn ${Math.round(rk-ak.atMs)} ms before (${ak.by})`, ak.slots === Hk(Rk) ? "slots same" : "slots changed", null !== ck && ck >= ak.atMs ? "a render loss since" : "no render loss since"), Ak.push(jk ? "face drawn afresh" : "face same", function(kk) {
        return null === yk ? "page not hidden since the frame topic started" : null === Uk ? `page hidden ${Math.round(kk-yk)} ms before, not shown since` : `page last hidden ${Math.round(kk-yk)} ms before (for ${Math.round(Uk-yk)} ms)`
      }(rk), `backend ${Kk}`), pk = {
        openedMs: rk,
        closedMs: null,
        tailOver: !1,
        text: Ak.join(", "),
        timer: null
      }, qk.longestMs = 0, qk.frames = 0, qk.watching = !0
    }

    function xk(kk) {
      Zk("open", kk);
      const Rk = pk;
      null !== Rk && null === Rk.closedMs && (Rk.closedMs = performance.now(), Rk.timer = setTimeout((() => {
        Rk.tailOver = !0, Rk.timer = setTimeout(tk, Sk)
      }), lk))
    }
  },
  12706: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Gk
    });
    var rk = jk(1650),
      Yk = jk(2378),
      Qk = jk(11967),
      wk = jk(1916),
      Tk = jk(11958),
      ck = jk(1929),
      yk = jk(11973);
    const Uk = 2e3,
      Ak = 300,
      Ck = .25,
      Ek = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function Gk() {
      let kk = performance.now();
      const Rk = function(kk) {
          const Rk = new Map,
            jk = (jk, rk, Yk) => {
              var Qk;
              if ("standard" === jk.mapping) return jk.axes.slice(0, 4);
              if (!(0, wk.d)(jk, kk)) return [];
              const ck = `${rk}:${jk.id}`,
                yk = null !== (Qk = Rk.get(ck)) && void 0 !== Qk ? Qk : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return Rk.set(ck, yk), jk.axes.slice(0, 4).map(((kk, Rk) => {
                if (!yk.counts[Rk]) {
                  var jk;
                  const rk = Math.abs(kk) <= Ck ? null !== (jk = yk.sinceMs[Rk]) && void 0 !== jk ? jk : Yk : null;
                  yk.sinceMs[Rk] = rk, yk.counts[Rk] = null !== rk && Yk - rk >= Tk.l
                }
                return yk.counts[Rk] ? kk : 0
              }))
            };
          return () => function(kk) {
            let Rk = [];
            try {
              Rk = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const jk = performance.now();
            for (const [rk, Yk] of Array.from(Rk).entries()) {
              if (!Yk) continue;
              const Rk = (0, Qk.k)(Yk),
                wk = (0, ck.g)(Rk) ? (0, yk.d)(Rk) : Rk,
                Tk = kk(wk, rk, jk);
              if (wk.buttons.some((kk => kk.pressed)) || Tk.some((kk => Math.abs(kk) > Ck))) return !0
            }
            return !1
          }(jk)
        }((0, wk.e)()),
        jk = new Set,
        Gk = new Set,
        Lk = Rk => {
          kk = performance.now(), Rk instanceof KeyboardEvent ? "keyup" === Rk.type ? ("Meta" === Rk.key && jk.clear(), jk.delete(Rk.code)) : Rk.metaKey || jk.add(Rk.code) : "pointerdown" === Rk.type ? Gk.add(Rk.pointerId) : "pointerup" !== Rk.type && "pointercancel" !== Rk.type || Gk.delete(Rk.pointerId)
        },
        Dk = () => {
          jk.clear(), Gk.clear()
        };
      for (const rk of Ek) window.addEventListener(rk, Lk, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", Dk), {
        pollMsUntilIdle: () => {
          const Qk = performance.now();
          return (jk.size > 0 || Gk.size > 0 || "visible" !== document.visibilityState || (0, Yk.f)(document.activeElement) || Rk()) && (kk = Qk), Math.max(0, kk + ((0, rk.i)() ? Ak : Uk) - Qk)
        },
        stop: () => {
          for (const kk of Ek) window.removeEventListener(kk, Lk, {
            capture: !0
          });
          window.removeEventListener("blur", Dk)
        }
      }
    }
  },
  12639: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(12647),
      Yk = jk(776),
      Qk = jk(835);

    function wk(kk) {
      var Rk, jk;
      if ((0, Yk.B)(kk)) return !0;
      const wk = null !== (Rk = null === (jk = Qk.siteUsedData[Qk.siteUsed]) || void 0 === jk ? void 0 : jk.adConfig.showRewardedAds) && void 0 !== Rk && Rk;
      for (const Yk in kk) {
        const Rk = kk[Yk];
        if (null !== Rk && void 0 !== Rk && Rk.items)
          for (const kk in Rk.items)
            if ((0, rk.j)(Rk.items[kk], wk)) return !1
      }
      return !0
    }
  },
  12734: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);