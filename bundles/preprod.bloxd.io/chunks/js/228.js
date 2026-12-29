export const id = 228;
export const ids = [228];
export const modules = {
  13713: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => xk,
      f: () => Jk,
      g: () => Pk,
      k: () => Qk,
      l: () => Kk,
      n: () => uk
    });
    Ck(62);
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(758),
      wk = Ck(3508),
      ik = Ck(1510),
      Gk = Ck(5607),
      Vk = Ck(13722),
      Yk = Ck(1402);

    function dk(kk) {
      return (0, Vk.B)(kk, Tk.j, Vk.h, Vk.k, Vk.o)
    }

    function uk(kk) {
      const ek = [];
      for (let Xk = 0; Xk < Tk.j; Xk++) {
        var Ck;
        ek.push(null !== (Ck = kk[Xk]) && void 0 !== Ck ? Ck : null)
      }
      return ek
    }

    function Kk(kk) {
      return kk.findIndex((kk => null !== kk))
    }

    function Qk(kk) {
      let {
        closed: ek,
        closedDrawing: Ck,
        closedHighlight: Xk,
        pad: Tk = !1
      } = kk;
      return Sk()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: Tk,
        EmoteWheelOverlayClosed: ek,
        EmoteWheelOverlayClosedDrawing: ek && Ck,
        EmoteWheelOverlayClosedHighlight: ek && Xk
      })
    }

    function Jk(kk) {
      return kk.flatMap((kk => {
        const ek = null !== kk ? (0, Gk.h)("emote", kk) : null;
        return null !== ek ? [ek] : []
      }))
    }

    function Pk(kk, ek, Ck) {
      const Xk = null !== ek ? kk[ek] : null;
      return null !== Xk ? (0, wk.f)(Xk).displayName : Ck("emotes:pickEmote")
    }

    function xk(kk) {
      let {
        slots: ek,
        highlightedSlotIdx: Ck,
        centreLabel: Xk,
        onSelect: uk
      } = kk;
      const {
        t: Kk
      } = (0, ik.D)();
      return (0, Yk.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * Vk.x + "rem",
          height: 2 * Vk.x + "rem"
        },
        children: [(0, Yk.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${Vk.s} ${Vk.s}`,
          children: [ek.map(((kk, ek) => (0, Yk.jsx)("path", {
            d: dk(ek),
            "data-click-sound": uk && null !== kk ? "on" : void 0,
            className: Sk()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: ek === Ck,
              EmoteWheelWedgeDisabled: null === kk
            }),
            onClick: ek => {
              ek.stopPropagation(), null !== kk && (null === uk || void 0 === uk || uk(kk))
            },
            "aria-label": null !== kk ? (0, wk.f)(kk).displayName : Kk("emotes:emptySlot")
          }, ek))), (0, Yk.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: Vk.h,
            cy: Vk.h,
            r: Vk.o
          }), (0, Yk.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: Vk.h,
            cy: Vk.h,
            r: Vk.k
          }), null !== Ck && (0, Yk.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: dk(Ck)
          })]
        }), ek.map(((kk, ek) => {
          const Xk = (0, Vk.I)(ek, Tk.j),
            wk = Vk.e * Math.cos(Xk),
            ik = Vk.e * Math.sin(Xk);
          return (0, Yk.jsx)("div", {
            className: Sk()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: ek === Ck,
              EmoteWheelSlotIconDisabled: null === kk
            }),
            style: {
              left: `calc(50% + ${wk}rem)`,
              top: `calc(50% + ${ik}rem)`,
              backgroundImage: null !== kk ? `url(${(0,Gk.h)("emote",kk)})` : void 0
            },
            "aria-hidden": !0
          }, ek)
        })), (0, Yk.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: Xk
        })]
      })
    }
  },
  13707: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => qk,
      h: () => fk,
      l: () => Zk
    });
    var Xk = Ck(62),
      Sk = Ck(7706),
      Tk = Ck(1414),
      wk = Ck(1994),
      ik = Ck(26),
      Gk = Ck(7076),
      Vk = Ck(3508),
      Yk = Ck(758),
      dk = Ck(2756),
      uk = Ck(2816),
      Kk = Ck(1510),
      Qk = Ck(21),
      Jk = Ck(2251),
      Pk = Ck(13713),
      xk = Ck(13724),
      ck = Ck(13722),
      Ak = Ck(13733),
      yk = Ck(13597),
      Uk = Ck(13739),
      Rk = Ck(5171),
      lk = Ck(13748),
      pk = (Ck(13776), Ck(1402));
    let nk = null;

    function fk() {
      return null !== nk
    }

    function Zk() {
      return "pad" === nk
    }

    function ak() {
      return "inGame" === Qk.b.get("gameState") && !(0, Jk.t)()
    }
    const qk = (0, Xk.memo)((function() {
      const {
        t: kk
      } = (0, Kk.D)(), {
        userContext: ek
      } = (0, Tk.b)(), [Ck, Qk] = (0, Xk.useState)(null), [Zk, qk] = (0, Xk.useState)(null), bk = (0, Xk.useRef)(null), rk = (0, Xk.useCallback)((kk => {
        bk.current = kk, qk(kk)
      }), []), Mk = (0, Xk.useRef)(0), jk = (0, Xk.useRef)(null), Lk = (0, Xk.useRef)({
        x: 0,
        y: 0
      }), zk = (0, Xk.useRef)(null), [hk, Dk] = (0, Xk.useState)(0), Ek = (0, Xk.useMemo)((() => {
        const kk = (0, Rk.C)(ek);
        return (0, Pk.n)(kk)
      }), [ek, hk, ek.getOwnedCosmeticPacks(), ek.dailyDrop]), {
        keptInPlace: sk,
        closedDrawing: Ik,
        closedHighlightSlotIdx: tk,
        faceKey: Wk,
        noteOpen: Hk,
        noteClose: vk
      } = (0, lk.h)(Ek, fk);
      (0, uk.c)("cosmeticsUpdated", (kk => {
        kk.some((kk => kk.local && "emote" === kk.CS)) && Dk((kk => kk + 1))
      }));
      const mk = (0, Xk.useRef)(!1),
        Ok = (0, Xk.useCallback)((function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === kk && (0, Ak.g)(), mk.current = ek, Hk(kk), Lk.current = {
            x: 0,
            y: 0
          }, rk(null), Qk(kk)
        }), [rk, Hk]),
        gk = (0, Xk.useCallback)((() => {
          vk(), Qk(null), rk(null), Lk.current = {
            x: 0,
            y: 0
          }
        }), [rk, vk]),
        Nk = (0, Xk.useCallback)((kk => {
          if (Date.now() < Mk.current) return;
          const ek = (0, Vk.f)(kk),
            Ck = !!ek.holdUntilMove,
            Xk = Ck ? 600 : Math.ceil(1e3 * ek.animation.animation_length / Vk.b) + 200;
          Mk.current = Date.now() + Xk, jk.current = kk, dk.gameBridge.send("playEmote", kk), dk.gameBridge.send("applyTemporaryThirdPerson", Ck ? {} : {
            durationMs: Xk
          })
        }), []);
      (0, wk.h)("requestToggleEmoteWheel", (() => {
        null === Ck ? ak() && Ok("click") : gk()
      })), (0, wk.h)("requestEmoteWheelHoldOpen", (() => {
        null === Ck && ak() && Ok((0, xk.c)() ? "hold" : "click")
      })), (0, wk.h)("requestEmoteWheelPadOpen", (kk => {
        null !== Ck || !ak() || (0, yk.b)() || (0, Uk.q)() || Ok("pad", kk)
      })), (0, wk.h)("requestEmoteRepeatLast", (() => {
        if (null !== Ck || !ak() || (0, yk.b)() || (0, Uk.q)()) return;
        const kk = jk.current;
        null !== kk && Ek.includes(kk) ? Nk(kk) : Ok("pad", !0)
      }));
      const Bk = () => {
        const kk = bk.current,
          ek = null !== kk ? Ek[kk] : null;
        null !== ek && "pad" === Ck && Date.now() < Mk.current || (gk(), null !== ek && Nk(ek))
      };
      (0, wk.h)("emoteWheelPadAim", (kk => {
        if ("pad" !== Ck) return;
        const ek = (0, ck.N)(kk, Yk.j, bk.current);
        rk(null !== ek && null !== Ek[ek] ? ek : null)
      })), (0, wk.h)("requestEmoteWheelPadCommit", (kk => {
        "pad" !== Ck || kk && mk.current || Bk()
      })), (0, wk.h)("appManagerUpdated|activeInputDevice", (kk => {
        null !== Ck && "pad" === Ck !== ("gamepad" === kk) && gk()
      })), (0, Xk.useLayoutEffect)((() => (nk = Ck, (0, Gk.o)("emoteWheel", "pad" === Ck), ik.k.Xd(Gk.j), () => {
        nk = null, (0, Gk.o)("emoteWheel", !1), ik.k.Xd(Gk.j)
      })), [Ck]), (0, wk.h)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Ck && Bk()
      })), (0, wk.h)("requestEmoteWheelClose", (() => {
        null !== Ck && gk()
      })), (0, wk.h)("appManagerUpdated|gameState", (kk => {
        "inGame" !== kk && gk()
      })), (0, wk.h)("appManagerUpdated|menuStack", (() => {
        (0, Jk.t)() && gk()
      })), (0, wk.h)("pointerLockUpdate", (kk => {
        kk || "hold" !== Ck || gk()
      })), (0, Xk.useEffect)((() => {
        if (null === Ck) return;
        const kk = kk => {
          "Escape" === kk.key && (kk.stopImmediatePropagation(), kk.preventDefault(), gk())
        };
        return document.addEventListener("keydown", kk, !0), () => {
          document.removeEventListener("keydown", kk, !0)
        }
      }), [Ck, gk]), (0, Sk.e)(!0, "click" === Ck, "EmoteWheelOverlay"), (0, Xk.useEffect)((() => {
        if ("hold" === Ck) return dk.gameBridge.send("holdEmoteWheel", !0), () => {
          dk.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Ck]), (0, Xk.useEffect)((() => {
        if ("hold" !== Ck) return;
        const kk = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          ek = ck.x * kk,
          Xk = ck.v * kk,
          Sk = kk => {
            let Ck = Lk.current.x + kk.movementX,
              Sk = Lk.current.y + kk.movementY;
            const Tk = Math.hypot(Ck, Sk);
            if (Tk > ek) {
              const kk = ek / Tk;
              Ck *= kk, Sk *= kk
            }
            Lk.current = {
              x: Ck,
              y: Sk
            }, rk(function(kk, ek, Ck, Xk) {
              if (Math.hypot(kk, ek) < Ck) return null;
              const Sk = (0, ck.E)(kk, ek, Yk.j);
              return null === Xk[Sk] ? null : Sk
            }(Ck, Sk, Xk, Ek))
          };
        return document.addEventListener("mousemove", Sk), () => {
          document.removeEventListener("mousemove", Sk)
        }
      }), [Ck, Ek, rk]);
      const Fk = null === Ck,
        ke = !Fk || sk;
      if ((0, Xk.useLayoutEffect)((() => {
          var kk;
          null === (kk = zk.current) || void 0 === kk || kk.toggleAttribute("inert", Fk)
        }), [Fk, ke]), !ke) return null;
      const ee = Fk ? tk : "hold" === Ck || "pad" === Ck ? Zk : null,
        Ce = (0, Pk.g)(Ek, Fk ? tk : Zk, kk);
      return (0, pk.jsx)("div", {
        ref: zk,
        className: (0, Pk.k)({
          closed: Fk,
          closedDrawing: Ik,
          closedHighlight: null !== tk,
          pad: "pad" === Ck
        }),
        "aria-hidden": !!Fk || void 0,
        onMouseDown: Fk ? void 0 : kk => {
          kk.target === kk.currentTarget && gk()
        },
        children: (0, pk.jsx)(Pk.e, {
          slots: Ek,
          highlightedSlotIdx: ee,
          centreLabel: Ce,
          onSelect: Fk ? void 0 : kk => {
            gk(), Nk(kk)
          }
        }, Wk)
      })
    }))
  },
  13649: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      h: () => Tk
    });
    var Xk = Ck(2736);
    const Sk = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Tk = kk => "string" === typeof kk.icon && "" !== kk.icon && "string" === typeof kk.keycode && Sk.test(kk.keycode),
      wk = kk => "Space" === kk ? "_" : Xk.h[kk]
  },
  13724: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(21);

    function Sk() {
      return !Xk.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  13757: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk,
      h: () => Jk,
      i: () => Qk,
      k: () => Ak,
      o: () => Pk,
      r: () => ck,
      s: () => xk
    });
    var Xk = Ck(62),
      Sk = Ck(4765),
      Tk = Ck(26),
      wk = Ck(21),
      ik = Ck(13763),
      Gk = Ck(13751),
      Vk = Ck(931),
      Yk = Ck(5578);
    const dk = 2e3,
      uk = 2,
      Kk = 8;

    function Qk(kk, ek) {
      let {
        lowPriority: Ck = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Xk = kk.map((kk => {
        const ek = new Image;
        return Ck && (ek.fetchPriority = "low"), ek.src = kk, ek.decode().catch((() => {}))
      }));
      return new Promise((kk => {
        const Ck = setTimeout((() => {
          kk("timed out")
        }), ek);
        Promise.all(Xk).then((() => {
          clearTimeout(Ck), kk("decoded")
        }))
      }))
    }

    function Jk(kk) {
      let ek = 0,
        Ck = 0;
      const Xk = () => {
        ek++, ek > uk ? kk() : Ck = requestAnimationFrame(Xk)
      };
      return Ck = requestAnimationFrame(Xk), () => {
        cancelAnimationFrame(Ck)
      }
    }

    function Pk(kk) {
      let ek = () => {};
      const Ck = () => {
        ek = (0, Vk.h)((ek => {
          ek.timeRemaining() < Kk ? Ck() : kk()
        }))
      };
      return Ck(), () => {
        ek()
      }
    }

    function xk(kk, ek) {
      let Ck = () => {},
        Xk = null;
      const Sk = () => {
        Ck = kk((() => {
          const kk = (0, Yk.f)();
          null !== kk ? (Xk = kk, ek(kk)) : Ck = (0, Yk.v)(Sk)
        }))
      };
      return Sk(), () => {
        var kk;
        Ck(), null === (kk = Xk) || void 0 === kk || kk()
      }
    }

    function ck(kk, ek) {
      return xk((ek => function(kk, ek) {
        let Ck, Xk = !1,
          Sk = () => {};
        const Tk = () => {
          if (Xk) return;
          const wk = kk.pollMsUntilIdle();
          wk > 0 ? Ck = setTimeout(Tk, wk) : Sk = (0, Vk.h)((Ck => {
            Xk || (Ck.timeRemaining() < Kk || kk.pollMsUntilIdle() > 0 ? Tk() : ek())
          }))
        };
        return Tk(), () => {
          Xk = !0, clearTimeout(Ck), Sk()
        }
      }(kk, ek)), ek)
    }

    function Ak(kk, ek) {
      let {
        drawsOnShow: Ck = !1,
        keepsWatching: Vk = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Yk = Ck || Vk,
        dk = (0, Sk.i)(),
        [uk, Kk] = (0, Xk.useState)((() => dk.shown || !Yk && wk.b.get("isAppSkipped"))),
        [Qk, Pk] = (0, Xk.useState)(!1);
      return (0, Xk.useEffect)((() => {
        if (uk) return;
        let Ck, Xk = !1,
          Sk = () => {},
          Qk = performance.now(),
          xk = () => {},
          Ak = !Yk,
          yk = null,
          Uk = null,
          Rk = !1,
          lk = null,
          pk = () => {};
        const nk = () => {
            var kk;
            pk(), null === (kk = lk) || void 0 === kk || kk.stop(), lk = null
          },
          fk = ek => {
            Xk || (Xk = !0, nk(), Kk(!0), (0, ik.D)(kk, ek, performance.now() - Qk))
          },
          Zk = Yk ? () => {} : dk.whenShown((() => {
            fk("cut short as the in-game UI showed")
          })),
          ak = Tk.k.subscribe("appManagerUpdated|isAppSkipped", (ek => {
            if (ek && Ak && Vk && null !== Uk) Ck = Uk, Ak = !1, Rk = !0, Sk(), Sk = () => {}, nk(), pk = () => {}, Pk(!0), yk = Ck, (0, ik.D)(kk, "paused by a full-screen prompt", performance.now() - Qk);
            else if (ek && Ak) fk("cut short by a full-screen prompt");
            else if (!ek && null !== yk) {
              const kk = yk;
              yk = null, kk()
            }
            var Ck
          }));
        return Ak && wk.b.get("isAppSkipped") && fk("cut short by a full-screen prompt"), Xk || ek({
          over: () => Xk,
          paused: () => Rk,
          afterFrames: kk => {
            Rk || (Sk = Jk((() => {
              Xk || Rk || kk()
            })))
          },
          whenShown: kk => {
            const ek = () => {
              Xk || (Ak = !0, Rk ? (Rk = !1, kk(), Pk(!1)) : (Qk = performance.now(), kk()))
            };
            Vk && (Uk = ek), xk = dk.whenShown((() => {
              wk.b.get("isAppSkipped") ? yk = ek : ek()
            }))
          },
          whenIdle: kk => {
            Rk || (pk = ck(lk ??= (0, Gk.d)(), (ek => {
              Xk || Rk ? ek() : kk(ek)
            })))
          },
          after: (kk, ek) => {
            Ck = setTimeout((() => {
              Xk || ek()
            }), kk)
          },
          finish: fk
        }), () => {
          Xk = !0, clearTimeout(Ck), Sk(), nk(), Zk(), xk(), Tk.k.unsubscribe(ak)
        }
      }), []), !uk && !Qk
    }
  },
  13722: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => Qk,
      E: () => dk,
      I: () => Yk,
      J: () => uk,
      N: () => Kk,
      e: () => Tk,
      h: () => ik,
      k: () => Vk,
      o: () => Gk,
      s: () => wk,
      v: () => Sk,
      x: () => Xk
    });
    const Xk = 14,
      Sk = 6,
      Tk = (Xk + Sk) / 2,
      wk = 200,
      ik = wk / 2,
      Gk = wk / 2 - 1,
      Vk = Sk / Xk * (wk / 2),
      Yk = (kk, ek) => -Math.PI / 2 + 2 * kk * Math.PI / ek,
      dk = (kk, ek, Ck) => {
        const Xk = 2 * Math.PI / Ck;
        return (Math.round((Math.atan2(ek, kk) + Math.PI / 2) / Xk) % Ck + Ck) % Ck
      },
      uk = .5,
      Kk = (kk, ek, Ck) => Math.hypot(kk.x, kk.y) < uk ? Ck : dk(kk.x, kk.y, ek),
      Qk = (kk, ek, Ck, Xk, Sk) => {
        const Tk = Math.PI / ek,
          wk = Yk(kk, ek),
          ik = wk - Tk,
          Gk = wk + Tk,
          Vk = (kk, ek) => `${Ck+kk*Math.cos(ek)} ${Ck+kk*Math.sin(ek)}`;
        return [`M ${Vk(Xk,ik)}`, `L ${Vk(Sk,ik)}`, `A ${Sk} ${Sk} 0 0 1 ${Vk(Sk,Gk)}`, `L ${Vk(Xk,Gk)}`, `A ${Xk} ${Xk} 0 0 0 ${Vk(Xk,ik)}`, "Z"].join(" ")
      }
  },
  13748: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => dk,
      f: () => Kk,
      h: () => Qk
    });
    var Xk = Ck(62),
      Sk = Ck(21),
      Tk = Ck(13751),
      wk = Ck(13757),
      ik = Ck(5578),
      Gk = Ck(13713),
      Vk = Ck(13763),
      Yk = Ck(2417);
    const dk = 150,
      uk = 1e3;

    function Kk() {
      const kk = (0, Yk.m)("wheelClosedDraw");
      return "zero" === kk || "off" === kk ? kk : "nearZero"
    }

    function Qk(kk, ek) {
      const [Ck, Yk] = (0, Xk.useState)(!1), [Qk, Jk] = (0, Xk.useState)(!1), [Pk, xk] = (0, Xk.useState)(null), [ck, Ak] = (0, Xk.useState)(0), yk = (0, Xk.useRef)(null), Uk = (0, Xk.useRef)(kk);
      Uk.current = kk;
      const Rk = (0, Xk.useRef)(ek);
      Rk.current = ek;
      const lk = (0, Xk.useRef)(!1),
        pk = (0, Xk.useCallback)((() => {
          lk.current && (lk.current = !1, (0, Vk.j)(Uk.current))
        }), []);
      (0, Xk.useEffect)((() => pk), [pk]);
      const nk = (0, Xk.useCallback)((kk => {
        const ek = yk.current;
        lk.current = !0, (0, Vk.u)(kk, Uk.current, null !== ek), null !== ek && (ek(), Ak((kk => kk + 1))), Yk(!0)
      }), []);
      return (0, Xk.useEffect)((() => {
        const kk = Kk();
        if ("off" === kk) return void(0, Vk.i)();
        const ek = "nearZero" === kk,
          Ck = ek ? "closed draw" : "closed raster at opacity 0",
          Xk = (0, Tk.d)(),
          Qk = performance.now();
        let Pk, ck = !1,
          Ak = () => {},
          lk = () => {};
        const pk = () => {
            Ak(), lk(), clearTimeout(Pk)
          },
          nk = kk => {
            ck = !0, Xk.stop(), (0, Vk.n)(kk, performance.now() - Qk, ek ? .004 : 0)
          },
          fk = kk => {
            Ak = (0, wk.r)(Xk, (ek => {
              if (Rk.current() || Sk.b.get("isAppSkipped")) return ek(), void(Pk = setTimeout((() => {
                fk(kk)
              }), uk));
              kk(ek)
            }))
          },
          Zk = () => {
            fk((kk => {
              if ((0, ik.m)("emote wheel highlight")) return kk(), void nk("its highlight drawn in the join's waits");
              const Xk = (0, Gk.l)(Uk.current);
              if (Xk < 0) return kk(), void nk("with no emote to highlight");
              const Sk = () => {
                yk.current = null, xk(null), Jk(!1)
              };
              yk.current = () => {
                pk(), Sk(), Zk()
              }, Jk(ek), xk(Xk);
              const Tk = (0, ik.q)("emote wheel highlight");
              lk = (0, wk.h)((() => {
                Pk = setTimeout((() => {
                  Sk(), (0, Vk.q)(Ck, Uk.current), ek && Tk(), kk(), nk("with its highlight")
                }), dk)
              }))
            }))
          };
        return fk((kk => {
          Yk(!0), Jk(ek);
          const Xk = (0, ik.q)("emote wheel closed");
          lk = (0, wk.h)((() => {
            Jk(!1), (0, Vk.q)(Ck, Uk.current), ek && Xk(), kk(), (0, ik.m)("emote wheel highlight") ? nk("its highlight drawn in the join's waits") : (0, wk.i)((0, Gk.f)(Uk.current), wk.d).then((() => {
              ck || Zk()
            }))
          }))
        })), () => {
          ck = !0, pk(), Xk.stop(), yk.current = null
        }
      }), []), {
        keptInPlace: Ck,
        closedDrawing: Qk,
        closedHighlightSlotIdx: Pk,
        faceKey: ck,
        noteOpen: nk,
        noteClose: pk
      }
    }
  },
  13795: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(62),
      Sk = Ck(13676),
      Tk = Ck(4762);

    function wk() {
      const kk = (0, Tk.i)("shopInfo"),
        [, ek] = (0, Xk.useState)((() => (0, Sk.b)(kk)));
      return (0, Tk.g)("shopInfo", (kk => {
        ek((0, Sk.b)(kk))
      })), !(0, Sk.b)(kk)
    }
  },
  13640: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      g: () => wk,
      h: () => ik,
      j: () => Sk
    });
    var Xk = Ck(13649);
    const Sk = kk => {
        const ek = [];
        kk.holdingGun && ek.push({
          kind: "reload"
        }), kk.touchscreenActionButton && ek.push({
          kind: "touchButton",
          label: kk.touchscreenActionButton
        });
        for (const Tk of null !== (Ck = null === (Sk = kk.customButtons) || void 0 === Sk ? void 0 : Sk.filter(Xk.h)) && void 0 !== Ck ? Ck : []) {
          var Ck, Sk;
          ek.push({
            kind: "customButton",
            id: Tk.id,
            icon: Tk.icon,
            description: Tk.description
          })
        }
        return ek
      },
      Tk = kk => kk.length >= 2,
      wk = kk => "specialAction" !== kk.kind,
      ik = (kk, ek) => {
        if (null === kk || null === ek) return kk === ek;
        if (kk.kind !== ek.kind) return !1;
        switch (kk.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return kk.action === ek.action;
          case "customButton":
            return kk.id === ek.id && kk.icon === ek.icon;
          case "touchButton":
            return kk.label === ek.label
        }
      }
  },
  13633: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Yk,
      e: () => Kk,
      h: () => dk,
      l: () => Qk
    });
    var Xk = Ck(62),
      Sk = Ck(26),
      Tk = Ck(1994),
      wk = Ck(13640),
      ik = Ck(13651);
    let Gk = null;
    const Vk = () => Gk,
      Yk = kk => {
        (0, wk.h)(Gk, kk) || (Gk = kk, Sk.k.Xd(ik.h, Gk))
      },
      dk = () => {
        const [kk, ek] = (0, Xk.useState)(Vk);
        return (0, Tk.h)(ik.h, ek), kk
      };
    let uk = !1;
    const Kk = kk => {
        kk !== uk && (uk = kk, Sk.k.Xd(ik.l, kk))
      },
      Qk = () => {
        const [kk, ek] = (0, Xk.useState)(uk);
        return (0, Tk.h)(ik.l, ek), kk
      }
  },
  13651: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      h: () => Xk,
      l: () => Sk,
      n: () => ik,
      o: () => Gk,
      r: () => Vk,
      s: () => wk
    });
    const Xk = "controllerActionHintChanged",
      Sk = "controllerActionWheelHintChanged",
      Tk = "controllerOpenChat",
      wk = "controllerSneakToggledChanged",
      ik = "controllerAttackLatchedChanged",
      Gk = "controllerDropStackHoldChanged",
      Vk = "controllerPickBlockHintChanged"
  },
  13571: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      c: () => Tk,
      f: () => Gk,
      j: () => ik
    });
    var Xk = Ck(1994),
      Sk = Ck(1954);
    const Tk = "controllerInventoryCursorChanged",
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
      ik = () => {
        var kk, ek;
        return (0, Xk.i)(Tk, null !== (kk = null === (ek = (0, Sk.e)()) || void 0 === ek ? void 0 : ek.getInventoryCursorState()) && void 0 !== kk ? kk : wk)
      },
      Gk = () => {
        var kk, ek;
        return null !== (kk = null === (ek = (0, Sk.e)()) || void 0 === ek ? void 0 : ek.isPadSteppingSlots()) && void 0 !== kk && kk
      }
  },
  13568: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      h: () => ik,
      k: () => Gk,
      m: () => wk,
      n: () => Tk,
      p: () => Yk,
      t: () => dk
    });
    let Xk = null;
    const Sk = new Set,
      Tk = kk => (Xk = kk, () => {
        if (Xk === kk) {
          Xk = null;
          for (const kk of Sk) kk()
        }
      }),
      wk = kk => (Sk.add(kk), () => {
        Sk.delete(kk)
      }),
      ik = () => Xk,
      Gk = () => null !== Xk;
    let Vk = null;
    const Yk = kk => {
        Vk = kk
      },
      dk = () => {
        const kk = Vk;
        return Vk = null, kk
      },
      uk = (kk, ek) => {
        var Ck, Xk;
        return null !== (Ck = null !== (Xk = kk.find((kk => kk.element === ek))) && void 0 !== Xk ? Xk : kk.find((kk => kk.element.contains(ek)))) && void 0 !== Ck ? Ck : null
      }
  },
  13579: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      c: () => wk
    });
    var Xk = Ck(62);
    const Sk = new WeakMap,
      Tk = kk => {
        var ek, Ck;
        return null !== (ek = null === (Ck = Sk.get(kk)) || void 0 === Ck ? void 0 : Ck.current) && void 0 !== ek ? ek : null
      },
      wk = (kk, ek) => {
        const Ck = (0, Xk.useRef)(ek);
        Ck.current = ek;
        const Tk = (0, Xk.useRef)(null);
        (0, Xk.useEffect)((() => {
          const ek = kk.current,
            Xk = Tk.current;
          ek !== Xk && (Xk && Sk.get(Xk) === Ck && Sk.delete(Xk), Tk.current = ek, ek && Sk.set(ek, Ck))
        })), (0, Xk.useEffect)((() => () => {
          const kk = Tk.current;
          kk && Sk.get(kk) === Ck && Sk.delete(kk), Tk.current = null
        }), [])
      }
  },
  13780: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      f: () => Gk,
      h: () => ik
    });
    Ck(26);
    var Xk = Ck(2754),
      Sk = Ck(1954),
      Tk = Ck(1935);
    const wk = kk => {
        var ek, Ck;
        return (0, Tk.m)() && null !== (ek = null === (Ck = (0, Sk.e)()) || void 0 === Ck ? void 0 : Ck.getGlyphForNoaAction(kk)) && void 0 !== ek ? ek : null
      },
      ik = "controllerGlyph:",
      Gk = kk => kk.startsWith(ik);
    Tk.c, Xk.f, Xk.c
  },
  13032: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      f: () => Gk,
      i: () => Tk
    });
    const Xk = (kk, ek) => {
        var Ck, Xk;
        return null !== (Ck = kk && (null === (Xk = Object.getOwnPropertyDescriptor(kk, ek)) || void 0 === Xk ? void 0 : Xk.get)) && void 0 !== Ck ? Ck : null
      },
      Sk = kk => {
        const ek = kk.vendorName;
        return "string" === typeof ek ? ek : void 0
      },
      Tk = kk => {
        const ek = kk;
        return {
          index: ek.index,
          id: ek.id,
          connected: ek.connected,
          mapping: ek.mapping,
          buttons: Array.from(ek.buttons, (kk => ({
            pressed: kk.pressed,
            value: kk.value
          }))),
          axes: Array.from(ek.axes),
          vendorName: Sk(kk)
        }
      },
      wk = ((kk, ek) => {
        const Ck = Xk(kk, "index"),
          Tk = Xk(kk, "id"),
          wk = Xk(kk, "connected"),
          ik = Xk(kk, "mapping"),
          Gk = Xk(kk, "buttons"),
          Vk = Xk(kk, "axes"),
          Yk = Xk(ek, "pressed"),
          dk = Xk(ek, "value");
        return Ck && Tk && wk && ik && Gk && Vk && Yk && dk ? kk => {
          const ek = Gk.call(kk),
            Xk = Vk.call(kk),
            uk = {
              index: Number(Ck.call(kk)),
              id: String(Tk.call(kk)),
              connected: !0 === wk.call(kk),
              mapping: String(ik.call(kk)),
              buttons: [],
              axes: [],
              vendorName: Sk(kk)
            };
          for (let Ck = 0; Ck < ek.length; Ck++) uk.buttons.push({
            pressed: !0 === Yk.call(ek[Ck]),
            value: Number(dk.call(ek[Ck]))
          });
          for (let Ck = 0; Ck < Xk.length; Ck++) uk.axes.push(Number(Xk[Ck]));
          return uk
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      ik = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Gk = () => ik ? ik.call(navigator) : []
  },
  13027: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      g: () => Xk,
      j: () => Tk,
      n: () => Sk
    });
    const Xk = {
        min: .1,
        max: .3
      },
      Sk = 1e3,
      Tk = 100;
    class wk {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(kk, ek) {
        const Ck = null === this.lastMs ? 0 : Math.min(Math.max(0, ek - this.lastMs), Tk);
        this.lastMs = ek;
        const wk = Math.hypot(kk.x, kk.y);
        if (wk >= Xk.max) return this.anchor = null, void(this.returning = !0);
        wk >= Xk.min || (this.returning = !1);
        const ik = this.anchor;
        if (!ik || Math.hypot(kk.x - ik.x, kk.y - ik.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: kk.x,
          y: kk.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Ck, this.steadyMs < Sk) return;
        const Gk = Math.max(wk, Math.hypot(ik.x, ik.y));
        Gk < Xk.min ? this.deadzone = 0 : this.returning && (this.deadzone = Gk + .05, this.anchorLearned = !0)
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
  13037: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk
    });
    const Xk = kk => ({
        pressed: kk,
        value: kk ? 1 : 0
      }),
      Sk = kk => {
        const ek = ek => {
            var Ck;
            return null !== (Ck = kk.buttons[ek]) && void 0 !== Ck ? Ck : Xk(!1)
          },
          Ck = ek => {
            var Ck;
            return null !== (Ck = kk.axes[ek]) && void 0 !== Ck ? Ck : 0
          },
          Sk = kk.axes.length > 9,
          Tk = Sk ? (kk => {
            const ek = 0 !== kk;
            return {
              up: ek && (kk >= -1 && kk < -.7 || kk >= .95 && kk <= 1),
              right: ek && kk >= -.75 && kk < -.1,
              down: ek && kk >= -.2 && kk < .45,
              left: ek && kk >= .4 && kk <= 1
            }
          })(Ck(9)) : {
            up: Ck(5) < -.5,
            down: Ck(5) > .5,
            left: Ck(4) < -.5,
            right: Ck(4) > .5
          };
        return {
          ...kk,
          mapping: "standard",
          buttons: [ek(1), ek(2), ek(0), ek(3), ek(4), ek(5), ek(6), ek(7), ek(8), ek(9), ek(10), ek(11), Xk(Tk.up), Xk(Tk.down), Xk(Tk.left), Xk(Tk.right), ek(12)],
          axes: [Ck(0), Ck(1), Ck(2), Ck(Sk ? 5 : 3)]
        }
      }
  },
  13606: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => Sk
    });
    let Xk = null;
    const Sk = function(kk) {
        const ek = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Xk = ek, () => {
          Xk === ek && (Xk = null)
        }
      },
      Tk = () => {
        var kk;
        return null !== (kk = Xk) && void 0 !== kk && kk.canCycle() ? Xk.cycle : null
      }
  },
  13739: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      f: () => wk,
      i: () => Tk,
      k: () => Xk,
      m: () => ik,
      q: () => Vk,
      t: () => Yk
    });
    const Xk = "controllerActionWheelOpen",
      Sk = "controllerActionWheelAim",
      Tk = "controllerActionWheelCommit",
      wk = "controllerActionWheelClose",
      ik = "controllerActionWheelPick";
    let Gk = !1;
    const Vk = () => Gk,
      Yk = kk => {
        Gk = kk
      }
  },
  13733: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      g: () => Sk
    });
    let Xk = 0;
    const Sk = () => {
        Xk++
      },
      Tk = () => Xk
  },
  13597: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk,
      f: () => Sk,
      j: () => wk,
      k: () => Tk,
      m: () => Xk,
      o: () => Vk
    });
    const Xk = "controllerQuickChatWheelOpen",
      Sk = "controllerQuickChatWheelAim",
      Tk = "controllerQuickChatWheelCommit",
      wk = "controllerQuickChatWheelClose";
    let ik = !1;
    const Gk = () => ik,
      Vk = kk => {
        ik = kk
      }
  },
  13751: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Pk
    });
    var Xk = Ck(1627),
      Sk = Ck(7623),
      Tk = Ck(13032),
      wk = Ck(1958),
      ik = Ck(13027),
      Gk = Ck(1968),
      Vk = Ck(13037),
      Yk = Ck(1239);
    const dk = 2e3,
      uk = 300,
      Kk = .25,
      Qk = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
      Jk = ["pointermove", "touchmove"];

    function Pk() {
      let kk = performance.now();
      const ek = function(kk) {
          const ek = new Map,
            Ck = (Ck, Xk, Sk) => {
              var Tk;
              if ("standard" === Ck.mapping) return Ck.axes.slice(0, 4);
              if (!(0, wk.c)(Ck, kk)) return [];
              const Gk = `${Xk}:${Ck.id}`,
                Vk = null !== (Tk = ek.get(Gk)) && void 0 !== Tk ? Tk : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return ek.set(Gk, Vk), Ck.axes.slice(0, 4).map(((kk, ek) => {
                if (!Vk.counts[ek]) {
                  var Ck;
                  const Xk = Math.abs(kk) <= Kk ? null !== (Ck = Vk.sinceMs[ek]) && void 0 !== Ck ? Ck : Sk : null;
                  Vk.sinceMs[ek] = Xk, Vk.counts[ek] = null !== Xk && Sk - Xk >= ik.n
                }
                return Vk.counts[ek] ? kk : 0
              }))
            };
          return () => function(kk) {
            let ek = [];
            try {
              ek = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const Ck = performance.now();
            for (const [Xk, Sk] of Array.from(ek).entries()) {
              if (!Sk) continue;
              const ek = (0, Tk.i)(Sk),
                wk = (0, Gk.g)(ek) ? (0, Vk.b)(ek) : ek,
                ik = kk(wk, Xk, Ck);
              if (wk.buttons.some((kk => kk.pressed)) || ik.some((kk => Math.abs(kk) > Kk))) return !0
            }
            return !1
          }(Ck)
        }((0, wk.g)()),
        Ck = new Set,
        Pk = new Set,
        xk = ek => {
          kk = performance.now(), ek instanceof KeyboardEvent ? "keyup" === ek.type ? ("Meta" === ek.key && Ck.clear(), Ck.delete(ek.code)) : ek.metaKey || Ck.add(ek.code) : "pointerdown" === ek.type ? Pk.add(ek.pointerId) : "pointerup" !== ek.type && "pointercancel" !== ek.type || Pk.delete(ek.pointerId)
        },
        ck = () => {
          Ck.clear(), Pk.clear()
        };
      for (const Xk of Qk) window.addEventListener(Xk, xk, {
        capture: !0,
        passive: !0
      });
      const Ak = Jk.map((kk => (0, Yk.e)(kk, xk)));
      return window.addEventListener("blur", ck), {
        pollMsUntilIdle: () => {
          const Tk = performance.now();
          return (Ck.size > 0 || Pk.size > 0 || "visible" !== document.visibilityState || (0, Sk.f)(document.activeElement) || ek()) && (kk = Tk), Math.max(0, kk + ((0, Xk.h)() ? uk : dk) - Tk)
        },
        stop: () => {
          for (const kk of Qk) window.removeEventListener(kk, xk, {
            capture: !0
          });
          for (const kk of Ak) kk();
          window.removeEventListener("blur", ck)
        }
      }
    }
  },
  13676: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk
    });
    var Xk = Ck(13683),
      Sk = Ck(435),
      Tk = Ck(814);

    function wk(kk) {
      var ek, Ck;
      if ((0, Sk.L)(kk)) return !0;
      const wk = null !== (ek = null === (Ck = Tk.siteUsedData[Tk.siteUsed]) || void 0 === Ck ? void 0 : Ck.adConfig.showRewardedAds) && void 0 !== ek && ek;
      for (const Sk in kk) {
        const ek = kk[Sk];
        if (null !== ek && void 0 !== ek && ek.items)
          for (const kk in ek.items)
            if ((0, Xk.m)(ek.items[kk], wk)) return !1
      }
      return !0
    }
  },
  13776: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);