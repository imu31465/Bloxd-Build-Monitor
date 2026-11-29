export const id = 255;
export const ids = [255];
export const modules = {
  41400: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      f: () => aX
    });
    const fX = "The world isn't loaded, so no blocks can be seen.",
      aX = "The world isn't loaded, so nothing in it can be seen."
  },
  40719: (XX, RX, CX) => {
    function fX(XX) {
      return !(!XX.lobbyLeaderboardInfo && !XX.lobbyManage)
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  38262: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      e: () => fX
    });
    const fX = 3,
      aX = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38264: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => aX
    });
    let fX = () => null;

    function aX(XX) {
      fX = XX
    }

    function nX(XX, RX) {
      return fX(XX, RX)
    }
  },
  42581: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => NX,
      h: () => TX,
      k: () => QX,
      l: () => eX
    });
    var fX = CX(27),
      aX = CX(42590),
      nX = CX(42566),
      AX = CX(42596),
      oX = CX(42575),
      iX = CX(42601),
      LX = CX(42611);

    function cX(XX) {
      var RX, CX;
      const fX = (0, nX.h)();
      return fX ? null === (RX = (0, aX.b)(fX.api, XX[0], XX[1], XX[2])) || void 0 === RX || null === (CX = RX.persisted) || void 0 === CX ? void 0 : CX.shared : void 0
    }

    function dX(XX) {
      return `${XX[0]},${XX[1]},${XX[2]}`
    }
    const hX = new Map;
    let PX = null,
      GX = 0;

    function NX() {
      return GX
    }

    function eX(XX) {
      const RX = null !== PX && PX.key === dX(XX.pos) ? PX.type : null;
      if (null === RX) return XX;
      let CX = null;
      if ("Iron" === RX) {
        const {
          cachedPasskey: RX,
          ...fX
        } = bX(XX.pos);
        CX = {
          Ni: null !== RX && void 0 !== RX ? RX : [0, 0, 0, 0],
          ...fX
        }
      }
      return {
        ...XX,
        type: RX,
        ironChest: CX
      }
    }

    function bX(XX) {
      const RX = cX(XX),
        CX = null === RX || void 0 === RX ? void 0 : RX.ownerDbId,
        fX = function(XX) {
          var RX;
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cX(XX);
          const fX = dX(XX),
            aX = hX.get(fX);
          return aX ? aX.lastOpened < (null !== (RX = null === CX || void 0 === CX ? void 0 : CX.passkeyLastUpdated) && void 0 !== RX ? RX : 0) ? (hX.delete(fX), null) : [...aX.Ni] : null
        }(XX, RX);
      return void 0 === CX ? {
        cachedPasskey: fX
      } : {
        ownerDbId: CX,
        cachedPasskey: fX
      }
    }(0, LX.n)(AX.e, (XX => {
      const RX = (0, iX.f)(AX.e, XX);
      if (!(0, iX.b)(RX) || RX.Ia) return;
      if (GX++, !RX.Ka || null === RX.Ya) return void(PX = null);
      const CX = dX(RX.Ya);
      PX = {
        key: CX,
        type: RX.la
      }, null !== RX.Da && hX.set(CX, {
        Ni: [...RX.Da],
        lastOpened: Date.now()
      })
    })), (0, LX.h)((() => {
      hX.clear(), PX = null, GX++
    })), (0, LX.l)((() => {
      null !== PX && (PX = null, GX++, fX.j.ed("chestToggleFromServer", !1, !0))
    }));
    const QX = {
        boardEditRequested: {
          watch: XX => (0, fX.m)("EditBoard", (RX => {
            let {
              pos: CX
            } = RX;
            if (null === CX) return void XX(null);
            const fX = (0, nX.h)(),
              aX = (0, nX.t)();
            fX && aX && XX(aX.readBoardToEdit(fX.api, fX.chunks, CX))
          }))
        },
        ironChestOpenRequested: {
          watch: XX => (0, fX.m)("OpenIronChest", (RX => {
            let {
              pos: CX
            } = RX;
            XX(function(XX) {
              return {
                pos: XX,
                ...bX(XX)
              }
            }(CX))
          }))
        }
      },
      TX = {
        writeOnBoard(XX) {
          var RX;
          let {
            pos: CX,
            text: fX,
            ui: aX,
            textSize: AX
          } = XX;
          null === (RX = (0, nX.h)()) || void 0 === RX || RX.send(oX.e.UpdateBoard, (0, oX.W)({
            Qi: CX,
            Ti: fX,
            ui: aX,
            ji: AX
          }))
        },
        writeBook(XX) {
          var RX;
          let {
            pages: CX,
            title: fX,
            published: aX
          } = XX;
          null === (RX = (0, nX.h)()) || void 0 === RX || RX.send(oX.e.UpdateBook, (0, oX._)({
            xc: CX,
            yc: fX,
            kc: aX
          }))
        },
        writeNameTag(XX) {
          var RX;
          null === (RX = (0, nX.h)()) || void 0 === RX || RX.send(oX.e.UpdateNameTag, XX)
        },
        setCustomLobbyBlock(XX) {
          let {
            pos: RX,
            blockName: CX
          } = XX;
          const fX = (0, nX.t)(),
            aX = (0, nX.h)();
          fX && aX && aX.send(oX.e.SetCustomLobbyBlock, (0, oX.I)({
            eo: fX.blockIdOf(CX),
            Go: RX
          }))
        }
      }
  },
  42630: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => iX,
      e: () => AX,
      h: () => oX
    });
    var fX = CX(42555),
      aX = CX(5525),
      nX = CX(42566);

    function AX() {
      var XX;
      const RX = null === (XX = (0, nX.h)()) || void 0 === XX ? void 0 : XX.api.localId;
      return void 0 === RX || RX === fX._c ? null : String(RX)
    }

    function oX(XX) {
      const RX = (0, nX.h)();
      if (null !== RX) return XX(RX);
      let CX = null;
      const fX = (0, aX.s)((() => {
        const RX = (0, nX.h)();
        null !== RX && null === CX && (fX(), CX = XX(RX))
      }));
      return () => {
        var XX;
        fX(), null === (XX = CX) || void 0 === XX || XX()
      }
    }

    function iX(XX, RX, CX) {
      return {
        current: () => {
          const CX = (0, nX.h)();
          return null === CX ? RX : XX(CX)()
        },
        watch: RX => oX((fX => {
          const aX = XX(fX);
          let nX = aX();
          return RX(nX), CX((() => {
            const XX = aX();
            XX !== nX && (nX = XX, RX(XX))
          }))
        }))
      }
    }
  },
  42624: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX
    });
    var fX = CX(42566),
      aX = CX(42630),
      nX = CX(42637);

    function AX() {
      var XX, RX;
      return null !== (XX = null === (RX = (0, fX.h)()) || void 0 === RX ? void 0 : RX.itemBridgeSources) && void 0 !== XX ? XX : nX.e
    }

    function oX(XX) {
      return {
        current: () => AX().states[XX].current(),
        watch: RX => (0, aX.h)((CX => {
          const fX = CX.itemBridgeSources.states[XX];
          return RX(fX.current()), fX.watch(RX)
        }))
      }
    }

    function iX(XX) {
      return {
        watch: RX => (0, aX.h)((CX => CX.itemBridgeSources.events[XX].watch(RX)))
      }
    }
    const LX = {
      states: {
        inventory: oX("inventory"),
        hotbar: oX("hotbar"),
        crafting: oX("crafting"),
        heldItemAim: oX("heldItemAim")
      },
      events: {
        hotbarSlotRequested: iX("hotbarSlotRequested"),
        hotbarScrolled: iX("hotbarScrolled"),
        numberKeyPressed: iX("numberKeyPressed"),
        inventoryDropRequested: iX("inventoryDropRequested"),
        chestToggled: iX("chestToggled"),
        chestRefreshed: iX("chestRefreshed"),
        inventorySynced: iX("inventorySynced"),
        enchantingTableOpened: iX("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: XX => AX().commands.selectHotbarSlot(XX),
        removeInventoryItem: XX => AX().commands.removeInventoryItem(XX),
        swapInventorySlots: XX => AX().commands.swapInventorySlots(XX),
        moveInventoryItem: XX => AX().commands.moveInventoryItem(XX),
        quickMoveInventoryItem: XX => AX().commands.quickMoveInventoryItem(XX),
        closeChest: XX => AX().commands.closeChest(XX),
        focusCrafting: XX => AX().commands.focusCrafting(XX),
        craftRecipe: XX => AX().commands.craftRecipe(XX),
        salvageItem: XX => AX().commands.salvageItem(XX),
        enchantItem: XX => AX().commands.enchantItem(XX)
      },
      queries: {
        enchantingOffer: XX => AX().queries.enchantingOffer(XX)
      }
    }
  },
  42637: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX
    });
    var fX = CX(41400),
      aX = CX(38262);

    function nX(XX) {
      return {
        current: () => XX,
        watch: () => () => {}
      }
    }

    function AX() {}
    const oX = Object.freeze([0, 0, 0]),
      iX = {
        states: {
          health: nX({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: nX({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: nX({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: nX({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: nX({}),
          creativeVisibility: nX({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: nX(null),
          heldItemAim: nX({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: nX(!1),
          gliderBoostFuel: nX(0),
          flight: nX({
            canFly: !1,
            flying: !1
          }),
          crafting: nX({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: nX({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: nX({}),
          fullInventory: nX(!1),
          crosshairTarget: nX({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: nX(!0),
          freeCamera: nX({
            allowed: !1,
            movesFly: !1
          }),
          replay: nX(null),
          replayEdits: nX(null),
          replayRecorder: nX(aX.c),
          replayVideoExporting: nX(!1)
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
          selectHotbarSlot: AX,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: AX,
          setInventoryOpen: AX,
          changeIronChestPasskey: AX,
          dragReplayCamera: AX,
          applyTemporaryThirdPerson: AX,
          holdEmoteWheel: AX,
          recordFlyingMiddleText: AX,
          focusCrafting: AX,
          craftRecipe: () => ({
            Jo: 0,
            Nd: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: AX,
          setShopOpen: AX,
          buyShopItem: AX,
          lobbyManage: AX,
          sendChatMessage: () => !1,
          ignorePlayer: AX,
          reportPlayer: AX,
          reportWorldCodeChat: AX,
          requestDiscordReportKey: AX,
          reportLobbyOrGame: AX,
          playEmote: AX,
          updateMyCosmetic: AX,
          writeOnBoard: AX,
          writeBook: AX,
          writeNameTag: AX,
          setCustomLobbyBlock: AX,
          openIronChest: AX,
          sendCodeCollab: AX,
          clickCodeBlock: AX,
          bindCustomButtonKeys: AX,
          pressCustomButton: AX,
          moveReplayFreecam: AX,
          holdReplayFreecamVertical: AX,
          respawn: AX,
          wakeUp: AX,
          requestLeaderboard: AX,
          completeTask: AX,
          setServerCookie: AX,
          answerUiRequest: AX,
          chooseRewardedAd: AX,
          setCameraZoom: AX,
          setFreeCameraMovesFly: AX,
          setBlockHighlight: AX,
          setCrosshairInteractPrompt: AX,
          setLookSensitivity: AX,
          replayAction: AX,
          setReplayPlaying: AX,
          seekReplay: AX,
          setReplayCameraMode: AX,
          syncReplayCameraMode: AX,
          setReplayCameraKeyframe: AX,
          moveReplayCameraKeyframe: AX,
          deleteReplayCameraKeyframes: AX,
          setReplayPlaybackMark: AX,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: AX,
          exportReplayVideo: AX,
          toggleRecording: AX,
          saveClip: AX,
          setRecorderPrefs: AX,
          setReplayViewerOpen: AX
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => fX.c,
          worldCodeAiGameState: () => fX.f
        },
        lookups: {
          localPos: () => oX,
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
  42561: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => ZX,
      g: () => WX,
      k: () => JX,
      l: () => zX,
      m: () => jX
    });
    var fX = CX(40894),
      aX = CX(1314),
      nX = CX(2165),
      AX = CX(2183),
      oX = CX(4511),
      iX = CX(38264),
      LX = CX(1459),
      cX = CX(42566),
      dX = CX(5555),
      hX = CX(3440),
      PX = CX(42575),
      GX = CX(42581),
      NX = CX(42624);
    let eX = null;

    function bX(XX) {
      const RX = new Map,
        CX = CX => {
          if ("string" !== typeof CX) return;
          let fX = RX.get(CX);
          return void 0 === fX && (fX = XX(CX), void 0 !== fX && RX.set(CX, fX)), fX
        };
      return new Proxy({}, {
        get: (XX, RX) => CX(RX),
        has: (XX, RX) => void 0 !== CX(RX)
      })
    }

    function QX(XX) {
      const RX = (0, oX.e)(XX);
      return void 0 !== RX && (0, oX.h)(RX) === XX
    }

    function TX(XX) {
      var RX;
      const CX = null === (RX = (0, cX.h)()) || void 0 === RX ? void 0 : RX.tables;
      if (void 0 === CX || !QX(XX)) return;
      const fX = {
          displayName: CX.getDisplayName(XX)
        },
        aX = CX.getItemStat(XX, "description");
      void 0 !== aX && null !== aX && (fX.description = aX);
      const {
        rootName: nX
      } = CX.getMetaInfo(XX);
      nX !== XX && (fX.rootName = nX);
      const AX = CX.getItemStat(XX, "armourReduction");
      return void 0 !== AX && null !== AX && (fX.armourReduction = AX), fX
    }(0, cX.u)((XX => {
      eX = XX
    }));
    const uX = (0, AX.l)("DisplayName", "Description");

    function jX() {
      return Boolean(nX.d.get("useInventory") && nX.d.get("useFullInventory"))
    }
    let SX = null;
    const zX = {
        inventory: function() {
          const XX = NX.d.states.inventory;
          let RX = null;
          const CX = XX => {
            var CX;
            return null === XX.chest ? XX : ((null === (CX = RX) || void 0 === CX ? void 0 : CX.from) === XX && RX.chestVersion === (0, GX.d)() || (RX = {
              from: XX,
              chestVersion: (0, GX.d)(),
              view: {
                ...XX,
                chest: (0, GX.l)(XX.chest)
              }
            }), RX.view)
          };
          return {
            current: () => CX(XX.current()),
            watch: RX => XX.watch((XX => {
              RX(CX(XX))
            }))
          }
        }(),
        crafting: NX.d.states.crafting,
        stationItems: {
          current() {
            var XX;
            return (null === (XX = SX) || void 0 === XX ? void 0 : XX.namesVersion) !== (0, oX.l)() && (SX = {
              namesVersion: (0, oX.l)(),
              items: {
                enchantable: bX((XX => {
                  const RX = (0, oX.e)(XX);
                  return void 0 !== RX && null !== eX && eX.enchantmentPerksOf(RX).length > 0 || void 0
                })),
                salvageable: bX((XX => !(!QX(XX) || null === (0, iX.e)(XX)) || void 0))
              }
            }), SX.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let XX = null;
          const RX = () => {
            var RX;
            return (null === (RX = XX) || void 0 === RX ? void 0 : RX.namesVersion) !== (0, oX.l)() && (XX = {
              namesVersion: (0, oX.l)(),
              infos: bX(TX)
            }), XX.infos
          };
          return {
            current: RX,
            watch: CX => (0, AX.u)((fX => {
              fX.some(uX) && (XX = null, CX(RX()))
            }))
          }
        }(),
        creativeVisibility: (0, AX.n)((function() {
          const XX = {};
          for (const aX of null !== (RX = null === (CX = eX) || void 0 === CX ? void 0 : CX.creativeItemIds()) && void 0 !== RX ? RX : []) {
            var RX, CX, AX, iX;
            const LX = (0, oX.h)(aX);
            if (void 0 === LX) continue;
            const cX = null !== (AX = nX.d.get((0, fX.g)(LX, "showInCreativeInven"))) && void 0 !== AX ? AX : null === (iX = eX) || void 0 === iX ? void 0 : iX.showInCreativeInvenOf(aX);
            "boolean" === typeof cX && (XX[LX] = cX)
          }
          return {
            publicLobby: (0, aX.E)((0, LX.b)().lobbyName),
            shownInGame: XX
          }
        }), ["connectedGameChanged"], (0, AX.l)("ShowInCreativeInven")),
        fullInventory: (0, AX.n)(jX, [], (0, AX.m)("useInventory", "useFullInventory"))
      },
      WX = {
        inventoryDropRequested: NX.d.events.inventoryDropRequested,
        chestToggled: NX.d.events.chestToggled,
        chestRefreshed: NX.d.events.chestRefreshed,
        inventorySynced: NX.d.events.inventorySynced,
        enchantingTableOpened: NX.d.events.enchantingTableOpened
      },
      ZX = {
        removeInventoryItem: NX.d.commands.removeInventoryItem,
        swapInventorySlots: NX.d.commands.swapInventorySlots,
        moveInventoryItem: NX.d.commands.moveInventoryItem,
        quickMoveInventoryItem: NX.d.commands.quickMoveInventoryItem,
        closeChest: NX.d.commands.closeChest,
        setInventoryOpen(XX) {
          (0, dX.l)(hX.v.InventoryOpen, XX ? hX.v.InventoryOpen : 0)
        },
        focusCrafting: NX.d.commands.focusCrafting,
        craftRecipe: NX.d.commands.craftRecipe,
        salvageItem: NX.d.commands.salvageItem,
        enchantItem: NX.d.commands.enchantItem,
        changeIronChestPasskey(XX) {
          var RX;
          let {
            pos: CX,
            Ni: fX
          } = XX;
          null === (RX = (0, cX.h)()) || void 0 === RX || RX.send(PX.e.ChangeIronChestPasskey, (0, PX.i)({
            Ya: CX,
            Ni: fX
          }))
        },
        openIronChest(XX) {
          var RX;
          let {
            pos: CX,
            Ni: fX
          } = XX;
          null === (RX = (0, cX.h)()) || void 0 === RX || RX.send(PX.e.OpenIronChest, (0, PX.C)({
            Ya: CX,
            Ni: fX
          }))
        }
      },
      JX = {
        enchantingOffer: NX.d.queries.enchantingOffer
      }
  },
  42615: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX,
      d: () => cX,
      f: () => AX,
      h: () => aX,
      i: () => oX,
      k: () => LX
    });
    class fX extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function aX(XX) {
      return XX instanceof RangeError && /call stack/i.test(XX.message) || XX instanceof Error && "InternalError" === XX.name && /recursion/i.test(XX.message)
    }
    const nX = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function AX(XX) {
      var RX;
      return XX instanceof WebAssembly.RuntimeError || XX instanceof fX || aX(XX) && nX.test(null !== (RX = XX.stack) && void 0 !== RX ? RX : "")
    }

    function oX(XX, RX) {
      if (AX(XX)) throw XX;
      console.error(RX, XX)
    }

    function iX(XX, RX, CX, aX, nX) {
      if (RX % aX !== 0 || RX + CX > XX.byteLength) throw new fX(`${nX}: ${CX} bytes at ${RX}, ${aX}-aligned, outside ${XX.byteLength} bytes of memory`)
    }

    function LX(XX, RX, CX, fX, aX) {
      return 0 === CX ? null : (iX(RX, CX, fX * XX.BYTES_PER_ELEMENT, XX.BYTES_PER_ELEMENT, aX), new XX(RX, CX, fX))
    }

    function cX(XX, RX, CX, fX, aX) {
      return 0 === RX ? null : (iX(XX, RX, CX, fX, aX), new DataView(XX, RX, CX))
    }
  },
  42566: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      g: () => bX,
      h: () => NX,
      l: () => eX,
      p: () => hX,
      s: () => PX,
      t: () => cX,
      u: () => dX,
      y: () => GX
    });
    class fX extends Error {
      constructor(XX) {
        super(`the join's code did not load: ${XX instanceof Error?XX.message:String(XX)}`, {
          cause: XX
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === XX || void 0 === XX ? void 0 : XX.request
      }
    }
    let aX = null,
      nX = null,
      AX = null;
    const oX = [];
    let iX = null;

    function LX(XX, RX) {
      try {
        XX(RX)
      } catch (CX) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", CX)
      }
    }

    function cX() {
      return iX
    }

    function dX(XX) {
      oX.push(XX), null !== iX && LX(XX, iX)
    }

    function hX(XX) {
      return aX ??= Promise.all([CX.e(85), CX.e(113), CX.e(88), CX.e(177), CX.e(91), CX.e(225), CX.e(253), CX.e(112), CX.e(142), CX.e(246), CX.e(245), CX.e(307), CX.e(244), CX.e(223), CX.e(50), CX.e(224), CX.e(127), CX.e(214), CX.e(281), CX.e(143), CX.e(103), CX.e(69)]).then((() => CX(54975))).then((RX => {
        RX.loadAudio(XX), iX = RX;
        for (const XX of oX) LX(XX, RX);
        return RX
      })).catch((XX => {
        throw aX = null, XX
      })), aX
    }
    async function PX(XX, RX) {
      try {
        const CX = await hX(XX);
        await CX.loadClientGame(RX)
      } catch (CX) {
        throw new fX(CX)
      }
    }

    function GX(XX, RX) {
      nX = {
        running: XX,
        shell: RX
      }
    }

    function NX() {
      return AX
    }
    async function eX(XX) {
      const RX = nX;
      if ((null === RX || void 0 === RX ? void 0 : RX.running) !== XX) throw new Error("the core's session has ended");
      const CX = await hX(RX.shell.audio).catch((XX => {
        throw new fX(XX)
      }));
      if (null !== AX) return AX;
      if (nX !== RX || XX.isStopped) throw new Error("the core stopped while the game code loaded");
      if (AX = CX.startGameHost(XX, RX.shell), null === AX) throw new Error("the core's shared tables didn't read, so the game can't start");
      return AX
    }

    function bX() {
      null !== AX && (null !== iX ? iX.endGameHost(AX) : AX.closeGame()), AX = null, nX = null
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);