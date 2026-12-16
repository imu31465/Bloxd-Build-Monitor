export const id = 319;
export const ids = [319];
export const modules = {
  43727: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw,
      e: () => Dw
    });
    const Fw = "The world isn't loaded, so no blocks can be seen.",
      Dw = "The world isn't loaded, so nothing in it can be seen."
  },
  43674: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Ew,
      e: () => nw,
      g: () => Ww,
      k: () => Zw
    });
    var Fw = Uw(25),
      Dw = Uw(43677),
      uw = Uw(41463),
      jw = Uw(43685),
      pw = Uw(43668),
      ow = Uw(43694),
      Lw = Uw(43718);

    function Kw(ww) {
      var Pw, Uw;
      const Fw = (0, uw.k)();
      return Fw ? null === (Pw = (0, Dw.d)(Fw.api, ww[0], ww[1], ww[2])) || void 0 === Pw || null === (Uw = Pw.persisted) || void 0 === Uw ? void 0 : Uw.shared : void 0
    }

    function tw(ww) {
      return `${ww[0]},${ww[1]},${ww[2]}`
    }
    const ew = new Map;
    let Qw = null,
      hw = 0;

    function Ew() {
      return hw
    }

    function Zw(ww) {
      const Pw = null !== Qw && Qw.key === tw(ww.pos) ? Qw.type : null;
      if (null === Pw) return ww;
      let Uw = null;
      if ("Iron" === Pw) {
        const {
          cachedPasskey: Pw,
          ...Fw
        } = gw(ww.pos);
        Uw = {
          pK: null !== Pw && void 0 !== Pw ? Pw : [0, 0, 0, 0],
          ...Fw
        }
      }
      return {
        ...ww,
        type: Pw,
        ironChest: Uw
      }
    }

    function gw(ww) {
      const Pw = Kw(ww),
        Uw = null === Pw || void 0 === Pw ? void 0 : Pw.ownerDbId,
        Fw = function(ww) {
          var Pw;
          let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw(ww);
          const Fw = tw(ww),
            Dw = ew.get(Fw);
          return Dw ? Dw.lastOpened < (null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.passkeyLastUpdated) && void 0 !== Pw ? Pw : 0) ? (ew.delete(Fw), null) : [...Dw.pK] : null
        }(ww, Pw);
      return void 0 === Uw ? {
        cachedPasskey: Fw
      } : {
        ownerDbId: Uw,
        cachedPasskey: Fw
      }
    }(0, Lw.l)(jw.d, (ww => {
      const Pw = (0, ow.e)(jw.d, ww);
      if (!(0, ow.c)(Pw) || Pw.gw) return;
      if (hw++, !Pw.ew || null === Pw.Ew) return void(Qw = null);
      const Uw = tw(Pw.Ew);
      Qw = {
        key: Uw,
        type: Pw.hw
      }, null !== Pw.Zw && ew.set(Uw, {
        pK: [...Pw.Zw],
        lastOpened: Date.now()
      })
    })), (0, Lw.g)((() => {
      ew.clear(), Qw = null, hw++
    })), (0, Lw.h)((() => {
      Fw.l.Kt("gameConnectionResumed"), null !== Qw && (Qw = null, hw++, Fw.l.Kt("chestToggleFromServer", !1, !0))
    }));
    const Ww = {
        boardEditRequested: {
          watch: ww => (0, Fw.o)("EditBoard", (Pw => {
            let {
              pos: Uw
            } = Pw;
            if (null === Uw) return void ww(null);
            const Fw = (0, uw.k)(),
              Dw = (0, uw.u)();
            Fw && Dw && ww(Dw.readBoardToEdit(Fw.api, Fw.chunks, Uw))
          }))
        },
        ironChestOpenRequested: {
          watch: ww => (0, Fw.o)("OpenIronChest", (Pw => {
            let {
              pos: Uw
            } = Pw;
            ww(function(ww) {
              return {
                pos: ww,
                ...gw(ww)
              }
            }(Uw))
          }))
        }
      },
      nw = {
        writeOnBoard(ww) {
          var Pw;
          let {
            pos: Uw,
            text: Fw,
            qj: Dw,
            textSize: jw
          } = ww;
          null === (Pw = (0, uw.k)()) || void 0 === Pw || Pw.send(pw.b.UpdateBoard, (0, pw._)({
            dj: Uw,
            Hj: Fw,
            qj: Dw,
            Mj: jw
          }))
        },
        writeBook(ww) {
          var Pw;
          let {
            pages: Uw,
            title: Fw,
            published: Dw
          } = ww;
          null === (Pw = (0, uw.k)()) || void 0 === Pw || Pw.send(pw.b.UpdateBook, (0, pw.$)({
            bu: Uw,
            wj: Fw,
            Pj: Dw
          }))
        },
        writeNameTag(ww) {
          var Pw;
          null === (Pw = (0, uw.k)()) || void 0 === Pw || Pw.send(pw.b.UpdateNameTag, ww)
        },
        setCustomLobbyBlock(ww) {
          let {
            pos: Pw,
            blockName: Uw
          } = ww;
          const Fw = (0, uw.u)(),
            Dw = (0, uw.k)();
          Fw && Dw && Dw.send(pw.b.SetCustomLobbyBlock, (0, pw.M)({
            Kj: Fw.blockIdOf(Uw),
            Lj: Pw
          }))
        }
      }
  },
  43723: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw,
      f: () => jw,
      j: () => Kw
    });
    var Fw = Uw(43663),
      Dw = Uw(7761),
      uw = Uw(41463);

    function jw() {
      var ww;
      const Pw = null === (ww = (0, uw.k)()) || void 0 === ww ? void 0 : ww.api.localId;
      return void 0 === Pw || Pw === Fw.Ic ? null : String(Pw)
    }
    const pw = new Set;
    let ow = null;

    function Lw() {
      const ww = (0, uw.k)();
      if (null === ww) return;
      let Pw = null;
      for (const Fw of pw) try {
        Fw.follow(ww)
      } catch (Uw) {
        Pw ??= {
          error: Uw
        }
      }
      if (null !== Pw) throw Pw.error
    }

    function Kw(ww) {
      let Pw = null,
        Uw = null,
        Fw = !1;
      const jw = {
        follow(Dw) {
          if (Fw || Dw === Pw) return;
          const uw = Uw;
          if (Pw = Dw, Uw = null, null === uw || void 0 === uw || uw(), Fw) return;
          const jw = ww(Dw);
          Fw ? jw() : Uw = jw
        }
      };
      pw.add(jw), ow ??= (0, Dw.r)(Lw);
      const Kw = () => {
          var ww;
          (Fw = !0, pw.delete(jw), 0 === pw.size) && (null === (ww = ow) || void 0 === ww || ww(), ow = null);
          const Dw = Uw;
          Pw = null, Uw = null, null === Dw || void 0 === Dw || Dw()
        },
        tw = (0, uw.k)();
      if (null !== tw) try {
        jw.follow(tw)
      } catch (ew) {
        throw Kw(), ew
      }
      return Kw
    }

    function tw(ww, Pw, Uw) {
      return {
        current: () => {
          const Uw = (0, uw.k)();
          return null === Uw ? Pw : ww(Uw)()
        },
        watch: Pw => Kw((Fw => {
          const Dw = ww(Fw);
          let uw = Dw();
          return Pw(uw), Uw((() => {
            const ww = Dw();
            ww !== uw && (uw = ww, Pw(ww))
          }))
        }))
      }
    }
  },
  43720: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw
    });
    var Fw = Uw(41463),
      Dw = Uw(43723),
      uw = Uw(43725);

    function jw() {
      var ww, Pw;
      return null !== (ww = null === (Pw = (0, Fw.k)()) || void 0 === Pw ? void 0 : Pw.itemBridgeSources) && void 0 !== ww ? ww : uw.b
    }

    function pw(ww) {
      return {
        current: () => jw().states[ww].current(),
        watch: Pw => (0, Dw.j)((Uw => {
          const Fw = Uw.itemBridgeSources.states[ww];
          return Pw(Fw.current()), Fw.watch(Pw)
        }))
      }
    }

    function ow(ww) {
      return {
        watch: Pw => (0, Dw.j)((Uw => Uw.itemBridgeSources.events[ww].watch(Pw)))
      }
    }
    const Lw = {
      states: {
        inventory: pw("inventory"),
        hotbar: pw("hotbar"),
        crafting: pw("crafting"),
        heldItemAim: pw("heldItemAim")
      },
      events: {
        hotbarSlotRequested: ow("hotbarSlotRequested"),
        hotbarScrolled: ow("hotbarScrolled"),
        numberKeyPressed: ow("numberKeyPressed"),
        inventoryDropRequested: ow("inventoryDropRequested"),
        chestToggled: ow("chestToggled"),
        chestRefreshed: ow("chestRefreshed"),
        inventorySynced: ow("inventorySynced"),
        enchantingTableOpened: ow("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ww => jw().commands.selectHotbarSlot(ww),
        removeInventoryItem: ww => jw().commands.removeInventoryItem(ww),
        swapInventorySlots: ww => jw().commands.swapInventorySlots(ww),
        moveInventoryItem: ww => jw().commands.moveInventoryItem(ww),
        quickMoveInventoryItem: ww => jw().commands.quickMoveInventoryItem(ww),
        closeChest: ww => jw().commands.closeChest(ww),
        focusCrafting: ww => jw().commands.focusCrafting(ww),
        craftRecipe: ww => jw().commands.craftRecipe(ww),
        salvageItem: ww => jw().commands.salvageItem(ww),
        enchantItem: ww => jw().commands.enchantItem(ww)
      },
      queries: {
        enchantingOffer: ww => jw().queries.enchantingOffer(ww)
      }
    }
  },
  43725: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow
    });
    var Fw = Uw(43727),
      Dw = Uw(42097);

    function uw(ww) {
      return {
        current: () => ww,
        watch: () => () => {}
      }
    }

    function jw() {}
    const pw = Object.freeze([0, 0, 0]),
      ow = {
        states: {
          health: uw({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: uw({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: uw({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: uw({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: uw({}),
          creativeVisibility: uw({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: uw(null),
          heldItemAim: uw({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: uw(!1),
          gliderBoostFuel: uw(0),
          flight: uw({
            canFly: !1,
            flying: !1
          }),
          crafting: uw({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: uw({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: uw({}),
          fullInventory: uw(!1),
          crosshairTarget: uw({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: uw(!0),
          freeCamera: uw({
            allowed: !1,
            movesFly: !1
          }),
          replay: uw(null),
          replayEdits: uw(null),
          replayRecorder: uw(Dw.e),
          replayVideoExporting: uw(!1)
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
          selectHotbarSlot: jw,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: jw,
          setInventoryOpen: jw,
          changeIronChestPasskey: jw,
          dragReplayCamera: jw,
          applyTemporaryThirdPerson: jw,
          holdEmoteWheel: jw,
          recordFlyingMiddleText: jw,
          focusCrafting: jw,
          craftRecipe: () => ({
            kj: 0,
            gK: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: jw,
          setShopOpen: jw,
          buyShopItem: jw,
          saveBedwarsQuickBuy: jw,
          lobbyManage: jw,
          sendChatMessage: () => !1,
          ignorePlayer: jw,
          reportPlayer: jw,
          reportWorldCodeChat: jw,
          requestDiscordReportKey: jw,
          reportLobbyOrGame: jw,
          playEmote: jw,
          updateMyCosmetic: jw,
          writeOnBoard: jw,
          writeBook: jw,
          writeNameTag: jw,
          setCustomLobbyBlock: jw,
          openIronChest: jw,
          sendCodeCollab: jw,
          clickCodeBlock: jw,
          bindCustomButtonKeys: jw,
          pressCustomButton: jw,
          moveReplayFreecam: jw,
          holdReplayFreecamVertical: jw,
          respawn: jw,
          wakeUp: jw,
          requestLeaderboard: jw,
          completeTask: jw,
          setServerCookie: jw,
          achievementRequest: jw,
          answerUiRequest: jw,
          chooseRewardedAd: jw,
          setCameraZoom: jw,
          setFreeCameraMovesFly: jw,
          setBlockHighlight: jw,
          setCrosshairInteractPrompt: jw,
          setLookSensitivity: jw,
          replayAction: jw,
          setReplayPlaying: jw,
          seekReplay: jw,
          setReplayCameraMode: jw,
          syncReplayCameraMode: jw,
          setReplayCameraKeyframe: jw,
          moveReplayCameraKeyframe: jw,
          deleteReplayCameraKeyframes: jw,
          setReplayPlaybackMark: jw,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: jw,
          exportReplayVideo: jw,
          toggleRecording: jw,
          saveClip: jw,
          setRecorderPrefs: jw,
          setReplayViewerOpen: jw
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Fw.d,
          worldCodeAiGameState: () => Fw.e
        },
        lookups: {
          localPos: () => pw,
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
  43665: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Hw,
      f: () => dw,
      g: () => qw,
      j: () => lw,
      l: () => aw
    });
    var Fw = Uw(43730),
      Dw = Uw(448),
      uw = Uw(2654),
      jw = Uw(2662),
      pw = Uw(6183),
      ow = Uw(42102),
      Lw = Uw(1784),
      Kw = Uw(41463),
      tw = Uw(7651),
      ew = Uw(4302),
      Qw = Uw(43668),
      hw = Uw(43674),
      Ew = Uw(43720);
    let Zw = null;

    function gw(ww) {
      const Pw = new Map,
        Uw = Uw => {
          if ("string" !== typeof Uw) return;
          let Fw = Pw.get(Uw);
          return void 0 === Fw && (Fw = ww(Uw), void 0 !== Fw && Pw.set(Uw, Fw)), Fw
        };
      return new Proxy({}, {
        get: (ww, Pw) => Uw(Pw),
        has: (ww, Pw) => void 0 !== Uw(Pw)
      })
    }

    function Ww(ww) {
      const Pw = (0, pw.d)(ww);
      return void 0 !== Pw && (0, pw.f)(Pw) === ww
    }

    function nw(ww) {
      var Pw;
      const Uw = null === (Pw = (0, Kw.k)()) || void 0 === Pw ? void 0 : Pw.tables;
      if (void 0 === Uw || !Ww(ww)) return;
      const Fw = {
          displayName: Uw.getDisplayName(ww)
        },
        Dw = Uw.getItemStat(ww, "description");
      void 0 !== Dw && null !== Dw && (Fw.description = Dw);
      const {
        rootName: uw
      } = Uw.getMetaInfo(ww);
      uw !== ww && (Fw.rootName = uw);
      const jw = Uw.getItemStat(ww, "armourReduction");
      return void 0 !== jw && null !== jw && (Fw.armourReduction = jw), Fw
    }(0, Kw.w)((ww => {
      Zw = ww
    }));
    const sw = (0, jw.g)("DisplayName", "Description");

    function aw() {
      return Boolean(uw.b.get("useInventory") && uw.b.get("useFullInventory"))
    }
    let Aw = null;
    const lw = {
        inventory: function() {
          const ww = Ew.d.states.inventory;
          let Pw = null;
          const Uw = ww => {
            var Uw;
            return null === ww.chest ? ww : ((null === (Uw = Pw) || void 0 === Uw ? void 0 : Uw.from) === ww && Pw.chestVersion === (0, hw.b)() || (Pw = {
              from: ww,
              chestVersion: (0, hw.b)(),
              view: {
                ...ww,
                chest: (0, hw.k)(ww.chest)
              }
            }), Pw.view)
          };
          return {
            current: () => Uw(ww.current()),
            watch: Pw => ww.watch((ww => {
              Pw(Uw(ww))
            }))
          }
        }(),
        crafting: Ew.d.states.crafting,
        stationItems: {
          current() {
            var ww;
            return (null === (ww = Aw) || void 0 === ww ? void 0 : ww.namesVersion) !== (0, pw.g)() && (Aw = {
              namesVersion: (0, pw.g)(),
              items: {
                enchantable: gw((ww => {
                  const Pw = (0, pw.d)(ww);
                  return void 0 !== Pw && null !== Zw && Zw.enchantmentPerksOf(Pw).length > 0 || void 0
                })),
                salvageable: gw((ww => !(!Ww(ww) || null === (0, ow.d)(ww)) || void 0))
              }
            }), Aw.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ww = null;
          const Pw = () => {
            var Pw;
            return (null === (Pw = ww) || void 0 === Pw ? void 0 : Pw.namesVersion) !== (0, pw.g)() && (ww = {
              namesVersion: (0, pw.g)(),
              infos: gw(nw)
            }), ww.infos
          };
          return {
            current: Pw,
            watch: Uw => (0, jw.r)((Fw => {
              Fw.some(sw) && (ww = null, Uw(Pw()))
            }))
          }
        }(),
        creativeVisibility: (0, jw.l)((function() {
          const ww = {};
          for (const Dw of null !== (Pw = null === (Uw = Zw) || void 0 === Uw ? void 0 : Uw.creativeItemIds()) && void 0 !== Pw ? Pw : []) {
            var Pw, Uw, jw, ow;
            const Lw = (0, pw.f)(Dw);
            if (void 0 === Lw) continue;
            const Kw = null !== (jw = uw.b.get((0, Fw.g)(Lw, "showInCreativeInven"))) && void 0 !== jw ? jw : null === (ow = Zw) || void 0 === ow ? void 0 : ow.showInCreativeInvenOf(Dw);
            "boolean" === typeof Kw && (ww[Lw] = Kw)
          }
          return {
            publicLobby: (0, Dw.I)((0, Lw.e)().lobbyName),
            shownInGame: ww
          }
        }), ["connectedGameChanged"], (0, jw.g)("ShowInCreativeInven")),
        fullInventory: (0, jw.l)(aw, [], (0, jw.h)("useInventory", "useFullInventory"))
      },
      dw = {
        inventoryDropRequested: Ew.d.events.inventoryDropRequested,
        chestToggled: Ew.d.events.chestToggled,
        chestRefreshed: Ew.d.events.chestRefreshed,
        inventorySynced: Ew.d.events.inventorySynced,
        enchantingTableOpened: Ew.d.events.enchantingTableOpened
      },
      Hw = {
        removeInventoryItem: Ew.d.commands.removeInventoryItem,
        swapInventorySlots: Ew.d.commands.swapInventorySlots,
        moveInventoryItem: Ew.d.commands.moveInventoryItem,
        quickMoveInventoryItem: Ew.d.commands.quickMoveInventoryItem,
        closeChest: Ew.d.commands.closeChest,
        setInventoryOpen(ww) {
          (0, tw.f)(ew.z.InventoryOpen, ww ? ew.z.InventoryOpen : 0)
        },
        focusCrafting: Ew.d.commands.focusCrafting,
        craftRecipe: Ew.d.commands.craftRecipe,
        salvageItem: Ew.d.commands.salvageItem,
        enchantItem: Ew.d.commands.enchantItem,
        changeIronChestPasskey(ww) {
          var Pw;
          let {
            pos: Uw,
            pK: Fw
          } = ww;
          null === (Pw = (0, Kw.k)()) || void 0 === Pw || Pw.send(Qw.b.ChangeIronChestPasskey, (0, Qw.k)({
            Ew: Uw,
            pK: Fw
          }))
        },
        openIronChest(ww) {
          var Pw;
          let {
            pos: Uw,
            pK: Fw
          } = ww;
          null === (Pw = (0, Kw.k)()) || void 0 === Pw || Pw.send(Qw.b.OpenIronChest, (0, Qw.E)({
            Ew: Uw,
            pK: Fw
          }))
        }
      },
      qw = {
        enchantingOffer: Ew.d.queries.enchantingOffer
      }
  },
  43677: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw,
      f: () => ow,
      h: () => pw
    });
    var Fw = Uw(1591),
      Dw = Uw(43663);
    const uw = new TextDecoder,
      jw = new TextEncoder;

    function pw(ww, Pw) {
      const Uw = ww.queries.entityName(Pw);
      if (Uw === Dw.uc) return;
      const jw = ww.memoryData(ww.scratch(), 4 + Uw, 4, "entity_name's answer");
      if (!jw) return;
      const pw = jw.getUint32(0, !0),
        ow = uw.decode(new Uint8Array(jw.buffer, jw.byteOffset + 4, Uw));
      return (0, Fw.d)(ow, !1, pw === Dw.wd ? null : pw)
    }

    function ow(ww, Pw, Uw) {
      const Fw = jw.encode(Uw);
      if (Fw.length > Dw.Cb) return !1;
      const uw = ww.memoryView(Uint8Array, ww.scratch(), Fw.length, "has_effect's name");
      return !!uw && (uw.set(Fw), 1 === ww.queries.hasEffect(Pw, Fw.length))
    }

    function Lw(ww, Pw, Uw, Fw) {
      const jw = ww.queries.blockData(Pw, Uw, Fw);
      if (jw === Dw.uc) return;
      const pw = ww.memoryView(Uint8Array, ww.scratch(), jw, "block_data's answer");
      return pw ? JSON.parse(uw.decode(pw)) : void 0
    }
  },
  41417: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      f: () => Kw,
      i: () => jw,
      l: () => Dw,
      o: () => pw,
      p: () => Lw
    });
    class Fw extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Dw(ww) {
      return ww instanceof RangeError && /call stack/i.test(ww.message) || ww instanceof Error && "InternalError" === ww.name && /recursion/i.test(ww.message)
    }
    const uw = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function jw(ww) {
      var Pw;
      return ww instanceof WebAssembly.RuntimeError || ww instanceof Fw || Dw(ww) && uw.test(null !== (Pw = ww.stack) && void 0 !== Pw ? Pw : "")
    }

    function pw(ww, Pw) {
      if (jw(ww)) throw ww;
      console.error(Pw, ww)
    }

    function ow(ww, Pw, Uw, Dw, uw) {
      if (Pw % Dw !== 0 || Pw + Uw > ww.byteLength) throw new Fw(`${uw}: ${Uw} bytes at ${Pw}, ${Dw}-aligned, outside ${ww.byteLength} bytes of memory`)
    }

    function Lw(ww, Pw, Uw, Fw, Dw) {
      return 0 === Uw ? null : (ow(Pw, Uw, Fw * ww.BYTES_PER_ELEMENT, ww.BYTES_PER_ELEMENT, Dw), new ww(Pw, Uw, Fw))
    }

    function Kw(ww, Pw, Uw, Fw, Dw) {
      return 0 === Pw ? null : (ow(ww, Pw, Uw, Fw, Dw), new DataView(ww, Pw, Uw))
    }
  },
  41463: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      h: () => gw,
      k: () => Ew,
      m: () => Zw,
      o: () => ew,
      s: () => Qw,
      u: () => Kw,
      w: () => tw,
      z: () => hw
    });
    class Fw extends Error {
      constructor(ww) {
        super(`the join's code did not load: ${ww instanceof Error?ww.message:String(ww)}`, {
          cause: ww
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ww || void 0 === ww ? void 0 : ww.request
      }
    }
    let Dw = null,
      uw = null,
      jw = null;
    const pw = [];
    let ow = null;

    function Lw(ww, Pw) {
      try {
        ww(Pw)
      } catch (Uw) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Uw)
      }
    }

    function Kw() {
      return ow
    }

    function tw(ww) {
      null === ow ? pw.push(ww) : Lw(ww, ow)
    }

    function ew(ww) {
      return Dw ??= Promise.all([Uw.e(137), Uw.e(103), Uw.e(211), Uw.e(110), Uw.e(253), Uw.e(292), Uw.e(135), Uw.e(310), Uw.e(290), Uw.e(130), Uw.e(349), Uw.e(350), Uw.e(114), Uw.e(115), Uw.e(61), Uw.e(128), Uw.e(220), Uw.e(335), Uw.e(166), Uw.e(329), Uw.e(351), Uw.e(84)]).then((() => Uw(46416))).then((Pw => {
        Pw.loadAudio(ww), ow = Pw;
        for (const ww of pw.splice(0)) Lw(ww, Pw);
        return Pw
      })).catch((ww => {
        throw Dw = null, ww
      })), Dw
    }
    async function Qw(ww, Pw) {
      try {
        const Uw = await ew(ww);
        await Uw.loadClientGame(Pw)
      } catch (Uw) {
        throw new Fw(Uw)
      }
    }

    function hw(ww, Pw) {
      uw = {
        running: ww,
        shell: Pw
      }
    }

    function Ew() {
      return jw
    }
    async function Zw(ww) {
      const Pw = uw;
      if ((null === Pw || void 0 === Pw ? void 0 : Pw.running) !== ww) throw new Error("the core's session has ended");
      const Uw = await ew(Pw.shell.audio).catch((ww => {
        throw new Fw(ww)
      }));
      if (null !== jw) return jw;
      if (uw !== Pw || ww.isStopped) throw new Error("the core stopped while the game code loaded");
      if (jw = Uw.startGameHost(ww, Pw.shell), null === jw) throw new Error("the core's shared tables didn't read, so the game can't start");
      return jw
    }

    function gw() {
      null !== jw && (null !== ow ? ow.endGameHost(jw) : jw.closeGame()), jw = null, uw = null
    }
  },
  43730: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      g: () => pw
    });
    var Fw = Uw(472),
      Dw = Uw(12889);
    const uw = new Set(Dw.l),
      jw = new Map;

    function pw(ww, Pw) {
      let Uw = jw.get(Pw);
      void 0 === Uw && (Uw = new Map, jw.set(Pw, Uw));
      let Dw = Uw.get(ww);
      return void 0 === Dw && (Dw = `${ww}${(0,Fw.s)(Pw)}`, Uw.set(ww, Dw)), Dw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);