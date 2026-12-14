export const id = 300;
export const ids = [300];
export const modules = {
  42956: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp,
      d: () => Tp
    });
    const Zp = "The world isn't loaded, so no blocks can be seen.",
      Tp = "The world isn't loaded, so nothing in it can be seen."
  },
  42897: (pp, op, gp) => {
    gp.d(op, {
      b: () => Cp,
      e: () => dp,
      g: () => rp,
      j: () => ip
    });
    var Zp = gp(20),
      Tp = gp(42906),
      zp = gp(40925),
      Op = gp(42912),
      Dp = gp(42892),
      ap = gp(42921),
      Bp = gp(42936);

    function Ip(pp) {
      var op, gp;
      const Zp = (0, zp.h)();
      return Zp ? null === (op = (0, Tp.b)(Zp.api, pp[0], pp[1], pp[2])) || void 0 === op || null === (gp = op.persisted) || void 0 === gp ? void 0 : gp.shared : void 0
    }

    function lp(pp) {
      return `${pp[0]},${pp[1]},${pp[2]}`
    }
    const bp = new Map;
    let jp = null,
      qp = 0;

    function Cp() {
      return qp
    }

    function ip(pp) {
      const op = null !== jp && jp.key === lp(pp.pos) ? jp.type : null;
      if (null === op) return pp;
      let gp = null;
      if ("Iron" === op) {
        const {
          cachedPasskey: op,
          ...Zp
        } = Up(pp.pos);
        gp = {
          Ga: null !== op && void 0 !== op ? op : [0, 0, 0, 0],
          ...Zp
        }
      }
      return {
        ...pp,
        type: op,
        ironChest: gp
      }
    }

    function Up(pp) {
      const op = Ip(pp),
        gp = null === op || void 0 === op ? void 0 : op.ownerDbId,
        Zp = function(pp) {
          var op;
          let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ip(pp);
          const Zp = lp(pp),
            Tp = bp.get(Zp);
          return Tp ? Tp.lastOpened < (null !== (op = null === gp || void 0 === gp ? void 0 : gp.passkeyLastUpdated) && void 0 !== op ? op : 0) ? (bp.delete(Zp), null) : [...Tp.Ga] : null
        }(pp, op);
      return void 0 === gp ? {
        cachedPasskey: Zp
      } : {
        ownerDbId: gp,
        cachedPasskey: Zp
      }
    }(0, Bp.l)(Op.d, (pp => {
      const op = (0, ap.f)(Op.d, pp);
      if (!(0, ap.e)(op) || op.yg) return;
      if (qp++, !op.vg || null === op.Fg) return void(jp = null);
      const gp = lp(op.Fg);
      jp = {
        key: gp,
        type: op.Rg
      }, null !== op.Ag && bp.set(gp, {
        Ga: [...op.Ag],
        lastOpened: Date.now()
      })
    })), (0, Bp.f)((() => {
      bp.clear(), jp = null, qp++
    })), (0, Bp.h)((() => {
      Zp.e.Zl("gameConnectionResumed"), null !== jp && (jp = null, qp++, Zp.e.Zl("chestToggleFromServer", !1, !0))
    }));
    const rp = {
        boardEditRequested: {
          watch: pp => (0, Zp.f)("EditBoard", (op => {
            let {
              pos: gp
            } = op;
            if (null === gp) return void pp(null);
            const Zp = (0, zp.h)(),
              Tp = (0, zp.t)();
            Zp && Tp && pp(Tp.readBoardToEdit(Zp.api, Zp.chunks, gp))
          }))
        },
        ironChestOpenRequested: {
          watch: pp => (0, Zp.f)("OpenIronChest", (op => {
            let {
              pos: gp
            } = op;
            pp(function(pp) {
              return {
                pos: pp,
                ...Up(pp)
              }
            }(gp))
          }))
        }
      },
      dp = {
        writeOnBoard(pp) {
          var op;
          let {
            pos: gp,
            text: Zp,
            nD: Tp,
            textSize: Op
          } = pp;
          null === (op = (0, zp.h)()) || void 0 === op || op.send(Dp.c.UpdateBoard, (0, Dp.$)({
            kD: gp,
            MD: Zp,
            nD: Tp,
            XD: Op
          }))
        },
        writeBook(pp) {
          var op;
          let {
            pages: gp,
            title: Zp,
            published: Tp
          } = pp;
          null === (op = (0, zp.h)()) || void 0 === op || op.send(Dp.c.UpdateBook, (0, Dp.ab)({
            oB: gp,
            gB: Zp,
            ZB: Tp
          }))
        },
        writeNameTag(pp) {
          var op;
          null === (op = (0, zp.h)()) || void 0 === op || op.send(Dp.c.UpdateNameTag, pp)
        },
        setCustomLobbyBlock(pp) {
          let {
            pos: op,
            blockName: gp
          } = pp;
          const Zp = (0, zp.t)(),
            Tp = (0, zp.h)();
          Zp && Tp && Tp.send(Dp.c.SetCustomLobbyBlock, (0, Dp.M)({
            SO: Zp.blockIdOf(gp),
            vO: op
          }))
        }
      }
  },
  42942: (pp, op, gp) => {
    gp.d(op, {
      d: () => lp,
      f: () => Op,
      j: () => Ip
    });
    var Zp = gp(42882),
      Tp = gp(7407),
      zp = gp(40925);

    function Op() {
      var pp;
      const op = null === (pp = (0, zp.h)()) || void 0 === pp ? void 0 : pp.api.localId;
      return void 0 === op || op === Zp.Sc ? null : String(op)
    }
    const Dp = new Set;
    let ap = null;

    function Bp() {
      const pp = (0, zp.h)();
      if (null === pp) return;
      let op = null;
      for (const Zp of Dp) try {
        Zp.follow(pp)
      } catch (gp) {
        op ??= {
          error: gp
        }
      }
      if (null !== op) throw op.error
    }

    function Ip(pp) {
      let op = null,
        gp = null,
        Zp = !1;
      const Op = {
        follow(Tp) {
          if (Zp || Tp === op) return;
          const zp = gp;
          if (op = Tp, gp = null, null === zp || void 0 === zp || zp(), Zp) return;
          const Op = pp(Tp);
          Zp ? Op() : gp = Op
        }
      };
      Dp.add(Op), ap ??= (0, Tp.v)(Bp);
      const Ip = () => {
          var pp;
          (Zp = !0, Dp.delete(Op), 0 === Dp.size) && (null === (pp = ap) || void 0 === pp || pp(), ap = null);
          const Tp = gp;
          op = null, gp = null, null === Tp || void 0 === Tp || Tp()
        },
        lp = (0, zp.h)();
      if (null !== lp) try {
        Op.follow(lp)
      } catch (bp) {
        throw Ip(), bp
      }
      return Ip
    }

    function lp(pp, op, gp) {
      return {
        current: () => {
          const gp = (0, zp.h)();
          return null === gp ? op : pp(gp)()
        },
        watch: op => Ip((Zp => {
          const Tp = pp(Zp);
          let zp = Tp();
          return op(zp), gp((() => {
            const pp = Tp();
            pp !== zp && (zp = pp, op(pp))
          }))
        }))
      }
    }
  },
  42940: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp
    });
    var Zp = gp(40925),
      Tp = gp(42942),
      zp = gp(42950);

    function Op() {
      var pp, op;
      return null !== (pp = null === (op = (0, Zp.h)()) || void 0 === op ? void 0 : op.itemBridgeSources) && void 0 !== pp ? pp : zp.e
    }

    function Dp(pp) {
      return {
        current: () => Op().states[pp].current(),
        watch: op => (0, Tp.j)((gp => {
          const Zp = gp.itemBridgeSources.states[pp];
          return op(Zp.current()), Zp.watch(op)
        }))
      }
    }

    function ap(pp) {
      return {
        watch: op => (0, Tp.j)((gp => gp.itemBridgeSources.events[pp].watch(op)))
      }
    }
    const Bp = {
      states: {
        inventory: Dp("inventory"),
        hotbar: Dp("hotbar"),
        crafting: Dp("crafting"),
        heldItemAim: Dp("heldItemAim")
      },
      events: {
        hotbarSlotRequested: ap("hotbarSlotRequested"),
        hotbarScrolled: ap("hotbarScrolled"),
        numberKeyPressed: ap("numberKeyPressed"),
        inventoryDropRequested: ap("inventoryDropRequested"),
        chestToggled: ap("chestToggled"),
        chestRefreshed: ap("chestRefreshed"),
        inventorySynced: ap("inventorySynced"),
        enchantingTableOpened: ap("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: pp => Op().commands.selectHotbarSlot(pp),
        removeInventoryItem: pp => Op().commands.removeInventoryItem(pp),
        swapInventorySlots: pp => Op().commands.swapInventorySlots(pp),
        moveInventoryItem: pp => Op().commands.moveInventoryItem(pp),
        quickMoveInventoryItem: pp => Op().commands.quickMoveInventoryItem(pp),
        closeChest: pp => Op().commands.closeChest(pp),
        focusCrafting: pp => Op().commands.focusCrafting(pp),
        craftRecipe: pp => Op().commands.craftRecipe(pp),
        salvageItem: pp => Op().commands.salvageItem(pp),
        enchantItem: pp => Op().commands.enchantItem(pp)
      },
      queries: {
        enchantingOffer: pp => Op().queries.enchantingOffer(pp)
      }
    }
  },
  42950: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap
    });
    var Zp = gp(42956),
      Tp = gp(41605);

    function zp(pp) {
      return {
        current: () => pp,
        watch: () => () => {}
      }
    }

    function Op() {}
    const Dp = Object.freeze([0, 0, 0]),
      ap = {
        states: {
          health: zp({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: zp({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: zp({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: zp({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: zp({}),
          creativeVisibility: zp({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: zp(null),
          heldItemAim: zp({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: zp(!1),
          gliderBoostFuel: zp(0),
          flight: zp({
            canFly: !1,
            flying: !1
          }),
          crafting: zp({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: zp({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: zp({}),
          fullInventory: zp(!1),
          crosshairTarget: zp({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: zp(!0),
          freeCamera: zp({
            allowed: !1,
            movesFly: !1
          }),
          replay: zp(null),
          replayEdits: zp(null),
          replayRecorder: zp(Tp.c),
          replayVideoExporting: zp(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: Op,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Op,
          setInventoryOpen: Op,
          changeIronChestPasskey: Op,
          dragReplayCamera: Op,
          applyTemporaryThirdPerson: Op,
          holdEmoteWheel: Op,
          recordFlyingMiddleText: Op,
          focusCrafting: Op,
          craftRecipe: () => ({
            xD: 0,
            kO: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Op,
          setShopOpen: Op,
          buyShopItem: Op,
          saveBedwarsQuickBuy: Op,
          lobbyManage: Op,
          sendChatMessage: () => !1,
          ignorePlayer: Op,
          reportPlayer: Op,
          reportWorldCodeChat: Op,
          requestDiscordReportKey: Op,
          reportLobbyOrGame: Op,
          playEmote: Op,
          updateMyCosmetic: Op,
          writeOnBoard: Op,
          writeBook: Op,
          writeNameTag: Op,
          setCustomLobbyBlock: Op,
          openIronChest: Op,
          sendCodeCollab: Op,
          clickCodeBlock: Op,
          bindCustomButtonKeys: Op,
          pressCustomButton: Op,
          moveReplayFreecam: Op,
          holdReplayFreecamVertical: Op,
          respawn: Op,
          wakeUp: Op,
          requestLeaderboard: Op,
          completeTask: Op,
          setServerCookie: Op,
          achievementRequest: Op,
          answerUiRequest: Op,
          chooseRewardedAd: Op,
          setCameraZoom: Op,
          setFreeCameraMovesFly: Op,
          setBlockHighlight: Op,
          setCrosshairInteractPrompt: Op,
          setLookSensitivity: Op,
          replayAction: Op,
          setReplayPlaying: Op,
          seekReplay: Op,
          setReplayCameraMode: Op,
          syncReplayCameraMode: Op,
          setReplayCameraKeyframe: Op,
          moveReplayCameraKeyframe: Op,
          deleteReplayCameraKeyframes: Op,
          setReplayPlaybackMark: Op,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Op,
          exportReplayVideo: Op,
          toggleRecording: Op,
          saveClip: Op,
          setRecorderPrefs: Op,
          setReplayViewerOpen: Op
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Zp.b,
          worldCodeAiGameState: () => Zp.d
        },
        lookups: {
          localPos: () => Dp,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  42887: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ap,
      e: () => Fp,
      f: () => yp,
      i: () => Rp,
      j: () => vp
    });
    var Zp = gp(42964),
      Tp = gp(421),
      zp = gp(2637),
      Op = gp(2652),
      Dp = gp(6047),
      ap = gp(41613),
      Bp = gp(1817),
      Ip = gp(40925),
      lp = gp(7443),
      bp = gp(4213),
      jp = gp(42892),
      qp = gp(42897),
      Cp = gp(42940);
    let ip = null;

    function Up(pp) {
      const op = new Map,
        gp = gp => {
          if ("string" !== typeof gp) return;
          let Zp = op.get(gp);
          return void 0 === Zp && (Zp = pp(gp), void 0 !== Zp && op.set(gp, Zp)), Zp
        };
      return new Proxy({}, {
        get: (pp, op) => gp(op),
        has: (pp, op) => void 0 !== gp(op)
      })
    }

    function rp(pp) {
      const op = (0, Dp.d)(pp);
      return void 0 !== op && (0, Dp.f)(op) === pp
    }

    function dp(pp) {
      var op;
      const gp = null === (op = (0, Ip.h)()) || void 0 === op ? void 0 : op.tables;
      if (void 0 === gp || !rp(pp)) return;
      const Zp = {
          displayName: gp.getDisplayName(pp)
        },
        Tp = gp.getItemStat(pp, "description");
      void 0 !== Tp && null !== Tp && (Zp.description = Tp);
      const {
        rootName: zp
      } = gp.getMetaInfo(pp);
      zp !== pp && (Zp.rootName = zp);
      const Op = gp.getItemStat(pp, "armourReduction");
      return void 0 !== Op && null !== Op && (Zp.armourReduction = Op), Zp
    }(0, Ip.v)((pp => {
      ip = pp
    }));
    const Vp = (0, Op.f)("DisplayName", "Description");

    function vp() {
      return Boolean(zp.d.get("useInventory") && zp.d.get("useFullInventory"))
    }
    let Sp = null;
    const Rp = {
        inventory: function() {
          const pp = Cp.d.states.inventory;
          let op = null;
          const gp = pp => {
            var gp;
            return null === pp.chest ? pp : ((null === (gp = op) || void 0 === gp ? void 0 : gp.from) === pp && op.chestVersion === (0, qp.b)() || (op = {
              from: pp,
              chestVersion: (0, qp.b)(),
              view: {
                ...pp,
                chest: (0, qp.j)(pp.chest)
              }
            }), op.view)
          };
          return {
            current: () => gp(pp.current()),
            watch: op => pp.watch((pp => {
              op(gp(pp))
            }))
          }
        }(),
        crafting: Cp.d.states.crafting,
        stationItems: {
          current() {
            var pp;
            return (null === (pp = Sp) || void 0 === pp ? void 0 : pp.namesVersion) !== (0, Dp.i)() && (Sp = {
              namesVersion: (0, Dp.i)(),
              items: {
                enchantable: Up((pp => {
                  const op = (0, Dp.d)(pp);
                  return void 0 !== op && null !== ip && ip.enchantmentPerksOf(op).length > 0 || void 0
                })),
                salvageable: Up((pp => !(!rp(pp) || null === (0, ap.e)(pp)) || void 0))
              }
            }), Sp.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let pp = null;
          const op = () => {
            var op;
            return (null === (op = pp) || void 0 === op ? void 0 : op.namesVersion) !== (0, Dp.i)() && (pp = {
              namesVersion: (0, Dp.i)(),
              infos: Up(dp)
            }), pp.infos
          };
          return {
            current: op,
            watch: gp => (0, Op.t)((Zp => {
              Zp.some(Vp) && (pp = null, gp(op()))
            }))
          }
        }(),
        creativeVisibility: (0, Op.n)((function() {
          const pp = {};
          for (const Tp of null !== (op = null === (gp = ip) || void 0 === gp ? void 0 : gp.creativeItemIds()) && void 0 !== op ? op : []) {
            var op, gp, Op, ap;
            const Bp = (0, Dp.f)(Tp);
            if (void 0 === Bp) continue;
            const Ip = null !== (Op = zp.d.get((0, Zp.e)(Bp, "showInCreativeInven"))) && void 0 !== Op ? Op : null === (ap = ip) || void 0 === ap ? void 0 : ap.showInCreativeInvenOf(Tp);
            "boolean" === typeof Ip && (pp[Bp] = Ip)
          }
          return {
            publicLobby: (0, Tp.y)((0, Bp.b)().lobbyName),
            shownInGame: pp
          }
        }), ["connectedGameChanged"], (0, Op.f)("ShowInCreativeInven")),
        fullInventory: (0, Op.n)(vp, [], (0, Op.j)("useInventory", "useFullInventory"))
      },
      Fp = {
        inventoryDropRequested: Cp.d.events.inventoryDropRequested,
        chestToggled: Cp.d.events.chestToggled,
        chestRefreshed: Cp.d.events.chestRefreshed,
        inventorySynced: Cp.d.events.inventorySynced,
        enchantingTableOpened: Cp.d.events.enchantingTableOpened
      },
      Ap = {
        removeInventoryItem: Cp.d.commands.removeInventoryItem,
        swapInventorySlots: Cp.d.commands.swapInventorySlots,
        moveInventoryItem: Cp.d.commands.moveInventoryItem,
        quickMoveInventoryItem: Cp.d.commands.quickMoveInventoryItem,
        closeChest: Cp.d.commands.closeChest,
        setInventoryOpen(pp) {
          (0, lp.k)(bp.q.InventoryOpen, pp ? bp.q.InventoryOpen : 0)
        },
        focusCrafting: Cp.d.commands.focusCrafting,
        craftRecipe: Cp.d.commands.craftRecipe,
        salvageItem: Cp.d.commands.salvageItem,
        enchantItem: Cp.d.commands.enchantItem,
        changeIronChestPasskey(pp) {
          var op;
          let {
            pos: gp,
            Ga: Zp
          } = pp;
          null === (op = (0, Ip.h)()) || void 0 === op || op.send(jp.c.ChangeIronChestPasskey, (0, jp.i)({
            Fg: gp,
            Ga: Zp
          }))
        },
        openIronChest(pp) {
          var op;
          let {
            pos: gp,
            Ga: Zp
          } = pp;
          null === (op = (0, Ip.h)()) || void 0 === op || op.send(jp.c.OpenIronChest, (0, jp.E)({
            Fg: gp,
            Ga: Zp
          }))
        }
      },
      yp = {
        enchantingOffer: Cp.d.queries.enchantingOffer
      }
  },
  40894: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      g: () => Ip,
      i: () => Op,
      k: () => Tp,
      n: () => Dp,
      q: () => Bp
    });
    class Zp extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Tp(pp) {
      return pp instanceof RangeError && /call stack/i.test(pp.message) || pp instanceof Error && "InternalError" === pp.name && /recursion/i.test(pp.message)
    }
    const zp = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Op(pp) {
      var op;
      return pp instanceof WebAssembly.RuntimeError || pp instanceof Zp || Tp(pp) && zp.test(null !== (op = pp.stack) && void 0 !== op ? op : "")
    }

    function Dp(pp, op) {
      if (Op(pp)) throw pp;
      console.error(op, pp)
    }

    function ap(pp, op, gp, Tp, zp) {
      if (op % Tp !== 0 || op + gp > pp.byteLength) throw new Zp(`${zp}: ${gp} bytes at ${op}, ${Tp}-aligned, outside ${pp.byteLength} bytes of memory`)
    }

    function Bp(pp, op, gp, Zp, Tp) {
      return 0 === gp ? null : (ap(op, gp, Zp * pp.BYTES_PER_ELEMENT, pp.BYTES_PER_ELEMENT, Tp), new pp(op, gp, Zp))
    }

    function Ip(pp, op, gp, Zp, Tp) {
      return 0 === op ? null : (ap(pp, op, gp, Zp, Tp), new DataView(pp, op, gp))
    }
  },
  40925: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp,
      d: () => Up,
      h: () => Cp,
      l: () => ip,
      p: () => bp,
      s: () => jp,
      t: () => Ip,
      v: () => lp,
      z: () => qp
    });
    class Zp extends Error {
      constructor(pp) {
        super(`the join's code did not load: ${pp instanceof Error?pp.message:String(pp)}`, {
          cause: pp
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === pp || void 0 === pp ? void 0 : pp.request
      }
    }
    let Tp = null,
      zp = null,
      Op = null;
    const Dp = [];
    let ap = null;

    function Bp(pp, op) {
      try {
        pp(op)
      } catch (gp) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", gp)
      }
    }

    function Ip() {
      return ap
    }

    function lp(pp) {
      null === ap ? Dp.push(pp) : Bp(pp, ap)
    }

    function bp(pp) {
      return Tp ??= Promise.all([gp.e(132), gp.e(97), gp.e(199), gp.e(104), gp.e(241), gp.e(273), gp.e(130), gp.e(292), gp.e(125), gp.e(329), gp.e(270), gp.e(330), gp.e(118), gp.e(107), gp.e(56), gp.e(122), gp.e(208), gp.e(311), gp.e(154), gp.e(331), gp.e(79)]).then((() => gp(45335))).then((op => {
        op.loadAudio(pp), ap = op;
        for (const pp of Dp.splice(0)) Bp(pp, op);
        return op
      })).catch((pp => {
        throw Tp = null, pp
      })), Tp
    }
    async function jp(pp, op) {
      try {
        const gp = await bp(pp);
        await gp.loadClientGame(op)
      } catch (gp) {
        throw new Zp(gp)
      }
    }

    function qp(pp, op) {
      zp = {
        running: pp,
        shell: op
      }
    }

    function Cp() {
      return Op
    }
    async function ip(pp) {
      const op = zp;
      if ((null === op || void 0 === op ? void 0 : op.running) !== pp) throw new Error("the core's session has ended");
      const gp = await bp(op.shell.audio).catch((pp => {
        throw new Zp(pp)
      }));
      if (null !== Op) return Op;
      if (zp !== op || pp.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Op = gp.startGameHost(pp, op.shell), null === Op) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Op
    }

    function Up() {
      null !== Op && (null !== ap ? ap.endGameHost(Op) : Op.closeGame()), Op = null, zp = null
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);