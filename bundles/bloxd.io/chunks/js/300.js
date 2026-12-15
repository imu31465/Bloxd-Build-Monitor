export const id = 300;
export const ids = [300];
export const modules = {
  42872: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => LO
    });
    const kO = "The world isn't loaded, so no blocks can be seen.",
      LO = "The world isn't loaded, so nothing in it can be seen."
  },
  42811: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => wO,
      e: () => RO,
      g: () => UO,
      k: () => bO
    });
    var kO = EO(24),
      LO = EO(42816),
      zO = EO(40807),
      nO = EO(42822),
      dO = EO(42804),
      BO = EO(42824),
      HO = EO(42847);

    function QO(OO) {
      var yO, EO;
      const kO = (0, zO.i)();
      return kO ? null === (yO = (0, LO.c)(kO.api, OO[0], OO[1], OO[2])) || void 0 === yO || null === (EO = yO.persisted) || void 0 === EO ? void 0 : EO.shared : void 0
    }

    function hO(OO) {
      return `${OO[0]},${OO[1]},${OO[2]}`
    }
    const VO = new Map;
    let tO = null,
      gO = 0;

    function wO() {
      return gO
    }

    function bO(OO) {
      const yO = null !== tO && tO.key === hO(OO.pos) ? tO.type : null;
      if (null === yO) return OO;
      let EO = null;
      if ("Iron" === yO) {
        const {
          cachedPasskey: yO,
          ...kO
        } = DO(OO.pos);
        EO = {
          NB: null !== yO && void 0 !== yO ? yO : [0, 0, 0, 0],
          ...kO
        }
      }
      return {
        ...OO,
        type: yO,
        ironChest: EO
      }
    }

    function DO(OO) {
      const yO = QO(OO),
        EO = null === yO || void 0 === yO ? void 0 : yO.ownerDbId,
        kO = function(OO) {
          var yO;
          let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QO(OO);
          const kO = hO(OO),
            LO = VO.get(kO);
          return LO ? LO.lastOpened < (null !== (yO = null === EO || void 0 === EO ? void 0 : EO.passkeyLastUpdated) && void 0 !== yO ? yO : 0) ? (VO.delete(kO), null) : [...LO.NB] : null
        }(OO, yO);
      return void 0 === EO ? {
        cachedPasskey: kO
      } : {
        ownerDbId: EO,
        cachedPasskey: kO
      }
    }(0, HO.j)(nO.c, (OO => {
      const yO = (0, BO.f)(nO.c, OO);
      if (!(0, BO.e)(yO) || yO.FE) return;
      if (gO++, !yO.DE || null === yO.KE) return void(tO = null);
      const EO = hO(yO.KE);
      tO = {
        key: EO,
        type: yO.RE
      }, null !== yO.cE && VO.set(EO, {
        NB: [...yO.cE],
        lastOpened: Date.now()
      })
    })), (0, HO.g)((() => {
      VO.clear(), tO = null, gO++
    })), (0, HO.i)((() => {
      kO.l.Bh("gameConnectionResumed"), null !== tO && (tO = null, gO++, kO.l.Bh("chestToggleFromServer", !1, !0))
    }));
    const UO = {
        boardEditRequested: {
          watch: OO => (0, kO.n)("EditBoard", (yO => {
            let {
              pos: EO
            } = yO;
            if (null === EO) return void OO(null);
            const kO = (0, zO.i)(),
              LO = (0, zO.p)();
            kO && LO && OO(LO.readBoardToEdit(kO.api, kO.chunks, EO))
          }))
        },
        ironChestOpenRequested: {
          watch: OO => (0, kO.n)("OpenIronChest", (yO => {
            let {
              pos: EO
            } = yO;
            OO(function(OO) {
              return {
                pos: OO,
                ...DO(OO)
              }
            }(EO))
          }))
        }
      },
      RO = {
        writeOnBoard(OO) {
          var yO;
          let {
            pos: EO,
            text: kO,
            ld: LO,
            textSize: nO
          } = OO;
          null === (yO = (0, zO.i)()) || void 0 === yO || yO.send(dO.e.UpdateBoard, (0, dO.eb)({
            sd: EO,
            od: kO,
            ld: LO,
            Td: nO
          }))
        },
        writeBook(OO) {
          var yO;
          let {
            pages: EO,
            title: kO,
            published: LO
          } = OO;
          null === (yO = (0, zO.i)()) || void 0 === yO || yO.send(dO.e.UpdateBook, (0, dO.ib)({
            zH: EO,
            nH: kO,
            dH: LO
          }))
        },
        writeNameTag(OO) {
          var yO;
          null === (yO = (0, zO.i)()) || void 0 === yO || yO.send(dO.e.UpdateNameTag, OO)
        },
        setCustomLobbyBlock(OO) {
          let {
            pos: yO,
            blockName: EO
          } = OO;
          const kO = (0, zO.p)(),
            LO = (0, zO.i)();
          kO && LO && LO.send(dO.e.SetCustomLobbyBlock, (0, dO.O)({
            bn: kO.blockIdOf(EO),
            wn: yO
          }))
        }
      }
  },
  42862: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => hO,
      d: () => nO,
      f: () => QO
    });
    var kO = EO(42791),
      LO = EO(7253),
      zO = EO(40807);

    function nO() {
      var OO;
      const yO = null === (OO = (0, zO.i)()) || void 0 === OO ? void 0 : OO.api.localId;
      return void 0 === yO || yO === kO.Qc ? null : String(yO)
    }
    const dO = new Set;
    let BO = null;

    function HO() {
      const OO = (0, zO.i)();
      if (null === OO) return;
      let yO = null;
      for (const kO of dO) try {
        kO.follow(OO)
      } catch (EO) {
        yO ??= {
          error: EO
        }
      }
      if (null !== yO) throw yO.error
    }

    function QO(OO) {
      let yO = null,
        EO = null,
        kO = !1;
      const nO = {
        follow(LO) {
          if (kO || LO === yO) return;
          const zO = EO;
          if (yO = LO, EO = null, null === zO || void 0 === zO || zO(), kO) return;
          const nO = OO(LO);
          kO ? nO() : EO = nO
        }
      };
      dO.add(nO), BO ??= (0, LO.z)(HO);
      const QO = () => {
          var OO;
          (kO = !0, dO.delete(nO), 0 === dO.size) && (null === (OO = BO) || void 0 === OO || OO(), BO = null);
          const LO = EO;
          yO = null, EO = null, null === LO || void 0 === LO || LO()
        },
        hO = (0, zO.i)();
      if (null !== hO) try {
        nO.follow(hO)
      } catch (VO) {
        throw QO(), VO
      }
      return QO
    }

    function hO(OO, yO, EO) {
      return {
        current: () => {
          const EO = (0, zO.i)();
          return null === EO ? yO : OO(EO)()
        },
        watch: yO => QO((kO => {
          const LO = OO(kO);
          let zO = LO();
          return yO(zO), EO((() => {
            const OO = LO();
            OO !== zO && (zO = OO, yO(OO))
          }))
        }))
      }
    }
  },
  42855: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => HO
    });
    var kO = EO(40807),
      LO = EO(42862),
      zO = EO(42867);

    function nO() {
      var OO, yO;
      return null !== (OO = null === (yO = (0, kO.i)()) || void 0 === yO ? void 0 : yO.itemBridgeSources) && void 0 !== OO ? OO : zO.d
    }

    function dO(OO) {
      return {
        current: () => nO().states[OO].current(),
        watch: yO => (0, LO.f)((EO => {
          const kO = EO.itemBridgeSources.states[OO];
          return yO(kO.current()), kO.watch(yO)
        }))
      }
    }

    function BO(OO) {
      return {
        watch: yO => (0, LO.f)((EO => EO.itemBridgeSources.events[OO].watch(yO)))
      }
    }
    const HO = {
      states: {
        inventory: dO("inventory"),
        hotbar: dO("hotbar"),
        crafting: dO("crafting"),
        heldItemAim: dO("heldItemAim")
      },
      events: {
        hotbarSlotRequested: BO("hotbarSlotRequested"),
        hotbarScrolled: BO("hotbarScrolled"),
        numberKeyPressed: BO("numberKeyPressed"),
        inventoryDropRequested: BO("inventoryDropRequested"),
        chestToggled: BO("chestToggled"),
        chestRefreshed: BO("chestRefreshed"),
        inventorySynced: BO("inventorySynced"),
        enchantingTableOpened: BO("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: OO => nO().commands.selectHotbarSlot(OO),
        removeInventoryItem: OO => nO().commands.removeInventoryItem(OO),
        swapInventorySlots: OO => nO().commands.swapInventorySlots(OO),
        moveInventoryItem: OO => nO().commands.moveInventoryItem(OO),
        quickMoveInventoryItem: OO => nO().commands.quickMoveInventoryItem(OO),
        closeChest: OO => nO().commands.closeChest(OO),
        focusCrafting: OO => nO().commands.focusCrafting(OO),
        craftRecipe: OO => nO().commands.craftRecipe(OO),
        salvageItem: OO => nO().commands.salvageItem(OO),
        enchantItem: OO => nO().commands.enchantItem(OO)
      },
      queries: {
        enchantingOffer: OO => nO().queries.enchantingOffer(OO)
      }
    }
  },
  42867: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO
    });
    var kO = EO(42872),
      LO = EO(41478);

    function zO(OO) {
      return {
        current: () => OO,
        watch: () => () => {}
      }
    }

    function nO() {}
    const dO = Object.freeze([0, 0, 0]),
      BO = {
        states: {
          health: zO({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: zO({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: zO({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: zO({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: zO({}),
          creativeVisibility: zO({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: zO(null),
          heldItemAim: zO({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: zO(!1),
          gliderBoostFuel: zO(0),
          flight: zO({
            canFly: !1,
            flying: !1
          }),
          crafting: zO({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: zO({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: zO({}),
          fullInventory: zO(!1),
          crosshairTarget: zO({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: zO(!0),
          freeCamera: zO({
            allowed: !1,
            movesFly: !1
          }),
          replay: zO(null),
          replayEdits: zO(null),
          replayRecorder: zO(LO.b),
          replayVideoExporting: zO(!1)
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
          selectHotbarSlot: nO,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: nO,
          setInventoryOpen: nO,
          changeIronChestPasskey: nO,
          dragReplayCamera: nO,
          applyTemporaryThirdPerson: nO,
          holdEmoteWheel: nO,
          recordFlyingMiddleText: nO,
          focusCrafting: nO,
          craftRecipe: () => ({
            Pd: 0,
            Gn: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: nO,
          setShopOpen: nO,
          buyShopItem: nO,
          saveBedwarsQuickBuy: nO,
          lobbyManage: nO,
          sendChatMessage: () => !1,
          ignorePlayer: nO,
          reportPlayer: nO,
          reportWorldCodeChat: nO,
          requestDiscordReportKey: nO,
          reportLobbyOrGame: nO,
          playEmote: nO,
          updateMyCosmetic: nO,
          writeOnBoard: nO,
          writeBook: nO,
          writeNameTag: nO,
          setCustomLobbyBlock: nO,
          openIronChest: nO,
          sendCodeCollab: nO,
          clickCodeBlock: nO,
          bindCustomButtonKeys: nO,
          pressCustomButton: nO,
          moveReplayFreecam: nO,
          holdReplayFreecamVertical: nO,
          respawn: nO,
          wakeUp: nO,
          requestLeaderboard: nO,
          completeTask: nO,
          setServerCookie: nO,
          achievementRequest: nO,
          answerUiRequest: nO,
          chooseRewardedAd: nO,
          setCameraZoom: nO,
          setFreeCameraMovesFly: nO,
          setBlockHighlight: nO,
          setCrosshairInteractPrompt: nO,
          setLookSensitivity: nO,
          replayAction: nO,
          setReplayPlaying: nO,
          seekReplay: nO,
          setReplayCameraMode: nO,
          syncReplayCameraMode: nO,
          setReplayCameraKeyframe: nO,
          moveReplayCameraKeyframe: nO,
          deleteReplayCameraKeyframes: nO,
          setReplayPlaybackMark: nO,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: nO,
          exportReplayVideo: nO,
          toggleRecording: nO,
          saveClip: nO,
          setRecorderPrefs: nO,
          setReplayViewerOpen: nO
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => kO.d,
          worldCodeAiGameState: () => kO.f
        },
        lookups: {
          localPos: () => dO,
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
  42795: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => ZO,
      e: () => GO,
      g: () => vO,
      k: () => fO,
      n: () => cO
    });
    var kO = EO(42875),
      LO = EO(393),
      zO = EO(2463),
      nO = EO(2477),
      dO = EO(5807),
      BO = EO(41483),
      HO = EO(1611),
      QO = EO(40807),
      hO = EO(7286),
      VO = EO(4041),
      tO = EO(42804),
      gO = EO(42811),
      wO = EO(42855);
    let bO = null;

    function DO(OO) {
      const yO = new Map,
        EO = EO => {
          if ("string" !== typeof EO) return;
          let kO = yO.get(EO);
          return void 0 === kO && (kO = OO(EO), void 0 !== kO && yO.set(EO, kO)), kO
        };
      return new Proxy({}, {
        get: (OO, yO) => EO(yO),
        has: (OO, yO) => void 0 !== EO(yO)
      })
    }

    function UO(OO) {
      const yO = (0, dO.b)(OO);
      return void 0 !== yO && (0, dO.d)(yO) === OO
    }

    function RO(OO) {
      var yO;
      const EO = null === (yO = (0, QO.i)()) || void 0 === yO ? void 0 : yO.tables;
      if (void 0 === EO || !UO(OO)) return;
      const kO = {
          displayName: EO.getDisplayName(OO)
        },
        LO = EO.getItemStat(OO, "description");
      void 0 !== LO && null !== LO && (kO.description = LO);
      const {
        rootName: zO
      } = EO.getMetaInfo(OO);
      zO !== OO && (kO.rootName = zO);
      const nO = EO.getItemStat(OO, "armourReduction");
      return void 0 !== nO && null !== nO && (kO.armourReduction = nO), kO
    }(0, QO.q)((OO => {
      bO = OO
    }));
    const KO = (0, nO.h)("DisplayName", "Description");

    function cO() {
      return Boolean(zO.e.get("useInventory") && zO.e.get("useFullInventory"))
    }
    let FO = null;
    const fO = {
        inventory: function() {
          const OO = wO.e.states.inventory;
          let yO = null;
          const EO = OO => {
            var EO;
            return null === OO.chest ? OO : ((null === (EO = yO) || void 0 === EO ? void 0 : EO.from) === OO && yO.chestVersion === (0, gO.d)() || (yO = {
              from: OO,
              chestVersion: (0, gO.d)(),
              view: {
                ...OO,
                chest: (0, gO.k)(OO.chest)
              }
            }), yO.view)
          };
          return {
            current: () => EO(OO.current()),
            watch: yO => OO.watch((OO => {
              yO(EO(OO))
            }))
          }
        }(),
        crafting: wO.e.states.crafting,
        stationItems: {
          current() {
            var OO;
            return (null === (OO = FO) || void 0 === OO ? void 0 : OO.namesVersion) !== (0, dO.e)() && (FO = {
              namesVersion: (0, dO.e)(),
              items: {
                enchantable: DO((OO => {
                  const yO = (0, dO.b)(OO);
                  return void 0 !== yO && null !== bO && bO.enchantmentPerksOf(yO).length > 0 || void 0
                })),
                salvageable: DO((OO => !(!UO(OO) || null === (0, BO.d)(OO)) || void 0))
              }
            }), FO.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let OO = null;
          const yO = () => {
            var yO;
            return (null === (yO = OO) || void 0 === yO ? void 0 : yO.namesVersion) !== (0, dO.e)() && (OO = {
              namesVersion: (0, dO.e)(),
              infos: DO(RO)
            }), OO.infos
          };
          return {
            current: yO,
            watch: EO => (0, nO.q)((kO => {
              kO.some(KO) && (OO = null, EO(yO()))
            }))
          }
        }(),
        creativeVisibility: (0, nO.o)((function() {
          const OO = {};
          for (const LO of null !== (yO = null === (EO = bO) || void 0 === EO ? void 0 : EO.creativeItemIds()) && void 0 !== yO ? yO : []) {
            var yO, EO, nO, BO;
            const HO = (0, dO.d)(LO);
            if (void 0 === HO) continue;
            const QO = null !== (nO = zO.e.get((0, kO.i)(HO, "showInCreativeInven"))) && void 0 !== nO ? nO : null === (BO = bO) || void 0 === BO ? void 0 : BO.showInCreativeInvenOf(LO);
            "boolean" === typeof QO && (OO[HO] = QO)
          }
          return {
            publicLobby: (0, LO.E)((0, HO.e)().lobbyName),
            shownInGame: OO
          }
        }), ["connectedGameChanged"], (0, nO.h)("ShowInCreativeInven")),
        fullInventory: (0, nO.o)(cO, [], (0, nO.k)("useInventory", "useFullInventory"))
      },
      GO = {
        inventoryDropRequested: wO.e.events.inventoryDropRequested,
        chestToggled: wO.e.events.chestToggled,
        chestRefreshed: wO.e.events.chestRefreshed,
        inventorySynced: wO.e.events.inventorySynced,
        enchantingTableOpened: wO.e.events.enchantingTableOpened
      },
      ZO = {
        removeInventoryItem: wO.e.commands.removeInventoryItem,
        swapInventorySlots: wO.e.commands.swapInventorySlots,
        moveInventoryItem: wO.e.commands.moveInventoryItem,
        quickMoveInventoryItem: wO.e.commands.quickMoveInventoryItem,
        closeChest: wO.e.commands.closeChest,
        setInventoryOpen(OO) {
          (0, hO.f)(VO.z.InventoryOpen, OO ? VO.z.InventoryOpen : 0)
        },
        focusCrafting: wO.e.commands.focusCrafting,
        craftRecipe: wO.e.commands.craftRecipe,
        salvageItem: wO.e.commands.salvageItem,
        enchantItem: wO.e.commands.enchantItem,
        changeIronChestPasskey(OO) {
          var yO;
          let {
            pos: EO,
            NB: kO
          } = OO;
          null === (yO = (0, QO.i)()) || void 0 === yO || yO.send(tO.e.ChangeIronChestPasskey, (0, tO.n)({
            KE: EO,
            NB: kO
          }))
        },
        openIronChest(OO) {
          var yO;
          let {
            pos: EO,
            NB: kO
          } = OO;
          null === (yO = (0, QO.i)()) || void 0 === yO || yO.send(tO.e.OpenIronChest, (0, tO.I)({
            KE: EO,
            NB: kO
          }))
        }
      },
      vO = {
        enchantingOffer: wO.e.queries.enchantingOffer
      }
  },
  40767: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO,
      e: () => QO,
      h: () => nO,
      k: () => LO,
      m: () => dO,
      n: () => HO
    });
    class kO extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function LO(OO) {
      return OO instanceof RangeError && /call stack/i.test(OO.message) || OO instanceof Error && "InternalError" === OO.name && /recursion/i.test(OO.message)
    }
    const zO = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function nO(OO) {
      var yO;
      return OO instanceof WebAssembly.RuntimeError || OO instanceof kO || LO(OO) && zO.test(null !== (yO = OO.stack) && void 0 !== yO ? yO : "")
    }

    function dO(OO, yO) {
      if (nO(OO)) throw OO;
      console.error(yO, OO)
    }

    function BO(OO, yO, EO, LO, zO) {
      if (yO % LO !== 0 || yO + EO > OO.byteLength) throw new kO(`${zO}: ${EO} bytes at ${yO}, ${LO}-aligned, outside ${OO.byteLength} bytes of memory`)
    }

    function HO(OO, yO, EO, kO, LO) {
      return 0 === EO ? null : (BO(yO, EO, kO * OO.BYTES_PER_ELEMENT, OO.BYTES_PER_ELEMENT, LO), new OO(yO, EO, kO))
    }

    function QO(OO, yO, EO, kO, LO) {
      return 0 === yO ? null : (BO(OO, yO, EO, kO, LO), new DataView(OO, yO, EO))
    }
  },
  40807: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      g: () => DO,
      i: () => wO,
      j: () => bO,
      k: () => VO,
      o: () => tO,
      p: () => QO,
      q: () => hO,
      s: () => gO
    });
    class kO extends Error {
      constructor(OO) {
        super(`the join's code did not load: ${OO instanceof Error?OO.message:String(OO)}`, {
          cause: OO
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === OO || void 0 === OO ? void 0 : OO.request
      }
    }
    let LO = null,
      zO = null,
      nO = null;
    const dO = [];
    let BO = null;

    function HO(OO, yO) {
      try {
        OO(yO)
      } catch (EO) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", EO)
      }
    }

    function QO() {
      return BO
    }

    function hO(OO) {
      null === BO ? dO.push(OO) : HO(OO, BO)
    }

    function VO(OO) {
      return LO ??= Promise.all([EO.e(132), EO.e(97), EO.e(199), EO.e(104), EO.e(241), EO.e(273), EO.e(130), EO.e(292), EO.e(125), EO.e(329), EO.e(270), EO.e(330), EO.e(118), EO.e(107), EO.e(56), EO.e(122), EO.e(208), EO.e(311), EO.e(154), EO.e(331), EO.e(79)]).then((() => EO(45165))).then((yO => {
        yO.loadAudio(OO), BO = yO;
        for (const OO of dO.splice(0)) HO(OO, yO);
        return yO
      })).catch((OO => {
        throw LO = null, OO
      })), LO
    }
    async function tO(OO, yO) {
      try {
        const EO = await VO(OO);
        await EO.loadClientGame(yO)
      } catch (EO) {
        throw new kO(EO)
      }
    }

    function gO(OO, yO) {
      zO = {
        running: OO,
        shell: yO
      }
    }

    function wO() {
      return nO
    }
    async function bO(OO) {
      const yO = zO;
      if ((null === yO || void 0 === yO ? void 0 : yO.running) !== OO) throw new Error("the core's session has ended");
      const EO = await VO(yO.shell.audio).catch((OO => {
        throw new kO(OO)
      }));
      if (null !== nO) return nO;
      if (zO !== yO || OO.isStopped) throw new Error("the core stopped while the game code loaded");
      if (nO = EO.startGameHost(OO, yO.shell), null === nO) throw new Error("the core's shared tables didn't read, so the game can't start");
      return nO
    }

    function DO() {
      null !== nO && (null !== BO ? BO.endGameHost(nO) : nO.closeGame()), nO = null, zO = null
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);