export const id = 226;
export const ids = [226];
export const modules = {
  43222: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU,
      g: () => aU
    });
    const tU = "The world isn't loaded, so no blocks can be seen.",
      aU = "The world isn't loaded, so nothing in it can be seen."
  },
  42462: (UU, uU, FU) => {
    function tU(UU) {
      return !(!UU.lobbyLeaderboardInfo && !UU.lobbyManage)
    }
    FU.d(uU, {
      d: () => tU
    })
  },
  40105: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      i: () => tU
    });
    const tU = 3,
      aU = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40108: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      g: () => aU
    });
    let tU = () => null;

    function aU(UU) {
      tU = UU
    }

    function gU(UU, uU) {
      return tU(UU, uU)
    }
  },
  44389: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => LU,
      h: () => CU,
      j: () => qU,
      l: () => eU
    });
    var tU = FU(25),
      aU = FU(44398),
      gU = FU(39375),
      pU = FU(44406),
      nU = FU(44383),
      NU = FU(44411),
      dU = FU(44438);

    function AU(UU) {
      var uU, FU;
      const tU = (0, gU.l)();
      return tU ? null === (uU = (0, aU.b)(tU.api, UU[0], UU[1], UU[2])) || void 0 === uU || null === (FU = uU.persisted) || void 0 === FU ? void 0 : FU.shared : void 0
    }

    function oU(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }
    const WU = new Map;
    let KU = null,
      xU = 0;

    function LU() {
      return xU
    }

    function eU(UU) {
      const uU = null !== KU && KU.key === oU(UU.pos) ? KU.type : null;
      if (null === uU) return UU;
      let FU = null;
      if ("Iron" === uU) {
        const {
          cachedPasskey: uU,
          ...tU
        } = bU(UU.pos);
        FU = {
          XN: null !== uU && void 0 !== uU ? uU : [0, 0, 0, 0],
          ...tU
        }
      }
      return {
        ...UU,
        type: uU,
        ironChest: FU
      }
    }

    function bU(UU) {
      const uU = AU(UU),
        FU = null === uU || void 0 === uU ? void 0 : uU.ownerDbId,
        tU = function(UU) {
          var uU;
          let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AU(UU);
          const tU = oU(UU),
            aU = WU.get(tU);
          return aU ? aU.lastOpened < (null !== (uU = null === FU || void 0 === FU ? void 0 : FU.passkeyLastUpdated) && void 0 !== uU ? uU : 0) ? (WU.delete(tU), null) : [...aU.XN] : null
        }(UU, uU);
      return void 0 === FU ? {
        cachedPasskey: tU
      } : {
        ownerDbId: FU,
        cachedPasskey: tU
      }
    }(0, dU.m)(pU.d, (UU => {
      const uU = (0, NU.f)(pU.d, UU);
      if (!(0, NU.d)(uU) || uU.sg) return;
      if (xU++, !uU.bg || null === uU.vg) return void(KU = null);
      const FU = oU(uU.vg);
      KU = {
        key: FU,
        type: uU.Cg
      }, null !== uU.ig && WU.set(FU, {
        XN: [...uU.ig],
        lastOpened: Date.now()
      })
    })), (0, dU.h)((() => {
      WU.clear(), KU = null, xU++
    })), (0, dU.l)((() => {
      null !== KU && (KU = null, xU++, tU.h.ao("chestToggleFromServer", !1, !0))
    }));
    const qU = {
        boardEditRequested: {
          watch: UU => (0, tU.j)("EditBoard", (uU => {
            let {
              pos: FU
            } = uU;
            if (null === FU) return void UU(null);
            const tU = (0, gU.l)(),
              aU = (0, gU.t)();
            tU && aU && UU(aU.readBoardToEdit(tU.api, tU.chunks, FU))
          }))
        },
        ironChestOpenRequested: {
          watch: UU => (0, tU.j)("OpenIronChest", (uU => {
            let {
              pos: FU
            } = uU;
            UU(function(UU) {
              return {
                pos: UU,
                ...bU(UU)
              }
            }(FU))
          }))
        }
      },
      CU = {
        writeOnBoard(UU) {
          var uU;
          let {
            pos: FU,
            text: tU,
            Gp: aU,
            textSize: pU
          } = UU;
          null === (uU = (0, gU.l)()) || void 0 === uU || uU.send(nU.e.UpdateBoard, (0, nU.ib)({
            vp: FU,
            sp: tU,
            Gp: aU,
            Pp: pU
          }))
        },
        writeBook(UU) {
          var uU;
          let {
            pages: FU,
            title: tU,
            published: aU
          } = UU;
          null === (uU = (0, gU.l)()) || void 0 === uU || uU.send(nU.e.UpdateBook, (0, nU.lb)({
            Cd: FU,
            vd: tU,
            sd: aU
          }))
        },
        writeNameTag(UU) {
          var uU;
          null === (uU = (0, gU.l)()) || void 0 === uU || uU.send(nU.e.UpdateNameTag, UU)
        },
        setCustomLobbyBlock(UU) {
          let {
            pos: uU,
            blockName: FU
          } = UU;
          const tU = (0, gU.t)(),
            aU = (0, gU.l)();
          tU && aU && aU.send(nU.e.SetCustomLobbyBlock, (0, nU.W)({
            iA: tU.blockIdOf(FU),
            vA: uU
          }))
        }
      }
  },
  44451: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      g: () => pU,
      k: () => nU
    });
    var tU = FU(44372),
      aU = FU(6420),
      gU = FU(39375);

    function pU() {
      var UU;
      const uU = null === (UU = (0, gU.l)()) || void 0 === UU ? void 0 : UU.api.localId;
      return void 0 === uU || uU === tU.bd ? null : String(uU)
    }

    function nU(UU) {
      const uU = (0, gU.l)();
      if (null !== uU) return UU(uU);
      let FU = null;
      const tU = (0, aU.v)((() => {
        const uU = (0, gU.l)();
        null !== uU && null === FU && (tU(), FU = UU(uU))
      }));
      return () => {
        var UU;
        tU(), null === (UU = FU) || void 0 === UU || UU()
      }
    }

    function NU(UU, uU, FU) {
      return {
        current: () => {
          const FU = (0, gU.l)();
          return null === FU ? uU : UU(FU)()
        },
        watch: uU => nU((tU => {
          const aU = UU(tU);
          let gU = aU();
          return uU(gU), FU((() => {
            const UU = aU();
            UU !== gU && (gU = UU, uU(UU))
          }))
        }))
      }
    }
  },
  44446: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(39375),
      aU = FU(44451),
      gU = FU(44458);

    function pU() {
      var UU, uU;
      return null !== (UU = null === (uU = (0, tU.l)()) || void 0 === uU ? void 0 : uU.itemBridgeSources) && void 0 !== UU ? UU : gU.e
    }

    function nU(UU) {
      return {
        current: () => pU().states[UU].current(),
        watch: uU => (0, aU.k)((FU => {
          const tU = FU.itemBridgeSources.states[UU];
          return uU(tU.current()), tU.watch(uU)
        }))
      }
    }

    function NU(UU) {
      return {
        watch: uU => (0, aU.k)((FU => FU.itemBridgeSources.events[UU].watch(uU)))
      }
    }
    const dU = {
      states: {
        inventory: nU("inventory"),
        hotbar: nU("hotbar"),
        crafting: nU("crafting"),
        heldItemAim: nU("heldItemAim")
      },
      events: {
        hotbarSlotRequested: NU("hotbarSlotRequested"),
        hotbarScrolled: NU("hotbarScrolled"),
        numberKeyPressed: NU("numberKeyPressed"),
        inventoryDropRequested: NU("inventoryDropRequested"),
        chestToggled: NU("chestToggled"),
        chestRefreshed: NU("chestRefreshed"),
        inventorySynced: NU("inventorySynced"),
        enchantingTableOpened: NU("enchantingTableOpened")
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
  44458: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => NU
    });
    var tU = FU(43222),
      aU = FU(40105);

    function gU(UU) {
      return {
        current: () => UU,
        watch: () => () => {}
      }
    }

    function pU() {}
    const nU = Object.freeze([0, 0, 0]),
      NU = {
        states: {
          health: gU({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: gU({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: gU({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: gU({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: gU({}),
          creativeVisibility: gU({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: gU(null),
          heldItemAim: gU({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: gU(!1),
          gliderBoostFuel: gU(0),
          flight: gU({
            canFly: !1,
            flying: !1
          }),
          crafting: gU({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: gU({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: gU({}),
          fullInventory: gU(!1),
          crosshairTarget: gU({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: gU(!0),
          freeCamera: gU({
            allowed: !1,
            movesFly: !1
          }),
          replay: gU(null),
          replayEdits: gU(null),
          replayRecorder: gU(aU.e),
          replayVideoExporting: gU(!1)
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
            Nd: 0,
            PA: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: pU,
          setShopOpen: pU,
          buyShopItem: pU,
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
          worldCodeAiChunk: () => tU.c,
          worldCodeAiGameState: () => tU.g
        },
        lookups: {
          localPos: () => nU,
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
  44379: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => hU,
      e: () => PU,
      g: () => EU,
      j: () => GU,
      l: () => iU
    });
    var tU = FU(42625),
      aU = FU(1471),
      gU = FU(2430),
      pU = FU(2441),
      nU = FU(5294),
      NU = FU(40108),
      dU = FU(1646),
      AU = FU(39375),
      oU = FU(6451),
      WU = FU(3850),
      KU = FU(44383),
      xU = FU(44389),
      LU = FU(44446);
    let eU = null;

    function bU(UU) {
      const uU = new Map,
        FU = FU => {
          if ("string" !== typeof FU) return;
          let tU = uU.get(FU);
          return void 0 === tU && (tU = UU(FU), void 0 !== tU && uU.set(FU, tU)), tU
        };
      return new Proxy({}, {
        get: (UU, uU) => FU(uU),
        has: (UU, uU) => void 0 !== FU(uU)
      })
    }

    function qU(UU) {
      const uU = (0, nU.c)(UU);
      return void 0 !== uU && (0, nU.f)(uU) === UU
    }

    function CU(UU) {
      var uU;
      const FU = null === (uU = (0, AU.l)()) || void 0 === uU ? void 0 : uU.tables;
      if (void 0 === FU || !qU(UU)) return;
      const tU = {
          displayName: FU.getDisplayName(UU)
        },
        aU = FU.getItemStat(UU, "description");
      void 0 !== aU && null !== aU && (tU.description = aU);
      const {
        rootName: gU
      } = FU.getMetaInfo(UU);
      gU !== UU && (tU.rootName = gU);
      const pU = FU.getItemStat(UU, "armourReduction");
      return void 0 !== pU && null !== pU && (tU.armourReduction = pU), tU
    }(0, AU.v)((UU => {
      eU = UU
    }));
    const vU = (0, pU.f)("DisplayName", "Description");

    function iU() {
      return Boolean(gU.d.get("useInventory") && gU.d.get("useFullInventory"))
    }
    let sU = null;
    const GU = {
        inventory: function() {
          const UU = LU.d.states.inventory;
          let uU = null;
          const FU = UU => {
            var FU;
            return null === UU.chest ? UU : ((null === (FU = uU) || void 0 === FU ? void 0 : FU.from) === UU && uU.chestVersion === (0, xU.e)() || (uU = {
              from: UU,
              chestVersion: (0, xU.e)(),
              view: {
                ...UU,
                chest: (0, xU.l)(UU.chest)
              }
            }), uU.view)
          };
          return {
            current: () => FU(UU.current()),
            watch: uU => UU.watch((UU => {
              uU(FU(UU))
            }))
          }
        }(),
        crafting: LU.d.states.crafting,
        stationItems: {
          current() {
            var UU;
            return (null === (UU = sU) || void 0 === UU ? void 0 : UU.namesVersion) !== (0, nU.i)() && (sU = {
              namesVersion: (0, nU.i)(),
              items: {
                enchantable: bU((UU => {
                  const uU = (0, nU.c)(UU);
                  return void 0 !== uU && null !== eU && eU.enchantmentPerksOf(uU).length > 0 || void 0
                })),
                salvageable: bU((UU => !(!qU(UU) || null === (0, NU.d)(UU)) || void 0))
              }
            }), sU.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let UU = null;
          const uU = () => {
            var uU;
            return (null === (uU = UU) || void 0 === uU ? void 0 : uU.namesVersion) !== (0, nU.i)() && (UU = {
              namesVersion: (0, nU.i)(),
              infos: bU(CU)
            }), UU.infos
          };
          return {
            current: uU,
            watch: FU => (0, pU.q)((tU => {
              tU.some(vU) && (UU = null, FU(uU()))
            }))
          }
        }(),
        creativeVisibility: (0, pU.k)((function() {
          const UU = {};
          for (const aU of null !== (uU = null === (FU = eU) || void 0 === FU ? void 0 : FU.creativeItemIds()) && void 0 !== uU ? uU : []) {
            var uU, FU, pU, NU;
            const dU = (0, nU.f)(aU);
            if (void 0 === dU) continue;
            const AU = null !== (pU = gU.d.get((0, tU.d)(dU, "showInCreativeInven"))) && void 0 !== pU ? pU : null === (NU = eU) || void 0 === NU ? void 0 : NU.showInCreativeInvenOf(aU);
            "boolean" === typeof AU && (UU[dU] = AU)
          }
          return {
            publicLobby: (0, aU.I)((0, dU.c)().lobbyName),
            shownInGame: UU
          }
        }), ["connectedGameChanged"], (0, pU.f)("ShowInCreativeInven")),
        fullInventory: (0, pU.k)(iU, [], (0, pU.g)("useInventory", "useFullInventory"))
      },
      PU = {
        inventoryDropRequested: LU.d.events.inventoryDropRequested,
        chestToggled: LU.d.events.chestToggled,
        chestRefreshed: LU.d.events.chestRefreshed,
        inventorySynced: LU.d.events.inventorySynced,
        enchantingTableOpened: LU.d.events.enchantingTableOpened
      },
      hU = {
        removeInventoryItem: LU.d.commands.removeInventoryItem,
        swapInventorySlots: LU.d.commands.swapInventorySlots,
        moveInventoryItem: LU.d.commands.moveInventoryItem,
        quickMoveInventoryItem: LU.d.commands.quickMoveInventoryItem,
        closeChest: LU.d.commands.closeChest,
        setInventoryOpen(UU) {
          (0, oU.h)(WU.D.InventoryOpen, UU ? WU.D.InventoryOpen : 0)
        },
        focusCrafting: LU.d.commands.focusCrafting,
        craftRecipe: LU.d.commands.craftRecipe,
        salvageItem: LU.d.commands.salvageItem,
        enchantItem: LU.d.commands.enchantItem,
        changeIronChestPasskey(UU) {
          var uU;
          let {
            pos: FU,
            XN: tU
          } = UU;
          null === (uU = (0, AU.l)()) || void 0 === uU || uU.send(KU.e.ChangeIronChestPasskey, (0, KU.q)({
            vg: FU,
            XN: tU
          }))
        },
        openIronChest(UU) {
          var uU;
          let {
            pos: FU,
            XN: tU
          } = UU;
          null === (uU = (0, AU.l)()) || void 0 === uU || uU.send(KU.e.OpenIronChest, (0, KU.M)({
            vg: FU,
            XN: tU
          }))
        }
      },
      EU = {
        enchantingOffer: LU.d.queries.enchantingOffer
      }
  },
  44398: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => dU,
      e: () => NU,
      f: () => nU
    });
    var tU = FU(1518),
      aU = FU(44372);
    const gU = new TextDecoder,
      pU = new TextEncoder;

    function nU(UU, uU) {
      const FU = UU.queries.entityName(uU);
      if (FU === aU.Lc) return;
      const pU = UU.memoryData(UU.scratch(), 4 + FU, 4, "entity_name's answer");
      if (!pU) return;
      const nU = pU.getUint32(0, !0),
        NU = gU.decode(new Uint8Array(pU.buffer, pU.byteOffset + 4, FU));
      return (0, tU.b)(NU, !1, nU === aU.Yd ? null : nU)
    }

    function NU(UU, uU, FU) {
      const tU = pU.encode(FU);
      if (tU.length > aU.Jb) return !1;
      const gU = UU.memoryView(Uint8Array, UU.scratch(), tU.length, "has_effect's name");
      return !!gU && (gU.set(tU), 1 === UU.queries.hasEffect(uU, tU.length))
    }

    function dU(UU, uU, FU, tU) {
      const pU = UU.queries.blockData(uU, FU, tU);
      if (pU === aU.Lc) return;
      const nU = UU.memoryView(Uint8Array, UU.scratch(), pU, "block_data's answer");
      return nU ? JSON.parse(gU.decode(nU)) : void 0
    }
  },
  39343: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU,
      d: () => AU,
      h: () => pU,
      l: () => aU,
      m: () => nU,
      o: () => dU
    });
    class tU extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function aU(UU) {
      return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
    }
    const gU = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function pU(UU) {
      var uU;
      return UU instanceof WebAssembly.RuntimeError || UU instanceof tU || aU(UU) && gU.test(null !== (uU = UU.stack) && void 0 !== uU ? uU : "")
    }

    function nU(UU, uU) {
      if (pU(UU)) throw UU;
      console.error(uU, UU)
    }

    function NU(UU, uU, FU, aU, gU) {
      if (uU % aU !== 0 || uU + FU > UU.byteLength) throw new tU(`${gU}: ${FU} bytes at ${uU}, ${aU}-aligned, outside ${UU.byteLength} bytes of memory`)
    }

    function dU(UU, uU, FU, tU, aU) {
      return 0 === FU ? null : (NU(uU, FU, tU * UU.BYTES_PER_ELEMENT, UU.BYTES_PER_ELEMENT, aU), new UU(uU, FU, tU))
    }

    function AU(UU, uU, FU, tU, aU) {
      return 0 === uU ? null : (NU(UU, uU, FU, tU, aU), new DataView(UU, uU, FU))
    }
  },
  39375: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU,
      h: () => bU,
      l: () => LU,
      o: () => eU,
      p: () => WU,
      r: () => KU,
      t: () => AU,
      v: () => oU,
      w: () => xU
    });
    class tU extends Error {
      constructor(UU) {
        super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
          cause: UU
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
      }
    }
    let aU = null,
      gU = null,
      pU = null;
    const nU = [];
    let NU = null;

    function dU(UU, uU) {
      try {
        UU(uU)
      } catch (FU) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", FU)
      }
    }

    function AU() {
      return NU
    }

    function oU(UU) {
      nU.push(UU), null !== NU && dU(UU, NU)
    }

    function WU(UU) {
      return aU ??= Promise.all([FU.e(92), FU.e(123), FU.e(95), FU.e(176), FU.e(99), FU.e(242), FU.e(281), FU.e(122), FU.e(266), FU.e(140), FU.e(269), FU.e(102), FU.e(334), FU.e(241), FU.e(335), FU.e(101), FU.e(55), FU.e(191), FU.e(229), FU.e(114), FU.e(141), FU.e(307), FU.e(76)]).then((() => FU(45617))).then((uU => {
        uU.loadAudio(UU), NU = uU;
        for (const UU of nU) dU(UU, uU);
        return uU
      })).catch((UU => {
        throw aU = null, UU
      })), aU
    }
    async function KU(UU, uU) {
      try {
        const FU = await WU(UU);
        await FU.loadClientGame(uU)
      } catch (FU) {
        throw new tU(FU)
      }
    }

    function xU(UU, uU) {
      gU = {
        running: UU,
        shell: uU
      }
    }

    function LU() {
      return pU
    }
    async function eU(UU) {
      const uU = gU;
      if ((null === uU || void 0 === uU ? void 0 : uU.running) !== UU) throw new Error("the core's session has ended");
      const FU = await WU(uU.shell.audio).catch((UU => {
        throw new tU(UU)
      }));
      if (null !== pU) return pU;
      if (gU !== uU || UU.isStopped) throw new Error("the core stopped while the game code loaded");
      if (pU = FU.startGameHost(UU, uU.shell), null === pU) throw new Error("the core's shared tables didn't read, so the game can't start");
      return pU
    }

    function bU() {
      null !== pU && (null !== NU ? NU.endGameHost(pU) : pU.closeGame()), pU = null, gU = null
    }
  },
  44383: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => PU,
      E: () => QU,
      I: () => yU,
      K: () => hU,
      L: () => GU,
      M: () => zU,
      Q: () => vU,
      S: () => iU,
      W: () => eU,
      X: () => EU,
      Y: () => SU,
      ab: () => xU,
      e: () => aU,
      eb: () => rU,
      i: () => jU,
      ib: () => qU,
      lb: () => bU,
      m: () => ZU,
      mb: () => CU,
      q: () => JU,
      qb: () => sU,
      s: () => KU,
      w: () => LU,
      y: () => cU
    });
    var tU = FU(3397);
    const aU = {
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

    function gU(UU, uU) {
      return !ArrayBuffer.isView(UU) || UU instanceof DataView ? Array.isArray(UU) ? UU.map((UU => uU(UU))) : UU : Array.from(UU, (UU => uU(UU)))
    }

    function pU(UU) {
      if ("string" !== typeof UU) return UU;
      for (let uU = 0; uU < UU.length; uU++) {
        const FU = UU.charCodeAt(uU);
        if (FU >= 55296 && FU <= 57343) return NU.decode(nU.encode(UU))
      }
      return UU
    }
    const nU = new TextEncoder,
      NU = new TextDecoder;

    function dU(UU) {
      return UU
    }
    let AU;

    function oU(UU) {
      return null === UU || "object" !== typeof UU ? UU : [pU(UU.policy), pU(UU.kN)]
    }

    function WU(UU) {
      return null === UU || "object" !== typeof UU ? UU : [gU(UU.vg, dU), gU(UU.XN, dU)]
    }

    function KU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [pU(uU.QN), pU(uU.rN)];
      var uU
    }

    function xU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [uU.id, uU.Ud];
      var uU
    }

    function LU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [uU.ou, pU(uU.Wu), uU.Ku, pU(uU.eu), uU.vu, uU.iu, uU.Zd, pU(uU.jd), pU(uU.Qd)];
      var uU
    }

    function eU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [gU(uU.vA, dU), uU.iA];
      var uU
    }

    function bU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [gU(uU.Cd, (UU => pU(UU))), pU(uU.vd), uU.sd];
      var uU
    }

    function qU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [gU(uU.vp, dU), pU(uU.sp), pU(uU.Gp), uU.Pp];
      var uU
    }

    function CU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [pU(uU.hU), pU(uU.EU)];
      var uU
    }

    function vU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [pU(uU.hA)];
      var uU
    }

    function iU(UU) {
      return pU(UU)
    }

    function sU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [pU(uU.Md), pU(uU.Xd), pU(uU.policy), pU(uU.kN), gU(uU.Rd, (UU => pU(UU)))];
      var uU
    }

    function GU(UU) {
      return oU(UU)
    }

    function PU(UU) {
      return oU(UU)
    }

    function hU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [pU(uU.hp)];
      var uU
    }

    function EU(UU) {
      return UU
    }

    function yU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [pU(uU.hd), pU(uU.Ed)];
      var uU
    }

    function cU(UU) {
      return pU(UU)
    }

    function zU(UU) {
      return WU(UU)
    }

    function JU(UU) {
      return WU(UU)
    }

    function SU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [pU(uU.Uo)];
      var uU
    }

    function ZU(UU) {
      return (AU ??= (0, tU.g)().map((UU => UU.name)), AU).map((uU => {
        return "string" === typeof(FU = UU[uU]) ? pU(FU) : gU(FU, dU);
        var FU
      }))
    }

    function jU(UU) {
      return pU(UU)
    }

    function QU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [pU(uU.kd), pU(uU.Bd)];
      var uU
    }

    function rU(UU) {
      return null === (uU = UU) || "object" !== typeof uU ? uU : [uU.rA, uU.IA, uU.kA];
      var uU
    }
  },
  11425: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => gU
    });
    var tU = FU(11361);
    const aU = "Air",
      gU = Object.freeze(new tU.g(aU, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  42625: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      d: () => nU
    });
    var tU = FU(384),
      aU = FU(5978);
    const gU = new Set(aU.i),
      pU = new Map;

    function nU(UU, uU) {
      let FU = pU.get(uU);
      void 0 === FU && (FU = new Map, pU.set(uU, FU));
      let aU = FU.get(UU);
      return void 0 === aU && (aU = `${UU}${(0,tU.z)(uU)}`, FU.set(UU, aU)), aU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);