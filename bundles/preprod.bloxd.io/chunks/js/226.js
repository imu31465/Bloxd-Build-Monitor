export const id = 226;
export const ids = [226];
export const modules = {
  42866: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF,
      h: () => sF
    });
    const KF = "The world isn't loaded, so no blocks can be seen.",
      sF = "The world isn't loaded, so nothing in it can be seen."
  },
  42118: (FF, cF, IF) => {
    function KF(FF) {
      return !(!FF.lobbyLeaderboardInfo && !FF.lobbyManage)
    }
    IF.d(cF, {
      b: () => KF
    })
  },
  39793: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      f: () => KF
    });
    const KF = 3,
      sF = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39801: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF,
      f: () => sF
    });
    let KF = () => null;

    function sF(FF) {
      KF = FF
    }

    function AF(FF, cF) {
      return KF(FF, cF)
    }
  },
  44041: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => zF,
      h: () => VF,
      k: () => SF,
      m: () => BF
    });
    var KF = IF(34),
      sF = IF(44050),
      AF = IF(39086),
      uF = IF(44055),
      iF = IF(44036),
      bF = IF(44058),
      oF = IF(44073);

    function rF(FF) {
      var cF, IF;
      const KF = (0, AF.k)();
      return KF ? null === (cF = (0, sF.d)(KF.api, FF[0], FF[1], FF[2])) || void 0 === cF || null === (IF = cF.persisted) || void 0 === IF ? void 0 : IF.shared : void 0
    }

    function GF(FF) {
      return `${FF[0]},${FF[1]},${FF[2]}`
    }
    const kF = new Map;
    let QF = null,
      YF = 0;

    function zF() {
      return YF
    }

    function BF(FF) {
      const cF = null !== QF && QF.key === GF(FF.pos) ? QF.type : null;
      if (null === cF) return FF;
      let IF = null;
      if ("Iron" === cF) {
        const {
          cachedPasskey: cF,
          ...KF
        } = JF(FF.pos);
        IF = {
          Su: null !== cF && void 0 !== cF ? cF : [0, 0, 0, 0],
          ...KF
        }
      }
      return {
        ...FF,
        type: cF,
        ironChest: IF
      }
    }

    function JF(FF) {
      const cF = rF(FF),
        IF = null === cF || void 0 === cF ? void 0 : cF.ownerDbId,
        KF = function(FF) {
          var cF;
          let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rF(FF);
          const KF = GF(FF),
            sF = kF.get(KF);
          return sF ? sF.lastOpened < (null !== (cF = null === IF || void 0 === IF ? void 0 : IF.passkeyLastUpdated) && void 0 !== cF ? cF : 0) ? (kF.delete(KF), null) : [...sF.Su] : null
        }(FF, cF);
      return void 0 === IF ? {
        cachedPasskey: KF
      } : {
        ownerDbId: IF,
        cachedPasskey: KF
      }
    }(0, oF.l)(uF.e, (FF => {
      const cF = (0, bF.f)(uF.e, FF);
      if (!(0, bF.d)(cF) || cF.qc) return;
      if (YF++, !cF.Mc || null === cF.Cc) return void(QF = null);
      const IF = GF(cF.Cc);
      QF = {
        key: IF,
        type: cF.Lc
      }, null !== cF.xc && kF.set(IF, {
        Su: [...cF.xc],
        lastOpened: Date.now()
      })
    })), (0, oF.g)((() => {
      kF.clear(), QF = null, YF++
    })), (0, oF.h)((() => {
      null !== QF && (QF = null, YF++, KF.k.YG("chestToggleFromServer", !1, !0))
    }));
    const SF = {
        boardEditRequested: {
          watch: FF => (0, KF.o)("EditBoard", (cF => {
            let {
              pos: IF
            } = cF;
            if (null === IF) return void FF(null);
            const KF = (0, AF.k)(),
              sF = (0, AF.z)();
            KF && sF && FF(sF.readBoardToEdit(KF.api, KF.chunks, IF))
          }))
        },
        ironChestOpenRequested: {
          watch: FF => (0, KF.o)("OpenIronChest", (cF => {
            let {
              pos: IF
            } = cF;
            FF(function(FF) {
              return {
                pos: FF,
                ...JF(FF)
              }
            }(IF))
          }))
        }
      },
      VF = {
        writeOnBoard(FF) {
          var cF;
          let {
            pos: IF,
            text: KF,
            Ni: sF,
            textSize: uF
          } = FF;
          null === (cF = (0, AF.k)()) || void 0 === cF || cF.send(iF.e.UpdateBoard, (0, iF.fb)({
            Zi: IF,
            ji: KF,
            Ni: sF,
            wi: uF
          }))
        },
        writeBook(FF) {
          var cF;
          let {
            pages: IF,
            title: KF,
            published: sF
          } = FF;
          null === (cF = (0, AF.k)()) || void 0 === cF || cF.send(iF.e.UpdateBook, (0, iF.hb)({
            Ai: IF,
            ui: KF,
            ii: sF
          }))
        },
        writeNameTag(FF) {
          var cF;
          null === (cF = (0, AF.k)()) || void 0 === cF || cF.send(iF.e.UpdateNameTag, FF)
        },
        setCustomLobbyBlock(FF) {
          let {
            pos: cF,
            blockName: IF
          } = FF;
          const KF = (0, AF.z)(),
            sF = (0, AF.k)();
          KF && sF && sF.send(iF.e.SetCustomLobbyBlock, (0, iF.T)({
            Ur: KF.blockIdOf(IF),
            Hr: cF
          }))
        }
      }
  },
  44085: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      f: () => uF,
      g: () => iF
    });
    var KF = IF(44027),
      sF = IF(6495),
      AF = IF(39086);

    function uF() {
      var FF;
      const cF = null === (FF = (0, AF.k)()) || void 0 === FF ? void 0 : FF.api.localId;
      return void 0 === cF || cF === KF.fd ? null : String(cF)
    }

    function iF(FF) {
      const cF = (0, AF.k)();
      if (null !== cF) return FF(cF);
      let IF = null;
      const KF = (0, sF.t)((() => {
        const cF = (0, AF.k)();
        null !== cF && null === IF && (KF(), IF = FF(cF))
      }));
      return () => {
        var FF;
        KF(), null === (FF = IF) || void 0 === FF || FF()
      }
    }

    function bF(FF, cF, IF) {
      return {
        current: () => {
          const IF = (0, AF.k)();
          return null === IF ? cF : FF(IF)()
        },
        watch: cF => iF((KF => {
          const sF = FF(KF);
          let AF = sF();
          return cF(AF), IF((() => {
            const FF = sF();
            FF !== AF && (AF = FF, cF(FF))
          }))
        }))
      }
    }
  },
  44077: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF
    });
    var KF = IF(39086),
      sF = IF(44085),
      AF = IF(44092);

    function uF() {
      var FF, cF;
      return null !== (FF = null === (cF = (0, KF.k)()) || void 0 === cF ? void 0 : cF.itemBridgeSources) && void 0 !== FF ? FF : AF.d
    }

    function iF(FF) {
      return {
        current: () => uF().states[FF].current(),
        watch: cF => (0, sF.g)((IF => {
          const KF = IF.itemBridgeSources.states[FF];
          return cF(KF.current()), KF.watch(cF)
        }))
      }
    }

    function bF(FF) {
      return {
        watch: cF => (0, sF.g)((IF => IF.itemBridgeSources.events[FF].watch(cF)))
      }
    }
    const oF = {
      states: {
        inventory: iF("inventory"),
        hotbar: iF("hotbar"),
        crafting: iF("crafting"),
        heldItemAim: iF("heldItemAim")
      },
      events: {
        hotbarSlotRequested: bF("hotbarSlotRequested"),
        hotbarScrolled: bF("hotbarScrolled"),
        numberKeyPressed: bF("numberKeyPressed"),
        inventoryDropRequested: bF("inventoryDropRequested"),
        chestToggled: bF("chestToggled"),
        chestRefreshed: bF("chestRefreshed"),
        inventorySynced: bF("inventorySynced"),
        enchantingTableOpened: bF("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: FF => uF().commands.selectHotbarSlot(FF),
        removeInventoryItem: FF => uF().commands.removeInventoryItem(FF),
        swapInventorySlots: FF => uF().commands.swapInventorySlots(FF),
        moveInventoryItem: FF => uF().commands.moveInventoryItem(FF),
        quickMoveInventoryItem: FF => uF().commands.quickMoveInventoryItem(FF),
        closeChest: FF => uF().commands.closeChest(FF),
        focusCrafting: FF => uF().commands.focusCrafting(FF),
        craftRecipe: FF => uF().commands.craftRecipe(FF),
        salvageItem: FF => uF().commands.salvageItem(FF),
        enchantItem: FF => uF().commands.enchantItem(FF)
      },
      queries: {
        enchantingOffer: FF => uF().queries.enchantingOffer(FF)
      }
    }
  },
  44092: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF
    });
    var KF = IF(42866),
      sF = IF(39793);

    function AF(FF) {
      return {
        current: () => FF,
        watch: () => () => {}
      }
    }

    function uF() {}
    const iF = Object.freeze([0, 0, 0]),
      bF = {
        states: {
          health: AF({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: AF({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: AF({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: AF({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: AF({}),
          creativeVisibility: AF({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: AF(null),
          heldItemAim: AF({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: AF(!1),
          gliderBoostFuel: AF(0),
          flight: AF({
            canFly: !1,
            flying: !1
          }),
          crafting: AF({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: AF({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: AF({}),
          fullInventory: AF(!1),
          crosshairTarget: AF({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: AF(!0),
          freeCamera: AF({
            allowed: !1,
            movesFly: !1
          }),
          replay: AF(null),
          replayEdits: AF(null),
          replayRecorder: AF(sF.e),
          replayVideoExporting: AF(!1)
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
          selectHotbarSlot: uF,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: uF,
          setInventoryOpen: uF,
          changeIronChestPasskey: uF,
          dragReplayCamera: uF,
          applyTemporaryThirdPerson: uF,
          holdEmoteWheel: uF,
          recordFlyingMiddleText: uF,
          focusCrafting: uF,
          craftRecipe: () => ({
            lu: 0,
            Jb: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: uF,
          setShopOpen: uF,
          buyShopItem: uF,
          saveBedwarsQuickBuy: uF,
          lobbyManage: uF,
          sendChatMessage: () => !1,
          ignorePlayer: uF,
          reportPlayer: uF,
          reportWorldCodeChat: uF,
          requestDiscordReportKey: uF,
          reportLobbyOrGame: uF,
          playEmote: uF,
          updateMyCosmetic: uF,
          writeOnBoard: uF,
          writeBook: uF,
          writeNameTag: uF,
          setCustomLobbyBlock: uF,
          openIronChest: uF,
          sendCodeCollab: uF,
          clickCodeBlock: uF,
          bindCustomButtonKeys: uF,
          pressCustomButton: uF,
          moveReplayFreecam: uF,
          holdReplayFreecamVertical: uF,
          respawn: uF,
          wakeUp: uF,
          requestLeaderboard: uF,
          completeTask: uF,
          setServerCookie: uF,
          achievementRequest: uF,
          answerUiRequest: uF,
          chooseRewardedAd: uF,
          setCameraZoom: uF,
          setFreeCameraMovesFly: uF,
          setBlockHighlight: uF,
          setCrosshairInteractPrompt: uF,
          setLookSensitivity: uF,
          replayAction: uF,
          setReplayPlaying: uF,
          seekReplay: uF,
          setReplayCameraMode: uF,
          syncReplayCameraMode: uF,
          setReplayCameraKeyframe: uF,
          moveReplayCameraKeyframe: uF,
          deleteReplayCameraKeyframes: uF,
          setReplayPlaybackMark: uF,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: uF,
          exportReplayVideo: uF,
          toggleRecording: uF,
          saveClip: uF,
          setRecorderPrefs: uF,
          setReplayViewerOpen: uF
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => KF.e,
          worldCodeAiGameState: () => KF.h
        },
        lookups: {
          localPos: () => iF,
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
  44031: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => eF,
      e: () => MF,
      h: () => DF,
      i: () => fF,
      k: () => RF
    });
    var KF = IF(42280),
      sF = IF(432),
      AF = IF(2331),
      uF = IF(2340),
      iF = IF(5076),
      bF = IF(39801),
      oF = IF(1582),
      rF = IF(39086),
      GF = IF(6526),
      kF = IF(3736),
      QF = IF(44036),
      YF = IF(44041),
      zF = IF(44077);
    let BF = null;

    function JF(FF) {
      const cF = new Map,
        IF = IF => {
          if ("string" !== typeof IF) return;
          let KF = cF.get(IF);
          return void 0 === KF && (KF = FF(IF), void 0 !== KF && cF.set(IF, KF)), KF
        };
      return new Proxy({}, {
        get: (FF, cF) => IF(cF),
        has: (FF, cF) => void 0 !== IF(cF)
      })
    }

    function SF(FF) {
      const cF = (0, iF.e)(FF);
      return void 0 !== cF && (0, iF.f)(cF) === FF
    }

    function VF(FF) {
      var cF;
      const IF = null === (cF = (0, rF.k)()) || void 0 === cF ? void 0 : cF.tables;
      if (void 0 === IF || !SF(FF)) return;
      const KF = {
          displayName: IF.getDisplayName(FF)
        },
        sF = IF.getItemStat(FF, "description");
      void 0 !== sF && null !== sF && (KF.description = sF);
      const {
        rootName: AF
      } = IF.getMetaInfo(FF);
      AF !== FF && (KF.rootName = AF);
      const uF = IF.getItemStat(FF, "armourReduction");
      return void 0 !== uF && null !== uF && (KF.armourReduction = uF), KF
    }(0, rF.C)((FF => {
      BF = FF
    }));
    const tF = (0, uF.f)("DisplayName", "Description");

    function RF() {
      return Boolean(AF.b.get("useInventory") && AF.b.get("useFullInventory"))
    }
    let pF = null;
    const fF = {
        inventory: function() {
          const FF = zF.d.states.inventory;
          let cF = null;
          const IF = FF => {
            var IF;
            return null === FF.chest ? FF : ((null === (IF = cF) || void 0 === IF ? void 0 : IF.from) === FF && cF.chestVersion === (0, YF.e)() || (cF = {
              from: FF,
              chestVersion: (0, YF.e)(),
              view: {
                ...FF,
                chest: (0, YF.m)(FF.chest)
              }
            }), cF.view)
          };
          return {
            current: () => IF(FF.current()),
            watch: cF => FF.watch((FF => {
              cF(IF(FF))
            }))
          }
        }(),
        crafting: zF.d.states.crafting,
        stationItems: {
          current() {
            var FF;
            return (null === (FF = pF) || void 0 === FF ? void 0 : FF.namesVersion) !== (0, iF.i)() && (pF = {
              namesVersion: (0, iF.i)(),
              items: {
                enchantable: JF((FF => {
                  const cF = (0, iF.e)(FF);
                  return void 0 !== cF && null !== BF && BF.enchantmentPerksOf(cF).length > 0 || void 0
                })),
                salvageable: JF((FF => !(!SF(FF) || null === (0, bF.d)(FF)) || void 0))
              }
            }), pF.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let FF = null;
          const cF = () => {
            var cF;
            return (null === (cF = FF) || void 0 === cF ? void 0 : cF.namesVersion) !== (0, iF.i)() && (FF = {
              namesVersion: (0, iF.i)(),
              infos: JF(VF)
            }), FF.infos
          };
          return {
            current: cF,
            watch: IF => (0, uF.q)((KF => {
              KF.some(tF) && (FF = null, IF(cF()))
            }))
          }
        }(),
        creativeVisibility: (0, uF.l)((function() {
          const FF = {};
          for (const sF of null !== (cF = null === (IF = BF) || void 0 === IF ? void 0 : IF.creativeItemIds()) && void 0 !== cF ? cF : []) {
            var cF, IF, uF, bF;
            const oF = (0, iF.f)(sF);
            if (void 0 === oF) continue;
            const rF = null !== (uF = AF.b.get((0, KF.f)(oF, "showInCreativeInven"))) && void 0 !== uF ? uF : null === (bF = BF) || void 0 === bF ? void 0 : bF.showInCreativeInvenOf(sF);
            "boolean" === typeof rF && (FF[oF] = rF)
          }
          return {
            publicLobby: (0, sF.J)((0, oF.e)().lobbyName),
            shownInGame: FF
          }
        }), ["connectedGameChanged"], (0, uF.f)("ShowInCreativeInven")),
        fullInventory: (0, uF.l)(RF, [], (0, uF.j)("useInventory", "useFullInventory"))
      },
      MF = {
        inventoryDropRequested: zF.d.events.inventoryDropRequested,
        chestToggled: zF.d.events.chestToggled,
        chestRefreshed: zF.d.events.chestRefreshed,
        inventorySynced: zF.d.events.inventorySynced,
        enchantingTableOpened: zF.d.events.enchantingTableOpened
      },
      eF = {
        removeInventoryItem: zF.d.commands.removeInventoryItem,
        swapInventorySlots: zF.d.commands.swapInventorySlots,
        moveInventoryItem: zF.d.commands.moveInventoryItem,
        quickMoveInventoryItem: zF.d.commands.quickMoveInventoryItem,
        closeChest: zF.d.commands.closeChest,
        setInventoryOpen(FF) {
          (0, GF.i)(kF.x.InventoryOpen, FF ? kF.x.InventoryOpen : 0)
        },
        focusCrafting: zF.d.commands.focusCrafting,
        craftRecipe: zF.d.commands.craftRecipe,
        salvageItem: zF.d.commands.salvageItem,
        enchantItem: zF.d.commands.enchantItem,
        changeIronChestPasskey(FF) {
          var cF;
          let {
            pos: IF,
            Su: KF
          } = FF;
          null === (cF = (0, rF.k)()) || void 0 === cF || cF.send(QF.e.ChangeIronChestPasskey, (0, QF.j)({
            Cc: IF,
            Su: KF
          }))
        },
        openIronChest(FF) {
          var cF;
          let {
            pos: IF,
            Su: KF
          } = FF;
          null === (cF = (0, rF.k)()) || void 0 === cF || cF.send(QF.e.OpenIronChest, (0, QF.I)({
            Cc: IF,
            Su: KF
          }))
        }
      },
      DF = {
        enchantingOffer: zF.d.queries.enchantingOffer
      }
  },
  44050: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF,
      e: () => bF,
      h: () => iF
    });
    var KF = IF(1467),
      sF = IF(44027);
    const AF = new TextDecoder,
      uF = new TextEncoder;

    function iF(FF, cF) {
      const IF = FF.queries.entityName(cF);
      if (IF === sF.Sc) return;
      const uF = FF.memoryData(FF.scratch(), 4 + IF, 4, "entity_name's answer");
      if (!uF) return;
      const iF = uF.getUint32(0, !0),
        bF = AF.decode(new Uint8Array(uF.buffer, uF.byteOffset + 4, IF));
      return (0, KF.d)(bF, !1, iF === sF.Vd ? null : iF)
    }

    function bF(FF, cF, IF) {
      const KF = uF.encode(IF);
      if (KF.length > sF.Hb) return !1;
      const AF = FF.memoryView(Uint8Array, FF.scratch(), KF.length, "has_effect's name");
      return !!AF && (AF.set(KF), 1 === FF.queries.hasEffect(cF, KF.length))
    }

    function oF(FF, cF, IF, KF) {
      const uF = FF.queries.blockData(cF, IF, KF);
      if (uF === sF.Sc) return;
      const iF = FF.memoryView(Uint8Array, FF.scratch(), uF, "block_data's answer");
      return iF ? JSON.parse(AF.decode(iF)) : void 0
    }
  },
  39055: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF,
      d: () => rF,
      e: () => uF,
      i: () => sF,
      l: () => iF,
      p: () => oF
    });
    class KF extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function sF(FF) {
      return FF instanceof RangeError && /call stack/i.test(FF.message) || FF instanceof Error && "InternalError" === FF.name && /recursion/i.test(FF.message)
    }
    const AF = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function uF(FF) {
      var cF;
      return FF instanceof WebAssembly.RuntimeError || FF instanceof KF || sF(FF) && AF.test(null !== (cF = FF.stack) && void 0 !== cF ? cF : "")
    }

    function iF(FF, cF) {
      if (uF(FF)) throw FF;
      console.error(cF, FF)
    }

    function bF(FF, cF, IF, sF, AF) {
      if (cF % sF !== 0 || cF + IF > FF.byteLength) throw new KF(`${AF}: ${IF} bytes at ${cF}, ${sF}-aligned, outside ${FF.byteLength} bytes of memory`)
    }

    function oF(FF, cF, IF, KF, sF) {
      return 0 === IF ? null : (bF(cF, IF, KF * FF.BYTES_PER_ELEMENT, FF.BYTES_PER_ELEMENT, sF), new FF(cF, IF, KF))
    }

    function rF(FF, cF, IF, KF, sF) {
      return 0 === cF ? null : (bF(FF, cF, IF, KF, sF), new DataView(FF, cF, IF))
    }
  },
  39086: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => GF,
      D: () => YF,
      e: () => KF,
      g: () => JF,
      k: () => zF,
      o: () => BF,
      s: () => kF,
      w: () => QF,
      z: () => rF
    });
    class KF extends Error {
      constructor(FF) {
        super(`the join's code did not load: ${FF instanceof Error?FF.message:String(FF)}`, {
          cause: FF
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === FF || void 0 === FF ? void 0 : FF.request
      }
    }
    let sF = null,
      AF = null,
      uF = null;
    const iF = [];
    let bF = null;

    function oF(FF, cF) {
      try {
        FF(cF)
      } catch (IF) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", IF)
      }
    }

    function rF() {
      return bF
    }

    function GF(FF) {
      iF.push(FF), null !== bF && oF(FF, bF)
    }

    function kF(FF) {
      return sF ??= Promise.all([IF.e(92), IF.e(123), IF.e(95), IF.e(176), IF.e(99), IF.e(242), IF.e(280), IF.e(122), IF.e(266), IF.e(140), IF.e(269), IF.e(102), IF.e(333), IF.e(241), IF.e(334), IF.e(101), IF.e(55), IF.e(191), IF.e(229), IF.e(114), IF.e(141), IF.e(306), IF.e(76)]).then((() => IF(45236))).then((cF => {
        cF.loadAudio(FF), bF = cF;
        for (const FF of iF) oF(FF, cF);
        return cF
      })).catch((FF => {
        throw sF = null, FF
      })), sF
    }
    async function QF(FF, cF) {
      try {
        const IF = await kF(FF);
        await IF.loadClientGame(cF)
      } catch (IF) {
        throw new KF(IF)
      }
    }

    function YF(FF, cF) {
      AF = {
        running: FF,
        shell: cF
      }
    }

    function zF() {
      return uF
    }
    async function BF(FF) {
      const cF = AF;
      if ((null === cF || void 0 === cF ? void 0 : cF.running) !== FF) throw new Error("the core's session has ended");
      const IF = await kF(cF.shell.audio).catch((FF => {
        throw new KF(FF)
      }));
      if (null !== uF) return uF;
      if (AF !== cF || FF.isStopped) throw new Error("the core stopped while the game code loaded");
      if (uF = IF.startGameHost(FF, cF.shell), null === uF) throw new Error("the core's shared tables didn't read, so the game can't start");
      return uF
    }

    function JF() {
      null !== uF && (null !== bF ? bF.endGameHost(uF) : uF.closeGame()), uF = null, AF = null
    }
  },
  44036: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => LF,
      D: () => eF,
      G: () => fF,
      I: () => xF,
      M: () => tF,
      Q: () => RF,
      T: () => BF,
      U: () => DF,
      Y: () => qF,
      ab: () => YF,
      e: () => sF,
      eb: () => XF,
      f: () => TF,
      fb: () => SF,
      g: () => PF,
      hb: () => JF,
      ib: () => VF,
      j: () => aF,
      mb: () => pF,
      n: () => QF,
      p: () => zF,
      s: () => CF,
      w: () => MF,
      z: () => dF
    });
    var KF = IF(3302);
    const sF = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function AF(FF, cF) {
      return !ArrayBuffer.isView(FF) || FF instanceof DataView ? Array.isArray(FF) ? FF.map((FF => cF(FF))) : FF : Array.from(FF, (FF => cF(FF)))
    }

    function uF(FF) {
      if ("string" !== typeof FF) return FF;
      for (let cF = 0; cF < FF.length; cF++) {
        const IF = FF.charCodeAt(cF);
        if (IF >= 55296 && IF <= 57343) return bF.decode(iF.encode(FF))
      }
      return FF
    }
    const iF = new TextEncoder,
      bF = new TextDecoder;

    function oF(FF) {
      return FF
    }
    let rF;

    function GF(FF) {
      return null === FF || "object" !== typeof FF ? FF : [uF(FF.policy), uF(FF.kb)]
    }

    function kF(FF) {
      return null === FF || "object" !== typeof FF ? FF : [AF(FF.Cc, oF), AF(FF.Su, oF)]
    }

    function QF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.FG), uF(cF.cG)];
      var cF
    }

    function YF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [cF.id, cF.Ib];
      var cF
    }

    function zF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [cF.rA, uF(cF.GA), cF.kA, uF(cF.zA), cF.VA, cF.tA, cF.Xr, uF(cF.yr), uF(cF.lr)];
      var cF
    }

    function BF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [AF(cF.Hr, oF), cF.Ur];
      var cF
    }

    function JF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [AF(cF.Ai, (FF => uF(FF))), uF(cF.ui), cF.ii];
      var cF
    }

    function SF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [AF(cF.Zi, oF), uF(cF.ji), uF(cF.Ni), cF.wi];
      var cF
    }

    function VF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.HI), uF(cF.OI)];
      var cF
    }

    function tF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.Mi)];
      var cF
    }

    function RF(FF) {
      return uF(FF)
    }

    function pF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.GG), uF(cF.kG), uF(cF.policy), uF(cF.kb), AF(cF.QG, (FF => uF(FF)))];
      var cF
    }

    function fF(FF) {
      return GF(FF)
    }

    function MF(FF) {
      return GF(FF)
    }

    function eF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.cb)];
      var cF
    }

    function DF(FF) {
      return FF
    }

    function LF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.iG), uF(cF.bG)];
      var cF
    }

    function CF(FF) {
      return uF(FF)
    }

    function xF(FF) {
      return kF(FF)
    }

    function aF(FF) {
      return kF(FF)
    }

    function qF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.Kb)];
      var cF
    }

    function PF(FF) {
      return (rF ??= (0, KF.e)().map((FF => FF.name)), rF).map((cF => {
        return "string" === typeof(IF = FF[cF]) ? uF(IF) : AF(IF, oF);
        var IF
      }))
    }

    function TF(FF) {
      return uF(FF)
    }

    function dF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.Sb), uF(cF.Vb)];
      var cF
    }

    function XF(FF) {
      return null === (cF = FF) || "object" !== typeof cF ? cF : [cF.ub, cF.ib, cF.bb];
      var cF
    }
  },
  11400: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      h: () => AF
    });
    var KF = IF(11338);
    const sF = "Air",
      AF = Object.freeze(new KF.e(sF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  42280: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      f: () => iF
    });
    var KF = IF(450),
      sF = IF(5791);
    const AF = new Set(sF.q),
      uF = new Map;

    function iF(FF, cF) {
      let IF = uF.get(cF);
      void 0 === IF && (IF = new Map, uF.set(cF, IF));
      let sF = IF.get(FF);
      return void 0 === sF && (sF = `${FF}${(0,KF.E)(cF)}`, IF.set(FF, sF)), sF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);