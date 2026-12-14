export const id = 293;
export const ids = [293];
export const modules = {
  41906: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT,
      g: () => yT
    });
    const dT = "The world isn't loaded, so no blocks can be seen.",
      yT = "The world isn't loaded, so nothing in it can be seen."
  },
  41921: (TT, wT, NT) => {
    function dT(TT) {
      return !(!TT.lobbyLeaderboardInfo && !TT.lobbyManage)
    }
    NT.d(wT, {
      e: () => dT
    })
  },
  41847: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      i: () => DT,
      j: () => AT,
      n: () => RT
    });
    var dT = NT(32),
      yT = NT(41852),
      rT = NT(39907),
      xT = NT(41860),
      YT = NT(41843),
      GT = NT(41867),
      oT = NT(41879);

    function VT(TT) {
      var wT, NT;
      const dT = (0, rT.k)();
      return dT ? null === (wT = (0, yT.b)(dT.api, TT[0], TT[1], TT[2])) || void 0 === wT || null === (NT = wT.persisted) || void 0 === NT ? void 0 : NT.shared : void 0
    }

    function hT(TT) {
      return `${TT[0]},${TT[1]},${TT[2]}`
    }
    const mT = new Map;
    let WT = null,
      BT = 0;

    function FT() {
      return BT
    }

    function RT(TT) {
      const wT = null !== WT && WT.key === hT(TT.pos) ? WT.type : null;
      if (null === wT) return TT;
      let NT = null;
      if ("Iron" === wT) {
        const {
          cachedPasskey: wT,
          ...dT
        } = ST(TT.pos);
        NT = {
          RV: null !== wT && void 0 !== wT ? wT : [0, 0, 0, 0],
          ...dT
        }
      }
      return {
        ...TT,
        type: wT,
        ironChest: NT
      }
    }

    function ST(TT) {
      const wT = VT(TT),
        NT = null === wT || void 0 === wT ? void 0 : wT.ownerDbId,
        dT = function(TT) {
          var wT;
          let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VT(TT);
          const dT = hT(TT),
            yT = mT.get(dT);
          return yT ? yT.lastOpened < (null !== (wT = null === NT || void 0 === NT ? void 0 : NT.passkeyLastUpdated) && void 0 !== wT ? wT : 0) ? (mT.delete(dT), null) : [...yT.RV] : null
        }(TT, wT);
      return void 0 === NT ? {
        cachedPasskey: dT
      } : {
        ownerDbId: NT,
        cachedPasskey: dT
      }
    }(0, oT.l)(xT.e, (TT => {
      const wT = (0, GT.d)(xT.e, TT);
      if (!(0, GT.c)(wT) || wT.xN) return;
      if (BT++, !wT.wN || null === wT.yN) return void(WT = null);
      const NT = hT(wT.yN);
      WT = {
        key: NT,
        type: wT.dN
      }, null !== wT.rN && mT.set(NT, {
        RV: [...wT.rN],
        lastOpened: Date.now()
      })
    })), (0, oT.g)((() => {
      mT.clear(), WT = null, BT++
    })), (0, oT.h)((() => {
      dT.h.Xh("gameConnectionResumed"), null !== WT && (WT = null, BT++, dT.h.Xh("chestToggleFromServer", !1, !0))
    }));
    const AT = {
        boardEditRequested: {
          watch: TT => (0, dT.i)("EditBoard", (wT => {
            let {
              pos: NT
            } = wT;
            if (null === NT) return void TT(null);
            const dT = (0, rT.k)(),
              yT = (0, rT.q)();
            dT && yT && TT(yT.readBoardToEdit(dT.api, dT.chunks, NT))
          }))
        },
        ironChestOpenRequested: {
          watch: TT => (0, dT.i)("OpenIronChest", (wT => {
            let {
              pos: NT
            } = wT;
            TT(function(TT) {
              return {
                pos: TT,
                ...ST(TT)
              }
            }(NT))
          }))
        }
      },
      DT = {
        writeOnBoard(TT) {
          var wT;
          let {
            pos: NT,
            text: dT,
            Nh: yT,
            textSize: xT
          } = TT;
          null === (wT = (0, rT.k)()) || void 0 === wT || wT.send(YT.d.UpdateBoard, (0, YT.ab)({
            Th: NT,
            wh: dT,
            Nh: yT,
            dh: xT
          }))
        },
        writeBook(TT) {
          var wT;
          let {
            pages: NT,
            title: dT,
            published: yT
          } = TT;
          null === (wT = (0, rT.k)()) || void 0 === wT || wT.send(YT.d.UpdateBook, (0, YT.bb)({
            xY: NT,
            YY: dT,
            GY: yT
          }))
        },
        writeNameTag(TT) {
          var wT;
          null === (wT = (0, rT.k)()) || void 0 === wT || wT.send(YT.d.UpdateNameTag, TT)
        },
        setCustomLobbyBlock(TT) {
          let {
            pos: wT,
            blockName: NT
          } = TT;
          const dT = (0, rT.q)(),
            yT = (0, rT.k)();
          dT && yT && yT.send(YT.d.SetCustomLobbyBlock, (0, YT.P)({
            mV: dT.blockIdOf(NT),
            hV: wT
          }))
        }
      }
  },
  41893: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => hT,
      i: () => xT,
      m: () => VT
    });
    var dT = NT(41830),
      yT = NT(7235),
      rT = NT(39907);

    function xT() {
      var TT;
      const wT = null === (TT = (0, rT.k)()) || void 0 === TT ? void 0 : TT.api.localId;
      return void 0 === wT || wT === dT.Tc ? null : String(wT)
    }
    const YT = new Set;
    let GT = null;

    function oT() {
      const TT = (0, rT.k)();
      if (null === TT) return;
      let wT = null;
      for (const dT of YT) try {
        dT.follow(TT)
      } catch (NT) {
        wT ??= {
          error: NT
        }
      }
      if (null !== wT) throw wT.error
    }

    function VT(TT) {
      let wT = null,
        NT = null,
        dT = !1;
      const xT = {
        follow(yT) {
          if (dT || yT === wT) return;
          const rT = NT;
          if (wT = yT, NT = null, null === rT || void 0 === rT || rT(), dT) return;
          const xT = TT(yT);
          dT ? xT() : NT = xT
        }
      };
      YT.add(xT), GT ??= (0, yT.r)(oT);
      const VT = () => {
          var TT;
          (dT = !0, YT.delete(xT), 0 === YT.size) && (null === (TT = GT) || void 0 === TT || TT(), GT = null);
          const yT = NT;
          wT = null, NT = null, null === yT || void 0 === yT || yT()
        },
        hT = (0, rT.k)();
      if (null !== hT) try {
        xT.follow(hT)
      } catch (mT) {
        throw VT(), mT
      }
      return VT
    }

    function hT(TT, wT, NT) {
      return {
        current: () => {
          const NT = (0, rT.k)();
          return null === NT ? wT : TT(NT)()
        },
        watch: wT => VT((dT => {
          const yT = TT(dT);
          let rT = yT();
          return wT(rT), NT((() => {
            const TT = yT();
            TT !== rT && (rT = TT, wT(TT))
          }))
        }))
      }
    }
  },
  41888: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => oT
    });
    var dT = NT(39907),
      yT = NT(41893),
      rT = NT(41898);

    function xT() {
      var TT, wT;
      return null !== (TT = null === (wT = (0, dT.k)()) || void 0 === wT ? void 0 : wT.itemBridgeSources) && void 0 !== TT ? TT : rT.e
    }

    function YT(TT) {
      return {
        current: () => xT().states[TT].current(),
        watch: wT => (0, yT.m)((NT => {
          const dT = NT.itemBridgeSources.states[TT];
          return wT(dT.current()), dT.watch(wT)
        }))
      }
    }

    function GT(TT) {
      return {
        watch: wT => (0, yT.m)((NT => NT.itemBridgeSources.events[TT].watch(wT)))
      }
    }
    const oT = {
      states: {
        inventory: YT("inventory"),
        hotbar: YT("hotbar"),
        crafting: YT("crafting"),
        heldItemAim: YT("heldItemAim")
      },
      events: {
        hotbarSlotRequested: GT("hotbarSlotRequested"),
        hotbarScrolled: GT("hotbarScrolled"),
        numberKeyPressed: GT("numberKeyPressed"),
        inventoryDropRequested: GT("inventoryDropRequested"),
        chestToggled: GT("chestToggled"),
        chestRefreshed: GT("chestRefreshed"),
        inventorySynced: GT("inventorySynced"),
        enchantingTableOpened: GT("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: TT => xT().commands.selectHotbarSlot(TT),
        removeInventoryItem: TT => xT().commands.removeInventoryItem(TT),
        swapInventorySlots: TT => xT().commands.swapInventorySlots(TT),
        moveInventoryItem: TT => xT().commands.moveInventoryItem(TT),
        quickMoveInventoryItem: TT => xT().commands.quickMoveInventoryItem(TT),
        closeChest: TT => xT().commands.closeChest(TT),
        focusCrafting: TT => xT().commands.focusCrafting(TT),
        craftRecipe: TT => xT().commands.craftRecipe(TT),
        salvageItem: TT => xT().commands.salvageItem(TT),
        enchantItem: TT => xT().commands.enchantItem(TT)
      },
      queries: {
        enchantingOffer: TT => xT().queries.enchantingOffer(TT)
      }
    }
  },
  41898: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT
    });
    var dT = NT(41906),
      yT = NT(40582);

    function rT(TT) {
      return {
        current: () => TT,
        watch: () => () => {}
      }
    }

    function xT() {}
    const YT = Object.freeze([0, 0, 0]),
      GT = {
        states: {
          health: rT({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: rT({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: rT({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: rT({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: rT({}),
          creativeVisibility: rT({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: rT(null),
          heldItemAim: rT({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: rT(!1),
          gliderBoostFuel: rT(0),
          flight: rT({
            canFly: !1,
            flying: !1
          }),
          crafting: rT({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: rT({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: rT({}),
          fullInventory: rT(!1),
          crosshairTarget: rT({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: rT(!0),
          freeCamera: rT({
            allowed: !1,
            movesFly: !1
          }),
          replay: rT(null),
          replayEdits: rT(null),
          replayRecorder: rT(yT.b),
          replayVideoExporting: rT(!1)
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
          selectHotbarSlot: xT,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: xT,
          setInventoryOpen: xT,
          changeIronChestPasskey: xT,
          dragReplayCamera: xT,
          applyTemporaryThirdPerson: xT,
          holdEmoteWheel: xT,
          recordFlyingMiddleText: xT,
          focusCrafting: xT,
          craftRecipe: () => ({
            dG: 0,
            XV: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: xT,
          setShopOpen: xT,
          buyShopItem: xT,
          saveBedwarsQuickBuy: xT,
          lobbyManage: xT,
          sendChatMessage: () => !1,
          ignorePlayer: xT,
          reportPlayer: xT,
          reportWorldCodeChat: xT,
          requestDiscordReportKey: xT,
          reportLobbyOrGame: xT,
          playEmote: xT,
          updateMyCosmetic: xT,
          writeOnBoard: xT,
          writeBook: xT,
          writeNameTag: xT,
          setCustomLobbyBlock: xT,
          openIronChest: xT,
          sendCodeCollab: xT,
          clickCodeBlock: xT,
          bindCustomButtonKeys: xT,
          pressCustomButton: xT,
          moveReplayFreecam: xT,
          holdReplayFreecamVertical: xT,
          respawn: xT,
          wakeUp: xT,
          requestLeaderboard: xT,
          completeTask: xT,
          setServerCookie: xT,
          achievementRequest: xT,
          answerUiRequest: xT,
          chooseRewardedAd: xT,
          setCameraZoom: xT,
          setFreeCameraMovesFly: xT,
          setBlockHighlight: xT,
          setCrosshairInteractPrompt: xT,
          setLookSensitivity: xT,
          replayAction: xT,
          setReplayPlaying: xT,
          seekReplay: xT,
          setReplayCameraMode: xT,
          syncReplayCameraMode: xT,
          setReplayCameraKeyframe: xT,
          moveReplayCameraKeyframe: xT,
          deleteReplayCameraKeyframes: xT,
          setReplayPlaybackMark: xT,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: xT,
          exportReplayVideo: xT,
          toggleRecording: xT,
          saveClip: xT,
          setRecorderPrefs: xT,
          setReplayViewerOpen: xT
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => dT.e,
          worldCodeAiGameState: () => dT.g
        },
        lookups: {
          localPos: () => YT,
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
  41837: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => UT,
      i: () => XT,
      j: () => lT,
      m: () => kT,
      q: () => uT
    });
    var dT = NT(41909),
      yT = NT(414),
      rT = NT(2517),
      xT = NT(2532),
      YT = NT(5825),
      GT = NT(40589),
      oT = NT(1706),
      VT = NT(39907),
      hT = NT(7264),
      mT = NT(4046),
      WT = NT(41843),
      BT = NT(41847),
      FT = NT(41888);
    let RT = null;

    function ST(TT) {
      const wT = new Map,
        NT = NT => {
          if ("string" !== typeof NT) return;
          let dT = wT.get(NT);
          return void 0 === dT && (dT = TT(NT), void 0 !== dT && wT.set(NT, dT)), dT
        };
      return new Proxy({}, {
        get: (TT, wT) => NT(wT),
        has: (TT, wT) => void 0 !== NT(wT)
      })
    }

    function AT(TT) {
      const wT = (0, YT.d)(TT);
      return void 0 !== wT && (0, YT.f)(wT) === TT
    }

    function DT(TT) {
      var wT;
      const NT = null === (wT = (0, VT.k)()) || void 0 === wT ? void 0 : wT.tables;
      if (void 0 === NT || !AT(TT)) return;
      const dT = {
          displayName: NT.getDisplayName(TT)
        },
        yT = NT.getItemStat(TT, "description");
      void 0 !== yT && null !== yT && (dT.description = yT);
      const {
        rootName: rT
      } = NT.getMetaInfo(TT);
      rT !== TT && (dT.rootName = rT);
      const xT = NT.getItemStat(TT, "armourReduction");
      return void 0 !== xT && null !== xT && (dT.armourReduction = xT), dT
    }(0, VT.t)((TT => {
      RT = TT
    }));
    const MT = (0, xT.d)("DisplayName", "Description");

    function uT() {
      return Boolean(rT.b.get("useInventory") && rT.b.get("useFullInventory"))
    }
    let fT = null;
    const kT = {
        inventory: function() {
          const TT = FT.e.states.inventory;
          let wT = null;
          const NT = TT => {
            var NT;
            return null === TT.chest ? TT : ((null === (NT = wT) || void 0 === NT ? void 0 : NT.from) === TT && wT.chestVersion === (0, BT.e)() || (wT = {
              from: TT,
              chestVersion: (0, BT.e)(),
              view: {
                ...TT,
                chest: (0, BT.n)(TT.chest)
              }
            }), wT.view)
          };
          return {
            current: () => NT(TT.current()),
            watch: wT => TT.watch((TT => {
              wT(NT(TT))
            }))
          }
        }(),
        crafting: FT.e.states.crafting,
        stationItems: {
          current() {
            var TT;
            return (null === (TT = fT) || void 0 === TT ? void 0 : TT.namesVersion) !== (0, YT.g)() && (fT = {
              namesVersion: (0, YT.g)(),
              items: {
                enchantable: ST((TT => {
                  const wT = (0, YT.d)(TT);
                  return void 0 !== wT && null !== RT && RT.enchantmentPerksOf(wT).length > 0 || void 0
                })),
                salvageable: ST((TT => !(!AT(TT) || null === (0, GT.b)(TT)) || void 0))
              }
            }), fT.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let TT = null;
          const wT = () => {
            var wT;
            return (null === (wT = TT) || void 0 === wT ? void 0 : wT.namesVersion) !== (0, YT.g)() && (TT = {
              namesVersion: (0, YT.g)(),
              infos: ST(DT)
            }), TT.infos
          };
          return {
            current: wT,
            watch: NT => (0, xT.o)((dT => {
              dT.some(MT) && (TT = null, NT(wT()))
            }))
          }
        }(),
        creativeVisibility: (0, xT.h)((function() {
          const TT = {};
          for (const yT of null !== (wT = null === (NT = RT) || void 0 === NT ? void 0 : NT.creativeItemIds()) && void 0 !== wT ? wT : []) {
            var wT, NT, xT, GT;
            const oT = (0, YT.f)(yT);
            if (void 0 === oT) continue;
            const VT = null !== (xT = rT.b.get((0, dT.f)(oT, "showInCreativeInven"))) && void 0 !== xT ? xT : null === (GT = RT) || void 0 === GT ? void 0 : GT.showInCreativeInvenOf(yT);
            "boolean" === typeof VT && (TT[oT] = VT)
          }
          return {
            publicLobby: (0, yT.z)((0, oT.e)().lobbyName),
            shownInGame: TT
          }
        }), ["connectedGameChanged"], (0, xT.d)("ShowInCreativeInven")),
        fullInventory: (0, xT.h)(uT, [], (0, xT.g)("useInventory", "useFullInventory"))
      },
      XT = {
        inventoryDropRequested: FT.e.events.inventoryDropRequested,
        chestToggled: FT.e.events.chestToggled,
        chestRefreshed: FT.e.events.chestRefreshed,
        inventorySynced: FT.e.events.inventorySynced,
        enchantingTableOpened: FT.e.events.enchantingTableOpened
      },
      UT = {
        removeInventoryItem: FT.e.commands.removeInventoryItem,
        swapInventorySlots: FT.e.commands.swapInventorySlots,
        moveInventoryItem: FT.e.commands.moveInventoryItem,
        quickMoveInventoryItem: FT.e.commands.quickMoveInventoryItem,
        closeChest: FT.e.commands.closeChest,
        setInventoryOpen(TT) {
          (0, hT.i)(mT.t.InventoryOpen, TT ? mT.t.InventoryOpen : 0)
        },
        focusCrafting: FT.e.commands.focusCrafting,
        craftRecipe: FT.e.commands.craftRecipe,
        salvageItem: FT.e.commands.salvageItem,
        enchantItem: FT.e.commands.enchantItem,
        changeIronChestPasskey(TT) {
          var wT;
          let {
            pos: NT,
            RV: dT
          } = TT;
          null === (wT = (0, VT.k)()) || void 0 === wT || wT.send(WT.d.ChangeIronChestPasskey, (0, WT.o)({
            yN: NT,
            RV: dT
          }))
        },
        openIronChest(TT) {
          var wT;
          let {
            pos: NT,
            RV: dT
          } = TT;
          null === (wT = (0, VT.k)()) || void 0 === wT || wT.send(WT.d.OpenIronChest, (0, WT.G)({
            yN: NT,
            RV: dT
          }))
        }
      },
      lT = {
        enchantingOffer: FT.e.queries.enchantingOffer
      }
  },
  39863: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT,
      g: () => VT,
      h: () => xT,
      l: () => yT,
      m: () => YT,
      p: () => oT
    });
    class dT extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function yT(TT) {
      return TT instanceof RangeError && /call stack/i.test(TT.message) || TT instanceof Error && "InternalError" === TT.name && /recursion/i.test(TT.message)
    }
    const rT = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function xT(TT) {
      var wT;
      return TT instanceof WebAssembly.RuntimeError || TT instanceof dT || yT(TT) && rT.test(null !== (wT = TT.stack) && void 0 !== wT ? wT : "")
    }

    function YT(TT, wT) {
      if (xT(TT)) throw TT;
      console.error(wT, TT)
    }

    function GT(TT, wT, NT, yT, rT) {
      if (wT % yT !== 0 || wT + NT > TT.byteLength) throw new dT(`${rT}: ${NT} bytes at ${wT}, ${yT}-aligned, outside ${TT.byteLength} bytes of memory`)
    }

    function oT(TT, wT, NT, dT, yT) {
      return 0 === NT ? null : (GT(wT, NT, dT * TT.BYTES_PER_ELEMENT, TT.BYTES_PER_ELEMENT, yT), new TT(wT, NT, dT))
    }

    function VT(TT, wT, NT, dT, yT) {
      return 0 === wT ? null : (GT(TT, wT, NT, dT, yT), new DataView(TT, wT, NT))
    }
  },
  39907: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => dT,
      i: () => ST,
      k: () => FT,
      m: () => RT,
      n: () => mT,
      o: () => WT,
      q: () => VT,
      t: () => hT,
      u: () => BT
    });
    class dT extends Error {
      constructor(TT) {
        super(`the join's code did not load: ${TT instanceof Error?TT.message:String(TT)}`, {
          cause: TT
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === TT || void 0 === TT ? void 0 : TT.request
      }
    }
    let yT = null,
      rT = null,
      xT = null;
    const YT = [];
    let GT = null;

    function oT(TT, wT) {
      try {
        TT(wT)
      } catch (NT) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", NT)
      }
    }

    function VT() {
      return GT
    }

    function hT(TT) {
      null === GT ? YT.push(TT) : oT(TT, GT)
    }

    function mT(TT) {
      return yT ??= Promise.all([NT.e(132), NT.e(97), NT.e(196), NT.e(104), NT.e(239), NT.e(266), NT.e(130), NT.e(285), NT.e(125), NT.e(322), NT.e(323), NT.e(118), NT.e(263), NT.e(107), NT.e(56), NT.e(122), NT.e(205), NT.e(304), NT.e(153), NT.e(324), NT.e(79)]).then((() => NT(44050))).then((wT => {
        wT.loadAudio(TT), GT = wT;
        for (const TT of YT.splice(0)) oT(TT, wT);
        return wT
      })).catch((TT => {
        throw yT = null, TT
      })), yT
    }
    async function WT(TT, wT) {
      try {
        const NT = await mT(TT);
        await NT.loadClientGame(wT)
      } catch (NT) {
        throw new dT(NT)
      }
    }

    function BT(TT, wT) {
      rT = {
        running: TT,
        shell: wT
      }
    }

    function FT() {
      return xT
    }
    async function RT(TT) {
      const wT = rT;
      if ((null === wT || void 0 === wT ? void 0 : wT.running) !== TT) throw new Error("the core's session has ended");
      const NT = await mT(wT.shell.audio).catch((TT => {
        throw new dT(TT)
      }));
      if (null !== xT) return xT;
      if (rT !== wT || TT.isStopped) throw new Error("the core stopped while the game code loaded");
      if (xT = NT.startGameHost(TT, wT.shell), null === xT) throw new Error("the core's shared tables didn't read, so the game can't start");
      return xT
    }

    function ST() {
      null !== xT && (null !== GT ? GT.endGameHost(xT) : xT.closeGame()), xT = null, rT = null
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);