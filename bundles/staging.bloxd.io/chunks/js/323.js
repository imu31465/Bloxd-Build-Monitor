export const id = 323;
export const ids = [323];
export const modules = {
  44193: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      d: () => FU
    });
    const nU = "The world isn't loaded, so no blocks can be seen.",
      FU = "The world isn't loaded, so nothing in it can be seen."
  },
  44145: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => WU,
      f: () => tU,
      h: () => fU,
      i: () => aU
    });
    var nU = eU(22),
      FU = eU(44149),
      OU = eU(41950),
      pU = eU(44153),
      KU = eU(44141),
      TU = eU(44155),
      wU = eU(44174);

    function qU(UU) {
      var jU, eU;
      const nU = (0, OU.i)();
      return nU ? null === (jU = (0, FU.b)(nU.api, UU[0], UU[1], UU[2])) || void 0 === jU || null === (eU = jU.persisted) || void 0 === eU ? void 0 : eU.shared : void 0
    }

    function uU(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }
    const AU = new Map;
    let lU = null,
      JU = 0;

    function WU() {
      return JU
    }

    function aU(UU) {
      const jU = null !== lU && lU.key === uU(UU.pos) ? lU.type : null;
      if (null === jU) return UU;
      let eU = null;
      if ("Iron" === jU) {
        const {
          cachedPasskey: jU,
          ...nU
        } = zU(UU.pos);
        eU = {
          Xp: null !== jU && void 0 !== jU ? jU : [0, 0, 0, 0],
          ...nU
        }
      }
      return {
        ...UU,
        type: jU,
        ironChest: eU
      }
    }

    function zU(UU) {
      const jU = qU(UU),
        eU = null === jU || void 0 === jU ? void 0 : jU.ownerDbId,
        nU = function(UU) {
          var jU;
          let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU(UU);
          const nU = uU(UU),
            FU = AU.get(nU);
          return FU ? FU.lastOpened < (null !== (jU = null === eU || void 0 === eU ? void 0 : eU.passkeyLastUpdated) && void 0 !== jU ? jU : 0) ? (AU.delete(nU), null) : [...FU.Xp] : null
        }(UU, jU);
      return void 0 === eU ? {
        cachedPasskey: nU
      } : {
        ownerDbId: eU,
        cachedPasskey: nU
      }
    }(0, wU.k)(pU.b, (UU => {
      const jU = (0, TU.f)(pU.b, UU);
      if (!(0, TU.c)(jU) || jU.Ye) return;
      if (JU++, !jU.Xe || null === jU.Be) return void(lU = null);
      const eU = uU(jU.Be);
      lU = {
        key: eU,
        type: jU.Ee
      }, null !== jU.Ze && AU.set(eU, {
        Xp: [...jU.Ze],
        lastOpened: Date.now()
      })
    })), (0, wU.f)((() => {
      AU.clear(), lU = null, JU++
    })), (0, wU.h)((() => {
      nU.m.Au("gameConnectionResumed"), null !== lU && (lU = null, JU++, nU.m.Au("chestToggleFromServer", !1, !0))
    }));
    const fU = {
        boardEditRequested: {
          watch: UU => (0, nU.q)("EditBoard", (jU => {
            let {
              pos: eU
            } = jU;
            if (null === eU) return void UU(null);
            const nU = (0, OU.i)(),
              FU = (0, OU.r)();
            nU && FU && UU(FU.readBoardToEdit(nU.api, nU.chunks, eU))
          }))
        },
        ironChestOpenRequested: {
          watch: UU => (0, nU.q)("OpenIronChest", (jU => {
            let {
              pos: eU
            } = jU;
            UU(function(UU) {
              return {
                pos: UU,
                ...zU(UU)
              }
            }(eU))
          }))
        }
      },
      tU = {
        writeOnBoard(UU) {
          var jU;
          let {
            pos: eU,
            text: nU,
            uK: FU,
            textSize: pU
          } = UU;
          null === (jU = (0, OU.i)()) || void 0 === jU || jU.send(KU.b.UpdateBoard, (0, KU.ib)({
            wK: eU,
            qK: nU,
            uK: FU,
            AK: pU
          }))
        },
        writeBook(UU) {
          var jU;
          let {
            pages: eU,
            title: nU,
            published: FU
          } = UU;
          null === (jU = (0, OU.i)()) || void 0 === jU || jU.send(KU.b.UpdateBook, (0, KU.lb)({
            tp: eU,
            Hp: nU,
            Dp: FU
          }))
        },
        writeNameTag(UU) {
          var jU;
          null === (jU = (0, OU.i)()) || void 0 === jU || jU.send(KU.b.UpdateNameTag, UU)
        },
        setCustomLobbyBlock(UU) {
          let {
            pos: jU,
            blockName: eU
          } = UU;
          const nU = (0, OU.r)(),
            FU = (0, OU.i)();
          nU && FU && FU.send(KU.b.SetCustomLobbyBlock, (0, KU.W)({
            Qq: nU.blockIdOf(eU),
            gq: jU
          }))
        }
      }
  },
  44180: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => uU,
      e: () => pU,
      h: () => qU
    });
    var nU = eU(44134),
      FU = eU(7950),
      OU = eU(41950);

    function pU() {
      var UU;
      const jU = null === (UU = (0, OU.i)()) || void 0 === UU ? void 0 : UU.api.localId;
      return void 0 === jU || jU === nU.cd ? null : String(jU)
    }
    const KU = new Set;
    let TU = null;

    function wU() {
      const UU = (0, OU.i)();
      if (null === UU) return;
      let jU = null;
      for (const nU of KU) try {
        nU.follow(UU)
      } catch (eU) {
        jU ??= {
          error: eU
        }
      }
      if (null !== jU) throw jU.error
    }

    function qU(UU) {
      let jU = null,
        eU = null,
        nU = !1;
      const pU = {
        follow(FU) {
          if (nU || FU === jU) return;
          const OU = eU;
          if (jU = FU, eU = null, null === OU || void 0 === OU || OU(), nU) return;
          const pU = UU(FU);
          nU ? pU() : eU = pU
        }
      };
      KU.add(pU), TU ??= (0, FU.v)(wU);
      const qU = () => {
          var UU;
          (nU = !0, KU.delete(pU), 0 === KU.size) && (null === (UU = TU) || void 0 === UU || UU(), TU = null);
          const FU = eU;
          jU = null, eU = null, null === FU || void 0 === FU || FU()
        },
        uU = (0, OU.i)();
      if (null !== uU) try {
        pU.follow(uU)
      } catch (AU) {
        throw qU(), AU
      }
      return qU
    }

    function uU(UU, jU, eU) {
      return {
        current: () => {
          const eU = (0, OU.i)();
          return null === eU ? jU : UU(eU)()
        },
        watch: jU => qU((nU => {
          const FU = UU(nU);
          let OU = FU();
          return jU(OU), eU((() => {
            const UU = FU();
            UU !== OU && (OU = UU, jU(UU))
          }))
        }))
      }
    }
  },
  44178: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU
    });
    var nU = eU(41950),
      FU = eU(44180),
      OU = eU(44189);

    function pU() {
      var UU, jU;
      return null !== (UU = null === (jU = (0, nU.i)()) || void 0 === jU ? void 0 : jU.itemBridgeSources) && void 0 !== UU ? UU : OU.e
    }

    function KU(UU) {
      return {
        current: () => pU().states[UU].current(),
        watch: jU => (0, FU.h)((eU => {
          const nU = eU.itemBridgeSources.states[UU];
          return jU(nU.current()), nU.watch(jU)
        }))
      }
    }

    function TU(UU) {
      return {
        watch: jU => (0, FU.h)((eU => eU.itemBridgeSources.events[UU].watch(jU)))
      }
    }
    const wU = {
      states: {
        inventory: KU("inventory"),
        hotbar: KU("hotbar"),
        crafting: KU("crafting"),
        heldItemAim: KU("heldItemAim")
      },
      events: {
        hotbarSlotRequested: TU("hotbarSlotRequested"),
        hotbarScrolled: TU("hotbarScrolled"),
        numberKeyPressed: TU("numberKeyPressed"),
        inventoryDropRequested: TU("inventoryDropRequested"),
        chestToggled: TU("chestToggled"),
        chestRefreshed: TU("chestRefreshed"),
        inventorySynced: TU("inventorySynced"),
        enchantingTableOpened: TU("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: UU => pU().commands.selectHotbarSlot(UU),
        removeInventoryItem: UU => pU().commands.removeInventoryItem(UU),
        swapInventorySlots: UU => pU().commands.swapInventorySlots(UU),
        moveInventoryItem: UU => pU().commands.moveInventoryItem(UU),
        quickMoveInventoryItem: UU => pU().commands.quickMoveInventoryItem(UU),
        closeChest: UU => pU().commands.closeChest(UU),
        focusCrafting: UU => pU().commands.focusCrafting(UU),
        craftRecipe: UU => pU().commands.craftRecipe(UU),
        salvageItem: UU => pU().commands.salvageItem(UU),
        enchantItem: UU => pU().commands.enchantItem(UU)
      },
      queries: {
        enchantingOffer: UU => pU().queries.enchantingOffer(UU)
      }
    }
  },
  44189: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU
    });
    var nU = eU(44193),
      FU = eU(42548);

    function OU(UU) {
      return {
        current: () => UU,
        watch: () => () => {}
      }
    }

    function pU() {}
    const KU = Object.freeze([0, 0, 0]),
      TU = {
        states: {
          health: OU({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: OU({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: OU({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: OU({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: OU({}),
          creativeVisibility: OU({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: OU(null),
          heldItemAim: OU({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: OU(!1),
          gliderBoostFuel: OU(0),
          flight: OU({
            canFly: !1,
            flying: !1
          }),
          crafting: OU({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: OU({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: OU({}),
          fullInventory: OU(!1),
          crosshairTarget: OU({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: OU(!0),
          freeCamera: OU({
            allowed: !1,
            movesFly: !1
          }),
          replay: OU(null),
          replayEdits: OU(null),
          replayRecorder: OU(FU.c),
          replayVideoExporting: OU(!1)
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
          selectHotbarSlot: pU,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: pU,
          setInventoryOpen: pU,
          changeIronChestPasskey: pU,
          dragReplayCamera: pU,
          applyTemporaryThirdPerson: pU,
          holdEmoteWheel: pU,
          recordFlyingMiddleText: pU,
          focusCrafting: pU,
          craftRecipe: () => ({
            Mp: 0,
            bw: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: pU,
          setShopOpen: pU,
          buyShopItem: pU,
          saveBedwarsQuickBuy: pU,
          lobbyManage: pU,
          sendChatMessage: () => !1,
          ignorePlayer: pU,
          reportPlayer: pU,
          reportWorldCodeChat: pU,
          requestDiscordReportKey: pU,
          reportLobbyOrGame: pU,
          playEmote: pU,
          updateMyCosmetic: pU,
          writeOnBoard: pU,
          writeBook: pU,
          writeNameTag: pU,
          setCustomLobbyBlock: pU,
          openIronChest: pU,
          sendCodeCollab: pU,
          clickCodeBlock: pU,
          bindCustomButtonKeys: pU,
          pressCustomButton: pU,
          moveReplayFreecam: pU,
          holdReplayFreecamVertical: pU,
          respawn: pU,
          wakeUp: pU,
          requestLeaderboard: pU,
          completeTask: pU,
          setServerCookie: pU,
          achievementRequest: pU,
          answerUiRequest: pU,
          chooseRewardedAd: pU,
          answerCreatorPurchase: pU,
          setCameraZoom: pU,
          setFreeCameraMovesFly: pU,
          setBlockHighlight: pU,
          setCrosshairInteractPrompt: pU,
          setLookSensitivity: pU,
          replayAction: pU,
          setReplayPlaying: pU,
          seekReplay: pU,
          setReplayCameraMode: pU,
          syncReplayCameraMode: pU,
          setReplayCameraKeyframe: pU,
          moveReplayCameraKeyframe: pU,
          deleteReplayCameraKeyframes: pU,
          setReplayPlaybackMark: pU,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: pU,
          exportReplayVideo: pU,
          toggleRecording: pU,
          saveClip: pU,
          setRecorderPrefs: pU,
          setReplayViewerOpen: pU
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => nU.c,
          worldCodeAiGameState: () => nU.d
        },
        lookups: {
          localPos: () => KU,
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
  44139: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => cU,
      e: () => SU,
      h: () => NU,
      i: () => LU,
      l: () => DU
    });
    var nU = eU(44195),
      FU = eU(448),
      OU = eU(2719),
      pU = eU(2729),
      KU = eU(6426),
      TU = eU(42551),
      wU = eU(1827),
      qU = eU(41950),
      uU = eU(7849),
      AU = eU(4301),
      lU = eU(44141),
      JU = eU(44145),
      WU = eU(44178);
    let aU = null;

    function zU(UU) {
      const jU = new Map,
        eU = eU => {
          if ("string" !== typeof eU) return;
          let nU = jU.get(eU);
          return void 0 === nU && (nU = UU(eU), void 0 !== nU && jU.set(eU, nU)), nU
        };
      return new Proxy({}, {
        get: (UU, jU) => eU(jU),
        has: (UU, jU) => void 0 !== eU(jU)
      })
    }

    function fU(UU) {
      const jU = (0, KU.d)(UU);
      return void 0 !== jU && (0, KU.e)(jU) === UU
    }

    function tU(UU) {
      var jU;
      const eU = null === (jU = (0, qU.i)()) || void 0 === jU ? void 0 : jU.tables;
      if (void 0 === eU || !fU(UU)) return;
      const nU = {
          displayName: eU.getDisplayName(UU)
        },
        FU = eU.getItemStat(UU, "description");
      void 0 !== FU && null !== FU && (nU.description = FU);
      const {
        rootName: OU
      } = eU.getMetaInfo(UU);
      OU !== UU && (nU.rootName = OU);
      const pU = eU.getItemStat(UU, "armourReduction");
      return void 0 !== pU && null !== pU && (nU.armourReduction = pU), nU
    }(0, qU.u)((UU => {
      aU = UU
    }));
    const HU = (0, pU.g)("DisplayName", "Description");

    function DU() {
      return Boolean(OU.e.get("useInventory") && OU.e.get("useFullInventory"))
    }
    let RU = null;
    const LU = {
        inventory: function() {
          const UU = WU.c.states.inventory;
          let jU = null;
          const eU = UU => {
            var eU;
            return null === UU.chest ? UU : ((null === (eU = jU) || void 0 === eU ? void 0 : eU.from) === UU && jU.chestVersion === (0, JU.b)() || (jU = {
              from: UU,
              chestVersion: (0, JU.b)(),
              view: {
                ...UU,
                chest: (0, JU.i)(UU.chest)
              }
            }), jU.view)
          };
          return {
            current: () => eU(UU.current()),
            watch: jU => UU.watch((UU => {
              jU(eU(UU))
            }))
          }
        }(),
        crafting: WU.c.states.crafting,
        stationItems: {
          current() {
            var UU;
            return (null === (UU = RU) || void 0 === UU ? void 0 : UU.namesVersion) !== (0, KU.g)() && (RU = {
              namesVersion: (0, KU.g)(),
              items: {
                enchantable: zU((UU => {
                  const jU = (0, KU.d)(UU);
                  return void 0 !== jU && null !== aU && aU.enchantmentPerksOf(jU).length > 0 || void 0
                })),
                salvageable: zU((UU => !(!fU(UU) || null === (0, TU.c)(UU)) || void 0))
              }
            }), RU.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let UU = null;
          const jU = () => {
            var jU;
            return (null === (jU = UU) || void 0 === jU ? void 0 : jU.namesVersion) !== (0, KU.g)() && (UU = {
              namesVersion: (0, KU.g)(),
              infos: zU(tU)
            }), UU.infos
          };
          return {
            current: jU,
            watch: eU => (0, pU.o)((nU => {
              nU.some(HU) && (UU = null, eU(jU()))
            }))
          }
        }(),
        creativeVisibility: (0, pU.l)((function() {
          const UU = {};
          for (const FU of null !== (jU = null === (eU = aU) || void 0 === eU ? void 0 : eU.creativeItemIds()) && void 0 !== jU ? jU : []) {
            var jU, eU, pU, TU;
            const wU = (0, KU.e)(FU);
            if (void 0 === wU) continue;
            const qU = null !== (pU = OU.e.get((0, nU.e)(wU, "showInCreativeInven"))) && void 0 !== pU ? pU : null === (TU = aU) || void 0 === TU ? void 0 : TU.showInCreativeInvenOf(FU);
            "boolean" === typeof qU && (UU[wU] = qU)
          }
          return {
            publicLobby: (0, FU.z)((0, wU.d)().lobbyName),
            shownInGame: UU
          }
        }), ["connectedGameChanged"], (0, pU.g)("ShowInCreativeInven")),
        fullInventory: (0, pU.l)(DU, [], (0, pU.h)("useInventory", "useFullInventory"))
      },
      SU = {
        inventoryDropRequested: WU.c.events.inventoryDropRequested,
        chestToggled: WU.c.events.chestToggled,
        chestRefreshed: WU.c.events.chestRefreshed,
        inventorySynced: WU.c.events.inventorySynced,
        enchantingTableOpened: WU.c.events.enchantingTableOpened
      },
      cU = {
        removeInventoryItem: WU.c.commands.removeInventoryItem,
        swapInventorySlots: WU.c.commands.swapInventorySlots,
        moveInventoryItem: WU.c.commands.moveInventoryItem,
        quickMoveInventoryItem: WU.c.commands.quickMoveInventoryItem,
        closeChest: WU.c.commands.closeChest,
        setInventoryOpen(UU) {
          (0, uU.g)(AU.x.InventoryOpen, UU ? AU.x.InventoryOpen : 0)
        },
        focusCrafting: WU.c.commands.focusCrafting,
        craftRecipe: WU.c.commands.craftRecipe,
        salvageItem: WU.c.commands.salvageItem,
        enchantItem: WU.c.commands.enchantItem,
        changeIronChestPasskey(UU) {
          var jU;
          let {
            pos: eU,
            Xp: nU
          } = UU;
          null === (jU = (0, qU.i)()) || void 0 === jU || jU.send(lU.b.ChangeIronChestPasskey, (0, lU.k)({
            Be: eU,
            Xp: nU
          }))
        },
        openIronChest(UU) {
          var jU;
          let {
            pos: eU,
            Xp: nU
          } = UU;
          null === (jU = (0, qU.i)()) || void 0 === jU || jU.send(lU.b.OpenIronChest, (0, lU.S)({
            Be: eU,
            Xp: nU
          }))
        }
      },
      NU = {
        enchantingOffer: WU.c.queries.enchantingOffer
      }
  },
  44149: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU,
      e: () => TU,
      f: () => KU
    });
    var nU = eU(1609),
      FU = eU(44134);
    const OU = new TextDecoder,
      pU = new TextEncoder;

    function KU(UU, jU) {
      const eU = UU.queries.entityName(jU);
      if (eU === FU.Pc) return;
      const pU = UU.memoryData(UU.scratch(), 4 + eU, 4, "entity_name's answer");
      if (!pU) return;
      const KU = pU.getUint32(0, !0),
        TU = OU.decode(new Uint8Array(pU.buffer, pU.byteOffset + 4, eU));
      return (0, nU.d)(TU, !1, KU === FU.Ud ? null : KU)
    }

    function TU(UU, jU, eU) {
      const nU = pU.encode(eU);
      if (nU.length > FU.Cb) return !1;
      const OU = UU.memoryView(Uint8Array, UU.scratch(), nU.length, "has_effect's name");
      return !!OU && (OU.set(nU), 1 === UU.queries.hasEffect(jU, nU.length))
    }

    function wU(UU, jU, eU, nU) {
      const pU = UU.queries.blockData(jU, eU, nU);
      if (pU === FU.Pc) return;
      const KU = UU.memoryView(Uint8Array, UU.scratch(), pU, "block_data's answer");
      return KU ? JSON.parse(OU.decode(KU)) : void 0
    }
  },
  41925: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      d: () => qU,
      f: () => pU,
      j: () => FU,
      k: () => KU,
      m: () => wU
    });
    class nU extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function FU(UU) {
      return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
    }
    const OU = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function pU(UU) {
      var jU;
      return UU instanceof WebAssembly.RuntimeError || UU instanceof nU || FU(UU) && OU.test(null !== (jU = UU.stack) && void 0 !== jU ? jU : "")
    }

    function KU(UU, jU) {
      if (pU(UU)) throw UU;
      console.error(jU, UU)
    }

    function TU(UU, jU, eU, FU, OU) {
      if (jU % FU !== 0 || jU + eU > UU.byteLength) throw new nU(`${OU}: ${eU} bytes at ${jU}, ${FU}-aligned, outside ${UU.byteLength} bytes of memory`)
    }

    function wU(UU, jU, eU, nU, FU) {
      return 0 === eU ? null : (TU(jU, eU, nU * UU.BYTES_PER_ELEMENT, UU.BYTES_PER_ELEMENT, FU), new UU(jU, eU, nU))
    }

    function qU(UU, jU, eU, nU, FU) {
      return 0 === jU ? null : (TU(UU, jU, eU, nU, FU), new DataView(UU, jU, eU))
    }
  },
  41950: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU,
      g: () => zU,
      i: () => WU,
      m: () => aU,
      n: () => AU,
      q: () => lU,
      r: () => qU,
      u: () => uU,
      x: () => JU
    });
    class nU extends Error {
      constructor(UU) {
        super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
          cause: UU
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
      }
    }
    let FU = null,
      OU = null,
      pU = null;
    const KU = [];
    let TU = null;

    function wU(UU, jU) {
      try {
        UU(jU)
      } catch (eU) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", eU)
      }
    }

    function qU() {
      return TU
    }

    function uU(UU) {
      null === TU ? KU.push(UU) : wU(UU, TU)
    }

    function AU(UU) {
      return FU ??= Promise.all([eU.e(104), eU.e(139), eU.e(219), eU.e(110), eU.e(262), eU.e(296), eU.e(137), eU.e(315), eU.e(132), eU.e(350), eU.e(294), eU.e(351), eU.e(115), eU.e(116), eU.e(265), eU.e(61), eU.e(128), eU.e(361), eU.e(337), eU.e(168), eU.e(314), eU.e(353), eU.e(84)]).then((() => eU(46745))).then((jU => {
        jU.loadAudio(UU), TU = jU;
        for (const UU of KU.splice(0)) wU(UU, jU);
        return jU
      })).catch((UU => {
        throw FU = null, UU
      })), FU
    }
    async function lU(UU, jU) {
      try {
        const eU = await AU(UU);
        await eU.loadClientGame(jU)
      } catch (eU) {
        throw new nU(eU)
      }
    }

    function JU(UU, jU) {
      OU = {
        running: UU,
        shell: jU
      }
    }

    function WU() {
      return pU
    }
    async function aU(UU) {
      const jU = OU;
      if ((null === jU || void 0 === jU ? void 0 : jU.running) !== UU) throw new Error("the core's session has ended");
      const eU = await AU(jU.shell.audio).catch((UU => {
        throw new nU(UU)
      }));
      if (null !== pU) return pU;
      if (OU !== jU || UU.isStopped) throw new Error("the core stopped while the game code loaded");
      if (pU = eU.startGameHost(UU, jU.shell), null === pU) throw new Error("the core's shared tables didn't read, so the game can't start");
      return pU
    }

    function zU() {
      null !== pU && (null !== TU ? TU.endGameHost(pU) : pU.closeGame()), pU = null, OU = null
    }
  },
  44195: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      e: () => KU
    });
    var nU = eU(474),
      FU = eU(10022);
    const OU = new Set(FU.k),
      pU = new Map;

    function KU(UU, jU) {
      let eU = pU.get(jU);
      void 0 === eU && (eU = new Map, pU.set(jU, eU));
      let FU = eU.get(UU);
      return void 0 === FU && (FU = `${UU}${(0,nU.v)(jU)}`, eU.set(UU, FU)), FU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);