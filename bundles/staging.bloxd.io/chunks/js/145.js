export const id = 145;
export const ids = [145];
export const modules = {
  44978: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      startWasmPadGameplay: () => Ie
    });
    je(44986);
    var le = je(44995),
      Me = je(45009),
      ae = je(2407),
      Re = je(45026),
      ne = je(6839),
      Ye = je(6823),
      re = je(45029),
      oe = je(39735),
      Ke = je(6849),
      ie = je(45105),
      Ae = je(3852),
      we = je(11182),
      fe = je(45003),
      Ne = je(11169),
      Pe = je(43116);
    const me = ee => {
        const Qe = Ke.b.indexOf(ee);
        if (Qe < 0) throw new Error(`No core action "${ee}"`);
        return Qe
      },
      pe = me("primary-fire"),
      ce = me("alt-fire"),
      ve = me("mid-fire"),
      Se = me("jump"),
      he = me("ReloadGun"),
      Ge = me("SwapCameraZoom"),
      Fe = me("Zoom"),
      ge = me("TouchAction1"),
      te = {
        SpecialAction1: me("SpecialAction1"),
        SpecialAction2: me("SpecialAction2")
      },
      Be = (ee, Qe) => {
        (0, Ae.v)(ne.F.PadAction, ee, 0, 0, (0, Ae.r)(Qe, performance.now()))
      },
      ze = ee => {
        Be(ee, Re.hd.Down)
      },
      Le = ee => {
        Be(ee, 0)
      },
      Te = ee => {
        ze(ee), Le(ee)
      },
      Ue = () => {
        const ee = (0, oe.k)();
        return null !== ee && void 0 !== ee && ee.isCoreRunning ? ee : null
      },
      qe = ee => Re.p.playerFlags(ee.api.apiView, 0),
      Je = ee => null !== ee && Re.p.targetBlockId(ee.api.apiView, 0) !== Re.Oc,
      We = () => {
        const ee = (0, we.b)(),
          Qe = new fe.d;
        let je = !1;
        const le = (ee, Qe) => {
            (0, Ae.v)(ne.F.PadLook, Re.rd.Rate, ee, Qe, 0)
          },
          Me = () => {
            je = !1, Qe.reset(), le(0, 0)
          };
        return {
          update: (Me, ae, Ye) => {
            je || (ee.discardPending(), je = !0);
            const re = (0, fe.o)(Qe, Me, ae, Ye, performance.now());
            le(re.yawRadPerSec, re.pitchRadPerSec);
            const oe = ee.drainLookDelta();
            0 === oe.WH && 0 === oe.IH || (0, Ae.v)(ne.F.PadLook, Re.rd.Gyro, oe.WH, oe.IH, 0)
          },
          release: Me,
          uninstall: Me
        }
      },
      Ce = () => {
        const ee = Ue();
        return null !== ee && 0 !== (qe(ee) & Re.vd.PadSneakToggled)
      },
      ye = () => {
        const ee = (ee => {
          const Qe = ee => function() {
            return (0, ie.c)(), ee(...arguments)
          };
          return {
            primaryFireDown: Qe((ee => (Be(pe, Re.hd.Down | (ee ? Re.hd.Repeat : 0)), 0))),
            primaryFireUp: Qe((() => {
              Le(pe)
            })),
            altFireDown: Qe((() => (ze(ce), 0))),
            altFireUp: Qe((() => {
              Le(ce)
            })),
            jumpDown: Qe((() => {
              Te(Se)
            })),
            specialActionDown: Qe((ee => {
              ze(te[ee])
            })),
            specialActionUp: Qe((ee => {
              Le(te[ee])
            })),
            reloadGun: Qe((() => {
              Te(he)
            })),
            dropItem: Qe((ee => {
              Be(Re.ld.Drop, Re.hd.Down | (ee ? Re.hd.Stack : 0))
            })),
            swapCameraZoom: Qe((() => {
              Te(Ge)
            })),
            zoom: Qe((ee => {
              ee ? ze(Fe) : Le(Fe)
            })),
            pickBlock: Qe((() => (Te(ve), Je(ee()))))
          }
        })(Ue);
        let Qe = !1,
          je = null;
        const le = () => {
          var ee;
          null === (ee = je) || void 0 === ee || ee(), je = null
        };
        return {
          bodies: () => ee,
          look: We(),
          move: (ee, je) => {
            var Me;
            le();
            const {
              bits: ae,
              flips: ne
            } = (ee => {
              if (null === ee) return {
                bits: Re.pd.Peek,
                flips: 0
              };
              const Qe = ee.sneakHeld ? Re.pd.SneakHeld : 0;
              return "hold" === ee.mode ? {
                bits: Qe | Re.pd.SneakHoldMode,
                flips: ee.sneakTogglePressed ? 1 : 0
              } : {
                bits: Qe,
                flips: ee.sneakPressed || ee.sneakTogglePressed ? 1 : 0
              }
            })(je);
            null !== (Me = Ue()) && void 0 !== Me && Me.padMove(ee.x, ee.y, ee.magnitude, ee.headingOffset, (ee => Re.pd.Active | (ee.jumpHeld ? Re.pd.JumpHeld : 0) | (ee.jumpPressed ? Re.pd.JumpPressed : 0) | (ee.running ? Re.pd.Running : 0) | (ee.sprintHeld ? Re.pd.SprintHeld : 0))(ee) | ae, ne) && (Qe = !0), (0, Ne.f)(Ce())
          },
          stopMoving: () => {
            var ee;
            Qe && (Qe = !(null !== (ee = Ue()) && void 0 !== ee && ee.padMove(0, 0, 0, 0, 0, 0)), le(), je = (0, Ye.B)((() => {
              le(), (0, Ne.f)(Ce())
            })))
          },
          uninstall: le,
          deviceChanged: ee => {
            var je;
            "touch" === ee ? ((0, Ne.f)(!1), null !== (je = Ue()) && void 0 !== je && je.padMove(0, 0, 0, 0, Re.pd.EndToggle, 0) && (Qe = !1)) : "gamepad" === ee && (0, Ne.f)(Ce())
          },
          hasPlayer: () => null !== Ue(),
          isPlayerDead: () => {
            var ee;
            return !1 === (null === (ee = Ue()) || void 0 === ee ? void 0 : ee.localPlayerAlive())
          },
          isReplayMode: () => {
            const ee = Ue();
            return null !== ee && 0 !== (qe(ee) & Re.vd.Replay)
          },
          isFreeCameraOn: () => {
            const ee = Ue();
            return null !== ee && 0 !== (qe(ee) & Re.vd.FreeCam)
          },
          targetsBlock: () => Je(Ue()),
          selectedSlotEmpty: () => {
            var ee;
            return !(null !== (ee = Ue()) && void 0 !== ee && ee.items.held())
          },
          pickBlockAllowed: () => !!ae.e.get("creative") && !!ae.e.get("canPickBlocks"),
          zoomAllowed: () => !!ae.e.get("canUseZoomKey"),
          scrollHotbar: ee => {
            Be(Re.ld.Hotbar, Re.hd.Down | (ee > 0 ? Re.hd.Next : 0))
          },
          hasFullInventory: re.m,
          hasLobbyTab: () => (0, Pe.d)({
            lobbyLeaderboardInfo: ae.e.get("lobbyLeaderboardInfo"),
            lobbyManage: ae.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ee, Qe, je, le;
            const Me = Ue();
            return {
              holdingGun: !1 !== (null === Me || void 0 === Me ? void 0 : Me.localPlayerAlive()) && "Gun" === (null === Me || void 0 === Me || null === (ee = Me.items.held()) || void 0 === ee || null === (Qe = ee.typeObj) || void 0 === Qe ? void 0 : Qe.type),
              customButtons: null !== (je = ae.e.get("customButtons")) && void 0 !== je ? je : null,
              touchscreenActionButton: null !== (le = ae.e.get("touchscreenActionButton")) && void 0 !== le ? le : null
            }
          },
          pressTouchButton: ee => {
            ee ? ze(ge) : Le(ge)
          }
        }
      },
      Ie = () => {
        const ee = (0, Me.b)(ye()),
          Qe = (0, le.b)(),
          je = null;
        return () => {
          ee(), Qe(), null === je || void 0 === je || je()
        }
      }
  },
  45049: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re,
      e: () => Ye,
      f: () => ne
    });
    var le = je(1491),
      Me = je(45026);
    const ae = new TextDecoder,
      Re = new TextEncoder;

    function ne(ee, Qe) {
      const je = ee.queries.entityName(Qe);
      if (je === Me.wc) return;
      const Re = ee.memoryData(ee.scratch(), 4 + je, 4, "entity_name's answer");
      if (!Re) return;
      const ne = Re.getUint32(0, !0),
        Ye = ae.decode(new Uint8Array(Re.buffer, Re.byteOffset + 4, je));
      return (0, le.e)(Ye, !1, ne === Me.Hd ? null : ne)
    }

    function Ye(ee, Qe, je) {
      const le = Re.encode(je);
      if (le.length > Me.Ab) return !1;
      const ae = ee.memoryView(Uint8Array, ee.scratch(), le.length, "has_effect's name");
      return !!ae && (ae.set(le), 1 === ee.queries.hasEffect(Qe, le.length))
    }

    function re(ee, Qe, je, le) {
      const Re = ee.queries.blockData(Qe, je, le);
      if (Re === Me.wc) return;
      const ne = ee.memoryView(Uint8Array, ee.scratch(), Re, "block_data's answer");
      return ne ? JSON.parse(ae.decode(ne)) : void 0
    }
  },
  11753: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      f: () => ae
    });
    var le = je(11682);
    const Me = "Air",
      ae = Object.freeze(new le.d(Me, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40737: (ee, Qe, je) => {
    function le(ee) {
      return ee.includes("Leaf Bed")
    }

    function Me(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !le(ee)
    }

    function ae(ee) {
      return ee.includes(" Strongbed")
    }

    function Re(ee) {
      return le(ee) || Me(ee) || ae(ee)
    }
    je.d(Qe, {
      d: () => Re,
      h: () => le,
      k: () => ae,
      o: () => Me
    })
  },
  40728: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(40737),
      Me = je(11649);
    const ae = [],
      Re = [],
      ne = [],
      Ye = [];
    for (const oe of Object.keys(Me.s))(0, le.h)(oe) ? ae.push(oe) : (0, le.o)(oe) && Re.push(oe), (0, le.k)(oe) && ne.push(oe), (oe.includes(" Bed Head") || oe.includes(" Strongbed Head")) && Ye.push(oe);
    const re = {
      leafBeds: ae,
      woolBeds: Re,
      strongBeds: ne,
      beds: [...ae, ...Re, ...ne],
      bedHeads: Ye,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8486: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      g: () => Me,
      h: () => Ye,
      j: () => ae,
      n: () => re,
      r: () => le,
      u: () => ne
    });
    let le = function(ee) {
        return ee[ee.DEFAULT = 0] = "DEFAULT", ee[ee.BOAT = 1] = "BOAT", ee[ee.GLIDER = 2] = "GLIDER", ee[ee.BALLOON = 3] = "BALLOON", ee[ee.SLEEPING = 4] = "SLEEPING", ee[ee.RIDING_MOB = 5] = "RIDING_MOB", ee[ee.CAR = 6] = "CAR", ee[ee.HOVERCRAFT = 7] = "HOVERCRAFT", ee
      }({}),
      Me = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.OBSIDIAN = 1] = "OBSIDIAN", ee[ee.SPEED = 2] = "SPEED", ee
      }({}),
      ae = function(ee) {
        return ee[ee.WOOD = 0] = "WOOD", ee[ee.IRON = 1] = "IRON", ee[ee.GOLD = 2] = "GOLD", ee[ee.DIAMOND = 3] = "DIAMOND", ee
      }({}),
      Re = function(ee) {
        return ee[ee.YELLOW = 0] = "YELLOW", ee[ee.WHITE = 1] = "WHITE", ee[ee.RED = 2] = "RED", ee[ee.PURPLE = 3] = "PURPLE", ee[ee.PINK = 4] = "PINK", ee[ee.ORANGE = 5] = "ORANGE", ee[ee.MAGENTA = 6] = "MAGENTA", ee[ee.LIME = 7] = "LIME", ee[ee.LIGHT_GRAY = 8] = "LIGHT_GRAY", ee[ee.LIGHT_BLUE = 9] = "LIGHT_BLUE", ee[ee.GREEN = 10] = "GREEN", ee[ee.GRAY = 11] = "GRAY", ee[ee.CYAN = 12] = "CYAN", ee[ee.BROWN = 13] = "BROWN", ee[ee.BLUE = 14] = "BLUE", ee[ee.BLACK = 15] = "BLACK", ee
      }({}),
      ne = function(ee) {
        return ee[ee.ROTATION_1 = 0] = "ROTATION_1", ee[ee.ROTATION_2 = 1] = "ROTATION_2", ee[ee.ROTATION_3 = 2] = "ROTATION_3", ee[ee.ROTATION_4 = 3] = "ROTATION_4", ee
      }({}),
      Ye = function(ee) {
        return ee[ee.KART = 0] = "KART", ee[ee.OFF_ROADER = 1] = "OFF_ROADER", ee[ee.CAR = 2] = "CAR", ee[ee.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ee[ee.ARMORED_CAR = 4] = "ARMORED_CAR", ee[ee.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ee[ee.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ee[ee.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ee
      }({});
    le.DEFAULT, le.BOAT, Me.SPEED, le.GLIDER, ae.DIAMOND, le.BALLOON, Re.BLACK, le.SLEEPING, ne.ROTATION_4, le.RIDING_MOB, le.CAR, Ye.MOONSTONE_MINING_DRILL, le.HOVERCRAFT;
    let re = function(ee) {
      return ee[ee.NORMAL = 0] = "NORMAL", ee[ee.GLIDING = 1] = "GLIDING", ee[ee.FLOATING = 2] = "FLOATING", ee
    }({})
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);