export const id = 252;
export const ids = [252];
export const modules = {
  42140: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      f: () => Kx
    });
    const rx = "The world isn't loaded, so no blocks can be seen.",
      Kx = "The world isn't loaded, so nothing in it can be seen."
  },
  41473: (xx, Hx, Ox) => {
    function rx(xx) {
      return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
    }
    Ox.d(Hx, {
      e: () => rx
    })
  },
  39157: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      h: () => rx
    });
    const rx = 3,
      Kx = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39159: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      e: () => Kx
    });
    let rx = () => null;

    function Kx(xx) {
      rx = xx
    }

    function hx(xx, Hx) {
      return rx(xx, Hx)
    }
  },
  43336: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => jx,
      f: () => Tx,
      g: () => fx,
      h: () => Nx
    });
    var rx = Ox(21),
      Kx = Ox(43340),
      hx = Ox(38598),
      cx = Ox(43349),
      Jx = Ox(43330),
      tx = Ox(43355),
      Sx = Ox(43367);

    function Dx(xx) {
      var Hx, Ox;
      const rx = (0, hx.g)();
      return rx ? null === (Hx = (0, Kx.b)(rx.api, xx[0], xx[1], xx[2])) || void 0 === Hx || null === (Ox = Hx.persisted) || void 0 === Ox ? void 0 : Ox.shared : void 0
    }

    function ox(xx) {
      return `${xx[0]},${xx[1]},${xx[2]}`
    }
    const ix = new Map;
    let Xx = null,
      Ix = 0;

    function jx() {
      return Ix
    }

    function Nx(xx) {
      const Hx = null !== Xx && Xx.key === ox(xx.pos) ? Xx.type : null;
      if (null === Hx) return xx;
      let Ox = null;
      if ("Iron" === Hx) {
        const {
          cachedPasskey: Hx,
          ...rx
        } = Ax(xx.pos);
        Ox = {
          Lc: null !== Hx && void 0 !== Hx ? Hx : [0, 0, 0, 0],
          ...rx
        }
      }
      return {
        ...xx,
        type: Hx,
        ironChest: Ox
      }
    }

    function Ax(xx) {
      const Hx = Dx(xx),
        Ox = null === Hx || void 0 === Hx ? void 0 : Hx.ownerDbId,
        rx = function(xx) {
          var Hx;
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dx(xx);
          const rx = ox(xx),
            Kx = ix.get(rx);
          return Kx ? Kx.lastOpened < (null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.passkeyLastUpdated) && void 0 !== Hx ? Hx : 0) ? (ix.delete(rx), null) : [...Kx.Lc] : null
        }(xx, Hx);
      return void 0 === Ox ? {
        cachedPasskey: rx
      } : {
        ownerDbId: Ox,
        cachedPasskey: rx
      }
    }(0, Sx.j)(cx.c, (xx => {
      const Hx = (0, tx.e)(cx.c, xx);
      if (!(0, tx.b)(Hx) || Hx.Yx) return;
      if (Ix++, !Hx.Ax || null === Hx.zx) return void(Xx = null);
      const Ox = ox(Hx.zx);
      Xx = {
        key: Ox,
        type: Hx.Px
      }, null !== Hx.Wx && ix.set(Ox, {
        Lc: [...Hx.Wx],
        lastOpened: Date.now()
      })
    })), (0, Sx.d)((() => {
      ix.clear(), Xx = null, Ix++
    })), (0, Sx.g)((() => {
      null !== Xx && (Xx = null, Ix++, rx.j.ao("chestToggleFromServer", !1, !0))
    }));
    const fx = {
        boardEditRequested: {
          watch: xx => (0, rx.m)("EditBoard", (Hx => {
            let {
              pos: Ox
            } = Hx;
            if (null === Ox) return void xx(null);
            const rx = (0, hx.g)(),
              Kx = (0, hx.q)();
            rx && Kx && xx(Kx.readBoardToEdit(rx.api, rx.chunks, Ox))
          }))
        },
        ironChestOpenRequested: {
          watch: xx => (0, rx.m)("OpenIronChest", (Hx => {
            let {
              pos: Ox
            } = Hx;
            xx(function(xx) {
              return {
                pos: xx,
                ...Ax(xx)
              }
            }(Ox))
          }))
        }
      },
      Tx = {
        writeOnBoard(xx) {
          var Hx;
          let {
            pos: Ox,
            text: rx,
            AJ: Kx,
            textSize: cx
          } = xx;
          null === (Hx = (0, hx.g)()) || void 0 === Hx || Hx.send(Jx.c.UpdateBoard, (0, Jx.M)({
            jJ: Ox,
            NJ: rx,
            AJ: Kx,
            fJ: cx
          }))
        },
        writeBook(xx) {
          var Hx;
          let {
            pages: Ox,
            title: rx,
            published: Kx
          } = xx;
          null === (Hx = (0, hx.g)()) || void 0 === Hx || Hx.send(Jx.c.UpdateBook, (0, Jx.N)({
            zc: Ox,
            Wc: rx,
            Yc: Kx
          }))
        },
        writeNameTag(xx) {
          var Hx;
          null === (Hx = (0, hx.g)()) || void 0 === Hx || Hx.send(Jx.c.UpdateNameTag, xx)
        },
        setCustomLobbyBlock(xx) {
          let {
            pos: Hx,
            blockName: Ox
          } = xx;
          const rx = (0, hx.q)(),
            Kx = (0, hx.g)();
          rx && Kx && Kx.send(Jx.c.SetCustomLobbyBlock, (0, Jx.D)({
            uJ: rx.blockIdOf(Ox),
            FJ: Hx
          }))
        }
      }
  },
  43383: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx,
      f: () => cx,
      g: () => Jx
    });
    var rx = Ox(43324),
      Kx = Ox(5939),
      hx = Ox(38598);

    function cx() {
      var xx;
      const Hx = null === (xx = (0, hx.g)()) || void 0 === xx ? void 0 : xx.api.localId;
      return void 0 === Hx || Hx === rx.bd ? null : String(Hx)
    }

    function Jx(xx) {
      const Hx = (0, hx.g)();
      if (null !== Hx) return xx(Hx);
      let Ox = null;
      const rx = (0, Kx.q)((() => {
        const Hx = (0, hx.g)();
        null !== Hx && null === Ox && (rx(), Ox = xx(Hx))
      }));
      return () => {
        var xx;
        rx(), null === (xx = Ox) || void 0 === xx || xx()
      }
    }

    function tx(xx, Hx, Ox) {
      return {
        current: () => {
          const Ox = (0, hx.g)();
          return null === Ox ? Hx : xx(Ox)()
        },
        watch: Hx => Jx((rx => {
          const Kx = xx(rx);
          let hx = Kx();
          return Hx(hx), Ox((() => {
            const xx = Kx();
            xx !== hx && (hx = xx, Hx(xx))
          }))
        }))
      }
    }
  },
  43374: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Sx
    });
    var rx = Ox(38598),
      Kx = Ox(43383),
      hx = Ox(43389);

    function cx() {
      var xx, Hx;
      return null !== (xx = null === (Hx = (0, rx.g)()) || void 0 === Hx ? void 0 : Hx.itemBridgeSources) && void 0 !== xx ? xx : hx.c
    }

    function Jx(xx) {
      return {
        current: () => cx().states[xx].current(),
        watch: Hx => (0, Kx.g)((Ox => {
          const rx = Ox.itemBridgeSources.states[xx];
          return Hx(rx.current()), rx.watch(Hx)
        }))
      }
    }

    function tx(xx) {
      return {
        watch: Hx => (0, Kx.g)((Ox => Ox.itemBridgeSources.events[xx].watch(Hx)))
      }
    }
    const Sx = {
      states: {
        inventory: Jx("inventory"),
        hotbar: Jx("hotbar"),
        crafting: Jx("crafting"),
        heldItemAim: Jx("heldItemAim")
      },
      events: {
        hotbarSlotRequested: tx("hotbarSlotRequested"),
        hotbarScrolled: tx("hotbarScrolled"),
        numberKeyPressed: tx("numberKeyPressed"),
        inventoryDropRequested: tx("inventoryDropRequested"),
        chestToggled: tx("chestToggled"),
        chestRefreshed: tx("chestRefreshed"),
        inventorySynced: tx("inventorySynced"),
        enchantingTableOpened: tx("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: xx => cx().commands.selectHotbarSlot(xx),
        removeInventoryItem: xx => cx().commands.removeInventoryItem(xx),
        swapInventorySlots: xx => cx().commands.swapInventorySlots(xx),
        moveInventoryItem: xx => cx().commands.moveInventoryItem(xx),
        quickMoveInventoryItem: xx => cx().commands.quickMoveInventoryItem(xx),
        closeChest: xx => cx().commands.closeChest(xx),
        focusCrafting: xx => cx().commands.focusCrafting(xx),
        craftRecipe: xx => cx().commands.craftRecipe(xx),
        salvageItem: xx => cx().commands.salvageItem(xx),
        enchantItem: xx => cx().commands.enchantItem(xx)
      },
      queries: {
        enchantingOffer: xx => cx().queries.enchantingOffer(xx)
      }
    }
  },
  43389: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => tx
    });
    var rx = Ox(42140),
      Kx = Ox(39157);

    function hx(xx) {
      return {
        current: () => xx,
        watch: () => () => {}
      }
    }

    function cx() {}
    const Jx = Object.freeze([0, 0, 0]),
      tx = {
        states: {
          health: hx({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: hx({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: hx({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: hx({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: hx({}),
          creativeVisibility: hx({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: hx(null),
          heldItemAim: hx({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: hx(!1),
          gliderBoostFuel: hx(0),
          flight: hx({
            canFly: !1,
            flying: !1
          }),
          crafting: hx({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: hx({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: hx({}),
          fullInventory: hx(!1),
          crosshairTarget: hx({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: hx(!0),
          freeCamera: hx({
            allowed: !1,
            movesFly: !1
          }),
          replay: hx(null),
          replayEdits: hx(null),
          replayRecorder: hx(Kx.d),
          replayVideoExporting: hx(!1)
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
          selectHotbarSlot: cx,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: cx,
          setInventoryOpen: cx,
          changeIronChestPasskey: cx,
          dragReplayCamera: cx,
          applyTemporaryThirdPerson: cx,
          holdEmoteWheel: cx,
          recordFlyingMiddleText: cx,
          focusCrafting: cx,
          craftRecipe: () => ({
            MJ: 0,
            Xt: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: cx,
          setShopOpen: cx,
          buyShopItem: cx,
          lobbyManage: cx,
          sendChatMessage: () => !1,
          ignorePlayer: cx,
          reportPlayer: cx,
          reportWorldCodeChat: cx,
          requestDiscordReportKey: cx,
          reportLobbyOrGame: cx,
          playEmote: cx,
          updateMyCosmetic: cx,
          writeOnBoard: cx,
          writeBook: cx,
          writeNameTag: cx,
          setCustomLobbyBlock: cx,
          openIronChest: cx,
          sendCodeCollab: cx,
          clickCodeBlock: cx,
          bindCustomButtonKeys: cx,
          pressCustomButton: cx,
          moveReplayFreecam: cx,
          holdReplayFreecamVertical: cx,
          respawn: cx,
          wakeUp: cx,
          requestLeaderboard: cx,
          completeTask: cx,
          setServerCookie: cx,
          answerUiRequest: cx,
          chooseRewardedAd: cx,
          setCameraZoom: cx,
          setFreeCameraMovesFly: cx,
          setBlockHighlight: cx,
          setCrosshairInteractPrompt: cx,
          setLookSensitivity: cx,
          replayAction: cx,
          setReplayPlaying: cx,
          seekReplay: cx,
          setReplayCameraMode: cx,
          syncReplayCameraMode: cx,
          setReplayCameraKeyframe: cx,
          moveReplayCameraKeyframe: cx,
          deleteReplayCameraKeyframes: cx,
          setReplayPlaybackMark: cx,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: cx,
          exportReplayVideo: cx,
          toggleRecording: cx,
          saveClip: cx,
          setRecorderPrefs: cx,
          setReplayViewerOpen: cx
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => rx.c,
          worldCodeAiGameState: () => rx.f
        },
        lookups: {
          localPos: () => Jx,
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
  43328: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Fx,
      c: () => Yx,
      f: () => ux,
      j: () => Wx,
      l: () => Px
    });
    var rx = Ox(41632),
      Kx = Ox(1399),
      hx = Ox(2336),
      cx = Ox(2346),
      Jx = Ox(4787),
      tx = Ox(39159),
      Sx = Ox(1602),
      Dx = Ox(38598),
      ox = Ox(5983),
      ix = Ox(3594),
      Xx = Ox(43330),
      Ix = Ox(43336),
      jx = Ox(43374);
    let Nx = null;

    function Ax(xx) {
      const Hx = new Map,
        Ox = Ox => {
          if ("string" !== typeof Ox) return;
          let rx = Hx.get(Ox);
          return void 0 === rx && (rx = xx(Ox), void 0 !== rx && Hx.set(Ox, rx)), rx
        };
      return new Proxy({}, {
        get: (xx, Hx) => Ox(Hx),
        has: (xx, Hx) => void 0 !== Ox(Hx)
      })
    }

    function fx(xx) {
      const Hx = (0, Jx.e)(xx);
      return void 0 !== Hx && (0, Jx.i)(Hx) === xx
    }

    function Tx(xx) {
      var Hx;
      const Ox = null === (Hx = (0, Dx.g)()) || void 0 === Hx ? void 0 : Hx.tables;
      if (void 0 === Ox || !fx(xx)) return;
      const rx = {
          displayName: Ox.getDisplayName(xx)
        },
        Kx = Ox.getItemStat(xx, "description");
      void 0 !== Kx && null !== Kx && (rx.description = Kx);
      const {
        rootName: hx
      } = Ox.getMetaInfo(xx);
      hx !== xx && (rx.rootName = hx);
      const cx = Ox.getItemStat(xx, "armourReduction");
      return void 0 !== cx && null !== cx && (rx.armourReduction = cx), rx
    }(0, Dx.u)((xx => {
      Nx = xx
    }));
    const ax = (0, cx.j)("DisplayName", "Description");

    function Px() {
      return Boolean(hx.b.get("useInventory") && hx.b.get("useFullInventory"))
    }
    let zx = null;
    const Wx = {
        inventory: function() {
          const xx = jx.b.states.inventory;
          let Hx = null;
          const Ox = xx => {
            var Ox;
            return null === xx.chest ? xx : ((null === (Ox = Hx) || void 0 === Ox ? void 0 : Ox.from) === xx && Hx.chestVersion === (0, Ix.e)() || (Hx = {
              from: xx,
              chestVersion: (0, Ix.e)(),
              view: {
                ...xx,
                chest: (0, Ix.h)(xx.chest)
              }
            }), Hx.view)
          };
          return {
            current: () => Ox(xx.current()),
            watch: Hx => xx.watch((xx => {
              Hx(Ox(xx))
            }))
          }
        }(),
        crafting: jx.b.states.crafting,
        stationItems: {
          current() {
            var xx;
            return (null === (xx = zx) || void 0 === xx ? void 0 : xx.namesVersion) !== (0, Jx.m)() && (zx = {
              namesVersion: (0, Jx.m)(),
              items: {
                enchantable: Ax((xx => {
                  const Hx = (0, Jx.e)(xx);
                  return void 0 !== Hx && null !== Nx && Nx.enchantmentPerksOf(Hx).length > 0 || void 0
                })),
                salvageable: Ax((xx => !(!fx(xx) || null === (0, tx.d)(xx)) || void 0))
              }
            }), zx.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let xx = null;
          const Hx = () => {
            var Hx;
            return (null === (Hx = xx) || void 0 === Hx ? void 0 : Hx.namesVersion) !== (0, Jx.m)() && (xx = {
              namesVersion: (0, Jx.m)(),
              infos: Ax(Tx)
            }), xx.infos
          };
          return {
            current: Hx,
            watch: Ox => (0, cx.v)((rx => {
              rx.some(ax) && (xx = null, Ox(Hx()))
            }))
          }
        }(),
        creativeVisibility: (0, cx.p)((function() {
          const xx = {};
          for (const Kx of null !== (Hx = null === (Ox = Nx) || void 0 === Ox ? void 0 : Ox.creativeItemIds()) && void 0 !== Hx ? Hx : []) {
            var Hx, Ox, cx, tx;
            const Sx = (0, Jx.i)(Kx);
            if (void 0 === Sx) continue;
            const Dx = null !== (cx = hx.b.get((0, rx.f)(Sx, "showInCreativeInven"))) && void 0 !== cx ? cx : null === (tx = Nx) || void 0 === tx ? void 0 : tx.showInCreativeInvenOf(Kx);
            "boolean" === typeof Dx && (xx[Sx] = Dx)
          }
          return {
            publicLobby: (0, Kx.I)((0, Sx.c)().lobbyName),
            shownInGame: xx
          }
        }), ["connectedGameChanged"], (0, cx.j)("ShowInCreativeInven")),
        fullInventory: (0, cx.p)(Px, [], (0, cx.n)("useInventory", "useFullInventory"))
      },
      Yx = {
        inventoryDropRequested: jx.b.events.inventoryDropRequested,
        chestToggled: jx.b.events.chestToggled,
        chestRefreshed: jx.b.events.chestRefreshed,
        inventorySynced: jx.b.events.inventorySynced,
        enchantingTableOpened: jx.b.events.enchantingTableOpened
      },
      Fx = {
        removeInventoryItem: jx.b.commands.removeInventoryItem,
        swapInventorySlots: jx.b.commands.swapInventorySlots,
        moveInventoryItem: jx.b.commands.moveInventoryItem,
        quickMoveInventoryItem: jx.b.commands.quickMoveInventoryItem,
        closeChest: jx.b.commands.closeChest,
        setInventoryOpen(xx) {
          (0, ox.l)(ix.z.InventoryOpen, xx ? ix.z.InventoryOpen : 0)
        },
        focusCrafting: jx.b.commands.focusCrafting,
        craftRecipe: jx.b.commands.craftRecipe,
        salvageItem: jx.b.commands.salvageItem,
        enchantItem: jx.b.commands.enchantItem,
        changeIronChestPasskey(xx) {
          var Hx;
          let {
            pos: Ox,
            Lc: rx
          } = xx;
          null === (Hx = (0, Dx.g)()) || void 0 === Hx || Hx.send(Xx.c.ChangeIronChestPasskey, (0, Xx.i)({
            zx: Ox,
            Lc: rx
          }))
        },
        openIronChest(xx) {
          var Hx;
          let {
            pos: Ox,
            Lc: rx
          } = xx;
          null === (Hx = (0, Dx.g)()) || void 0 === Hx || Hx.send(Xx.c.OpenIronChest, (0, Xx.x)({
            zx: Ox,
            Lc: rx
          }))
        }
      },
      ux = {
        enchantingOffer: jx.b.queries.enchantingOffer
      }
  },
  38560: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      f: () => Dx,
      j: () => cx,
      l: () => Kx,
      p: () => Jx,
      s: () => Sx
    });
    class rx extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Kx(xx) {
      return xx instanceof RangeError && /call stack/i.test(xx.message) || xx instanceof Error && "InternalError" === xx.name && /recursion/i.test(xx.message)
    }
    const hx = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function cx(xx) {
      var Hx;
      return xx instanceof WebAssembly.RuntimeError || xx instanceof rx || Kx(xx) && hx.test(null !== (Hx = xx.stack) && void 0 !== Hx ? Hx : "")
    }

    function Jx(xx, Hx) {
      if (cx(xx)) throw xx;
      console.error(Hx, xx)
    }

    function tx(xx, Hx, Ox, Kx, hx) {
      if (Hx % Kx !== 0 || Hx + Ox > xx.byteLength) throw new rx(`${hx}: ${Ox} bytes at ${Hx}, ${Kx}-aligned, outside ${xx.byteLength} bytes of memory`)
    }

    function Sx(xx, Hx, Ox, rx, Kx) {
      return 0 === Ox ? null : (tx(Hx, Ox, rx * xx.BYTES_PER_ELEMENT, xx.BYTES_PER_ELEMENT, Kx), new xx(Hx, Ox, rx))
    }

    function Dx(xx, Hx, Ox, rx, Kx) {
      return 0 === Hx ? null : (tx(xx, Hx, Ox, rx, Kx), new DataView(xx, Hx, Ox))
    }
  },
  38598: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      e: () => Ax,
      g: () => jx,
      k: () => Nx,
      n: () => ix,
      o: () => Xx,
      q: () => Dx,
      u: () => ox,
      v: () => Ix
    });
    class rx extends Error {
      constructor(xx) {
        super(`the join's code did not load: ${xx instanceof Error?xx.message:String(xx)}`, {
          cause: xx
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === xx || void 0 === xx ? void 0 : xx.request
      }
    }
    let Kx = null,
      hx = null,
      cx = null;
    const Jx = [];
    let tx = null;

    function Sx(xx, Hx) {
      try {
        xx(Hx)
      } catch (Ox) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Ox)
      }
    }

    function Dx() {
      return tx
    }

    function ox(xx) {
      Jx.push(xx), null !== tx && Sx(xx, tx)
    }

    function ix(xx) {
      return Kx ??= Promise.all([Ox.e(86), Ox.e(114), Ox.e(89), Ox.e(173), Ox.e(92), Ox.e(227), Ox.e(261), Ox.e(113), Ox.e(246), Ox.e(137), Ox.e(251), Ox.e(313), Ox.e(250), Ox.e(226), Ox.e(51), Ox.e(184), Ox.e(216), Ox.e(217), Ox.e(287), Ox.e(138), Ox.e(104), Ox.e(70)]).then((() => Ox(44500))).then((Hx => {
        Hx.loadAudio(xx), tx = Hx;
        for (const xx of Jx) Sx(xx, Hx);
        return Hx
      })).catch((xx => {
        throw Kx = null, xx
      })), Kx
    }
    async function Xx(xx, Hx) {
      try {
        const Ox = await ix(xx);
        await Ox.loadClientGame(Hx)
      } catch (Ox) {
        throw new rx(Ox)
      }
    }

    function Ix(xx, Hx) {
      hx = {
        running: xx,
        shell: Hx
      }
    }

    function jx() {
      return cx
    }
    async function Nx(xx) {
      const Hx = hx;
      if ((null === Hx || void 0 === Hx ? void 0 : Hx.running) !== xx) throw new Error("the core's session has ended");
      const Ox = await ix(Hx.shell.audio).catch((xx => {
        throw new rx(xx)
      }));
      if (null !== cx) return cx;
      if (hx !== Hx || xx.isStopped) throw new Error("the core stopped while the game code loaded");
      if (cx = Ox.startGameHost(xx, Hx.shell), null === cx) throw new Error("the core's shared tables didn't read, so the game can't start");
      return cx
    }

    function Ax() {
      null !== cx && (null !== tx ? tx.endGameHost(cx) : cx.closeGame()), cx = null, hx = null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);