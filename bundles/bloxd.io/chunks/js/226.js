export const id = 226;
export const ids = [226];
export const modules = {
  40224: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => kb,
      h: () => ib
    });
    var Yb = Qb(73),
      Vb = Qb(1804),
      Hb = Qb(2476),
      Sb = Qb(40217),
      rb = Qb(10920),
      fb = Qb(745),
      mb = Qb(1385),
      Ab = Qb.n(mb),
      Fb = Qb(1569);
    const wb = [Xb()];

    function Xb() {
      return {
        source: null,
        direction: null,
        Gbb: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Gb(bb) {
      return wb.find((Lb => null !== Lb.source && Lb.source === bb))
    }

    function Tb(bb) {
      clearTimeout(bb.timeout), bb.source = null, bb.direction = null, bb.writtenAngle = null, bb.Gbb && (bb.Gbb.style.rotate = "")
    }
    const kb = (0, Yb.memo)((function() {
      const [, bb] = (0, Yb.useReducer)((bb => bb + 1), 0);
      return (0, Vb.d)("damagedByOtherPlayer", (Lb => {
        let {
          MQ: Qb,
          direction: Yb
        } = Lb;
        const Vb = Qb || "nonDirectional",
          Hb = function(bb) {
            var Lb;
            const Qb = null !== (Lb = Gb(bb)) && void 0 !== Lb ? Lb : wb.find((bb => null === bb.source));
            if (Qb) return Qb;
            const Yb = {
              source: null,
              direction: null,
              Gbb: null,
              timeout: void 0,
              writtenAngle: null
            };
            return wb.push(Yb), Yb
          }(Vb);
        clearTimeout(Hb.timeout), Hb.source = Vb, Hb.direction = Yb, Hb.timeout = setTimeout((() => {
          Tb(Hb), bb()
        }), 800), bb()
      })), (0, Hb.c)("kill", (Lb => {
        let {
          killer: Qb,
          victim: Yb
        } = Lb;
        const Vb = (0, rb.c)(Qb.id, (() => Qb.local)) && Gb(Yb.id);
        Vb && (Tb(Vb), bb())
      })), (0, Yb.useEffect)((() => {
        const bb = (0, Sb.g)("turnDamageIndicators", ib);
        return () => {
          bb(), wb.forEach(Tb)
        }
      }), []), (0, Fb.jsx)("div", {
        className: "DirectionalDamage",
        children: wb.map(((bb, Lb) => (0, Fb.jsx)("div", {
          ref: Lb => {
            bb.Gbb = Lb
          },
          className: Ab()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, fb.I)(bb.direction),
            DamageIndicatorIdle: null === bb.source
          })
        }, Lb)))
      })
    }));

    function ib(bb) {
      for (const Lb of wb) {
        if (null === Lb.source || (0, fb.I)(Lb.direction)) continue;
        const Qb = Lb.direction - bb;
        Qb !== Lb.writtenAngle && (Lb.writtenAngle = Qb, Lb.Gbb.style.rotate = `${Qb}rad`)
      }
    }
  },
  40230: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => eb,
      f: () => gb
    });
    var Yb = Qb(73),
      Vb = Qb(23),
      Hb = Qb(40217),
      Sb = Qb(40235),
      rb = Qb(39821),
      fb = Qb(39968),
      mb = Qb(2415),
      Ab = Qb(2476),
      Fb = Qb(1569);
    const wb = 20 * Math.PI / 180,
      Xb = new Map,
      Gb = 25 * Math.PI / 180,
      Tb = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        Gbb: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let kb = null,
      ib = null,
      ab = [];
    const lb = 2;

    function Nb(bb) {
      const Lb = "combat" === bb.kind || "explosion" === bb.kind,
        Qb = null !== ib && null !== bb.writtenAngle && function(bb, Lb, Qb, Yb) {
          const Vb = Lb.width / 3.8,
            Hb = (Yb ? .7 : .35) * Vb + 1,
            Sb = (Yb ? .175 : .1) * Vb + 1,
            rb = Lb.width / 2 - Sb,
            fb = Math.sin(bb),
            mb = Math.cos(bb),
            Ab = Lb.left + Lb.width / 2 + fb * rb,
            Fb = Lb.top + Lb.height / 2 - mb * rb,
            wb = Math.abs(mb) * Hb + Math.abs(fb) * Sb,
            Xb = Math.abs(fb) * Hb + Math.abs(mb) * Sb;
          return Qb.some((bb => Ab + wb > bb.left - lb && Ab - wb < bb.right + lb && Fb + Xb > bb.top - lb && Fb - Xb < bb.bottom + lb))
        }(bb.writtenAngle, ib, ab, Lb);
      Qb !== bb.away && bb.Gbb && (bb.away = Qb, bb.Gbb.classList.toggle("SoundCueAway", Qb))
    }
    let sb = 0;

    function xb(bb) {
      var Lb;
      clearTimeout(bb.timeout), null === (Lb = bb.fade) || void 0 === Lb || Lb.cancel(), bb.fade = null, bb.kind = null, bb.writtenAngle = null, bb.away = !1, bb.Gbb && (bb.Gbb.className = "SoundCue SoundCueIdle", bb.Gbb.style.rotate = "")
    }

    function zb(bb, Lb) {
      var Qb, Yb, Vb;
      const Hb = performance.now();
      if (Math.abs((0, Sb.w)(sb, Lb)) < wb || Hb - (null !== (Qb = Xb.get(bb)) && void 0 !== Qb ? Qb : -1 / 0) < 250) return;
      Xb.set(bb, Hb), null === (Yb = kb) || void 0 === Yb || Yb();
      const rb = function(bb, Lb) {
          const Qb = Tb.find((Qb => Qb.kind === bb && Math.abs((0, Sb.w)(Qb.direction, Lb)) < Gb));
          if (Qb) return Qb;
          return Tb.find((bb => null === bb.kind)) || Tb.reduce(((bb, Lb) => Lb.shownAt < bb.shownAt ? Lb : bb))
        }(bb, Lb),
        fb = rb.Gbb;
      fb && (clearTimeout(rb.timeout), null === (Vb = rb.fade) || void 0 === Vb || Vb.cancel(), rb.kind = bb, rb.direction = Lb, rb.shownAt = Hb, fb.className = `SoundCue SoundCue-${bb}`, rb.away = !1, Pb(rb, sb), Nb(rb), rb.fade = fb.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), rb.timeout = setTimeout((() => {
        xb(rb)
      }), 1200))
    }

    function Pb(bb, Lb) {
      const Qb = bb.direction - Lb;
      Qb !== bb.writtenAngle && bb.Gbb && (bb.writtenAngle = Qb, bb.Gbb.style.rotate = `${Qb}rad`, Nb(bb))
    }

    function gb(bb) {
      sb = bb;
      for (const Lb of Tb) null !== Lb.kind && Pb(Lb, bb)
    }
    const Jb = (0, Yb.memo)((function() {
        const bb = (0, Yb.useRef)(null);
        return (0, Yb.useEffect)((() => {
          const Lb = bb.current,
            Qb = () => {
              const {
                anywhere: bb,
                boxes: Qb
              } = (0, fb.e)();
              Lb.classList.toggle("SoundDirectionsHidden", bb), ib = Lb.getBoundingClientRect(), ab = Qb;
              for (const Lb of Tb) Nb(Lb)
            };
          let Yb = 0;
          const Vb = () => {
            cancelAnimationFrame(Yb), Yb = requestAnimationFrame((() => {
              Yb = requestAnimationFrame(Qb)
            }))
          };
          Qb(), kb = Qb, window.addEventListener("resize", Vb);
          const Hb = (0, fb.k)(Qb),
            Sb = new ResizeObserver(Qb);
          return Sb.observe(Lb), () => {
            Sb.disconnect(), Hb(), window.removeEventListener("resize", Vb), cancelAnimationFrame(Yb), kb = null, ib = null, ab = []
          }
        }), []), (0, Yb.useEffect)((() => {
          const bb = (0, Hb.g)("turnSoundCues", gb),
            Lb = (0, rb.b)(zb);
          return () => {
            Lb(), bb(), Tb.forEach(xb), Xb.clear()
          }
        }), []), (0, Fb.jsx)("div", {
          ref: bb,
          className: "SoundDirections",
          children: Tb.map(((bb, Lb) => (0, Fb.jsx)("div", {
            ref: Lb => {
              bb.Gbb = Lb
            },
            className: "SoundCue SoundCueIdle"
          }, Lb)))
        })
      })),
      eb = (0, Yb.memo)((function() {
        const {
          clientEscMenuOptions: bb
        } = (0, Vb.m)(["clientEscMenuOptions"]);
        return bb.showSoundDirections ? (0, Fb.jsxs)(Fb.Fragment, {
          children: [(0, Fb.jsx)(Jb, {}), (0, Fb.jsx)(Kb, {})]
        }) : null
      })),
      Kb = (0, Yb.memo)((function() {
        const [bb, Lb] = (0, Yb.useState)((() => {
          var bb;
          return null === (bb = mb.gameBridge.latest("localPlayerAlive")) || void 0 === bb || bb
        }));
        return (0, Ab.c)("localPlayerAliveSet", Lb), (0, fb.g)(!bb), null
      }))
  },
  39968: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      g: () => rb,
      k: () => mb
    });
    var Yb = Qb(73);
    const Vb = new Set,
      Hb = new Set;

    function Sb() {
      for (const bb of Hb) bb()
    }

    function rb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Yb.useEffect)((() => bb ? function() {
        const bb = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Vb.add(bb), Sb(), () => {
          Vb.delete(bb) && Sb()
        }
      }(Lb) : void 0), [bb, Lb]), (0, Yb.useEffect)((() => {
        bb && Sb()
      }), [bb, Qb])
    }

    function fb() {
      const bb = [];
      for (const {
          element: Qb
        }
        of Vb) {
        var Lb;
        if (null === Qb) return {
          anywhere: !0,
          boxes: []
        };
        const Yb = null === (Lb = Qb.current) || void 0 === Lb ? void 0 : Lb.getBoundingClientRect();
        Yb && Yb.width > 0 && bb.push(Yb)
      }
      return {
        anywhere: !1,
        boxes: bb
      }
    }

    function mb(bb) {
      return Hb.add(bb), () => {
        Hb.delete(bb)
      }
    }
  },
  39945: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => Sb,
      j: () => rb
    });
    let Yb = !1;
    const Vb = [];

    function Hb() {
      return Yb
    }

    function Sb(bb) {
      if (Yb === bb) return !1;
      Yb = bb;
      for (const Lb of Vb) Lb();
      return !0
    }

    function rb(bb) {
      Vb.push(bb)
    }
  },
  44841: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      startPadGameplay: () => sb
    });
    Qb(44738);
    var Yb = Qb(44740),
      Vb = Qb(3067),
      Hb = Qb(23),
      Sb = Qb(42749),
      rb = Qb(2943),
      fb = Qb(42784),
      mb = Qb(30),
      Ab = Qb(2962),
      Fb = Qb(42008),
      wb = Qb(11034),
      Xb = Qb(44742);
    const Gb = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var Tb = Qb(44763),
      kb = Qb(11014),
      ib = Qb(42789);
    const ab = bb => bb.padSneakToggled || !!Hb.c.get("clientEscMenuOptions").crouchIsToggle && bb.crouchToggled,
      lb = () => {
        const bb = (() => {
          const bb = (0, wb.c)();
          let Lb = Gb;
          const Qb = new Xb.e;
          let Yb = !1,
            Vb = 0;
          const Hb = () => {
            const Qb = performance.now(),
              Hb = 0 === Vb ? 0 : Qb - Vb;
            if (Vb = Qb, !Yb) return bb.discardPending(), null;
            const Sb = (0, Xb.n)(Lb, Hb),
              rb = bb.drainLookDelta(),
              fb = (0, Fb.m)();
            return {
              Qv: (Sb.Qv + rb.Qv) * fb,
              bR: (Sb.bR + rb.bR) * fb
            }
          };
          return {
            update: (bb, Vb, Sb, rb) => {
              bb.camera.DLb !== Hb && (bb.camera.DLb = Hb), Yb = !0, Lb = (0, Xb.p)(Qb, Vb, Sb, rb, performance.now())
            },
            release: () => {
              Yb = !1, Lb = Gb, Qb.reset()
            },
            uninstall: bb => {
              bb.camera.DLb === Hb && (bb.camera.DLb = null)
            }
          }
        })();
        return {
          update: (Lb, Qb, Yb) => {
            bb.update((0, Ab.i)(), Lb, Qb, Yb)
          },
          release: bb.release,
          uninstall: () => {
            const Lb = (0, Ab.i)();
            Lb && bb.uninstall(Lb)
          }
        }
      };
    var Nb = Qb(44754);
    Qb(41276), Qb(10927);
    Qb(10935).c;
    const sb = () => {
      const bb = (0, Nb.c)((() => {
          const bb = {
            x: 0,
            y: 0,
            magnitude: 0,
            headingOffset: 0,
            jumpHeld: !1,
            jumpPressedSinceTick: !1,
            crouchHeld: !1,
            running: !1,
            sprintHeld: !1
          };
          return {
            bodies: () => (0, Sb.e)(),
            look: lb(),
            move: (Lb, Qb) => {
              const Yb = (0, Ab.i)(),
                Vb = Yb.OE.dHb();
              if (bb.x = Lb.x, bb.y = Lb.y, bb.magnitude = Lb.magnitude, bb.headingOffset = Lb.headingOffset, bb.jumpHeld = Lb.jumpHeld, Lb.jumpPressed && (bb.jumpPressedSinceTick = !0), bb.running = Lb.running, bb.sprintHeld = Lb.sprintHeld, Qb) {
                const Lb = (0, Tb.e)({
                  ...Qb,
                  descending: Yb.OE.YHb(Yb.i_).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!Yb.dJ.canCrouch,
                  toggled: ab(Vb)
                });
                bb.crouchHeld = Lb.crouchHeld, Vb.padSneakToggled = Lb.toggled, Vb.crouchToggled = !1, (0, kb.i)(Lb.toggled)
              }
              Vb.gamepad = bb
            },
            stopMoving: () => {
              var Lb;
              Object.assign(bb, {
                x: 0,
                y: 0,
                magnitude: 0,
                headingOffset: 0,
                jumpHeld: !1,
                jumpPressedSinceTick: !1,
                crouchHeld: !1,
                running: !1,
                sprintHeld: !1
              });
              const Qb = null === (Lb = (0, Ab.i)()) || void 0 === Lb ? void 0 : Lb.OE.dHb();
              (null === Qb || void 0 === Qb ? void 0 : Qb.gamepad) === bb && (Qb.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: bb => {
              const Lb = (0, Ab.i)(),
                Qb = null === Lb || void 0 === Lb ? void 0 : Lb.OE.dHb();
              "touch" === bb ? ((0, kb.i)(!1), null !== Qb && void 0 !== Qb && Qb.padSneakToggled && (Qb.padSneakToggled = !1, Qb.isTouchscreen && !Qb.gamepad && Lb.OE.zHb(Lb.i_).setCrouching(!!Lb.dJ.canCrouch && Qb.touchCrouch))) : "gamepad" === bb && Qb && (0, kb.i)(ab(Qb))
            },
            hasPlayer: () => {
              var bb;
              return !(null === (bb = (0, Ab.i)()) || void 0 === bb || !bb.i_)
            },
            isPlayerDead: () => {
              var bb;
              const Lb = (0, Ab.i)();
              return !1 === (null === (bb = Lb.OE.WHb(Lb.i_)) || void 0 === bb ? void 0 : bb.isAlive)
            },
            isReplayMode: () => {
              var bb, Lb;
              return !(null === (bb = (0, Ab.e)()) || void 0 === bb || null === (Lb = bb.client) || void 0 === Lb || !Lb.isReplayMode())
            },
            isFreeCameraOn: () => {
              var bb, Lb, Qb;
              return !(null === (bb = (0, Ab.e)()) || void 0 === bb || null === (Lb = bb.client) || void 0 === Lb || null === (Qb = Lb.freeCameraController) || void 0 === Qb || !Qb.isEnabled())
            },
            targetsBlock: () => !!(0, Ab.i)().PVb,
            selectedSlotEmpty: () => {
              var bb;
              const Lb = (0, Ab.i)();
              return !(null !== (bb = Lb.OE.gHb(Lb.i_)) && void 0 !== bb && bb.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const bb = (0, Ab.i)().dJ;
              return !!bb.creative && !!bb.canPickBlocks
            },
            zoomAllowed: () => !!(0, Ab.i)().dJ.canUseZoomKey,
            scrollHotbar: bb => {
              mb.i.YF("ScrollInventorySlot", bb)
            },
            hasFullInventory: () => (0, fb.d)((0, Ab.i)()),
            hasLobbyTab: () => (0, ib.d)((0, Ab.i)().dJ),
            contextActionInputs: () => {
              var bb, Lb, Qb, Yb;
              const Vb = (0, Ab.i)();
              return {
                holdingGun: !(null === (bb = Vb.OE.DHb(Vb.i_)) || void 0 === bb || null === (Lb = bb.TE) || void 0 === Lb || !Lb.isGun()),
                customButtons: null !== (Qb = Vb.dJ.customButtons) && void 0 !== Qb ? Qb : null,
                touchscreenActionButton: null !== (Yb = Vb.dJ.touchscreenActionButton) && void 0 !== Yb ? Yb : null
              }
            },
            pressTouchButton: bb => {
              (0, rb.sendColyMessage)(Vb.dk, bb)
            }
          }
        })()),
        Lb = (0, Yb.e)(),
        Qb = null,
        Hb = null;
      return () => {
        bb(), Lb(), null === Qb || void 0 === Qb || Qb(), null === Hb || void 0 === Hb || Hb()
      }
    }
  },
  40235: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Vb,
      h: () => Gb,
      i: () => Xb,
      l: () => rb,
      n: () => kb,
      o: () => wb,
      q: () => mb,
      r: () => ib,
      s: () => Ab,
      w: () => fb,
      x: () => Fb
    });
    const Yb = Math.PI / 2 - .001,
      Vb = .0066 * Math.PI / 180,
      Hb = 2 * Math.PI,
      Sb = 1e-9;

    function rb(bb, Lb) {
      Lb.heading = bb.heading, Lb.pitch = bb.pitch
    }

    function fb(bb, Lb) {
      const Qb = Lb - bb;
      return Qb - Hb * Math.floor((Qb + Math.PI) / Hb)
    }

    function mb(bb, Lb, Qb) {
      return bb + fb(bb, Lb) * Qb
    }

    function Ab(bb) {
      if (!Number.isFinite(bb)) return bb;
      const Lb = bb - Hb * Math.floor(bb / Hb);
      return Lb < Hb ? Lb : 0
    }

    function Fb(bb, Lb) {
      return bb + fb(bb, Lb)
    }

    function wb(bb) {
      return bb < .5 ? 4 * bb * bb * bb : 1 - (-2 * bb + 2) ** 3 / 2
    }

    function Xb(bb) {
      return Math.max(-Yb, Math.min(Yb, bb))
    }

    function Gb(bb, Lb, Qb) {
      const Yb = Math.cos(Lb);
      return Qb[0] = Yb * Math.sin(bb), Qb[1] = -Math.sin(Lb), Qb[2] = Yb * Math.cos(bb), Qb
    }

    function Tb(bb, Lb, Qb, Yb) {
      const Vb = Math.sqrt(bb * bb + Qb * Qb);
      return Vb < Sb && Math.abs(Lb) < Sb || (Vb >= Sb && (Yb.heading = Math.atan2(bb, Qb)), Yb.pitch = Xb(Math.atan2(-Lb, Vb) + 0)), Yb
    }

    function kb(bb, Lb) {
      return Tb(bb[0], bb[1], bb[2], Lb)
    }

    function ib(bb, Lb, Qb) {
      return Tb(Lb[0] - bb[0], Lb[1] - bb[1], Lb[2] - bb[2], Qb)
    }
  },
  39942: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb
    });
    var Yb = Qb(430),
      Vb = Qb(23),
      Hb = Qb(39945),
      Sb = Qb(2025),
      rb = Qb(2383);

    function fb(bb, Lb) {
      var Qb, fb, mb;
      if (!Vb.c.get("isKeydownEnabled") || bb.repeat) return;
      const Ab = bb.code;
      "Escape" === bb.key ? (0, Sb.g)(bb) : null !== (Qb = rb.p.OpenSettings) && void 0 !== Qb && Qb.includes(Ab) ? (0, Sb.D)(bb, Yb.p.SETTINGS) : null !== (fb = rb.p.OpenCharacterCustomization) && void 0 !== fb && fb.includes(Ab) ? (0, Hb.e)() || (0, Sb.D)(bb, Yb.p.CUSTOMISATION, Lb()) : null !== (mb = rb.p.ShowDebugOverlay) && void 0 !== mb && mb.includes(Ab) && Vb.c.set({
        showDebugOverlay: !Vb.c.get("showDebugOverlay")
      })
    }
  },
  40346: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Xb,
      f: () => wb,
      h: () => Ab,
      j: () => Fb
    });
    const Yb = "Plugin|SeasonPass|RewardsCredited",
      Vb = 40;
    var Hb = Qb(11500),
      Sb = Qb(40351),
      rb = Qb(4e3),
      fb = Qb(30);
    let mb = null;

    function Ab(bb) {
      mb = bb
    }

    function Fb() {
      const bb = mb;
      return mb = null, bb
    }

    function wb(bb) {
      return "refetchCode" === bb || "devDownloadJson" === bb || bb.startsWith("Plugin")
    }

    function Xb(bb, Lb) {
      if ("refetchCode" !== bb)
        if ("Plugin|WorldBuilder|WorldLinked" !== bb)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== bb)
            if (bb !== Sb.h)
              if (bb !== Yb)
                if (bb !== Hb.g) Promise.all([Qb.e(134), Qb.e(135), Qb.e(130), Qb.e(131), Qb.e(279)]).then((() => Qb(57128))).then((Qb => {
                  let {
                    runClientGameMessage: Yb
                  } = Qb;
                  Yb(bb, Lb)
                })).catch((Lb => {
                  console.error(`Game message ${bb} failed`, Lb)
                }));
                else {
                  const Yb = (0, Hb.b)(Lb);
                  if (null === Yb) return;
                  Qb.e(225).then((() => Qb(11496))).then((bb => {
                    let {
                      openRankBenefitPopup: Lb
                    } = bb;
                    Lb(Yb)
                  })).catch((Lb => {
                    console.error(`Game message ${bb} failed`, Lb)
                  }))
                }
      else {
        const Yb = function(bb) {
          if (!Array.isArray(bb)) return null;
          const Lb = bb.filter((bb => "string" === typeof(null === bb || void 0 === bb ? void 0 : bb.name) && "number" === typeof(null === bb || void 0 === bb ? void 0 : bb.amount))).slice(0, Vb).map((bb => {
            let {
              name: Lb,
              amount: Qb
            } = bb;
            return {
              name: Lb,
              amount: Qb
            }
          }));
          return Lb.length > 0 ? Lb : null
        }(Lb);
        if (null === Yb) return;
        Qb.e(662).then((() => Qb(57120))).then((bb => {
          let {
            openSeasonPassRewardsCreditedPopup: Lb
          } = bb;
          Lb(Yb)
        })).catch((Lb => {
          console.error(`Game message ${bb} failed`, Lb)
        }))
      } else(0, rb.c)() && Promise.all([Qb.e(283), Qb.e(344), Qb.e(253)]).then((() => Qb(45032))).then((bb => {
        let {
          achievementClientState: Qb
        } = bb;
        Qb.applyServerMessage(Lb)
      })).catch((bb => {
        console.error("Achievements message failed", bb)
      }));
      else fb.i.YF("showPetUi", Lb);
      else fb.i.YF("WorldLinkedSchematic", Lb);
      else fb.i.YF("refetchCode")
    }
  },
  40351: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Yb,
      l: () => rb
    });
    const Yb = "Plugin|Achievements",
      Vb = 8,
      Hb = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Sb(bb) {
      return "object" === typeof bb && null !== bb && !Array.isArray(bb)
    }

    function rb(bb) {
      return Sb(bb) && Hb.includes(bb.achKind) ? bb : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11500: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb,
      e: () => Sb,
      g: () => Yb
    });
    const Yb = "Plugin|RankBenefits|Popup",
      Vb = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Hb = 32,
      Sb = 4e3,
      rb = 200;

    function fb(bb) {
      if ("object" !== typeof bb || null === bb) return null;
      const {
        benefit: Lb,
        titleKey: Qb,
        textKey: Yb,
        params: Sb,
        lapsed: fb,
        textKeyNoPurchase: mb,
        details: Ab,
        noteKey: Fb,
        onlyWhereSold: wb,
        limitLine: Xb
      } = bb;
      if (Gb = Lb, !Vb.includes(Gb) || "string" !== typeof Qb || "string" !== typeof Yb || "boolean" !== typeof fb) return null;
      var Gb;
      const Tb = {};
      if ("object" === typeof Sb && null !== Sb)
        for (const [Vb, Hb] of Object.entries(Sb)) "string" !== typeof Hb && "number" !== typeof Hb || (Tb[Vb] = Hb);
      const kb = Array.isArray(Ab) ? Ab.filter((bb => "string" === typeof bb)).slice(0, Hb) : [];
      return {
        benefit: Lb,
        titleKey: Qb,
        textKey: Yb,
        params: Tb,
        lapsed: fb,
        ..."string" === typeof mb ? {
          textKeyNoPurchase: mb
        } : {},
        ...kb.length > 0 ? {
          details: kb
        } : {},
        ..."string" === typeof Fb ? {
          noteKey: Fb
        } : {},
        ...!0 === wb ? {
          onlyWhereSold: wb
        } : {},
        ..."string" === typeof Xb && "" !== Xb ? {
          limitLine: Xb.slice(0, rb)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);