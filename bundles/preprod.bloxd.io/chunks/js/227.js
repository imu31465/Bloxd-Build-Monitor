export const id = 227;
export const ids = [227];
export const modules = {
  40539: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      g: () => xP
    });
    var AP = RP(71),
      fP = RP(1781),
      sP = RP(2460),
      SP = RP(40535),
      GP = RP(11063),
      lP = RP(766),
      wP = RP(1337),
      IP = RP.n(wP),
      gP = RP(1536);
    const jP = [vP()];

    function vP() {
      return {
        source: null,
        direction: null,
        p_: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function yP(PP) {
      return jP.find((JP => null !== JP.source && JP.source === PP))
    }

    function zP(PP) {
      clearTimeout(PP.timeout), PP.source = null, PP.direction = null, PP.writtenAngle = null, PP.p_ && (PP.p_.style.rotate = "")
    }
    const pP = (0, AP.memo)((function() {
      const [, PP] = (0, AP.useReducer)((PP => PP + 1), 0);
      return (0, fP.h)("damagedByOtherPlayer", (JP => {
        let {
          JJ: RP,
          direction: AP
        } = JP;
        const fP = RP || "nonDirectional",
          sP = function(PP) {
            var JP;
            const RP = null !== (JP = yP(PP)) && void 0 !== JP ? JP : jP.find((PP => null === PP.source));
            if (RP) return RP;
            const AP = {
              source: null,
              direction: null,
              p_: null,
              timeout: void 0,
              writtenAngle: null
            };
            return jP.push(AP), AP
          }(fP);
        clearTimeout(sP.timeout), sP.source = fP, sP.direction = AP, sP.timeout = setTimeout((() => {
          zP(sP), PP()
        }), 800), PP()
      })), (0, sP.e)("kill", (JP => {
        let {
          killer: RP,
          victim: AP
        } = JP;
        const fP = (0, GP.d)(RP.id, (() => RP.local)) && yP(AP.id);
        fP && (zP(fP), PP())
      })), (0, AP.useEffect)((() => {
        const PP = (0, SP.g)("turnDamageIndicators", xP);
        return () => {
          PP(), jP.forEach(zP)
        }
      }), []), (0, gP.jsx)("div", {
        className: "DirectionalDamage",
        children: jP.map(((PP, JP) => (0, gP.jsx)("div", {
          ref: JP => {
            PP.p_ = JP
          },
          className: IP()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, lP.J)(PP.direction),
            DamageIndicatorIdle: null === PP.source
          })
        }, JP)))
      })
    }));

    function xP(PP) {
      for (const JP of jP) {
        if (null === JP.source || (0, lP.J)(JP.direction)) continue;
        const RP = JP.direction - PP;
        RP !== JP.writtenAngle && (JP.writtenAngle = RP, JP.p_.style.rotate = `${RP}rad`)
      }
    }
  },
  40545: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => iP,
      d: () => aP
    });
    var AP = RP(71),
      fP = RP(16),
      sP = RP(40535),
      SP = RP(40548),
      GP = RP(40057),
      lP = RP(40225),
      wP = RP(2404),
      IP = RP(2460),
      gP = RP(1536);
    const jP = 20 * Math.PI / 180,
      vP = new Map,
      yP = 25 * Math.PI / 180,
      zP = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        p_: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let pP = null,
      xP = null,
      LP = [];
    const HP = 2;

    function ZP(PP) {
      const JP = "combat" === PP.kind || "explosion" === PP.kind,
        RP = null !== xP && null !== PP.writtenAngle && function(PP, JP, RP, AP) {
          const fP = JP.width / 3.8,
            sP = (AP ? .7 : .35) * fP + 1,
            SP = (AP ? .175 : .1) * fP + 1,
            GP = JP.width / 2 - SP,
            lP = Math.sin(PP),
            wP = Math.cos(PP),
            IP = JP.left + JP.width / 2 + lP * GP,
            gP = JP.top + JP.height / 2 - wP * GP,
            jP = Math.abs(wP) * sP + Math.abs(lP) * SP,
            vP = Math.abs(lP) * sP + Math.abs(wP) * SP;
          return RP.some((PP => IP + jP > PP.left - HP && IP - jP < PP.right + HP && gP + vP > PP.top - HP && gP - vP < PP.bottom + HP))
        }(PP.writtenAngle, xP, LP, JP);
      RP !== PP.away && PP.p_ && (PP.away = RP, PP.p_.classList.toggle("SoundCueAway", RP))
    }
    let nP = 0;

    function DP(PP) {
      var JP;
      clearTimeout(PP.timeout), null === (JP = PP.fade) || void 0 === JP || JP.cancel(), PP.fade = null, PP.kind = null, PP.writtenAngle = null, PP.away = !1, PP.p_ && (PP.p_.className = "SoundCue SoundCueIdle", PP.p_.style.rotate = "")
    }

    function TP(PP, JP) {
      var RP, AP, fP;
      const sP = performance.now();
      if (Math.abs((0, SP.u)(nP, JP)) < jP || sP - (null !== (RP = vP.get(PP)) && void 0 !== RP ? RP : -1 / 0) < 250) return;
      vP.set(PP, sP), null === (AP = pP) || void 0 === AP || AP();
      const GP = function(PP, JP) {
          const RP = zP.find((RP => RP.kind === PP && Math.abs((0, SP.u)(RP.direction, JP)) < yP));
          if (RP) return RP;
          return zP.find((PP => null === PP.kind)) || zP.reduce(((PP, JP) => JP.shownAt < PP.shownAt ? JP : PP))
        }(PP, JP),
        lP = GP.p_;
      lP && (clearTimeout(GP.timeout), null === (fP = GP.fade) || void 0 === fP || fP.cancel(), GP.kind = PP, GP.direction = JP, GP.shownAt = sP, lP.className = `SoundCue SoundCue-${PP}`, GP.away = !1, hP(GP, nP), ZP(GP), GP.fade = lP.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), GP.timeout = setTimeout((() => {
        DP(GP)
      }), 1200))
    }

    function hP(PP, JP) {
      const RP = PP.direction - JP;
      RP !== PP.writtenAngle && PP.p_ && (PP.writtenAngle = RP, PP.p_.style.rotate = `${RP}rad`, ZP(PP))
    }

    function aP(PP) {
      nP = PP;
      for (const JP of zP) null !== JP.kind && hP(JP, PP)
    }
    const YP = (0, AP.memo)((function() {
        const PP = (0, AP.useRef)(null);
        return (0, AP.useEffect)((() => {
          const JP = PP.current,
            RP = () => {
              const {
                anywhere: PP,
                boxes: RP
              } = (0, lP.b)();
              JP.classList.toggle("SoundDirectionsHidden", PP), xP = JP.getBoundingClientRect(), LP = RP;
              for (const JP of zP) ZP(JP)
            };
          let AP = 0;
          const fP = () => {
            cancelAnimationFrame(AP), AP = requestAnimationFrame((() => {
              AP = requestAnimationFrame(RP)
            }))
          };
          RP(), pP = RP, window.addEventListener("resize", fP);
          const sP = (0, lP.h)(RP),
            SP = new ResizeObserver(RP);
          return SP.observe(JP), () => {
            SP.disconnect(), sP(), window.removeEventListener("resize", fP), cancelAnimationFrame(AP), pP = null, xP = null, LP = []
          }
        }), []), (0, AP.useEffect)((() => {
          const PP = (0, sP.g)("turnSoundCues", aP),
            JP = (0, GP.b)(TP);
          return () => {
            JP(), PP(), zP.forEach(DP), vP.clear()
          }
        }), []), (0, gP.jsx)("div", {
          ref: PP,
          className: "SoundDirections",
          children: zP.map(((PP, JP) => (0, gP.jsx)("div", {
            ref: JP => {
              PP.p_ = JP
            },
            className: "SoundCue SoundCueIdle"
          }, JP)))
        })
      })),
      iP = (0, AP.memo)((function() {
        const {
          clientEscMenuOptions: PP
        } = (0, fP.q)(["clientEscMenuOptions"]);
        return PP.showSoundDirections ? (0, gP.jsxs)(gP.Fragment, {
          children: [(0, gP.jsx)(YP, {}), (0, gP.jsx)(WP, {})]
        }) : null
      })),
      WP = (0, AP.memo)((function() {
        const [PP, JP] = (0, AP.useState)((() => {
          var PP;
          return null === (PP = wP.gameBridge.latest("localPlayerAlive")) || void 0 === PP || PP
        }));
        return (0, IP.e)("localPlayerAliveSet", JP), (0, lP.e)(!PP), null
      }))
  },
  40225: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP,
      e: () => GP,
      h: () => wP
    });
    var AP = RP(71);
    const fP = new Set,
      sP = new Set;

    function SP() {
      for (const PP of sP) PP()
    }

    function GP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, AP.useEffect)((() => PP ? function() {
        const PP = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return fP.add(PP), SP(), () => {
          fP.delete(PP) && SP()
        }
      }(JP) : void 0), [PP, JP]), (0, AP.useEffect)((() => {
        PP && SP()
      }), [PP, RP])
    }

    function lP() {
      const PP = [];
      for (const {
          element: RP
        }
        of fP) {
        var JP;
        if (null === RP) return {
          anywhere: !0,
          boxes: []
        };
        const AP = null === (JP = RP.current) || void 0 === JP ? void 0 : JP.getBoundingClientRect();
        AP && AP.width > 0 && PP.push(AP)
      }
      return {
        anywhere: !1,
        boxes: PP
      }
    }

    function wP(PP) {
      return sP.add(PP), () => {
        sP.delete(PP)
      }
    }
  },
  40203: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      h: () => SP,
      k: () => GP
    });
    let AP = !1;
    const fP = [];

    function sP() {
      return AP
    }

    function SP(PP) {
      if (AP === PP) return !1;
      AP = PP;
      for (const JP of fP) JP();
      return !0
    }

    function GP(PP) {
      fP.push(PP)
    }
  },
  45192: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      startPadGameplay: () => nP
    });
    RP(45090);
    var AP = RP(45095),
      fP = RP(3127),
      sP = RP(16),
      SP = RP(43137),
      GP = RP(3007),
      lP = RP(43158),
      wP = RP(23),
      IP = RP(3016),
      gP = RP(42360),
      jP = RP(11203),
      vP = RP(45103);
    const yP = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var zP = RP(45117),
      pP = RP(11181),
      xP = RP(43161);
    const LP = PP => PP.padSneakToggled || !!sP.e.get("clientEscMenuOptions").crouchIsToggle && PP.crouchToggled,
      HP = () => {
        const PP = (() => {
          const PP = (0, jP.d)();
          let JP = yP;
          const RP = new vP.d;
          let AP = !1,
            fP = 0;
          const sP = () => {
            const RP = performance.now(),
              sP = 0 === fP ? 0 : RP - fP;
            if (fP = RP, !AP) return PP.discardPending(), null;
            const SP = (0, vP.k)(JP, sP),
              GP = PP.drainLookDelta(),
              lP = (0, gP.i)();
            return {
              bK: (SP.bK + GP.bK) * lP,
              PB: (SP.PB + GP.PB) * lP
            }
          };
          return {
            update: (PP, fP, SP, GP) => {
              PP.camera.RJP !== sP && (PP.camera.RJP = sP), AP = !0, JP = (0, vP.m)(RP, fP, SP, GP, performance.now())
            },
            release: () => {
              AP = !1, JP = yP, RP.reset()
            },
            uninstall: PP => {
              PP.camera.RJP === sP && (PP.camera.RJP = null)
            }
          }
        })();
        return {
          update: (JP, RP, AP) => {
            PP.update((0, IP.h)(), JP, RP, AP)
          },
          release: PP.release,
          uninstall: () => {
            const JP = (0, IP.h)();
            JP && PP.uninstall(JP)
          }
        }
      };
    var ZP = RP(45110);
    RP(41596), RP(11071);
    RP(11091).c;
    const nP = () => {
      const PP = (0, ZP.d)((() => {
          const PP = {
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
            bodies: () => (0, SP.c)(),
            look: HP(),
            move: (JP, RP) => {
              const AP = (0, IP.h)(),
                fP = AP.pY.OsP();
              if (PP.x = JP.x, PP.y = JP.y, PP.magnitude = JP.magnitude, PP.headingOffset = JP.headingOffset, PP.jumpHeld = JP.jumpHeld, JP.jumpPressed && (PP.jumpPressedSinceTick = !0), PP.running = JP.running, PP.sprintHeld = JP.sprintHeld, RP) {
                const JP = (0, zP.i)({
                  ...RP,
                  descending: AP.pY.NfP(AP.gM).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!AP.HZ.canCrouch,
                  toggled: LP(fP)
                });
                PP.crouchHeld = JP.crouchHeld, fP.padSneakToggled = JP.toggled, fP.crouchToggled = !1, (0, pP.h)(JP.toggled)
              }
              fP.gamepad = PP
            },
            stopMoving: () => {
              var JP;
              Object.assign(PP, {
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
              const RP = null === (JP = (0, IP.h)()) || void 0 === JP ? void 0 : JP.pY.OsP();
              (null === RP || void 0 === RP ? void 0 : RP.gamepad) === PP && (RP.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: PP => {
              const JP = (0, IP.h)(),
                RP = null === JP || void 0 === JP ? void 0 : JP.pY.OsP();
              "touch" === PP ? ((0, pP.h)(!1), null !== RP && void 0 !== RP && RP.padSneakToggled && (RP.padSneakToggled = !1, RP.isTouchscreen && !RP.gamepad && JP.pY.JsP(JP.gM).setCrouching(!!JP.HZ.canCrouch && RP.touchCrouch))) : "gamepad" === PP && RP && (0, pP.h)(LP(RP))
            },
            hasPlayer: () => {
              var PP;
              return !(null === (PP = (0, IP.h)()) || void 0 === PP || !PP.gM)
            },
            isPlayerDead: () => {
              var PP;
              const JP = (0, IP.h)();
              return !1 === (null === (PP = JP.pY.DsP(JP.gM)) || void 0 === PP ? void 0 : PP.isAlive)
            },
            isReplayMode: () => {
              var PP, JP;
              return !(null === (PP = (0, IP.d)()) || void 0 === PP || null === (JP = PP.client) || void 0 === JP || !JP.isReplayMode())
            },
            isFreeCameraOn: () => {
              var PP, JP, RP;
              return !(null === (PP = (0, IP.d)()) || void 0 === PP || null === (JP = PP.client) || void 0 === JP || null === (RP = JP.freeCameraController) || void 0 === RP || !RP.isEnabled())
            },
            targetsBlock: () => !!(0, IP.h)().AfP,
            selectedSlotEmpty: () => {
              var PP;
              const JP = (0, IP.h)();
              return !(null !== (PP = JP.pY.AsP(JP.gM)) && void 0 !== PP && PP.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const PP = (0, IP.h)().HZ;
              return !!PP.creative && !!PP.canPickBlocks
            },
            zoomAllowed: () => !!(0, IP.h)().HZ.canUseZoomKey,
            scrollHotbar: PP => {
              wP.m.lg("ScrollInventorySlot", PP)
            },
            hasFullInventory: () => (0, lP.b)((0, IP.h)()),
            hasLobbyTab: () => (0, xP.d)((0, IP.h)().HZ),
            contextActionInputs: () => {
              var PP, JP, RP, AP;
              const fP = (0, IP.h)();
              return {
                holdingGun: !(null === (PP = fP.pY.TsP(fP.gM)) || void 0 === PP || null === (JP = PP.XT) || void 0 === JP || !JP.isGun()),
                customButtons: null !== (RP = fP.HZ.customButtons) && void 0 !== RP ? RP : null,
                touchscreenActionButton: null !== (AP = fP.HZ.touchscreenActionButton) && void 0 !== AP ? AP : null
              }
            },
            pressTouchButton: PP => {
              (0, GP.sendColyMessage)(fP._j, PP)
            }
          }
        })()),
        JP = (0, AP.d)(),
        RP = null,
        sP = null;
      return () => {
        PP(), JP(), null === RP || void 0 === RP || RP(), null === sP || void 0 === sP || sP()
      }
    }
  },
  40548: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP,
      d: () => fP,
      f: () => yP,
      j: () => vP,
      k: () => GP,
      l: () => pP,
      m: () => jP,
      o: () => wP,
      r: () => xP,
      t: () => IP,
      u: () => lP,
      y: () => gP
    });
    const AP = Math.PI / 2 - .001,
      fP = .0066 * Math.PI / 180,
      sP = 2 * Math.PI,
      SP = 1e-9;

    function GP(PP, JP) {
      JP.heading = PP.heading, JP.pitch = PP.pitch
    }

    function lP(PP, JP) {
      const RP = JP - PP;
      return RP - sP * Math.floor((RP + Math.PI) / sP)
    }

    function wP(PP, JP, RP) {
      return PP + lP(PP, JP) * RP
    }

    function IP(PP) {
      if (!Number.isFinite(PP)) return PP;
      const JP = PP - sP * Math.floor(PP / sP);
      return JP < sP ? JP : 0
    }

    function gP(PP, JP) {
      return PP + lP(PP, JP)
    }

    function jP(PP) {
      return PP < .5 ? 4 * PP * PP * PP : 1 - (-2 * PP + 2) ** 3 / 2
    }

    function vP(PP) {
      return Math.max(-AP, Math.min(AP, PP))
    }

    function yP(PP, JP, RP) {
      const AP = Math.cos(JP);
      return RP[0] = AP * Math.sin(PP), RP[1] = -Math.sin(JP), RP[2] = AP * Math.cos(PP), RP
    }

    function zP(PP, JP, RP, AP) {
      const fP = Math.sqrt(PP * PP + RP * RP);
      return fP < SP && Math.abs(JP) < SP || (fP >= SP && (AP.heading = Math.atan2(PP, RP)), AP.pitch = vP(Math.atan2(-JP, fP) + 0)), AP
    }

    function pP(PP, JP) {
      return zP(PP[0], PP[1], PP[2], JP)
    }

    function xP(PP, JP, RP) {
      return zP(JP[0] - PP[0], JP[1] - PP[1], JP[2] - PP[2], RP)
    }
  },
  40194: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(445),
      fP = RP(16),
      sP = RP(40203),
      SP = RP(1993),
      GP = RP(2378);

    function lP(PP, JP) {
      var RP, lP, wP;
      if (!fP.e.get("isKeydownEnabled") || PP.repeat) return;
      const IP = PP.code;
      "Escape" === PP.key ? (0, SP.h)(PP) : null !== (RP = GP.s.OpenSettings) && void 0 !== RP && RP.includes(IP) ? (0, SP.E)(PP, AP.r.SETTINGS) : null !== (lP = GP.s.OpenCharacterCustomization) && void 0 !== lP && lP.includes(IP) ? (0, sP.d)() || (0, SP.E)(PP, AP.r.CUSTOMISATION, JP()) : null !== (wP = GP.s.ShowDebugOverlay) && void 0 !== wP && wP.includes(IP) && fP.e.set({
        showDebugOverlay: !fP.e.get("showDebugOverlay")
      })
    }
  },
  40686: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => vP,
      h: () => jP,
      l: () => IP,
      p: () => gP
    });
    const AP = "Plugin|SeasonPass|RewardsCredited",
      fP = 40;
    var sP = RP(11639),
      SP = RP(40695),
      GP = RP(4070),
      lP = RP(23);
    let wP = null;

    function IP(PP) {
      wP = PP
    }

    function gP() {
      const PP = wP;
      return wP = null, PP
    }

    function jP(PP) {
      return "refetchCode" === PP || "devDownloadJson" === PP || PP.startsWith("Plugin")
    }

    function vP(PP, JP) {
      if ("refetchCode" !== PP)
        if ("Plugin|WorldBuilder|WorldLinked" !== PP)
          if ("Plugin|MobAiPlugin|ShowPetUi" !== PP)
            if (PP !== SP.i)
              if (PP !== AP)
                if (PP !== sP.k) Promise.all([RP.e(135), RP.e(136), RP.e(131), RP.e(132), RP.e(280)]).then((() => RP(57548))).then((RP => {
                  let {
                    runClientGameMessage: AP
                  } = RP;
                  AP(PP, JP)
                })).catch((JP => {
                  console.error(`Game message ${PP} failed`, JP)
                }));
                else {
                  const AP = (0, sP.e)(JP);
                  if (null === AP) return;
                  RP.e(226).then((() => RP(11635))).then((PP => {
                    let {
                      openRankBenefitPopup: JP
                    } = PP;
                    JP(AP)
                  })).catch((JP => {
                    console.error(`Game message ${PP} failed`, JP)
                  }))
                }
      else {
        const AP = function(PP) {
          if (!Array.isArray(PP)) return null;
          const JP = PP.filter((PP => "string" === typeof(null === PP || void 0 === PP ? void 0 : PP.name) && "number" === typeof(null === PP || void 0 === PP ? void 0 : PP.amount))).slice(0, fP).map((PP => {
            let {
              name: JP,
              amount: RP
            } = PP;
            return {
              name: JP,
              amount: RP
            }
          }));
          return JP.length > 0 ? JP : null
        }(JP);
        if (null === AP) return;
        RP.e(664).then((() => RP(57544))).then((PP => {
          let {
            openSeasonPassRewardsCreditedPopup: JP
          } = PP;
          JP(AP)
        })).catch((JP => {
          console.error(`Game message ${PP} failed`, JP)
        }))
      } else(0, GP.d)() && Promise.all([RP.e(284), RP.e(346), RP.e(254)]).then((() => RP(45433))).then((PP => {
        let {
          achievementClientState: RP
        } = PP;
        RP.applyServerMessage(JP)
      })).catch((PP => {
        console.error("Achievements message failed", PP)
      }));
      else lP.m.lg("showPetUi", JP);
      else lP.m.lg("WorldLinkedSchematic", JP);
      else lP.m.lg("refetchCode")
    }
  },
  40695: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => AP,
      j: () => GP
    });
    const AP = "Plugin|Achievements",
      fP = 8,
      sP = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function SP(PP) {
      return "object" === typeof PP && null !== PP && !Array.isArray(PP)
    }

    function GP(PP) {
      return SP(PP) && sP.includes(PP.achKind) ? PP : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  11639: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      g: () => SP,
      k: () => AP
    });
    const AP = "Plugin|RankBenefits|Popup",
      fP = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      sP = 32,
      SP = 4e3,
      GP = 200;

    function lP(PP) {
      if ("object" !== typeof PP || null === PP) return null;
      const {
        benefit: JP,
        titleKey: RP,
        textKey: AP,
        params: SP,
        lapsed: lP,
        textKeyNoPurchase: wP,
        details: IP,
        noteKey: gP,
        onlyWhereSold: jP,
        limitLine: vP
      } = PP;
      if (yP = JP, !fP.includes(yP) || "string" !== typeof RP || "string" !== typeof AP || "boolean" !== typeof lP) return null;
      var yP;
      const zP = {};
      if ("object" === typeof SP && null !== SP)
        for (const [fP, sP] of Object.entries(SP)) "string" !== typeof sP && "number" !== typeof sP || (zP[fP] = sP);
      const pP = Array.isArray(IP) ? IP.filter((PP => "string" === typeof PP)).slice(0, sP) : [];
      return {
        benefit: JP,
        titleKey: RP,
        textKey: AP,
        params: zP,
        lapsed: lP,
        ..."string" === typeof wP ? {
          textKeyNoPurchase: wP
        } : {},
        ...pP.length > 0 ? {
          details: pP
        } : {},
        ..."string" === typeof gP ? {
          noteKey: gP
        } : {},
        ...!0 === jP ? {
          onlyWhereSold: jP
        } : {},
        ..."string" === typeof vP && "" !== vP ? {
          limitLine: vP.slice(0, GP)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);