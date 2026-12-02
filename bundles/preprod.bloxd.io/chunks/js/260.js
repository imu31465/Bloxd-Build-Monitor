export const id = 260;
export const ids = [260];
export const modules = {
  42764: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      f: () => pV
    });
    const tV = "The world isn't loaded, so no blocks can be seen.",
      pV = "The world isn't loaded, so nothing in it can be seen."
  },
  42053: (VV, XV, PV) => {
    function tV(VV) {
      return !(!VV.lobbyLeaderboardInfo && !VV.lobbyManage)
    }
    PV.d(XV, {
      d: () => tV
    })
  },
  39674: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      f: () => tV
    });
    const tV = 3,
      pV = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39680: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      g: () => pV
    });
    let tV = () => null;

    function pV(VV) {
      tV = VV
    }

    function fV(VV, XV) {
      return tV(VV, XV)
    }
  },
  43915: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => TV,
      e: () => sV,
      g: () => eV,
      h: () => wV
    });
    var tV = PV(32),
      pV = PV(43918),
      fV = PV(39051),
      IV = PV(43923),
      SV = PV(43906),
      gV = PV(43928),
      jV = PV(43942);

    function ZV(VV) {
      var XV, PV;
      const tV = (0, fV.g)();
      return tV ? null === (XV = (0, pV.e)(tV.api, VV[0], VV[1], VV[2])) || void 0 === XV || null === (PV = XV.persisted) || void 0 === PV ? void 0 : PV.shared : void 0
    }

    function cV(VV) {
      return `${VV[0]},${VV[1]},${VV[2]}`
    }
    const bV = new Map;
    let kV = null,
      LV = 0;

    function TV() {
      return LV
    }

    function wV(VV) {
      const XV = null !== kV && kV.key === cV(VV.pos) ? kV.type : null;
      if (null === XV) return VV;
      let PV = null;
      if ("Iron" === XV) {
        const {
          cachedPasskey: XV,
          ...tV
        } = nV(VV.pos);
        PV = {
          fS: null !== XV && void 0 !== XV ? XV : [0, 0, 0, 0],
          ...tV
        }
      }
      return {
        ...VV,
        type: XV,
        ironChest: PV
      }
    }

    function nV(VV) {
      const XV = ZV(VV),
        PV = null === XV || void 0 === XV ? void 0 : XV.ownerDbId,
        tV = function(VV) {
          var XV;
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZV(VV);
          const tV = cV(VV),
            pV = bV.get(tV);
          return pV ? pV.lastOpened < (null !== (XV = null === PV || void 0 === PV ? void 0 : PV.passkeyLastUpdated) && void 0 !== XV ? XV : 0) ? (bV.delete(tV), null) : [...pV.fS] : null
        }(VV, XV);
      return void 0 === PV ? {
        cachedPasskey: tV
      } : {
        ownerDbId: PV,
        cachedPasskey: tV
      }
    }(0, jV.k)(IV.c, (VV => {
      const XV = (0, gV.f)(IV.c, VV);
      if (!(0, gV.c)(XV) || XV.yt) return;
      if (LV++, !XV.Gt || null === XV.Rt) return void(kV = null);
      const PV = cV(XV.Rt);
      kV = {
        key: PV,
        type: XV.Nt
      }, null !== XV.Mt && bV.set(PV, {
        fS: [...XV.Mt],
        lastOpened: Date.now()
      })
    })), (0, jV.g)((() => {
      bV.clear(), kV = null, LV++
    })), (0, jV.h)((() => {
      null !== kV && (kV = null, LV++, tV.j.mZ("chestToggleFromServer", !1, !0))
    }));
    const eV = {
        boardEditRequested: {
          watch: VV => (0, tV.n)("EditBoard", (XV => {
            let {
              pos: PV
            } = XV;
            if (null === PV) return void VV(null);
            const tV = (0, fV.g)(),
              pV = (0, fV.o)();
            tV && pV && VV(pV.readBoardToEdit(tV.api, tV.chunks, PV))
          }))
        },
        ironChestOpenRequested: {
          watch: VV => (0, tV.n)("OpenIronChest", (XV => {
            let {
              pos: PV
            } = XV;
            VV(function(VV) {
              return {
                pos: VV,
                ...nV(VV)
              }
            }(PV))
          }))
        }
      },
      sV = {
        writeOnBoard(VV) {
          var XV;
          let {
            pos: PV,
            text: tV,
            zI: pV,
            textSize: IV
          } = VV;
          null === (XV = (0, fV.g)()) || void 0 === XV || XV.send(SV.e.UpdateBoard, (0, SV.ib)({
            aI: PV,
            iI: tV,
            zI: pV,
            uI: IV
          }))
        },
        writeBook(VV) {
          var XV;
          let {
            pages: PV,
            title: tV,
            published: pV
          } = VV;
          null === (XV = (0, fV.g)()) || void 0 === XV || XV.send(SV.e.UpdateBook, (0, SV.mb)({
            xI: PV,
            HI: tV,
            mI: pV
          }))
        },
        writeNameTag(VV) {
          var XV;
          null === (XV = (0, fV.g)()) || void 0 === XV || XV.send(SV.e.UpdateNameTag, VV)
        },
        setCustomLobbyBlock(VV) {
          let {
            pos: XV,
            blockName: PV
          } = VV;
          const tV = (0, fV.o)(),
            pV = (0, fV.g)();
          tV && pV && pV.send(SV.e.SetCustomLobbyBlock, (0, SV.T)({
            rS: tV.blockIdOf(PV),
            KS: XV
          }))
        }
      }
  },
  43953: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV,
      f: () => IV,
      g: () => SV
    });
    var tV = PV(43896),
      pV = PV(6217),
      fV = PV(39051);

    function IV() {
      var VV;
      const XV = null === (VV = (0, fV.g)()) || void 0 === VV ? void 0 : VV.api.localId;
      return void 0 === XV || XV === tV.Xc ? null : String(XV)
    }

    function SV(VV) {
      const XV = (0, fV.g)();
      if (null !== XV) return VV(XV);
      let PV = null;
      const tV = (0, pV.w)((() => {
        const XV = (0, fV.g)();
        null !== XV && null === PV && (tV(), PV = VV(XV))
      }));
      return () => {
        var VV;
        tV(), null === (VV = PV) || void 0 === VV || VV()
      }
    }

    function gV(VV, XV, PV) {
      return {
        current: () => {
          const PV = (0, fV.g)();
          return null === PV ? XV : VV(PV)()
        },
        watch: XV => SV((tV => {
          const pV = VV(tV);
          let fV = pV();
          return XV(fV), PV((() => {
            const VV = pV();
            VV !== fV && (fV = VV, XV(VV))
          }))
        }))
      }
    }
  },
  43944: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => jV
    });
    var tV = PV(39051),
      pV = PV(43953),
      fV = PV(43955);

    function IV() {
      var VV, XV;
      return null !== (VV = null === (XV = (0, tV.g)()) || void 0 === XV ? void 0 : XV.itemBridgeSources) && void 0 !== VV ? VV : fV.c
    }

    function SV(VV) {
      return {
        current: () => IV().states[VV].current(),
        watch: XV => (0, pV.g)((PV => {
          const tV = PV.itemBridgeSources.states[VV];
          return XV(tV.current()), tV.watch(XV)
        }))
      }
    }

    function gV(VV) {
      return {
        watch: XV => (0, pV.g)((PV => PV.itemBridgeSources.events[VV].watch(XV)))
      }
    }
    const jV = {
      states: {
        inventory: SV("inventory"),
        hotbar: SV("hotbar"),
        crafting: SV("crafting"),
        heldItemAim: SV("heldItemAim")
      },
      events: {
        hotbarSlotRequested: gV("hotbarSlotRequested"),
        hotbarScrolled: gV("hotbarScrolled"),
        numberKeyPressed: gV("numberKeyPressed"),
        inventoryDropRequested: gV("inventoryDropRequested"),
        chestToggled: gV("chestToggled"),
        chestRefreshed: gV("chestRefreshed"),
        inventorySynced: gV("inventorySynced"),
        enchantingTableOpened: gV("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: VV => IV().commands.selectHotbarSlot(VV),
        removeInventoryItem: VV => IV().commands.removeInventoryItem(VV),
        swapInventorySlots: VV => IV().commands.swapInventorySlots(VV),
        moveInventoryItem: VV => IV().commands.moveInventoryItem(VV),
        quickMoveInventoryItem: VV => IV().commands.quickMoveInventoryItem(VV),
        closeChest: VV => IV().commands.closeChest(VV),
        focusCrafting: VV => IV().commands.focusCrafting(VV),
        craftRecipe: VV => IV().commands.craftRecipe(VV),
        salvageItem: VV => IV().commands.salvageItem(VV),
        enchantItem: VV => IV().commands.enchantItem(VV)
      },
      queries: {
        enchantingOffer: VV => IV().queries.enchantingOffer(VV)
      }
    }
  },
  43955: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV
    });
    var tV = PV(42764),
      pV = PV(39674);

    function fV(VV) {
      return {
        current: () => VV,
        watch: () => () => {}
      }
    }

    function IV() {}
    const SV = Object.freeze([0, 0, 0]),
      gV = {
        states: {
          health: fV({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: fV({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: fV({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: fV({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: fV({}),
          creativeVisibility: fV({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: fV(null),
          heldItemAim: fV({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: fV(!1),
          gliderBoostFuel: fV(0),
          flight: fV({
            canFly: !1,
            flying: !1
          }),
          crafting: fV({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: fV({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: fV({}),
          fullInventory: fV(!1),
          crosshairTarget: fV({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: fV(!0),
          freeCamera: fV({
            allowed: !1,
            movesFly: !1
          }),
          replay: fV(null),
          replayEdits: fV(null),
          replayRecorder: fV(pV.e),
          replayVideoExporting: fV(!1)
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
          selectHotbarSlot: IV,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: IV,
          setInventoryOpen: IV,
          changeIronChestPasskey: IV,
          dragReplayCamera: IV,
          applyTemporaryThirdPerson: IV,
          holdEmoteWheel: IV,
          recordFlyingMiddleText: IV,
          focusCrafting: IV,
          craftRecipe: () => ({
            qS: 0,
            eS: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: IV,
          setShopOpen: IV,
          buyShopItem: IV,
          lobbyManage: IV,
          sendChatMessage: () => !1,
          ignorePlayer: IV,
          reportPlayer: IV,
          reportWorldCodeChat: IV,
          requestDiscordReportKey: IV,
          reportLobbyOrGame: IV,
          playEmote: IV,
          updateMyCosmetic: IV,
          writeOnBoard: IV,
          writeBook: IV,
          writeNameTag: IV,
          setCustomLobbyBlock: IV,
          openIronChest: IV,
          sendCodeCollab: IV,
          clickCodeBlock: IV,
          bindCustomButtonKeys: IV,
          pressCustomButton: IV,
          moveReplayFreecam: IV,
          holdReplayFreecamVertical: IV,
          respawn: IV,
          wakeUp: IV,
          requestLeaderboard: IV,
          completeTask: IV,
          setServerCookie: IV,
          achievementRequest: IV,
          answerUiRequest: IV,
          chooseRewardedAd: IV,
          setCameraZoom: IV,
          setFreeCameraMovesFly: IV,
          setBlockHighlight: IV,
          setCrosshairInteractPrompt: IV,
          setLookSensitivity: IV,
          replayAction: IV,
          setReplayPlaying: IV,
          seekReplay: IV,
          setReplayCameraMode: IV,
          syncReplayCameraMode: IV,
          setReplayCameraKeyframe: IV,
          moveReplayCameraKeyframe: IV,
          deleteReplayCameraKeyframes: IV,
          setReplayPlaybackMark: IV,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: IV,
          exportReplayVideo: IV,
          toggleRecording: IV,
          saveClip: IV,
          setRecorderPrefs: IV,
          setReplayViewerOpen: IV
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => tV.c,
          worldCodeAiGameState: () => tV.f
        },
        lookups: {
          localPos: () => SV,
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
  43899: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => OV,
      g: () => EV,
      i: () => FV,
      m: () => lV,
      n: () => UV
    });
    var tV = PV(42199),
      pV = PV(1379),
      fV = PV(2323),
      IV = PV(2334),
      SV = PV(5095),
      gV = PV(39680),
      jV = PV(1559),
      ZV = PV(39051),
      cV = PV(6255),
      bV = PV(3698),
      kV = PV(43906),
      LV = PV(43915),
      TV = PV(43944);
    let wV = null;

    function nV(VV) {
      const XV = new Map,
        PV = PV => {
          if ("string" !== typeof PV) return;
          let tV = XV.get(PV);
          return void 0 === tV && (tV = VV(PV), void 0 !== tV && XV.set(PV, tV)), tV
        };
      return new Proxy({}, {
        get: (VV, XV) => PV(XV),
        has: (VV, XV) => void 0 !== PV(XV)
      })
    }

    function eV(VV) {
      const XV = (0, SV.d)(VV);
      return void 0 !== XV && (0, SV.e)(XV) === VV
    }

    function sV(VV) {
      var XV;
      const PV = null === (XV = (0, ZV.g)()) || void 0 === XV ? void 0 : XV.tables;
      if (void 0 === PV || !eV(VV)) return;
      const tV = {
          displayName: PV.getDisplayName(VV)
        },
        pV = PV.getItemStat(VV, "description");
      void 0 !== pV && null !== pV && (tV.description = pV);
      const {
        rootName: fV
      } = PV.getMetaInfo(VV);
      fV !== VV && (tV.rootName = fV);
      const IV = PV.getItemStat(VV, "armourReduction");
      return void 0 !== IV && null !== IV && (tV.armourReduction = IV), tV
    }(0, ZV.s)((VV => {
      wV = VV
    }));
    const YV = (0, IV.g)("DisplayName", "Description");

    function UV() {
      return Boolean(fV.c.get("useInventory") && fV.c.get("useFullInventory"))
    }
    let CV = null;
    const lV = {
        inventory: function() {
          const VV = TV.b.states.inventory;
          let XV = null;
          const PV = VV => {
            var PV;
            return null === VV.chest ? VV : ((null === (PV = XV) || void 0 === PV ? void 0 : PV.from) === VV && XV.chestVersion === (0, LV.c)() || (XV = {
              from: VV,
              chestVersion: (0, LV.c)(),
              view: {
                ...VV,
                chest: (0, LV.h)(VV.chest)
              }
            }), XV.view)
          };
          return {
            current: () => PV(VV.current()),
            watch: XV => VV.watch((VV => {
              XV(PV(VV))
            }))
          }
        }(),
        crafting: TV.b.states.crafting,
        stationItems: {
          current() {
            var VV;
            return (null === (VV = CV) || void 0 === VV ? void 0 : VV.namesVersion) !== (0, SV.i)() && (CV = {
              namesVersion: (0, SV.i)(),
              items: {
                enchantable: nV((VV => {
                  const XV = (0, SV.d)(VV);
                  return void 0 !== XV && null !== wV && wV.enchantmentPerksOf(XV).length > 0 || void 0
                })),
                salvageable: nV((VV => !(!eV(VV) || null === (0, gV.e)(VV)) || void 0))
              }
            }), CV.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let VV = null;
          const XV = () => {
            var XV;
            return (null === (XV = VV) || void 0 === XV ? void 0 : XV.namesVersion) !== (0, SV.i)() && (VV = {
              namesVersion: (0, SV.i)(),
              infos: nV(sV)
            }), VV.infos
          };
          return {
            current: XV,
            watch: PV => (0, IV.p)((tV => {
              tV.some(YV) && (VV = null, PV(XV()))
            }))
          }
        }(),
        creativeVisibility: (0, IV.l)((function() {
          const VV = {};
          for (const pV of null !== (XV = null === (PV = wV) || void 0 === PV ? void 0 : PV.creativeItemIds()) && void 0 !== XV ? XV : []) {
            var XV, PV, IV, gV;
            const jV = (0, SV.e)(pV);
            if (void 0 === jV) continue;
            const ZV = null !== (IV = fV.c.get((0, tV.e)(jV, "showInCreativeInven"))) && void 0 !== IV ? IV : null === (gV = wV) || void 0 === gV ? void 0 : gV.showInCreativeInvenOf(pV);
            "boolean" === typeof ZV && (VV[jV] = ZV)
          }
          return {
            publicLobby: (0, pV.G)((0, jV.d)().lobbyName),
            shownInGame: VV
          }
        }), ["connectedGameChanged"], (0, IV.g)("ShowInCreativeInven")),
        fullInventory: (0, IV.l)(UV, [], (0, IV.j)("useInventory", "useFullInventory"))
      },
      EV = {
        inventoryDropRequested: TV.b.events.inventoryDropRequested,
        chestToggled: TV.b.events.chestToggled,
        chestRefreshed: TV.b.events.chestRefreshed,
        inventorySynced: TV.b.events.inventorySynced,
        enchantingTableOpened: TV.b.events.enchantingTableOpened
      },
      OV = {
        removeInventoryItem: TV.b.commands.removeInventoryItem,
        swapInventorySlots: TV.b.commands.swapInventorySlots,
        moveInventoryItem: TV.b.commands.moveInventoryItem,
        quickMoveInventoryItem: TV.b.commands.quickMoveInventoryItem,
        closeChest: TV.b.commands.closeChest,
        setInventoryOpen(VV) {
          (0, cV.i)(bV.u.InventoryOpen, VV ? bV.u.InventoryOpen : 0)
        },
        focusCrafting: TV.b.commands.focusCrafting,
        craftRecipe: TV.b.commands.craftRecipe,
        salvageItem: TV.b.commands.salvageItem,
        enchantItem: TV.b.commands.enchantItem,
        changeIronChestPasskey(VV) {
          var XV;
          let {
            pos: PV,
            fS: tV
          } = VV;
          null === (XV = (0, ZV.g)()) || void 0 === XV || XV.send(kV.e.ChangeIronChestPasskey, (0, kV.m)({
            Rt: PV,
            fS: tV
          }))
        },
        openIronChest(VV) {
          var XV;
          let {
            pos: PV,
            fS: tV
          } = VV;
          null === (XV = (0, ZV.g)()) || void 0 === XV || XV.send(kV.e.OpenIronChest, (0, kV.N)({
            Rt: PV,
            fS: tV
          }))
        }
      },
      FV = {
        enchantingOffer: TV.b.queries.enchantingOffer
      }
  },
  39019: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      f: () => ZV,
      g: () => IV,
      i: () => pV,
      m: () => SV,
      p: () => jV
    });
    class tV extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function pV(VV) {
      return VV instanceof RangeError && /call stack/i.test(VV.message) || VV instanceof Error && "InternalError" === VV.name && /recursion/i.test(VV.message)
    }
    const fV = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function IV(VV) {
      var XV;
      return VV instanceof WebAssembly.RuntimeError || VV instanceof tV || pV(VV) && fV.test(null !== (XV = VV.stack) && void 0 !== XV ? XV : "")
    }

    function SV(VV, XV) {
      if (IV(VV)) throw VV;
      console.error(XV, VV)
    }

    function gV(VV, XV, PV, pV, fV) {
      if (XV % pV !== 0 || XV + PV > VV.byteLength) throw new tV(`${fV}: ${PV} bytes at ${XV}, ${pV}-aligned, outside ${VV.byteLength} bytes of memory`)
    }

    function jV(VV, XV, PV, tV, pV) {
      return 0 === PV ? null : (gV(XV, PV, tV * VV.BYTES_PER_ELEMENT, VV.BYTES_PER_ELEMENT, pV), new VV(XV, PV, tV))
    }

    function ZV(VV, XV, PV, tV, pV) {
      return 0 === XV ? null : (gV(VV, XV, PV, tV, pV), new DataView(VV, XV, PV))
    }
  },
  39051: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV,
      f: () => nV,
      g: () => TV,
      h: () => wV,
      k: () => bV,
      l: () => kV,
      o: () => ZV,
      s: () => cV,
      v: () => LV
    });
    class tV extends Error {
      constructor(VV) {
        super(`the join's code did not load: ${VV instanceof Error?VV.message:String(VV)}`, {
          cause: VV
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === VV || void 0 === VV ? void 0 : VV.request
      }
    }
    let pV = null,
      fV = null,
      IV = null;
    const SV = [];
    let gV = null;

    function jV(VV, XV) {
      try {
        VV(XV)
      } catch (PV) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", PV)
      }
    }

    function ZV() {
      return gV
    }

    function cV(VV) {
      SV.push(VV), null !== gV && jV(VV, gV)
    }

    function bV(VV) {
      return pV ??= Promise.all([PV.e(89), PV.e(119), PV.e(92), PV.e(174), PV.e(95), PV.e(236), PV.e(268), PV.e(118), PV.e(256), PV.e(136), PV.e(259), PV.e(98), PV.e(322), PV.e(235), PV.e(97), PV.e(53), PV.e(186), PV.e(222), PV.e(224), PV.e(295), PV.e(137), PV.e(110), PV.e(73)]).then((() => PV(44947))).then((XV => {
        XV.loadAudio(VV), gV = XV;
        for (const VV of SV) jV(VV, XV);
        return XV
      })).catch((VV => {
        throw pV = null, VV
      })), pV
    }
    async function kV(VV, XV) {
      try {
        const PV = await bV(VV);
        await PV.loadClientGame(XV)
      } catch (PV) {
        throw new tV(PV)
      }
    }

    function LV(VV, XV) {
      fV = {
        running: VV,
        shell: XV
      }
    }

    function TV() {
      return IV
    }
    async function wV(VV) {
      const XV = fV;
      if ((null === XV || void 0 === XV ? void 0 : XV.running) !== VV) throw new Error("the core's session has ended");
      const PV = await bV(XV.shell.audio).catch((VV => {
        throw new tV(VV)
      }));
      if (null !== IV) return IV;
      if (fV !== XV || VV.isStopped) throw new Error("the core stopped while the game code loaded");
      if (IV = PV.startGameHost(VV, XV.shell), null === IV) throw new Error("the core's shared tables didn't read, so the game can't start");
      return IV
    }

    function nV() {
      null !== IV && (null !== gV ? gV.endGameHost(IV) : IV.closeGame()), IV = null, fV = null
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);