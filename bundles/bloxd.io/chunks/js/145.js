export const id = 145;
export const ids = [145];
export const modules = {
  45046: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      startWasmPadGameplay: () => Vs
    });
    Gs(45053);
    var us = Gs(45056),
      ns = Gs(45071),
      cs = Gs(2335),
      Es = Gs(45087),
      Ks = Gs(7080),
      bs = Gs(7058),
      os = Gs(45090),
      Zs = Gs(39956),
      Us = Gs(7089),
      Ps = Gs(45144),
      xs = Gs(3858),
      qs = Gs(11403),
      ks = Gs(45059),
      Qs = Gs(11383),
      Ms = Gs(43153);
    const ls = ss => {
        const ws = Us.b.indexOf(ss);
        if (ws < 0) throw new Error(`No core action "${ss}"`);
        return ws
      },
      Cs = ls("primary-fire"),
      ms = ls("alt-fire"),
      gs = ls("mid-fire"),
      rs = ls("jump"),
      Ds = ls("ReloadGun"),
      ys = ls("SwapCameraZoom"),
      Fs = ls("Zoom"),
      zs = ls("TouchAction1"),
      Os = {
        SpecialAction1: ls("SpecialAction1"),
        SpecialAction2: ls("SpecialAction2")
      },
      Is = (ss, ws) => {
        (0, xs.w)(Ks.N.PadAction, ss, 0, 0, (0, xs.v)(ws, performance.now()))
      },
      es = ss => {
        Is(ss, Es.rd.Down)
      },
      Bs = ss => {
        Is(ss, 0)
      },
      Hs = ss => {
        es(ss), Bs(ss)
      },
      Ts = () => {
        const ss = (0, Zs.h)();
        return null !== ss && void 0 !== ss && ss.isCoreRunning ? ss : null
      },
      hs = ss => Es.v.playerFlags(ss.api.apiView, 0),
      Ss = ss => null !== ss && Es.v.targetBlockId(ss.api.apiView, 0) !== Es.Sc,
      ts = () => {
        const ss = (0, qs.c)(),
          ws = new ks.c;
        let Gs = !1;
        const us = (ss, ws) => {
            (0, xs.w)(Ks.N.PadLook, Es.zd.Rate, ss, ws, 0)
          },
          ns = () => {
            Gs = !1, ws.reset(), us(0, 0)
          };
        return {
          update: (ns, cs, bs) => {
            Gs || (ss.discardPending(), Gs = !0);
            const os = (0, ks.m)(ws, ns, cs, bs, performance.now());
            us(os.yawRadPerSec, os.pitchRadPerSec);
            const Zs = ss.drainLookDelta();
            0 === Zs.qL && 0 === Zs.lL || (0, xs.w)(Ks.N.PadLook, Es.zd.Gyro, Zs.qL, Zs.lL, 0)
          },
          release: ns,
          uninstall: ns
        }
      },
      Rs = () => {
        const ss = Ts();
        return null !== ss && 0 !== (hs(ss) & Es.Dd.PadSneakToggled)
      },
      Ws = () => {
        const ss = (ss => {
          const ws = ss => function() {
            return (0, Ps.e)(), ss(...arguments)
          };
          return {
            primaryFireDown: ws((ss => (Is(Cs, Es.rd.Down | (ss ? Es.rd.Repeat : 0)), 0))),
            primaryFireUp: ws((() => {
              Bs(Cs)
            })),
            altFireDown: ws((() => (es(ms), 0))),
            altFireUp: ws((() => {
              Bs(ms)
            })),
            jumpDown: ws((() => {
              Hs(rs)
            })),
            specialActionDown: ws((ss => {
              es(Os[ss])
            })),
            specialActionUp: ws((ss => {
              Bs(Os[ss])
            })),
            reloadGun: ws((() => {
              Hs(Ds)
            })),
            dropItem: ws((ss => {
              Is(Es.sd.Drop, Es.rd.Down | (ss ? Es.rd.Stack : 0))
            })),
            swapCameraZoom: ws((() => {
              Hs(ys)
            })),
            zoom: ws((ss => {
              ss ? es(Fs) : Bs(Fs)
            })),
            pickBlock: ws((() => (Hs(gs), Ss(ss()))))
          }
        })(Ts);
        let ws = !1,
          Gs = null;
        const us = () => {
          var ss;
          null === (ss = Gs) || void 0 === ss || ss(), Gs = null
        };
        return {
          bodies: () => ss,
          look: ts(),
          move: (ss, Gs) => {
            var ns;
            us();
            const {
              bits: cs,
              flips: Ks
            } = (ss => {
              if (null === ss) return {
                bits: Es.vd.Peek,
                flips: 0
              };
              const ws = ss.sneakHeld ? Es.vd.SneakHeld : 0;
              return "hold" === ss.mode ? {
                bits: ws | Es.vd.SneakHoldMode,
                flips: ss.sneakTogglePressed ? 1 : 0
              } : {
                bits: ws,
                flips: ss.sneakPressed || ss.sneakTogglePressed ? 1 : 0
              }
            })(Gs);
            null !== (ns = Ts()) && void 0 !== ns && ns.padMove(ss.x, ss.y, ss.magnitude, ss.headingOffset, (ss => Es.vd.Active | (ss.jumpHeld ? Es.vd.JumpHeld : 0) | (ss.jumpPressed ? Es.vd.JumpPressed : 0) | (ss.running ? Es.vd.Running : 0) | (ss.sprintHeld ? Es.vd.SprintHeld : 0))(ss) | cs, Ks) && (ws = !0), (0, Qs.i)(Rs())
          },
          stopMoving: () => {
            var ss;
            ws && (ws = !(null !== (ss = Ts()) && void 0 !== ss && ss.padMove(0, 0, 0, 0, 0, 0)), us(), Gs = (0, bs.x)((() => {
              us(), (0, Qs.i)(Rs())
            })))
          },
          uninstall: us,
          deviceChanged: ss => {
            var Gs;
            "touch" === ss ? ((0, Qs.i)(!1), null !== (Gs = Ts()) && void 0 !== Gs && Gs.padMove(0, 0, 0, 0, Es.vd.EndToggle, 0) && (ws = !1)) : "gamepad" === ss && (0, Qs.i)(Rs())
          },
          hasPlayer: () => null !== Ts(),
          isPlayerDead: () => {
            var ss;
            return !1 === (null === (ss = Ts()) || void 0 === ss ? void 0 : ss.localPlayerAlive())
          },
          isReplayMode: () => {
            const ss = Ts();
            return null !== ss && 0 !== (hs(ss) & Es.Dd.Replay)
          },
          isFreeCameraOn: () => {
            const ss = Ts();
            return null !== ss && 0 !== (hs(ss) & Es.Dd.FreeCam)
          },
          targetsBlock: () => Ss(Ts()),
          selectedSlotEmpty: () => {
            var ss;
            return !(null !== (ss = Ts()) && void 0 !== ss && ss.items.held())
          },
          pickBlockAllowed: () => !!cs.e.get("creative") && !!cs.e.get("canPickBlocks"),
          zoomAllowed: () => !!cs.e.get("canUseZoomKey"),
          scrollHotbar: ss => {
            Is(Es.sd.Hotbar, Es.rd.Down | (ss > 0 ? Es.rd.Next : 0))
          },
          hasFullInventory: os.j,
          hasLobbyTab: () => (0, Ms.c)({
            lobbyLeaderboardInfo: cs.e.get("lobbyLeaderboardInfo"),
            lobbyManage: cs.e.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var ss, ws, Gs, us;
            const ns = Ts();
            return {
              holdingGun: !1 !== (null === ns || void 0 === ns ? void 0 : ns.localPlayerAlive()) && "Gun" === (null === ns || void 0 === ns || null === (ss = ns.items.held()) || void 0 === ss || null === (ws = ss.typeObj) || void 0 === ws ? void 0 : ws.type),
              customButtons: null !== (Gs = cs.e.get("customButtons")) && void 0 !== Gs ? Gs : null,
              touchscreenActionButton: null !== (us = cs.e.get("touchscreenActionButton")) && void 0 !== us ? us : null
            }
          },
          pressTouchButton: ss => {
            ss ? es(zs) : Bs(zs)
          }
        }
      },
      Vs = () => {
        const ss = (0, ns.d)(Ws()),
          ws = (0, us.d)(),
          Gs = null;
        return () => {
          ss(), ws(), null === Gs || void 0 === Gs || Gs()
        }
      }
  },
  45104: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      f: () => bs,
      g: () => Ks
    });
    var us = Gs(1454),
      ns = Gs(45087);
    const cs = new TextDecoder,
      Es = new TextEncoder;

    function Ks(ss, ws) {
      const Gs = ss.queries.entityName(ws);
      if (Gs === ns.Dc) return;
      const Es = ss.memoryData(ss.scratch(), 4 + Gs, 4, "entity_name's answer");
      if (!Es) return;
      const Ks = Es.getUint32(0, !0),
        bs = cs.decode(new Uint8Array(Es.buffer, Es.byteOffset + 4, Gs));
      return (0, us.c)(bs, !1, Ks === ns.Ud ? null : Ks)
    }

    function bs(ss, ws, Gs) {
      const us = Es.encode(Gs);
      if (us.length > ns.Eb) return !1;
      const cs = ss.memoryView(Uint8Array, ss.scratch(), us.length, "has_effect's name");
      return !!cs && (cs.set(us), 1 === ss.queries.hasEffect(ws, us.length))
    }

    function os(ss, ws, Gs, us) {
      const Es = ss.queries.blockData(ws, Gs, us);
      if (Es === ns.Dc) return;
      const Ks = ss.memoryView(Uint8Array, ss.scratch(), Es, "block_data's answer");
      return Ks ? JSON.parse(cs.decode(Ks)) : void 0
    }
  },
  11990: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      h: () => cs
    });
    var us = Gs(11912);
    const ns = "Air",
      cs = Object.freeze(new us.f(ns, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40936: (ss, ws, Gs) => {
    function us(ss) {
      return ss.includes("Leaf Bed")
    }

    function ns(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !us(ss)
    }

    function cs(ss) {
      return ss.includes(" Strongbed")
    }

    function Es(ss) {
      return us(ss) || ns(ss) || cs(ss)
    }
    Gs.d(ws, {
      e: () => Es,
      i: () => us,
      j: () => cs,
      k: () => ns
    })
  },
  40929: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os
    });
    var us = Gs(40936),
      ns = Gs(11861);
    const cs = [],
      Es = [],
      Ks = [],
      bs = [];
    for (const Zs of Object.keys(ns.n))(0, us.i)(Zs) ? cs.push(Zs) : (0, us.k)(Zs) && Es.push(Zs), (0, us.j)(Zs) && Ks.push(Zs), (Zs.includes(" Bed Head") || Zs.includes(" Strongbed Head")) && bs.push(Zs);
    const os = {
      leafBeds: cs,
      woolBeds: Es,
      strongBeds: Ks,
      beds: [...cs, ...Es, ...Ks],
      bedHeads: bs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8698: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      i: () => ns,
      m: () => bs,
      n: () => cs,
      o: () => os,
      r: () => us,
      s: () => Ks
    });
    let us = function(ss) {
        return ss[ss.DEFAULT = 0] = "DEFAULT", ss[ss.BOAT = 1] = "BOAT", ss[ss.GLIDER = 2] = "GLIDER", ss[ss.BALLOON = 3] = "BALLOON", ss[ss.SLEEPING = 4] = "SLEEPING", ss[ss.RIDING_MOB = 5] = "RIDING_MOB", ss[ss.CAR = 6] = "CAR", ss[ss.HOVERCRAFT = 7] = "HOVERCRAFT", ss
      }({}),
      ns = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.OBSIDIAN = 1] = "OBSIDIAN", ss[ss.SPEED = 2] = "SPEED", ss
      }({}),
      cs = function(ss) {
        return ss[ss.WOOD = 0] = "WOOD", ss[ss.IRON = 1] = "IRON", ss[ss.GOLD = 2] = "GOLD", ss[ss.DIAMOND = 3] = "DIAMOND", ss
      }({}),
      Es = function(ss) {
        return ss[ss.YELLOW = 0] = "YELLOW", ss[ss.WHITE = 1] = "WHITE", ss[ss.RED = 2] = "RED", ss[ss.PURPLE = 3] = "PURPLE", ss[ss.PINK = 4] = "PINK", ss[ss.ORANGE = 5] = "ORANGE", ss[ss.MAGENTA = 6] = "MAGENTA", ss[ss.LIME = 7] = "LIME", ss[ss.LIGHT_GRAY = 8] = "LIGHT_GRAY", ss[ss.LIGHT_BLUE = 9] = "LIGHT_BLUE", ss[ss.GREEN = 10] = "GREEN", ss[ss.GRAY = 11] = "GRAY", ss[ss.CYAN = 12] = "CYAN", ss[ss.BROWN = 13] = "BROWN", ss[ss.BLUE = 14] = "BLUE", ss[ss.BLACK = 15] = "BLACK", ss
      }({}),
      Ks = function(ss) {
        return ss[ss.ROTATION_1 = 0] = "ROTATION_1", ss[ss.ROTATION_2 = 1] = "ROTATION_2", ss[ss.ROTATION_3 = 2] = "ROTATION_3", ss[ss.ROTATION_4 = 3] = "ROTATION_4", ss
      }({}),
      bs = function(ss) {
        return ss[ss.KART = 0] = "KART", ss[ss.OFF_ROADER = 1] = "OFF_ROADER", ss[ss.CAR = 2] = "CAR", ss[ss.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", ss[ss.ARMORED_CAR = 4] = "ARMORED_CAR", ss[ss.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", ss[ss.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", ss[ss.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", ss
      }({});
    us.DEFAULT, us.BOAT, ns.SPEED, us.GLIDER, cs.DIAMOND, us.BALLOON, Es.BLACK, us.SLEEPING, Ks.ROTATION_4, us.RIDING_MOB, us.CAR, bs.MOONSTONE_MINING_DRILL, us.HOVERCRAFT;
    let os = function(ss) {
      return ss[ss.NORMAL = 0] = "NORMAL", ss[ss.GLIDING = 1] = "GLIDING", ss[ss.FLOATING = 2] = "FLOATING", ss
    }({})
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);