export const id = 191;
export const ids = [191];
export const modules = {
  11310: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => er,
      f: () => br,
      h: () => Gr
    });
    var mr = or(68),
      xr = or(6278),
      Vr = or(1267),
      Zr = or(1725),
      dr = or(25),
      Rr = or(5739),
      gr = or(2957),
      Xr = or(727),
      nr = or(2321),
      Sr = or(2376),
      Er = or(1329),
      Br = or(20),
      Nr = or(1920),
      Ur = or(1247),
      zr = or.n(Ur),
      Dr = or(4561),
      pr = or(11317),
      Kr = or(1425);

    function Lr(rr) {
      return (0, pr.r)(rr, Xr.l, pr.f, pr.g, pr.h)
    }

    function lr(rr) {
      let {
        slots: Wr,
        highlightedSlotIdx: or,
        centreLabel: mr,
        onSelect: xr
      } = rr;
      const {
        t: Vr
      } = (0, Er.v)();
      return (0, Kr.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * pr.n + "rem",
          height: 2 * pr.n + "rem"
        },
        children: [(0, Kr.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${pr.l} ${pr.l}`,
          children: [Wr.map(((rr, Wr) => (0, Kr.jsx)("path", {
            d: Lr(Wr),
            className: zr()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: Wr === or,
              EmoteWheelWedgeDisabled: null === rr
            }),
            onClick: Wr => {
              Wr.stopPropagation(), null !== rr && (null === xr || void 0 === xr || xr(rr))
            },
            "aria-label": null !== rr ? (0, gr.g)(rr).displayName : Vr("emotes:emptySlot")
          }, Wr))), (0, Kr.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: pr.f,
            cy: pr.f,
            r: pr.h
          }), (0, Kr.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: pr.f,
            cy: pr.f,
            r: pr.g
          }), null !== or && (0, Kr.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: Lr(or)
          })]
        }), Wr.map(((rr, Wr) => {
          const mr = (0, pr.x)(Wr, Xr.l),
            xr = pr.c * Math.cos(mr),
            Vr = pr.c * Math.sin(mr);
          return (0, Kr.jsx)("div", {
            className: zr()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: Wr === or,
              EmoteWheelSlotIconDisabled: null === rr
            }),
            style: {
              left: `calc(50% + ${xr}rem)`,
              top: `calc(50% + ${Vr}rem)`,
              backgroundImage: null !== rr ? `url(${(0,Dr.f)("emote",rr)})` : void 0
            },
            "aria-hidden": !0
          }, Wr)
        })), (0, Kr.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: mr
        })]
      })
    }
    var Qr = or(11322),
      Fr = or(11327),
      ar = or(11226),
      Cr = or(11336),
      Ar = or(4193),
      fr = or(11338),
      wr = or(11341),
      Or = or(11345),
      kr = or(2763);

    function hr(rr, Wr) {
      const [or, xr] = (0, mr.useState)(!1), [Vr, Zr] = (0, mr.useState)(!1), [dr, Rr] = (0, mr.useState)(null), [gr, Xr] = (0, mr.useState)(0), nr = (0, mr.useRef)(null), Sr = (0, mr.useRef)(rr);
      Sr.current = rr;
      const Er = (0, mr.useRef)(Wr);
      Er.current = Wr;
      const Nr = (0, mr.useCallback)((() => {
        const rr = nr.current;
        null !== rr && (rr(), Xr((rr => rr + 1))), xr(!0)
      }), []);
      return (0, mr.useEffect)((() => {
        const rr = function() {
          const rr = (0, kr.n)("wheelClosedDraw");
          return "zero" === rr || "off" === rr ? rr : "nearZero"
        }();
        if ("off" === rr) return void(0, Or.c)();
        const Wr = "nearZero" === rr,
          or = (0, fr.e)(),
          mr = performance.now();
        let Vr, dr = !1,
          gr = () => {},
          Xr = () => {};
        const Nr = () => {
            gr(), Xr(), clearTimeout(Vr)
          },
          Ur = rr => {
            dr = !0, or.stop(), (0, Or.g)(rr, performance.now() - mr, Wr ? .004 : 0)
          },
          zr = rr => {
            gr = (0, wr.o)(or, (() => {
              Er.current() || Br.d.get("isAppSkipped") ? Vr = setTimeout((() => {
                zr(rr)
              }), 1e3) : rr()
            }))
          },
          pr = () => {
            zr((() => {
              const rr = Sr.current.findIndex((rr => null !== rr));
              if (rr < 0) return void Ur("with no emote to highlight");
              const or = () => {
                nr.current = null, Rr(null), Zr(!1)
              };
              nr.current = () => {
                Nr(), or(), pr()
              }, Zr(Wr), Rr(rr), Xr = (0, wr.f)((() => {
                Vr = setTimeout((() => {
                  or(), Ur("with its highlight")
                }), 150)
              }))
            }))
          };
        return zr((() => {
          xr(!0), Zr(Wr), Xr = (0, wr.f)((() => {
            Zr(!1), (0, wr.h)(function(rr) {
              return rr.flatMap((rr => {
                const Wr = null !== rr ? (0, Dr.f)("emote", rr) : null;
                return null !== Wr ? [Wr] : []
              }))
            }(Sr.current), wr.b).then((() => {
              dr || pr()
            }))
          }))
        })), () => {
          dr = !0, Nr(), or.stop(), nr.current = null
        }
      }), []), {
        keptInPlace: or,
        closedDrawing: Vr,
        closedHighlightSlotIdx: dr,
        faceKey: gr,
        noteOpen: Nr
      }
    }
    or(11355);
    let cr = null;

    function br() {
      return null !== cr
    }

    function Gr() {
      return "pad" === cr
    }

    function tr() {
      return "inGame" === Br.d.get("gameState") && !(0, Nr.p)()
    }
    const er = (0, mr.memo)((function() {
      const {
        t: rr
      } = (0, Er.v)(), {
        userContext: Wr
      } = (0, Vr.d)(), [or, Br] = (0, mr.useState)(null), [Ur, Dr] = (0, mr.useState)(null), Lr = (0, mr.useRef)(null), fr = (0, mr.useCallback)((rr => {
        Lr.current = rr, Dr(rr)
      }), []), wr = (0, mr.useRef)(0), Or = (0, mr.useRef)(null), kr = (0, mr.useRef)({
        x: 0,
        y: 0
      }), Gr = (0, mr.useRef)(null), [er, Ir] = (0, mr.useState)(0), vr = (0, mr.useMemo)((() => function(rr) {
        const Wr = [];
        for (let mr = 0; mr < Xr.l; mr++) {
          var or;
          Wr.push(null !== (or = rr[mr]) && void 0 !== or ? or : null)
        }
        return Wr
      }((0, Ar.v)(Wr))), [Wr, er, Wr.getOwnedCosmeticPacks(), Wr.dailyDrop]), {
        keptInPlace: Mr,
        closedDrawing: Jr,
        closedHighlightSlotIdx: qr,
        faceKey: Hr,
        noteOpen: ur
      } = hr(vr, br);
      (0, Sr.c)("cosmeticsUpdated", (rr => {
        rr.some((rr => rr.local && "emote" === rr.OV)) && Ir((rr => rr + 1))
      }));
      const Tr = (0, mr.useRef)(!1),
        Yr = (0, mr.useCallback)((function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === rr && (0, Fr.f)(), Tr.current = Wr, ur(), kr.current = {
            x: 0,
            y: 0
          }, fr(null), Br(rr)
        }), [fr, ur]),
        sr = (0, mr.useCallback)((() => {
          Br(null), fr(null), kr.current = {
            x: 0,
            y: 0
          }
        }), [fr]),
        yr = (0, mr.useCallback)((rr => {
          if (Date.now() < wr.current) return;
          const Wr = (0, gr.g)(rr),
            or = !!Wr.holdUntilMove,
            mr = or ? 600 : Math.ceil(1e3 * Wr.animation.animation_length / gr.b) + 200;
          wr.current = Date.now() + mr, Or.current = rr, nr.gameBridge.send("playEmote", rr), nr.gameBridge.send("applyTemporaryThirdPerson", or ? {} : {
            durationMs: mr
          })
        }), []);
      (0, Zr.e)("requestToggleEmoteWheel", (() => {
        null === or ? tr() && Yr("click") : sr()
      })), (0, Zr.e)("requestEmoteWheelHoldOpen", (() => {
        null === or && tr() && Yr((0, Qr.e)() ? "hold" : "click")
      })), (0, Zr.e)("requestEmoteWheelPadOpen", (rr => {
        null !== or || !tr() || (0, ar.c)() || (0, Cr.r)() || Yr("pad", rr)
      })), (0, Zr.e)("requestEmoteRepeatLast", (() => {
        if (null !== or || !tr() || (0, ar.c)() || (0, Cr.r)()) return;
        const rr = Or.current;
        null !== rr && vr.includes(rr) ? yr(rr) : Yr("pad", !0)
      }));
      const ir = () => {
        const rr = Lr.current,
          Wr = null !== rr ? vr[rr] : null;
        null !== Wr && "pad" === or && Date.now() < wr.current || (sr(), null !== Wr && yr(Wr))
      };
      (0, Zr.e)("emoteWheelPadAim", (rr => {
        if ("pad" !== or) return;
        const Wr = (0, pr.D)(rr, Xr.l, Lr.current);
        fr(null !== Wr && null !== vr[Wr] ? Wr : null)
      })), (0, Zr.e)("requestEmoteWheelPadCommit", (rr => {
        "pad" !== or || rr && Tr.current || ir()
      })), (0, Zr.e)("appManagerUpdated|activeInputDevice", (rr => {
        null !== or && "pad" === or !== ("gamepad" === rr) && sr()
      })), (0, mr.useLayoutEffect)((() => (cr = or, (0, Rr.t)("emoteWheel", "pad" === or), dr.l.Un(Rr.n), () => {
        cr = null, (0, Rr.t)("emoteWheel", !1), dr.l.Un(Rr.n)
      })), [or]), (0, Zr.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === or && ir()
      })), (0, Zr.e)("requestEmoteWheelClose", (() => {
        null !== or && sr()
      })), (0, Zr.e)("appManagerUpdated|gameState", (rr => {
        "inGame" !== rr && sr()
      }));
      const Pr = () => {
        (0, Nr.p)() && sr()
      };
      (0, Zr.e)("appManagerUpdated|openEverythingMenuName", Pr), (0, Zr.e)("appManagerUpdated|openInGameMenuName", Pr), (0, Zr.e)("pointerLockUpdate", (rr => {
        rr || "hold" !== or || sr()
      })), (0, mr.useEffect)((() => {
        if (null === or) return;
        const rr = rr => {
          "Escape" === rr.key && (rr.stopImmediatePropagation(), rr.preventDefault(), sr())
        };
        return document.addEventListener("keydown", rr, !0), () => {
          document.removeEventListener("keydown", rr, !0)
        }
      }), [or, sr]), (0, xr.b)(!0, "click" === or, "EmoteWheelOverlay"), (0, mr.useEffect)((() => {
        if ("hold" === or) return nr.gameBridge.send("holdEmoteWheel", !0), () => {
          nr.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [or]), (0, mr.useEffect)((() => {
        if ("hold" !== or) return;
        const rr = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          Wr = pr.n * rr,
          mr = pr.m * rr,
          xr = rr => {
            let or = kr.current.x + rr.movementX,
              xr = kr.current.y + rr.movementY;
            const Vr = Math.hypot(or, xr);
            if (Vr > Wr) {
              const rr = Wr / Vr;
              or *= rr, xr *= rr
            }
            kr.current = {
              x: or,
              y: xr
            }, fr(function(rr, Wr, or, mr) {
              if (Math.hypot(rr, Wr) < or) return null;
              const xr = (0, pr.u)(rr, Wr, Xr.l);
              return null === mr[xr] ? null : xr
            }(or, xr, mr, vr))
          };
        return document.addEventListener("mousemove", xr), () => {
          document.removeEventListener("mousemove", xr)
        }
      }), [or, vr, fr]);
      const jr = null === or,
        rW = !jr || Mr;
      if ((0, mr.useLayoutEffect)((() => {
          var rr;
          null === (rr = Gr.current) || void 0 === rr || rr.toggleAttribute("inert", jr)
        }), [jr, rW]), !rW) return null;
      const WW = jr ? qr : "hold" === or || "pad" === or ? Ur : null,
        oW = function(rr, Wr, or) {
          const mr = null !== Wr ? rr[Wr] : null;
          return null !== mr ? (0, gr.g)(mr).displayName : or("emotes:pickEmote")
        }(vr, jr ? qr : Ur, rr);
      return (0, Kr.jsx)("div", {
        ref: Gr,
        className: zr()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
          EmoteWheelOverlayPad: "pad" === or,
          EmoteWheelOverlayClosed: jr,
          EmoteWheelOverlayClosedDrawing: jr && Jr,
          EmoteWheelOverlayClosedHighlight: jr && null !== qr
        }),
        "aria-hidden": !!jr || void 0,
        onMouseDown: jr ? void 0 : rr => {
          rr.target === rr.currentTarget && sr()
        },
        children: (0, Kr.jsx)(lr, {
          slots: vr,
          highlightedSlotIdx: WW,
          centreLabel: oW,
          onSelect: jr ? void 0 : rr => {
            sr(), yr(rr)
          }
        }, Hr)
      })
    }))
  },
  11263: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      d: () => Vr
    });
    var mr = or(2304);
    const xr = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Vr = rr => "string" === typeof rr.icon && "" !== rr.icon && "string" === typeof rr.keycode && xr.test(rr.keycode),
      Zr = rr => "Space" === rr ? "_" : mr.f[rr]
  },
  11322: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr
    });
    var mr = or(20);

    function xr() {
      return !mr.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11341: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Xr,
      f: () => Br,
      h: () => Er,
      k: () => Ur,
      o: () => Nr
    });
    var mr = or(68),
      xr = or(3954),
      Vr = or(25),
      Zr = or(20),
      dr = or(11345),
      Rr = or(11338),
      gr = or(881);
    const Xr = 2e3,
      nr = 2,
      Sr = 8;

    function Er(rr, Wr) {
      let {
        lowPriority: or = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const mr = rr.map((rr => {
        const Wr = new Image;
        return or && (Wr.fetchPriority = "low"), Wr.src = rr, Wr.decode().catch((() => {}))
      }));
      return new Promise((rr => {
        const or = setTimeout((() => {
          rr("timed out")
        }), Wr);
        Promise.all(mr).then((() => {
          clearTimeout(or), rr("decoded")
        }))
      }))
    }

    function Br(rr) {
      let Wr = 0,
        or = 0;
      const mr = () => {
        Wr++, Wr > nr ? rr() : or = requestAnimationFrame(mr)
      };
      return or = requestAnimationFrame(mr), () => {
        cancelAnimationFrame(or)
      }
    }

    function Nr(rr, Wr) {
      let or, mr = !1,
        xr = () => {};
      const Vr = () => {
        if (mr) return;
        const Zr = rr.pollMsUntilIdle();
        Zr > 0 ? or = setTimeout(Vr, Zr) : xr = (0, gr.e)((or => {
          mr || (or.timeRemaining() < Sr || rr.pollMsUntilIdle() > 0 ? Vr() : Wr())
        }))
      };
      return Vr(), () => {
        mr = !0, clearTimeout(or), xr()
      }
    }

    function Ur(rr, Wr) {
      let {
        drawsOnShow: or = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const gr = (0, xr.k)(),
        [Xr, nr] = (0, mr.useState)((() => gr.shown || !or && Zr.d.get("isAppSkipped")));
      return (0, mr.useEffect)((() => {
        if (Xr) return;
        let mr, xr = !1,
          Sr = () => {},
          Er = performance.now(),
          Ur = () => {},
          zr = !or,
          Dr = null,
          pr = null,
          Kr = () => {};
        const Lr = () => {
            var rr;
            Kr(), null === (rr = pr) || void 0 === rr || rr.stop(), pr = null
          },
          lr = Wr => {
            xr || (xr = !0, Lr(), nr(!0), (0, dr.k)(rr, Wr, performance.now() - Er))
          },
          Qr = or ? () => {} : gr.whenShown((() => {
            lr("cut short as the in-game UI showed")
          })),
          Fr = Vr.l.subscribe("appManagerUpdated|isAppSkipped", (rr => {
            if (rr && zr) lr("cut short by a full-screen prompt");
            else if (!rr && null !== Dr) {
              const rr = Dr;
              Dr = null, rr()
            }
          }));
        return zr && Zr.d.get("isAppSkipped") && lr("cut short by a full-screen prompt"), xr || Wr({
          over: () => xr,
          afterFrames: rr => {
            Sr = Br((() => {
              xr || rr()
            }))
          },
          whenShown: rr => {
            const Wr = () => {
              xr || (zr = !0, Er = performance.now(), rr())
            };
            Ur = gr.whenShown((() => {
              Zr.d.get("isAppSkipped") ? Dr = Wr : Wr()
            }))
          },
          whenIdle: rr => {
            Kr = Nr(pr ??= (0, Rr.e)(), (() => {
              xr || rr()
            }))
          },
          after: (rr, Wr) => {
            mr = setTimeout((() => {
              xr || Wr()
            }), rr)
          },
          finish: lr
        }), () => {
          xr = !0, clearTimeout(mr), Sr(), Lr(), Qr(), Ur(), Vr.l.unsubscribe(Fr)
        }
      }), []), !Xr
    }
  },
  11317: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Sr,
      D: () => Er,
      c: () => Vr,
      f: () => dr,
      g: () => gr,
      h: () => Rr,
      l: () => Zr,
      m: () => xr,
      n: () => mr,
      r: () => Br,
      u: () => nr,
      x: () => Xr
    });
    const mr = 14,
      xr = 6,
      Vr = (mr + xr) / 2,
      Zr = 200,
      dr = Zr / 2,
      Rr = Zr / 2 - 1,
      gr = xr / mr * (Zr / 2),
      Xr = (rr, Wr) => -Math.PI / 2 + 2 * rr * Math.PI / Wr,
      nr = (rr, Wr, or) => {
        const mr = 2 * Math.PI / or;
        return (Math.round((Math.atan2(Wr, rr) + Math.PI / 2) / mr) % or + or) % or
      },
      Sr = .5,
      Er = (rr, Wr, or) => Math.hypot(rr.x, rr.y) < Sr ? or : nr(rr.x, rr.y, Wr),
      Br = (rr, Wr, or, mr, xr) => {
        const Vr = Math.PI / Wr,
          Zr = Xr(rr, Wr),
          dr = Zr - Vr,
          Rr = Zr + Vr,
          gr = (rr, Wr) => `${or+rr*Math.cos(Wr)} ${or+rr*Math.sin(Wr)}`;
        return [`M ${gr(mr,dr)}`, `L ${gr(xr,dr)}`, `A ${xr} ${xr} 0 0 1 ${gr(xr,Rr)}`, `L ${gr(mr,Rr)}`, `A ${mr} ${mr} 0 0 0 ${gr(mr,dr)}`, "Z"].join(" ")
      }
  },
  11369: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(68),
      xr = or(11290),
      Vr = or(3951);

    function Zr() {
      const rr = (0, Vr.n)("shopInfo"),
        [, Wr] = (0, mr.useState)((() => (0, xr.c)(rr)));
      return (0, Vr.k)("shopInfo", (rr => {
        Wr((0, xr.c)(rr))
      })), !(0, xr.c)(rr)
    }
  },
  11258: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      g: () => Zr,
      j: () => dr,
      k: () => xr
    });
    var mr = or(11263);
    const xr = rr => {
        const Wr = [];
        rr.holdingGun && Wr.push({
          kind: "reload"
        }), rr.touchscreenActionButton && Wr.push({
          kind: "touchButton",
          label: rr.touchscreenActionButton
        });
        for (const Vr of null !== (or = null === (xr = rr.customButtons) || void 0 === xr ? void 0 : xr.filter(mr.d)) && void 0 !== or ? or : []) {
          var or, xr;
          Wr.push({
            kind: "customButton",
            id: Vr.id,
            icon: Vr.icon,
            description: Vr.description
          })
        }
        return Wr
      },
      Vr = rr => rr.length >= 2,
      Zr = rr => "specialAction" !== rr.kind,
      dr = (rr, Wr) => {
        if (null === rr || null === Wr) return rr === Wr;
        if (rr.kind !== Wr.kind) return !1;
        switch (rr.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return rr.action === Wr.action;
          case "customButton":
            return rr.id === Wr.id && rr.icon === Wr.icon;
          case "touchButton":
            return rr.label === Wr.label
        }
      }
  },
  11253: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Xr,
      f: () => Er,
      h: () => nr,
      j: () => Br
    });
    var mr = or(68),
      xr = or(25),
      Vr = or(1725),
      Zr = or(11258),
      dr = or(11270);
    let Rr = null;
    const gr = () => Rr,
      Xr = rr => {
        (0, Zr.j)(Rr, rr) || (Rr = rr, xr.l.Un(dr.e, Rr))
      },
      nr = () => {
        const [rr, Wr] = (0, mr.useState)(gr);
        return (0, Vr.e)(dr.e, Wr), rr
      };
    let Sr = !1;
    const Er = rr => {
        rr !== Sr && (Sr = rr, xr.l.Un(dr.i, rr))
      },
      Br = () => {
        const [rr, Wr] = (0, mr.useState)(Sr);
        return (0, Vr.e)(dr.i, Wr), rr
      }
  },
  11270: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      e: () => mr,
      i: () => xr,
      k: () => dr,
      n: () => Rr,
      q: () => gr,
      t: () => Zr
    });
    const mr = "controllerActionHintChanged",
      xr = "controllerActionWheelHintChanged",
      Vr = "controllerOpenChat",
      Zr = "controllerSneakToggledChanged",
      dr = "controllerAttackLatchedChanged",
      Rr = "controllerDropStackHoldChanged",
      gr = "controllerPickBlockHintChanged"
  },
  11206: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      g: () => Vr,
      h: () => Rr,
      k: () => dr
    });
    var mr = or(1725),
      xr = or(1686);
    const Vr = "controllerInventoryCursorChanged",
      Zr = {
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
      dr = () => {
        var rr, Wr;
        return (0, mr.i)(Vr, null !== (rr = null === (Wr = (0, xr.f)()) || void 0 === Wr ? void 0 : Wr.getInventoryCursorState()) && void 0 !== rr ? rr : Zr)
      },
      Rr = () => {
        var rr, Wr;
        return null !== (rr = null === (Wr = (0, xr.f)()) || void 0 === Wr ? void 0 : Wr.isPadSteppingSlots()) && void 0 !== rr && rr
      }
  },
  11200: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Sr,
      g: () => dr,
      i: () => Rr,
      k: () => Zr,
      l: () => Vr,
      p: () => Xr,
      s: () => nr
    });
    let mr = null;
    const xr = new Set,
      Vr = rr => (mr = rr, () => {
        if (mr === rr) {
          mr = null;
          for (const rr of xr) rr()
        }
      }),
      Zr = rr => (xr.add(rr), () => {
        xr.delete(rr)
      }),
      dr = () => mr,
      Rr = () => null !== mr;
    let gr = null;
    const Xr = rr => {
        gr = rr
      },
      nr = () => {
        const rr = gr;
        return gr = null, rr
      },
      Sr = (rr, Wr) => {
        var or, mr;
        return null !== (or = null !== (mr = rr.find((rr => rr.element === Wr))) && void 0 !== mr ? mr : rr.find((rr => rr.element.contains(Wr)))) && void 0 !== or ? or : null
      }
  },
  11212: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      h: () => Zr
    });
    var mr = or(68);
    const xr = new WeakMap,
      Vr = rr => {
        var Wr, or;
        return null !== (Wr = null === (or = xr.get(rr)) || void 0 === or ? void 0 : or.current) && void 0 !== Wr ? Wr : null
      },
      Zr = (rr, Wr) => {
        const or = (0, mr.useRef)(Wr);
        or.current = Wr;
        const Vr = (0, mr.useRef)(null);
        (0, mr.useEffect)((() => {
          const Wr = rr.current,
            mr = Vr.current;
          Wr !== mr && (mr && xr.get(mr) === or && xr.delete(mr), Vr.current = Wr, Wr && xr.set(Wr, or))
        })), (0, mr.useEffect)((() => () => {
          const rr = Vr.current;
          rr && xr.get(rr) === or && xr.delete(rr), Vr.current = null
        }), [])
      }
  },
  11360: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr,
      g: () => Rr,
      i: () => dr
    });
    or(25);
    var mr = or(2319),
      xr = or(1686),
      Vr = or(1667);
    const Zr = rr => {
        var Wr, or;
        return (0, Vr.k)() && null !== (Wr = null === (or = (0, xr.f)()) || void 0 === or ? void 0 : or.getGlyphForNoaAction(rr)) && void 0 !== Wr ? Wr : null
      },
      dr = "controllerGlyph:",
      Rr = rr => rr.startsWith(dr);
    Vr.d, mr.e, mr.d
  },
  10645: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      e: () => Rr,
      i: () => Vr
    });
    const mr = (rr, Wr) => {
        var or, mr;
        return null !== (or = rr && (null === (mr = Object.getOwnPropertyDescriptor(rr, Wr)) || void 0 === mr ? void 0 : mr.get)) && void 0 !== or ? or : null
      },
      xr = rr => {
        const Wr = rr.vendorName;
        return "string" === typeof Wr ? Wr : void 0
      },
      Vr = rr => {
        const Wr = rr;
        return {
          index: Wr.index,
          id: Wr.id,
          connected: Wr.connected,
          mapping: Wr.mapping,
          buttons: Array.from(Wr.buttons, (rr => ({
            pressed: rr.pressed,
            value: rr.value
          }))),
          axes: Array.from(Wr.axes),
          vendorName: xr(rr)
        }
      },
      Zr = ((rr, Wr) => {
        const or = mr(rr, "index"),
          Vr = mr(rr, "id"),
          Zr = mr(rr, "connected"),
          dr = mr(rr, "mapping"),
          Rr = mr(rr, "buttons"),
          gr = mr(rr, "axes"),
          Xr = mr(Wr, "pressed"),
          nr = mr(Wr, "value");
        return or && Vr && Zr && dr && Rr && gr && Xr && nr ? rr => {
          const Wr = Rr.call(rr),
            mr = gr.call(rr),
            Sr = {
              index: Number(or.call(rr)),
              id: String(Vr.call(rr)),
              connected: !0 === Zr.call(rr),
              mapping: String(dr.call(rr)),
              buttons: [],
              axes: [],
              vendorName: xr(rr)
            };
          for (let or = 0; or < Wr.length; or++) Sr.buttons.push({
            pressed: !0 === Xr.call(Wr[or]),
            value: Number(nr.call(Wr[or]))
          });
          for (let or = 0; or < mr.length; or++) Sr.axes.push(Number(mr[or]));
          return Sr
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      dr = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      Rr = () => dr ? dr.call(navigator) : []
  },
  10650: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr
    });
    const mr = rr => ({
        pressed: rr,
        value: rr ? 1 : 0
      }),
      xr = rr => {
        const Wr = Wr => {
            var or;
            return null !== (or = rr.buttons[Wr]) && void 0 !== or ? or : mr(!1)
          },
          or = Wr => {
            var or;
            return null !== (or = rr.axes[Wr]) && void 0 !== or ? or : 0
          },
          xr = rr.axes.length > 9,
          Vr = xr ? (rr => {
            const Wr = 0 !== rr;
            return {
              up: Wr && (rr >= -1 && rr < -.7 || rr >= .95 && rr <= 1),
              right: Wr && rr >= -.75 && rr < -.1,
              down: Wr && rr >= -.2 && rr < .45,
              left: Wr && rr >= .4 && rr <= 1
            }
          })(or(9)) : {
            up: or(5) < -.5,
            down: or(5) > .5,
            left: or(4) < -.5,
            right: or(4) > .5
          };
        return {
          ...rr,
          mapping: "standard",
          buttons: [Wr(1), Wr(2), Wr(0), Wr(3), Wr(4), Wr(5), Wr(6), Wr(7), Wr(8), Wr(9), Wr(10), Wr(11), mr(Vr.up), mr(Vr.down), mr(Vr.left), mr(Vr.right), Wr(12)],
          axes: [or(0), or(1), or(2), or(xr ? 5 : 3)]
        }
      }
  },
  11231: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      f: () => xr
    });
    let mr = null;
    const xr = function(rr) {
        const Wr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return mr = Wr, () => {
          mr === Wr && (mr = null)
        }
      },
      Vr = () => {
        var rr;
        return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
      }
  },
  11336: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr,
      f: () => Zr,
      g: () => Vr,
      k: () => mr,
      n: () => dr,
      r: () => gr,
      u: () => Xr
    });
    const mr = "controllerActionWheelOpen",
      xr = "controllerActionWheelAim",
      Vr = "controllerActionWheelCommit",
      Zr = "controllerActionWheelClose",
      dr = "controllerActionWheelPick";
    let Rr = !1;
    const gr = () => Rr,
      Xr = rr => {
        Rr = rr
      }
  },
  11327: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr,
      f: () => xr
    });
    let mr = 0;
    const xr = () => {
        mr++
      },
      Vr = () => mr
  },
  11226: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Rr,
      e: () => xr,
      h: () => Zr,
      j: () => Vr,
      l: () => mr,
      p: () => gr
    });
    const mr = "controllerQuickChatWheelOpen",
      xr = "controllerQuickChatWheelAim",
      Vr = "controllerQuickChatWheelCommit",
      Zr = "controllerQuickChatWheelClose";
    let dr = !1;
    const Rr = () => dr,
      gr = rr => {
        dr = rr
      }
  },
  11345: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Er,
      g: () => Sr,
      k: () => nr,
      o: () => Xr
    });
    var mr = or(25),
      xr = or(11352),
      Vr = or(2763);
    const Zr = 40;
    let dr = !1,
      Rr = 0;

    function gr() {
      let rr = 0;
      return Wr => {
        rr >= Zr || (rr++, (0, Vr.k)("frame", `${Wr} at ${(0,xr.d)(performance.now())} ms${rr===Zr?" (last of these lines)":""}`))
      }
    }

    function Xr() {
      if (Rr = 0, dr) return;
      dr = !0;
      const rr = gr();
      mr.l.subscribe("cameraZoomSet", (Wr => {
        0 === Rr && Wr > 0 ? rr(`zoom left first person (to ${Wr.toFixed(1)})`) : Rr > 0 && 0 === Wr && rr("zoom back to first person"), Rr = Wr
      }));
      const Wr = gr(),
        or = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [xr, Vr] of Object.entries(or)) mr.l.subscribe(xr, (() => {
        Wr(`emote wheel asked for (${Vr})`)
      }))
    }

    function nr(rr, Wr, or) {
      (0, Vr.q)("frame") && (0, Vr.k)("frame", `${rr} prewarm ${Wr} after ${Math.round(or)} ms, at ${(0,xr.d)(performance.now())} ms`)
    }

    function Sr(rr, Wr, or) {
      (0, Vr.q)("frame") && (0, Vr.k)("frame", `emote wheel drawn closed (opacity ${or}) ${rr} after ${Math.round(Wr)} ms, at ${(0,xr.d)(performance.now())} ms`)
    }

    function Er() {
      (0, Vr.q)("frame") && (0, Vr.k)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,xr.d)(performance.now())} ms`)
    }
  },
  11338: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr
    });
    var mr = or(1432),
      xr = or(2088),
      Vr = or(10645),
      Zr = or(1701),
      dr = or(10650);
    const Rr = 2e3,
      gr = 300,
      Xr = .25,
      nr = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function Sr() {
      let rr = performance.now();
      const Wr = new Set,
        or = new Set,
        Sr = mr => {
          rr = performance.now(), mr instanceof KeyboardEvent ? "keyup" === mr.type ? ("Meta" === mr.key && Wr.clear(), Wr.delete(mr.code)) : mr.metaKey || Wr.add(mr.code) : "pointerdown" === mr.type ? or.add(mr.pointerId) : "pointerup" !== mr.type && "pointercancel" !== mr.type || or.delete(mr.pointerId)
        },
        Er = () => {
          Wr.clear(), or.clear()
        };
      for (const mr of nr) window.addEventListener(mr, Sr, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", Er), {
        pollMsUntilIdle: () => {
          const nr = performance.now();
          return (Wr.size > 0 || or.size > 0 || "visible" !== document.visibilityState || (0, xr.e)(document.activeElement) || function() {
            let rr = [];
            try {
              rr = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const Wr of rr) {
              if (!Wr) continue;
              const rr = (0, Vr.i)(Wr),
                or = (0, Zr.d)(rr) ? (0, dr.e)(rr) : rr,
                mr = "standard" === or.mapping ? or.axes.slice(0, 4) : [];
              if (or.buttons.some((rr => rr.pressed)) || mr.some((rr => Math.abs(rr) > Xr))) return !0
            }
            return !1
          }()) && (rr = nr), Math.max(0, rr + ((0, mr.j)() ? gr : Rr) - nr)
        },
        stop: () => {
          for (const rr of nr) window.removeEventListener(rr, Sr, {
            capture: !0
          });
          window.removeEventListener("blur", Er)
        }
      }
    }
  },
  11290: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr
    });
    var mr = or(11297),
      xr = or(699),
      Vr = or(773);

    function Zr(rr) {
      var Wr, or;
      if ((0, xr.E)(rr)) return !0;
      const Zr = null !== (Wr = null === (or = Vr.siteUsedData[Vr.siteUsed]) || void 0 === or ? void 0 : or.adConfig.showRewardedAds) && void 0 !== Wr && Wr;
      for (const xr in rr) {
        const Wr = rr[xr];
        if (null !== Wr && void 0 !== Wr && Wr.items)
          for (const rr in Wr.items)
            if ((0, mr.e)(Wr.items[rr], Zr)) return !1
      }
      return !0
    }
  },
  11355: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);