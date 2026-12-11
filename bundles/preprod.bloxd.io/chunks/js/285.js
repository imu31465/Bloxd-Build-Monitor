export const id = 285;
export const ids = [285];
export const modules = {
  42139: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx,
      f: () => rx
    });
    const Kx = "The world isn't loaded, so no blocks can be seen.",
      rx = "The world isn't loaded, so nothing in it can be seen."
  },
  42146: (xx, Ex, Hx) => {
    function Kx(xx) {
      return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
    }
    Hx.d(Ex, {
      e: () => Kx
    })
  },
  42086: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => jx,
      f: () => Gx,
      g: () => dx,
      j: () => Yx
    });
    var Kx = Hx(30),
      rx = Hx(42092),
      vx = Hx(40091),
      Bx = Hx(42100),
      ox = Hx(42079),
      fx = Hx(42103),
      cx = Hx(42115);

    function Tx(xx) {
      var Ex, Hx;
      const Kx = (0, vx.i)();
      return Kx ? null === (Ex = (0, rx.d)(Kx.api, xx[0], xx[1], xx[2])) || void 0 === Ex || null === (Hx = Ex.persisted) || void 0 === Hx ? void 0 : Hx.shared : void 0
    }

    function px(xx) {
      return `${xx[0]},${xx[1]},${xx[2]}`
    }
    const hx = new Map;
    let Px = null,
      Zx = 0;

    function jx() {
      return Zx
    }

    function Yx(xx) {
      const Ex = null !== Px && Px.key === px(xx.pos) ? Px.type : null;
      if (null === Ex) return xx;
      let Hx = null;
      if ("Iron" === Ex) {
        const {
          cachedPasskey: Ex,
          ...Kx
        } = Sx(xx.pos);
        Hx = {
          hT: null !== Ex && void 0 !== Ex ? Ex : [0, 0, 0, 0],
          ...Kx
        }
      }
      return {
        ...xx,
        type: Ex,
        ironChest: Hx
      }
    }

    function Sx(xx) {
      const Ex = Tx(xx),
        Hx = null === Ex || void 0 === Ex ? void 0 : Ex.ownerDbId,
        Kx = function(xx) {
          var Ex;
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tx(xx);
          const Kx = px(xx),
            rx = hx.get(Kx);
          return rx ? rx.lastOpened < (null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.passkeyLastUpdated) && void 0 !== Ex ? Ex : 0) ? (hx.delete(Kx), null) : [...rx.hT] : null
        }(xx, Ex);
      return void 0 === Hx ? {
        cachedPasskey: Kx
      } : {
        ownerDbId: Hx,
        cachedPasskey: Kx
      }
    }(0, cx.g)(Bx.b, (xx => {
      const Ex = (0, fx.f)(Bx.b, xx);
      if (!(0, fx.b)(Ex) || Ex.PH) return;
      if (Zx++, !Ex.fH || null === Ex.pH) return void(Px = null);
      const Hx = px(Ex.pH);
      Px = {
        key: Hx,
        type: Ex.TH
      }, null !== Ex.hH && hx.set(Hx, {
        hT: [...Ex.hH],
        lastOpened: Date.now()
      })
    })), (0, cx.d)((() => {
      hx.clear(), Px = null, Zx++
    })), (0, cx.f)((() => {
      Kx.l.ap("gameConnectionResumed"), null !== Px && (Px = null, Zx++, Kx.l.ap("chestToggleFromServer", !1, !0))
    }));
    const dx = {
        boardEditRequested: {
          watch: xx => (0, Kx.p)("EditBoard", (Ex => {
            let {
              pos: Hx
            } = Ex;
            if (null === Hx) return void xx(null);
            const Kx = (0, vx.i)(),
              rx = (0, vx.p)();
            Kx && rx && xx(rx.readBoardToEdit(Kx.api, Kx.chunks, Hx))
          }))
        },
        ironChestOpenRequested: {
          watch: xx => (0, Kx.p)("OpenIronChest", (Ex => {
            let {
              pos: Hx
            } = Ex;
            xx(function(xx) {
              return {
                pos: xx,
                ...Sx(xx)
              }
            }(Hx))
          }))
        }
      },
      Gx = {
        writeOnBoard(xx) {
          var Ex;
          let {
            pos: Hx,
            text: Kx,
            CT: rx,
            textSize: Bx
          } = xx;
          null === (Ex = (0, vx.i)()) || void 0 === Ex || Ex.send(ox.d.UpdateBoard, (0, ox.eb)({
            zT: Hx,
            NT: Kx,
            CT: rx,
            sT: Bx
          }))
        },
        writeBook(xx) {
          var Ex;
          let {
            pages: Hx,
            title: Kx,
            published: rx
          } = xx;
          null === (Ex = (0, vx.i)()) || void 0 === Ex || Ex.send(ox.d.UpdateBook, (0, ox.hb)({
            WB: Hx,
            iB: Kx,
            zB: rx
          }))
        },
        writeNameTag(xx) {
          var Ex;
          null === (Ex = (0, vx.i)()) || void 0 === Ex || Ex.send(ox.d.UpdateNameTag, xx)
        },
        setCustomLobbyBlock(xx) {
          let {
            pos: Ex,
            blockName: Hx
          } = xx;
          const Kx = (0, vx.p)(),
            rx = (0, vx.i)();
          Kx && rx && rx.send(ox.d.SetCustomLobbyBlock, (0, ox.T)({
            fT: Kx.blockIdOf(Hx),
            oT: Ex
          }))
        }
      }
  },
  42129: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      g: () => Bx,
      k: () => ox
    });
    var Kx = Hx(42067),
      rx = Hx(7143),
      vx = Hx(40091);

    function Bx() {
      var xx;
      const Ex = null === (xx = (0, vx.i)()) || void 0 === xx ? void 0 : xx.api.localId;
      return void 0 === Ex || Ex === Kx.Vc ? null : String(Ex)
    }

    function ox(xx) {
      const Ex = (0, vx.i)();
      if (null !== Ex) return xx(Ex);
      let Hx = null;
      const Kx = (0, rx.x)((() => {
        const Ex = (0, vx.i)();
        null !== Ex && null === Hx && (Kx(), Hx = xx(Ex))
      }));
      return () => {
        var xx;
        Kx(), null === (xx = Hx) || void 0 === xx || xx()
      }
    }

    function fx(xx, Ex, Hx) {
      return {
        current: () => {
          const Hx = (0, vx.i)();
          return null === Hx ? Ex : xx(Hx)()
        },
        watch: Ex => ox((Kx => {
          const rx = xx(Kx);
          let vx = rx();
          return Ex(vx), Hx((() => {
            const xx = rx();
            xx !== vx && (vx = xx, Ex(xx))
          }))
        }))
      }
    }
  },
  42121: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => cx
    });
    var Kx = Hx(40091),
      rx = Hx(42129),
      vx = Hx(42136);

    function Bx() {
      var xx, Ex;
      return null !== (xx = null === (Ex = (0, Kx.i)()) || void 0 === Ex ? void 0 : Ex.itemBridgeSources) && void 0 !== xx ? xx : vx.c
    }

    function ox(xx) {
      return {
        current: () => Bx().states[xx].current(),
        watch: Ex => (0, rx.k)((Hx => {
          const Kx = Hx.itemBridgeSources.states[xx];
          return Ex(Kx.current()), Kx.watch(Ex)
        }))
      }
    }

    function fx(xx) {
      return {
        watch: Ex => (0, rx.k)((Hx => Hx.itemBridgeSources.events[xx].watch(Ex)))
      }
    }
    const cx = {
      states: {
        inventory: ox("inventory"),
        hotbar: ox("hotbar"),
        crafting: ox("crafting"),
        heldItemAim: ox("heldItemAim")
      },
      events: {
        hotbarSlotRequested: fx("hotbarSlotRequested"),
        hotbarScrolled: fx("hotbarScrolled"),
        numberKeyPressed: fx("numberKeyPressed"),
        inventoryDropRequested: fx("inventoryDropRequested"),
        chestToggled: fx("chestToggled"),
        chestRefreshed: fx("chestRefreshed"),
        inventorySynced: fx("inventorySynced"),
        enchantingTableOpened: fx("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: xx => Bx().commands.selectHotbarSlot(xx),
        removeInventoryItem: xx => Bx().commands.removeInventoryItem(xx),
        swapInventorySlots: xx => Bx().commands.swapInventorySlots(xx),
        moveInventoryItem: xx => Bx().commands.moveInventoryItem(xx),
        quickMoveInventoryItem: xx => Bx().commands.quickMoveInventoryItem(xx),
        closeChest: xx => Bx().commands.closeChest(xx),
        focusCrafting: xx => Bx().commands.focusCrafting(xx),
        craftRecipe: xx => Bx().commands.craftRecipe(xx),
        salvageItem: xx => Bx().commands.salvageItem(xx),
        enchantItem: xx => Bx().commands.enchantItem(xx)
      },
      queries: {
        enchantingOffer: xx => Bx().queries.enchantingOffer(xx)
      }
    }
  },
  42136: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx
    });
    var Kx = Hx(42139),
      rx = Hx(40803);

    function vx(xx) {
      return {
        current: () => xx,
        watch: () => () => {}
      }
    }

    function Bx() {}
    const ox = Object.freeze([0, 0, 0]),
      fx = {
        states: {
          health: vx({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: vx({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: vx({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: vx({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: vx({}),
          creativeVisibility: vx({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: vx(null),
          heldItemAim: vx({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: vx(!1),
          gliderBoostFuel: vx(0),
          flight: vx({
            canFly: !1,
            flying: !1
          }),
          crafting: vx({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: vx({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: vx({}),
          fullInventory: vx(!1),
          crosshairTarget: vx({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: vx(!0),
          freeCamera: vx({
            allowed: !1,
            movesFly: !1
          }),
          replay: vx(null),
          replayEdits: vx(null),
          replayRecorder: vx(rx.d),
          replayVideoExporting: vx(!1)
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
          selectHotbarSlot: Bx,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Bx,
          setInventoryOpen: Bx,
          changeIronChestPasskey: Bx,
          dragReplayCamera: Bx,
          applyTemporaryThirdPerson: Bx,
          holdEmoteWheel: Bx,
          recordFlyingMiddleText: Bx,
          focusCrafting: Bx,
          craftRecipe: () => ({
            rf: 0,
            uT: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Bx,
          setShopOpen: Bx,
          buyShopItem: Bx,
          saveBedwarsQuickBuy: Bx,
          lobbyManage: Bx,
          sendChatMessage: () => !1,
          ignorePlayer: Bx,
          reportPlayer: Bx,
          reportWorldCodeChat: Bx,
          requestDiscordReportKey: Bx,
          reportLobbyOrGame: Bx,
          playEmote: Bx,
          updateMyCosmetic: Bx,
          writeOnBoard: Bx,
          writeBook: Bx,
          writeNameTag: Bx,
          setCustomLobbyBlock: Bx,
          openIronChest: Bx,
          sendCodeCollab: Bx,
          clickCodeBlock: Bx,
          bindCustomButtonKeys: Bx,
          pressCustomButton: Bx,
          moveReplayFreecam: Bx,
          holdReplayFreecamVertical: Bx,
          respawn: Bx,
          wakeUp: Bx,
          requestLeaderboard: Bx,
          completeTask: Bx,
          setServerCookie: Bx,
          achievementRequest: Bx,
          answerUiRequest: Bx,
          chooseRewardedAd: Bx,
          setCameraZoom: Bx,
          setFreeCameraMovesFly: Bx,
          setBlockHighlight: Bx,
          setCrosshairInteractPrompt: Bx,
          setLookSensitivity: Bx,
          replayAction: Bx,
          setReplayPlaying: Bx,
          seekReplay: Bx,
          setReplayCameraMode: Bx,
          syncReplayCameraMode: Bx,
          setReplayCameraKeyframe: Bx,
          moveReplayCameraKeyframe: Bx,
          deleteReplayCameraKeyframes: Bx,
          setReplayPlaybackMark: Bx,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Bx,
          exportReplayVideo: Bx,
          toggleRecording: Bx,
          saveClip: Bx,
          setRecorderPrefs: Bx,
          setReplayViewerOpen: Bx
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Kx.d,
          worldCodeAiGameState: () => Kx.f
        },
        lookups: {
          localPos: () => ox,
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
  42071: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => bx,
      e: () => Ax,
      g: () => Qx,
      j: () => tx,
      k: () => ax
    });
    var Kx = Hx(42141),
      rx = Hx(444),
      vx = Hx(2460),
      Bx = Hx(2472),
      ox = Hx(5728),
      fx = Hx(40808),
      cx = Hx(1646),
      Tx = Hx(40091),
      px = Hx(7166),
      hx = Hx(3998),
      Px = Hx(42079),
      Zx = Hx(42086),
      jx = Hx(42121);
    let Yx = null;

    function Sx(xx) {
      const Ex = new Map,
        Hx = Hx => {
          if ("string" !== typeof Hx) return;
          let Kx = Ex.get(Hx);
          return void 0 === Kx && (Kx = xx(Hx), void 0 !== Kx && Ex.set(Hx, Kx)), Kx
        };
      return new Proxy({}, {
        get: (xx, Ex) => Hx(Ex),
        has: (xx, Ex) => void 0 !== Hx(Ex)
      })
    }

    function dx(xx) {
      const Ex = (0, ox.b)(xx);
      return void 0 !== Ex && (0, ox.c)(Ex) === xx
    }

    function Gx(xx) {
      var Ex;
      const Hx = null === (Ex = (0, Tx.i)()) || void 0 === Ex ? void 0 : Ex.tables;
      if (void 0 === Hx || !dx(xx)) return;
      const Kx = {
          displayName: Hx.getDisplayName(xx)
        },
        rx = Hx.getItemStat(xx, "description");
      void 0 !== rx && null !== rx && (Kx.description = rx);
      const {
        rootName: vx
      } = Hx.getMetaInfo(xx);
      vx !== xx && (Kx.rootName = vx);
      const Bx = Hx.getItemStat(xx, "armourReduction");
      return void 0 !== Bx && null !== Bx && (Kx.armourReduction = Bx), Kx
    }(0, Tx.r)((xx => {
      Yx = xx
    }));
    const ux = (0, Bx.g)("DisplayName", "Description");

    function ax() {
      return Boolean(vx.d.get("useInventory") && vx.d.get("useFullInventory"))
    }
    let Rx = null;
    const tx = {
        inventory: function() {
          const xx = jx.c.states.inventory;
          let Ex = null;
          const Hx = xx => {
            var Hx;
            return null === xx.chest ? xx : ((null === (Hx = Ex) || void 0 === Hx ? void 0 : Hx.from) === xx && Ex.chestVersion === (0, Zx.d)() || (Ex = {
              from: xx,
              chestVersion: (0, Zx.d)(),
              view: {
                ...xx,
                chest: (0, Zx.j)(xx.chest)
              }
            }), Ex.view)
          };
          return {
            current: () => Hx(xx.current()),
            watch: Ex => xx.watch((xx => {
              Ex(Hx(xx))
            }))
          }
        }(),
        crafting: jx.c.states.crafting,
        stationItems: {
          current() {
            var xx;
            return (null === (xx = Rx) || void 0 === xx ? void 0 : xx.namesVersion) !== (0, ox.g)() && (Rx = {
              namesVersion: (0, ox.g)(),
              items: {
                enchantable: Sx((xx => {
                  const Ex = (0, ox.b)(xx);
                  return void 0 !== Ex && null !== Yx && Yx.enchantmentPerksOf(Ex).length > 0 || void 0
                })),
                salvageable: Sx((xx => !(!dx(xx) || null === (0, fx.e)(xx)) || void 0))
              }
            }), Rx.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let xx = null;
          const Ex = () => {
            var Ex;
            return (null === (Ex = xx) || void 0 === Ex ? void 0 : Ex.namesVersion) !== (0, ox.g)() && (xx = {
              namesVersion: (0, ox.g)(),
              infos: Sx(Gx)
            }), xx.infos
          };
          return {
            current: Ex,
            watch: Hx => (0, Bx.r)((Kx => {
              Kx.some(ux) && (xx = null, Hx(Ex()))
            }))
          }
        }(),
        creativeVisibility: (0, Bx.k)((function() {
          const xx = {};
          for (const rx of null !== (Ex = null === (Hx = Yx) || void 0 === Hx ? void 0 : Hx.creativeItemIds()) && void 0 !== Ex ? Ex : []) {
            var Ex, Hx, Bx, fx;
            const cx = (0, ox.c)(rx);
            if (void 0 === cx) continue;
            const Tx = null !== (Bx = vx.d.get((0, Kx.e)(cx, "showInCreativeInven"))) && void 0 !== Bx ? Bx : null === (fx = Yx) || void 0 === fx ? void 0 : fx.showInCreativeInvenOf(rx);
            "boolean" === typeof Tx && (xx[cx] = Tx)
          }
          return {
            publicLobby: (0, rx.D)((0, cx.c)().lobbyName),
            shownInGame: xx
          }
        }), ["connectedGameChanged"], (0, Bx.g)("ShowInCreativeInven")),
        fullInventory: (0, Bx.k)(ax, [], (0, Bx.i)("useInventory", "useFullInventory"))
      },
      Ax = {
        inventoryDropRequested: jx.c.events.inventoryDropRequested,
        chestToggled: jx.c.events.chestToggled,
        chestRefreshed: jx.c.events.chestRefreshed,
        inventorySynced: jx.c.events.inventorySynced,
        enchantingTableOpened: jx.c.events.enchantingTableOpened
      },
      bx = {
        removeInventoryItem: jx.c.commands.removeInventoryItem,
        swapInventorySlots: jx.c.commands.swapInventorySlots,
        moveInventoryItem: jx.c.commands.moveInventoryItem,
        quickMoveInventoryItem: jx.c.commands.quickMoveInventoryItem,
        closeChest: jx.c.commands.closeChest,
        setInventoryOpen(xx) {
          (0, px.f)(hx.B.InventoryOpen, xx ? hx.B.InventoryOpen : 0)
        },
        focusCrafting: jx.c.commands.focusCrafting,
        craftRecipe: jx.c.commands.craftRecipe,
        salvageItem: jx.c.commands.salvageItem,
        enchantItem: jx.c.commands.enchantItem,
        changeIronChestPasskey(xx) {
          var Ex;
          let {
            pos: Hx,
            hT: Kx
          } = xx;
          null === (Ex = (0, Tx.i)()) || void 0 === Ex || Ex.send(Px.d.ChangeIronChestPasskey, (0, Px.m)({
            pH: Hx,
            hT: Kx
          }))
        },
        openIronChest(xx) {
          var Ex;
          let {
            pos: Hx,
            hT: Kx
          } = xx;
          null === (Ex = (0, Tx.i)()) || void 0 === Ex || Ex.send(Px.d.OpenIronChest, (0, Px.J)({
            pH: Hx,
            hT: Kx
          }))
        }
      },
      Qx = {
        enchantingOffer: jx.c.queries.enchantingOffer
      }
  },
  40052: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx,
      g: () => Tx,
      i: () => Bx,
      j: () => rx,
      k: () => ox,
      o: () => cx
    });
    class Kx extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function rx(xx) {
      return xx instanceof RangeError && /call stack/i.test(xx.message) || xx instanceof Error && "InternalError" === xx.name && /recursion/i.test(xx.message)
    }
    const vx = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Bx(xx) {
      var Ex;
      return xx instanceof WebAssembly.RuntimeError || xx instanceof Kx || rx(xx) && vx.test(null !== (Ex = xx.stack) && void 0 !== Ex ? Ex : "")
    }

    function ox(xx, Ex) {
      if (Bx(xx)) throw xx;
      console.error(Ex, xx)
    }

    function fx(xx, Ex, Hx, rx, vx) {
      if (Ex % rx !== 0 || Ex + Hx > xx.byteLength) throw new Kx(`${vx}: ${Hx} bytes at ${Ex}, ${rx}-aligned, outside ${xx.byteLength} bytes of memory`)
    }

    function cx(xx, Ex, Hx, Kx, rx) {
      return 0 === Hx ? null : (fx(Ex, Hx, Kx * xx.BYTES_PER_ELEMENT, xx.BYTES_PER_ELEMENT, rx), new xx(Ex, Hx, Kx))
    }

    function Tx(xx, Ex, Hx, Kx, rx) {
      return 0 === Ex ? null : (fx(xx, Ex, Hx, Kx, rx), new DataView(xx, Ex, Hx))
    }
  },
  40091: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx,
      g: () => Sx,
      i: () => jx,
      j: () => Yx,
      l: () => hx,
      m: () => Px,
      p: () => Tx,
      r: () => px,
      v: () => Zx
    });
    class Kx extends Error {
      constructor(xx) {
        super(`the join's code did not load: ${xx instanceof Error?xx.message:String(xx)}`, {
          cause: xx
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === xx || void 0 === xx ? void 0 : xx.request
      }
    }
    let rx = null,
      vx = null,
      Bx = null;
    const ox = [];
    let fx = null;

    function cx(xx, Ex) {
      try {
        xx(Ex)
      } catch (Hx) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Hx)
      }
    }

    function Tx() {
      return fx
    }

    function px(xx) {
      null === fx ? ox.push(xx) : cx(xx, fx)
    }

    function hx(xx) {
      return rx ??= Promise.all([Hx.e(97), Hx.e(132), Hx.e(196), Hx.e(104), Hx.e(238), Hx.e(260), Hx.e(130), Hx.e(279), Hx.e(313), Hx.e(125), Hx.e(314), Hx.e(118), Hx.e(258), Hx.e(107), Hx.e(56), Hx.e(122), Hx.e(204), Hx.e(296), Hx.e(153), Hx.e(315), Hx.e(79)]).then((() => Hx(44380))).then((Ex => {
        Ex.loadAudio(xx), fx = Ex;
        for (const xx of ox.splice(0)) cx(xx, Ex);
        return Ex
      })).catch((xx => {
        throw rx = null, xx
      })), rx
    }
    async function Px(xx, Ex) {
      try {
        const Hx = await hx(xx);
        await Hx.loadClientGame(Ex)
      } catch (Hx) {
        throw new Kx(Hx)
      }
    }

    function Zx(xx, Ex) {
      vx = {
        running: xx,
        shell: Ex
      }
    }

    function jx() {
      return Bx
    }
    async function Yx(xx) {
      const Ex = vx;
      if ((null === Ex || void 0 === Ex ? void 0 : Ex.running) !== xx) throw new Error("the core's session has ended");
      const Hx = await hx(Ex.shell.audio).catch((xx => {
        throw new Kx(xx)
      }));
      if (null !== Bx) return Bx;
      if (vx !== Ex || xx.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Bx = Hx.startGameHost(xx, Ex.shell), null === Bx) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Bx
    }

    function Sx() {
      null !== Bx && (null !== fx ? fx.endGameHost(Bx) : Bx.closeGame()), Bx = null, vx = null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);