export const id = 275;
export const ids = [275];
export const modules = {
  43536: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Vb
    });
    const Yb = "The world isn't loaded, so no blocks can be seen.",
      Vb = "The world isn't loaded, so nothing in it can be seen."
  },
  42789: (bb, Lb, Qb) => {
    function Yb(bb) {
      return !(!bb.lobbyLeaderboardInfo && !bb.lobbyManage)
    }
    Qb.d(Lb, {
      d: () => Yb
    })
  },
  40306: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      e: () => Yb
    });
    const Yb = 3,
      Vb = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40310: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      f: () => Vb
    });
    let Yb = () => null;

    function Vb(bb) {
      Yb = bb
    }

    function Hb(bb, Lb) {
      return Yb(bb, Lb)
    }
  },
  44791: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Tb,
      d: () => lb,
      g: () => ab,
      j: () => kb
    });
    var Yb = Qb(30),
      Vb = Qb(44794),
      Hb = Qb(39482),
      Sb = Qb(44797),
      rb = Qb(44786),
      fb = Qb(44801),
      mb = Qb(44813);

    function Ab(bb) {
      var Lb, Qb;
      const Yb = (0, Hb.e)();
      return Yb ? null === (Lb = (0, Vb.b)(Yb.api, bb[0], bb[1], bb[2])) || void 0 === Lb || null === (Qb = Lb.persisted) || void 0 === Qb ? void 0 : Qb.shared : void 0
    }

    function Fb(bb) {
      return `${bb[0]},${bb[1]},${bb[2]}`
    }
    const wb = new Map;
    let Xb = null,
      Gb = 0;

    function Tb() {
      return Gb
    }

    function kb(bb) {
      const Lb = null !== Xb && Xb.key === Fb(bb.pos) ? Xb.type : null;
      if (null === Lb) return bb;
      let Qb = null;
      if ("Iron" === Lb) {
        const {
          cachedPasskey: Lb,
          ...Yb
        } = ib(bb.pos);
        Qb = {
          sr: null !== Lb && void 0 !== Lb ? Lb : [0, 0, 0, 0],
          ...Yb
        }
      }
      return {
        ...bb,
        type: Lb,
        ironChest: Qb
      }
    }

    function ib(bb) {
      const Lb = Ab(bb),
        Qb = null === Lb || void 0 === Lb ? void 0 : Lb.ownerDbId,
        Yb = function(bb) {
          var Lb;
          let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ab(bb);
          const Yb = Fb(bb),
            Vb = wb.get(Yb);
          return Vb ? Vb.lastOpened < (null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.passkeyLastUpdated) && void 0 !== Lb ? Lb : 0) ? (wb.delete(Yb), null) : [...Vb.sr] : null
        }(bb, Lb);
      return void 0 === Qb ? {
        cachedPasskey: Yb
      } : {
        ownerDbId: Qb,
        cachedPasskey: Yb
      }
    }(0, mb.l)(Sb.d, (bb => {
      const Lb = (0, fb.g)(Sb.d, bb);
      if (!(0, fb.e)(Lb) || Lb.VL) return;
      if (Gb++, !Lb.Rb || null === Lb.QL) return void(Xb = null);
      const Qb = Fb(Lb.QL);
      Xb = {
        key: Qb,
        type: Lb.LL
      }, null !== Lb.YL && wb.set(Qb, {
        sr: [...Lb.YL],
        lastOpened: Date.now()
      })
    })), (0, mb.f)((() => {
      wb.clear(), Xb = null, Gb++
    })), (0, mb.h)((() => {
      null !== Xb && (Xb = null, Gb++, Yb.i.YF("chestToggleFromServer", !1, !0))
    }));
    const ab = {
        boardEditRequested: {
          watch: bb => (0, Yb.j)("EditBoard", (Lb => {
            let {
              pos: Qb
            } = Lb;
            if (null === Qb) return void bb(null);
            const Yb = (0, Hb.e)(),
              Vb = (0, Hb.n)();
            Yb && Vb && bb(Vb.readBoardToEdit(Yb.api, Yb.chunks, Qb))
          }))
        },
        ironChestOpenRequested: {
          watch: bb => (0, Yb.j)("OpenIronChest", (Lb => {
            let {
              pos: Qb
            } = Lb;
            bb(function(bb) {
              return {
                pos: bb,
                ...ib(bb)
              }
            }(Qb))
          }))
        }
      },
      lb = {
        writeOnBoard(bb) {
          var Lb;
          let {
            pos: Qb,
            text: Yb,
            yS: Vb,
            textSize: Sb
          } = bb;
          null === (Lb = (0, Hb.e)()) || void 0 === Lb || Lb.send(rb.e.UpdateBoard, (0, rb.cb)({
            uS: Qb,
            cS: Yb,
            yS: Vb,
            WS: Sb
          }))
        },
        writeBook(bb) {
          var Lb;
          let {
            pages: Qb,
            title: Yb,
            published: Vb
          } = bb;
          null === (Lb = (0, Hb.e)()) || void 0 === Lb || Lb.send(rb.e.UpdateBook, (0, rb.gb)({
            iA: Qb,
            aA: Yb,
            lA: Vb
          }))
        },
        writeNameTag(bb) {
          var Lb;
          null === (Lb = (0, Hb.e)()) || void 0 === Lb || Lb.send(rb.e.UpdateNameTag, bb)
        },
        setCustomLobbyBlock(bb) {
          let {
            pos: Lb,
            blockName: Qb
          } = bb;
          const Yb = (0, Hb.n)(),
            Vb = (0, Hb.e)();
          Yb && Vb && Vb.send(rb.e.SetCustomLobbyBlock, (0, rb.S)({
            wA: Yb.blockIdOf(Qb),
            FA: Lb
          }))
        }
      }
  },
  44822: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb,
      f: () => Sb,
      j: () => rb
    });
    var Yb = Qb(44771),
      Vb = Qb(6805),
      Hb = Qb(39482);

    function Sb() {
      var bb;
      const Lb = null === (bb = (0, Hb.e)()) || void 0 === bb ? void 0 : bb.api.localId;
      return void 0 === Lb || Lb === Yb.kd ? null : String(Lb)
    }

    function rb(bb) {
      const Lb = (0, Hb.e)();
      if (null !== Lb) return bb(Lb);
      let Qb = null;
      const Yb = (0, Vb.s)((() => {
        const Lb = (0, Hb.e)();
        null !== Lb && null === Qb && (Yb(), Qb = bb(Lb))
      }));
      return () => {
        var bb;
        Yb(), null === (bb = Qb) || void 0 === bb || bb()
      }
    }

    function fb(bb, Lb, Qb) {
      return {
        current: () => {
          const Qb = (0, Hb.e)();
          return null === Qb ? Lb : bb(Qb)()
        },
        watch: Lb => rb((Yb => {
          const Vb = bb(Yb);
          let Hb = Vb();
          return Lb(Hb), Qb((() => {
            const bb = Vb();
            bb !== Hb && (Hb = bb, Lb(bb))
          }))
        }))
      }
    }
  },
  44816: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb
    });
    var Yb = Qb(39482),
      Vb = Qb(44822),
      Hb = Qb(44828);

    function Sb() {
      var bb, Lb;
      return null !== (bb = null === (Lb = (0, Yb.e)()) || void 0 === Lb ? void 0 : Lb.itemBridgeSources) && void 0 !== bb ? bb : Hb.d
    }

    function rb(bb) {
      return {
        current: () => Sb().states[bb].current(),
        watch: Lb => (0, Vb.j)((Qb => {
          const Yb = Qb.itemBridgeSources.states[bb];
          return Lb(Yb.current()), Yb.watch(Lb)
        }))
      }
    }

    function fb(bb) {
      return {
        watch: Lb => (0, Vb.j)((Qb => Qb.itemBridgeSources.events[bb].watch(Lb)))
      }
    }
    const mb = {
      states: {
        inventory: rb("inventory"),
        hotbar: rb("hotbar"),
        crafting: rb("crafting"),
        heldItemAim: rb("heldItemAim")
      },
      events: {
        hotbarSlotRequested: fb("hotbarSlotRequested"),
        hotbarScrolled: fb("hotbarScrolled"),
        numberKeyPressed: fb("numberKeyPressed"),
        inventoryDropRequested: fb("inventoryDropRequested"),
        chestToggled: fb("chestToggled"),
        chestRefreshed: fb("chestRefreshed"),
        inventorySynced: fb("inventorySynced"),
        enchantingTableOpened: fb("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: bb => Sb().commands.selectHotbarSlot(bb),
        removeInventoryItem: bb => Sb().commands.removeInventoryItem(bb),
        swapInventorySlots: bb => Sb().commands.swapInventorySlots(bb),
        moveInventoryItem: bb => Sb().commands.moveInventoryItem(bb),
        quickMoveInventoryItem: bb => Sb().commands.quickMoveInventoryItem(bb),
        closeChest: bb => Sb().commands.closeChest(bb),
        focusCrafting: bb => Sb().commands.focusCrafting(bb),
        craftRecipe: bb => Sb().commands.craftRecipe(bb),
        salvageItem: bb => Sb().commands.salvageItem(bb),
        enchantItem: bb => Sb().commands.enchantItem(bb)
      },
      queries: {
        enchantingOffer: bb => Sb().queries.enchantingOffer(bb)
      }
    }
  },
  44828: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb
    });
    var Yb = Qb(43536),
      Vb = Qb(40306);

    function Hb(bb) {
      return {
        current: () => bb,
        watch: () => () => {}
      }
    }

    function Sb() {}
    const rb = Object.freeze([0, 0, 0]),
      fb = {
        states: {
          health: Hb({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Hb({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Hb({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Hb({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Hb({}),
          creativeVisibility: Hb({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Hb(null),
          heldItemAim: Hb({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Hb(!1),
          gliderBoostFuel: Hb(0),
          flight: Hb({
            canFly: !1,
            flying: !1
          }),
          crafting: Hb({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Hb({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Hb({}),
          fullInventory: Hb(!1),
          crosshairTarget: Hb({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Hb(!0),
          freeCamera: Hb({
            allowed: !1,
            movesFly: !1
          }),
          replay: Hb(null),
          replayEdits: Hb(null),
          replayRecorder: Hb(Vb.d),
          replayVideoExporting: Hb(!1)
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
          selectHotbarSlot: Sb,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Sb,
          setInventoryOpen: Sb,
          changeIronChestPasskey: Sb,
          dragReplayCamera: Sb,
          applyTemporaryThirdPerson: Sb,
          holdEmoteWheel: Sb,
          recordFlyingMiddleText: Sb,
          focusCrafting: Sb,
          craftRecipe: () => ({
            mr: 0,
            kA: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Sb,
          setShopOpen: Sb,
          buyShopItem: Sb,
          saveBedwarsQuickBuy: Sb,
          lobbyManage: Sb,
          sendChatMessage: () => !1,
          ignorePlayer: Sb,
          reportPlayer: Sb,
          reportWorldCodeChat: Sb,
          requestDiscordReportKey: Sb,
          reportLobbyOrGame: Sb,
          playEmote: Sb,
          updateMyCosmetic: Sb,
          writeOnBoard: Sb,
          writeBook: Sb,
          writeNameTag: Sb,
          setCustomLobbyBlock: Sb,
          openIronChest: Sb,
          sendCodeCollab: Sb,
          clickCodeBlock: Sb,
          bindCustomButtonKeys: Sb,
          pressCustomButton: Sb,
          moveReplayFreecam: Sb,
          holdReplayFreecamVertical: Sb,
          respawn: Sb,
          wakeUp: Sb,
          requestLeaderboard: Sb,
          completeTask: Sb,
          setServerCookie: Sb,
          achievementRequest: Sb,
          answerUiRequest: Sb,
          chooseRewardedAd: Sb,
          setCameraZoom: Sb,
          setFreeCameraMovesFly: Sb,
          setBlockHighlight: Sb,
          setCrosshairInteractPrompt: Sb,
          setLookSensitivity: Sb,
          replayAction: Sb,
          setReplayPlaying: Sb,
          seekReplay: Sb,
          setReplayCameraMode: Sb,
          syncReplayCameraMode: Sb,
          setReplayCameraKeyframe: Sb,
          moveReplayCameraKeyframe: Sb,
          deleteReplayCameraKeyframes: Sb,
          setReplayPlaybackMark: Sb,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Sb,
          exportReplayVideo: Sb,
          toggleRecording: Sb,
          saveClip: Sb,
          setRecorderPrefs: Sb,
          setReplayViewerOpen: Sb
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Yb.b,
          worldCodeAiGameState: () => Yb.d
        },
        lookups: {
          localPos: () => rb,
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
  44780: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => gb,
      i: () => Pb,
      l: () => Jb,
      o: () => zb,
      r: () => sb
    });
    var Yb = Qb(42933),
      Vb = Qb(424),
      Hb = Qb(2454),
      Sb = Qb(2464),
      rb = Qb(5354),
      fb = Qb(40310),
      mb = Qb(1676),
      Ab = Qb(39482),
      Fb = Qb(6832),
      wb = Qb(3789),
      Xb = Qb(44786),
      Gb = Qb(44791),
      Tb = Qb(44816);
    let kb = null;

    function ib(bb) {
      const Lb = new Map,
        Qb = Qb => {
          if ("string" !== typeof Qb) return;
          let Yb = Lb.get(Qb);
          return void 0 === Yb && (Yb = bb(Qb), void 0 !== Yb && Lb.set(Qb, Yb)), Yb
        };
      return new Proxy({}, {
        get: (bb, Lb) => Qb(Lb),
        has: (bb, Lb) => void 0 !== Qb(Lb)
      })
    }

    function ab(bb) {
      const Lb = (0, rb.c)(bb);
      return void 0 !== Lb && (0, rb.d)(Lb) === bb
    }

    function lb(bb) {
      var Lb;
      const Qb = null === (Lb = (0, Ab.e)()) || void 0 === Lb ? void 0 : Lb.tables;
      if (void 0 === Qb || !ab(bb)) return;
      const Yb = {
          displayName: Qb.getDisplayName(bb)
        },
        Vb = Qb.getItemStat(bb, "description");
      void 0 !== Vb && null !== Vb && (Yb.description = Vb);
      const {
        rootName: Hb
      } = Qb.getMetaInfo(bb);
      Hb !== bb && (Yb.rootName = Hb);
      const Sb = Qb.getItemStat(bb, "armourReduction");
      return void 0 !== Sb && null !== Sb && (Yb.armourReduction = Sb), Yb
    }(0, Ab.q)((bb => {
      kb = bb
    }));
    const Nb = (0, Sb.i)("DisplayName", "Description");

    function sb() {
      return Boolean(Hb.b.get("useInventory") && Hb.b.get("useFullInventory"))
    }
    let xb = null;
    const zb = {
        inventory: function() {
          const bb = Tb.b.states.inventory;
          let Lb = null;
          const Qb = bb => {
            var Qb;
            return null === bb.chest ? bb : ((null === (Qb = Lb) || void 0 === Qb ? void 0 : Qb.from) === bb && Lb.chestVersion === (0, Gb.b)() || (Lb = {
              from: bb,
              chestVersion: (0, Gb.b)(),
              view: {
                ...bb,
                chest: (0, Gb.j)(bb.chest)
              }
            }), Lb.view)
          };
          return {
            current: () => Qb(bb.current()),
            watch: Lb => bb.watch((bb => {
              Lb(Qb(bb))
            }))
          }
        }(),
        crafting: Tb.b.states.crafting,
        stationItems: {
          current() {
            var bb;
            return (null === (bb = xb) || void 0 === bb ? void 0 : bb.namesVersion) !== (0, rb.e)() && (xb = {
              namesVersion: (0, rb.e)(),
              items: {
                enchantable: ib((bb => {
                  const Lb = (0, rb.c)(bb);
                  return void 0 !== Lb && null !== kb && kb.enchantmentPerksOf(Lb).length > 0 || void 0
                })),
                salvageable: ib((bb => !(!ab(bb) || null === (0, fb.d)(bb)) || void 0))
              }
            }), xb.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let bb = null;
          const Lb = () => {
            var Lb;
            return (null === (Lb = bb) || void 0 === Lb ? void 0 : Lb.namesVersion) !== (0, rb.e)() && (bb = {
              namesVersion: (0, rb.e)(),
              infos: ib(lb)
            }), bb.infos
          };
          return {
            current: Lb,
            watch: Qb => (0, Sb.t)((Yb => {
              Yb.some(Nb) && (bb = null, Qb(Lb()))
            }))
          }
        }(),
        creativeVisibility: (0, Sb.o)((function() {
          const bb = {};
          for (const Vb of null !== (Lb = null === (Qb = kb) || void 0 === Qb ? void 0 : Qb.creativeItemIds()) && void 0 !== Lb ? Lb : []) {
            var Lb, Qb, Sb, fb;
            const mb = (0, rb.d)(Vb);
            if (void 0 === mb) continue;
            const Ab = null !== (Sb = Hb.b.get((0, Yb.e)(mb, "showInCreativeInven"))) && void 0 !== Sb ? Sb : null === (fb = kb) || void 0 === fb ? void 0 : fb.showInCreativeInvenOf(Vb);
            "boolean" === typeof Ab && (bb[mb] = Ab)
          }
          return {
            publicLobby: (0, Vb.F)((0, mb.e)().lobbyName),
            shownInGame: bb
          }
        }), ["connectedGameChanged"], (0, Sb.i)("ShowInCreativeInven")),
        fullInventory: (0, Sb.o)(sb, [], (0, Sb.l)("useInventory", "useFullInventory"))
      },
      Pb = {
        inventoryDropRequested: Tb.b.events.inventoryDropRequested,
        chestToggled: Tb.b.events.chestToggled,
        chestRefreshed: Tb.b.events.chestRefreshed,
        inventorySynced: Tb.b.events.inventorySynced,
        enchantingTableOpened: Tb.b.events.enchantingTableOpened
      },
      gb = {
        removeInventoryItem: Tb.b.commands.removeInventoryItem,
        swapInventorySlots: Tb.b.commands.swapInventorySlots,
        moveInventoryItem: Tb.b.commands.moveInventoryItem,
        quickMoveInventoryItem: Tb.b.commands.quickMoveInventoryItem,
        closeChest: Tb.b.commands.closeChest,
        setInventoryOpen(bb) {
          (0, Fb.i)(wb.t.InventoryOpen, bb ? wb.t.InventoryOpen : 0)
        },
        focusCrafting: Tb.b.commands.focusCrafting,
        craftRecipe: Tb.b.commands.craftRecipe,
        salvageItem: Tb.b.commands.salvageItem,
        enchantItem: Tb.b.commands.enchantItem,
        changeIronChestPasskey(bb) {
          var Lb;
          let {
            pos: Qb,
            sr: Yb
          } = bb;
          null === (Lb = (0, Ab.e)()) || void 0 === Lb || Lb.send(Xb.e.ChangeIronChestPasskey, (0, Xb.k)({
            QL: Qb,
            sr: Yb
          }))
        },
        openIronChest(bb) {
          var Lb;
          let {
            pos: Qb,
            sr: Yb
          } = bb;
          null === (Lb = (0, Ab.e)()) || void 0 === Lb || Lb.send(Xb.e.OpenIronChest, (0, Xb.G)({
            QL: Qb,
            sr: Yb
          }))
        }
      },
      Jb = {
        enchantingOffer: Tb.b.queries.enchantingOffer
      }
  },
  39446: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Ab,
      e: () => Sb,
      h: () => Vb,
      l: () => rb,
      n: () => mb
    });
    class Yb extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Vb(bb) {
      return bb instanceof RangeError && /call stack/i.test(bb.message) || bb instanceof Error && "InternalError" === bb.name && /recursion/i.test(bb.message)
    }
    const Hb = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Sb(bb) {
      var Lb;
      return bb instanceof WebAssembly.RuntimeError || bb instanceof Yb || Vb(bb) && Hb.test(null !== (Lb = bb.stack) && void 0 !== Lb ? Lb : "")
    }

    function rb(bb, Lb) {
      if (Sb(bb)) throw bb;
      console.error(Lb, bb)
    }

    function fb(bb, Lb, Qb, Vb, Hb) {
      if (Lb % Vb !== 0 || Lb + Qb > bb.byteLength) throw new Yb(`${Hb}: ${Qb} bytes at ${Lb}, ${Vb}-aligned, outside ${bb.byteLength} bytes of memory`)
    }

    function mb(bb, Lb, Qb, Yb, Vb) {
      return 0 === Qb ? null : (fb(Lb, Qb, Yb * bb.BYTES_PER_ELEMENT, bb.BYTES_PER_ELEMENT, Vb), new bb(Lb, Qb, Yb))
    }

    function Ab(bb, Lb, Qb, Yb, Vb) {
      return 0 === Lb ? null : (fb(bb, Lb, Qb, Yb, Vb), new DataView(bb, Lb, Qb))
    }
  },
  39482: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      c: () => ib,
      e: () => Tb,
      g: () => kb,
      k: () => wb,
      m: () => Xb,
      n: () => Ab,
      q: () => Fb,
      u: () => Gb
    });
    class Yb extends Error {
      constructor(bb) {
        super(`the join's code did not load: ${bb instanceof Error?bb.message:String(bb)}`, {
          cause: bb
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === bb || void 0 === bb ? void 0 : bb.request
      }
    }
    let Vb = null,
      Hb = null,
      Sb = null;
    const rb = [];
    let fb = null;

    function mb(bb, Lb) {
      try {
        bb(Lb)
      } catch (Qb) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Qb)
      }
    }

    function Ab() {
      return fb
    }

    function Fb(bb) {
      rb.push(bb), null !== fb && mb(bb, fb)
    }

    function wb(bb) {
      return Vb ??= Promise.all([Qb.e(93), Qb.e(126), Qb.e(96), Qb.e(180), Qb.e(100), Qb.e(245), Qb.e(285), Qb.e(124), Qb.e(273), Qb.e(104), Qb.e(145), Qb.e(269), Qb.e(103), Qb.e(340), Qb.e(244), Qb.e(341), Qb.e(55), Qb.e(187), Qb.e(117), Qb.e(230), Qb.e(146), Qb.e(342), Qb.e(77)]).then((() => Qb(46018))).then((Lb => {
        Lb.loadAudio(bb), fb = Lb;
        for (const bb of rb) mb(bb, Lb);
        return Lb
      })).catch((bb => {
        throw Vb = null, bb
      })), Vb
    }
    async function Xb(bb, Lb) {
      try {
        const Qb = await wb(bb);
        await Qb.loadClientGame(Lb)
      } catch (Qb) {
        throw new Yb(Qb)
      }
    }

    function Gb(bb, Lb) {
      Hb = {
        running: bb,
        shell: Lb
      }
    }

    function Tb() {
      return Sb
    }
    async function kb(bb) {
      const Lb = Hb;
      if ((null === Lb || void 0 === Lb ? void 0 : Lb.running) !== bb) throw new Error("the core's session has ended");
      const Qb = await wb(Lb.shell.audio).catch((bb => {
        throw new Yb(bb)
      }));
      if (null !== Sb) return Sb;
      if (Hb !== Lb || bb.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Sb = Qb.startGameHost(bb, Lb.shell), null === Sb) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Sb
    }

    function ib() {
      null !== Sb && (null !== fb ? fb.endGameHost(Sb) : Sb.closeGame()), Sb = null, Hb = null
    }
  },
  42933: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      e: () => rb
    });
    var Yb = Qb(445),
      Vb = Qb(6028);
    const Hb = new Set(Vb.l),
      Sb = new Map;

    function rb(bb, Lb) {
      let Qb = Sb.get(Lb);
      void 0 === Qb && (Qb = new Map, Sb.set(Lb, Qb));
      let Vb = Qb.get(bb);
      return void 0 === Vb && (Vb = `${bb}${(0,Yb.w)(Lb)}`, Qb.set(bb, Vb)), Vb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);