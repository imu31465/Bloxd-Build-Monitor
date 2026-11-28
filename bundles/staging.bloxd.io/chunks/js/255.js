export const id = 255;
export const ids = [255];
export const modules = {
  41375: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ,
      h: () => sJ
    });
    const eJ = "The world isn't loaded, so no blocks can be seen.",
      sJ = "The world isn't loaded, so nothing in it can be seen."
  },
  40690: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return !(!JJ.lobbyLeaderboardInfo && !JJ.lobbyManage)
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  38285: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      g: () => eJ
    });
    const eJ = 3,
      sJ = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38290: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => sJ
    });
    let eJ = () => null;

    function sJ(JJ) {
      eJ = JJ
    }

    function nJ(JJ, ZJ) {
      return eJ(JJ, ZJ)
    }
  },
  42585: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => tJ,
      e: () => jJ,
      f: () => qJ,
      i: () => gJ
    });
    var eJ = cJ(18),
      sJ = cJ(42593),
      nJ = cJ(42576),
      WJ = cJ(42596),
      PJ = cJ(42579),
      xJ = cJ(42598),
      FJ = cJ(42617);

    function iJ(JJ) {
      var ZJ, cJ;
      const eJ = (0, nJ.f)();
      return eJ ? null === (ZJ = (0, sJ.b)(eJ.api, JJ[0], JJ[1], JJ[2])) || void 0 === ZJ || null === (cJ = ZJ.persisted) || void 0 === cJ ? void 0 : cJ.shared : void 0
    }

    function hJ(JJ) {
      return `${JJ[0]},${JJ[1]},${JJ[2]}`
    }
    const SJ = new Map;
    let RJ = null,
      CJ = 0;

    function tJ() {
      return CJ
    }

    function gJ(JJ) {
      const ZJ = null !== RJ && RJ.key === hJ(JJ.pos) ? RJ.type : null;
      if (null === ZJ) return JJ;
      let cJ = null;
      if ("Iron" === ZJ) {
        const {
          cachedPasskey: ZJ,
          ...eJ
        } = pJ(JJ.pos);
        cJ = {
          Cx: null !== ZJ && void 0 !== ZJ ? ZJ : [0, 0, 0, 0],
          ...eJ
        }
      }
      return {
        ...JJ,
        type: ZJ,
        ironChest: cJ
      }
    }

    function pJ(JJ) {
      const ZJ = iJ(JJ),
        cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.ownerDbId,
        eJ = function(JJ) {
          var ZJ;
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iJ(JJ);
          const eJ = hJ(JJ),
            sJ = SJ.get(eJ);
          return sJ ? sJ.lastOpened < (null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.passkeyLastUpdated) && void 0 !== ZJ ? ZJ : 0) ? (SJ.delete(eJ), null) : [...sJ.Cx] : null
        }(JJ, ZJ);
      return void 0 === cJ ? {
        cachedPasskey: eJ
      } : {
        ownerDbId: cJ,
        cachedPasskey: eJ
      }
    }(0, FJ.l)(WJ.e, (JJ => {
      const ZJ = (0, xJ.g)(WJ.e, JJ);
      if (!(0, xJ.c)(ZJ) || ZJ.Jn) return;
      if (CJ++, !ZJ.rs || null === ZJ.Ts) return void(RJ = null);
      const cJ = hJ(ZJ.Ts);
      RJ = {
        key: cJ,
        type: ZJ.Us
      }, null !== ZJ.os && SJ.set(cJ, {
        Cx: [...ZJ.os],
        lastOpened: Date.now()
      })
    })), (0, FJ.f)((() => {
      SJ.clear(), RJ = null, CJ++
    })), (0, FJ.j)((() => {
      null !== RJ && (RJ = null, CJ++, eJ.j.ph("chestToggleFromServer", !1, !0))
    }));
    const qJ = {
        boardEditRequested: {
          watch: JJ => (0, eJ.k)("EditBoard", (ZJ => {
            let {
              pos: cJ
            } = ZJ;
            if (null === cJ) return void JJ(null);
            const eJ = (0, nJ.f)(),
              sJ = (0, nJ.t)();
            eJ && sJ && JJ(sJ.readBoardToEdit(eJ.api, eJ.chunks, cJ))
          }))
        },
        ironChestOpenRequested: {
          watch: JJ => (0, eJ.k)("OpenIronChest", (ZJ => {
            let {
              pos: cJ
            } = ZJ;
            JJ(function(JJ) {
              return {
                pos: JJ,
                ...pJ(JJ)
              }
            }(cJ))
          }))
        }
      },
      jJ = {
        writeOnBoard(JJ) {
          var ZJ;
          let {
            pos: cJ,
            text: eJ,
            wx: sJ,
            textSize: WJ
          } = JJ;
          null === (ZJ = (0, nJ.f)()) || void 0 === ZJ || ZJ.send(PJ.b.UpdateBoard, (0, PJ.S)({
            jx: cJ,
            Ix: eJ,
            wx: sJ,
            Lx: WJ
          }))
        },
        writeBook(JJ) {
          var ZJ;
          let {
            pages: cJ,
            title: eJ,
            published: sJ
          } = JJ;
          null === (ZJ = (0, nJ.f)()) || void 0 === ZJ || ZJ.send(PJ.b.UpdateBook, (0, PJ.U)({
            di: cJ,
            Mi: eJ,
            Yi: sJ
          }))
        },
        writeNameTag(JJ) {
          var ZJ;
          null === (ZJ = (0, nJ.f)()) || void 0 === ZJ || ZJ.send(PJ.b.UpdateNameTag, JJ)
        },
        setCustomLobbyBlock(JJ) {
          let {
            pos: ZJ,
            blockName: cJ
          } = JJ;
          const eJ = (0, nJ.t)(),
            sJ = (0, nJ.f)();
          eJ && sJ && sJ.send(PJ.b.SetCustomLobbyBlock, (0, PJ.J)({
            IP: eJ.blockIdOf(cJ),
            jP: ZJ
          }))
        }
      }
  },
  42629: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => xJ,
      h: () => WJ,
      i: () => PJ
    });
    var eJ = cJ(42561),
      sJ = cJ(5671),
      nJ = cJ(42576);

    function WJ() {
      var JJ;
      const ZJ = null === (JJ = (0, nJ.f)()) || void 0 === JJ ? void 0 : JJ.api.localId;
      return void 0 === ZJ || ZJ === eJ.wd ? null : String(ZJ)
    }

    function PJ(JJ) {
      const ZJ = (0, nJ.f)();
      if (null !== ZJ) return JJ(ZJ);
      let cJ = null;
      const eJ = (0, sJ.u)((() => {
        const ZJ = (0, nJ.f)();
        null !== ZJ && null === cJ && (eJ(), cJ = JJ(ZJ))
      }));
      return () => {
        var JJ;
        eJ(), null === (JJ = cJ) || void 0 === JJ || JJ()
      }
    }

    function xJ(JJ, ZJ, cJ) {
      return {
        current: () => {
          const cJ = (0, nJ.f)();
          return null === cJ ? ZJ : JJ(cJ)()
        },
        watch: ZJ => PJ((eJ => {
          const sJ = JJ(eJ);
          let nJ = sJ();
          return ZJ(nJ), cJ((() => {
            const JJ = sJ();
            JJ !== nJ && (nJ = JJ, ZJ(JJ))
          }))
        }))
      }
    }
  },
  42626: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ
    });
    var eJ = cJ(42576),
      sJ = cJ(42629),
      nJ = cJ(42634);

    function WJ() {
      var JJ, ZJ;
      return null !== (JJ = null === (ZJ = (0, eJ.f)()) || void 0 === ZJ ? void 0 : ZJ.itemBridgeSources) && void 0 !== JJ ? JJ : nJ.c
    }

    function PJ(JJ) {
      return {
        current: () => WJ().states[JJ].current(),
        watch: ZJ => (0, sJ.i)((cJ => {
          const eJ = cJ.itemBridgeSources.states[JJ];
          return ZJ(eJ.current()), eJ.watch(ZJ)
        }))
      }
    }

    function xJ(JJ) {
      return {
        watch: ZJ => (0, sJ.i)((cJ => cJ.itemBridgeSources.events[JJ].watch(ZJ)))
      }
    }
    const FJ = {
      states: {
        inventory: PJ("inventory"),
        hotbar: PJ("hotbar"),
        crafting: PJ("crafting"),
        heldItemAim: PJ("heldItemAim")
      },
      events: {
        hotbarSlotRequested: xJ("hotbarSlotRequested"),
        hotbarScrolled: xJ("hotbarScrolled"),
        numberKeyPressed: xJ("numberKeyPressed"),
        inventoryDropRequested: xJ("inventoryDropRequested"),
        chestToggled: xJ("chestToggled"),
        chestRefreshed: xJ("chestRefreshed"),
        inventorySynced: xJ("inventorySynced"),
        enchantingTableOpened: xJ("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: JJ => WJ().commands.selectHotbarSlot(JJ),
        removeInventoryItem: JJ => WJ().commands.removeInventoryItem(JJ),
        swapInventorySlots: JJ => WJ().commands.swapInventorySlots(JJ),
        moveInventoryItem: JJ => WJ().commands.moveInventoryItem(JJ),
        quickMoveInventoryItem: JJ => WJ().commands.quickMoveInventoryItem(JJ),
        closeChest: JJ => WJ().commands.closeChest(JJ),
        focusCrafting: JJ => WJ().commands.focusCrafting(JJ),
        craftRecipe: JJ => WJ().commands.craftRecipe(JJ),
        salvageItem: JJ => WJ().commands.salvageItem(JJ),
        enchantItem: JJ => WJ().commands.enchantItem(JJ)
      },
      queries: {
        enchantingOffer: JJ => WJ().queries.enchantingOffer(JJ)
      }
    }
  },
  42634: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ
    });
    var eJ = cJ(41375),
      sJ = cJ(38285);

    function nJ(JJ) {
      return {
        current: () => JJ,
        watch: () => () => {}
      }
    }

    function WJ() {}
    const PJ = Object.freeze([0, 0, 0]),
      xJ = {
        states: {
          health: nJ({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: nJ({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: nJ({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: nJ({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: nJ({}),
          creativeVisibility: nJ({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: nJ(null),
          heldItemAim: nJ({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: nJ(!1),
          gliderBoostFuel: nJ(0),
          flight: nJ({
            canFly: !1,
            flying: !1
          }),
          crafting: nJ({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: nJ({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: nJ({}),
          fullInventory: nJ(!1),
          crosshairTarget: nJ({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: nJ(!0),
          freeCamera: nJ({
            allowed: !1,
            movesFly: !1
          }),
          replay: nJ(null),
          replayEdits: nJ(null),
          replayRecorder: nJ(sJ.d),
          replayVideoExporting: nJ(!1)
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
          selectHotbarSlot: WJ,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: WJ,
          setInventoryOpen: WJ,
          changeIronChestPasskey: WJ,
          dragReplayCamera: WJ,
          applyTemporaryThirdPerson: WJ,
          holdEmoteWheel: WJ,
          recordFlyingMiddleText: WJ,
          focusCrafting: WJ,
          craftRecipe: () => ({
            vP: 0,
            gh: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: WJ,
          setShopOpen: WJ,
          buyShopItem: WJ,
          lobbyManage: WJ,
          sendChatMessage: () => !1,
          ignorePlayer: WJ,
          reportPlayer: WJ,
          reportWorldCodeChat: WJ,
          requestDiscordReportKey: WJ,
          reportLobbyOrGame: WJ,
          playEmote: WJ,
          updateMyCosmetic: WJ,
          writeOnBoard: WJ,
          writeBook: WJ,
          writeNameTag: WJ,
          setCustomLobbyBlock: WJ,
          openIronChest: WJ,
          sendCodeCollab: WJ,
          clickCodeBlock: WJ,
          bindCustomButtonKeys: WJ,
          pressCustomButton: WJ,
          moveReplayFreecam: WJ,
          holdReplayFreecamVertical: WJ,
          respawn: WJ,
          wakeUp: WJ,
          requestLeaderboard: WJ,
          completeTask: WJ,
          setServerCookie: WJ,
          answerUiRequest: WJ,
          chooseRewardedAd: WJ,
          setCameraZoom: WJ,
          setFreeCameraMovesFly: WJ,
          setBlockHighlight: WJ,
          setCrosshairInteractPrompt: WJ,
          setLookSensitivity: WJ,
          replayAction: WJ,
          setReplayPlaying: WJ,
          seekReplay: WJ,
          setReplayCameraMode: WJ,
          syncReplayCameraMode: WJ,
          setReplayCameraKeyframe: WJ,
          moveReplayCameraKeyframe: WJ,
          deleteReplayCameraKeyframes: WJ,
          setReplayPlaybackMark: WJ,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: WJ,
          exportReplayVideo: WJ,
          toggleRecording: WJ,
          saveClip: WJ,
          setRecorderPrefs: WJ,
          setReplayViewerOpen: WJ
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => eJ.e,
          worldCodeAiGameState: () => eJ.h
        },
        lookups: {
          localPos: () => PJ,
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
  42569: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => EJ,
      f: () => bJ,
      h: () => HJ,
      k: () => AJ,
      l: () => wJ
    });
    var eJ = cJ(40875),
      sJ = cJ(1247),
      nJ = cJ(2113),
      WJ = cJ(2129),
      PJ = cJ(4588),
      xJ = cJ(38290),
      FJ = cJ(1385),
      iJ = cJ(42576),
      hJ = cJ(5695),
      SJ = cJ(3445),
      RJ = cJ(42579),
      CJ = cJ(42585),
      tJ = cJ(42626);
    let gJ = null;

    function pJ(JJ) {
      const ZJ = new Map,
        cJ = cJ => {
          if ("string" !== typeof cJ) return;
          let eJ = ZJ.get(cJ);
          return void 0 === eJ && (eJ = JJ(cJ), void 0 !== eJ && ZJ.set(cJ, eJ)), eJ
        };
      return new Proxy({}, {
        get: (JJ, ZJ) => cJ(ZJ),
        has: (JJ, ZJ) => void 0 !== cJ(ZJ)
      })
    }

    function qJ(JJ) {
      const ZJ = (0, PJ.d)(JJ);
      return void 0 !== ZJ && (0, PJ.g)(ZJ) === JJ
    }

    function jJ(JJ) {
      var ZJ;
      const cJ = null === (ZJ = (0, iJ.f)()) || void 0 === ZJ ? void 0 : ZJ.tables;
      if (void 0 === cJ || !qJ(JJ)) return;
      const eJ = {
          displayName: cJ.getDisplayName(JJ)
        },
        sJ = cJ.getItemStat(JJ, "description");
      void 0 !== sJ && null !== sJ && (eJ.description = sJ);
      const {
        rootName: nJ
      } = cJ.getMetaInfo(JJ);
      nJ !== JJ && (eJ.rootName = nJ);
      const WJ = cJ.getItemStat(JJ, "armourReduction");
      return void 0 !== WJ && null !== WJ && (eJ.armourReduction = WJ), eJ
    }(0, iJ.u)((JJ => {
      gJ = JJ
    }));
    const IJ = (0, WJ.g)("DisplayName", "Description");

    function wJ() {
      return Boolean(nJ.b.get("useInventory") && nJ.b.get("useFullInventory"))
    }
    let LJ = null;
    const AJ = {
        inventory: function() {
          const JJ = tJ.e.states.inventory;
          let ZJ = null;
          const cJ = JJ => {
            var cJ;
            return null === JJ.chest ? JJ : ((null === (cJ = ZJ) || void 0 === cJ ? void 0 : cJ.from) === JJ && ZJ.chestVersion === (0, CJ.d)() || (ZJ = {
              from: JJ,
              chestVersion: (0, CJ.d)(),
              view: {
                ...JJ,
                chest: (0, CJ.i)(JJ.chest)
              }
            }), ZJ.view)
          };
          return {
            current: () => cJ(JJ.current()),
            watch: ZJ => JJ.watch((JJ => {
              ZJ(cJ(JJ))
            }))
          }
        }(),
        crafting: tJ.e.states.crafting,
        stationItems: {
          current() {
            var JJ;
            return (null === (JJ = LJ) || void 0 === JJ ? void 0 : JJ.namesVersion) !== (0, PJ.h)() && (LJ = {
              namesVersion: (0, PJ.h)(),
              items: {
                enchantable: pJ((JJ => {
                  const ZJ = (0, PJ.d)(JJ);
                  return void 0 !== ZJ && null !== gJ && gJ.enchantmentPerksOf(ZJ).length > 0 || void 0
                })),
                salvageable: pJ((JJ => !(!qJ(JJ) || null === (0, xJ.d)(JJ)) || void 0))
              }
            }), LJ.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let JJ = null;
          const ZJ = () => {
            var ZJ;
            return (null === (ZJ = JJ) || void 0 === ZJ ? void 0 : ZJ.namesVersion) !== (0, PJ.h)() && (JJ = {
              namesVersion: (0, PJ.h)(),
              infos: pJ(jJ)
            }), JJ.infos
          };
          return {
            current: ZJ,
            watch: cJ => (0, WJ.r)((eJ => {
              eJ.some(IJ) && (JJ = null, cJ(ZJ()))
            }))
          }
        }(),
        creativeVisibility: (0, WJ.j)((function() {
          const JJ = {};
          for (const sJ of null !== (ZJ = null === (cJ = gJ) || void 0 === cJ ? void 0 : cJ.creativeItemIds()) && void 0 !== ZJ ? ZJ : []) {
            var ZJ, cJ, WJ, xJ;
            const FJ = (0, PJ.g)(sJ);
            if (void 0 === FJ) continue;
            const iJ = null !== (WJ = nJ.b.get((0, eJ.h)(FJ, "showInCreativeInven"))) && void 0 !== WJ ? WJ : null === (xJ = gJ) || void 0 === xJ ? void 0 : xJ.showInCreativeInvenOf(sJ);
            "boolean" === typeof iJ && (JJ[FJ] = iJ)
          }
          return {
            publicLobby: (0, sJ.G)((0, FJ.b)().lobbyName),
            shownInGame: JJ
          }
        }), ["connectedGameChanged"], (0, WJ.g)("ShowInCreativeInven")),
        fullInventory: (0, WJ.j)(wJ, [], (0, WJ.i)("useInventory", "useFullInventory"))
      },
      bJ = {
        inventoryDropRequested: tJ.e.events.inventoryDropRequested,
        chestToggled: tJ.e.events.chestToggled,
        chestRefreshed: tJ.e.events.chestRefreshed,
        inventorySynced: tJ.e.events.inventorySynced,
        enchantingTableOpened: tJ.e.events.enchantingTableOpened
      },
      EJ = {
        removeInventoryItem: tJ.e.commands.removeInventoryItem,
        swapInventorySlots: tJ.e.commands.swapInventorySlots,
        moveInventoryItem: tJ.e.commands.moveInventoryItem,
        quickMoveInventoryItem: tJ.e.commands.quickMoveInventoryItem,
        closeChest: tJ.e.commands.closeChest,
        setInventoryOpen(JJ) {
          (0, hJ.h)(SJ.z.InventoryOpen, JJ ? SJ.z.InventoryOpen : 0)
        },
        focusCrafting: tJ.e.commands.focusCrafting,
        craftRecipe: tJ.e.commands.craftRecipe,
        salvageItem: tJ.e.commands.salvageItem,
        enchantItem: tJ.e.commands.enchantItem,
        changeIronChestPasskey(JJ) {
          var ZJ;
          let {
            pos: cJ,
            Cx: eJ
          } = JJ;
          null === (ZJ = (0, iJ.f)()) || void 0 === ZJ || ZJ.send(RJ.b.ChangeIronChestPasskey, (0, RJ.f)({
            Ts: cJ,
            Cx: eJ
          }))
        },
        openIronChest(JJ) {
          var ZJ;
          let {
            pos: cJ,
            Cx: eJ
          } = JJ;
          null === (ZJ = (0, iJ.f)()) || void 0 === ZJ || ZJ.send(RJ.b.OpenIronChest, (0, RJ.D)({
            Ts: cJ,
            Cx: eJ
          }))
        }
      },
      HJ = {
        enchantingOffer: tJ.e.queries.enchantingOffer
      }
  },
  42624: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      e: () => iJ,
      h: () => WJ,
      i: () => sJ,
      j: () => PJ,
      m: () => FJ
    });
    class eJ extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function sJ(JJ) {
      return JJ instanceof RangeError && /call stack/i.test(JJ.message) || JJ instanceof Error && "InternalError" === JJ.name && /recursion/i.test(JJ.message)
    }
    const nJ = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function WJ(JJ) {
      var ZJ;
      return JJ instanceof WebAssembly.RuntimeError || JJ instanceof eJ || sJ(JJ) && nJ.test(null !== (ZJ = JJ.stack) && void 0 !== ZJ ? ZJ : "")
    }

    function PJ(JJ, ZJ) {
      if (WJ(JJ)) throw JJ;
      console.error(ZJ, JJ)
    }

    function xJ(JJ, ZJ, cJ, sJ, nJ) {
      if (ZJ % sJ !== 0 || ZJ + cJ > JJ.byteLength) throw new eJ(`${nJ}: ${cJ} bytes at ${ZJ}, ${sJ}-aligned, outside ${JJ.byteLength} bytes of memory`)
    }

    function FJ(JJ, ZJ, cJ, eJ, sJ) {
      return 0 === cJ ? null : (xJ(ZJ, cJ, eJ * JJ.BYTES_PER_ELEMENT, JJ.BYTES_PER_ELEMENT, sJ), new JJ(ZJ, cJ, eJ))
    }

    function iJ(JJ, ZJ, cJ, eJ, sJ) {
      return 0 === ZJ ? null : (xJ(JJ, ZJ, cJ, eJ, sJ), new DataView(JJ, ZJ, cJ))
    }
  },
  42576: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      d: () => pJ,
      f: () => tJ,
      i: () => gJ,
      m: () => SJ,
      q: () => RJ,
      t: () => iJ,
      u: () => hJ,
      w: () => CJ
    });
    class eJ extends Error {
      constructor(JJ) {
        super(`the join's code did not load: ${JJ instanceof Error?JJ.message:String(JJ)}`, {
          cause: JJ
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === JJ || void 0 === JJ ? void 0 : JJ.request
      }
    }
    let sJ = null,
      nJ = null,
      WJ = null;
    const PJ = [];
    let xJ = null;

    function FJ(JJ, ZJ) {
      try {
        JJ(ZJ)
      } catch (cJ) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", cJ)
      }
    }

    function iJ() {
      return xJ
    }

    function hJ(JJ) {
      PJ.push(JJ), null !== xJ && FJ(JJ, xJ)
    }

    function SJ(JJ) {
      return sJ ??= Promise.all([cJ.e(85), cJ.e(113), cJ.e(88), cJ.e(177), cJ.e(91), cJ.e(225), cJ.e(253), cJ.e(112), cJ.e(142), cJ.e(246), cJ.e(245), cJ.e(307), cJ.e(244), cJ.e(223), cJ.e(50), cJ.e(224), cJ.e(127), cJ.e(214), cJ.e(281), cJ.e(143), cJ.e(103), cJ.e(69)]).then((() => cJ(55212))).then((ZJ => {
        ZJ.loadAudio(JJ), xJ = ZJ;
        for (const JJ of PJ) FJ(JJ, ZJ);
        return ZJ
      })).catch((JJ => {
        throw sJ = null, JJ
      })), sJ
    }
    async function RJ(JJ, ZJ) {
      try {
        const cJ = await SJ(JJ);
        await cJ.loadClientGame(ZJ)
      } catch (cJ) {
        throw new eJ(cJ)
      }
    }

    function CJ(JJ, ZJ) {
      nJ = {
        running: JJ,
        shell: ZJ
      }
    }

    function tJ() {
      return WJ
    }
    async function gJ(JJ) {
      const ZJ = nJ;
      if ((null === ZJ || void 0 === ZJ ? void 0 : ZJ.running) !== JJ) throw new Error("the core's session has ended");
      const cJ = await SJ(ZJ.shell.audio).catch((JJ => {
        throw new eJ(JJ)
      }));
      if (null !== WJ) return WJ;
      if (nJ !== ZJ || JJ.isStopped) throw new Error("the core stopped while the game code loaded");
      if (WJ = cJ.startGameHost(JJ, ZJ.shell), null === WJ) throw new Error("the core's shared tables didn't read, so the game can't start");
      return WJ
    }

    function pJ() {
      null !== WJ && (null !== xJ ? xJ.endGameHost(WJ) : WJ.closeGame()), WJ = null, nJ = null
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);