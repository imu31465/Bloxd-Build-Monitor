export const id = 259;
export const ids = [259];
export const modules = {
  42223: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      h: () => oF
    });
    const HF = "The world isn't loaded, so no blocks can be seen.",
      oF = "The world isn't loaded, so nothing in it can be seen."
  },
  41506: (FF, jF, pF) => {
    function HF(FF) {
      return !(!FF.lobbyLeaderboardInfo && !FF.lobbyManage)
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  39103: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => HF
    });
    const HF = 3,
      oF = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39110: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      f: () => oF
    });
    let HF = () => null;

    function oF(FF) {
      HF = FF
    }

    function vF(FF, jF) {
      return HF(FF, jF)
    }
  },
  43368: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => sF,
      g: () => RF,
      k: () => JF,
      o: () => ZF
    });
    var HF = pF(23),
      oF = pF(43375),
      vF = pF(38593),
      WF = pF(43381),
      tF = pF(43360),
      KF = pF(43383),
      zF = pF(43407);

    function CF(FF) {
      var jF, pF;
      const HF = (0, vF.i)();
      return HF ? null === (jF = (0, oF.d)(HF.api, FF[0], FF[1], FF[2])) || void 0 === jF || null === (pF = jF.persisted) || void 0 === pF ? void 0 : pF.shared : void 0
    }

    function qF(FF) {
      return `${FF[0]},${FF[1]},${FF[2]}`
    }
    const gF = new Map;
    let iF = null,
      lF = 0;

    function sF() {
      return lF
    }

    function ZF(FF) {
      const jF = null !== iF && iF.key === qF(FF.pos) ? iF.type : null;
      if (null === jF) return FF;
      let pF = null;
      if ("Iron" === jF) {
        const {
          cachedPasskey: jF,
          ...HF
        } = yF(FF.pos);
        pF = {
          st: null !== jF && void 0 !== jF ? jF : [0, 0, 0, 0],
          ...HF
        }
      }
      return {
        ...FF,
        type: jF,
        ironChest: pF
      }
    }

    function yF(FF) {
      const jF = CF(FF),
        pF = null === jF || void 0 === jF ? void 0 : jF.ownerDbId,
        HF = function(FF) {
          var jF;
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CF(FF);
          const HF = qF(FF),
            oF = gF.get(HF);
          return oF ? oF.lastOpened < (null !== (jF = null === pF || void 0 === pF ? void 0 : pF.passkeyLastUpdated) && void 0 !== jF ? jF : 0) ? (gF.delete(HF), null) : [...oF.st] : null
        }(FF, jF);
      return void 0 === pF ? {
        cachedPasskey: HF
      } : {
        ownerDbId: pF,
        cachedPasskey: HF
      }
    }(0, zF.m)(WF.d, (FF => {
      const jF = (0, KF.f)(WF.d, FF);
      if (!(0, KF.b)(jF) || jF.cH) return;
      if (lF++, !jF.UH || null === jF.SH) return void(iF = null);
      const pF = qF(jF.SH);
      iF = {
        key: pF,
        type: jF.GH
      }, null !== jF.wH && gF.set(pF, {
        st: [...jF.wH],
        lastOpened: Date.now()
      })
    })), (0, zF.e)((() => {
      gF.clear(), iF = null, lF++
    })), (0, zF.i)((() => {
      null !== iF && (iF = null, lF++, HF.l.Hq("chestToggleFromServer", !1, !0))
    }));
    const JF = {
        boardEditRequested: {
          watch: FF => (0, HF.p)("EditBoard", (jF => {
            let {
              pos: pF
            } = jF;
            if (null === pF) return void FF(null);
            const HF = (0, vF.i)(),
              oF = (0, vF.p)();
            HF && oF && FF(oF.readBoardToEdit(HF.api, HF.chunks, pF))
          }))
        },
        ironChestOpenRequested: {
          watch: FF => (0, HF.p)("OpenIronChest", (jF => {
            let {
              pos: pF
            } = jF;
            FF(function(FF) {
              return {
                pos: FF,
                ...yF(FF)
              }
            }(pF))
          }))
        }
      },
      RF = {
        writeOnBoard(FF) {
          var jF;
          let {
            pos: pF,
            text: HF,
            dW: oF,
            textSize: WF
          } = FF;
          null === (jF = (0, vF.i)()) || void 0 === jF || jF.send(tF.e.UpdateBoard, (0, tF.db)({
            VW: pF,
            EW: HF,
            dW: oF,
            nW: WF
          }))
        },
        writeBook(FF) {
          var jF;
          let {
            pages: pF,
            title: HF,
            published: oF
          } = FF;
          null === (jF = (0, vF.i)()) || void 0 === jF || jF.send(tF.e.UpdateBook, (0, tF.eb)({
            TW: pF,
            LW: HF,
            xW: oF
          }))
        },
        writeNameTag(FF) {
          var jF;
          null === (jF = (0, vF.i)()) || void 0 === jF || jF.send(tF.e.UpdateNameTag, FF)
        },
        setCustomLobbyBlock(FF) {
          let {
            pos: jF,
            blockName: pF
          } = FF;
          const HF = (0, vF.p)(),
            oF = (0, vF.i)();
          HF && oF && oF.send(tF.e.SetCustomLobbyBlock, (0, tF.P)({
            Qt: HF.blockIdOf(pF),
            Xt: jF
          }))
        }
      }
  },
  43416: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      d: () => WF,
      h: () => tF
    });
    var HF = pF(43346),
      oF = pF(6058),
      vF = pF(38593);

    function WF() {
      var FF;
      const jF = null === (FF = (0, vF.i)()) || void 0 === FF ? void 0 : FF.api.localId;
      return void 0 === jF || jF === HF.kd ? null : String(jF)
    }

    function tF(FF) {
      const jF = (0, vF.i)();
      if (null !== jF) return FF(jF);
      let pF = null;
      const HF = (0, oF.v)((() => {
        const jF = (0, vF.i)();
        null !== jF && null === pF && (HF(), pF = FF(jF))
      }));
      return () => {
        var FF;
        HF(), null === (FF = pF) || void 0 === FF || FF()
      }
    }

    function KF(FF, jF, pF) {
      return {
        current: () => {
          const pF = (0, vF.i)();
          return null === pF ? jF : FF(pF)()
        },
        watch: jF => tF((HF => {
          const oF = FF(HF);
          let vF = oF();
          return jF(vF), pF((() => {
            const FF = oF();
            FF !== vF && (vF = FF, jF(FF))
          }))
        }))
      }
    }
  },
  43413: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF
    });
    var HF = pF(38593),
      oF = pF(43416),
      vF = pF(43420);

    function WF() {
      var FF, jF;
      return null !== (FF = null === (jF = (0, HF.i)()) || void 0 === jF ? void 0 : jF.itemBridgeSources) && void 0 !== FF ? FF : vF.b
    }

    function tF(FF) {
      return {
        current: () => WF().states[FF].current(),
        watch: jF => (0, oF.h)((pF => {
          const HF = pF.itemBridgeSources.states[FF];
          return jF(HF.current()), HF.watch(jF)
        }))
      }
    }

    function KF(FF) {
      return {
        watch: jF => (0, oF.h)((pF => pF.itemBridgeSources.events[FF].watch(jF)))
      }
    }
    const zF = {
      states: {
        inventory: tF("inventory"),
        hotbar: tF("hotbar"),
        crafting: tF("crafting"),
        heldItemAim: tF("heldItemAim")
      },
      events: {
        hotbarSlotRequested: KF("hotbarSlotRequested"),
        hotbarScrolled: KF("hotbarScrolled"),
        numberKeyPressed: KF("numberKeyPressed"),
        inventoryDropRequested: KF("inventoryDropRequested"),
        chestToggled: KF("chestToggled"),
        chestRefreshed: KF("chestRefreshed"),
        inventorySynced: KF("inventorySynced"),
        enchantingTableOpened: KF("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: FF => WF().commands.selectHotbarSlot(FF),
        removeInventoryItem: FF => WF().commands.removeInventoryItem(FF),
        swapInventorySlots: FF => WF().commands.swapInventorySlots(FF),
        moveInventoryItem: FF => WF().commands.moveInventoryItem(FF),
        quickMoveInventoryItem: FF => WF().commands.quickMoveInventoryItem(FF),
        closeChest: FF => WF().commands.closeChest(FF),
        focusCrafting: FF => WF().commands.focusCrafting(FF),
        craftRecipe: FF => WF().commands.craftRecipe(FF),
        salvageItem: FF => WF().commands.salvageItem(FF),
        enchantItem: FF => WF().commands.enchantItem(FF)
      },
      queries: {
        enchantingOffer: FF => WF().queries.enchantingOffer(FF)
      }
    }
  },
  43420: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => KF
    });
    var HF = pF(42223),
      oF = pF(39103);

    function vF(FF) {
      return {
        current: () => FF,
        watch: () => () => {}
      }
    }

    function WF() {}
    const tF = Object.freeze([0, 0, 0]),
      KF = {
        states: {
          health: vF({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: vF({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: vF({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: vF({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: vF({}),
          creativeVisibility: vF({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: vF(null),
          heldItemAim: vF({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: vF(!1),
          gliderBoostFuel: vF(0),
          flight: vF({
            canFly: !1,
            flying: !1
          }),
          crafting: vF({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: vF({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: vF({}),
          fullInventory: vF(!1),
          crosshairTarget: vF({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: vF(!0),
          freeCamera: vF({
            allowed: !1,
            movesFly: !1
          }),
          replay: vF(null),
          replayEdits: vF(null),
          replayRecorder: vF(oF.e),
          replayVideoExporting: vF(!1)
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
          selectHotbarSlot: WF,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: WF,
          setInventoryOpen: WF,
          changeIronChestPasskey: WF,
          dragReplayCamera: WF,
          applyTemporaryThirdPerson: WF,
          holdEmoteWheel: WF,
          recordFlyingMiddleText: WF,
          focusCrafting: WF,
          craftRecipe: () => ({
            Et: 0,
            ZW: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: WF,
          setShopOpen: WF,
          buyShopItem: WF,
          lobbyManage: WF,
          sendChatMessage: () => !1,
          ignorePlayer: WF,
          reportPlayer: WF,
          reportWorldCodeChat: WF,
          requestDiscordReportKey: WF,
          reportLobbyOrGame: WF,
          playEmote: WF,
          updateMyCosmetic: WF,
          writeOnBoard: WF,
          writeBook: WF,
          writeNameTag: WF,
          setCustomLobbyBlock: WF,
          openIronChest: WF,
          sendCodeCollab: WF,
          clickCodeBlock: WF,
          bindCustomButtonKeys: WF,
          pressCustomButton: WF,
          moveReplayFreecam: WF,
          holdReplayFreecamVertical: WF,
          respawn: WF,
          wakeUp: WF,
          requestLeaderboard: WF,
          completeTask: WF,
          setServerCookie: WF,
          achievementRequest: WF,
          answerUiRequest: WF,
          chooseRewardedAd: WF,
          setCameraZoom: WF,
          setFreeCameraMovesFly: WF,
          setBlockHighlight: WF,
          setCrosshairInteractPrompt: WF,
          setLookSensitivity: WF,
          replayAction: WF,
          setReplayPlaying: WF,
          seekReplay: WF,
          setReplayCameraMode: WF,
          syncReplayCameraMode: WF,
          setReplayCameraKeyframe: WF,
          moveReplayCameraKeyframe: WF,
          deleteReplayCameraKeyframes: WF,
          setReplayPlaybackMark: WF,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: WF,
          exportReplayVideo: WF,
          toggleRecording: WF,
          saveClip: WF,
          setRecorderPrefs: WF,
          setReplayViewerOpen: WF
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => HF.d,
          worldCodeAiGameState: () => HF.h
        },
        lookups: {
          localPos: () => tF,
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
  43355: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => XF,
      f: () => YF,
      g: () => QF,
      i: () => OF,
      j: () => hF
    });
    var HF = pF(41651),
      oF = pF(1348),
      vF = pF(2247),
      WF = pF(2255),
      tF = pF(4842),
      KF = pF(39110),
      zF = pF(1518),
      CF = pF(38593),
      qF = pF(6085),
      gF = pF(3518),
      iF = pF(43360),
      lF = pF(43368),
      sF = pF(43413);
    let ZF = null;

    function yF(FF) {
      const jF = new Map,
        pF = pF => {
          if ("string" !== typeof pF) return;
          let HF = jF.get(pF);
          return void 0 === HF && (HF = FF(pF), void 0 !== HF && jF.set(pF, HF)), HF
        };
      return new Proxy({}, {
        get: (FF, jF) => pF(jF),
        has: (FF, jF) => void 0 !== pF(jF)
      })
    }

    function JF(FF) {
      const jF = (0, tF.e)(FF);
      return void 0 !== jF && (0, tF.g)(jF) === FF
    }

    function RF(FF) {
      var jF;
      const pF = null === (jF = (0, CF.i)()) || void 0 === jF ? void 0 : jF.tables;
      if (void 0 === pF || !JF(FF)) return;
      const HF = {
          displayName: pF.getDisplayName(FF)
        },
        oF = pF.getItemStat(FF, "description");
      void 0 !== oF && null !== oF && (HF.description = oF);
      const {
        rootName: vF
      } = pF.getMetaInfo(FF);
      vF !== FF && (HF.rootName = vF);
      const WF = pF.getItemStat(FF, "armourReduction");
      return void 0 !== WF && null !== WF && (HF.armourReduction = WF), HF
    }(0, CF.q)((FF => {
      ZF = FF
    }));
    const DF = (0, WF.e)("DisplayName", "Description");

    function hF() {
      return Boolean(vF.c.get("useInventory") && vF.c.get("useFullInventory"))
    }
    let bF = null;
    const OF = {
        inventory: function() {
          const FF = sF.d.states.inventory;
          let jF = null;
          const pF = FF => {
            var pF;
            return null === FF.chest ? FF : ((null === (pF = jF) || void 0 === pF ? void 0 : pF.from) === FF && jF.chestVersion === (0, lF.d)() || (jF = {
              from: FF,
              chestVersion: (0, lF.d)(),
              view: {
                ...FF,
                chest: (0, lF.o)(FF.chest)
              }
            }), jF.view)
          };
          return {
            current: () => pF(FF.current()),
            watch: jF => FF.watch((FF => {
              jF(pF(FF))
            }))
          }
        }(),
        crafting: sF.d.states.crafting,
        stationItems: {
          current() {
            var FF;
            return (null === (FF = bF) || void 0 === FF ? void 0 : FF.namesVersion) !== (0, tF.j)() && (bF = {
              namesVersion: (0, tF.j)(),
              items: {
                enchantable: yF((FF => {
                  const jF = (0, tF.e)(FF);
                  return void 0 !== jF && null !== ZF && ZF.enchantmentPerksOf(jF).length > 0 || void 0
                })),
                salvageable: yF((FF => !(!JF(FF) || null === (0, KF.d)(FF)) || void 0))
              }
            }), bF.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let FF = null;
          const jF = () => {
            var jF;
            return (null === (jF = FF) || void 0 === jF ? void 0 : jF.namesVersion) !== (0, tF.j)() && (FF = {
              namesVersion: (0, tF.j)(),
              infos: yF(RF)
            }), FF.infos
          };
          return {
            current: jF,
            watch: pF => (0, WF.o)((HF => {
              HF.some(DF) && (FF = null, pF(jF()))
            }))
          }
        }(),
        creativeVisibility: (0, WF.j)((function() {
          const FF = {};
          for (const oF of null !== (jF = null === (pF = ZF) || void 0 === pF ? void 0 : pF.creativeItemIds()) && void 0 !== jF ? jF : []) {
            var jF, pF, WF, KF;
            const zF = (0, tF.g)(oF);
            if (void 0 === zF) continue;
            const CF = null !== (WF = vF.c.get((0, HF.g)(zF, "showInCreativeInven"))) && void 0 !== WF ? WF : null === (KF = ZF) || void 0 === KF ? void 0 : KF.showInCreativeInvenOf(oF);
            "boolean" === typeof CF && (FF[zF] = CF)
          }
          return {
            publicLobby: (0, oF.K)((0, zF.b)().lobbyName),
            shownInGame: FF
          }
        }), ["connectedGameChanged"], (0, WF.e)("ShowInCreativeInven")),
        fullInventory: (0, WF.j)(hF, [], (0, WF.g)("useInventory", "useFullInventory"))
      },
      YF = {
        inventoryDropRequested: sF.d.events.inventoryDropRequested,
        chestToggled: sF.d.events.chestToggled,
        chestRefreshed: sF.d.events.chestRefreshed,
        inventorySynced: sF.d.events.inventorySynced,
        enchantingTableOpened: sF.d.events.enchantingTableOpened
      },
      XF = {
        removeInventoryItem: sF.d.commands.removeInventoryItem,
        swapInventorySlots: sF.d.commands.swapInventorySlots,
        moveInventoryItem: sF.d.commands.moveInventoryItem,
        quickMoveInventoryItem: sF.d.commands.quickMoveInventoryItem,
        closeChest: sF.d.commands.closeChest,
        setInventoryOpen(FF) {
          (0, qF.j)(gF.u.InventoryOpen, FF ? gF.u.InventoryOpen : 0)
        },
        focusCrafting: sF.d.commands.focusCrafting,
        craftRecipe: sF.d.commands.craftRecipe,
        salvageItem: sF.d.commands.salvageItem,
        enchantItem: sF.d.commands.enchantItem,
        changeIronChestPasskey(FF) {
          var jF;
          let {
            pos: pF,
            st: HF
          } = FF;
          null === (jF = (0, CF.i)()) || void 0 === jF || jF.send(iF.e.ChangeIronChestPasskey, (0, iF.p)({
            SH: pF,
            st: HF
          }))
        },
        openIronChest(FF) {
          var jF;
          let {
            pos: pF,
            st: HF
          } = FF;
          null === (jF = (0, CF.i)()) || void 0 === jF || jF.send(iF.e.OpenIronChest, (0, iF.K)({
            SH: pF,
            st: HF
          }))
        }
      },
      QF = {
        enchantingOffer: sF.d.queries.enchantingOffer
      }
  },
  38551: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      f: () => CF,
      g: () => WF,
      h: () => oF,
      i: () => tF,
      m: () => zF
    });
    class HF extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function oF(FF) {
      return FF instanceof RangeError && /call stack/i.test(FF.message) || FF instanceof Error && "InternalError" === FF.name && /recursion/i.test(FF.message)
    }
    const vF = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function WF(FF) {
      var jF;
      return FF instanceof WebAssembly.RuntimeError || FF instanceof HF || oF(FF) && vF.test(null !== (jF = FF.stack) && void 0 !== jF ? jF : "")
    }

    function tF(FF, jF) {
      if (WF(FF)) throw FF;
      console.error(jF, FF)
    }

    function KF(FF, jF, pF, oF, vF) {
      if (jF % oF !== 0 || jF + pF > FF.byteLength) throw new HF(`${vF}: ${pF} bytes at ${jF}, ${oF}-aligned, outside ${FF.byteLength} bytes of memory`)
    }

    function zF(FF, jF, pF, HF, oF) {
      return 0 === pF ? null : (KF(jF, pF, HF * FF.BYTES_PER_ELEMENT, FF.BYTES_PER_ELEMENT, oF), new FF(jF, pF, HF))
    }

    function CF(FF, jF, pF, HF, oF) {
      return 0 === jF ? null : (KF(FF, jF, pF, HF, oF), new DataView(FF, jF, pF))
    }
  },
  38593: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF,
      g: () => yF,
      i: () => sF,
      l: () => ZF,
      m: () => gF,
      o: () => iF,
      p: () => CF,
      q: () => qF,
      u: () => lF
    });
    class HF extends Error {
      constructor(FF) {
        super(`the join's code did not load: ${FF instanceof Error?FF.message:String(FF)}`, {
          cause: FF
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === FF || void 0 === FF ? void 0 : FF.request
      }
    }
    let oF = null,
      vF = null,
      WF = null;
    const tF = [];
    let KF = null;

    function zF(FF, jF) {
      try {
        FF(jF)
      } catch (pF) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", pF)
      }
    }

    function CF() {
      return KF
    }

    function qF(FF) {
      tF.push(FF), null !== KF && zF(FF, KF)
    }

    function gF(FF) {
      return oF ??= Promise.all([pF.e(89), pF.e(119), pF.e(92), pF.e(177), pF.e(95), pF.e(236), pF.e(267), pF.e(118), pF.e(256), pF.e(136), pF.e(98), pF.e(319), pF.e(97), pF.e(235), pF.e(53), pF.e(190), pF.e(222), pF.e(224), pF.e(292), pF.e(137), pF.e(110), pF.e(73)]).then((() => pF(44461))).then((jF => {
        jF.loadAudio(FF), KF = jF;
        for (const FF of tF) zF(FF, jF);
        return jF
      })).catch((FF => {
        throw oF = null, FF
      })), oF
    }
    async function iF(FF, jF) {
      try {
        const pF = await gF(FF);
        await pF.loadClientGame(jF)
      } catch (pF) {
        throw new HF(pF)
      }
    }

    function lF(FF, jF) {
      vF = {
        running: FF,
        shell: jF
      }
    }

    function sF() {
      return WF
    }
    async function ZF(FF) {
      const jF = vF;
      if ((null === jF || void 0 === jF ? void 0 : jF.running) !== FF) throw new Error("the core's session has ended");
      const pF = await gF(jF.shell.audio).catch((FF => {
        throw new HF(FF)
      }));
      if (null !== WF) return WF;
      if (vF !== jF || FF.isStopped) throw new Error("the core stopped while the game code loaded");
      if (WF = pF.startGameHost(FF, jF.shell), null === WF) throw new Error("the core's shared tables didn't read, so the game can't start");
      return WF
    }

    function yF() {
      null !== WF && (null !== KF ? KF.endGameHost(WF) : WF.closeGame()), WF = null, vF = null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);