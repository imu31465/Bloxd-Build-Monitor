export const id = 276;
export const ids = [276];
export const modules = {
  43926: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP,
      e: () => fP
    });
    const AP = "The world isn't loaded, so no blocks can be seen.",
      fP = "The world isn't loaded, so nothing in it can be seen."
  },
  43161: (PP, JP, RP) => {
    function AP(PP) {
      return !(!PP.lobbyLeaderboardInfo && !PP.lobbyManage)
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  40631: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => AP
    });
    const AP = 3,
      fP = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40638: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      g: () => fP
    });
    let AP = () => null;

    function fP(PP) {
      AP = PP
    }

    function sP(PP, JP) {
      return AP(PP, JP)
    }
  },
  45135: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => zP,
      g: () => HP,
      k: () => LP,
      l: () => pP
    });
    var AP = RP(23),
      fP = RP(45144),
      sP = RP(39781),
      SP = RP(45149),
      GP = RP(45128),
      lP = RP(45156),
      wP = RP(45168);

    function IP(PP) {
      var JP, RP;
      const AP = (0, sP.h)();
      return AP ? null === (JP = (0, fP.e)(AP.api, PP[0], PP[1], PP[2])) || void 0 === JP || null === (RP = JP.persisted) || void 0 === RP ? void 0 : RP.shared : void 0
    }

    function gP(PP) {
      return `${PP[0]},${PP[1]},${PP[2]}`
    }
    const jP = new Map;
    let vP = null,
      yP = 0;

    function zP() {
      return yP
    }

    function pP(PP) {
      const JP = null !== vP && vP.key === gP(PP.pos) ? vP.type : null;
      if (null === JP) return PP;
      let RP = null;
      if ("Iron" === JP) {
        const {
          cachedPasskey: JP,
          ...AP
        } = xP(PP.pos);
        RP = {
          jG: null !== JP && void 0 !== JP ? JP : [0, 0, 0, 0],
          ...AP
        }
      }
      return {
        ...PP,
        type: JP,
        ironChest: RP
      }
    }

    function xP(PP) {
      const JP = IP(PP),
        RP = null === JP || void 0 === JP ? void 0 : JP.ownerDbId,
        AP = function(PP) {
          var JP;
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IP(PP);
          const AP = gP(PP),
            fP = jP.get(AP);
          return fP ? fP.lastOpened < (null !== (JP = null === RP || void 0 === RP ? void 0 : RP.passkeyLastUpdated) && void 0 !== JP ? JP : 0) ? (jP.delete(AP), null) : [...fP.jG] : null
        }(PP, JP);
      return void 0 === RP ? {
        cachedPasskey: AP
      } : {
        ownerDbId: RP,
        cachedPasskey: AP
      }
    }(0, wP.k)(SP.e, (PP => {
      const JP = (0, lP.d)(SP.e, PP);
      if (!(0, lP.b)(JP) || JP.Qs) return;
      if (yP++, !JP.qs || null === JP.Ks) return void(vP = null);
      const RP = gP(JP.Ks);
      vP = {
        key: RP,
        type: JP.ds
      }, null !== JP.Bs && jP.set(RP, {
        jG: [...JP.Bs],
        lastOpened: Date.now()
      })
    })), (0, wP.f)((() => {
      jP.clear(), vP = null, yP++
    })), (0, wP.j)((() => {
      null !== vP && (vP = null, yP++, AP.m.lg("chestToggleFromServer", !1, !0))
    }));
    const LP = {
        boardEditRequested: {
          watch: PP => (0, AP.o)("EditBoard", (JP => {
            let {
              pos: RP
            } = JP;
            if (null === RP) return void PP(null);
            const AP = (0, sP.h)(),
              fP = (0, sP.q)();
            AP && fP && PP(fP.readBoardToEdit(AP.api, AP.chunks, RP))
          }))
        },
        ironChestOpenRequested: {
          watch: PP => (0, AP.o)("OpenIronChest", (JP => {
            let {
              pos: RP
            } = JP;
            PP(function(PP) {
              return {
                pos: PP,
                ...xP(PP)
              }
            }(RP))
          }))
        }
      },
      HP = {
        writeOnBoard(PP) {
          var JP;
          let {
            pos: RP,
            text: AP,
            uw: fP,
            textSize: SP
          } = PP;
          null === (JP = (0, sP.h)()) || void 0 === JP || JP.send(GP.e.UpdateBoard, (0, GP.cb)({
            Vw: RP,
            Ew: AP,
            uw: fP,
            JI: SP
          }))
        },
        writeBook(PP) {
          var JP;
          let {
            pages: RP,
            title: AP,
            published: fP
          } = PP;
          null === (JP = (0, sP.h)()) || void 0 === JP || JP.send(GP.e.UpdateBook, (0, GP.fb)({
            cI: RP,
            FI: AP,
            kI: fP
          }))
        },
        writeNameTag(PP) {
          var JP;
          null === (JP = (0, sP.h)()) || void 0 === JP || JP.send(GP.e.UpdateNameTag, PP)
        },
        setCustomLobbyBlock(PP) {
          let {
            pos: JP,
            blockName: RP
          } = PP;
          const AP = (0, sP.q)(),
            fP = (0, sP.h)();
          AP && fP && fP.send(GP.e.SetCustomLobbyBlock, (0, GP.Q)({
            lG: AP.blockIdOf(RP),
            GG: JP
          }))
        }
      }
  },
  45177: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP,
      g: () => SP,
      i: () => GP
    });
    var AP = RP(45122),
      fP = RP(6833),
      sP = RP(39781);

    function SP() {
      var PP;
      const JP = null === (PP = (0, sP.h)()) || void 0 === PP ? void 0 : PP.api.localId;
      return void 0 === JP || JP === AP.Yc ? null : String(JP)
    }

    function GP(PP) {
      const JP = (0, sP.h)();
      if (null !== JP) return PP(JP);
      let RP = null;
      const AP = (0, fP.r)((() => {
        const JP = (0, sP.h)();
        null !== JP && null === RP && (AP(), RP = PP(JP))
      }));
      return () => {
        var PP;
        AP(), null === (PP = RP) || void 0 === PP || PP()
      }
    }

    function lP(PP, JP, RP) {
      return {
        current: () => {
          const RP = (0, sP.h)();
          return null === RP ? JP : PP(RP)()
        },
        watch: JP => GP((AP => {
          const fP = PP(AP);
          let sP = fP();
          return JP(sP), RP((() => {
            const PP = fP();
            PP !== sP && (sP = PP, JP(PP))
          }))
        }))
      }
    }
  },
  45171: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP
    });
    var AP = RP(39781),
      fP = RP(45177),
      sP = RP(45185);

    function SP() {
      var PP, JP;
      return null !== (PP = null === (JP = (0, AP.h)()) || void 0 === JP ? void 0 : JP.itemBridgeSources) && void 0 !== PP ? PP : sP.c
    }

    function GP(PP) {
      return {
        current: () => SP().states[PP].current(),
        watch: JP => (0, fP.i)((RP => {
          const AP = RP.itemBridgeSources.states[PP];
          return JP(AP.current()), AP.watch(JP)
        }))
      }
    }

    function lP(PP) {
      return {
        watch: JP => (0, fP.i)((RP => RP.itemBridgeSources.events[PP].watch(JP)))
      }
    }
    const wP = {
      states: {
        inventory: GP("inventory"),
        hotbar: GP("hotbar"),
        crafting: GP("crafting"),
        heldItemAim: GP("heldItemAim")
      },
      events: {
        hotbarSlotRequested: lP("hotbarSlotRequested"),
        hotbarScrolled: lP("hotbarScrolled"),
        numberKeyPressed: lP("numberKeyPressed"),
        inventoryDropRequested: lP("inventoryDropRequested"),
        chestToggled: lP("chestToggled"),
        chestRefreshed: lP("chestRefreshed"),
        inventorySynced: lP("inventorySynced"),
        enchantingTableOpened: lP("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: PP => SP().commands.selectHotbarSlot(PP),
        removeInventoryItem: PP => SP().commands.removeInventoryItem(PP),
        swapInventorySlots: PP => SP().commands.swapInventorySlots(PP),
        moveInventoryItem: PP => SP().commands.moveInventoryItem(PP),
        quickMoveInventoryItem: PP => SP().commands.quickMoveInventoryItem(PP),
        closeChest: PP => SP().commands.closeChest(PP),
        focusCrafting: PP => SP().commands.focusCrafting(PP),
        craftRecipe: PP => SP().commands.craftRecipe(PP),
        salvageItem: PP => SP().commands.salvageItem(PP),
        enchantItem: PP => SP().commands.enchantItem(PP)
      },
      queries: {
        enchantingOffer: PP => SP().queries.enchantingOffer(PP)
      }
    }
  },
  45185: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(43926),
      fP = RP(40631);

    function sP(PP) {
      return {
        current: () => PP,
        watch: () => () => {}
      }
    }

    function SP() {}
    const GP = Object.freeze([0, 0, 0]),
      lP = {
        states: {
          health: sP({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: sP({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: sP({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: sP({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: sP({}),
          creativeVisibility: sP({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: sP(null),
          heldItemAim: sP({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: sP(!1),
          gliderBoostFuel: sP(0),
          flight: sP({
            canFly: !1,
            flying: !1
          }),
          crafting: sP({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: sP({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: sP({}),
          fullInventory: sP(!1),
          crosshairTarget: sP({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: sP(!0),
          freeCamera: sP({
            allowed: !1,
            movesFly: !1
          }),
          replay: sP(null),
          replayEdits: sP(null),
          replayRecorder: sP(fP.e),
          replayVideoExporting: sP(!1)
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
          selectHotbarSlot: SP,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: SP,
          setInventoryOpen: SP,
          changeIronChestPasskey: SP,
          dragReplayCamera: SP,
          applyTemporaryThirdPerson: SP,
          holdEmoteWheel: SP,
          recordFlyingMiddleText: SP,
          focusCrafting: SP,
          craftRecipe: () => ({
            dI: 0,
            gG: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: SP,
          setShopOpen: SP,
          buyShopItem: SP,
          saveBedwarsQuickBuy: SP,
          lobbyManage: SP,
          sendChatMessage: () => !1,
          ignorePlayer: SP,
          reportPlayer: SP,
          reportWorldCodeChat: SP,
          requestDiscordReportKey: SP,
          reportLobbyOrGame: SP,
          playEmote: SP,
          updateMyCosmetic: SP,
          writeOnBoard: SP,
          writeBook: SP,
          writeNameTag: SP,
          setCustomLobbyBlock: SP,
          openIronChest: SP,
          sendCodeCollab: SP,
          clickCodeBlock: SP,
          bindCustomButtonKeys: SP,
          pressCustomButton: SP,
          moveReplayFreecam: SP,
          holdReplayFreecamVertical: SP,
          respawn: SP,
          wakeUp: SP,
          requestLeaderboard: SP,
          completeTask: SP,
          setServerCookie: SP,
          achievementRequest: SP,
          answerUiRequest: SP,
          chooseRewardedAd: SP,
          setCameraZoom: SP,
          setFreeCameraMovesFly: SP,
          setBlockHighlight: SP,
          setCrosshairInteractPrompt: SP,
          setLookSensitivity: SP,
          replayAction: SP,
          setReplayPlaying: SP,
          seekReplay: SP,
          setReplayCameraMode: SP,
          syncReplayCameraMode: SP,
          setReplayCameraKeyframe: SP,
          moveReplayCameraKeyframe: SP,
          deleteReplayCameraKeyframes: SP,
          setReplayPlaybackMark: SP,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: SP,
          exportReplayVideo: SP,
          toggleRecording: SP,
          saveClip: SP,
          setRecorderPrefs: SP,
          setReplayViewerOpen: SP
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => AP.d,
          worldCodeAiGameState: () => AP.e
        },
        lookups: {
          localPos: () => GP,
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
  45126: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => aP,
      f: () => hP,
      g: () => YP,
      h: () => TP,
      j: () => nP
    });
    var AP = RP(43318),
      fP = RP(433),
      sP = RP(2437),
      SP = RP(2449),
      GP = RP(5441),
      lP = RP(40638),
      wP = RP(1637),
      IP = RP(39781),
      gP = RP(6872),
      jP = RP(3827),
      vP = RP(45128),
      yP = RP(45135),
      zP = RP(45171);
    let pP = null;

    function xP(PP) {
      const JP = new Map,
        RP = RP => {
          if ("string" !== typeof RP) return;
          let AP = JP.get(RP);
          return void 0 === AP && (AP = PP(RP), void 0 !== AP && JP.set(RP, AP)), AP
        };
      return new Proxy({}, {
        get: (PP, JP) => RP(JP),
        has: (PP, JP) => void 0 !== RP(JP)
      })
    }

    function LP(PP) {
      const JP = (0, GP.b)(PP);
      return void 0 !== JP && (0, GP.f)(JP) === PP
    }

    function HP(PP) {
      var JP;
      const RP = null === (JP = (0, IP.h)()) || void 0 === JP ? void 0 : JP.tables;
      if (void 0 === RP || !LP(PP)) return;
      const AP = {
          displayName: RP.getDisplayName(PP)
        },
        fP = RP.getItemStat(PP, "description");
      void 0 !== fP && null !== fP && (AP.description = fP);
      const {
        rootName: sP
      } = RP.getMetaInfo(PP);
      sP !== PP && (AP.rootName = sP);
      const SP = RP.getItemStat(PP, "armourReduction");
      return void 0 !== SP && null !== SP && (AP.armourReduction = SP), AP
    }(0, IP.t)((PP => {
      pP = PP
    }));
    const ZP = (0, SP.i)("DisplayName", "Description");

    function nP() {
      return Boolean(sP.b.get("useInventory") && sP.b.get("useFullInventory"))
    }
    let DP = null;
    const TP = {
        inventory: function() {
          const PP = zP.c.states.inventory;
          let JP = null;
          const RP = PP => {
            var RP;
            return null === PP.chest ? PP : ((null === (RP = JP) || void 0 === RP ? void 0 : RP.from) === PP && JP.chestVersion === (0, yP.d)() || (JP = {
              from: PP,
              chestVersion: (0, yP.d)(),
              view: {
                ...PP,
                chest: (0, yP.l)(PP.chest)
              }
            }), JP.view)
          };
          return {
            current: () => RP(PP.current()),
            watch: JP => PP.watch((PP => {
              JP(RP(PP))
            }))
          }
        }(),
        crafting: zP.c.states.crafting,
        stationItems: {
          current() {
            var PP;
            return (null === (PP = DP) || void 0 === PP ? void 0 : PP.namesVersion) !== (0, GP.g)() && (DP = {
              namesVersion: (0, GP.g)(),
              items: {
                enchantable: xP((PP => {
                  const JP = (0, GP.b)(PP);
                  return void 0 !== JP && null !== pP && pP.enchantmentPerksOf(JP).length > 0 || void 0
                })),
                salvageable: xP((PP => !(!LP(PP) || null === (0, lP.d)(PP)) || void 0))
              }
            }), DP.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let PP = null;
          const JP = () => {
            var JP;
            return (null === (JP = PP) || void 0 === JP ? void 0 : JP.namesVersion) !== (0, GP.g)() && (PP = {
              namesVersion: (0, GP.g)(),
              infos: xP(HP)
            }), PP.infos
          };
          return {
            current: JP,
            watch: RP => (0, SP.o)((AP => {
              AP.some(ZP) && (PP = null, RP(JP()))
            }))
          }
        }(),
        creativeVisibility: (0, SP.k)((function() {
          const PP = {};
          for (const fP of null !== (JP = null === (RP = pP) || void 0 === RP ? void 0 : RP.creativeItemIds()) && void 0 !== JP ? JP : []) {
            var JP, RP, SP, lP;
            const wP = (0, GP.f)(fP);
            if (void 0 === wP) continue;
            const IP = null !== (SP = sP.b.get((0, AP.d)(wP, "showInCreativeInven"))) && void 0 !== SP ? SP : null === (lP = pP) || void 0 === lP ? void 0 : lP.showInCreativeInvenOf(fP);
            "boolean" === typeof IP && (PP[wP] = IP)
          }
          return {
            publicLobby: (0, fP.O)((0, wP.c)().lobbyName),
            shownInGame: PP
          }
        }), ["connectedGameChanged"], (0, SP.i)("ShowInCreativeInven")),
        fullInventory: (0, SP.k)(nP, [], (0, SP.j)("useInventory", "useFullInventory"))
      },
      hP = {
        inventoryDropRequested: zP.c.events.inventoryDropRequested,
        chestToggled: zP.c.events.chestToggled,
        chestRefreshed: zP.c.events.chestRefreshed,
        inventorySynced: zP.c.events.inventorySynced,
        enchantingTableOpened: zP.c.events.enchantingTableOpened
      },
      aP = {
        removeInventoryItem: zP.c.commands.removeInventoryItem,
        swapInventorySlots: zP.c.commands.swapInventorySlots,
        moveInventoryItem: zP.c.commands.moveInventoryItem,
        quickMoveInventoryItem: zP.c.commands.quickMoveInventoryItem,
        closeChest: zP.c.commands.closeChest,
        setInventoryOpen(PP) {
          (0, gP.f)(jP.q.InventoryOpen, PP ? jP.q.InventoryOpen : 0)
        },
        focusCrafting: zP.c.commands.focusCrafting,
        craftRecipe: zP.c.commands.craftRecipe,
        salvageItem: zP.c.commands.salvageItem,
        enchantItem: zP.c.commands.enchantItem,
        changeIronChestPasskey(PP) {
          var JP;
          let {
            pos: RP,
            jG: AP
          } = PP;
          null === (JP = (0, IP.h)()) || void 0 === JP || JP.send(vP.e.ChangeIronChestPasskey, (0, vP.k)({
            Ks: RP,
            jG: AP
          }))
        },
        openIronChest(PP) {
          var JP;
          let {
            pos: RP,
            jG: AP
          } = PP;
          null === (JP = (0, IP.h)()) || void 0 === JP || JP.send(vP.e.OpenIronChest, (0, vP.K)({
            Ks: RP,
            jG: AP
          }))
        }
      },
      YP = {
        enchantingOffer: zP.c.queries.enchantingOffer
      }
  },
  39748: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      h: () => IP,
      j: () => SP,
      k: () => fP,
      l: () => GP,
      m: () => wP
    });
    class AP extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function fP(PP) {
      return PP instanceof RangeError && /call stack/i.test(PP.message) || PP instanceof Error && "InternalError" === PP.name && /recursion/i.test(PP.message)
    }
    const sP = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function SP(PP) {
      var JP;
      return PP instanceof WebAssembly.RuntimeError || PP instanceof AP || fP(PP) && sP.test(null !== (JP = PP.stack) && void 0 !== JP ? JP : "")
    }

    function GP(PP, JP) {
      if (SP(PP)) throw PP;
      console.error(JP, PP)
    }

    function lP(PP, JP, RP, fP, sP) {
      if (JP % fP !== 0 || JP + RP > PP.byteLength) throw new AP(`${sP}: ${RP} bytes at ${JP}, ${fP}-aligned, outside ${PP.byteLength} bytes of memory`)
    }

    function wP(PP, JP, RP, AP, fP) {
      return 0 === RP ? null : (lP(JP, RP, AP * PP.BYTES_PER_ELEMENT, PP.BYTES_PER_ELEMENT, fP), new PP(JP, RP, AP))
    }

    function IP(PP, JP, RP, AP, fP) {
      return 0 === JP ? null : (lP(PP, JP, RP, AP, fP), new DataView(PP, JP, RP))
    }
  },
  39781: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP,
      f: () => xP,
      h: () => zP,
      i: () => pP,
      j: () => jP,
      m: () => vP,
      q: () => IP,
      t: () => gP,
      x: () => yP
    });
    class AP extends Error {
      constructor(PP) {
        super(`the join's code did not load: ${PP instanceof Error?PP.message:String(PP)}`, {
          cause: PP
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === PP || void 0 === PP ? void 0 : PP.request
      }
    }
    let fP = null,
      sP = null,
      SP = null;
    const GP = [];
    let lP = null;

    function wP(PP, JP) {
      try {
        PP(JP)
      } catch (RP) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", RP)
      }
    }

    function IP() {
      return lP
    }

    function gP(PP) {
      GP.push(PP), null !== lP && wP(PP, lP)
    }

    function jP(PP) {
      return fP ??= Promise.all([RP.e(94), RP.e(127), RP.e(97), RP.e(181), RP.e(101), RP.e(246), RP.e(286), RP.e(125), RP.e(274), RP.e(105), RP.e(146), RP.e(342), RP.e(270), RP.e(343), RP.e(104), RP.e(245), RP.e(55), RP.e(188), RP.e(118), RP.e(231), RP.e(147), RP.e(344), RP.e(78)]).then((() => RP(46398))).then((JP => {
        JP.loadAudio(PP), lP = JP;
        for (const PP of GP) wP(PP, JP);
        return JP
      })).catch((PP => {
        throw fP = null, PP
      })), fP
    }
    async function vP(PP, JP) {
      try {
        const RP = await jP(PP);
        await RP.loadClientGame(JP)
      } catch (RP) {
        throw new AP(RP)
      }
    }

    function yP(PP, JP) {
      sP = {
        running: PP,
        shell: JP
      }
    }

    function zP() {
      return SP
    }
    async function pP(PP) {
      const JP = sP;
      if ((null === JP || void 0 === JP ? void 0 : JP.running) !== PP) throw new Error("the core's session has ended");
      const RP = await jP(JP.shell.audio).catch((PP => {
        throw new AP(PP)
      }));
      if (null !== SP) return SP;
      if (sP !== JP || PP.isStopped) throw new Error("the core stopped while the game code loaded");
      if (SP = RP.startGameHost(PP, JP.shell), null === SP) throw new Error("the core's shared tables didn't read, so the game can't start");
      return SP
    }

    function xP() {
      null !== SP && (null !== lP ? lP.endGameHost(SP) : SP.closeGame()), SP = null, sP = null
    }
  },
  43318: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      d: () => GP
    });
    var AP = RP(457),
      fP = RP(6095);
    const sP = new Set(fP.q),
      SP = new Map;

    function GP(PP, JP) {
      let RP = SP.get(JP);
      void 0 === RP && (RP = new Map, SP.set(JP, RP));
      let fP = RP.get(PP);
      return void 0 === fP && (fP = `${PP}${(0,AP.y)(JP)}`, RP.set(PP, fP)), fP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);