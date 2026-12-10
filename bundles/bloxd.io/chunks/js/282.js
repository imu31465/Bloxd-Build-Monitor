export const id = 282;
export const ids = [282];
export const modules = {
  44199: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      f: () => ON
    });
    const tN = "The world isn't loaded, so no blocks can be seen.",
      ON = "The world isn't loaded, so nothing in it can be seen."
  },
  43449: (NN, nN, eN) => {
    function tN(NN) {
      return !(!NN.lobbyLeaderboardInfo && !NN.lobbyManage)
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  40939: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      f: () => tN
    });
    const tN = 3,
      ON = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40944: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      f: () => ON
    });
    let tN = () => null;

    function ON(NN) {
      tN = NN
    }

    function VN(NN, nN) {
      return tN(NN, nN)
    }
  },
  45343: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => jN,
      e: () => XN,
      h: () => RN,
      j: () => TN
    });
    var tN = eN(27),
      ON = eN(45351),
      VN = eN(40084),
      uN = eN(45358),
      KN = eN(45335),
      HN = eN(45365),
      FN = eN(45381);

    function fN(NN) {
      var nN, eN;
      const tN = (0, VN.i)();
      return tN ? null === (nN = (0, ON.e)(tN.api, NN[0], NN[1], NN[2])) || void 0 === nN || null === (eN = nN.persisted) || void 0 === eN ? void 0 : eN.shared : void 0
    }

    function rN(NN) {
      return `${NN[0]},${NN[1]},${NN[2]}`
    }
    const dN = new Map;
    let LN = null,
      BN = 0;

    function jN() {
      return BN
    }

    function TN(NN) {
      const nN = null !== LN && LN.key === rN(NN.pos) ? LN.type : null;
      if (null === nN) return NN;
      let eN = null;
      if ("Iron" === nN) {
        const {
          cachedPasskey: nN,
          ...tN
        } = hN(NN.pos);
        eN = {
          gF: null !== nN && void 0 !== nN ? nN : [0, 0, 0, 0],
          ...tN
        }
      }
      return {
        ...NN,
        type: nN,
        ironChest: eN
      }
    }

    function hN(NN) {
      const nN = fN(NN),
        eN = null === nN || void 0 === nN ? void 0 : nN.ownerDbId,
        tN = function(NN) {
          var nN;
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fN(NN);
          const tN = rN(NN),
            ON = dN.get(tN);
          return ON ? ON.lastOpened < (null !== (nN = null === eN || void 0 === eN ? void 0 : eN.passkeyLastUpdated) && void 0 !== nN ? nN : 0) ? (dN.delete(tN), null) : [...ON.gF] : null
        }(NN, nN);
      return void 0 === eN ? {
        cachedPasskey: tN
      } : {
        ownerDbId: eN,
        cachedPasskey: tN
      }
    }(0, FN.l)(uN.e, (NN => {
      const nN = (0, HN.e)(uN.e, NN);
      if (!(0, HN.c)(nN) || nN.LO) return;
      if (BN++, !nN.HO || null === nN.rO) return void(LN = null);
      const eN = rN(nN.rO);
      LN = {
        key: eN,
        type: nN.fO
      }, null !== nN.dO && dN.set(eN, {
        gF: [...nN.dO],
        lastOpened: Date.now()
      })
    })), (0, FN.f)((() => {
      dN.clear(), LN = null, BN++
    })), (0, FN.h)((() => {
      null !== LN && (LN = null, BN++, tN.k.dr("chestToggleFromServer", !1, !0))
    }));
    const RN = {
        boardEditRequested: {
          watch: NN => (0, tN.l)("EditBoard", (nN => {
            let {
              pos: eN
            } = nN;
            if (null === eN) return void NN(null);
            const tN = (0, VN.i)(),
              ON = (0, VN.s)();
            tN && ON && NN(ON.readBoardToEdit(tN.api, tN.chunks, eN))
          }))
        },
        ironChestOpenRequested: {
          watch: NN => (0, tN.l)("OpenIronChest", (nN => {
            let {
              pos: eN
            } = nN;
            NN(function(NN) {
              return {
                pos: NN,
                ...hN(NN)
              }
            }(eN))
          }))
        }
      },
      XN = {
        writeOnBoard(NN) {
          var nN;
          let {
            pos: eN,
            text: tN,
            wF: ON,
            textSize: uN
          } = NN;
          null === (nN = (0, VN.i)()) || void 0 === nN || nN.send(KN.c.UpdateBoard, (0, KN.bb)({
            JF: eN,
            iF: tN,
            wF: ON,
            ZF: uN
          }))
        },
        writeBook(NN) {
          var nN;
          let {
            pages: eN,
            title: tN,
            published: ON
          } = NN;
          null === (nN = (0, VN.i)()) || void 0 === nN || nN.send(KN.c.UpdateBook, (0, KN.fb)({
            su: eN,
            cu: tN,
            ou: ON
          }))
        },
        writeNameTag(NN) {
          var nN;
          null === (nN = (0, VN.i)()) || void 0 === nN || nN.send(KN.c.UpdateNameTag, NN)
        },
        setCustomLobbyBlock(NN) {
          let {
            pos: nN,
            blockName: eN
          } = NN;
          const tN = (0, VN.s)(),
            ON = (0, VN.i)();
          tN && ON && ON.send(KN.c.SetCustomLobbyBlock, (0, KN.M)({
            zf: tN.blockIdOf(eN),
            Wf: nN
          }))
        }
      }
  },
  45390: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN,
      f: () => uN,
      i: () => KN
    });
    var tN = eN(45324),
      ON = eN(7204),
      VN = eN(40084);

    function uN() {
      var NN;
      const nN = null === (NN = (0, VN.i)()) || void 0 === NN ? void 0 : NN.api.localId;
      return void 0 === nN || nN === tN.dd ? null : String(nN)
    }

    function KN(NN) {
      const nN = (0, VN.i)();
      if (null !== nN) return NN(nN);
      let eN = null;
      const tN = (0, ON.r)((() => {
        const nN = (0, VN.i)();
        null !== nN && null === eN && (tN(), eN = NN(nN))
      }));
      return () => {
        var NN;
        tN(), null === (NN = eN) || void 0 === NN || NN()
      }
    }

    function HN(NN, nN, eN) {
      return {
        current: () => {
          const eN = (0, VN.i)();
          return null === eN ? nN : NN(eN)()
        },
        watch: nN => KN((tN => {
          const ON = NN(tN);
          let VN = ON();
          return nN(VN), eN((() => {
            const NN = ON();
            NN !== VN && (VN = NN, nN(NN))
          }))
        }))
      }
    }
  },
  45388: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN
    });
    var tN = eN(40084),
      ON = eN(45390),
      VN = eN(45392);

    function uN() {
      var NN, nN;
      return null !== (NN = null === (nN = (0, tN.i)()) || void 0 === nN ? void 0 : nN.itemBridgeSources) && void 0 !== NN ? NN : VN.e
    }

    function KN(NN) {
      return {
        current: () => uN().states[NN].current(),
        watch: nN => (0, ON.i)((eN => {
          const tN = eN.itemBridgeSources.states[NN];
          return nN(tN.current()), tN.watch(nN)
        }))
      }
    }

    function HN(NN) {
      return {
        watch: nN => (0, ON.i)((eN => eN.itemBridgeSources.events[NN].watch(nN)))
      }
    }
    const FN = {
      states: {
        inventory: KN("inventory"),
        hotbar: KN("hotbar"),
        crafting: KN("crafting"),
        heldItemAim: KN("heldItemAim")
      },
      events: {
        hotbarSlotRequested: HN("hotbarSlotRequested"),
        hotbarScrolled: HN("hotbarScrolled"),
        numberKeyPressed: HN("numberKeyPressed"),
        inventoryDropRequested: HN("inventoryDropRequested"),
        chestToggled: HN("chestToggled"),
        chestRefreshed: HN("chestRefreshed"),
        inventorySynced: HN("inventorySynced"),
        enchantingTableOpened: HN("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: NN => uN().commands.selectHotbarSlot(NN),
        removeInventoryItem: NN => uN().commands.removeInventoryItem(NN),
        swapInventorySlots: NN => uN().commands.swapInventorySlots(NN),
        moveInventoryItem: NN => uN().commands.moveInventoryItem(NN),
        quickMoveInventoryItem: NN => uN().commands.quickMoveInventoryItem(NN),
        closeChest: NN => uN().commands.closeChest(NN),
        focusCrafting: NN => uN().commands.focusCrafting(NN),
        craftRecipe: NN => uN().commands.craftRecipe(NN),
        salvageItem: NN => uN().commands.salvageItem(NN),
        enchantItem: NN => uN().commands.enchantItem(NN)
      },
      queries: {
        enchantingOffer: NN => uN().queries.enchantingOffer(NN)
      }
    }
  },
  45392: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN
    });
    var tN = eN(44199),
      ON = eN(40939);

    function VN(NN) {
      return {
        current: () => NN,
        watch: () => () => {}
      }
    }

    function uN() {}
    const KN = Object.freeze([0, 0, 0]),
      HN = {
        states: {
          health: VN({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: VN({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: VN({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: VN({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: VN({}),
          creativeVisibility: VN({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: VN(null),
          heldItemAim: VN({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: VN(!1),
          gliderBoostFuel: VN(0),
          flight: VN({
            canFly: !1,
            flying: !1
          }),
          crafting: VN({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: VN({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: VN({}),
          fullInventory: VN(!1),
          crosshairTarget: VN({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: VN(!0),
          freeCamera: VN({
            allowed: !1,
            movesFly: !1
          }),
          replay: VN(null),
          replayEdits: VN(null),
          replayRecorder: VN(ON.d),
          replayVideoExporting: VN(!1)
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
          selectHotbarSlot: uN,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: uN,
          setInventoryOpen: uN,
          changeIronChestPasskey: uN,
          dragReplayCamera: uN,
          applyTemporaryThirdPerson: uN,
          holdEmoteWheel: uN,
          recordFlyingMiddleText: uN,
          focusCrafting: uN,
          craftRecipe: () => ({
            nF: 0,
            mf: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: uN,
          setShopOpen: uN,
          buyShopItem: uN,
          saveBedwarsQuickBuy: uN,
          lobbyManage: uN,
          sendChatMessage: () => !1,
          ignorePlayer: uN,
          reportPlayer: uN,
          reportWorldCodeChat: uN,
          requestDiscordReportKey: uN,
          reportLobbyOrGame: uN,
          playEmote: uN,
          updateMyCosmetic: uN,
          writeOnBoard: uN,
          writeBook: uN,
          writeNameTag: uN,
          setCustomLobbyBlock: uN,
          openIronChest: uN,
          sendCodeCollab: uN,
          clickCodeBlock: uN,
          bindCustomButtonKeys: uN,
          pressCustomButton: uN,
          moveReplayFreecam: uN,
          holdReplayFreecamVertical: uN,
          respawn: uN,
          wakeUp: uN,
          requestLeaderboard: uN,
          completeTask: uN,
          setServerCookie: uN,
          achievementRequest: uN,
          answerUiRequest: uN,
          chooseRewardedAd: uN,
          setCameraZoom: uN,
          setFreeCameraMovesFly: uN,
          setBlockHighlight: uN,
          setCrosshairInteractPrompt: uN,
          setLookSensitivity: uN,
          replayAction: uN,
          setReplayPlaying: uN,
          seekReplay: uN,
          setReplayCameraMode: uN,
          syncReplayCameraMode: uN,
          setReplayCameraKeyframe: uN,
          moveReplayCameraKeyframe: uN,
          deleteReplayCameraKeyframes: uN,
          setReplayPlaybackMark: uN,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: uN,
          exportReplayVideo: uN,
          toggleRecording: uN,
          saveClip: uN,
          setRecorderPrefs: uN,
          setReplayViewerOpen: uN
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => tN.d,
          worldCodeAiGameState: () => tN.f
        },
        lookups: {
          localPos: () => KN,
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
  45331: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ZN,
      e: () => wN,
      i: () => bN,
      m: () => iN,
      o: () => gN
    });
    var tN = eN(43602),
      ON = eN(423),
      VN = eN(2468),
      uN = eN(2482),
      KN = eN(5750),
      HN = eN(40944),
      FN = eN(1650),
      fN = eN(40084),
      rN = eN(7235),
      dN = eN(3970),
      LN = eN(45335),
      BN = eN(45343),
      jN = eN(45388);
    let TN = null;

    function hN(NN) {
      const nN = new Map,
        eN = eN => {
          if ("string" !== typeof eN) return;
          let tN = nN.get(eN);
          return void 0 === tN && (tN = NN(eN), void 0 !== tN && nN.set(eN, tN)), tN
        };
      return new Proxy({}, {
        get: (NN, nN) => eN(nN),
        has: (NN, nN) => void 0 !== eN(nN)
      })
    }

    function RN(NN) {
      const nN = (0, KN.d)(NN);
      return void 0 !== nN && (0, KN.h)(nN) === NN
    }

    function XN(NN) {
      var nN;
      const eN = null === (nN = (0, fN.i)()) || void 0 === nN ? void 0 : nN.tables;
      if (void 0 === eN || !RN(NN)) return;
      const tN = {
          displayName: eN.getDisplayName(NN)
        },
        ON = eN.getItemStat(NN, "description");
      void 0 !== ON && null !== ON && (tN.description = ON);
      const {
        rootName: VN
      } = eN.getMetaInfo(NN);
      VN !== NN && (tN.rootName = VN);
      const uN = eN.getItemStat(NN, "armourReduction");
      return void 0 !== uN && null !== uN && (tN.armourReduction = uN), tN
    }(0, fN.v)((NN => {
      TN = NN
    }));
    const YN = (0, uN.f)("DisplayName", "Description");

    function gN() {
      return Boolean(VN.e.get("useInventory") && VN.e.get("useFullInventory"))
    }
    let JN = null;
    const iN = {
        inventory: function() {
          const NN = jN.e.states.inventory;
          let nN = null;
          const eN = NN => {
            var eN;
            return null === NN.chest ? NN : ((null === (eN = nN) || void 0 === eN ? void 0 : eN.from) === NN && nN.chestVersion === (0, BN.c)() || (nN = {
              from: NN,
              chestVersion: (0, BN.c)(),
              view: {
                ...NN,
                chest: (0, BN.j)(NN.chest)
              }
            }), nN.view)
          };
          return {
            current: () => eN(NN.current()),
            watch: nN => NN.watch((NN => {
              nN(eN(NN))
            }))
          }
        }(),
        crafting: jN.e.states.crafting,
        stationItems: {
          current() {
            var NN;
            return (null === (NN = JN) || void 0 === NN ? void 0 : NN.namesVersion) !== (0, KN.i)() && (JN = {
              namesVersion: (0, KN.i)(),
              items: {
                enchantable: hN((NN => {
                  const nN = (0, KN.d)(NN);
                  return void 0 !== nN && null !== TN && TN.enchantmentPerksOf(nN).length > 0 || void 0
                })),
                salvageable: hN((NN => !(!RN(NN) || null === (0, HN.c)(NN)) || void 0))
              }
            }), JN.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let NN = null;
          const nN = () => {
            var nN;
            return (null === (nN = NN) || void 0 === nN ? void 0 : nN.namesVersion) !== (0, KN.i)() && (NN = {
              namesVersion: (0, KN.i)(),
              infos: hN(XN)
            }), NN.infos
          };
          return {
            current: nN,
            watch: eN => (0, uN.n)((tN => {
              tN.some(YN) && (NN = null, eN(nN()))
            }))
          }
        }(),
        creativeVisibility: (0, uN.j)((function() {
          const NN = {};
          for (const ON of null !== (nN = null === (eN = TN) || void 0 === eN ? void 0 : eN.creativeItemIds()) && void 0 !== nN ? nN : []) {
            var nN, eN, uN, HN;
            const FN = (0, KN.h)(ON);
            if (void 0 === FN) continue;
            const fN = null !== (uN = VN.e.get((0, tN.f)(FN, "showInCreativeInven"))) && void 0 !== uN ? uN : null === (HN = TN) || void 0 === HN ? void 0 : HN.showInCreativeInvenOf(ON);
            "boolean" === typeof fN && (NN[FN] = fN)
          }
          return {
            publicLobby: (0, ON.E)((0, FN.b)().lobbyName),
            shownInGame: NN
          }
        }), ["connectedGameChanged"], (0, uN.f)("ShowInCreativeInven")),
        fullInventory: (0, uN.j)(gN, [], (0, uN.g)("useInventory", "useFullInventory"))
      },
      wN = {
        inventoryDropRequested: jN.e.events.inventoryDropRequested,
        chestToggled: jN.e.events.chestToggled,
        chestRefreshed: jN.e.events.chestRefreshed,
        inventorySynced: jN.e.events.inventorySynced,
        enchantingTableOpened: jN.e.events.enchantingTableOpened
      },
      ZN = {
        removeInventoryItem: jN.e.commands.removeInventoryItem,
        swapInventorySlots: jN.e.commands.swapInventorySlots,
        moveInventoryItem: jN.e.commands.moveInventoryItem,
        quickMoveInventoryItem: jN.e.commands.quickMoveInventoryItem,
        closeChest: jN.e.commands.closeChest,
        setInventoryOpen(NN) {
          (0, rN.h)(dN.v.InventoryOpen, NN ? dN.v.InventoryOpen : 0)
        },
        focusCrafting: jN.e.commands.focusCrafting,
        craftRecipe: jN.e.commands.craftRecipe,
        salvageItem: jN.e.commands.salvageItem,
        enchantItem: jN.e.commands.enchantItem,
        changeIronChestPasskey(NN) {
          var nN;
          let {
            pos: eN,
            gF: tN
          } = NN;
          null === (nN = (0, fN.i)()) || void 0 === nN || nN.send(LN.c.ChangeIronChestPasskey, (0, LN.h)({
            rO: eN,
            gF: tN
          }))
        },
        openIronChest(NN) {
          var nN;
          let {
            pos: eN,
            gF: tN
          } = NN;
          null === (nN = (0, fN.i)()) || void 0 === nN || nN.send(LN.c.OpenIronChest, (0, LN.E)({
            rO: eN,
            gF: tN
          }))
        }
      },
      bN = {
        enchantingOffer: jN.e.queries.enchantingOffer
      }
  },
  40038: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN,
      e: () => fN,
      f: () => uN,
      h: () => ON,
      i: () => KN,
      j: () => FN
    });
    class tN extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function ON(NN) {
      return NN instanceof RangeError && /call stack/i.test(NN.message) || NN instanceof Error && "InternalError" === NN.name && /recursion/i.test(NN.message)
    }
    const VN = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function uN(NN) {
      var nN;
      return NN instanceof WebAssembly.RuntimeError || NN instanceof tN || ON(NN) && VN.test(null !== (nN = NN.stack) && void 0 !== nN ? nN : "")
    }

    function KN(NN, nN) {
      if (uN(NN)) throw NN;
      console.error(nN, NN)
    }

    function HN(NN, nN, eN, ON, VN) {
      if (nN % ON !== 0 || nN + eN > NN.byteLength) throw new tN(`${VN}: ${eN} bytes at ${nN}, ${ON}-aligned, outside ${NN.byteLength} bytes of memory`)
    }

    function FN(NN, nN, eN, tN, ON) {
      return 0 === eN ? null : (HN(nN, eN, tN * NN.BYTES_PER_ELEMENT, NN.BYTES_PER_ELEMENT, ON), new NN(nN, eN, tN))
    }

    function fN(NN, nN, eN, tN, ON) {
      return 0 === nN ? null : (HN(NN, nN, eN, tN, ON), new DataView(NN, nN, eN))
    }
  },
  40084: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      e: () => hN,
      i: () => jN,
      j: () => TN,
      n: () => dN,
      o: () => LN,
      s: () => fN,
      v: () => rN,
      x: () => BN
    });
    class tN extends Error {
      constructor(NN) {
        super(`the join's code did not load: ${NN instanceof Error?NN.message:String(NN)}`, {
          cause: NN
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === NN || void 0 === NN ? void 0 : NN.request
      }
    }
    let ON = null,
      VN = null,
      uN = null;
    const KN = [];
    let HN = null;

    function FN(NN, nN) {
      try {
        NN(nN)
      } catch (eN) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", eN)
      }
    }

    function fN() {
      return HN
    }

    function rN(NN) {
      KN.push(NN), null !== HN && FN(NN, HN)
    }

    function dN(NN) {
      return ON ??= Promise.all([eN.e(94), eN.e(127), eN.e(97), eN.e(180), eN.e(101), eN.e(251), eN.e(289), eN.e(280), eN.e(125), eN.e(105), eN.e(104), eN.e(146), eN.e(346), eN.e(275), eN.e(347), eN.e(250), eN.e(55), eN.e(188), eN.e(118), eN.e(232), eN.e(147), eN.e(348), eN.e(78)]).then((() => eN(46594))).then((nN => {
        nN.loadAudio(NN), HN = nN;
        for (const NN of KN) FN(NN, nN);
        return nN
      })).catch((NN => {
        throw ON = null, NN
      })), ON
    }
    async function LN(NN, nN) {
      try {
        const eN = await dN(NN);
        await eN.loadClientGame(nN)
      } catch (eN) {
        throw new tN(eN)
      }
    }

    function BN(NN, nN) {
      VN = {
        running: NN,
        shell: nN
      }
    }

    function jN() {
      return uN
    }
    async function TN(NN) {
      const nN = VN;
      if ((null === nN || void 0 === nN ? void 0 : nN.running) !== NN) throw new Error("the core's session has ended");
      const eN = await dN(nN.shell.audio).catch((NN => {
        throw new tN(NN)
      }));
      if (null !== uN) return uN;
      if (VN !== nN || NN.isStopped) throw new Error("the core stopped while the game code loaded");
      if (uN = eN.startGameHost(NN, nN.shell), null === uN) throw new Error("the core's shared tables didn't read, so the game can't start");
      return uN
    }

    function hN() {
      null !== uN && (null !== HN ? HN.endGameHost(uN) : uN.closeGame()), uN = null, VN = null
    }
  },
  43602: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      f: () => KN
    });
    var tN = eN(448),
      ON = eN(6421);
    const VN = new Set(ON.n),
      uN = new Map;

    function KN(NN, nN) {
      let eN = uN.get(nN);
      void 0 === eN && (eN = new Map, uN.set(nN, eN));
      let ON = eN.get(NN);
      return void 0 === ON && (ON = `${NN}${(0,tN.F)(nN)}`, eN.set(NN, ON)), ON
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);