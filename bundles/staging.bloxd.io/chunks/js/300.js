export const id = 300;
export const ids = [300];
export const modules = {
  43204: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY,
      d: () => HY
    });
    const lY = "The world isn't loaded, so no blocks can be seen.",
      HY = "The world isn't loaded, so nothing in it can be seen."
  },
  43160: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => FY,
      g: () => DY,
      j: () => eY,
      m: () => xY
    });
    var lY = bY(18),
      HY = bY(43167),
      vY = bY(41137),
      qY = bY(43171),
      BY = bY(43156),
      VY = bY(43175),
      yY = bY(43187);

    function pY(YY) {
      var QY, bY;
      const lY = (0, vY.i)();
      return lY ? null === (QY = (0, HY.d)(lY.api, YY[0], YY[1], YY[2])) || void 0 === QY || null === (bY = QY.persisted) || void 0 === bY ? void 0 : bY.shared : void 0
    }

    function ZY(YY) {
      return `${YY[0]},${YY[1]},${YY[2]}`
    }
    const fY = new Map;
    let CY = null,
      oY = 0;

    function FY() {
      return oY
    }

    function xY(YY) {
      const QY = null !== CY && CY.key === ZY(YY.pos) ? CY.type : null;
      if (null === QY) return YY;
      let bY = null;
      if ("Iron" === QY) {
        const {
          cachedPasskey: QY,
          ...lY
        } = KY(YY.pos);
        bY = {
          LV: null !== QY && void 0 !== QY ? QY : [0, 0, 0, 0],
          ...lY
        }
      }
      return {
        ...YY,
        type: QY,
        ironChest: bY
      }
    }

    function KY(YY) {
      const QY = pY(YY),
        bY = null === QY || void 0 === QY ? void 0 : QY.ownerDbId,
        lY = function(YY) {
          var QY;
          let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pY(YY);
          const lY = ZY(YY),
            HY = fY.get(lY);
          return HY ? HY.lastOpened < (null !== (QY = null === bY || void 0 === bY ? void 0 : bY.passkeyLastUpdated) && void 0 !== QY ? QY : 0) ? (fY.delete(lY), null) : [...HY.LV] : null
        }(YY, QY);
      return void 0 === bY ? {
        cachedPasskey: lY
      } : {
        ownerDbId: bY,
        cachedPasskey: lY
      }
    }(0, yY.k)(qY.d, (YY => {
      const QY = (0, VY.d)(qY.d, YY);
      if (!(0, VY.b)(QY) || QY.Fb) return;
      if (oY++, !QY.pb || null === QY.Cb) return void(CY = null);
      const bY = ZY(QY.Cb);
      CY = {
        key: bY,
        type: QY.fb
      }, null !== QY.ob && fY.set(bY, {
        LV: [...QY.ob],
        lastOpened: Date.now()
      })
    })), (0, yY.f)((() => {
      fY.clear(), CY = null, oY++
    })), (0, yY.i)((() => {
      lY.n.Rp("gameConnectionResumed"), null !== CY && (CY = null, oY++, lY.n.Rp("chestToggleFromServer", !1, !0))
    }));
    const eY = {
        boardEditRequested: {
          watch: YY => (0, lY.p)("EditBoard", (QY => {
            let {
              pos: bY
            } = QY;
            if (null === bY) return void YY(null);
            const lY = (0, vY.i)(),
              HY = (0, vY.q)();
            lY && HY && YY(HY.readBoardToEdit(lY.api, lY.chunks, bY))
          }))
        },
        ironChestOpenRequested: {
          watch: YY => (0, lY.p)("OpenIronChest", (QY => {
            let {
              pos: bY
            } = QY;
            YY(function(YY) {
              return {
                pos: YY,
                ...KY(YY)
              }
            }(bY))
          }))
        }
      },
      DY = {
        writeOnBoard(YY) {
          var QY;
          let {
            pos: bY,
            text: lY,
            eB: HY,
            textSize: qY
          } = YY;
          null === (QY = (0, vY.i)()) || void 0 === QY || QY.send(BY.c.UpdateBoard, (0, BY.$)({
            FB: bY,
            xB: lY,
            eB: HY,
            DB: qY
          }))
        },
        writeBook(YY) {
          var QY;
          let {
            pages: bY,
            title: lY,
            published: HY
          } = YY;
          null === (QY = (0, vY.i)()) || void 0 === QY || QY.send(BY.c.UpdateBook, (0, BY.ab)({
            EV: bY,
            NV: lY,
            IV: HY
          }))
        },
        writeNameTag(YY) {
          var QY;
          null === (QY = (0, vY.i)()) || void 0 === QY || QY.send(BY.c.UpdateNameTag, YY)
        },
        setCustomLobbyBlock(YY) {
          let {
            pos: QY,
            blockName: bY
          } = YY;
          const lY = (0, vY.q)(),
            HY = (0, vY.i)();
          lY && HY && HY.send(BY.c.SetCustomLobbyBlock, (0, BY.N)({
            yq: lY.blockIdOf(bY),
            Vq: QY
          }))
        }
      }
  },
  43192: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY,
      h: () => qY,
      l: () => pY
    });
    var lY = bY(43147),
      HY = bY(7443),
      vY = bY(41137);

    function qY() {
      var YY;
      const QY = null === (YY = (0, vY.i)()) || void 0 === YY ? void 0 : YY.api.localId;
      return void 0 === QY || QY === lY.gd ? null : String(QY)
    }
    const BY = new Set;
    let VY = null;

    function yY() {
      const YY = (0, vY.i)();
      if (null === YY) return;
      let QY = null;
      for (const lY of BY) try {
        lY.follow(YY)
      } catch (bY) {
        QY ??= {
          error: bY
        }
      }
      if (null !== QY) throw QY.error
    }

    function pY(YY) {
      let QY = null,
        bY = null,
        lY = !1;
      const qY = {
        follow(HY) {
          if (lY || HY === QY) return;
          const vY = bY;
          if (QY = HY, bY = null, null === vY || void 0 === vY || vY(), lY) return;
          const qY = YY(HY);
          lY ? qY() : bY = qY
        }
      };
      BY.add(qY), VY ??= (0, HY.t)(yY);
      const pY = () => {
          var YY;
          (lY = !0, BY.delete(qY), 0 === BY.size) && (null === (YY = VY) || void 0 === YY || YY(), VY = null);
          const HY = bY;
          QY = null, bY = null, null === HY || void 0 === HY || HY()
        },
        ZY = (0, vY.i)();
      if (null !== ZY) try {
        qY.follow(ZY)
      } catch (fY) {
        throw pY(), fY
      }
      return pY
    }

    function ZY(YY, QY, bY) {
      return {
        current: () => {
          const bY = (0, vY.i)();
          return null === bY ? QY : YY(bY)()
        },
        watch: QY => pY((lY => {
          const HY = YY(lY);
          let vY = HY();
          return QY(vY), bY((() => {
            const YY = HY();
            YY !== vY && (vY = YY, QY(YY))
          }))
        }))
      }
    }
  },
  43190: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY
    });
    var lY = bY(41137),
      HY = bY(43192),
      vY = bY(43195);

    function qY() {
      var YY, QY;
      return null !== (YY = null === (QY = (0, lY.i)()) || void 0 === QY ? void 0 : QY.itemBridgeSources) && void 0 !== YY ? YY : vY.d
    }

    function BY(YY) {
      return {
        current: () => qY().states[YY].current(),
        watch: QY => (0, HY.l)((bY => {
          const lY = bY.itemBridgeSources.states[YY];
          return QY(lY.current()), lY.watch(QY)
        }))
      }
    }

    function VY(YY) {
      return {
        watch: QY => (0, HY.l)((bY => bY.itemBridgeSources.events[YY].watch(QY)))
      }
    }
    const yY = {
      states: {
        inventory: BY("inventory"),
        hotbar: BY("hotbar"),
        crafting: BY("crafting"),
        heldItemAim: BY("heldItemAim")
      },
      events: {
        hotbarSlotRequested: VY("hotbarSlotRequested"),
        hotbarScrolled: VY("hotbarScrolled"),
        numberKeyPressed: VY("numberKeyPressed"),
        inventoryDropRequested: VY("inventoryDropRequested"),
        chestToggled: VY("chestToggled"),
        chestRefreshed: VY("chestRefreshed"),
        inventorySynced: VY("inventorySynced"),
        enchantingTableOpened: VY("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: YY => qY().commands.selectHotbarSlot(YY),
        removeInventoryItem: YY => qY().commands.removeInventoryItem(YY),
        swapInventorySlots: YY => qY().commands.swapInventorySlots(YY),
        moveInventoryItem: YY => qY().commands.moveInventoryItem(YY),
        quickMoveInventoryItem: YY => qY().commands.quickMoveInventoryItem(YY),
        closeChest: YY => qY().commands.closeChest(YY),
        focusCrafting: YY => qY().commands.focusCrafting(YY),
        craftRecipe: YY => qY().commands.craftRecipe(YY),
        salvageItem: YY => qY().commands.salvageItem(YY),
        enchantItem: YY => qY().commands.enchantItem(YY)
      },
      queries: {
        enchantingOffer: YY => qY().queries.enchantingOffer(YY)
      }
    }
  },
  43195: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY
    });
    var lY = bY(43204),
      HY = bY(41818);

    function vY(YY) {
      return {
        current: () => YY,
        watch: () => () => {}
      }
    }

    function qY() {}
    const BY = Object.freeze([0, 0, 0]),
      VY = {
        states: {
          health: vY({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: vY({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: vY({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: vY({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: vY({}),
          creativeVisibility: vY({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: vY(null),
          heldItemAim: vY({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: vY(!1),
          gliderBoostFuel: vY(0),
          flight: vY({
            canFly: !1,
            flying: !1
          }),
          crafting: vY({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: vY({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: vY({}),
          fullInventory: vY(!1),
          crosshairTarget: vY({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: vY(!0),
          freeCamera: vY({
            allowed: !1,
            movesFly: !1
          }),
          replay: vY(null),
          replayEdits: vY(null),
          replayRecorder: vY(HY.e),
          replayVideoExporting: vY(!1)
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
          selectHotbarSlot: qY,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: qY,
          setInventoryOpen: qY,
          changeIronChestPasskey: qY,
          dragReplayCamera: qY,
          applyTemporaryThirdPerson: qY,
          holdEmoteWheel: qY,
          recordFlyingMiddleText: qY,
          focusCrafting: qY,
          craftRecipe: () => ({
            hB: 0,
            eq: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: qY,
          setShopOpen: qY,
          buyShopItem: qY,
          saveBedwarsQuickBuy: qY,
          lobbyManage: qY,
          sendChatMessage: () => !1,
          ignorePlayer: qY,
          reportPlayer: qY,
          reportWorldCodeChat: qY,
          requestDiscordReportKey: qY,
          reportLobbyOrGame: qY,
          playEmote: qY,
          updateMyCosmetic: qY,
          writeOnBoard: qY,
          writeBook: qY,
          writeNameTag: qY,
          setCustomLobbyBlock: qY,
          openIronChest: qY,
          sendCodeCollab: qY,
          clickCodeBlock: qY,
          bindCustomButtonKeys: qY,
          pressCustomButton: qY,
          moveReplayFreecam: qY,
          holdReplayFreecamVertical: qY,
          respawn: qY,
          wakeUp: qY,
          requestLeaderboard: qY,
          completeTask: qY,
          setServerCookie: qY,
          achievementRequest: qY,
          answerUiRequest: qY,
          chooseRewardedAd: qY,
          setCameraZoom: qY,
          setFreeCameraMovesFly: qY,
          setBlockHighlight: qY,
          setCrosshairInteractPrompt: qY,
          setLookSensitivity: qY,
          replayAction: qY,
          setReplayPlaying: qY,
          seekReplay: qY,
          setReplayCameraMode: qY,
          syncReplayCameraMode: qY,
          setReplayCameraKeyframe: qY,
          moveReplayCameraKeyframe: qY,
          deleteReplayCameraKeyframes: qY,
          setReplayPlaybackMark: qY,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: qY,
          exportReplayVideo: qY,
          toggleRecording: qY,
          saveClip: qY,
          setRecorderPrefs: qY,
          setReplayViewerOpen: qY
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => lY.c,
          worldCodeAiGameState: () => lY.d
        },
        lookups: {
          localPos: () => BY,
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
  43150: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => rY,
      i: () => PY,
      k: () => jY,
      m: () => mY,
      q: () => AY
    });
    var lY = bY(43208),
      HY = bY(425),
      vY = bY(2569),
      qY = bY(2579),
      BY = bY(5916),
      VY = bY(41825),
      yY = bY(1765),
      pY = bY(41137),
      ZY = bY(7484),
      fY = bY(4127),
      CY = bY(43156),
      oY = bY(43160),
      FY = bY(43190);
    let xY = null;

    function KY(YY) {
      const QY = new Map,
        bY = bY => {
          if ("string" !== typeof bY) return;
          let lY = QY.get(bY);
          return void 0 === lY && (lY = YY(bY), void 0 !== lY && QY.set(bY, lY)), lY
        };
      return new Proxy({}, {
        get: (YY, QY) => bY(QY),
        has: (YY, QY) => void 0 !== bY(QY)
      })
    }

    function eY(YY) {
      const QY = (0, BY.c)(YY);
      return void 0 !== QY && (0, BY.g)(QY) === YY
    }

    function DY(YY) {
      var QY;
      const bY = null === (QY = (0, pY.i)()) || void 0 === QY ? void 0 : QY.tables;
      if (void 0 === bY || !eY(YY)) return;
      const lY = {
          displayName: bY.getDisplayName(YY)
        },
        HY = bY.getItemStat(YY, "description");
      void 0 !== HY && null !== HY && (lY.description = HY);
      const {
        rootName: vY
      } = bY.getMetaInfo(YY);
      vY !== YY && (lY.rootName = vY);
      const qY = bY.getItemStat(YY, "armourReduction");
      return void 0 !== qY && null !== qY && (lY.armourReduction = qY), lY
    }(0, pY.s)((YY => {
      xY = YY
    }));
    const GY = (0, qY.f)("DisplayName", "Description");

    function AY() {
      return Boolean(vY.c.get("useInventory") && vY.c.get("useFullInventory"))
    }
    let LY = null;
    const mY = {
        inventory: function() {
          const YY = FY.c.states.inventory;
          let QY = null;
          const bY = YY => {
            var bY;
            return null === YY.chest ? YY : ((null === (bY = QY) || void 0 === bY ? void 0 : bY.from) === YY && QY.chestVersion === (0, oY.d)() || (QY = {
              from: YY,
              chestVersion: (0, oY.d)(),
              view: {
                ...YY,
                chest: (0, oY.m)(YY.chest)
              }
            }), QY.view)
          };
          return {
            current: () => bY(YY.current()),
            watch: QY => YY.watch((YY => {
              QY(bY(YY))
            }))
          }
        }(),
        crafting: FY.c.states.crafting,
        stationItems: {
          current() {
            var YY;
            return (null === (YY = LY) || void 0 === YY ? void 0 : YY.namesVersion) !== (0, BY.h)() && (LY = {
              namesVersion: (0, BY.h)(),
              items: {
                enchantable: KY((YY => {
                  const QY = (0, BY.c)(YY);
                  return void 0 !== QY && null !== xY && xY.enchantmentPerksOf(QY).length > 0 || void 0
                })),
                salvageable: KY((YY => !(!eY(YY) || null === (0, VY.b)(YY)) || void 0))
              }
            }), LY.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let YY = null;
          const QY = () => {
            var QY;
            return (null === (QY = YY) || void 0 === QY ? void 0 : QY.namesVersion) !== (0, BY.h)() && (YY = {
              namesVersion: (0, BY.h)(),
              infos: KY(DY)
            }), YY.infos
          };
          return {
            current: QY,
            watch: bY => (0, qY.n)((lY => {
              lY.some(GY) && (YY = null, bY(QY()))
            }))
          }
        }(),
        creativeVisibility: (0, qY.k)((function() {
          const YY = {};
          for (const HY of null !== (QY = null === (bY = xY) || void 0 === bY ? void 0 : bY.creativeItemIds()) && void 0 !== QY ? QY : []) {
            var QY, bY, qY, VY;
            const yY = (0, BY.g)(HY);
            if (void 0 === yY) continue;
            const pY = null !== (qY = vY.c.get((0, lY.d)(yY, "showInCreativeInven"))) && void 0 !== qY ? qY : null === (VY = xY) || void 0 === VY ? void 0 : VY.showInCreativeInvenOf(HY);
            "boolean" === typeof pY && (YY[yY] = pY)
          }
          return {
            publicLobby: (0, HY.B)((0, yY.e)().lobbyName),
            shownInGame: YY
          }
        }), ["connectedGameChanged"], (0, qY.f)("ShowInCreativeInven")),
        fullInventory: (0, qY.k)(AY, [], (0, qY.g)("useInventory", "useFullInventory"))
      },
      PY = {
        inventoryDropRequested: FY.c.events.inventoryDropRequested,
        chestToggled: FY.c.events.chestToggled,
        chestRefreshed: FY.c.events.chestRefreshed,
        inventorySynced: FY.c.events.inventorySynced,
        enchantingTableOpened: FY.c.events.enchantingTableOpened
      },
      rY = {
        removeInventoryItem: FY.c.commands.removeInventoryItem,
        swapInventorySlots: FY.c.commands.swapInventorySlots,
        moveInventoryItem: FY.c.commands.moveInventoryItem,
        quickMoveInventoryItem: FY.c.commands.quickMoveInventoryItem,
        closeChest: FY.c.commands.closeChest,
        setInventoryOpen(YY) {
          (0, ZY.f)(fY.x.InventoryOpen, YY ? fY.x.InventoryOpen : 0)
        },
        focusCrafting: FY.c.commands.focusCrafting,
        craftRecipe: FY.c.commands.craftRecipe,
        salvageItem: FY.c.commands.salvageItem,
        enchantItem: FY.c.commands.enchantItem,
        changeIronChestPasskey(YY) {
          var QY;
          let {
            pos: bY,
            LV: lY
          } = YY;
          null === (QY = (0, pY.i)()) || void 0 === QY || QY.send(CY.c.ChangeIronChestPasskey, (0, CY.k)({
            Cb: bY,
            LV: lY
          }))
        },
        openIronChest(YY) {
          var QY;
          let {
            pos: bY,
            LV: lY
          } = YY;
          null === (QY = (0, pY.i)()) || void 0 === QY || QY.send(CY.c.OpenIronChest, (0, CY.G)({
            Cb: bY,
            LV: lY
          }))
        }
      },
      jY = {
        enchantingOffer: FY.c.queries.enchantingOffer
      }
  },
  41092: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      f: () => pY,
      i: () => qY,
      j: () => HY,
      m: () => BY,
      p: () => yY
    });
    class lY extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function HY(YY) {
      return YY instanceof RangeError && /call stack/i.test(YY.message) || YY instanceof Error && "InternalError" === YY.name && /recursion/i.test(YY.message)
    }
    const vY = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function qY(YY) {
      var QY;
      return YY instanceof WebAssembly.RuntimeError || YY instanceof lY || HY(YY) && vY.test(null !== (QY = YY.stack) && void 0 !== QY ? QY : "")
    }

    function BY(YY, QY) {
      if (qY(YY)) throw YY;
      console.error(QY, YY)
    }

    function VY(YY, QY, bY, HY, vY) {
      if (QY % HY !== 0 || QY + bY > YY.byteLength) throw new lY(`${vY}: ${bY} bytes at ${QY}, ${HY}-aligned, outside ${YY.byteLength} bytes of memory`)
    }

    function yY(YY, QY, bY, lY, HY) {
      return 0 === bY ? null : (VY(QY, bY, lY * YY.BYTES_PER_ELEMENT, YY.BYTES_PER_ELEMENT, HY), new YY(QY, bY, lY))
    }

    function pY(YY, QY, bY, lY, HY) {
      return 0 === QY ? null : (VY(YY, QY, bY, lY, HY), new DataView(YY, QY, bY))
    }
  },
  41137: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY,
      e: () => KY,
      i: () => FY,
      j: () => xY,
      n: () => fY,
      o: () => CY,
      q: () => pY,
      s: () => ZY,
      t: () => oY
    });
    class lY extends Error {
      constructor(YY) {
        super(`the join's code did not load: ${YY instanceof Error?YY.message:String(YY)}`, {
          cause: YY
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === YY || void 0 === YY ? void 0 : YY.request
      }
    }
    let HY = null,
      vY = null,
      qY = null;
    const BY = [];
    let VY = null;

    function yY(YY, QY) {
      try {
        YY(QY)
      } catch (bY) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", bY)
      }
    }

    function pY() {
      return VY
    }

    function ZY(YY) {
      null === VY ? BY.push(YY) : yY(YY, VY)
    }

    function fY(YY) {
      return HY ??= Promise.all([bY.e(132), bY.e(97), bY.e(199), bY.e(104), bY.e(241), bY.e(273), bY.e(130), bY.e(292), bY.e(125), bY.e(329), bY.e(270), bY.e(330), bY.e(118), bY.e(107), bY.e(56), bY.e(122), bY.e(208), bY.e(311), bY.e(154), bY.e(331), bY.e(79)]).then((() => bY(45533))).then((QY => {
        QY.loadAudio(YY), VY = QY;
        for (const YY of BY.splice(0)) yY(YY, QY);
        return QY
      })).catch((YY => {
        throw HY = null, YY
      })), HY
    }
    async function CY(YY, QY) {
      try {
        const bY = await fY(YY);
        await bY.loadClientGame(QY)
      } catch (bY) {
        throw new lY(bY)
      }
    }

    function oY(YY, QY) {
      vY = {
        running: YY,
        shell: QY
      }
    }

    function FY() {
      return qY
    }
    async function xY(YY) {
      const QY = vY;
      if ((null === QY || void 0 === QY ? void 0 : QY.running) !== YY) throw new Error("the core's session has ended");
      const bY = await fY(QY.shell.audio).catch((YY => {
        throw new lY(YY)
      }));
      if (null !== qY) return qY;
      if (vY !== QY || YY.isStopped) throw new Error("the core stopped while the game code loaded");
      if (qY = bY.startGameHost(YY, QY.shell), null === qY) throw new Error("the core's shared tables didn't read, so the game can't start");
      return qY
    }

    function KY() {
      null !== qY && (null !== VY ? VY.endGameHost(qY) : qY.closeGame()), qY = null, vY = null
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);