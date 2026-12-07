export const id = 144;
export const ids = [144];
export const modules = {
  44730: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      startWasmPadGameplay: () => tb
    });
    Qb(44738);
    var Yb = Qb(44740),
      Vb = Qb(44754),
      Hb = Qb(2454),
      Sb = Qb(44771),
      rb = Qb(6817),
      fb = Qb(6805),
      mb = Qb(44780),
      Ab = Qb(39482),
      Fb = Qb(6830),
      wb = Qb(44832),
      Xb = Qb(3796),
      Gb = Qb(11034),
      Tb = Qb(44742),
      kb = Qb(11014),
      ib = Qb(42789);
    const ab = bb => {
        const Lb = Fb.d.indexOf(bb);
        if (Lb < 0) throw new Error(`No core action "${bb}"`);
        return Lb
      },
      lb = ab("primary-fire"),
      Nb = ab("alt-fire"),
      sb = ab("mid-fire"),
      xb = ab("jump"),
      zb = ab("ReloadGun"),
      Pb = ab("SwapCameraZoom"),
      gb = ab("Zoom"),
      Jb = ab("TouchAction1"),
      eb = {
        SpecialAction1: ab("SpecialAction1"),
        SpecialAction2: ab("SpecialAction2")
      },
      Kb = (bb, Lb) => {
        (0, Xb.r)(rb.J.PadAction, bb, 0, 0, (0, Xb.n)(Lb, performance.now()))
      },
      pb = bb => {
        Kb(bb, Sb.Dd.Down)
      },
      Mb = bb => {
        Kb(bb, 0)
      },
      ob = bb => {
        pb(bb), Mb(bb)
      },
      jb = () => {
        const bb = (0, Ab.e)();
        return null !== bb && void 0 !== bb && bb.isCoreRunning ? bb : null
      },
      Ib = bb => Sb.s.playerFlags(bb.api.apiView, 0),
      Eb = bb => null !== bb && Sb.s.targetBlockId(bb.api.apiView, 0) !== Sb.md,
      Ob = () => {
        const bb = (0, Gb.c)(),
          Lb = new Tb.e;
        let Qb = !1;
        const Yb = (bb, Lb) => {
            (0, Xb.r)(rb.J.PadLook, Sb.Id.Rate, bb, Lb, 0)
          },
          Vb = () => {
            Qb = !1, Lb.reset(), Yb(0, 0)
          };
        return {
          update: (Vb, Hb, fb) => {
            Qb || (bb.discardPending(), Qb = !0);
            const mb = (0, Tb.p)(Lb, Vb, Hb, fb, performance.now());
            Yb(mb.yawRadPerSec, mb.pitchRadPerSec);
            const Ab = bb.drainLookDelta();
            0 === Ab.Qv && 0 === Ab.bR || (0, Xb.r)(rb.J.PadLook, Sb.Id.Gyro, Ab.Qv, Ab.bR, 0)
          },
          release: Vb,
          uninstall: Vb
        }
      },
      Bb = () => {
        const bb = jb();
        return null !== bb && 0 !== (Ib(bb) & Sb.Kd.PadSneakToggled)
      },
      hb = () => {
        const bb = (bb => {
          const Lb = bb => function() {
            return (0, wb.e)(), bb(...arguments)
          };
          return {
            primaryFireDown: Lb((bb => (Kb(lb, Sb.Dd.Down | (bb ? Sb.Dd.Repeat : 0)), 0))),
            primaryFireUp: Lb((() => {
              Mb(lb)
            })),
            altFireDown: Lb((() => (pb(Nb), 0))),
            altFireUp: Lb((() => {
              Mb(Nb)
            })),
            jumpDown: Lb((() => {
              ob(xb)
            })),
            specialActionDown: Lb((bb => {
              pb(eb[bb])
            })),
            specialActionUp: Lb((bb => {
              Mb(eb[bb])
            })),
            reloadGun: Lb((() => {
              ob(zb)
            })),
            dropItem: Lb((bb => {
              Kb(Sb.Gd.Drop, Sb.Dd.Down | (bb ? Sb.Dd.Stack : 0))
            })),
            swapCameraZoom: Lb((() => {
              ob(Pb)
            })),
            zoom: Lb((bb => {
              bb ? pb(gb) : Mb(gb)
            })),
            pickBlock: Lb((() => (ob(sb), Eb(bb()))))
          }
        })(jb);
        let Lb = !1,
          Qb = null;
        const Yb = () => {
          var bb;
          null === (bb = Qb) || void 0 === bb || bb(), Qb = null
        };
        return {
          bodies: () => bb,
          look: Ob(),
          move: (bb, Qb) => {
            var Vb;
            Yb();
            const {
              bits: Hb,
              flips: rb
            } = (bb => {
              if (null === bb) return {
                bits: Sb.Hd.Peek,
                flips: 0
              };
              const Lb = bb.sneakHeld ? Sb.Hd.SneakHeld : 0;
              return "hold" === bb.mode ? {
                bits: Lb | Sb.Hd.SneakHoldMode,
                flips: bb.sneakTogglePressed ? 1 : 0
              } : {
                bits: Lb,
                flips: bb.sneakPressed || bb.sneakTogglePressed ? 1 : 0
              }
            })(Qb);
            null !== (Vb = jb()) && void 0 !== Vb && Vb.padMove(bb.x, bb.y, bb.magnitude, bb.headingOffset, (bb => Sb.Hd.Active | (bb.jumpHeld ? Sb.Hd.JumpHeld : 0) | (bb.jumpPressed ? Sb.Hd.JumpPressed : 0) | (bb.running ? Sb.Hd.Running : 0) | (bb.sprintHeld ? Sb.Hd.SprintHeld : 0))(bb) | Hb, rb) && (Lb = !0), (0, kb.i)(Bb())
          },
          stopMoving: () => {
            var bb;
            Lb && (Lb = !(null !== (bb = jb()) && void 0 !== bb && bb.padMove(0, 0, 0, 0, 0, 0)), Yb(), Qb = (0, fb.w)((() => {
              Yb(), (0, kb.i)(Bb())
            })))
          },
          uninstall: Yb,
          deviceChanged: bb => {
            var Qb;
            "touch" === bb ? ((0, kb.i)(!1), null !== (Qb = jb()) && void 0 !== Qb && Qb.padMove(0, 0, 0, 0, Sb.Hd.EndToggle, 0) && (Lb = !1)) : "gamepad" === bb && (0, kb.i)(Bb())
          },
          hasPlayer: () => null !== jb(),
          isPlayerDead: () => {
            var bb;
            return !1 === (null === (bb = jb()) || void 0 === bb ? void 0 : bb.localPlayerAlive())
          },
          isReplayMode: () => {
            const bb = jb();
            return null !== bb && 0 !== (Ib(bb) & Sb.Kd.Replay)
          },
          isFreeCameraOn: () => {
            const bb = jb();
            return null !== bb && 0 !== (Ib(bb) & Sb.Kd.FreeCam)
          },
          targetsBlock: () => Eb(jb()),
          selectedSlotEmpty: () => {
            var bb;
            return !(null !== (bb = jb()) && void 0 !== bb && bb.items.zA())
          },
          pickBlockAllowed: () => !!Hb.b.get("creative") && !!Hb.b.get("canPickBlocks"),
          zoomAllowed: () => !!Hb.b.get("canUseZoomKey"),
          scrollHotbar: bb => {
            Kb(Sb.Gd.Hotbar, Sb.Dd.Down | (bb > 0 ? Sb.Dd.Next : 0))
          },
          hasFullInventory: mb.r,
          hasLobbyTab: () => (0, ib.d)({
            lobbyLeaderboardInfo: Hb.b.get("lobbyLeaderboardInfo"),
            lobbyManage: Hb.b.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var bb, Lb, Qb, Yb;
            const Vb = jb();
            return {
              holdingGun: !1 !== (null === Vb || void 0 === Vb ? void 0 : Vb.localPlayerAlive()) && "Gun" === (null === Vb || void 0 === Vb || null === (bb = Vb.items.zA()) || void 0 === bb || null === (Lb = bb.typeObj) || void 0 === Lb ? void 0 : Lb.type),
              customButtons: null !== (Qb = Hb.b.get("customButtons")) && void 0 !== Qb ? Qb : null,
              touchscreenActionButton: null !== (Yb = Hb.b.get("touchscreenActionButton")) && void 0 !== Yb ? Yb : null
            }
          },
          pressTouchButton: bb => {
            bb ? pb(Jb) : Mb(Jb)
          }
        }
      },
      tb = () => {
        const bb = (0, Vb.c)(hb()),
          Lb = (0, Yb.e)(),
          Qb = null;
        return () => {
          bb(), Lb(), null === Qb || void 0 === Qb || Qb()
        }
      }
  },
  44794: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb,
      f: () => fb,
      i: () => rb
    });
    var Yb = Qb(1534),
      Vb = Qb(44771);
    const Hb = new TextDecoder,
      Sb = new TextEncoder;

    function rb(bb, Lb) {
      const Qb = bb.queries.entityName(Lb);
      if (Qb === Vb.Uc) return;
      const Sb = bb.memoryData(bb.scratch(), 4 + Qb, 4, "entity_name's answer");
      if (!Sb) return;
      const rb = Sb.getUint32(0, !0),
        fb = Hb.decode(new Uint8Array(Sb.buffer, Sb.byteOffset + 4, Qb));
      return (0, Yb.d)(fb, !1, rb === Vb.Wd ? null : rb)
    }

    function fb(bb, Lb, Qb) {
      const Yb = Sb.encode(Qb);
      if (Yb.length > Vb.Fb) return !1;
      const Hb = bb.memoryView(Uint8Array, bb.scratch(), Yb.length, "has_effect's name");
      return !!Hb && (Hb.set(Yb), 1 === bb.queries.hasEffect(Lb, Yb.length))
    }

    function mb(bb, Lb, Qb, Yb) {
      const Sb = bb.queries.blockData(Lb, Qb, Yb);
      if (Sb === Vb.Uc) return;
      const rb = bb.memoryView(Uint8Array, bb.scratch(), Sb, "block_data's answer");
      return rb ? JSON.parse(Hb.decode(rb)) : void 0
    }
  },
  11602: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(11533);
    const Vb = "Air",
      Hb = Object.freeze(new Yb.d(Vb, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40465: (bb, Lb, Qb) => {
    function Yb(bb) {
      return bb.includes("Leaf Bed")
    }

    function Vb(bb) {
      return / Bed(?: Head)?(?:\||$)/.test(bb) && !Yb(bb)
    }

    function Hb(bb) {
      return bb.includes(" Strongbed")
    }

    function Sb(bb) {
      return Yb(bb) || Vb(bb) || Hb(bb)
    }
    Qb.d(Lb, {
      c: () => Sb,
      e: () => Yb,
      i: () => Hb,
      l: () => Vb
    })
  },
  40458: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb
    });
    var Yb = Qb(40465),
      Vb = Qb(11506);
    const Hb = [],
      Sb = [],
      rb = [],
      fb = [];
    for (const Ab of Object.keys(Vb.l))(0, Yb.e)(Ab) ? Hb.push(Ab) : (0, Yb.l)(Ab) && Sb.push(Ab), (0, Yb.i)(Ab) && rb.push(Ab), (Ab.includes(" Bed Head") || Ab.includes(" Strongbed Head")) && fb.push(Ab);
    const mb = {
      leafBeds: Hb,
      woolBeds: Sb,
      strongBeds: rb,
      beds: [...Hb, ...Sb, ...rb],
      bedHeads: fb,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8465: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      e: () => Vb,
      g: () => fb,
      h: () => Hb,
      l: () => mb,
      p: () => Yb,
      r: () => rb
    });
    let Yb = function(bb) {
        return bb[bb.DEFAULT = 0] = "DEFAULT", bb[bb.BOAT = 1] = "BOAT", bb[bb.GLIDER = 2] = "GLIDER", bb[bb.BALLOON = 3] = "BALLOON", bb[bb.SLEEPING = 4] = "SLEEPING", bb[bb.RIDING_MOB = 5] = "RIDING_MOB", bb[bb.CAR = 6] = "CAR", bb[bb.HOVERCRAFT = 7] = "HOVERCRAFT", bb
      }({}),
      Vb = function(bb) {
        return bb[bb.WOOD = 0] = "WOOD", bb[bb.OBSIDIAN = 1] = "OBSIDIAN", bb[bb.SPEED = 2] = "SPEED", bb
      }({}),
      Hb = function(bb) {
        return bb[bb.WOOD = 0] = "WOOD", bb[bb.IRON = 1] = "IRON", bb[bb.GOLD = 2] = "GOLD", bb[bb.DIAMOND = 3] = "DIAMOND", bb
      }({}),
      Sb = function(bb) {
        return bb[bb.YELLOW = 0] = "YELLOW", bb[bb.WHITE = 1] = "WHITE", bb[bb.RED = 2] = "RED", bb[bb.PURPLE = 3] = "PURPLE", bb[bb.PINK = 4] = "PINK", bb[bb.ORANGE = 5] = "ORANGE", bb[bb.MAGENTA = 6] = "MAGENTA", bb[bb.LIME = 7] = "LIME", bb[bb.LIGHT_GRAY = 8] = "LIGHT_GRAY", bb[bb.LIGHT_BLUE = 9] = "LIGHT_BLUE", bb[bb.GREEN = 10] = "GREEN", bb[bb.GRAY = 11] = "GRAY", bb[bb.CYAN = 12] = "CYAN", bb[bb.BROWN = 13] = "BROWN", bb[bb.BLUE = 14] = "BLUE", bb[bb.BLACK = 15] = "BLACK", bb
      }({}),
      rb = function(bb) {
        return bb[bb.ROTATION_1 = 0] = "ROTATION_1", bb[bb.ROTATION_2 = 1] = "ROTATION_2", bb[bb.ROTATION_3 = 2] = "ROTATION_3", bb[bb.ROTATION_4 = 3] = "ROTATION_4", bb
      }({}),
      fb = function(bb) {
        return bb[bb.KART = 0] = "KART", bb[bb.OFF_ROADER = 1] = "OFF_ROADER", bb[bb.CAR = 2] = "CAR", bb[bb.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", bb[bb.ARMORED_CAR = 4] = "ARMORED_CAR", bb[bb.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", bb[bb.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", bb[bb.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", bb
      }({});
    Yb.DEFAULT, Yb.BOAT, Vb.SPEED, Yb.GLIDER, Hb.DIAMOND, Yb.BALLOON, Sb.BLACK, Yb.SLEEPING, rb.ROTATION_4, Yb.RIDING_MOB, Yb.CAR, fb.MOONSTONE_MINING_DRILL, Yb.HOVERCRAFT;
    let mb = function(bb) {
      return bb[bb.NORMAL = 0] = "NORMAL", bb[bb.GLIDING = 1] = "GLIDING", bb[bb.FLOATING = 2] = "FLOATING", bb
    }({})
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);