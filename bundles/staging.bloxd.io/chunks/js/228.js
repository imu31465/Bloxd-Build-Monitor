export const id = 228;
export const ids = [228];
export const modules = {
  40836: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      g: () => hN
    });
    var tN = eN(77),
      ON = eN(1791),
      VN = eN(2502),
      uN = eN(40834),
      KN = eN(11511),
      HN = eN(742),
      FN = eN(1354),
      fN = eN.n(FN),
      rN = eN(1521);
    const dN = [LN()];

    function LN() {
      return {
        source: null,
        direction: null,
        q_: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function BN(NN) {
      return dN.find((nN => null !== nN.source && nN.source === NN))
    }

    function jN(NN) {
      clearTimeout(NN.timeout), NN.source = null, NN.direction = null, NN.writtenAngle = null, NN.q_ && (NN.q_.style.rotate = "")
    }
    const TN = (0, tN.memo)((function() {
      const [, NN] = (0, tN.useReducer)((NN => NN + 1), 0);
      return (0, ON.e)("damagedByOtherPlayer", (nN => {
        let {
          XV: eN,
          direction: tN
        } = nN;
        const ON = eN || "nonDirectional",
          VN = function(NN) {
            var nN;
            const eN = null !== (nN = BN(NN)) && void 0 !== nN ? nN : dN.find((NN => null === NN.source));
            if (eN) return eN;
            const tN = {
              source: null,
              direction: null,
              q_: null,
              timeout: void 0,
              writtenAngle: null
            };
            return dN.push(tN), tN
          }(ON);
        clearTimeout(VN.timeout), VN.source = ON, VN.direction = tN, VN.timeout = setTimeout((() => {
          jN(VN), NN()
        }), 800), NN()
      })), (0, VN.c)("kill", (nN => {
        let {
          killer: eN,
          victim: tN
        } = nN;
        const ON = (0, KN.b)(eN.id, (() => eN.local)) && BN(tN.id);
        ON && (jN(ON), NN())
      })), (0, tN.useEffect)((() => {
        const NN = (0, uN.i)("turnDamageIndicators", hN);
        return () => {
          NN(), dN.forEach(jN)
        }
      }), []), (0, rN.jsx)("div", {
        className: "DirectionalDamage",
        children: dN.map(((NN, nN) => (0, rN.jsx)("div", {
          ref: nN => {
            NN.q_ = nN
          },
          className: fN()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, HN.G)(NN.direction),
            DamageIndicatorIdle: null === NN.source
          })
        }, nN)))
      })
    }));

    function hN(NN) {
      for (const nN of dN) {
        if (null === nN.source || (0, HN.G)(nN.direction)) continue;
        const eN = nN.direction - NN;
        eN !== nN.writtenAngle && (nN.writtenAngle = eN, nN.q_.style.rotate = `${eN}rad`)
      }
    }
  },
  40845: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => GN,
      f: () => ZN
    });
    var tN = eN(77),
      ON = eN(21),
      VN = eN(40834),
      uN = eN(40853),
      KN = eN(40378),
      HN = eN(40583),
      FN = eN(2428),
      fN = eN(2502),
      rN = eN(1521);
    const dN = 20 * Math.PI / 180,
      LN = new Map,
      BN = 25 * Math.PI / 180,
      jN = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        q_: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let TN = null,
      hN = null,
      RN = [];
    const XN = 2;

    function YN(NN) {
      const nN = "combat" === NN.kind || "explosion" === NN.kind,
        eN = null !== hN && null !== NN.writtenAngle && function(NN, nN, eN, tN) {
          const ON = nN.width / 3.8,
            VN = (tN ? .7 : .35) * ON + 1,
            uN = (tN ? .175 : .1) * ON + 1,
            KN = nN.width / 2 - uN,
            HN = Math.sin(NN),
            FN = Math.cos(NN),
            fN = nN.left + nN.width / 2 + HN * KN,
            rN = nN.top + nN.height / 2 - FN * KN,
            dN = Math.abs(FN) * VN + Math.abs(HN) * uN,
            LN = Math.abs(HN) * VN + Math.abs(FN) * uN;
          return eN.some((NN => fN + dN > NN.left - XN && fN - dN < NN.right + XN && rN + LN > NN.top - XN && rN - LN < NN.bottom + XN))
        }(NN.writtenAngle, hN, RN, nN);
      eN !== NN.away && NN.q_ && (NN.away = eN, NN.q_.classList.toggle("SoundCueAway", eN))
    }
    let gN = 0;

    function JN(NN) {
      var nN;
      clearTimeout(NN.timeout), null === (nN = NN.fade) || void 0 === nN || nN.cancel(), NN.fade = null, NN.kind = null, NN.writtenAngle = null, NN.away = !1, NN.q_ && (NN.q_.className = "SoundCue SoundCueIdle", NN.q_.style.rotate = "")
    }

    function iN(NN, nN) {
      var eN, tN, ON;
      const VN = performance.now();
      if (Math.abs((0, uN.E)(gN, nN)) < dN || VN - (null !== (eN = LN.get(NN)) && void 0 !== eN ? eN : -1 / 0) < 250) return;
      LN.set(NN, VN), null === (tN = TN) || void 0 === tN || tN();
      const KN = function(NN, nN) {
          const eN = jN.find((eN => eN.kind === NN && Math.abs((0, uN.E)(eN.direction, nN)) < BN));
          if (eN) return eN;
          return jN.find((NN => null === NN.kind)) || jN.reduce(((NN, nN) => nN.shownAt < NN.shownAt ? nN : NN))
        }(NN, nN),
        HN = KN.q_;
      HN && (clearTimeout(KN.timeout), null === (ON = KN.fade) || void 0 === ON || ON.cancel(), KN.kind = NN, KN.direction = nN, KN.shownAt = VN, HN.className = `SoundCue SoundCue-${NN}`, KN.away = !1, wN(KN, gN), YN(KN), KN.fade = HN.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), KN.timeout = setTimeout((() => {
        JN(KN)
      }), 1200))
    }

    function wN(NN, nN) {
      const eN = NN.direction - nN;
      eN !== NN.writtenAngle && NN.q_ && (NN.writtenAngle = eN, NN.q_.style.rotate = `${eN}rad`, YN(NN))
    }

    function ZN(NN) {
      gN = NN;
      for (const nN of jN) null !== nN.kind && wN(nN, NN)
    }
    const bN = (0, tN.memo)((function() {
        const NN = (0, tN.useRef)(null);
        return (0, tN.useEffect)((() => {
          const nN = NN.current,
            eN = () => {
              const {
                anywhere: NN,
                boxes: eN
              } = (0, HN.d)();
              nN.classList.toggle("SoundDirectionsHidden", NN), hN = nN.getBoundingClientRect(), RN = eN;
              for (const nN of jN) YN(nN)
            };
          let tN = 0;
          const ON = () => {
            cancelAnimationFrame(tN), tN = requestAnimationFrame((() => {
              tN = requestAnimationFrame(eN)
            }))
          };
          eN(), TN = eN, window.addEventListener("resize", ON);
          const VN = (0, HN.j)(eN),
            uN = new ResizeObserver(eN);
          return uN.observe(nN), () => {
            uN.disconnect(), VN(), window.removeEventListener("resize", ON), cancelAnimationFrame(tN), TN = null, hN = null, RN = []
          }
        }), []), (0, tN.useEffect)((() => {
          const NN = (0, VN.i)("turnSoundCues", ZN),
            nN = (0, KN.d)(iN);
          return () => {
            nN(), NN(), jN.forEach(JN), LN.clear()
          }
        }), []), (0, rN.jsx)("div", {
          ref: NN,
          className: "SoundDirections",
          children: jN.map(((NN, nN) => (0, rN.jsx)("div", {
            ref: nN => {
              NN.q_ = nN
            },
            className: "SoundCue SoundCueIdle"
          }, nN)))
        })
      })),
      GN = (0, tN.memo)((function() {
        const {
          clientEscMenuOptions: NN
        } = (0, ON.s)(["clientEscMenuOptions"]);
        return NN.showSoundDirections ? (0, rN.jsxs)(rN.Fragment, {
          children: [(0, rN.jsx)(bN, {}), (0, rN.jsx)(sN, {})]
        }) : null
      })),
      sN = (0, tN.memo)((function() {
        const [NN, nN] = (0, tN.useState)((() => {
          var NN;
          return null === (NN = FN.gameBridge.latest("localPlayerAlive")) || void 0 === NN || NN
        }));
        return (0, fN.c)("localPlayerAliveSet", nN), (0, HN.h)(!NN), null
      }))
  },
  40583: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN,
      h: () => KN,
      j: () => FN
    });
    var tN = eN(77);
    const ON = new Set,
      VN = new Set;

    function uN() {
      for (const NN of VN) NN()
    }

    function KN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, tN.useEffect)((() => NN ? function() {
        const NN = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return ON.add(NN), uN(), () => {
          ON.delete(NN) && uN()
        }
      }(nN) : void 0), [NN, nN]), (0, tN.useEffect)((() => {
        NN && uN()
      }), [NN, eN])
    }

    function HN() {
      const NN = [];
      for (const {
          element: eN
        }
        of ON) {
        var nN;
        if (null === eN) return {
          anywhere: !0,
          boxes: []
        };
        const tN = null === (nN = eN.current) || void 0 === nN ? void 0 : nN.getBoundingClientRect();
        tN && tN.width > 0 && NN.push(tN)
      }
      return {
        anywhere: !1,
        boxes: NN
      }
    }

    function FN(NN) {
      return VN.add(NN), () => {
        VN.delete(NN)
      }
    }
  },
  40561: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => uN,
      h: () => KN
    });
    let tN = !1;
    const ON = [];

    function VN() {
      return tN
    }

    function uN(NN) {
      if (tN === NN) return !1;
      tN = NN;
      for (const nN of ON) nN();
      return !0
    }

    function KN(NN) {
      ON.push(NN)
    }
  },
  45406: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      startPadGameplay: () => gN
    });
    eN(45293);
    var tN = eN(45301),
      ON = eN(3224),
      VN = eN(21),
      uN = eN(43412),
      KN = eN(3112),
      HN = eN(43445),
      FN = eN(27),
      fN = eN(3125),
      rN = eN(42654),
      dN = eN(11674),
      LN = eN(45307);
    const BN = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var jN = eN(45321),
      TN = eN(11655),
      hN = eN(43449);
    const RN = NN => NN.padSneakToggled || !!VN.d.get("clientEscMenuOptions").crouchIsToggle && NN.crouchToggled,
      XN = () => {
        const NN = (() => {
          const NN = (0, dN.c)();
          let nN = BN;
          const eN = new LN.b;
          let tN = !1,
            ON = 0;
          const VN = () => {
            const eN = performance.now(),
              VN = 0 === ON ? 0 : eN - ON;
            if (ON = eN, !tN) return NN.discardPending(), null;
            const uN = (0, LN.k)(nN, VN),
              KN = NN.drainLookDelta(),
              HN = (0, rN.g)();
            return {
              vx: (uN.vx + KN.vx) * HN,
              Ix: (uN.Ix + KN.Ix) * HN
            }
          };
          return {
            update: (NN, ON, uN, KN) => {
              NN.camera.rnN !== VN && (NN.camera.rnN = VN), tN = !0, nN = (0, LN.m)(eN, ON, uN, KN, performance.now())
            },
            release: () => {
              tN = !1, nN = BN, eN.reset()
            },
            uninstall: NN => {
              NN.camera.rnN === VN && (NN.camera.rnN = null)
            }
          }
        })();
        return {
          update: (nN, eN, tN) => {
            NN.update((0, fN.g)(), nN, eN, tN)
          },
          release: NN.release,
          uninstall: () => {
            const nN = (0, fN.g)();
            nN && NN.uninstall(nN)
          }
        }
      };
    var YN = eN(45318);
    eN(41879), eN(11528);
    eN(11553).d;
    const gN = () => {
      const NN = (0, YN.c)((() => {
          const NN = {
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
            bodies: () => (0, uN.c)(),
            look: XN(),
            move: (nN, eN) => {
              const tN = (0, fN.g)(),
                ON = tN.pG.gVN();
              if (NN.x = nN.x, NN.y = nN.y, NN.magnitude = nN.magnitude, NN.headingOffset = nN.headingOffset, NN.jumpHeld = nN.jumpHeld, nN.jumpPressed && (NN.jumpPressedSinceTick = !0), NN.running = nN.running, NN.sprintHeld = nN.sprintHeld, eN) {
                const nN = (0, jN.f)({
                  ...eN,
                  descending: tN.pG.wON(tN.cW).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!tN.RJ.canCrouch,
                  toggled: RN(ON)
                });
                NN.crouchHeld = nN.crouchHeld, ON.padSneakToggled = nN.toggled, ON.crouchToggled = !1, (0, TN.h)(nN.toggled)
              }
              ON.gamepad = NN
            },
            stopMoving: () => {
              var nN;
              Object.assign(NN, {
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
              const eN = null === (nN = (0, fN.g)()) || void 0 === nN ? void 0 : nN.pG.gVN();
              (null === eN || void 0 === eN ? void 0 : eN.gamepad) === NN && (eN.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: NN => {
              const nN = (0, fN.g)(),
                eN = null === nN || void 0 === nN ? void 0 : nN.pG.gVN();
              "touch" === NN ? ((0, TN.h)(!1), null !== eN && void 0 !== eN && eN.padSneakToggled && (eN.padSneakToggled = !1, eN.isTouchscreen && !eN.gamepad && nN.pG.aON(nN.cW).setCrouching(!!nN.RJ.canCrouch && eN.touchCrouch))) : "gamepad" === NN && eN && (0, TN.h)(RN(eN))
            },
            hasPlayer: () => {
              var NN;
              return !(null === (NN = (0, fN.g)()) || void 0 === NN || !NN.cW)
            },
            isPlayerDead: () => {
              var NN;
              const nN = (0, fN.g)();
              return !1 === (null === (NN = nN.pG.BVN(nN.cW)) || void 0 === NN ? void 0 : NN.isAlive)
            },
            isReplayMode: () => {
              var NN, nN;
              return !(null === (NN = (0, fN.c)()) || void 0 === NN || null === (nN = NN.client) || void 0 === nN || !nN.isReplayMode())
            },
            isFreeCameraOn: () => {
              var NN, nN, eN;
              return !(null === (NN = (0, fN.c)()) || void 0 === NN || null === (nN = NN.client) || void 0 === nN || null === (eN = nN.freeCameraController) || void 0 === eN || !eN.isEnabled())
            },
            targetsBlock: () => !!(0, fN.g)().atN,
            selectedSlotEmpty: () => {
              var NN;
              const nN = (0, fN.g)();
              return !(null !== (NN = nN.pG.EON(nN.cW)) && void 0 !== NN && NN.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const NN = (0, fN.g)().RJ;
              return !!NN.creative && !!NN.canPickBlocks
            },
            zoomAllowed: () => !!(0, fN.g)().RJ.canUseZoomKey,
            scrollHotbar: NN => {
              FN.k.dr("ScrollInventorySlot", NN)
            },
            hasFullInventory: () => (0, HN.e)((0, fN.g)()),
            hasLobbyTab: () => (0, hN.d)((0, fN.g)().RJ),
            contextActionInputs: () => {
              var NN, nN, eN, tN;
              const ON = (0, fN.g)();
              return {
                holdingGun: !(null === (NN = ON.pG.jVN(ON.cW)) || void 0 === NN || null === (nN = NN.YG) || void 0 === nN || !nN.isGun()),
                customButtons: null !== (eN = ON.RJ.customButtons) && void 0 !== eN ? eN : null,
                touchscreenActionButton: null !== (tN = ON.RJ.touchscreenActionButton) && void 0 !== tN ? tN : null
              }
            },
            pressTouchButton: NN => {
              (0, KN.sendColyMessage)(ON.Aj, NN)
            }
          }
        })()),
        nN = (0, tN.e)(),
        eN = null,
        VN = null;
      return () => {
        NN(), nN(), null === eN || void 0 === eN || eN(), null === VN || void 0 === VN || VN()
      }
    }
  },
  40853: (NN, nN, eN) => {
    eN.d(nN, {
      C: () => hN,
      D: () => fN,
      E: () => HN,
      F: () => rN,
      c: () => tN,
      f: () => ON,
      i: () => BN,
      m: () => LN,
      o: () => KN,
      s: () => TN,
      w: () => dN,
      y: () => FN
    });
    const tN = Math.PI / 2 - .001,
      ON = .0066 * Math.PI / 180,
      VN = 2 * Math.PI,
      uN = 1e-9;

    function KN(NN, nN) {
      nN.heading = NN.heading, nN.pitch = NN.pitch
    }

    function HN(NN, nN) {
      const eN = nN - NN;
      return eN - VN * Math.floor((eN + Math.PI) / VN)
    }

    function FN(NN, nN, eN) {
      return NN + HN(NN, nN) * eN
    }

    function fN(NN) {
      if (!Number.isFinite(NN)) return NN;
      const nN = NN - VN * Math.floor(NN / VN);
      return nN < VN ? nN : 0
    }

    function rN(NN, nN) {
      return NN + HN(NN, nN)
    }

    function dN(NN) {
      return NN < .5 ? 4 * NN * NN * NN : 1 - (-2 * NN + 2) ** 3 / 2
    }

    function LN(NN) {
      return Math.max(-tN, Math.min(tN, NN))
    }

    function BN(NN, nN, eN) {
      const tN = Math.cos(nN);
      return eN[0] = tN * Math.sin(NN), eN[1] = -Math.sin(nN), eN[2] = tN * Math.cos(NN), eN
    }

    function jN(NN, nN, eN, tN) {
      const ON = Math.sqrt(NN * NN + eN * eN);
      return ON < uN && Math.abs(nN) < uN || (ON >= uN && (tN.heading = Math.atan2(NN, eN)), tN.pitch = LN(Math.atan2(-nN, ON) + 0)), tN
    }

    function TN(NN, nN) {
      return jN(NN[0], NN[1], NN[2], nN)
    }

    function hN(NN, nN, eN) {
      return jN(nN[0] - NN[0], nN[1] - NN[1], nN[2] - NN[2], eN)
    }
  },
  40553: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN
    });
    var tN = eN(435),
      ON = eN(21),
      VN = eN(40561),
      uN = eN(2004),
      KN = eN(2400);

    function HN(NN, nN) {
      var eN, HN, FN;
      if (!ON.d.get("isKeydownEnabled") || NN.repeat) return;
      const fN = NN.code;
      "Escape" === NN.key ? (0, uN.k)(NN) : null !== (eN = KN.s.OpenSettings) && void 0 !== eN && eN.includes(fN) ? (0, uN.S)(NN, tN.o.SETTINGS) : null !== (HN = KN.s.OpenCharacterCustomization) && void 0 !== HN && HN.includes(fN) ? (0, VN.c)() || (0, uN.S)(NN, tN.o.CUSTOMISATION, nN()) : null !== (FN = KN.s.ShowDebugOverlay) && void 0 !== FN && FN.includes(fN) && ON.d.set({
        showDebugOverlay: !ON.d.get("showDebugOverlay")
      })
    }
  },
  40988: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => LN,
      i: () => dN,
      j: () => fN,
      m: () => rN
    });
    const tN = "Plugin|SeasonPass|RewardsCredited",
      ON = 40;
    var VN = eN(12132),
      uN = eN(40990),
      KN = eN(4192),
      HN = eN(27);
    let FN = null;

    function fN(NN) {
      FN = NN
    }

    function rN() {
      const NN = FN;
      return FN = null, NN
    }

    function dN(NN) {
      return "refetchCode" === NN || "devDownloadJson" === NN || NN.startsWith("Plugin")
    }

    function LN(NN, nN) {
      if ("refetchCode" !== NN)
        if ("Plugin|WorldBuilder|WorldLinked" !== NN)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== NN)
            if (NN !== uN.d)
              if (NN !== tN)
                if (NN !== VN.f) Promise.all([eN.e(135), eN.e(136), eN.e(131), eN.e(132), eN.e(235)]).then((() => eN(57754))).then((eN => {
                  let {
                    runClientGameMessage: tN
                  } = eN;
                  tN(NN, nN)
                })).catch((nN => {
                  console.error(`Game message ${NN} failed`, nN)
                }));
                else {
                  const tN = (0, VN.b)(nN);
                  if (null === tN) return;
                  eN.e(227).then((() => eN(12127))).then((NN => {
                    let {
                      openRankBenefitPopup: nN
                    } = NN;
                    nN(tN)
                  })).catch((nN => {
                    console.error(`Game message ${NN} failed`, nN)
                  }))
                }
      else {
        const tN = function(NN) {
          if (!Array.isArray(NN)) return null;
          const nN = NN.filter((NN => "string" === typeof(null === NN || void 0 === NN ? void 0 : NN.name) && "number" === typeof(null === NN || void 0 === NN ? void 0 : NN.amount))).slice(0, ON).map((NN => {
            let {
              name: nN,
              amount: eN
            } = NN;
            return {
              name: nN,
              amount: eN
            }
          }));
          return nN.length > 0 ? nN : null
        }(nN);
        if (null === tN) return;
        eN.e(668).then((() => eN(57747))).then((NN => {
          let {
            openSeasonPassRewardsCreditedPopup: nN
          } = NN;
          nN(tN)
        })).catch((nN => {
          console.error(`Game message ${NN} failed`, nN)
        }))
      } else(0, KN.c)() && Promise.all([eN.e(287), eN.e(350), eN.e(259)]).then((() => eN(45633))).then((NN => {
        let {
          achievementClientState: eN
        } = NN;
        eN.applyServerMessage(nN)
      })).catch((NN => {
        console.error("Achievements message failed", NN)
      }));
      else HN.k.dr("showPetUi", nN);
      else HN.k.dr("WorldLinkedSchematic", nN);
      else HN.k.dr("refetchCode")
    }
  },
  40990: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      d: () => tN,
      g: () => KN
    });
    const tN = "Plugin|Achievements",
      ON = 8,
      VN = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function uN(NN) {
      return "object" === typeof NN && null !== NN && !Array.isArray(NN)
    }

    function KN(NN) {
      return uN(NN) && VN.includes(NN.achKind) ? NN : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  12132: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      e: () => uN,
      f: () => tN
    });
    const tN = "Plugin|RankBenefits|Popup",
      ON = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      VN = 32,
      uN = 4e3,
      KN = 200;

    function HN(NN) {
      if ("object" !== typeof NN || null === NN) return null;
      const {
        benefit: nN,
        titleKey: eN,
        textKey: tN,
        params: uN,
        lapsed: HN,
        textKeyNoPurchase: FN,
        details: fN,
        noteKey: rN,
        onlyWhereSold: dN,
        limitLine: LN
      } = NN;
      if (BN = nN, !ON.includes(BN) || "string" !== typeof eN || "string" !== typeof tN || "boolean" !== typeof HN) return null;
      var BN;
      const jN = {};
      if ("object" === typeof uN && null !== uN)
        for (const [ON, VN] of Object.entries(uN)) "string" !== typeof VN && "number" !== typeof VN || (jN[ON] = VN);
      const TN = Array.isArray(fN) ? fN.filter((NN => "string" === typeof NN)).slice(0, VN) : [];
      return {
        benefit: nN,
        titleKey: eN,
        textKey: tN,
        params: jN,
        lapsed: HN,
        ..."string" === typeof FN ? {
          textKeyNoPurchase: FN
        } : {},
        ...TN.length > 0 ? {
          details: TN
        } : {},
        ..."string" === typeof rN ? {
          noteKey: rN
        } : {},
        ...!0 === dN ? {
          onlyWhereSold: dN
        } : {},
        ..."string" === typeof LN && "" !== LN ? {
          limitLine: LN.slice(0, KN)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);