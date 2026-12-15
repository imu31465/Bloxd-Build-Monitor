export const id = 313;
export const ids = [313];
export const modules = {
  43890: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD,
      f: () => sD
    });
    const kD = "The world isn't loaded, so no blocks can be seen.",
      sD = "The world isn't loaded, so nothing in it can be seen."
  },
  43844: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      e: () => LD,
      f: () => BD,
      h: () => rD
    });
    var kD = FD(22),
      sD = FD(43848),
      UD = FD(41551),
      xD = FD(43852),
      dD = FD(43835),
      uD = FD(43855),
      pD = FD(43873);

    function zD(DD) {
      var JD, FD;
      const kD = (0, UD.h)();
      return kD ? null === (JD = (0, sD.b)(kD.api, DD[0], DD[1], DD[2])) || void 0 === JD || null === (FD = JD.persisted) || void 0 === FD ? void 0 : FD.shared : void 0
    }

    function jD(DD) {
      return `${DD[0]},${DD[1]},${DD[2]}`
    }
    const tD = new Map;
    let eD = null,
      yD = 0;

    function hD() {
      return yD
    }

    function rD(DD) {
      const JD = null !== eD && eD.key === jD(DD.pos) ? eD.type : null;
      if (null === JD) return DD;
      let FD = null;
      if ("Iron" === JD) {
        const {
          cachedPasskey: JD,
          ...kD
        } = GD(DD.pos);
        FD = {
          mu: null !== JD && void 0 !== JD ? JD : [0, 0, 0, 0],
          ...kD
        }
      }
      return {
        ...DD,
        type: JD,
        ironChest: FD
      }
    }

    function GD(DD) {
      const JD = zD(DD),
        FD = null === JD || void 0 === JD ? void 0 : JD.ownerDbId,
        kD = function(DD) {
          var JD;
          let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zD(DD);
          const kD = jD(DD),
            sD = tD.get(kD);
          return sD ? sD.lastOpened < (null !== (JD = null === FD || void 0 === FD ? void 0 : FD.passkeyLastUpdated) && void 0 !== JD ? JD : 0) ? (tD.delete(kD), null) : [...sD.mu] : null
        }(DD, JD);
      return void 0 === FD ? {
        cachedPasskey: kD
      } : {
        ownerDbId: FD,
        cachedPasskey: kD
      }
    }(0, pD.l)(xD.e, (DD => {
      const JD = (0, uD.d)(xD.e, DD);
      if (!(0, uD.b)(JD) || JD.Ns) return;
      if (yD++, !JD.Ts || null === JD.Ys) return void(eD = null);
      const FD = jD(JD.Ys);
      eD = {
        key: FD,
        type: JD.Es
      }, null !== JD.Ms && tD.set(FD, {
        mu: [...JD.Ms],
        lastOpened: Date.now()
      })
    })), (0, pD.f)((() => {
      tD.clear(), eD = null, yD++
    })), (0, pD.i)((() => {
      kD.h.zj("gameConnectionResumed"), null !== eD && (eD = null, yD++, kD.h.zj("chestToggleFromServer", !1, !0))
    }));
    const BD = {
        boardEditRequested: {
          watch: DD => (0, kD.j)("EditBoard", (JD => {
            let {
              pos: FD
            } = JD;
            if (null === FD) return void DD(null);
            const kD = (0, UD.h)(),
              sD = (0, UD.s)();
            kD && sD && DD(sD.readBoardToEdit(kD.api, kD.chunks, FD))
          }))
        },
        ironChestOpenRequested: {
          watch: DD => (0, kD.j)("OpenIronChest", (JD => {
            let {
              pos: FD
            } = JD;
            DD(function(DD) {
              return {
                pos: DD,
                ...GD(DD)
              }
            }(FD))
          }))
        }
      },
      LD = {
        writeOnBoard(DD) {
          var JD;
          let {
            pos: FD,
            text: kD,
            pz: sD,
            textSize: xD
          } = DD;
          null === (JD = (0, UD.h)()) || void 0 === JD || JD.send(dD.d.UpdateBoard, (0, dD.Y)({
            dz: FD,
            uz: kD,
            pz: sD,
            zz: xD
          }))
        },
        writeBook(DD) {
          var JD;
          let {
            pages: FD,
            title: kD,
            published: sD
          } = DD;
          null === (JD = (0, UD.h)()) || void 0 === JD || JD.send(dD.d.UpdateBook, (0, dD._)({
            Xp: FD,
            wp: kD,
            Wp: sD
          }))
        },
        writeNameTag(DD) {
          var JD;
          null === (JD = (0, UD.h)()) || void 0 === JD || JD.send(dD.d.UpdateNameTag, DD)
        },
        setCustomLobbyBlock(DD) {
          let {
            pos: JD,
            blockName: FD
          } = DD;
          const kD = (0, UD.s)(),
            sD = (0, UD.h)();
          kD && sD && sD.send(dD.d.SetCustomLobbyBlock, (0, dD.N)({
            az: kD.blockIdOf(FD),
            Nz: JD
          }))
        }
      }
  },
  43880: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => jD,
      g: () => xD,
      k: () => zD
    });
    var kD = FD(43822),
      sD = FD(7532),
      UD = FD(41551);

    function xD() {
      var DD;
      const JD = null === (DD = (0, UD.h)()) || void 0 === DD ? void 0 : DD.api.localId;
      return void 0 === JD || JD === kD.pd ? null : String(JD)
    }
    const dD = new Set;
    let uD = null;

    function pD() {
      const DD = (0, UD.h)();
      if (null === DD) return;
      let JD = null;
      for (const kD of dD) try {
        kD.follow(DD)
      } catch (FD) {
        JD ??= {
          error: FD
        }
      }
      if (null !== JD) throw JD.error
    }

    function zD(DD) {
      let JD = null,
        FD = null,
        kD = !1;
      const xD = {
        follow(sD) {
          if (kD || sD === JD) return;
          const UD = FD;
          if (JD = sD, FD = null, null === UD || void 0 === UD || UD(), kD) return;
          const xD = DD(sD);
          kD ? xD() : FD = xD
        }
      };
      dD.add(xD), uD ??= (0, sD.t)(pD);
      const zD = () => {
          var DD;
          (kD = !0, dD.delete(xD), 0 === dD.size) && (null === (DD = uD) || void 0 === DD || DD(), uD = null);
          const sD = FD;
          JD = null, FD = null, null === sD || void 0 === sD || sD()
        },
        jD = (0, UD.h)();
      if (null !== jD) try {
        xD.follow(jD)
      } catch (tD) {
        throw zD(), tD
      }
      return zD
    }

    function jD(DD, JD, FD) {
      return {
        current: () => {
          const FD = (0, UD.h)();
          return null === FD ? JD : DD(FD)()
        },
        watch: JD => zD((kD => {
          const sD = DD(kD);
          let UD = sD();
          return JD(UD), FD((() => {
            const DD = sD();
            DD !== UD && (UD = DD, JD(DD))
          }))
        }))
      }
    }
  },
  43875: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD
    });
    var kD = FD(41551),
      sD = FD(43880),
      UD = FD(43887);

    function xD() {
      var DD, JD;
      return null !== (DD = null === (JD = (0, kD.h)()) || void 0 === JD ? void 0 : JD.itemBridgeSources) && void 0 !== DD ? DD : UD.e
    }

    function dD(DD) {
      return {
        current: () => xD().states[DD].current(),
        watch: JD => (0, sD.k)((FD => {
          const kD = FD.itemBridgeSources.states[DD];
          return JD(kD.current()), kD.watch(JD)
        }))
      }
    }

    function uD(DD) {
      return {
        watch: JD => (0, sD.k)((FD => FD.itemBridgeSources.events[DD].watch(JD)))
      }
    }
    const pD = {
      states: {
        inventory: dD("inventory"),
        hotbar: dD("hotbar"),
        crafting: dD("crafting"),
        heldItemAim: dD("heldItemAim")
      },
      events: {
        hotbarSlotRequested: uD("hotbarSlotRequested"),
        hotbarScrolled: uD("hotbarScrolled"),
        numberKeyPressed: uD("numberKeyPressed"),
        inventoryDropRequested: uD("inventoryDropRequested"),
        chestToggled: uD("chestToggled"),
        chestRefreshed: uD("chestRefreshed"),
        inventorySynced: uD("inventorySynced"),
        enchantingTableOpened: uD("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: DD => xD().commands.selectHotbarSlot(DD),
        removeInventoryItem: DD => xD().commands.removeInventoryItem(DD),
        swapInventorySlots: DD => xD().commands.swapInventorySlots(DD),
        moveInventoryItem: DD => xD().commands.moveInventoryItem(DD),
        quickMoveInventoryItem: DD => xD().commands.quickMoveInventoryItem(DD),
        closeChest: DD => xD().commands.closeChest(DD),
        focusCrafting: DD => xD().commands.focusCrafting(DD),
        craftRecipe: DD => xD().commands.craftRecipe(DD),
        salvageItem: DD => xD().commands.salvageItem(DD),
        enchantItem: DD => xD().commands.enchantItem(DD)
      },
      queries: {
        enchantingOffer: DD => xD().queries.enchantingOffer(DD)
      }
    }
  },
  43887: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(43890),
      sD = FD(42215);

    function UD(DD) {
      return {
        current: () => DD,
        watch: () => () => {}
      }
    }

    function xD() {}
    const dD = Object.freeze([0, 0, 0]),
      uD = {
        states: {
          health: UD({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: UD({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: UD({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: UD({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: UD({}),
          creativeVisibility: UD({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: UD(null),
          heldItemAim: UD({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: UD(!1),
          gliderBoostFuel: UD(0),
          flight: UD({
            canFly: !1,
            flying: !1
          }),
          crafting: UD({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: UD({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: UD({}),
          fullInventory: UD(!1),
          crosshairTarget: UD({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: UD(!0),
          freeCamera: UD({
            allowed: !1,
            movesFly: !1
          }),
          replay: UD(null),
          replayEdits: UD(null),
          replayRecorder: UD(sD.e),
          replayVideoExporting: UD(!1)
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
          selectHotbarSlot: xD,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: xD,
          setInventoryOpen: xD,
          changeIronChestPasskey: xD,
          dragReplayCamera: xD,
          applyTemporaryThirdPerson: xD,
          holdEmoteWheel: xD,
          recordFlyingMiddleText: xD,
          focusCrafting: xD,
          craftRecipe: () => ({
            xp: 0,
            Bz: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: xD,
          setShopOpen: xD,
          buyShopItem: xD,
          saveBedwarsQuickBuy: xD,
          lobbyManage: xD,
          sendChatMessage: () => !1,
          ignorePlayer: xD,
          reportPlayer: xD,
          reportWorldCodeChat: xD,
          requestDiscordReportKey: xD,
          reportLobbyOrGame: xD,
          playEmote: xD,
          updateMyCosmetic: xD,
          writeOnBoard: xD,
          writeBook: xD,
          writeNameTag: xD,
          setCustomLobbyBlock: xD,
          openIronChest: xD,
          sendCodeCollab: xD,
          clickCodeBlock: xD,
          bindCustomButtonKeys: xD,
          pressCustomButton: xD,
          moveReplayFreecam: xD,
          holdReplayFreecamVertical: xD,
          respawn: xD,
          wakeUp: xD,
          requestLeaderboard: xD,
          completeTask: xD,
          setServerCookie: xD,
          achievementRequest: xD,
          answerUiRequest: xD,
          chooseRewardedAd: xD,
          setCameraZoom: xD,
          setFreeCameraMovesFly: xD,
          setBlockHighlight: xD,
          setCrosshairInteractPrompt: xD,
          setLookSensitivity: xD,
          replayAction: xD,
          setReplayPlaying: xD,
          seekReplay: xD,
          setReplayCameraMode: xD,
          syncReplayCameraMode: xD,
          setReplayCameraKeyframe: xD,
          moveReplayCameraKeyframe: xD,
          deleteReplayCameraKeyframes: xD,
          setReplayPlaybackMark: xD,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: xD,
          exportReplayVideo: xD,
          toggleRecording: xD,
          saveClip: xD,
          setRecorderPrefs: xD,
          setReplayViewerOpen: xD
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => kD.b,
          worldCodeAiGameState: () => kD.f
        },
        lookups: {
          localPos: () => dD,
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
  43830: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => cD,
      g: () => ID,
      k: () => CD,
      m: () => qD,
      o: () => fD
    });
    var kD = FD(43895),
      sD = FD(409),
      UD = FD(2742),
      xD = FD(2759),
      dD = FD(6027),
      uD = FD(42221),
      pD = FD(1725),
      zD = FD(41551),
      jD = FD(7563),
      tD = FD(4121),
      eD = FD(43835),
      yD = FD(43844),
      hD = FD(43875);
    let rD = null;

    function GD(DD) {
      const JD = new Map,
        FD = FD => {
          if ("string" !== typeof FD) return;
          let kD = JD.get(FD);
          return void 0 === kD && (kD = DD(FD), void 0 !== kD && JD.set(FD, kD)), kD
        };
      return new Proxy({}, {
        get: (DD, JD) => FD(JD),
        has: (DD, JD) => void 0 !== FD(JD)
      })
    }

    function BD(DD) {
      const JD = (0, dD.e)(DD);
      return void 0 !== JD && (0, dD.g)(JD) === DD
    }

    function LD(DD) {
      var JD;
      const FD = null === (JD = (0, zD.h)()) || void 0 === JD ? void 0 : JD.tables;
      if (void 0 === FD || !BD(DD)) return;
      const kD = {
          displayName: FD.getDisplayName(DD)
        },
        sD = FD.getItemStat(DD, "description");
      void 0 !== sD && null !== sD && (kD.description = sD);
      const {
        rootName: UD
      } = FD.getMetaInfo(DD);
      UD !== DD && (kD.rootName = UD);
      const xD = FD.getItemStat(DD, "armourReduction");
      return void 0 !== xD && null !== xD && (kD.armourReduction = xD), kD
    }(0, zD.t)((DD => {
      rD = DD
    }));
    const SD = (0, xD.f)("DisplayName", "Description");

    function fD() {
      return Boolean(UD.e.get("useInventory") && UD.e.get("useFullInventory"))
    }
    let nD = null;
    const qD = {
        inventory: function() {
          const DD = hD.d.states.inventory;
          let JD = null;
          const FD = DD => {
            var FD;
            return null === DD.chest ? DD : ((null === (FD = JD) || void 0 === FD ? void 0 : FD.from) === DD && JD.chestVersion === (0, yD.d)() || (JD = {
              from: DD,
              chestVersion: (0, yD.d)(),
              view: {
                ...DD,
                chest: (0, yD.h)(DD.chest)
              }
            }), JD.view)
          };
          return {
            current: () => FD(DD.current()),
            watch: JD => DD.watch((DD => {
              JD(FD(DD))
            }))
          }
        }(),
        crafting: hD.d.states.crafting,
        stationItems: {
          current() {
            var DD;
            return (null === (DD = nD) || void 0 === DD ? void 0 : DD.namesVersion) !== (0, dD.j)() && (nD = {
              namesVersion: (0, dD.j)(),
              items: {
                enchantable: GD((DD => {
                  const JD = (0, dD.e)(DD);
                  return void 0 !== JD && null !== rD && rD.enchantmentPerksOf(JD).length > 0 || void 0
                })),
                salvageable: GD((DD => !(!BD(DD) || null === (0, uD.e)(DD)) || void 0))
              }
            }), nD.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let DD = null;
          const JD = () => {
            var JD;
            return (null === (JD = DD) || void 0 === JD ? void 0 : JD.namesVersion) !== (0, dD.j)() && (DD = {
              namesVersion: (0, dD.j)(),
              infos: GD(LD)
            }), DD.infos
          };
          return {
            current: JD,
            watch: FD => (0, xD.q)((kD => {
              kD.some(SD) && (DD = null, FD(JD()))
            }))
          }
        }(),
        creativeVisibility: (0, xD.m)((function() {
          const DD = {};
          for (const sD of null !== (JD = null === (FD = rD) || void 0 === FD ? void 0 : FD.creativeItemIds()) && void 0 !== JD ? JD : []) {
            var JD, FD, xD, uD;
            const pD = (0, dD.g)(sD);
            if (void 0 === pD) continue;
            const zD = null !== (xD = UD.e.get((0, kD.h)(pD, "showInCreativeInven"))) && void 0 !== xD ? xD : null === (uD = rD) || void 0 === uD ? void 0 : uD.showInCreativeInvenOf(sD);
            "boolean" === typeof zD && (DD[pD] = zD)
          }
          return {
            publicLobby: (0, sD.F)((0, pD.d)().lobbyName),
            shownInGame: DD
          }
        }), ["connectedGameChanged"], (0, xD.f)("ShowInCreativeInven")),
        fullInventory: (0, xD.m)(fD, [], (0, xD.j)("useInventory", "useFullInventory"))
      },
      ID = {
        inventoryDropRequested: hD.d.events.inventoryDropRequested,
        chestToggled: hD.d.events.chestToggled,
        chestRefreshed: hD.d.events.chestRefreshed,
        inventorySynced: hD.d.events.inventorySynced,
        enchantingTableOpened: hD.d.events.enchantingTableOpened
      },
      cD = {
        removeInventoryItem: hD.d.commands.removeInventoryItem,
        swapInventorySlots: hD.d.commands.swapInventorySlots,
        moveInventoryItem: hD.d.commands.moveInventoryItem,
        quickMoveInventoryItem: hD.d.commands.quickMoveInventoryItem,
        closeChest: hD.d.commands.closeChest,
        setInventoryOpen(DD) {
          (0, jD.h)(tD.w.InventoryOpen, DD ? tD.w.InventoryOpen : 0)
        },
        focusCrafting: hD.d.commands.focusCrafting,
        craftRecipe: hD.d.commands.craftRecipe,
        salvageItem: hD.d.commands.salvageItem,
        enchantItem: hD.d.commands.enchantItem,
        changeIronChestPasskey(DD) {
          var JD;
          let {
            pos: FD,
            mu: kD
          } = DD;
          null === (JD = (0, zD.h)()) || void 0 === JD || JD.send(eD.d.ChangeIronChestPasskey, (0, eD.j)({
            Ys: FD,
            mu: kD
          }))
        },
        openIronChest(DD) {
          var JD;
          let {
            pos: FD,
            mu: kD
          } = DD;
          null === (JD = (0, zD.h)()) || void 0 === JD || JD.send(eD.d.OpenIronChest, (0, eD.F)({
            Ys: FD,
            mu: kD
          }))
        }
      },
      CD = {
        enchantingOffer: hD.d.queries.enchantingOffer
      }
  },
  43848: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD,
      d: () => uD,
      e: () => dD
    });
    var kD = FD(1517),
      sD = FD(43822);
    const UD = new TextDecoder,
      xD = new TextEncoder;

    function dD(DD, JD) {
      const FD = DD.queries.entityName(JD);
      if (FD === sD.$c) return;
      const xD = DD.memoryData(DD.scratch(), 4 + FD, 4, "entity_name's answer");
      if (!xD) return;
      const dD = xD.getUint32(0, !0),
        uD = UD.decode(new Uint8Array(xD.buffer, xD.byteOffset + 4, FD));
      return (0, kD.d)(uD, !1, dD === sD.ae ? null : dD)
    }

    function uD(DD, JD, FD) {
      const kD = xD.encode(FD);
      if (kD.length > sD.Lb) return !1;
      const UD = DD.memoryView(Uint8Array, DD.scratch(), kD.length, "has_effect's name");
      return !!UD && (UD.set(kD), 1 === DD.queries.hasEffect(JD, kD.length))
    }

    function pD(DD, JD, FD, kD) {
      const xD = DD.queries.blockData(JD, FD, kD);
      if (xD === sD.$c) return;
      const dD = DD.memoryView(Uint8Array, DD.scratch(), xD, "block_data's answer");
      return dD ? JSON.parse(UD.decode(dD)) : void 0
    }
  },
  41507: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD,
      f: () => zD,
      g: () => xD,
      j: () => sD,
      n: () => dD,
      r: () => pD
    });
    class kD extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function sD(DD) {
      return DD instanceof RangeError && /call stack/i.test(DD.message) || DD instanceof Error && "InternalError" === DD.name && /recursion/i.test(DD.message)
    }
    const UD = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function xD(DD) {
      var JD;
      return DD instanceof WebAssembly.RuntimeError || DD instanceof kD || sD(DD) && UD.test(null !== (JD = DD.stack) && void 0 !== JD ? JD : "")
    }

    function dD(DD, JD) {
      if (xD(DD)) throw DD;
      console.error(JD, DD)
    }

    function uD(DD, JD, FD, sD, UD) {
      if (JD % sD !== 0 || JD + FD > DD.byteLength) throw new kD(`${UD}: ${FD} bytes at ${JD}, ${sD}-aligned, outside ${DD.byteLength} bytes of memory`)
    }

    function pD(DD, JD, FD, kD, sD) {
      return 0 === FD ? null : (uD(JD, FD, kD * DD.BYTES_PER_ELEMENT, DD.BYTES_PER_ELEMENT, sD), new DD(JD, FD, kD))
    }

    function zD(DD, JD, FD, kD, sD) {
      return 0 === JD ? null : (uD(DD, JD, FD, kD, sD), new DataView(DD, JD, FD))
    }
  },
  41551: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD,
      d: () => GD,
      h: () => hD,
      i: () => rD,
      l: () => tD,
      o: () => eD,
      s: () => zD,
      t: () => jD,
      x: () => yD
    });
    class kD extends Error {
      constructor(DD) {
        super(`the join's code did not load: ${DD instanceof Error?DD.message:String(DD)}`, {
          cause: DD
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === DD || void 0 === DD ? void 0 : DD.request
      }
    }
    let sD = null,
      UD = null,
      xD = null;
    const dD = [];
    let uD = null;

    function pD(DD, JD) {
      try {
        DD(JD)
      } catch (FD) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", FD)
      }
    }

    function zD() {
      return uD
    }

    function jD(DD) {
      null === uD ? dD.push(DD) : pD(DD, uD)
    }

    function tD(DD) {
      return sD ??= Promise.all([FD.e(134), FD.e(100), FD.e(206), FD.e(107), FD.e(247), FD.e(287), FD.e(132), FD.e(305), FD.e(284), FD.e(127), FD.e(343), FD.e(344), FD.e(121), FD.e(110), FD.e(59), FD.e(125), FD.e(214), FD.e(329), FD.e(163), FD.e(323), FD.e(345), FD.e(82)]).then((() => FD(46513))).then((JD => {
        JD.loadAudio(DD), uD = JD;
        for (const DD of dD.splice(0)) pD(DD, JD);
        return JD
      })).catch((DD => {
        throw sD = null, DD
      })), sD
    }
    async function eD(DD, JD) {
      try {
        const FD = await tD(DD);
        await FD.loadClientGame(JD)
      } catch (FD) {
        throw new kD(FD)
      }
    }

    function yD(DD, JD) {
      UD = {
        running: DD,
        shell: JD
      }
    }

    function hD() {
      return xD
    }
    async function rD(DD) {
      const JD = UD;
      if ((null === JD || void 0 === JD ? void 0 : JD.running) !== DD) throw new Error("the core's session has ended");
      const FD = await tD(JD.shell.audio).catch((DD => {
        throw new kD(DD)
      }));
      if (null !== xD) return xD;
      if (UD !== JD || DD.isStopped) throw new Error("the core stopped while the game code loaded");
      if (xD = FD.startGameHost(DD, JD.shell), null === xD) throw new Error("the core's shared tables didn't read, so the game can't start");
      return xD
    }

    function GD() {
      null !== xD && (null !== uD ? uD.endGameHost(xD) : xD.closeGame()), xD = null, UD = null
    }
  },
  43895: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      h: () => dD
    });
    var kD = FD(424),
      sD = FD(12758);
    const UD = new Set(sD.l),
      xD = new Map;

    function dD(DD, JD) {
      let FD = xD.get(JD);
      void 0 === FD && (FD = new Map, xD.set(JD, FD));
      let sD = FD.get(DD);
      return void 0 === sD && (sD = `${DD}${(0,kD.y)(JD)}`, FD.set(DD, sD)), sD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);