export const id = 145;
export const ids = [145];
export const modules = {
  45084: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      startWasmPadGameplay: () => qP
    });
    RP(45090);
    var AP = RP(45095),
      fP = RP(45110),
      sP = RP(2437),
      SP = RP(45122),
      GP = RP(6854),
      lP = RP(6833),
      wP = RP(45126),
      IP = RP(39781),
      gP = RP(6864),
      jP = RP(45190),
      vP = RP(3833),
      yP = RP(11203),
      zP = RP(45103),
      pP = RP(11181),
      xP = RP(43161);
    const LP = PP => {
        const JP = gP.b.indexOf(PP);
        if (JP < 0) throw new Error(`No core action "${PP}"`);
        return JP
      },
      HP = LP("primary-fire"),
      ZP = LP("alt-fire"),
      nP = LP("mid-fire"),
      DP = LP("jump"),
      TP = LP("ReloadGun"),
      hP = LP("SwapCameraZoom"),
      aP = LP("Zoom"),
      YP = LP("TouchAction1"),
      iP = {
        SpecialAction1: LP("SpecialAction1"),
        SpecialAction2: LP("SpecialAction2")
      },
      WP = (PP, JP) => {
        (0, vP.u)(GP.N.PadAction, PP, 0, 0, (0, vP.q)(JP, performance.now()))
      },
      mP = PP => {
        WP(PP, SP.qd.Down)
      },
      OP = PP => {
        WP(PP, 0)
      },
      rP = PP => {
        mP(PP), OP(PP)
      },
      XP = () => {
        const PP = (0, IP.h)();
        return null !== PP && void 0 !== PP && PP.isCoreRunning ? PP : null
      },
      oP = PP => SP.t.playerFlags(PP.api.apiView, 0),
      NP = PP => null !== PP && SP.t.targetBlockId(PP.api.apiView, 0) !== SP._c,
      cP = () => {
        const PP = (0, yP.d)(),
          JP = new zP.d;
        let RP = !1;
        const AP = (PP, JP) => {
            (0, vP.u)(GP.N.PadLook, SP.Ad.Rate, PP, JP, 0)
          },
          fP = () => {
            RP = !1, JP.reset(), AP(0, 0)
          };
        return {
          update: (fP, sP, lP) => {
            RP || (PP.discardPending(), RP = !0);
            const wP = (0, zP.m)(JP, fP, sP, lP, performance.now());
            AP(wP.yawRadPerSec, wP.pitchRadPerSec);
            const IP = PP.drainLookDelta();
            0 === IP.bK && 0 === IP.PB || (0, vP.u)(GP.N.PadLook, SP.Ad.Gyro, IP.bK, IP.PB, 0)
          },
          release: fP,
          uninstall: fP
        }
      },
      FP = () => {
        const PP = XP();
        return null !== PP && 0 !== (oP(PP) & SP.Gd.PadSneakToggled)
      },
      kP = () => {
        const PP = (PP => {
          const JP = PP => function() {
            return (0, jP.e)(), PP(...arguments)
          };
          return {
            primaryFireDown: JP((PP => (WP(HP, SP.qd.Down | (PP ? SP.qd.Repeat : 0)), 0))),
            primaryFireUp: JP((() => {
              OP(HP)
            })),
            altFireDown: JP((() => (mP(ZP), 0))),
            altFireUp: JP((() => {
              OP(ZP)
            })),
            jumpDown: JP((() => {
              rP(DP)
            })),
            specialActionDown: JP((PP => {
              mP(iP[PP])
            })),
            specialActionUp: JP((PP => {
              OP(iP[PP])
            })),
            reloadGun: JP((() => {
              rP(TP)
            })),
            dropItem: JP((PP => {
              WP(SP.ud.Drop, SP.qd.Down | (PP ? SP.qd.Stack : 0))
            })),
            swapCameraZoom: JP((() => {
              rP(hP)
            })),
            zoom: JP((PP => {
              PP ? mP(aP) : OP(aP)
            })),
            pickBlock: JP((() => (rP(nP), NP(PP()))))
          }
        })(XP);
        let JP = !1,
          RP = null;
        const AP = () => {
          var PP;
          null === (PP = RP) || void 0 === PP || PP(), RP = null
        };
        return {
          bodies: () => PP,
          look: cP(),
          move: (PP, RP) => {
            var fP;
            AP();
            const {
              bits: sP,
              flips: GP
            } = (PP => {
              if (null === PP) return {
                bits: SP.yd.Peek,
                flips: 0
              };
              const JP = PP.sneakHeld ? SP.yd.SneakHeld : 0;
              return "hold" === PP.mode ? {
                bits: JP | SP.yd.SneakHoldMode,
                flips: PP.sneakTogglePressed ? 1 : 0
              } : {
                bits: JP,
                flips: PP.sneakPressed || PP.sneakTogglePressed ? 1 : 0
              }
            })(RP);
            null !== (fP = XP()) && void 0 !== fP && fP.padMove(PP.x, PP.y, PP.magnitude, PP.headingOffset, (PP => SP.yd.Active | (PP.jumpHeld ? SP.yd.JumpHeld : 0) | (PP.jumpPressed ? SP.yd.JumpPressed : 0) | (PP.running ? SP.yd.Running : 0) | (PP.sprintHeld ? SP.yd.SprintHeld : 0))(PP) | sP, GP) && (JP = !0), (0, pP.h)(FP())
          },
          stopMoving: () => {
            var PP;
            JP && (JP = !(null !== (PP = XP()) && void 0 !== PP && PP.padMove(0, 0, 0, 0, 0, 0)), AP(), RP = (0, lP.u)((() => {
              AP(), (0, pP.h)(FP())
            })))
          },
          uninstall: AP,
          deviceChanged: PP => {
            var RP;
            "touch" === PP ? ((0, pP.h)(!1), null !== (RP = XP()) && void 0 !== RP && RP.padMove(0, 0, 0, 0, SP.yd.EndToggle, 0) && (JP = !1)) : "gamepad" === PP && (0, pP.h)(FP())
          },
          hasPlayer: () => null !== XP(),
          isPlayerDead: () => {
            var PP;
            return !1 === (null === (PP = XP()) || void 0 === PP ? void 0 : PP.localPlayerAlive())
          },
          isReplayMode: () => {
            const PP = XP();
            return null !== PP && 0 !== (oP(PP) & SP.Gd.Replay)
          },
          isFreeCameraOn: () => {
            const PP = XP();
            return null !== PP && 0 !== (oP(PP) & SP.Gd.FreeCam)
          },
          targetsBlock: () => NP(XP()),
          selectedSlotEmpty: () => {
            var PP;
            return !(null !== (PP = XP()) && void 0 !== PP && PP.items.held())
          },
          pickBlockAllowed: () => !!sP.b.get("creative") && !!sP.b.get("canPickBlocks"),
          zoomAllowed: () => !!sP.b.get("canUseZoomKey"),
          scrollHotbar: PP => {
            WP(SP.ud.Hotbar, SP.qd.Down | (PP > 0 ? SP.qd.Next : 0))
          },
          hasFullInventory: wP.j,
          hasLobbyTab: () => (0, xP.d)({
            lobbyLeaderboardInfo: sP.b.get("lobbyLeaderboardInfo"),
            lobbyManage: sP.b.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var PP, JP, RP, AP;
            const fP = XP();
            return {
              holdingGun: !1 !== (null === fP || void 0 === fP ? void 0 : fP.localPlayerAlive()) && "Gun" === (null === fP || void 0 === fP || null === (PP = fP.items.held()) || void 0 === PP || null === (JP = PP.typeObj) || void 0 === JP ? void 0 : JP.type),
              customButtons: null !== (RP = sP.b.get("customButtons")) && void 0 !== RP ? RP : null,
              touchscreenActionButton: null !== (AP = sP.b.get("touchscreenActionButton")) && void 0 !== AP ? AP : null
            }
          },
          pressTouchButton: PP => {
            PP ? mP(YP) : OP(YP)
          }
        }
      },
      qP = () => {
        const PP = (0, fP.d)(kP()),
          JP = (0, AP.d)(),
          RP = null;
        return () => {
          PP(), JP(), null === RP || void 0 === RP || RP()
        }
      }
  },
  45144: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP,
      h: () => lP,
      l: () => GP
    });
    var AP = RP(1509),
      fP = RP(45122);
    const sP = new TextDecoder,
      SP = new TextEncoder;

    function GP(PP, JP) {
      const RP = PP.queries.entityName(JP);
      if (RP === fP.Gc) return;
      const SP = PP.memoryData(PP.scratch(), 4 + RP, 4, "entity_name's answer");
      if (!SP) return;
      const GP = SP.getUint32(0, !0),
        lP = sP.decode(new Uint8Array(SP.buffer, SP.byteOffset + 4, RP));
      return (0, AP.c)(lP, !1, GP === fP.Sd ? null : GP)
    }

    function lP(PP, JP, RP) {
      const AP = SP.encode(RP);
      if (AP.length > fP.yb) return !1;
      const sP = PP.memoryView(Uint8Array, PP.scratch(), AP.length, "has_effect's name");
      return !!sP && (sP.set(AP), 1 === PP.queries.hasEffect(JP, AP.length))
    }

    function wP(PP, JP, RP, AP) {
      const SP = PP.queries.blockData(JP, RP, AP);
      if (SP === fP.Gc) return;
      const GP = PP.memoryView(Uint8Array, PP.scratch(), SP, "block_data's answer");
      return GP ? JSON.parse(sP.decode(GP)) : void 0
    }
  },
  11763: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => sP
    });
    var AP = RP(11693);
    const fP = "Air",
      sP = Object.freeze(new AP.f(fP, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40815: (PP, JP, RP) => {
    function AP(PP) {
      return PP.includes("Leaf Bed")
    }

    function fP(PP) {
      return / Bed(?: Head)?(?:\||$)/.test(PP) && !AP(PP)
    }

    function sP(PP) {
      return PP.includes(" Strongbed")
    }

    function SP(PP) {
      return AP(PP) || fP(PP) || sP(PP)
    }
    RP.d(JP, {
      d: () => SP,
      g: () => AP,
      h: () => sP,
      j: () => fP
    })
  },
  40810: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP
    });
    var AP = RP(40815),
      fP = RP(11649);
    const sP = [],
      SP = [],
      GP = [],
      lP = [];
    for (const IP of Object.keys(fP.k))(0, AP.g)(IP) ? sP.push(IP) : (0, AP.j)(IP) && SP.push(IP), (0, AP.h)(IP) && GP.push(IP), (IP.includes(" Bed Head") || IP.includes(" Strongbed Head")) && lP.push(IP);
    const wP = {
      leafBeds: sP,
      woolBeds: SP,
      strongBeds: GP,
      beds: [...sP, ...SP, ...GP],
      bedHeads: lP,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8524: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      h: () => fP,
      k: () => lP,
      l: () => sP,
      o: () => wP,
      s: () => AP,
      w: () => GP
    });
    let AP = function(PP) {
        return PP[PP.DEFAULT = 0] = "DEFAULT", PP[PP.BOAT = 1] = "BOAT", PP[PP.GLIDER = 2] = "GLIDER", PP[PP.BALLOON = 3] = "BALLOON", PP[PP.SLEEPING = 4] = "SLEEPING", PP[PP.RIDING_MOB = 5] = "RIDING_MOB", PP[PP.CAR = 6] = "CAR", PP[PP.HOVERCRAFT = 7] = "HOVERCRAFT", PP
      }({}),
      fP = function(PP) {
        return PP[PP.WOOD = 0] = "WOOD", PP[PP.OBSIDIAN = 1] = "OBSIDIAN", PP[PP.SPEED = 2] = "SPEED", PP
      }({}),
      sP = function(PP) {
        return PP[PP.WOOD = 0] = "WOOD", PP[PP.IRON = 1] = "IRON", PP[PP.GOLD = 2] = "GOLD", PP[PP.DIAMOND = 3] = "DIAMOND", PP
      }({}),
      SP = function(PP) {
        return PP[PP.YELLOW = 0] = "YELLOW", PP[PP.WHITE = 1] = "WHITE", PP[PP.RED = 2] = "RED", PP[PP.PURPLE = 3] = "PURPLE", PP[PP.PINK = 4] = "PINK", PP[PP.ORANGE = 5] = "ORANGE", PP[PP.MAGENTA = 6] = "MAGENTA", PP[PP.LIME = 7] = "LIME", PP[PP.LIGHT_GRAY = 8] = "LIGHT_GRAY", PP[PP.LIGHT_BLUE = 9] = "LIGHT_BLUE", PP[PP.GREEN = 10] = "GREEN", PP[PP.GRAY = 11] = "GRAY", PP[PP.CYAN = 12] = "CYAN", PP[PP.BROWN = 13] = "BROWN", PP[PP.BLUE = 14] = "BLUE", PP[PP.BLACK = 15] = "BLACK", PP
      }({}),
      GP = function(PP) {
        return PP[PP.ROTATION_1 = 0] = "ROTATION_1", PP[PP.ROTATION_2 = 1] = "ROTATION_2", PP[PP.ROTATION_3 = 2] = "ROTATION_3", PP[PP.ROTATION_4 = 3] = "ROTATION_4", PP
      }({}),
      lP = function(PP) {
        return PP[PP.KART = 0] = "KART", PP[PP.OFF_ROADER = 1] = "OFF_ROADER", PP[PP.CAR = 2] = "CAR", PP[PP.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", PP[PP.ARMORED_CAR = 4] = "ARMORED_CAR", PP[PP.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", PP[PP.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", PP[PP.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", PP
      }({});
    AP.DEFAULT, AP.BOAT, fP.SPEED, AP.GLIDER, sP.DIAMOND, AP.BALLOON, SP.BLACK, AP.SLEEPING, GP.ROTATION_4, AP.RIDING_MOB, AP.CAR, lP.MOONSTONE_MINING_DRILL, AP.HOVERCRAFT;
    let wP = function(PP) {
      return PP[PP.NORMAL = 0] = "NORMAL", PP[PP.GLIDING = 1] = "GLIDING", PP[PP.FLOATING = 2] = "FLOATING", PP
    }({})
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);