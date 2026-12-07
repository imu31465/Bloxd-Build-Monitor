export const id = 226;
export const ids = [226];
export const modules = {
  40243: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ix,
      f: () => cx
    });
    var Zx = gx(74),
      Px = gx(1764),
      Ux = gx(2473),
      bx = gx(40234),
      Fx = gx(11072),
      fx = gx(757),
      zx = gx(1352),
      kx = gx.n(zx),
      sx = gx(1526);
    const ax = [wx()];

    function wx() {
      return {
        source: null,
        direction: null,
        o9: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Nx(xx) {
      return ax.find((px => null !== px.source && px.source === xx))
    }

    function lx(xx) {
      clearTimeout(xx.timeout), xx.source = null, xx.direction = null, xx.writtenAngle = null, xx.o9 && (xx.o9.style.rotate = "")
    }
    const Ix = (0, Zx.memo)((function() {
      const [, xx] = (0, Zx.useReducer)((xx => xx + 1), 0);
      return (0, Px.g)("damagedByOtherPlayer", (px => {
        let {
          Og: gx,
          direction: Zx
        } = px;
        const Px = gx || "nonDirectional",
          Ux = function(xx) {
            var px;
            const gx = null !== (px = Nx(xx)) && void 0 !== px ? px : ax.find((xx => null === xx.source));
            if (gx) return gx;
            const Zx = {
              source: null,
              direction: null,
              o9: null,
              timeout: void 0,
              writtenAngle: null
            };
            return ax.push(Zx), Zx
          }(Px);
        clearTimeout(Ux.timeout), Ux.source = Px, Ux.direction = Zx, Ux.timeout = setTimeout((() => {
          lx(Ux), xx()
        }), 800), xx()
      })), (0, Ux.e)("kill", (px => {
        let {
          killer: gx,
          victim: Zx
        } = px;
        const Px = (0, Fx.c)(gx.id, (() => gx.local)) && Nx(Zx.id);
        Px && (lx(Px), xx())
      })), (0, Zx.useEffect)((() => {
        const xx = (0, bx.f)("turnDamageIndicators", cx);
        return () => {
          xx(), ax.forEach(lx)
        }
      }), []), (0, sx.jsx)("div", {
        className: "DirectionalDamage",
        children: ax.map(((xx, px) => (0, sx.jsx)("div", {
          ref: px => {
            xx.o9 = px
          },
          className: kx()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, fx.P)(xx.direction),
            DamageIndicatorIdle: null === xx.source
          })
        }, px)))
      })
    }));

    function cx(xx) {
      for (const px of ax) {
        if (null === px.source || (0, fx.P)(px.direction)) continue;
        const gx = px.direction - xx;
        gx !== px.writtenAngle && (px.writtenAngle = gx, px.o9.style.rotate = `${gx}rad`)
      }
    }
  },
  40245: (xx, px, gx) => {
    gx.d(px, {
      d: () => Cx,
      g: () => Lx
    });
    var Zx = gx(74),
      Px = gx(24),
      Ux = gx(40234),
      bx = gx(40247),
      Fx = gx(39833),
      fx = gx(39981),
      zx = gx(2406),
      kx = gx(2473),
      sx = gx(1526);
    const ax = 20 * Math.PI / 180,
      wx = new Map,
      Nx = 25 * Math.PI / 180,
      lx = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        o9: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let Ix = null,
      cx = null,
      vx = [];
    const dx = 2;

    function Yx(xx) {
      const px = "combat" === xx.kind || "explosion" === xx.kind,
        gx = null !== cx && null !== xx.writtenAngle && function(xx, px, gx, Zx) {
          const Px = px.width / 3.8,
            Ux = (Zx ? .7 : .35) * Px + 1,
            bx = (Zx ? .175 : .1) * Px + 1,
            Fx = px.width / 2 - bx,
            fx = Math.sin(xx),
            zx = Math.cos(xx),
            kx = px.left + px.width / 2 + fx * Fx,
            sx = px.top + px.height / 2 - zx * Fx,
            ax = Math.abs(zx) * Ux + Math.abs(fx) * bx,
            wx = Math.abs(fx) * Ux + Math.abs(zx) * bx;
          return gx.some((xx => kx + ax > xx.left - dx && kx - ax < xx.right + dx && sx + wx > xx.top - dx && sx - wx < xx.bottom + dx))
        }(xx.writtenAngle, cx, vx, px);
      gx !== xx.away && xx.o9 && (xx.away = gx, xx.o9.classList.toggle("SoundCueAway", gx))
    }
    let qx = 0;

    function hx(xx) {
      var px;
      clearTimeout(xx.timeout), null === (px = xx.fade) || void 0 === px || px.cancel(), xx.fade = null, xx.kind = null, xx.writtenAngle = null, xx.away = !1, xx.o9 && (xx.o9.className = "SoundCue SoundCueIdle", xx.o9.style.rotate = "")
    }

    function nx(xx, px) {
      var gx, Zx, Px;
      const Ux = performance.now();
      if (Math.abs((0, bx.G)(qx, px)) < ax || Ux - (null !== (gx = wx.get(xx)) && void 0 !== gx ? gx : -1 / 0) < 250) return;
      wx.set(xx, Ux), null === (Zx = Ix) || void 0 === Zx || Zx();
      const Fx = function(xx, px) {
          const gx = lx.find((gx => gx.kind === xx && Math.abs((0, bx.G)(gx.direction, px)) < Nx));
          if (gx) return gx;
          return lx.find((xx => null === xx.kind)) || lx.reduce(((xx, px) => px.shownAt < xx.shownAt ? px : xx))
        }(xx, px),
        fx = Fx.o9;
      fx && (clearTimeout(Fx.timeout), null === (Px = Fx.fade) || void 0 === Px || Px.cancel(), Fx.kind = xx, Fx.direction = px, Fx.shownAt = Ux, fx.className = `SoundCue SoundCue-${xx}`, Fx.away = !1, ox(Fx, qx), Yx(Fx), Fx.fade = fx.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Fx.timeout = setTimeout((() => {
        hx(Fx)
      }), 1200))
    }

    function ox(xx, px) {
      const gx = xx.direction - px;
      gx !== xx.writtenAngle && xx.o9 && (xx.writtenAngle = gx, xx.o9.style.rotate = `${gx}rad`, Yx(xx))
    }

    function Lx(xx) {
      qx = xx;
      for (const px of lx) null !== px.kind && ox(px, xx)
    }
    const Tx = (0, Zx.memo)((function() {
        const xx = (0, Zx.useRef)(null);
        return (0, Zx.useEffect)((() => {
          const px = xx.current,
            gx = () => {
              const {
                anywhere: xx,
                boxes: gx
              } = (0, fx.b)();
              px.classList.toggle("SoundDirectionsHidden", xx), cx = px.getBoundingClientRect(), vx = gx;
              for (const px of lx) Yx(px)
            };
          let Zx = 0;
          const Px = () => {
            cancelAnimationFrame(Zx), Zx = requestAnimationFrame((() => {
              Zx = requestAnimationFrame(gx)
            }))
          };
          gx(), Ix = gx, window.addEventListener("resize", Px);
          const Ux = (0, fx.h)(gx),
            bx = new ResizeObserver(gx);
          return bx.observe(px), () => {
            bx.disconnect(), Ux(), window.removeEventListener("resize", Px), cancelAnimationFrame(Zx), Ix = null, cx = null, vx = []
          }
        }), []), (0, Zx.useEffect)((() => {
          const xx = (0, Ux.f)("turnSoundCues", Lx),
            px = (0, Fx.b)(nx);
          return () => {
            px(), xx(), lx.forEach(hx), wx.clear()
          }
        }), []), (0, sx.jsx)("div", {
          ref: xx,
          className: "SoundDirections",
          children: lx.map(((xx, px) => (0, sx.jsx)("div", {
            ref: px => {
              xx.o9 = px
            },
            className: "SoundCue SoundCueIdle"
          }, px)))
        })
      })),
      Cx = (0, Zx.memo)((function() {
        const {
          clientEscMenuOptions: xx
        } = (0, Px.p)(["clientEscMenuOptions"]);
        return xx.showSoundDirections ? (0, sx.jsxs)(sx.Fragment, {
          children: [(0, sx.jsx)(Tx, {}), (0, sx.jsx)(Hx, {})]
        }) : null
      })),
      Hx = (0, Zx.memo)((function() {
        const [xx, px] = (0, Zx.useState)((() => {
          var xx;
          return null === (xx = zx.gameBridge.latest("localPlayerAlive")) || void 0 === xx || xx
        }));
        return (0, kx.e)("localPlayerAliveSet", px), (0, fx.d)(!xx), null
      }))
  },
  39981: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      d: () => Fx,
      h: () => zx
    });
    var Zx = gx(74);
    const Px = new Set,
      Ux = new Set;

    function bx() {
      for (const xx of Ux) xx()
    }

    function Fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Zx.useEffect)((() => xx ? function() {
        const xx = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Px.add(xx), bx(), () => {
          Px.delete(xx) && bx()
        }
      }(px) : void 0), [xx, px]), (0, Zx.useEffect)((() => {
        xx && bx()
      }), [xx, gx])
    }

    function fx() {
      const xx = [];
      for (const {
          element: gx
        }
        of Px) {
        var px;
        if (null === gx) return {
          anywhere: !0,
          boxes: []
        };
        const Zx = null === (px = gx.current) || void 0 === px ? void 0 : px.getBoundingClientRect();
        Zx && Zx.width > 0 && xx.push(Zx)
      }
      return {
        anywhere: !1,
        boxes: xx
      }
    }

    function zx(xx) {
      return Ux.add(xx), () => {
        Ux.delete(xx)
      }
    }
  },
  39961: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux,
      g: () => bx,
      i: () => Fx
    });
    let Zx = !1;
    const Px = [];

    function Ux() {
      return Zx
    }

    function bx(xx) {
      if (Zx === xx) return !1;
      Zx = xx;
      for (const px of Px) px();
      return !0
    }

    function Fx(xx) {
      Px.push(xx)
    }
  },
  44739: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      startPadGameplay: () => qx
    });
    gx(44640);
    var Zx = gx(44644),
      Px = gx(3107),
      Ux = gx(24),
      bx = gx(42800),
      Fx = gx(2994),
      fx = gx(42826),
      zx = gx(32),
      kx = gx(3009),
      sx = gx(42070),
      ax = gx(11196),
      wx = gx(44653);
    const Nx = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var lx = gx(44668),
      Ix = gx(11182),
      cx = gx(42828);
    const vx = xx => xx.padSneakToggled || !!Ux.e.get("clientEscMenuOptions").crouchIsToggle && xx.crouchToggled,
      dx = () => {
        const xx = (() => {
          const xx = (0, ax.e)();
          let px = Nx;
          const gx = new wx.c;
          let Zx = !1,
            Px = 0;
          const Ux = () => {
            const gx = performance.now(),
              Ux = 0 === Px ? 0 : gx - Px;
            if (Px = gx, !Zx) return xx.discardPending(), null;
            const bx = (0, wx.m)(px, Ux),
              Fx = xx.drainLookDelta(),
              fx = (0, sx.f)();
            return {
              dW: (bx.dW + Fx.dW) * fx,
              DW: (bx.DW + Fx.DW) * fx
            }
          };
          return {
            update: (xx, Px, bx, Fx) => {
              xx.camera.txx !== Ux && (xx.camera.txx = Ux), Zx = !0, px = (0, wx.q)(gx, Px, bx, Fx, performance.now())
            },
            release: () => {
              Zx = !1, px = Nx, gx.reset()
            },
            uninstall: xx => {
              xx.camera.txx === Ux && (xx.camera.txx = null)
            }
          }
        })();
        return {
          update: (px, gx, Zx) => {
            xx.update((0, kx.g)(), px, gx, Zx)
          },
          release: xx.release,
          uninstall: () => {
            const px = (0, kx.g)();
            px && xx.uninstall(px)
          }
        }
      };
    var Yx = gx(44662);
    gx(41299), gx(11083);
    gx(11103).e;
    const qx = () => {
      const xx = (0, Yx.d)((() => {
          const xx = {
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
            bodies: () => (0, bx.e)(),
            look: dx(),
            move: (px, gx) => {
              const Zx = (0, kx.g)(),
                Px = Zx.ZH.mPx();
              if (xx.x = px.x, xx.y = px.y, xx.magnitude = px.magnitude, xx.headingOffset = px.headingOffset, xx.jumpHeld = px.jumpHeld, px.jumpPressed && (xx.jumpPressedSinceTick = !0), xx.running = px.running, xx.sprintHeld = px.sprintHeld, gx) {
                const px = (0, lx.h)({
                  ...gx,
                  descending: Zx.ZH.pPx(Zx.rM).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!Zx.lL.canCrouch,
                  toggled: vx(Px)
                });
                xx.crouchHeld = px.crouchHeld, Px.padSneakToggled = px.toggled, Px.crouchToggled = !1, (0, Ix.g)(px.toggled)
              }
              Px.gamepad = xx
            },
            stopMoving: () => {
              var px;
              Object.assign(xx, {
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
              const gx = null === (px = (0, kx.g)()) || void 0 === px ? void 0 : px.ZH.mPx();
              (null === gx || void 0 === gx ? void 0 : gx.gamepad) === xx && (gx.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: xx => {
              const px = (0, kx.g)(),
                gx = null === px || void 0 === px ? void 0 : px.ZH.mPx();
              "touch" === xx ? ((0, Ix.g)(!1), null !== gx && void 0 !== gx && gx.padSneakToggled && (gx.padSneakToggled = !1, gx.isTouchscreen && !gx.gamepad && px.ZH.YPx(px.rM).setCrouching(!!px.lL.canCrouch && gx.touchCrouch))) : "gamepad" === xx && gx && (0, Ix.g)(vx(gx))
            },
            hasPlayer: () => {
              var xx;
              return !(null === (xx = (0, kx.g)()) || void 0 === xx || !xx.rM)
            },
            isPlayerDead: () => {
              var xx;
              const px = (0, kx.g)();
              return !1 === (null === (xx = px.ZH.VPx(px.rM)) || void 0 === xx ? void 0 : xx.isAlive)
            },
            isReplayMode: () => {
              var xx, px;
              return !(null === (xx = (0, kx.c)()) || void 0 === xx || null === (px = xx.client) || void 0 === px || !px.isReplayMode())
            },
            isFreeCameraOn: () => {
              var xx, px, gx;
              return !(null === (xx = (0, kx.c)()) || void 0 === xx || null === (px = xx.client) || void 0 === px || null === (gx = px.freeCameraController) || void 0 === gx || !gx.isEnabled())
            },
            targetsBlock: () => !!(0, kx.g)().nZx,
            selectedSlotEmpty: () => {
              var xx;
              const px = (0, kx.g)();
              return !(null !== (xx = px.ZH.hPx(px.rM)) && void 0 !== xx && xx.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const xx = (0, kx.g)().lL;
              return !!xx.creative && !!xx.canPickBlocks
            },
            zoomAllowed: () => !!(0, kx.g)().lL.canUseZoomKey,
            scrollHotbar: xx => {
              zx.m.Ak("ScrollInventorySlot", xx)
            },
            hasFullInventory: () => (0, fx.d)((0, kx.g)()),
            hasLobbyTab: () => (0, cx.e)((0, kx.g)().lL),
            contextActionInputs: () => {
              var xx, px, gx, Zx;
              const Px = (0, kx.g)();
              return {
                holdingGun: !(null === (xx = Px.ZH.MPx(Px.rM)) || void 0 === xx || null === (px = xx.WC) || void 0 === px || !px.isGun()),
                customButtons: null !== (gx = Px.lL.customButtons) && void 0 !== gx ? gx : null,
                touchscreenActionButton: null !== (Zx = Px.lL.touchscreenActionButton) && void 0 !== Zx ? Zx : null
              }
            },
            pressTouchButton: xx => {
              (0, Fx.sendColyMessage)(Px.Lj, xx)
            }
          }
        })()),
        px = (0, Zx.c)(),
        gx = null,
        Ux = null;
      return () => {
        xx(), px(), null === gx || void 0 === gx || gx(), null === Ux || void 0 === Ux || Ux()
      }
    }
  },
  40247: (xx, px, gx) => {
    gx.d(px, {
      A: () => cx,
      C: () => kx,
      G: () => fx,
      H: () => sx,
      d: () => Zx,
      g: () => Px,
      k: () => Nx,
      l: () => wx,
      o: () => Fx,
      r: () => Ix,
      u: () => ax,
      y: () => zx
    });
    const Zx = Math.PI / 2 - .001,
      Px = .0066 * Math.PI / 180,
      Ux = 2 * Math.PI,
      bx = 1e-9;

    function Fx(xx, px) {
      px.heading = xx.heading, px.pitch = xx.pitch
    }

    function fx(xx, px) {
      const gx = px - xx;
      return gx - Ux * Math.floor((gx + Math.PI) / Ux)
    }

    function zx(xx, px, gx) {
      return xx + fx(xx, px) * gx
    }

    function kx(xx) {
      if (!Number.isFinite(xx)) return xx;
      const px = xx - Ux * Math.floor(xx / Ux);
      return px < Ux ? px : 0
    }

    function sx(xx, px) {
      return xx + fx(xx, px)
    }

    function ax(xx) {
      return xx < .5 ? 4 * xx * xx * xx : 1 - (-2 * xx + 2) ** 3 / 2
    }

    function wx(xx) {
      return Math.max(-Zx, Math.min(Zx, xx))
    }

    function Nx(xx, px, gx) {
      const Zx = Math.cos(px);
      return gx[0] = Zx * Math.sin(xx), gx[1] = -Math.sin(px), gx[2] = Zx * Math.cos(xx), gx
    }

    function lx(xx, px, gx, Zx) {
      const Px = Math.sqrt(xx * xx + gx * gx);
      return Px < bx && Math.abs(px) < bx || (Px >= bx && (Zx.heading = Math.atan2(xx, gx)), Zx.pitch = wx(Math.atan2(-px, Px) + 0)), Zx
    }

    function Ix(xx, px) {
      return lx(xx[0], xx[1], xx[2], px)
    }

    function cx(xx, px, gx) {
      return lx(px[0] - xx[0], px[1] - xx[1], px[2] - xx[2], gx)
    }
  },
  39953: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx
    });
    var Zx = gx(475),
      Px = gx(24),
      Ux = gx(39961),
      bx = gx(1980),
      Fx = gx(2378);

    function fx(xx, px) {
      var gx, fx, zx;
      if (!Px.e.get("isKeydownEnabled") || xx.repeat) return;
      const kx = xx.code;
      "Escape" === xx.key ? (0, bx.j)(xx) : null !== (gx = Fx.r.OpenSettings) && void 0 !== gx && gx.includes(kx) ? (0, bx.N)(xx, Zx.k.SETTINGS) : null !== (fx = Fx.r.OpenCharacterCustomization) && void 0 !== fx && fx.includes(kx) ? (0, Ux.d)() || (0, bx.N)(xx, Zx.k.CUSTOMISATION, px()) : null !== (zx = Fx.r.ShowDebugOverlay) && void 0 !== zx && zx.includes(kx) && Px.e.set({
        showDebugOverlay: !Px.e.get("showDebugOverlay")
      })
    }
  },
  40366: (xx, px, gx) => {
    gx.d(px, {
      c: () => wx,
      g: () => ax,
      h: () => kx,
      l: () => sx
    });
    const Zx = "Plugin|SeasonPass|RewardsCredited",
      Px = 40;
    var Ux = gx(11651),
      bx = gx(40375),
      Fx = gx(4031),
      fx = gx(32);
    let zx = null;

    function kx(xx) {
      zx = xx
    }

    function sx() {
      const xx = zx;
      return zx = null, xx
    }

    function ax(xx) {
      return "refetchCode" === xx || "devDownloadJson" === xx || xx.startsWith("Plugin")
    }

    function wx(xx, px) {
      if ("refetchCode" !== xx)
        if ("Plugin|WorldBuilder|WorldLinked" !== xx)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== xx)
            if (xx !== bx.i)
              if (xx !== Zx)
                if (xx !== Ux.f) Promise.all([gx.e(134), gx.e(135), gx.e(130), gx.e(131), gx.e(279)]).then((() => gx(56933))).then((gx => {
                  let {
                    runClientGameMessage: Zx
                  } = gx;
                  Zx(xx, px)
                })).catch((px => {
                  console.error(`Game message ${xx} failed`, px)
                }));
                else {
                  const Zx = (0, Ux.b)(px);
                  if (null === Zx) return;
                  gx.e(225).then((() => gx(11645))).then((xx => {
                    let {
                      openRankBenefitPopup: px
                    } = xx;
                    px(Zx)
                  })).catch((px => {
                    console.error(`Game message ${xx} failed`, px)
                  }))
                }
      else {
        const Zx = function(xx) {
          if (!Array.isArray(xx)) return null;
          const px = xx.filter((xx => "string" === typeof(null === xx || void 0 === xx ? void 0 : xx.name) && "number" === typeof(null === xx || void 0 === xx ? void 0 : xx.amount))).slice(0, Px).map((xx => {
            let {
              name: px,
              amount: gx
            } = xx;
            return {
              name: px,
              amount: gx
            }
          }));
          return px.length > 0 ? px : null
        }(px);
        if (null === Zx) return;
        gx.e(662).then((() => gx(56929))).then((xx => {
          let {
            openSeasonPassRewardsCreditedPopup: px
          } = xx;
          px(Zx)
        })).catch((px => {
          console.error(`Game message ${xx} failed`, px)
        }))
      } else(0, Fx.c)() && Promise.all([gx.e(283), gx.e(344), gx.e(253)]).then((() => gx(44991))).then((xx => {
        let {
          achievementClientState: gx
        } = xx;
        gx.applyServerMessage(px)
      })).catch((xx => {
        console.error("Achievements message failed", xx)
      }));
      else fx.m.Ak("showPetUi", px);
      else fx.m.Ak("WorldLinkedSchematic", px);
      else fx.m.Ak("refetchCode")
    }
  },
  40375: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      i: () => Zx,
      j: () => Fx
    });
    const Zx = "Plugin|Achievements",
      Px = 8,
      Ux = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function bx(xx) {
      return "object" === typeof xx && null !== xx && !Array.isArray(xx)
    }

    function Fx(xx) {
      return bx(xx) && Ux.includes(xx.achKind) ? xx : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11651: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      e: () => bx,
      f: () => Zx
    });
    const Zx = "Plugin|RankBenefits|Popup",
      Px = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Ux = 32,
      bx = 4e3,
      Fx = 200;

    function fx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const {
        benefit: px,
        titleKey: gx,
        textKey: Zx,
        params: bx,
        lapsed: fx,
        textKeyNoPurchase: zx,
        details: kx,
        noteKey: sx,
        onlyWhereSold: ax,
        limitLine: wx
      } = xx;
      if (Nx = px, !Px.includes(Nx) || "string" !== typeof gx || "string" !== typeof Zx || "boolean" !== typeof fx) return null;
      var Nx;
      const lx = {};
      if ("object" === typeof bx && null !== bx)
        for (const [Px, Ux] of Object.entries(bx)) "string" !== typeof Ux && "number" !== typeof Ux || (lx[Px] = Ux);
      const Ix = Array.isArray(kx) ? kx.filter((xx => "string" === typeof xx)).slice(0, Ux) : [];
      return {
        benefit: px,
        titleKey: gx,
        textKey: Zx,
        params: lx,
        lapsed: fx,
        ..."string" === typeof zx ? {
          textKeyNoPurchase: zx
        } : {},
        ...Ix.length > 0 ? {
          details: Ix
        } : {},
        ..."string" === typeof sx ? {
          noteKey: sx
        } : {},
        ...!0 === ax ? {
          onlyWhereSold: ax
        } : {},
        ..."string" === typeof wx && "" !== wx ? {
          limitLine: wx.slice(0, Fx)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);