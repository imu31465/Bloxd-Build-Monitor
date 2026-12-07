export const id = 144;
export const ids = [144];
export const modules = {
  44632: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      startWasmPadGameplay: () => tx
    });
    gx(44640);
    var Zx = gx(44644),
      Px = gx(44662),
      Ux = gx(2431),
      bx = gx(44670),
      Fx = gx(6830),
      fx = gx(6814),
      zx = gx(44674),
      kx = gx(39550),
      sx = gx(6839),
      ax = gx(44731),
      wx = gx(3851),
      Nx = gx(11196),
      lx = gx(44653),
      Ix = gx(11182),
      cx = gx(42828);
    const vx = xx => {
        const px = sx.d.indexOf(xx);
        if (px < 0) throw new Error(`No core action "${xx}"`);
        return px
      },
      dx = vx("primary-fire"),
      Yx = vx("alt-fire"),
      qx = vx("mid-fire"),
      hx = vx("jump"),
      nx = vx("ReloadGun"),
      ox = vx("SwapCameraZoom"),
      Lx = vx("Zoom"),
      Tx = vx("TouchAction1"),
      Cx = {
        SpecialAction1: vx("SpecialAction1"),
        SpecialAction2: vx("SpecialAction2")
      },
      Hx = (xx, px) => {
        (0, wx.x)(Fx.J.PadAction, xx, 0, 0, (0, wx.t)(px, performance.now()))
      },
      Bx = xx => {
        Hx(xx, bx.bd.Down)
      },
      ex = xx => {
        Hx(xx, 0)
      },
      Xx = xx => {
        Bx(xx), ex(xx)
      },
      yx = () => {
        const xx = (0, kx.f)();
        return null !== xx && void 0 !== xx && xx.isCoreRunning ? xx : null
      },
      Dx = xx => bx.s.playerFlags(xx.api.apiView, 0),
      Jx = xx => null !== xx && bx.s.targetBlockId(xx.api.apiView, 0) !== bx.Gc,
      Qx = () => {
        const xx = (0, Nx.e)(),
          px = new lx.c;
        let gx = !1;
        const Zx = (xx, px) => {
            (0, wx.x)(Fx.J.PadLook, bx.hd.Rate, xx, px, 0)
          },
          Px = () => {
            gx = !1, px.reset(), Zx(0, 0)
          };
        return {
          update: (Px, Ux, fx) => {
            gx || (xx.discardPending(), gx = !0);
            const zx = (0, lx.q)(px, Px, Ux, fx, performance.now());
            Zx(zx.yawRadPerSec, zx.pitchRadPerSec);
            const kx = xx.drainLookDelta();
            0 === kx.dW && 0 === kx.DW || (0, wx.x)(Fx.J.PadLook, bx.hd.Gyro, kx.dW, kx.DW, 0)
          },
          release: Px,
          uninstall: Px
        }
      },
      Kx = () => {
        const xx = yx();
        return null !== xx && 0 !== (Dx(xx) & bx.kd.PadSneakToggled)
      },
      Wx = () => {
        const xx = (xx => {
          const px = xx => function() {
            return (0, ax.d)(), xx(...arguments)
          };
          return {
            primaryFireDown: px((xx => (Hx(dx, bx.bd.Down | (xx ? bx.bd.Repeat : 0)), 0))),
            primaryFireUp: px((() => {
              ex(dx)
            })),
            altFireDown: px((() => (Bx(Yx), 0))),
            altFireUp: px((() => {
              ex(Yx)
            })),
            jumpDown: px((() => {
              Xx(hx)
            })),
            specialActionDown: px((xx => {
              Bx(Cx[xx])
            })),
            specialActionUp: px((xx => {
              ex(Cx[xx])
            })),
            reloadGun: px((() => {
              Xx(nx)
            })),
            dropItem: px((xx => {
              Hx(bx.ed.Drop, bx.bd.Down | (xx ? bx.bd.Stack : 0))
            })),
            swapCameraZoom: px((() => {
              Xx(ox)
            })),
            zoom: px((xx => {
              xx ? Bx(Lx) : ex(Lx)
            })),
            pickBlock: px((() => (Xx(qx), Jx(xx()))))
          }
        })(yx);
        let px = !1,
          gx = null;
        const Zx = () => {
          var xx;
          null === (xx = gx) || void 0 === xx || xx(), gx = null
        };
        return {
          bodies: () => xx,
          look: Qx(),
          move: (xx, gx) => {
            var Px;
            Zx();
            const {
              bits: Ux,
              flips: Fx
            } = (xx => {
              if (null === xx) return {
                bits: bx.gd.Peek,
                flips: 0
              };
              const px = xx.sneakHeld ? bx.gd.SneakHeld : 0;
              return "hold" === xx.mode ? {
                bits: px | bx.gd.SneakHoldMode,
                flips: xx.sneakTogglePressed ? 1 : 0
              } : {
                bits: px,
                flips: xx.sneakPressed || xx.sneakTogglePressed ? 1 : 0
              }
            })(gx);
            null !== (Px = yx()) && void 0 !== Px && Px.padMove(xx.x, xx.y, xx.magnitude, xx.headingOffset, (xx => bx.gd.Active | (xx.jumpHeld ? bx.gd.JumpHeld : 0) | (xx.jumpPressed ? bx.gd.JumpPressed : 0) | (xx.running ? bx.gd.Running : 0) | (xx.sprintHeld ? bx.gd.SprintHeld : 0))(xx) | Ux, Fx) && (px = !0), (0, Ix.g)(Kx())
          },
          stopMoving: () => {
            var xx;
            px && (px = !(null !== (xx = yx()) && void 0 !== xx && xx.padMove(0, 0, 0, 0, 0, 0)), Zx(), gx = (0, fx.A)((() => {
              Zx(), (0, Ix.g)(Kx())
            })))
          },
          uninstall: Zx,
          deviceChanged: xx => {
            var gx;
            "touch" === xx ? ((0, Ix.g)(!1), null !== (gx = yx()) && void 0 !== gx && gx.padMove(0, 0, 0, 0, bx.gd.EndToggle, 0) && (px = !1)) : "gamepad" === xx && (0, Ix.g)(Kx())
          },
          hasPlayer: () => null !== yx(),
          isPlayerDead: () => {
            var xx;
            return !1 === (null === (xx = yx()) || void 0 === xx ? void 0 : xx.localPlayerAlive())
          },
          isReplayMode: () => {
            const xx = yx();
            return null !== xx && 0 !== (Dx(xx) & bx.kd.Replay)
          },
          isFreeCameraOn: () => {
            const xx = yx();
            return null !== xx && 0 !== (Dx(xx) & bx.kd.FreeCam)
          },
          targetsBlock: () => Jx(yx()),
          selectedSlotEmpty: () => {
            var xx;
            return !(null !== (xx = yx()) && void 0 !== xx && xx.items.vk())
          },
          pickBlockAllowed: () => !!Ux.d.get("creative") && !!Ux.d.get("canPickBlocks"),
          zoomAllowed: () => !!Ux.d.get("canUseZoomKey"),
          scrollHotbar: xx => {
            Hx(bx.ed.Hotbar, bx.bd.Down | (xx > 0 ? bx.bd.Next : 0))
          },
          hasFullInventory: zx.k,
          hasLobbyTab: () => (0, cx.e)({
            lobbyLeaderboardInfo: Ux.d.get("lobbyLeaderboardInfo"),
            lobbyManage: Ux.d.get("lobbyManage")
          }),
          contextActionInputs: () => {
            var xx, px, gx, Zx;
            const Px = yx();
            return {
              holdingGun: !1 !== (null === Px || void 0 === Px ? void 0 : Px.localPlayerAlive()) && "Gun" === (null === Px || void 0 === Px || null === (xx = Px.items.vk()) || void 0 === xx || null === (px = xx.typeObj) || void 0 === px ? void 0 : px.type),
              customButtons: null !== (gx = Ux.d.get("customButtons")) && void 0 !== gx ? gx : null,
              touchscreenActionButton: null !== (Zx = Ux.d.get("touchscreenActionButton")) && void 0 !== Zx ? Zx : null
            }
          },
          pressTouchButton: xx => {
            xx ? Bx(Tx) : ex(Tx)
          }
        }
      },
      tx = () => {
        const xx = (0, Px.d)(Wx()),
          px = (0, Zx.c)(),
          gx = null;
        return () => {
          xx(), px(), null === gx || void 0 === gx || gx()
        }
      }
  },
  44682: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx,
      d: () => fx,
      g: () => Fx
    });
    var Zx = gx(1498),
      Px = gx(44670);
    const Ux = new TextDecoder,
      bx = new TextEncoder;

    function Fx(xx, px) {
      const gx = xx.queries.entityName(px);
      if (gx === Px.oc) return;
      const bx = xx.memoryData(xx.scratch(), 4 + gx, 4, "entity_name's answer");
      if (!bx) return;
      const Fx = bx.getUint32(0, !0),
        fx = Ux.decode(new Uint8Array(bx.buffer, bx.byteOffset + 4, gx));
      return (0, Zx.b)(fx, !1, Fx === Px.Ad ? null : Fx)
    }

    function fx(xx, px, gx) {
      const Zx = bx.encode(gx);
      if (Zx.length > Px.rb) return !1;
      const Ux = xx.memoryView(Uint8Array, xx.scratch(), Zx.length, "has_effect's name");
      return !!Ux && (Ux.set(Zx), 1 === xx.queries.hasEffect(px, Zx.length))
    }

    function zx(xx, px, gx, Zx) {
      const bx = xx.queries.blockData(px, gx, Zx);
      if (bx === Px.oc) return;
      const Fx = xx.memoryView(Uint8Array, xx.scratch(), bx, "block_data's answer");
      return Fx ? JSON.parse(Ux.decode(Fx)) : void 0
    }
  },
  11772: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Ux
    });
    var Zx = gx(11705);
    const Px = "Air",
      Ux = Object.freeze(new Zx.e(Px, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40496: (xx, px, gx) => {
    function Zx(xx) {
      return xx.includes("Leaf Bed")
    }

    function Px(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !Zx(xx)
    }

    function Ux(xx) {
      return xx.includes(" Strongbed")
    }

    function bx(xx) {
      return Zx(xx) || Px(xx) || Ux(xx)
    }
    gx.d(px, {
      c: () => bx,
      g: () => Zx,
      j: () => Ux,
      m: () => Px
    })
  },
  40490: (xx, px, gx) => {
    gx.d(px, {
      d: () => zx
    });
    var Zx = gx(40496),
      Px = gx(11659);
    const Ux = [],
      bx = [],
      Fx = [],
      fx = [];
    for (const kx of Object.keys(Px.k))(0, Zx.g)(kx) ? Ux.push(kx) : (0, Zx.m)(kx) && bx.push(kx), (0, Zx.j)(kx) && Fx.push(kx), (kx.includes(" Bed Head") || kx.includes(" Strongbed Head")) && fx.push(kx);
    const zx = {
      leafBeds: Ux,
      woolBeds: bx,
      strongBeds: Fx,
      beds: [...Ux, ...bx, ...Fx],
      bedHeads: fx,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  8539: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      g: () => Px,
      j: () => fx,
      n: () => Ux,
      q: () => zx,
      s: () => Zx,
      t: () => Fx
    });
    let Zx = function(xx) {
        return xx[xx.DEFAULT = 0] = "DEFAULT", xx[xx.BOAT = 1] = "BOAT", xx[xx.GLIDER = 2] = "GLIDER", xx[xx.BALLOON = 3] = "BALLOON", xx[xx.SLEEPING = 4] = "SLEEPING", xx[xx.RIDING_MOB = 5] = "RIDING_MOB", xx[xx.CAR = 6] = "CAR", xx[xx.HOVERCRAFT = 7] = "HOVERCRAFT", xx
      }({}),
      Px = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.OBSIDIAN = 1] = "OBSIDIAN", xx[xx.SPEED = 2] = "SPEED", xx
      }({}),
      Ux = function(xx) {
        return xx[xx.WOOD = 0] = "WOOD", xx[xx.IRON = 1] = "IRON", xx[xx.GOLD = 2] = "GOLD", xx[xx.DIAMOND = 3] = "DIAMOND", xx
      }({}),
      bx = function(xx) {
        return xx[xx.YELLOW = 0] = "YELLOW", xx[xx.WHITE = 1] = "WHITE", xx[xx.RED = 2] = "RED", xx[xx.PURPLE = 3] = "PURPLE", xx[xx.PINK = 4] = "PINK", xx[xx.ORANGE = 5] = "ORANGE", xx[xx.MAGENTA = 6] = "MAGENTA", xx[xx.LIME = 7] = "LIME", xx[xx.LIGHT_GRAY = 8] = "LIGHT_GRAY", xx[xx.LIGHT_BLUE = 9] = "LIGHT_BLUE", xx[xx.GREEN = 10] = "GREEN", xx[xx.GRAY = 11] = "GRAY", xx[xx.CYAN = 12] = "CYAN", xx[xx.BROWN = 13] = "BROWN", xx[xx.BLUE = 14] = "BLUE", xx[xx.BLACK = 15] = "BLACK", xx
      }({}),
      Fx = function(xx) {
        return xx[xx.ROTATION_1 = 0] = "ROTATION_1", xx[xx.ROTATION_2 = 1] = "ROTATION_2", xx[xx.ROTATION_3 = 2] = "ROTATION_3", xx[xx.ROTATION_4 = 3] = "ROTATION_4", xx
      }({}),
      fx = function(xx) {
        return xx[xx.KART = 0] = "KART", xx[xx.OFF_ROADER = 1] = "OFF_ROADER", xx[xx.CAR = 2] = "CAR", xx[xx.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", xx[xx.ARMORED_CAR = 4] = "ARMORED_CAR", xx[xx.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", xx[xx.DIAMOND_MINING_DRILL = 6] = "DIAMOND_MINING_DRILL", xx[xx.MOONSTONE_MINING_DRILL = 7] = "MOONSTONE_MINING_DRILL", xx
      }({});
    Zx.DEFAULT, Zx.BOAT, Px.SPEED, Zx.GLIDER, Ux.DIAMOND, Zx.BALLOON, bx.BLACK, Zx.SLEEPING, Fx.ROTATION_4, Zx.RIDING_MOB, Zx.CAR, fx.MOONSTONE_MINING_DRILL, Zx.HOVERCRAFT;
    let zx = function(xx) {
      return xx[xx.NORMAL = 0] = "NORMAL", xx[xx.GLIDING = 1] = "GLIDING", xx[xx.FLOATING = 2] = "FLOATING", xx
    }({})
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);