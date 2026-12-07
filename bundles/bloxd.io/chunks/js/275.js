export const id = 275;
export const ids = [275];
export const modules = {
  43578: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx,
      g: () => Px
    });
    const Zx = "The world isn't loaded, so no blocks can be seen.",
      Px = "The world isn't loaded, so nothing in it can be seen."
  },
  42828: (xx, px, gx) => {
    function Zx(xx) {
      return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
    }
    gx.d(px, {
      e: () => Zx
    })
  },
  40323: (xx, px, gx) => {
    gx.d(px, {
      c: () => Px,
      e: () => Zx
    });
    const Zx = 3,
      Px = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40328: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      f: () => Px
    });
    let Zx = () => null;

    function Px(xx) {
      Zx = xx
    }

    function Ux(xx, px) {
      return Zx(xx, px)
    }
  },
  44680: (xx, px, gx) => {
    gx.d(px, {
      b: () => lx,
      e: () => dx,
      i: () => vx,
      k: () => Ix
    });
    var Zx = gx(32),
      Px = gx(44682),
      Ux = gx(39550),
      bx = gx(44691),
      Fx = gx(44678),
      fx = gx(44695),
      zx = gx(44714);

    function kx(xx) {
      var px, gx;
      const Zx = (0, Ux.f)();
      return Zx ? null === (px = (0, Px.c)(Zx.api, xx[0], xx[1], xx[2])) || void 0 === px || null === (gx = px.persisted) || void 0 === gx ? void 0 : gx.shared : void 0
    }

    function sx(xx) {
      return `${xx[0]},${xx[1]},${xx[2]}`
    }
    const ax = new Map;
    let wx = null,
      Nx = 0;

    function lx() {
      return Nx
    }

    function Ix(xx) {
      const px = null !== wx && wx.key === sx(xx.pos) ? wx.type : null;
      if (null === px) return xx;
      let gx = null;
      if ("Iron" === px) {
        const {
          cachedPasskey: px,
          ...Zx
        } = cx(xx.pos);
        gx = {
          hF: null !== px && void 0 !== px ? px : [0, 0, 0, 0],
          ...Zx
        }
      }
      return {
        ...xx,
        type: px,
        ironChest: gx
      }
    }

    function cx(xx) {
      const px = kx(xx),
        gx = null === px || void 0 === px ? void 0 : px.ownerDbId,
        Zx = function(xx) {
          var px;
          let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kx(xx);
          const Zx = sx(xx),
            Px = ax.get(Zx);
          return Px ? Px.lastOpened < (null !== (px = null === gx || void 0 === gx ? void 0 : gx.passkeyLastUpdated) && void 0 !== px ? px : 0) ? (ax.delete(Zx), null) : [...Px.hF] : null
        }(xx, px);
      return void 0 === gx ? {
        cachedPasskey: Zx
      } : {
        ownerDbId: gx,
        cachedPasskey: Zx
      }
    }(0, zx.o)(bx.e, (xx => {
      const px = (0, fx.e)(bx.e, xx);
      if (!(0, fx.d)(px) || px.ap) return;
      if (Nx++, !px.Fp || null === px.kp) return void(wx = null);
      const gx = sx(px.kp);
      wx = {
        key: gx,
        type: px.zp
      }, null !== px.sp && ax.set(gx, {
        hF: [...px.sp],
        lastOpened: Date.now()
      })
    })), (0, zx.h)((() => {
      ax.clear(), wx = null, Nx++
    })), (0, zx.k)((() => {
      null !== wx && (wx = null, Nx++, Zx.m.Ak("chestToggleFromServer", !1, !0))
    }));
    const vx = {
        boardEditRequested: {
          watch: xx => (0, Zx.n)("EditBoard", (px => {
            let {
              pos: gx
            } = px;
            if (null === gx) return void xx(null);
            const Zx = (0, Ux.f)(),
              Px = (0, Ux.p)();
            Zx && Px && xx(Px.readBoardToEdit(Zx.api, Zx.chunks, gx))
          }))
        },
        ironChestOpenRequested: {
          watch: xx => (0, Zx.n)("OpenIronChest", (px => {
            let {
              pos: gx
            } = px;
            xx(function(xx) {
              return {
                pos: xx,
                ...cx(xx)
              }
            }(gx))
          }))
        }
      },
      dx = {
        writeOnBoard(xx) {
          var px;
          let {
            pos: gx,
            text: Zx,
            rb: Px,
            textSize: bx
          } = xx;
          null === (px = (0, Ux.f)()) || void 0 === px || px.send(Fx.e.UpdateBoard, (0, Fx.$)({
            ub: gx,
            ib: Zx,
            rb: Px,
            mb: bx
          }))
        },
        writeBook(xx) {
          var px;
          let {
            pages: gx,
            title: Zx,
            published: Px
          } = xx;
          null === (px = (0, Ux.f)()) || void 0 === px || px.send(Fx.e.UpdateBook, (0, Fx.db)({
            ak: gx,
            wk: Zx,
            Nk: Px
          }))
        },
        writeNameTag(xx) {
          var px;
          null === (px = (0, Ux.f)()) || void 0 === px || px.send(Fx.e.UpdateNameTag, xx)
        },
        setCustomLobbyBlock(xx) {
          let {
            pos: px,
            blockName: gx
          } = xx;
          const Zx = (0, Ux.p)(),
            Px = (0, Ux.f)();
          Zx && Px && Px.send(Fx.e.SetCustomLobbyBlock, (0, Fx.N)({
            Fk: Zx.blockIdOf(gx),
            bk: px
          }))
        }
      }
  },
  44721: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      d: () => bx,
      f: () => Fx
    });
    var Zx = gx(44670),
      Px = gx(6814),
      Ux = gx(39550);

    function bx() {
      var xx;
      const px = null === (xx = (0, Ux.f)()) || void 0 === xx ? void 0 : xx.api.localId;
      return void 0 === px || px === Zx.Dc ? null : String(px)
    }

    function Fx(xx) {
      const px = (0, Ux.f)();
      if (null !== px) return xx(px);
      let gx = null;
      const Zx = (0, Px.x)((() => {
        const px = (0, Ux.f)();
        null !== px && null === gx && (Zx(), gx = xx(px))
      }));
      return () => {
        var xx;
        Zx(), null === (xx = gx) || void 0 === xx || xx()
      }
    }

    function fx(xx, px, gx) {
      return {
        current: () => {
          const gx = (0, Ux.f)();
          return null === gx ? px : xx(gx)()
        },
        watch: px => Fx((Zx => {
          const Px = xx(Zx);
          let Ux = Px();
          return px(Ux), gx((() => {
            const xx = Px();
            xx !== Ux && (Ux = xx, px(xx))
          }))
        }))
      }
    }
  },
  44717: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx
    });
    var Zx = gx(39550),
      Px = gx(44721),
      Ux = gx(44726);

    function bx() {
      var xx, px;
      return null !== (xx = null === (px = (0, Zx.f)()) || void 0 === px ? void 0 : px.itemBridgeSources) && void 0 !== xx ? xx : Ux.c
    }

    function Fx(xx) {
      return {
        current: () => bx().states[xx].current(),
        watch: px => (0, Px.f)((gx => {
          const Zx = gx.itemBridgeSources.states[xx];
          return px(Zx.current()), Zx.watch(px)
        }))
      }
    }

    function fx(xx) {
      return {
        watch: px => (0, Px.f)((gx => gx.itemBridgeSources.events[xx].watch(px)))
      }
    }
    const zx = {
      states: {
        inventory: Fx("inventory"),
        hotbar: Fx("hotbar"),
        crafting: Fx("crafting"),
        heldItemAim: Fx("heldItemAim")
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
        selectHotbarSlot: xx => bx().commands.selectHotbarSlot(xx),
        removeInventoryItem: xx => bx().commands.removeInventoryItem(xx),
        swapInventorySlots: xx => bx().commands.swapInventorySlots(xx),
        moveInventoryItem: xx => bx().commands.moveInventoryItem(xx),
        quickMoveInventoryItem: xx => bx().commands.quickMoveInventoryItem(xx),
        closeChest: xx => bx().commands.closeChest(xx),
        focusCrafting: xx => bx().commands.focusCrafting(xx),
        craftRecipe: xx => bx().commands.craftRecipe(xx),
        salvageItem: xx => bx().commands.salvageItem(xx),
        enchantItem: xx => bx().commands.enchantItem(xx)
      },
      queries: {
        enchantingOffer: xx => bx().queries.enchantingOffer(xx)
      }
    }
  },
  44726: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx
    });
    var Zx = gx(43578),
      Px = gx(40323);

    function Ux(xx) {
      return {
        current: () => xx,
        watch: () => () => {}
      }
    }

    function bx() {}
    const Fx = Object.freeze([0, 0, 0]),
      fx = {
        states: {
          health: Ux({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Ux({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Ux({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Ux({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Ux({}),
          creativeVisibility: Ux({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Ux(null),
          heldItemAim: Ux({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Ux(!1),
          gliderBoostFuel: Ux(0),
          flight: Ux({
            canFly: !1,
            flying: !1
          }),
          crafting: Ux({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Ux({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Ux({}),
          fullInventory: Ux(!1),
          crosshairTarget: Ux({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Ux(!0),
          freeCamera: Ux({
            allowed: !1,
            movesFly: !1
          }),
          replay: Ux(null),
          replayEdits: Ux(null),
          replayRecorder: Ux(Px.c),
          replayVideoExporting: Ux(!1)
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
          selectHotbarSlot: bx,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: bx,
          setInventoryOpen: bx,
          changeIronChestPasskey: bx,
          dragReplayCamera: bx,
          applyTemporaryThirdPerson: bx,
          holdEmoteWheel: bx,
          recordFlyingMiddleText: bx,
          focusCrafting: bx,
          craftRecipe: () => ({
            kF: 0,
            sk: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: bx,
          setShopOpen: bx,
          buyShopItem: bx,
          saveBedwarsQuickBuy: bx,
          lobbyManage: bx,
          sendChatMessage: () => !1,
          ignorePlayer: bx,
          reportPlayer: bx,
          reportWorldCodeChat: bx,
          requestDiscordReportKey: bx,
          reportLobbyOrGame: bx,
          playEmote: bx,
          updateMyCosmetic: bx,
          writeOnBoard: bx,
          writeBook: bx,
          writeNameTag: bx,
          setCustomLobbyBlock: bx,
          openIronChest: bx,
          sendCodeCollab: bx,
          clickCodeBlock: bx,
          bindCustomButtonKeys: bx,
          pressCustomButton: bx,
          moveReplayFreecam: bx,
          holdReplayFreecamVertical: bx,
          respawn: bx,
          wakeUp: bx,
          requestLeaderboard: bx,
          completeTask: bx,
          setServerCookie: bx,
          achievementRequest: bx,
          answerUiRequest: bx,
          chooseRewardedAd: bx,
          setCameraZoom: bx,
          setFreeCameraMovesFly: bx,
          setBlockHighlight: bx,
          setCrosshairInteractPrompt: bx,
          setLookSensitivity: bx,
          replayAction: bx,
          setReplayPlaying: bx,
          seekReplay: bx,
          setReplayCameraMode: bx,
          syncReplayCameraMode: bx,
          setReplayCameraKeyframe: bx,
          moveReplayCameraKeyframe: bx,
          deleteReplayCameraKeyframes: bx,
          setReplayPlaybackMark: bx,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: bx,
          exportReplayVideo: bx,
          toggleRecording: bx,
          saveClip: bx,
          setRecorderPrefs: bx,
          setReplayViewerOpen: bx
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Zx.e,
          worldCodeAiGameState: () => Zx.g
        },
        lookups: {
          localPos: () => Fx,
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
  44674: (xx, px, gx) => {
    gx.d(px, {
      d: () => Lx,
      f: () => ox,
      g: () => Tx,
      j: () => nx,
      k: () => qx
    });
    var Zx = gx(42986),
      Px = gx(462),
      Ux = gx(2431),
      bx = gx(2448),
      Fx = gx(5328),
      fx = gx(40328),
      zx = gx(1626),
      kx = gx(39550),
      sx = gx(6843),
      ax = gx(3846),
      wx = gx(44678),
      Nx = gx(44680),
      lx = gx(44717);
    let Ix = null;

    function cx(xx) {
      const px = new Map,
        gx = gx => {
          if ("string" !== typeof gx) return;
          let Zx = px.get(gx);
          return void 0 === Zx && (Zx = xx(gx), void 0 !== Zx && px.set(gx, Zx)), Zx
        };
      return new Proxy({}, {
        get: (xx, px) => gx(px),
        has: (xx, px) => void 0 !== gx(px)
      })
    }

    function vx(xx) {
      const px = (0, Fx.d)(xx);
      return void 0 !== px && (0, Fx.g)(px) === xx
    }

    function dx(xx) {
      var px;
      const gx = null === (px = (0, kx.f)()) || void 0 === px ? void 0 : px.tables;
      if (void 0 === gx || !vx(xx)) return;
      const Zx = {
          displayName: gx.getDisplayName(xx)
        },
        Px = gx.getItemStat(xx, "description");
      void 0 !== Px && null !== Px && (Zx.description = Px);
      const {
        rootName: Ux
      } = gx.getMetaInfo(xx);
      Ux !== xx && (Zx.rootName = Ux);
      const bx = gx.getItemStat(xx, "armourReduction");
      return void 0 !== bx && null !== bx && (Zx.armourReduction = bx), Zx
    }(0, kx.q)((xx => {
      Ix = xx
    }));
    const Yx = (0, bx.g)("DisplayName", "Description");

    function qx() {
      return Boolean(Ux.d.get("useInventory") && Ux.d.get("useFullInventory"))
    }
    let hx = null;
    const nx = {
        inventory: function() {
          const xx = lx.e.states.inventory;
          let px = null;
          const gx = xx => {
            var gx;
            return null === xx.chest ? xx : ((null === (gx = px) || void 0 === gx ? void 0 : gx.from) === xx && px.chestVersion === (0, Nx.b)() || (px = {
              from: xx,
              chestVersion: (0, Nx.b)(),
              view: {
                ...xx,
                chest: (0, Nx.k)(xx.chest)
              }
            }), px.view)
          };
          return {
            current: () => gx(xx.current()),
            watch: px => xx.watch((xx => {
              px(gx(xx))
            }))
          }
        }(),
        crafting: lx.e.states.crafting,
        stationItems: {
          current() {
            var xx;
            return (null === (xx = hx) || void 0 === xx ? void 0 : xx.namesVersion) !== (0, Fx.j)() && (hx = {
              namesVersion: (0, Fx.j)(),
              items: {
                enchantable: cx((xx => {
                  const px = (0, Fx.d)(xx);
                  return void 0 !== px && null !== Ix && Ix.enchantmentPerksOf(px).length > 0 || void 0
                })),
                salvageable: cx((xx => !(!vx(xx) || null === (0, fx.c)(xx)) || void 0))
              }
            }), hx.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let xx = null;
          const px = () => {
            var px;
            return (null === (px = xx) || void 0 === px ? void 0 : px.namesVersion) !== (0, Fx.j)() && (xx = {
              namesVersion: (0, Fx.j)(),
              infos: cx(dx)
            }), xx.infos
          };
          return {
            current: px,
            watch: gx => (0, bx.m)((Zx => {
              Zx.some(Yx) && (xx = null, gx(px()))
            }))
          }
        }(),
        creativeVisibility: (0, bx.k)((function() {
          const xx = {};
          for (const Px of null !== (px = null === (gx = Ix) || void 0 === gx ? void 0 : gx.creativeItemIds()) && void 0 !== px ? px : []) {
            var px, gx, bx, fx;
            const zx = (0, Fx.g)(Px);
            if (void 0 === zx) continue;
            const kx = null !== (bx = Ux.d.get((0, Zx.d)(zx, "showInCreativeInven"))) && void 0 !== bx ? bx : null === (fx = Ix) || void 0 === fx ? void 0 : fx.showInCreativeInvenOf(Px);
            "boolean" === typeof kx && (xx[zx] = kx)
          }
          return {
            publicLobby: (0, Px.L)((0, zx.c)().lobbyName),
            shownInGame: xx
          }
        }), ["connectedGameChanged"], (0, bx.g)("ShowInCreativeInven")),
        fullInventory: (0, bx.k)(qx, [], (0, bx.j)("useInventory", "useFullInventory"))
      },
      ox = {
        inventoryDropRequested: lx.e.events.inventoryDropRequested,
        chestToggled: lx.e.events.chestToggled,
        chestRefreshed: lx.e.events.chestRefreshed,
        inventorySynced: lx.e.events.inventorySynced,
        enchantingTableOpened: lx.e.events.enchantingTableOpened
      },
      Lx = {
        removeInventoryItem: lx.e.commands.removeInventoryItem,
        swapInventorySlots: lx.e.commands.swapInventorySlots,
        moveInventoryItem: lx.e.commands.moveInventoryItem,
        quickMoveInventoryItem: lx.e.commands.quickMoveInventoryItem,
        closeChest: lx.e.commands.closeChest,
        setInventoryOpen(xx) {
          (0, sx.i)(ax.y.InventoryOpen, xx ? ax.y.InventoryOpen : 0)
        },
        focusCrafting: lx.e.commands.focusCrafting,
        craftRecipe: lx.e.commands.craftRecipe,
        salvageItem: lx.e.commands.salvageItem,
        enchantItem: lx.e.commands.enchantItem,
        changeIronChestPasskey(xx) {
          var px;
          let {
            pos: gx,
            hF: Zx
          } = xx;
          null === (px = (0, kx.f)()) || void 0 === px || px.send(wx.e.ChangeIronChestPasskey, (0, wx.l)({
            kp: gx,
            hF: Zx
          }))
        },
        openIronChest(xx) {
          var px;
          let {
            pos: gx,
            hF: Zx
          } = xx;
          null === (px = (0, kx.f)()) || void 0 === px || px.send(wx.e.OpenIronChest, (0, wx.K)({
            kp: gx,
            hF: Zx
          }))
        }
      },
      Tx = {
        enchantingOffer: lx.e.queries.enchantingOffer
      }
  },
  39519: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      d: () => kx,
      f: () => bx,
      j: () => Px,
      l: () => Fx,
      n: () => zx
    });
    class Zx extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Px(xx) {
      return xx instanceof RangeError && /call stack/i.test(xx.message) || xx instanceof Error && "InternalError" === xx.name && /recursion/i.test(xx.message)
    }
    const Ux = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function bx(xx) {
      var px;
      return xx instanceof WebAssembly.RuntimeError || xx instanceof Zx || Px(xx) && Ux.test(null !== (px = xx.stack) && void 0 !== px ? px : "")
    }

    function Fx(xx, px) {
      if (bx(xx)) throw xx;
      console.error(px, xx)
    }

    function fx(xx, px, gx, Px, Ux) {
      if (px % Px !== 0 || px + gx > xx.byteLength) throw new Zx(`${Ux}: ${gx} bytes at ${px}, ${Px}-aligned, outside ${xx.byteLength} bytes of memory`)
    }

    function zx(xx, px, gx, Zx, Px) {
      return 0 === gx ? null : (fx(px, gx, Zx * xx.BYTES_PER_ELEMENT, xx.BYTES_PER_ELEMENT, Px), new xx(px, gx, Zx))
    }

    function kx(xx, px, gx, Zx, Px) {
      return 0 === px ? null : (fx(xx, px, gx, Zx, Px), new DataView(xx, px, gx))
    }
  },
  39550: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      e: () => cx,
      f: () => lx,
      g: () => Ix,
      k: () => ax,
      o: () => wx,
      p: () => kx,
      q: () => sx,
      u: () => Nx
    });
    class Zx extends Error {
      constructor(xx) {
        super(`the join's code did not load: ${xx instanceof Error?xx.message:String(xx)}`, {
          cause: xx
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === xx || void 0 === xx ? void 0 : xx.request
      }
    }
    let Px = null,
      Ux = null,
      bx = null;
    const Fx = [];
    let fx = null;

    function zx(xx, px) {
      try {
        xx(px)
      } catch (gx) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", gx)
      }
    }

    function kx() {
      return fx
    }

    function sx(xx) {
      Fx.push(xx), null !== fx && zx(xx, fx)
    }

    function ax(xx) {
      return Px ??= Promise.all([gx.e(93), gx.e(126), gx.e(96), gx.e(180), gx.e(100), gx.e(245), gx.e(285), gx.e(124), gx.e(273), gx.e(104), gx.e(145), gx.e(269), gx.e(103), gx.e(340), gx.e(244), gx.e(341), gx.e(55), gx.e(187), gx.e(117), gx.e(230), gx.e(146), gx.e(342), gx.e(77)]).then((() => gx(45943))).then((px => {
        px.loadAudio(xx), fx = px;
        for (const xx of Fx) zx(xx, px);
        return px
      })).catch((xx => {
        throw Px = null, xx
      })), Px
    }
    async function wx(xx, px) {
      try {
        const gx = await ax(xx);
        await gx.loadClientGame(px)
      } catch (gx) {
        throw new Zx(gx)
      }
    }

    function Nx(xx, px) {
      Ux = {
        running: xx,
        shell: px
      }
    }

    function lx() {
      return bx
    }
    async function Ix(xx) {
      const px = Ux;
      if ((null === px || void 0 === px ? void 0 : px.running) !== xx) throw new Error("the core's session has ended");
      const gx = await ax(px.shell.audio).catch((xx => {
        throw new Zx(xx)
      }));
      if (null !== bx) return bx;
      if (Ux !== px || xx.isStopped) throw new Error("the core stopped while the game code loaded");
      if (bx = gx.startGameHost(xx, px.shell), null === bx) throw new Error("the core's shared tables didn't read, so the game can't start");
      return bx
    }

    function cx() {
      null !== bx && (null !== fx ? fx.endGameHost(bx) : bx.closeGame()), bx = null, Ux = null
    }
  },
  42986: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      d: () => Fx
    });
    var Zx = gx(488),
      Px = gx(6026);
    const Ux = new Set(Px.m),
      bx = new Map;

    function Fx(xx, px) {
      let gx = bx.get(px);
      void 0 === gx && (gx = new Map, bx.set(px, gx));
      let Px = gx.get(xx);
      return void 0 === Px && (Px = `${xx}${(0,Zx.z)(px)}`, gx.set(xx, Px)), Px
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);