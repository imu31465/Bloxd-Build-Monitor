export const id = 145;
export const ids = [145];
export const modules = {
  45291: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      startWasmPadGameplay: () => SN
    });
    eN(45293);
    var tN = eN(45301),
      ON = eN(45318),
      VN = eN(2468),
      uN = eN(45324),
      KN = eN(7217),
      HN = eN(7204),
      FN = eN(45331),
      fN = eN(40084),
      rN = eN(7226),
      dN = eN(45399),
      LN = eN(3976),
      BN = eN(11674),
      jN = eN(45307),
      TN = eN(11655),
      hN = eN(43449);
    const RN = NN => {
        const nN = rN.e.indexOf(NN);
        if (nN < 0) throw new Error(`No core action "${NN}"`);
        return nN
      },
      XN = RN("primary-fire"),
      YN = RN("alt-fire"),
      gN = RN("mid-fire"),
      JN = RN("jump"),
      iN = RN("ReloadGun"),
      wN = RN("SwapCameraZoom"),
      ZN = RN("Zoom"),
      bN = RN("TouchAction1"),
      GN = {
        SpecialAction1: RN("SpecialAction1"),
        SpecialAction2: RN("SpecialAction2")
      },
      sN = (NN, nN) => {
        (0, LN.u)(KN.I.PadAction, NN, 0, 0, (0, LN.t)(nN, performance.now()))
      },
      cN = NN => {
        sN(NN, uN.Ed.Down)
      },
      oN = NN => {
        sN(NN, 0)
      },
      yN = NN => {
        cN(NN), oN(NN)
      },
      CN = () => {
        const NN = (0, fN.i)();
        return null !== NN && void 0 !== NN && NN.isCoreRunning ? NN : null
      },
      MN = NN => uN.v.playerFlags(NN.api.apiView, 0),
      DN = NN => null !== NN && uN.v.targetBlockId(NN.api.apiView, 0) !== uN.hd,
      pN = () => {
        const NN = (0, BN.c)(),
          nN = new jN.b;
        let eN = !1;
        const tN = (NN, nN) => {
            (0, LN.u)(KN.I.PadLook, uN.Od.Rate, NN, nN, 0)
          },
          ON = () => {
            eN = !1, nN.reset(), tN(0, 0)
          };
        return {
          update: (ON, VN, HN) => {
            eN || (NN.discardPending(), eN = !0);
            const FN = (0, jN.m)(nN, ON, VN, HN, performance.now());
            tN(FN.yawRadPerSec, FN.pitchRadPerSec);
            const fN = NN.drainLookDelta();
            0 === fN.vx && 0 === fN.Ix || (0, LN.u)(KN.I.PadLook, uN.Od.Gyro, fN.vx, fN.Ix, 0)
          },
          release: ON,
          uninstall: ON
        }
      },
      vN = () => {
        const NN = CN();
        return null !== NN && 0 !== (MN(NN) & uN.Td.PadSneakToggled)
      },
      IN = () => {
        const NN = (NN => {
          const nN = NN => function() {
            return (0, dN.d)(), NN(...arguments)
          };
          return {
            primaryFireDown: nN((NN => (sN(XN, uN.Ed.Down | (NN ? uN.Ed.Repeat : 0)), 0))),
            primaryFireUp: nN((() => {
              oN(XN)
            })),
            altFireDown: nN((() => (cN(YN), 0))),
            altFireUp: nN((() => {
              oN(YN)
            })),
            jumpDown: nN((() => {
              yN(JN)
            })),
            specialActionDown: nN((NN => {
              cN(GN[NN])
            })),
            specialActionUp: nN((NN => {
              oN(GN[NN])
            })),
            reloadGun: nN((() => {
              yN(iN)
            })),
            dropItem: nN((NN => {
              sN(uN.Hd.Drop, uN.Ed.Down | (NN ? uN.Ed.Stack : 0))
            })),
            swapCameraZoom: nN((() => {
              yN(wN)
            })),
            zoom: nN((NN => {
              NN ? cN(ZN) : oN(ZN)
            })),
            pickBlock: nN((() => (yN(gN), DN(NN()))))
          }
        })(CN);
        let nN = !1,
          eN = null;
        const tN = () => {
          var NN;
          null === (NN = eN) || void 0 === NN || NN(), eN = null
        };
        return {
          bodies: () => NN,
          look: pN(),
          move: (NN, eN) => {
            var ON;
            tN();
            const {
              bits: VN,
              flips: KN
            } = (NN => {
              if (null === NN) return {
                bits: uN.Kd.Peek,
                flips: 0
              };
              const nN = NN.sneakHeld ? uN.Kd.SneakHeld : 0;
              return "hold" === NN.mode ? {
                bits: nN | uN.Kd.SneakHoldMode,
                flips: NN.sneakTogglePressed ? 1 : 0
              } : {
                bits: nN,
                flips: NN.sneakPressed || NN.sneakTogglePressed ? 1 : 0
              }
            })(eN);
            null !== (ON = CN()) && void 0 !== ON && ON.padMove(NN.x, NN.y, NN.magnitude, NN.headingOffset, (NN => uN.Kd.Active | (NN.jumpHeld ? uN.Kd.JumpHeld : 0) | (NN.jumpPressed ? uN.Kd.JumpPressed : 0) | (NN.running ? uN.Kd.Running : 0) | (NN.sprintHeld ? uN.Kd.SprintHeld : 0))(NN) | VN, KN) && (nN = !0), (0, TN.h)(vN())
          },
          stopMoving: () => {
            var NN;
            nN && (nN = !(null !== (NN = CN()) && void 0 !== NN && NN.padMove(0, 0, 0, 0, 0, 0)), tN(), eN = (0, HN.u)((() => {
              tN(), (0, TN.h)(vN())
            })))
          },
          uninstall: tN,
          deviceChanged: NN => {
            var eN;
            "touch" === NN ? ((0, TN.h)(!1), null !== (eN = CN()) && void 0 !== eN && eN.padMove(0, 0, 0, 0, uN.Kd.EndToggle, 0) && (nN = !1)) : "gamepad" === NN && (0, TN.h)(vN())
          },
          hasPlayer: () => null !== CN(),
          isPlayerDead: () => {
            var NN;
            return !1 === (null === (NN = CN()) || void 0 === NN ? void 0 : NN.localPlayerAlive())
          },
          isReplayMode: () => {
            const NN = CN();
            return null !== NN && 0 !== (MN(NN) & uN.Td.Replay)
          },
          isFreeCameraOn: () => {
            const NN = CN();
            return null !== NN && 0 !== (MN(NN) & uN.Td.FreeCam)
          },
          targetsBlock: () => DN(CN()),
          selectedSlotEmpty: () => {
            var NN;
            return !(null !== (NN = CN()) && void 0 !== NN && NN.items.held())
          },
          pickBlockAllowed: () => !!VN.e.get("creative") && !!VN.e.get("canPickBlocks"),
          zoomAllowed: () => !!VN.e.get("canUseZoomKey"),
          scrollHotbar: NN => {
            sN(uN.Hd.Hotbar, uN.Ed.Down | (NN > 0 ? uN.Ed.Next : 0))
          },
          hasFullInventory: FN.o,
          hasLobbyTab: () => (0, hN.d)({
            lobbyLeaderboardInfo: VN.e.get("lobbyLeaderboardInfo"),
            lobbyManage: VN.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var NN, nN, eN, tN;
            const ON = CN();
            return {
              holdingGun: !1 !== (null === ON || void 0 === ON ? void 0 : ON.localPlayerAlive()) && "Gun" === (null === ON || void 0 === ON || null === (NN = ON.items.held()) || void 0 === NN || null === (nN = NN.typeObj) || void 0 === nN ? void 0 : nN.type),
              customButtons: null !== (eN = VN.e.get("customButtons")) && void 0 !== eN ? eN : null,
              touchscreenActionButton: null !== (tN = VN.e.get("touchscreenActionButton")) && void 0 !== tN ? tN : null
            }
          },
          pressTouchButton: NN => {
            NN ? cN(bN) : oN(bN)
          }
        }
      },
      SN = () => {
        const NN = (0, ON.c)(IN()),
          nN = (0, tN.e)(),
          eN = null;
        return () => {
          NN(), nN(), null === eN || void 0 === eN || eN()
        }
      }
  },
  45351: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      f: () => HN,
      j: () => KN
    });
    var tN = eN(1496),
      ON = eN(45324);
    const VN = new TextDecoder,
      uN = new TextEncoder;

    function KN(NN, nN) {
      const eN = NN.queries.entityName(nN);
      if (eN === ON.Lc) return;
      const uN = NN.memoryData(NN.scratch(), 4 + eN, 4, "entity_name's answer");
      if (!uN) return;
      const KN = uN.getUint32(0, !0),
        HN = VN.decode(new Uint8Array(uN.buffer, uN.byteOffset + 4, eN));
      return (0, tN.b)(HN, !1, KN === ON.de ? null : KN)
    }

    function HN(NN, nN, eN) {
      const tN = uN.encode(eN);
      if (tN.length > ON.Fb) return !1;
      const VN = NN.memoryView(Uint8Array, NN.scratch(), tN.length, "has_effect's name");
      return !!VN && (VN.set(tN), 1 === NN.queries.hasEffect(nN, tN.length))
    }

    function FN(NN, nN, eN, tN) {
      const uN = NN.queries.blockData(nN, eN, tN);
      if (uN === ON.Lc) return;
      const KN = NN.memoryView(Uint8Array, NN.scratch(), uN, "block_data's answer");
      return KN ? JSON.parse(VN.decode(KN)) : void 0
    }
  },
  12255: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      h: () => VN
    });
    var tN = eN(12191);
    const ON = "Air",
      VN = Object.freeze(new tN.h(ON, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41098: (NN, nN, eN) => {
    function tN(NN) {
      return NN.includes("Leaf Bed")
    }

    function ON(NN) {
      return / Bed(?: Head)?(?:\||$)/.test(NN) && !tN(NN)
    }

    function VN(NN) {
      return NN.includes(" Strongbed")
    }

    function uN(NN) {
      return tN(NN) || ON(NN) || VN(NN)
    }
    eN.d(nN, {
      b: () => uN,
      c: () => tN,
      e: () => VN,
      i: () => ON
    })
  },
  41094: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN
    });
    var tN = eN(41098),
      ON = eN(12141);
    const VN = [],
      uN = [],
      KN = [],
      HN = [];
    for (const fN of Object.keys(ON.q))(0, tN.c)(fN) ? VN.push(fN) : (0, tN.i)(fN) && uN.push(fN), (0, tN.e)(fN) && KN.push(fN), (fN.includes(" Bed Head") || fN.includes(" Strongbed Head")) && HN.push(fN);
    const FN = {
      leafBeds: VN,
      woolBeds: uN,
      strongBeds: KN,
      beds: [...VN, ...uN, ...KN],
      bedHeads: HN,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8931: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      f: () => ON,
      h: () => HN,
      k: () => VN,
      m: () => FN,
      p: () => tN,
      r: () => KN
    });
    let tN = function(NN) {
        return NN[NN.DEFAULT = 0] = "DEFAULT", NN[NN.BOAT = 1] = "BOAT", NN[NN.GLIDER = 2] = "GLIDER", NN[NN.BALLOON = 3] = "BALLOON", NN[NN.SLEEPING = 4] = "SLEEPING", NN[NN.RIDING_MOB = 5] = "RIDING_MOB", NN[NN.CAR = 6] = "CAR", NN[NN.HOVERCRAFT = 7] = "HOVERCRAFT", NN
      }({}),
      ON = function(NN) {
        return NN[NN.WOOD = 0] = "WOOD", NN[NN.OBSIDIAN = 1] = "OBSIDIAN", NN[NN.SPEED = 2] = "SPEED", NN
      }({}),
      VN = function(NN) {
        return NN[NN.WOOD = 0] = "WOOD", NN[NN.IRON = 1] = "IRON", NN[NN.GOLD = 2] = "GOLD", NN[NN.DIAMOND = 3] = "DIAMOND", NN
      }({}),
      uN = function(NN) {
        return NN[NN.YELLOW = 0] = "YELLOW", NN[NN.WHITE = 1] = "WHITE", NN[NN.RED = 2] = "RED", NN[NN.PURPLE = 3] = "PURPLE", NN[NN.PINK = 4] = "PINK", NN[NN.ORANGE = 5] = "ORANGE", NN[NN.MAGENTA = 6] = "MAGENTA", NN[NN.LIME = 7] = "LIME", NN[NN.LIGHT_GRAY = 8] = "LIGHT_GRAY", NN[NN.LIGHT_BLUE = 9] = "LIGHT_BLUE", NN[NN.GREEN = 10] = "GREEN", NN[NN.GRAY = 11] = "GRAY", NN[NN.CYAN = 12] = "CYAN", NN[NN.BROWN = 13] = "BROWN", NN[NN.BLUE = 14] = "BLUE", NN[NN.BLACK = 15] = "BLACK", NN
      }({}),
      KN = function(NN) {
        return NN[NN.ROTATION_1 = 0] = "ROTATION_1", NN[NN.ROTATION_2 = 1] = "ROTATION_2", NN[NN.ROTATION_3 = 2] = "ROTATION_3", NN[NN.ROTATION_4 = 3] = "ROTATION_4", NN
      }({}),
      HN = function(NN) {
        return NN[NN.KART = 0] = "KART", NN[NN.OFF_ROADER = 1] = "OFF_ROADER", NN[NN.CAR = 2] = "CAR", NN[NN.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", NN[NN.ARMORED_CAR = 4] = "ARMORED_CAR", NN[NN.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", NN[NN.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", NN[NN.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", NN
      }({});
    tN.DEFAULT, tN.BOAT, ON.SPEED, tN.GLIDER, VN.DIAMOND, tN.BALLOON, uN.BLACK, tN.SLEEPING, KN.ROTATION_4, tN.RIDING_MOB, tN.CAR, HN.MOONSTONE_MINING_DRILL, tN.HOVERCRAFT;
    let FN = function(NN) {
      return NN[NN.NORMAL = 0] = "NORMAL", NN[NN.GLIDING = 1] = "GLIDING", NN[NN.FLOATING = 2] = "FLOATING", NN
    }({})
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);