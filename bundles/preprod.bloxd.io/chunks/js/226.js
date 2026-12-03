export const id = 226;
export const ids = [226];
export const modules = {
  43050: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      g: () => QI
    });
    const WI = "The world isn't loaded, so no blocks can be seen.",
      QI = "The world isn't loaded, so nothing in it can be seen."
  },
  42313: (II, RI, sI) => {
    function WI(II) {
      return !(!II.lobbyLeaderboardInfo && !II.lobbyManage)
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  39915: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      f: () => WI
    });
    const WI = 3,
      QI = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39923: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      g: () => QI
    });
    let WI = () => null;

    function QI(II) {
      WI = II
    }

    function TI(II, RI) {
      return WI(II, RI)
    }
  },
  44219: (II, RI, sI) => {
    sI.d(RI, {
      d: () => qI,
      e: () => kI,
      h: () => EI,
      j: () => XI
    });
    var WI = sI(35),
      QI = sI(44225),
      TI = sI(39247),
      eI = sI(44234),
      gI = sI(44210),
      MI = sI(44239),
      OI = sI(44254);

    function lI(II) {
      var RI, sI;
      const WI = (0, TI.k)();
      return WI ? null === (RI = (0, QI.c)(WI.api, II[0], II[1], II[2])) || void 0 === RI || null === (sI = RI.persisted) || void 0 === sI ? void 0 : sI.shared : void 0
    }

    function AI(II) {
      return `${II[0]},${II[1]},${II[2]}`
    }
    const cI = new Map;
    let zI = null,
      JI = 0;

    function qI() {
      return JI
    }

    function XI(II) {
      const RI = null !== zI && zI.key === AI(II.pos) ? zI.type : null;
      if (null === RI) return II;
      let sI = null;
      if ("Iron" === RI) {
        const {
          cachedPasskey: RI,
          ...WI
        } = wI(II.pos);
        sI = {
          GM: null !== RI && void 0 !== RI ? RI : [0, 0, 0, 0],
          ...WI
        }
      }
      return {
        ...II,
        type: RI,
        ironChest: sI
      }
    }

    function wI(II) {
      const RI = lI(II),
        sI = null === RI || void 0 === RI ? void 0 : RI.ownerDbId,
        WI = function(II) {
          var RI;
          let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lI(II);
          const WI = AI(II),
            QI = cI.get(WI);
          return QI ? QI.lastOpened < (null !== (RI = null === sI || void 0 === sI ? void 0 : sI.passkeyLastUpdated) && void 0 !== RI ? RI : 0) ? (cI.delete(WI), null) : [...QI.GM] : null
        }(II, RI);
      return void 0 === sI ? {
        cachedPasskey: WI
      } : {
        ownerDbId: sI,
        cachedPasskey: WI
      }
    }(0, OI.j)(eI.b, (II => {
      const RI = (0, MI.d)(eI.b, II);
      if (!(0, MI.b)(RI) || RI.jT) return;
      if (JI++, !RI.pT || null === RI.rT) return void(zI = null);
      const sI = AI(RI.rT);
      zI = {
        key: sI,
        type: RI.KT
      }, null !== RI.dT && cI.set(sI, {
        GM: [...RI.dT],
        lastOpened: Date.now()
      })
    })), (0, OI.f)((() => {
      cI.clear(), zI = null, JI++
    })), (0, OI.h)((() => {
      null !== zI && (zI = null, JI++, WI.m.QA("chestToggleFromServer", !1, !0))
    }));
    const EI = {
        boardEditRequested: {
          watch: II => (0, WI.o)("EditBoard", (RI => {
            let {
              pos: sI
            } = RI;
            if (null === sI) return void II(null);
            const WI = (0, TI.k)(),
              QI = (0, TI.s)();
            WI && QI && II(QI.readBoardToEdit(WI.api, WI.chunks, sI))
          }))
        },
        ironChestOpenRequested: {
          watch: II => (0, WI.o)("OpenIronChest", (RI => {
            let {
              pos: sI
            } = RI;
            II(function(II) {
              return {
                pos: II,
                ...wI(II)
              }
            }(sI))
          }))
        }
      },
      kI = {
        writeOnBoard(II) {
          var RI;
          let {
            pos: sI,
            text: WI,
            Fe: QI,
            textSize: eI
          } = II;
          null === (RI = (0, TI.k)()) || void 0 === RI || RI.send(gI.d.UpdateBoard, (0, gI.ab)({
            Le: sI,
            Ce: WI,
            Fe: QI,
            ie: eI
          }))
        },
        writeBook(II) {
          var RI;
          let {
            pages: sI,
            title: WI,
            published: QI
          } = II;
          null === (RI = (0, TI.k)()) || void 0 === RI || RI.send(gI.d.UpdateBook, (0, gI.bb)({
            SO: sI,
            HO: WI,
            pO: QI
          }))
        },
        writeNameTag(II) {
          var RI;
          null === (RI = (0, TI.k)()) || void 0 === RI || RI.send(gI.d.UpdateNameTag, II)
        },
        setCustomLobbyBlock(II) {
          let {
            pos: RI,
            blockName: sI
          } = II;
          const WI = (0, TI.s)(),
            QI = (0, TI.k)();
          WI && QI && QI.send(gI.d.SetCustomLobbyBlock, (0, gI.Q)({
            Hl: WI.blockIdOf(sI),
            Sl: RI
          }))
        }
      }
  },
  44267: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI,
      g: () => eI,
      k: () => gI
    });
    var WI = sI(44198),
      QI = sI(6431),
      TI = sI(39247);

    function eI() {
      var II;
      const RI = null === (II = (0, TI.k)()) || void 0 === II ? void 0 : II.api.localId;
      return void 0 === RI || RI === WI.Ec ? null : String(RI)
    }

    function gI(II) {
      const RI = (0, TI.k)();
      if (null !== RI) return II(RI);
      let sI = null;
      const WI = (0, QI.r)((() => {
        const RI = (0, TI.k)();
        null !== RI && null === sI && (WI(), sI = II(RI))
      }));
      return () => {
        var II;
        WI(), null === (II = sI) || void 0 === II || II()
      }
    }

    function MI(II, RI, sI) {
      return {
        current: () => {
          const sI = (0, TI.k)();
          return null === sI ? RI : II(sI)()
        },
        watch: RI => gI((WI => {
          const QI = II(WI);
          let TI = QI();
          return RI(TI), sI((() => {
            const II = QI();
            II !== TI && (TI = II, RI(II))
          }))
        }))
      }
    }
  },
  44258: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI
    });
    var WI = sI(39247),
      QI = sI(44267),
      TI = sI(44271);

    function eI() {
      var II, RI;
      return null !== (II = null === (RI = (0, WI.k)()) || void 0 === RI ? void 0 : RI.itemBridgeSources) && void 0 !== II ? II : TI.c
    }

    function gI(II) {
      return {
        current: () => eI().states[II].current(),
        watch: RI => (0, QI.k)((sI => {
          const WI = sI.itemBridgeSources.states[II];
          return RI(WI.current()), WI.watch(RI)
        }))
      }
    }

    function MI(II) {
      return {
        watch: RI => (0, QI.k)((sI => sI.itemBridgeSources.events[II].watch(RI)))
      }
    }
    const OI = {
      states: {
        inventory: gI("inventory"),
        hotbar: gI("hotbar"),
        crafting: gI("crafting"),
        heldItemAim: gI("heldItemAim")
      },
      events: {
        hotbarSlotRequested: MI("hotbarSlotRequested"),
        hotbarScrolled: MI("hotbarScrolled"),
        numberKeyPressed: MI("numberKeyPressed"),
        inventoryDropRequested: MI("inventoryDropRequested"),
        chestToggled: MI("chestToggled"),
        chestRefreshed: MI("chestRefreshed"),
        inventorySynced: MI("inventorySynced"),
        enchantingTableOpened: MI("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: II => eI().commands.selectHotbarSlot(II),
        removeInventoryItem: II => eI().commands.removeInventoryItem(II),
        swapInventorySlots: II => eI().commands.swapInventorySlots(II),
        moveInventoryItem: II => eI().commands.moveInventoryItem(II),
        quickMoveInventoryItem: II => eI().commands.quickMoveInventoryItem(II),
        closeChest: II => eI().commands.closeChest(II),
        focusCrafting: II => eI().commands.focusCrafting(II),
        craftRecipe: II => eI().commands.craftRecipe(II),
        salvageItem: II => eI().commands.salvageItem(II),
        enchantItem: II => eI().commands.enchantItem(II)
      },
      queries: {
        enchantingOffer: II => eI().queries.enchantingOffer(II)
      }
    }
  },
  44271: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI
    });
    var WI = sI(43050),
      QI = sI(39915);

    function TI(II) {
      return {
        current: () => II,
        watch: () => () => {}
      }
    }

    function eI() {}
    const gI = Object.freeze([0, 0, 0]),
      MI = {
        states: {
          health: TI({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: TI({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: TI({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: TI({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: TI({}),
          creativeVisibility: TI({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: TI(null),
          heldItemAim: TI({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: TI(!1),
          gliderBoostFuel: TI(0),
          flight: TI({
            canFly: !1,
            flying: !1
          }),
          crafting: TI({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: TI({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: TI({}),
          fullInventory: TI(!1),
          crosshairTarget: TI({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: TI(!0),
          freeCamera: TI({
            allowed: !1,
            movesFly: !1
          }),
          replay: TI(null),
          replayEdits: TI(null),
          replayRecorder: TI(QI.b),
          replayVideoExporting: TI(!1)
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
          selectHotbarSlot: eI,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: eI,
          setInventoryOpen: eI,
          changeIronChestPasskey: eI,
          dragReplayCamera: eI,
          applyTemporaryThirdPerson: eI,
          holdEmoteWheel: eI,
          recordFlyingMiddleText: eI,
          focusCrafting: eI,
          craftRecipe: () => ({
            AO: 0,
            Kl: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: eI,
          setShopOpen: eI,
          buyShopItem: eI,
          lobbyManage: eI,
          sendChatMessage: () => !1,
          ignorePlayer: eI,
          reportPlayer: eI,
          reportWorldCodeChat: eI,
          requestDiscordReportKey: eI,
          reportLobbyOrGame: eI,
          playEmote: eI,
          updateMyCosmetic: eI,
          writeOnBoard: eI,
          writeBook: eI,
          writeNameTag: eI,
          setCustomLobbyBlock: eI,
          openIronChest: eI,
          sendCodeCollab: eI,
          clickCodeBlock: eI,
          bindCustomButtonKeys: eI,
          pressCustomButton: eI,
          moveReplayFreecam: eI,
          holdReplayFreecamVertical: eI,
          respawn: eI,
          wakeUp: eI,
          requestLeaderboard: eI,
          completeTask: eI,
          setServerCookie: eI,
          achievementRequest: eI,
          answerUiRequest: eI,
          chooseRewardedAd: eI,
          setCameraZoom: eI,
          setFreeCameraMovesFly: eI,
          setBlockHighlight: eI,
          setCrosshairInteractPrompt: eI,
          setLookSensitivity: eI,
          replayAction: eI,
          setReplayPlaying: eI,
          seekReplay: eI,
          setReplayCameraMode: eI,
          syncReplayCameraMode: eI,
          setReplayCameraKeyframe: eI,
          moveReplayCameraKeyframe: eI,
          deleteReplayCameraKeyframes: eI,
          setReplayPlaybackMark: eI,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: eI,
          exportReplayVideo: eI,
          toggleRecording: eI,
          saveClip: eI,
          setRecorderPrefs: eI,
          setReplayViewerOpen: eI
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => WI.c,
          worldCodeAiGameState: () => WI.g
        },
        lookups: {
          localPos: () => gI,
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
  44202: (II, RI, sI) => {
    sI.d(RI, {
      c: () => vI,
      d: () => pI,
      e: () => KI,
      g: () => HI,
      k: () => xI
    });
    var WI = sI(42474),
      QI = sI(1498),
      TI = sI(2473),
      eI = sI(2477),
      gI = sI(5214),
      MI = sI(39923),
      OI = sI(1686),
      lI = sI(39247),
      AI = sI(6466),
      cI = sI(3823),
      zI = sI(44210),
      JI = sI(44219),
      qI = sI(44258);
    let XI = null;

    function wI(II) {
      const RI = new Map,
        sI = sI => {
          if ("string" !== typeof sI) return;
          let WI = RI.get(sI);
          return void 0 === WI && (WI = II(sI), void 0 !== WI && RI.set(sI, WI)), WI
        };
      return new Proxy({}, {
        get: (II, RI) => sI(RI),
        has: (II, RI) => void 0 !== sI(RI)
      })
    }

    function EI(II) {
      const RI = (0, gI.d)(II);
      return void 0 !== RI && (0, gI.f)(RI) === II
    }

    function kI(II) {
      var RI;
      const sI = null === (RI = (0, lI.k)()) || void 0 === RI ? void 0 : RI.tables;
      if (void 0 === sI || !EI(II)) return;
      const WI = {
          displayName: sI.getDisplayName(II)
        },
        QI = sI.getItemStat(II, "description");
      void 0 !== QI && null !== QI && (WI.description = QI);
      const {
        rootName: TI
      } = sI.getMetaInfo(II);
      TI !== II && (WI.rootName = TI);
      const eI = sI.getItemStat(II, "armourReduction");
      return void 0 !== eI && null !== eI && (WI.armourReduction = eI), WI
    }(0, lI.w)((II => {
      XI = II
    }));
    const bI = (0, eI.m)("DisplayName", "Description");

    function xI() {
      return Boolean(TI.c.get("useInventory") && TI.c.get("useFullInventory"))
    }
    let SI = null;
    const HI = {
        inventory: function() {
          const II = qI.c.states.inventory;
          let RI = null;
          const sI = II => {
            var sI;
            return null === II.chest ? II : ((null === (sI = RI) || void 0 === sI ? void 0 : sI.from) === II && RI.chestVersion === (0, JI.d)() || (RI = {
              from: II,
              chestVersion: (0, JI.d)(),
              view: {
                ...II,
                chest: (0, JI.j)(II.chest)
              }
            }), RI.view)
          };
          return {
            current: () => sI(II.current()),
            watch: RI => II.watch((II => {
              RI(sI(II))
            }))
          }
        }(),
        crafting: qI.c.states.crafting,
        stationItems: {
          current() {
            var II;
            return (null === (II = SI) || void 0 === II ? void 0 : II.namesVersion) !== (0, gI.h)() && (SI = {
              namesVersion: (0, gI.h)(),
              items: {
                enchantable: wI((II => {
                  const RI = (0, gI.d)(II);
                  return void 0 !== RI && null !== XI && XI.enchantmentPerksOf(RI).length > 0 || void 0
                })),
                salvageable: wI((II => !(!EI(II) || null === (0, MI.c)(II)) || void 0))
              }
            }), SI.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let II = null;
          const RI = () => {
            var RI;
            return (null === (RI = II) || void 0 === RI ? void 0 : RI.namesVersion) !== (0, gI.h)() && (II = {
              namesVersion: (0, gI.h)(),
              infos: wI(kI)
            }), II.infos
          };
          return {
            current: RI,
            watch: sI => (0, eI.u)((WI => {
              WI.some(bI) && (II = null, sI(RI()))
            }))
          }
        }(),
        creativeVisibility: (0, eI.r)((function() {
          const II = {};
          for (const QI of null !== (RI = null === (sI = XI) || void 0 === sI ? void 0 : sI.creativeItemIds()) && void 0 !== RI ? RI : []) {
            var RI, sI, eI, MI;
            const OI = (0, gI.f)(QI);
            if (void 0 === OI) continue;
            const lI = null !== (eI = TI.c.get((0, WI.d)(OI, "showInCreativeInven"))) && void 0 !== eI ? eI : null === (MI = XI) || void 0 === MI ? void 0 : MI.showInCreativeInvenOf(QI);
            "boolean" === typeof lI && (II[OI] = lI)
          }
          return {
            publicLobby: (0, QI.L)((0, OI.b)().lobbyName),
            shownInGame: II
          }
        }), ["connectedGameChanged"], (0, eI.m)("ShowInCreativeInven")),
        fullInventory: (0, eI.r)(xI, [], (0, eI.o)("useInventory", "useFullInventory"))
      },
      pI = {
        inventoryDropRequested: qI.c.events.inventoryDropRequested,
        chestToggled: qI.c.events.chestToggled,
        chestRefreshed: qI.c.events.chestRefreshed,
        inventorySynced: qI.c.events.inventorySynced,
        enchantingTableOpened: qI.c.events.enchantingTableOpened
      },
      vI = {
        removeInventoryItem: qI.c.commands.removeInventoryItem,
        swapInventorySlots: qI.c.commands.swapInventorySlots,
        moveInventoryItem: qI.c.commands.moveInventoryItem,
        quickMoveInventoryItem: qI.c.commands.quickMoveInventoryItem,
        closeChest: qI.c.commands.closeChest,
        setInventoryOpen(II) {
          (0, AI.h)(cI.x.InventoryOpen, II ? cI.x.InventoryOpen : 0)
        },
        focusCrafting: qI.c.commands.focusCrafting,
        craftRecipe: qI.c.commands.craftRecipe,
        salvageItem: qI.c.commands.salvageItem,
        enchantItem: qI.c.commands.enchantItem,
        changeIronChestPasskey(II) {
          var RI;
          let {
            pos: sI,
            GM: WI
          } = II;
          null === (RI = (0, lI.k)()) || void 0 === RI || RI.send(zI.d.ChangeIronChestPasskey, (0, zI.m)({
            rT: sI,
            GM: WI
          }))
        },
        openIronChest(II) {
          var RI;
          let {
            pos: sI,
            GM: WI
          } = II;
          null === (RI = (0, lI.k)()) || void 0 === RI || RI.send(zI.d.OpenIronChest, (0, zI.L)({
            rT: sI,
            GM: WI
          }))
        }
      },
      KI = {
        enchantingOffer: qI.c.queries.enchantingOffer
      }
  },
  44225: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI,
      d: () => MI,
      e: () => gI
    });
    var WI = sI(1541),
      QI = sI(44198);
    const TI = new TextDecoder,
      eI = new TextEncoder;

    function gI(II, RI) {
      const sI = II.queries.entityName(RI);
      if (sI === QI.qc) return;
      const eI = II.memoryData(II.scratch(), 4 + sI, 4, "entity_name's answer");
      if (!eI) return;
      const gI = eI.getUint32(0, !0),
        MI = TI.decode(new Uint8Array(eI.buffer, eI.byteOffset + 4, sI));
      return (0, WI.b)(MI, !1, gI === QI.Ed ? null : gI)
    }

    function MI(II, RI, sI) {
      const WI = eI.encode(sI);
      if (WI.length > QI.pb) return !1;
      const TI = II.memoryView(Uint8Array, II.scratch(), WI.length, "has_effect's name");
      return !!TI && (TI.set(WI), 1 === II.queries.hasEffect(RI, WI.length))
    }

    function OI(II, RI, sI, WI) {
      const eI = II.queries.blockData(RI, sI, WI);
      if (eI === QI.qc) return;
      const gI = II.memoryView(Uint8Array, II.scratch(), eI, "block_data's answer");
      return gI ? JSON.parse(TI.decode(gI)) : void 0
    }
  },
  39222: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI,
      f: () => lI,
      j: () => eI,
      n: () => QI,
      q: () => gI,
      u: () => OI
    });
    class WI extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function QI(II) {
      return II instanceof RangeError && /call stack/i.test(II.message) || II instanceof Error && "InternalError" === II.name && /recursion/i.test(II.message)
    }
    const TI = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function eI(II) {
      var RI;
      return II instanceof WebAssembly.RuntimeError || II instanceof WI || QI(II) && TI.test(null !== (RI = II.stack) && void 0 !== RI ? RI : "")
    }

    function gI(II, RI) {
      if (eI(II)) throw II;
      console.error(RI, II)
    }

    function MI(II, RI, sI, QI, TI) {
      if (RI % QI !== 0 || RI + sI > II.byteLength) throw new WI(`${TI}: ${sI} bytes at ${RI}, ${QI}-aligned, outside ${II.byteLength} bytes of memory`)
    }

    function OI(II, RI, sI, WI, QI) {
      return 0 === sI ? null : (MI(RI, sI, WI * II.BYTES_PER_ELEMENT, II.BYTES_PER_ELEMENT, QI), new II(RI, sI, WI))
    }

    function lI(II, RI, sI, WI, QI) {
      return 0 === RI ? null : (MI(II, RI, sI, WI, QI), new DataView(II, RI, sI))
    }
  },
  39247: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      g: () => wI,
      k: () => qI,
      l: () => XI,
      m: () => cI,
      o: () => zI,
      s: () => lI,
      w: () => AI,
      z: () => JI
    });
    class WI extends Error {
      constructor(II) {
        super(`the join's code did not load: ${II instanceof Error?II.message:String(II)}`, {
          cause: II
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === II || void 0 === II ? void 0 : II.request
      }
    }
    let QI = null,
      TI = null,
      eI = null;
    const gI = [];
    let MI = null;

    function OI(II, RI) {
      try {
        II(RI)
      } catch (sI) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", sI)
      }
    }

    function lI() {
      return MI
    }

    function AI(II) {
      gI.push(II), null !== MI && OI(II, MI)
    }

    function cI(II) {
      return QI ??= Promise.all([sI.e(92), sI.e(123), sI.e(95), sI.e(176), sI.e(99), sI.e(242), sI.e(281), sI.e(122), sI.e(266), sI.e(140), sI.e(269), sI.e(102), sI.e(334), sI.e(241), sI.e(335), sI.e(101), sI.e(55), sI.e(191), sI.e(229), sI.e(114), sI.e(141), sI.e(307), sI.e(76)]).then((() => sI(45500))).then((RI => {
        RI.loadAudio(II), MI = RI;
        for (const II of gI) OI(II, RI);
        return RI
      })).catch((II => {
        throw QI = null, II
      })), QI
    }
    async function zI(II, RI) {
      try {
        const sI = await cI(II);
        await sI.loadClientGame(RI)
      } catch (sI) {
        throw new WI(sI)
      }
    }

    function JI(II, RI) {
      TI = {
        running: II,
        shell: RI
      }
    }

    function qI() {
      return eI
    }
    async function XI(II) {
      const RI = TI;
      if ((null === RI || void 0 === RI ? void 0 : RI.running) !== II) throw new Error("the core's session has ended");
      const sI = await cI(RI.shell.audio).catch((II => {
        throw new WI(II)
      }));
      if (null !== eI) return eI;
      if (TI !== RI || II.isStopped) throw new Error("the core stopped while the game code loaded");
      if (eI = sI.startGameHost(II, RI.shell), null === eI) throw new Error("the core's shared tables didn't read, so the game can't start");
      return eI
    }

    function wI() {
      null !== eI && (null !== MI ? MI.endGameHost(eI) : eI.closeGame()), eI = null, TI = null
    }
  },
  44210: (II, RI, sI) => {
    sI.d(RI, {
      $: () => iI,
      C: () => FI,
      F: () => rI,
      I: () => vI,
      K: () => HI,
      L: () => jI,
      M: () => bI,
      N: () => xI,
      Q: () => XI,
      U: () => KI,
      Y: () => ZI,
      Z: () => JI,
      ab: () => EI,
      bb: () => wI,
      cb: () => kI,
      d: () => QI,
      eb: () => SI,
      h: () => CI,
      i: () => LI,
      m: () => nI,
      q: () => zI,
      u: () => qI,
      w: () => dI,
      y: () => pI
    });
    var WI = sI(3403);
    const QI = {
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

    function TI(II, RI) {
      return !ArrayBuffer.isView(II) || II instanceof DataView ? Array.isArray(II) ? II.map((II => RI(II))) : II : Array.from(II, (II => RI(II)))
    }

    function eI(II) {
      if ("string" !== typeof II) return II;
      for (let RI = 0; RI < II.length; RI++) {
        const sI = II.charCodeAt(RI);
        if (sI >= 55296 && sI <= 57343) return MI.decode(gI.encode(II))
      }
      return II
    }
    const gI = new TextEncoder,
      MI = new TextDecoder;

    function OI(II) {
      return II
    }
    let lI;

    function AI(II) {
      return null === II || "object" !== typeof II ? II : [eI(II.policy), eI(II.fM)]
    }

    function cI(II) {
      return null === II || "object" !== typeof II ? II : [TI(II.rT, OI), TI(II.GM, OI)]
    }

    function zI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [eI(RI.BM), eI(RI.tM)];
      var RI
    }

    function JI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [RI.id, RI.QO];
      var RI
    }

    function qI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [RI.zR, eI(RI.JR), RI.qR, eI(RI.ER), RI.HR, RI.pR, RI.CO, eI(RI.FO), eI(RI.iO)];
      var RI
    }

    function XI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [TI(RI.Sl, OI), RI.Hl];
      var RI
    }

    function wI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [TI(RI.SO, (II => eI(II))), eI(RI.HO), RI.pO];
      var RI
    }

    function EI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [TI(RI.Le, OI), eI(RI.Ce), eI(RI.Fe), RI.ie];
      var RI
    }

    function kI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [eI(RI.vI), eI(RI.KI)];
      var RI
    }

    function bI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [eI(RI.rl)];
      var RI
    }

    function xI(II) {
      return eI(II)
    }

    function SI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [eI(RI.tO), eI(RI.fO), eI(RI.policy), eI(RI.fM), TI(RI.YO, (II => eI(II)))];
      var RI
    }

    function HI(II) {
      return AI(II)
    }

    function pI(II) {
      return AI(II)
    }

    function vI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [eI(RI.Ve)];
      var RI
    }

    function KI(II) {
      return II
    }

    function rI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [eI(RI.rO), eI(RI.dO)];
      var RI
    }

    function dI(II) {
      return eI(II)
    }

    function jI(II) {
      return cI(II)
    }

    function nI(II) {
      return cI(II)
    }

    function ZI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [eI(RI.RA)];
      var RI
    }

    function LI(II) {
      return (lI ??= (0, WI.d)().map((II => II.name)), lI).map((RI => {
        return "string" === typeof(sI = II[RI]) ? eI(sI) : TI(sI, OI);
        var sI
      }))
    }

    function CI(II) {
      return eI(II)
    }

    function FI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [eI(RI.DO), eI(RI.BO)];
      var RI
    }

    function iI(II) {
      return null === (RI = II) || "object" !== typeof RI ? RI : [RI.Vl, RI.Dl, RI.Bl];
      var RI
    }
  },
  11395: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      g: () => TI
    });
    var WI = sI(11354);
    const QI = "Air",
      TI = Object.freeze(new WI.e(QI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  42474: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      d: () => gI
    });
    var WI = sI(421),
      QI = sI(5964);
    const TI = new Set(QI.n),
      eI = new Map;

    function gI(II, RI) {
      let sI = eI.get(RI);
      void 0 === sI && (sI = new Map, eI.set(RI, sI));
      let QI = sI.get(II);
      return void 0 === QI && (QI = `${II}${(0,WI.x)(RI)}`, sI.set(II, QI)), QI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);