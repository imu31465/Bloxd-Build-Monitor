export const id = 145;
export const ids = [145];
export const modules = {
  45388: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      startWasmPadGameplay: () => vt
    });
    ht(45391);
    var Lt = ht(45398),
      Rt = ht(45420),
      At = ht(2419),
      bt = ht(45426),
      Ut = ht(7145),
      Gt = ht(7131),
      et = ht(45428),
      kt = ht(40094),
      mt = ht(7153),
      Tt = ht(45479),
      Ot = ht(3918),
      rt = ht(11483),
      ft = ht(45406),
      Kt = ht(11461),
      it = ht(43441);
    const qt = tt => {
        const pt = mt.b.indexOf(tt);
        if (pt < 0) throw new Error(`No core action "${tt}"`);
        return pt
      },
      ot = qt("primary-fire"),
      It = qt("alt-fire"),
      Qt = qt("mid-fire"),
      Yt = qt("jump"),
      Bt = qt("ReloadGun"),
      Dt = qt("SwapCameraZoom"),
      Mt = qt("Zoom"),
      Ct = qt("TouchAction1"),
      jt = {
        SpecialAction1: qt("SpecialAction1"),
        SpecialAction2: qt("SpecialAction2")
      },
      lt = (tt, pt) => {
        (0, Ot.p)(Ut.N.PadAction, tt, 0, 0, (0, Ot.o)(pt, performance.now()))
      },
      Xt = tt => {
        lt(tt, bt.Hd.Down)
      },
      st = tt => {
        lt(tt, 0)
      },
      dt = tt => {
        Xt(tt), st(tt)
      },
      Wt = () => {
        const tt = (0, kt.k)();
        return null !== tt && void 0 !== tt && tt.isCoreRunning ? tt : null
      },
      ut = tt => bt.y.playerFlags(tt.api.apiView, 0),
      Pt = tt => null !== tt && bt.y.targetBlockId(tt.api.apiView, 0) !== bt.kd,
      gt = () => {
        const tt = (0, rt.b)(),
          pt = new ft.b;
        let ht = !1;
        const Lt = (tt, pt) => {
            (0, Ot.p)(Ut.N.PadLook, bt.Od.Rate, tt, pt, 0)
          },
          Rt = () => {
            ht = !1, pt.reset(), Lt(0, 0)
          };
        return {
          update: (Rt, At, Gt) => {
            ht || (tt.discardPending(), ht = !0);
            const et = (0, ft.o)(pt, Rt, At, Gt, performance.now());
            Lt(et.yawRadPerSec, et.pitchRadPerSec);
            const kt = tt.drainLookDelta();
            0 === kt.rV && 0 === kt.KV || (0, Ot.p)(Ut.N.PadLook, bt.Od.Gyro, kt.rV, kt.KV, 0)
          },
          release: Rt,
          uninstall: Rt
        }
      },
      Ft = () => {
        const tt = Wt();
        return null !== tt && 0 !== (ut(tt) & bt.Td.PadSneakToggled)
      },
      nt = () => {
        const tt = (tt => {
          const pt = tt => function() {
            return (0, Tt.e)(), tt(...arguments)
          };
          return {
            primaryFireDown: pt((tt => (lt(ot, bt.Hd.Down | (tt ? bt.Hd.Repeat : 0)), 0))),
            primaryFireUp: pt((() => {
              st(ot)
            })),
            altFireDown: pt((() => (Xt(It), 0))),
            altFireUp: pt((() => {
              st(It)
            })),
            jumpDown: pt((() => {
              dt(Yt)
            })),
            specialActionDown: pt((tt => {
              Xt(jt[tt])
            })),
            specialActionUp: pt((tt => {
              st(jt[tt])
            })),
            reloadGun: pt((() => {
              dt(Bt)
            })),
            dropItem: pt((tt => {
              lt(bt.Jd.Drop, bt.Hd.Down | (tt ? bt.Hd.Stack : 0))
            })),
            swapCameraZoom: pt((() => {
              dt(Dt)
            })),
            zoom: pt((tt => {
              tt ? Xt(Mt) : st(Mt)
            })),
            pickBlock: pt((() => (dt(Qt), Pt(tt()))))
          }
        })(Wt);
        let pt = !1,
          ht = null;
        const Lt = () => {
          var tt;
          null === (tt = ht) || void 0 === tt || tt(), ht = null
        };
        return {
          bodies: () => tt,
          look: gt(),
          move: (tt, ht) => {
            var Rt;
            Lt();
            const {
              bits: At,
              flips: Ut
            } = (tt => {
              if (null === tt) return {
                bits: bt.Kd.Peek,
                flips: 0
              };
              const pt = tt.sneakHeld ? bt.Kd.SneakHeld : 0;
              return "hold" === tt.mode ? {
                bits: pt | bt.Kd.SneakHoldMode,
                flips: tt.sneakTogglePressed ? 1 : 0
              } : {
                bits: pt,
                flips: tt.sneakPressed || tt.sneakTogglePressed ? 1 : 0
              }
            })(ht);
            null !== (Rt = Wt()) && void 0 !== Rt && Rt.padMove(tt.x, tt.y, tt.magnitude, tt.headingOffset, (tt => bt.Kd.Active | (tt.jumpHeld ? bt.Kd.JumpHeld : 0) | (tt.jumpPressed ? bt.Kd.JumpPressed : 0) | (tt.running ? bt.Kd.Running : 0) | (tt.sprintHeld ? bt.Kd.SprintHeld : 0))(tt) | At, Ut) && (pt = !0), (0, Kt.d)(Ft())
          },
          stopMoving: () => {
            var tt;
            pt && (pt = !(null !== (tt = Wt()) && void 0 !== tt && tt.padMove(0, 0, 0, 0, 0, 0)), Lt(), ht = (0, Gt.y)((() => {
              Lt(), (0, Kt.d)(Ft())
            })))
          },
          uninstall: Lt,
          deviceChanged: tt => {
            var ht;
            "touch" === tt ? ((0, Kt.d)(!1), null !== (ht = Wt()) && void 0 !== ht && ht.padMove(0, 0, 0, 0, bt.Kd.EndToggle, 0) && (pt = !1)) : "gamepad" === tt && (0, Kt.d)(Ft())
          },
          hasPlayer: () => null !== Wt(),
          isPlayerDead: () => {
            var tt;
            return !1 === (null === (tt = Wt()) || void 0 === tt ? void 0 : tt.localPlayerAlive())
          },
          isReplayMode: () => {
            const tt = Wt();
            return null !== tt && 0 !== (ut(tt) & bt.Td.Replay)
          },
          isFreeCameraOn: () => {
            const tt = Wt();
            return null !== tt && 0 !== (ut(tt) & bt.Td.FreeCam)
          },
          targetsBlock: () => Pt(Wt()),
          selectedSlotEmpty: () => {
            var tt;
            return !(null !== (tt = Wt()) && void 0 !== tt && tt.items.held())
          },
          pickBlockAllowed: () => !!At.d.get("creative") && !!At.d.get("canPickBlocks"),
          zoomAllowed: () => !!At.d.get("canUseZoomKey"),
          scrollHotbar: tt => {
            lt(bt.Jd.Hotbar, bt.Hd.Down | (tt > 0 ? bt.Hd.Next : 0))
          },
          hasFullInventory: et.j,
          hasLobbyTab: () => (0, it.c)({
            lobbyLeaderboardInfo: At.d.get("lobbyLeaderboardInfo"),
            lobbyManage: At.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var tt, pt, ht, Lt;
            const Rt = Wt();
            return {
              holdingGun: !1 !== (null === Rt || void 0 === Rt ? void 0 : Rt.localPlayerAlive()) && "Gun" === (null === Rt || void 0 === Rt || null === (tt = Rt.items.held()) || void 0 === tt || null === (pt = tt.typeObj) || void 0 === pt ? void 0 : pt.type),
              customButtons: null !== (ht = At.d.get("customButtons")) && void 0 !== ht ? ht : null,
              touchscreenActionButton: null !== (Lt = At.d.get("touchscreenActionButton")) && void 0 !== Lt ? Lt : null
            }
          },
          pressTouchButton: tt => {
            tt ? Xt(Ct) : st(Ct)
          }
        }
      },
      vt = () => {
        const tt = (0, Rt.e)(nt()),
          pt = (0, Lt.c)(),
          ht = null;
        return () => {
          tt(), pt(), null === ht || void 0 === ht || ht()
        }
      }
  },
  45442: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      f: () => Gt,
      h: () => Ut
    });
    var Lt = ht(1479),
      Rt = ht(45426);
    const At = new TextDecoder,
      bt = new TextEncoder;

    function Ut(tt, pt) {
      const ht = tt.queries.entityName(pt);
      if (ht === Rt.Vc) return;
      const bt = tt.memoryData(tt.scratch(), 4 + ht, 4, "entity_name's answer");
      if (!bt) return;
      const Ut = bt.getUint32(0, !0),
        Gt = At.decode(new Uint8Array(bt.buffer, bt.byteOffset + 4, ht));
      return (0, Lt.b)(Gt, !1, Ut === Rt.ce ? null : Ut)
    }

    function Gt(tt, pt, ht) {
      const Lt = bt.encode(ht);
      if (Lt.length > Rt.Pb) return !1;
      const At = tt.memoryView(Uint8Array, tt.scratch(), Lt.length, "has_effect's name");
      return !!At && (At.set(Lt), 1 === tt.queries.hasEffect(pt, Lt.length))
    }

    function et(tt, pt, ht, Lt) {
      const bt = tt.queries.blockData(pt, ht, Lt);
      if (bt === Rt.Vc) return;
      const Ut = tt.memoryView(Uint8Array, tt.scratch(), bt, "block_data's answer");
      return Ut ? JSON.parse(At.decode(Ut)) : void 0
    }
  },
  12051: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => At
    });
    var Lt = ht(11984);
    const Rt = "Air",
      At = Object.freeze(new Lt.f(Rt, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41070: (tt, pt, ht) => {
    function Lt(tt) {
      return tt.includes("Leaf Bed")
    }

    function Rt(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !Lt(tt)
    }

    function At(tt) {
      return tt.includes(" Strongbed")
    }

    function bt(tt) {
      return Lt(tt) || Rt(tt) || At(tt)
    }
    ht.d(pt, {
      d: () => bt,
      h: () => Lt,
      i: () => At,
      j: () => Rt
    })
  },
  41068: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et
    });
    var Lt = ht(41070),
      Rt = ht(11932);
    const At = [],
      bt = [],
      Ut = [],
      Gt = [];
    for (const kt of Object.keys(Rt.l))(0, Lt.h)(kt) ? At.push(kt) : (0, Lt.j)(kt) && bt.push(kt), (0, Lt.i)(kt) && Ut.push(kt), (kt.includes(" Bed Head") || kt.includes(" Strongbed Head")) && Gt.push(kt);
    const et = {
      leafBeds: At,
      woolBeds: bt,
      strongBeds: Ut,
      beds: [...At, ...bt, ...Ut],
      bedHeads: Gt,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8831: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      e: () => Rt,
      g: () => Gt,
      h: () => At,
      l: () => et,
      o: () => Lt,
      r: () => Ut
    });
    let Lt = function(tt) {
        return tt[tt.DEFAULT = 0] = "DEFAULT", tt[tt.BOAT = 1] = "BOAT", tt[tt.GLIDER = 2] = "GLIDER", tt[tt.BALLOON = 3] = "BALLOON", tt[tt.SLEEPING = 4] = "SLEEPING", tt[tt.RIDING_MOB = 5] = "RIDING_MOB", tt[tt.CAR = 6] = "CAR", tt[tt.HOVERCRAFT = 7] = "HOVERCRAFT", tt
      }({}),
      Rt = function(tt) {
        return tt[tt.WOOD = 0] = "WOOD", tt[tt.OBSIDIAN = 1] = "OBSIDIAN", tt[tt.SPEED = 2] = "SPEED", tt
      }({}),
      At = function(tt) {
        return tt[tt.WOOD = 0] = "WOOD", tt[tt.IRON = 1] = "IRON", tt[tt.GOLD = 2] = "GOLD", tt[tt.DIAMOND = 3] = "DIAMOND", tt
      }({}),
      bt = function(tt) {
        return tt[tt.YELLOW = 0] = "YELLOW", tt[tt.WHITE = 1] = "WHITE", tt[tt.RED = 2] = "RED", tt[tt.PURPLE = 3] = "PURPLE", tt[tt.PINK = 4] = "PINK", tt[tt.ORANGE = 5] = "ORANGE", tt[tt.MAGENTA = 6] = "MAGENTA", tt[tt.LIME = 7] = "LIME", tt[tt.LIGHT_GRAY = 8] = "LIGHT_GRAY", tt[tt.LIGHT_BLUE = 9] = "LIGHT_BLUE", tt[tt.GREEN = 10] = "GREEN", tt[tt.GRAY = 11] = "GRAY", tt[tt.CYAN = 12] = "CYAN", tt[tt.BROWN = 13] = "BROWN", tt[tt.BLUE = 14] = "BLUE", tt[tt.BLACK = 15] = "BLACK", tt
      }({}),
      Ut = function(tt) {
        return tt[tt.ROTATION_1 = 0] = "ROTATION_1", tt[tt.ROTATION_2 = 1] = "ROTATION_2", tt[tt.ROTATION_3 = 2] = "ROTATION_3", tt[tt.ROTATION_4 = 3] = "ROTATION_4", tt
      }({}),
      Gt = function(tt) {
        return tt[tt.KART = 0] = "KART", tt[tt.OFF_ROADER = 1] = "OFF_ROADER", tt[tt.CAR = 2] = "CAR", tt[tt.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", tt[tt.ARMORED_CAR = 4] = "ARMORED_CAR", tt[tt.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", tt[tt.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", tt[tt.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", tt
      }({});
    Lt.DEFAULT, Lt.BOAT, Rt.SPEED, Lt.GLIDER, At.DIAMOND, Lt.BALLOON, bt.BLACK, Lt.SLEEPING, Ut.ROTATION_4, Lt.RIDING_MOB, Lt.CAR, Gt.MOONSTONE_MINING_DRILL, Lt.HOVERCRAFT;
    let et = function(tt) {
      return tt[tt.NORMAL = 0] = "NORMAL", tt[tt.GLIDING = 1] = "GLIDING", tt[tt.FLOATING = 2] = "FLOATING", tt
    }({})
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);