export const id = 252;
export const ids = [252];
export const modules = {
  41939: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      c: () => aC
    });
    const oC = "The world isn't loaded, so no blocks can be seen.",
      aC = "The world isn't loaded, so nothing in it can be seen."
  },
  41204: (CC, DC, lC) => {
    function oC(CC) {
      return !(!CC.lobbyLeaderboardInfo && !CC.lobbyManage)
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  38862: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      e: () => oC
    });
    const oC = 3,
      aC = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38868: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      i: () => aC
    });
    let oC = () => null;

    function aC(CC) {
      oC = CC
    }

    function PC(CC, DC) {
      return oC(CC, DC)
    }
  },
  43115: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => rC,
      g: () => RC,
      j: () => XC,
      m: () => yC
    });
    var oC = lC(29),
      aC = lC(43122),
      PC = lC(38313),
      AC = lC(43129),
      KC = lC(43111),
      LC = lC(43137),
      vC = lC(43154);

    function bC(CC) {
      var DC, lC;
      const oC = (0, PC.h)();
      return oC ? null === (DC = (0, aC.b)(oC.api, CC[0], CC[1], CC[2])) || void 0 === DC || null === (lC = DC.persisted) || void 0 === lC ? void 0 : lC.shared : void 0
    }

    function cC(CC) {
      return `${CC[0]},${CC[1]},${CC[2]}`
    }
    const hC = new Map;
    let kC = null,
      QC = 0;

    function rC() {
      return QC
    }

    function yC(CC) {
      const DC = null !== kC && kC.key === cC(CC.pos) ? kC.type : null;
      if (null === DC) return CC;
      let lC = null;
      if ("Iron" === DC) {
        const {
          cachedPasskey: DC,
          ...oC
        } = iC(CC.pos);
        lC = {
          qA: null !== DC && void 0 !== DC ? DC : [0, 0, 0, 0],
          ...oC
        }
      }
      return {
        ...CC,
        type: DC,
        ironChest: lC
      }
    }

    function iC(CC) {
      const DC = bC(CC),
        lC = null === DC || void 0 === DC ? void 0 : DC.ownerDbId,
        oC = function(CC) {
          var DC;
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bC(CC);
          const oC = cC(CC),
            aC = hC.get(oC);
          return aC ? aC.lastOpened < (null !== (DC = null === lC || void 0 === lC ? void 0 : lC.passkeyLastUpdated) && void 0 !== DC ? DC : 0) ? (hC.delete(oC), null) : [...aC.qA] : null
        }(CC, DC);
      return void 0 === lC ? {
        cachedPasskey: oC
      } : {
        ownerDbId: lC,
        cachedPasskey: oC
      }
    }(0, vC.m)(AC.b, (CC => {
      const DC = (0, LC.e)(AC.b, CC);
      if (!(0, LC.b)(DC) || DC.nC) return;
      if (QC++, !DC.yC || null === DC.RC) return void(kC = null);
      const lC = cC(DC.RC);
      kC = {
        key: lC,
        type: DC.XC
      }, null !== DC.xC && hC.set(lC, {
        qA: [...DC.xC],
        lastOpened: Date.now()
      })
    })), (0, vC.i)((() => {
      hC.clear(), kC = null, QC++
    })), (0, vC.l)((() => {
      null !== kC && (kC = null, QC++, oC.h.zb("chestToggleFromServer", !1, !0))
    }));
    const XC = {
        boardEditRequested: {
          watch: CC => (0, oC.j)("EditBoard", (DC => {
            let {
              pos: lC
            } = DC;
            if (null === lC) return void CC(null);
            const oC = (0, PC.h)(),
              aC = (0, PC.q)();
            oC && aC && CC(aC.readBoardToEdit(oC.api, oC.chunks, lC))
          }))
        },
        ironChestOpenRequested: {
          watch: CC => (0, oC.j)("OpenIronChest", (DC => {
            let {
              pos: lC
            } = DC;
            CC(function(CC) {
              return {
                pos: CC,
                ...iC(CC)
              }
            }(lC))
          }))
        }
      },
      RC = {
        writeOnBoard(CC) {
          var DC;
          let {
            pos: lC,
            text: oC,
            hK: aC,
            textSize: AC
          } = CC;
          null === (DC = (0, PC.h)()) || void 0 === DC || DC.send(KC.b.UpdateBoard, (0, KC.R)({
            bK: lC,
            cK: oC,
            hK: aC,
            kK: AC
          }))
        },
        writeBook(CC) {
          var DC;
          let {
            pages: lC,
            title: oC,
            published: aC
          } = CC;
          null === (DC = (0, PC.h)()) || void 0 === DC || DC.send(KC.b.UpdateBook, (0, KC.U)({
            XA: lC,
            RA: oC,
            EA: aC
          }))
        },
        writeNameTag(CC) {
          var DC;
          null === (DC = (0, PC.h)()) || void 0 === DC || DC.send(KC.b.UpdateNameTag, CC)
        },
        setCustomLobbyBlock(CC) {
          let {
            pos: DC,
            blockName: lC
          } = CC;
          const oC = (0, PC.q)(),
            aC = (0, PC.h)();
          oC && aC && aC.send(KC.b.SetCustomLobbyBlock, (0, KC.H)({
            xK: oC.blockIdOf(lC),
            EK: DC
          }))
        }
      }
  },
  43162: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC,
      d: () => AC,
      g: () => KC
    });
    var oC = lC(43104),
      aC = lC(5912),
      PC = lC(38313);

    function AC() {
      var CC;
      const DC = null === (CC = (0, PC.h)()) || void 0 === CC ? void 0 : CC.api.localId;
      return void 0 === DC || DC === oC.Uc ? null : String(DC)
    }

    function KC(CC) {
      const DC = (0, PC.h)();
      if (null !== DC) return CC(DC);
      let lC = null;
      const oC = (0, aC.s)((() => {
        const DC = (0, PC.h)();
        null !== DC && null === lC && (oC(), lC = CC(DC))
      }));
      return () => {
        var CC;
        oC(), null === (CC = lC) || void 0 === CC || CC()
      }
    }

    function LC(CC, DC, lC) {
      return {
        current: () => {
          const lC = (0, PC.h)();
          return null === lC ? DC : CC(lC)()
        },
        watch: DC => KC((oC => {
          const aC = CC(oC);
          let PC = aC();
          return DC(PC), lC((() => {
            const CC = aC();
            CC !== PC && (PC = CC, DC(CC))
          }))
        }))
      }
    }
  },
  43157: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC
    });
    var oC = lC(38313),
      aC = lC(43162),
      PC = lC(43171);

    function AC() {
      var CC, DC;
      return null !== (CC = null === (DC = (0, oC.h)()) || void 0 === DC ? void 0 : DC.itemBridgeSources) && void 0 !== CC ? CC : PC.c
    }

    function KC(CC) {
      return {
        current: () => AC().states[CC].current(),
        watch: DC => (0, aC.g)((lC => {
          const oC = lC.itemBridgeSources.states[CC];
          return DC(oC.current()), oC.watch(DC)
        }))
      }
    }

    function LC(CC) {
      return {
        watch: DC => (0, aC.g)((lC => lC.itemBridgeSources.events[CC].watch(DC)))
      }
    }
    const vC = {
      states: {
        inventory: KC("inventory"),
        hotbar: KC("hotbar"),
        crafting: KC("crafting"),
        heldItemAim: KC("heldItemAim")
      },
      events: {
        hotbarSlotRequested: LC("hotbarSlotRequested"),
        hotbarScrolled: LC("hotbarScrolled"),
        numberKeyPressed: LC("numberKeyPressed"),
        inventoryDropRequested: LC("inventoryDropRequested"),
        chestToggled: LC("chestToggled"),
        chestRefreshed: LC("chestRefreshed"),
        inventorySynced: LC("inventorySynced"),
        enchantingTableOpened: LC("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: CC => AC().commands.selectHotbarSlot(CC),
        removeInventoryItem: CC => AC().commands.removeInventoryItem(CC),
        swapInventorySlots: CC => AC().commands.swapInventorySlots(CC),
        moveInventoryItem: CC => AC().commands.moveInventoryItem(CC),
        quickMoveInventoryItem: CC => AC().commands.quickMoveInventoryItem(CC),
        closeChest: CC => AC().commands.closeChest(CC),
        focusCrafting: CC => AC().commands.focusCrafting(CC),
        craftRecipe: CC => AC().commands.craftRecipe(CC),
        salvageItem: CC => AC().commands.salvageItem(CC),
        enchantItem: CC => AC().commands.enchantItem(CC)
      },
      queries: {
        enchantingOffer: CC => AC().queries.enchantingOffer(CC)
      }
    }
  },
  43171: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => LC
    });
    var oC = lC(41939),
      aC = lC(38862);

    function PC(CC) {
      return {
        current: () => CC,
        watch: () => () => {}
      }
    }

    function AC() {}
    const KC = Object.freeze([0, 0, 0]),
      LC = {
        states: {
          health: PC({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: PC({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: PC({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: PC({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: PC({}),
          creativeVisibility: PC({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: PC(null),
          heldItemAim: PC({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: PC(!1),
          gliderBoostFuel: PC(0),
          flight: PC({
            canFly: !1,
            flying: !1
          }),
          crafting: PC({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: PC({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: PC({}),
          fullInventory: PC(!1),
          crosshairTarget: PC({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: PC(!0),
          freeCamera: PC({
            allowed: !1,
            movesFly: !1
          }),
          replay: PC(null),
          replayEdits: PC(null),
          replayRecorder: PC(aC.c),
          replayVideoExporting: PC(!1)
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
          selectHotbarSlot: AC,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: AC,
          setInventoryOpen: AC,
          changeIronChestPasskey: AC,
          dragReplayCamera: AC,
          applyTemporaryThirdPerson: AC,
          holdEmoteWheel: AC,
          recordFlyingMiddleText: AC,
          focusCrafting: AC,
          craftRecipe: () => ({
            jK: 0,
            LL: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: AC,
          setShopOpen: AC,
          buyShopItem: AC,
          lobbyManage: AC,
          sendChatMessage: () => !1,
          ignorePlayer: AC,
          reportPlayer: AC,
          reportWorldCodeChat: AC,
          requestDiscordReportKey: AC,
          reportLobbyOrGame: AC,
          playEmote: AC,
          updateMyCosmetic: AC,
          writeOnBoard: AC,
          writeBook: AC,
          writeNameTag: AC,
          setCustomLobbyBlock: AC,
          openIronChest: AC,
          sendCodeCollab: AC,
          clickCodeBlock: AC,
          bindCustomButtonKeys: AC,
          pressCustomButton: AC,
          moveReplayFreecam: AC,
          holdReplayFreecamVertical: AC,
          respawn: AC,
          wakeUp: AC,
          requestLeaderboard: AC,
          completeTask: AC,
          setServerCookie: AC,
          answerUiRequest: AC,
          chooseRewardedAd: AC,
          setCameraZoom: AC,
          setFreeCameraMovesFly: AC,
          setBlockHighlight: AC,
          setCrosshairInteractPrompt: AC,
          setLookSensitivity: AC,
          replayAction: AC,
          setReplayPlaying: AC,
          seekReplay: AC,
          setReplayCameraMode: AC,
          syncReplayCameraMode: AC,
          setReplayCameraKeyframe: AC,
          moveReplayCameraKeyframe: AC,
          deleteReplayCameraKeyframes: AC,
          setReplayPlaybackMark: AC,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: AC,
          exportReplayVideo: AC,
          toggleRecording: AC,
          saveClip: AC,
          setRecorderPrefs: AC,
          setReplayViewerOpen: AC
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => oC.b,
          worldCodeAiGameState: () => oC.c
        },
        lookups: {
          localPos: () => KC,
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
  43107: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => jC,
      d: () => uC,
      f: () => SC,
      h: () => wC,
      l: () => xC
    });
    var oC = lC(41366),
      aC = lC(1355),
      PC = lC(2238),
      AC = lC(2250),
      KC = lC(4738),
      LC = lC(38868),
      vC = lC(1541),
      bC = lC(38313),
      cC = lC(5949),
      hC = lC(3533),
      kC = lC(43111),
      QC = lC(43115),
      rC = lC(43157);
    let yC = null;

    function iC(CC) {
      const DC = new Map,
        lC = lC => {
          if ("string" !== typeof lC) return;
          let oC = DC.get(lC);
          return void 0 === oC && (oC = CC(lC), void 0 !== oC && DC.set(lC, oC)), oC
        };
      return new Proxy({}, {
        get: (CC, DC) => lC(DC),
        has: (CC, DC) => void 0 !== lC(DC)
      })
    }

    function XC(CC) {
      const DC = (0, KC.c)(CC);
      return void 0 !== DC && (0, KC.g)(DC) === CC
    }

    function RC(CC) {
      var DC;
      const lC = null === (DC = (0, bC.h)()) || void 0 === DC ? void 0 : DC.tables;
      if (void 0 === lC || !XC(CC)) return;
      const oC = {
          displayName: lC.getDisplayName(CC)
        },
        aC = lC.getItemStat(CC, "description");
      void 0 !== aC && null !== aC && (oC.description = aC);
      const {
        rootName: PC
      } = lC.getMetaInfo(CC);
      PC !== CC && (oC.rootName = PC);
      const AC = lC.getItemStat(CC, "armourReduction");
      return void 0 !== AC && null !== AC && (oC.armourReduction = AC), oC
    }(0, bC.s)((CC => {
      yC = CC
    }));
    const EC = (0, AC.h)("DisplayName", "Description");

    function xC() {
      return Boolean(PC.d.get("useInventory") && PC.d.get("useFullInventory"))
    }
    let nC = null;
    const wC = {
        inventory: function() {
          const CC = rC.b.states.inventory;
          let DC = null;
          const lC = CC => {
            var lC;
            return null === CC.chest ? CC : ((null === (lC = DC) || void 0 === lC ? void 0 : lC.from) === CC && DC.chestVersion === (0, QC.c)() || (DC = {
              from: CC,
              chestVersion: (0, QC.c)(),
              view: {
                ...CC,
                chest: (0, QC.m)(CC.chest)
              }
            }), DC.view)
          };
          return {
            current: () => lC(CC.current()),
            watch: DC => CC.watch((CC => {
              DC(lC(CC))
            }))
          }
        }(),
        crafting: rC.b.states.crafting,
        stationItems: {
          current() {
            var CC;
            return (null === (CC = nC) || void 0 === CC ? void 0 : CC.namesVersion) !== (0, KC.i)() && (nC = {
              namesVersion: (0, KC.i)(),
              items: {
                enchantable: iC((CC => {
                  const DC = (0, KC.c)(CC);
                  return void 0 !== DC && null !== yC && yC.enchantmentPerksOf(DC).length > 0 || void 0
                })),
                salvageable: iC((CC => !(!XC(CC) || null === (0, LC.e)(CC)) || void 0))
              }
            }), nC.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let CC = null;
          const DC = () => {
            var DC;
            return (null === (DC = CC) || void 0 === DC ? void 0 : DC.namesVersion) !== (0, KC.i)() && (CC = {
              namesVersion: (0, KC.i)(),
              infos: iC(RC)
            }), CC.infos
          };
          return {
            current: DC,
            watch: lC => (0, AC.r)((oC => {
              oC.some(EC) && (CC = null, lC(DC()))
            }))
          }
        }(),
        creativeVisibility: (0, AC.m)((function() {
          const CC = {};
          for (const aC of null !== (DC = null === (lC = yC) || void 0 === lC ? void 0 : lC.creativeItemIds()) && void 0 !== DC ? DC : []) {
            var DC, lC, AC, LC;
            const vC = (0, KC.g)(aC);
            if (void 0 === vC) continue;
            const bC = null !== (AC = PC.d.get((0, oC.d)(vC, "showInCreativeInven"))) && void 0 !== AC ? AC : null === (LC = yC) || void 0 === LC ? void 0 : LC.showInCreativeInvenOf(aC);
            "boolean" === typeof bC && (CC[vC] = bC)
          }
          return {
            publicLobby: (0, aC.E)((0, vC.e)().lobbyName),
            shownInGame: CC
          }
        }), ["connectedGameChanged"], (0, AC.h)("ShowInCreativeInven")),
        fullInventory: (0, AC.m)(xC, [], (0, AC.i)("useInventory", "useFullInventory"))
      },
      uC = {
        inventoryDropRequested: rC.b.events.inventoryDropRequested,
        chestToggled: rC.b.events.chestToggled,
        chestRefreshed: rC.b.events.chestRefreshed,
        inventorySynced: rC.b.events.inventorySynced,
        enchantingTableOpened: rC.b.events.enchantingTableOpened
      },
      jC = {
        removeInventoryItem: rC.b.commands.removeInventoryItem,
        swapInventorySlots: rC.b.commands.swapInventorySlots,
        moveInventoryItem: rC.b.commands.moveInventoryItem,
        quickMoveInventoryItem: rC.b.commands.quickMoveInventoryItem,
        closeChest: rC.b.commands.closeChest,
        setInventoryOpen(CC) {
          (0, cC.h)(hC.v.InventoryOpen, CC ? hC.v.InventoryOpen : 0)
        },
        focusCrafting: rC.b.commands.focusCrafting,
        craftRecipe: rC.b.commands.craftRecipe,
        salvageItem: rC.b.commands.salvageItem,
        enchantItem: rC.b.commands.enchantItem,
        changeIronChestPasskey(CC) {
          var DC;
          let {
            pos: lC,
            qA: oC
          } = CC;
          null === (DC = (0, bC.h)()) || void 0 === DC || DC.send(kC.b.ChangeIronChestPasskey, (0, kC.f)({
            RC: lC,
            qA: oC
          }))
        },
        openIronChest(CC) {
          var DC;
          let {
            pos: lC,
            qA: oC
          } = CC;
          null === (DC = (0, bC.h)()) || void 0 === DC || DC.send(kC.b.OpenIronChest, (0, kC.y)({
            RC: lC,
            qA: oC
          }))
        }
      },
      SC = {
        enchantingOffer: rC.b.queries.enchantingOffer
      }
  },
  38286: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      f: () => bC,
      g: () => AC,
      j: () => aC,
      k: () => KC,
      n: () => vC
    });
    class oC extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function aC(CC) {
      return CC instanceof RangeError && /call stack/i.test(CC.message) || CC instanceof Error && "InternalError" === CC.name && /recursion/i.test(CC.message)
    }
    const PC = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function AC(CC) {
      var DC;
      return CC instanceof WebAssembly.RuntimeError || CC instanceof oC || aC(CC) && PC.test(null !== (DC = CC.stack) && void 0 !== DC ? DC : "")
    }

    function KC(CC, DC) {
      if (AC(CC)) throw CC;
      console.error(DC, CC)
    }

    function LC(CC, DC, lC, aC, PC) {
      if (DC % aC !== 0 || DC + lC > CC.byteLength) throw new oC(`${PC}: ${lC} bytes at ${DC}, ${aC}-aligned, outside ${CC.byteLength} bytes of memory`)
    }

    function vC(CC, DC, lC, oC, aC) {
      return 0 === lC ? null : (LC(DC, lC, oC * CC.BYTES_PER_ELEMENT, CC.BYTES_PER_ELEMENT, aC), new CC(DC, lC, oC))
    }

    function bC(CC, DC, lC, oC, aC) {
      return 0 === DC ? null : (LC(CC, DC, lC, oC, aC), new DataView(CC, DC, lC))
    }
  },
  38313: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC,
      d: () => iC,
      h: () => rC,
      k: () => yC,
      m: () => hC,
      p: () => kC,
      q: () => bC,
      s: () => cC,
      u: () => QC
    });
    class oC extends Error {
      constructor(CC) {
        super(`the join's code did not load: ${CC instanceof Error?CC.message:String(CC)}`, {
          cause: CC
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === CC || void 0 === CC ? void 0 : CC.request
      }
    }
    let aC = null,
      PC = null,
      AC = null;
    const KC = [];
    let LC = null;

    function vC(CC, DC) {
      try {
        CC(DC)
      } catch (lC) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", lC)
      }
    }

    function bC() {
      return LC
    }

    function cC(CC) {
      KC.push(CC), null !== LC && vC(CC, LC)
    }

    function hC(CC) {
      return aC ??= Promise.all([lC.e(86), lC.e(114), lC.e(89), lC.e(173), lC.e(92), lC.e(227), lC.e(261), lC.e(113), lC.e(246), lC.e(137), lC.e(251), lC.e(313), lC.e(250), lC.e(226), lC.e(51), lC.e(184), lC.e(216), lC.e(217), lC.e(287), lC.e(138), lC.e(104), lC.e(70)]).then((() => lC(44255))).then((DC => {
        DC.loadAudio(CC), LC = DC;
        for (const CC of KC) vC(CC, DC);
        return DC
      })).catch((CC => {
        throw aC = null, CC
      })), aC
    }
    async function kC(CC, DC) {
      try {
        const lC = await hC(CC);
        await lC.loadClientGame(DC)
      } catch (lC) {
        throw new oC(lC)
      }
    }

    function QC(CC, DC) {
      PC = {
        running: CC,
        shell: DC
      }
    }

    function rC() {
      return AC
    }
    async function yC(CC) {
      const DC = PC;
      if ((null === DC || void 0 === DC ? void 0 : DC.running) !== CC) throw new Error("the core's session has ended");
      const lC = await hC(DC.shell.audio).catch((CC => {
        throw new oC(CC)
      }));
      if (null !== AC) return AC;
      if (PC !== DC || CC.isStopped) throw new Error("the core stopped while the game code loaded");
      if (AC = lC.startGameHost(CC, DC.shell), null === AC) throw new Error("the core's shared tables didn't read, so the game can't start");
      return AC
    }

    function iC() {
      null !== AC && (null !== LC ? LC.endGameHost(AC) : AC.closeGame()), AC = null, PC = null
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);