export const id = 259;
export const ids = [259];
export const modules = {
  42422: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      h: () => fe
    });
    const Be = "The world isn't loaded, so no blocks can be seen.",
      fe = "The world isn't loaded, so nothing in it can be seen."
  },
  41683: (ee, Me, Pe) => {
    function Be(ee) {
      return !(!ee.lobbyLeaderboardInfo && !ee.lobbyManage)
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  39265: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      e: () => Be
    });
    const Be = 3,
      fe = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  39273: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      c: () => fe
    });
    let Be = () => null;

    function fe(ee) {
      Be = ee
    }

    function Ee(ee, Me) {
      return Be(ee, Me)
    }
  },
  43599: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => me,
      g: () => Ze,
      j: () => ue,
      l: () => Oe
    });
    var Be = Pe(26),
      fe = Pe(43607),
      Ee = Pe(38712),
      Ne = Pe(43609),
      Qe = Pe(43593),
      Fe = Pe(43611),
      ge = Pe(43622);

    function Ue(ee) {
      var Me, Pe;
      const Be = (0, Ee.e)();
      return Be ? null === (Me = (0, fe.b)(Be.api, ee[0], ee[1], ee[2])) || void 0 === Me || null === (Pe = Me.persisted) || void 0 === Pe ? void 0 : Pe.shared : void 0
    }

    function Ke(ee) {
      return `${ee[0]},${ee[1]},${ee[2]}`
    }
    const ke = new Map;
    let ie = null,
      de = 0;

    function me() {
      return de
    }

    function Oe(ee) {
      const Me = null !== ie && ie.key === Ke(ee.pos) ? ie.type : null;
      if (null === Me) return ee;
      let Pe = null;
      if ("Iron" === Me) {
        const {
          cachedPasskey: Me,
          ...Be
        } = Re(ee.pos);
        Pe = {
          iQ: null !== Me && void 0 !== Me ? Me : [0, 0, 0, 0],
          ...Be
        }
      }
      return {
        ...ee,
        type: Me,
        ironChest: Pe
      }
    }

    function Re(ee) {
      const Me = Ue(ee),
        Pe = null === Me || void 0 === Me ? void 0 : Me.ownerDbId,
        Be = function(ee) {
          var Me;
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ue(ee);
          const Be = Ke(ee),
            fe = ke.get(Be);
          return fe ? fe.lastOpened < (null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.passkeyLastUpdated) && void 0 !== Me ? Me : 0) ? (ke.delete(Be), null) : [...fe.iQ] : null
        }(ee, Me);
      return void 0 === Pe ? {
        cachedPasskey: Be
      } : {
        ownerDbId: Pe,
        cachedPasskey: Be
      }
    }(0, ge.j)(Ne.b, (ee => {
      const Me = (0, Fe.g)(Ne.b, ee);
      if (!(0, Fe.e)(Me) || Me.hB) return;
      if (de++, !Me.zB || null === Me.jB) return void(ie = null);
      const Pe = Ke(Me.jB);
      ie = {
        key: Pe,
        type: Me.cB
      }, null !== Me.sB && ke.set(Pe, {
        iQ: [...Me.sB],
        lastOpened: Date.now()
      })
    })), (0, ge.f)((() => {
      ke.clear(), ie = null, de++
    })), (0, ge.h)((() => {
      null !== ie && (ie = null, de++, Be.i.cU("chestToggleFromServer", !1, !0))
    }));
    const ue = {
        boardEditRequested: {
          watch: ee => (0, Be.j)("EditBoard", (Me => {
            let {
              pos: Pe
            } = Me;
            if (null === Pe) return void ee(null);
            const Be = (0, Ee.e)(),
              fe = (0, Ee.k)();
            Be && fe && ee(fe.readBoardToEdit(Be.api, Be.chunks, Pe))
          }))
        },
        ironChestOpenRequested: {
          watch: ee => (0, Be.j)("OpenIronChest", (Me => {
            let {
              pos: Pe
            } = Me;
            ee(function(ee) {
              return {
                pos: ee,
                ...Re(ee)
              }
            }(Pe))
          }))
        }
      },
      Ze = {
        writeOnBoard(ee) {
          var Me;
          let {
            pos: Pe,
            text: Be,
            LN: fe,
            textSize: Ne
          } = ee;
          null === (Me = (0, Ee.e)()) || void 0 === Me || Me.send(Qe.c.UpdateBoard, (0, Qe.Q)({
            VN: Pe,
            yN: Be,
            LN: fe,
            CN: Ne
          }))
        },
        writeBook(ee) {
          var Me;
          let {
            pages: Pe,
            title: Be,
            published: fe
          } = ee;
          null === (Me = (0, Ee.e)()) || void 0 === Me || Me.send(Qe.c.UpdateBook, (0, Qe.S)({
            wN: Pe,
            JN: Be,
            XN: fe
          }))
        },
        writeNameTag(ee) {
          var Me;
          null === (Me = (0, Ee.e)()) || void 0 === Me || Me.send(Qe.c.UpdateNameTag, ee)
        },
        setCustomLobbyBlock(ee) {
          let {
            pos: Me,
            blockName: Pe
          } = ee;
          const Be = (0, Ee.k)(),
            fe = (0, Ee.e)();
          Be && fe && fe.send(Qe.c.SetCustomLobbyBlock, (0, Qe.A)({
            bQ: Be.blockIdOf(Pe),
            DQ: Me
          }))
        }
      }
  },
  43627: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Fe,
      f: () => Ne,
      j: () => Qe
    });
    var Be = Pe(43585),
      fe = Pe(5934),
      Ee = Pe(38712);

    function Ne() {
      var ee;
      const Me = null === (ee = (0, Ee.e)()) || void 0 === ee ? void 0 : ee.api.localId;
      return void 0 === Me || Me === Be.Tc ? null : String(Me)
    }

    function Qe(ee) {
      const Me = (0, Ee.e)();
      if (null !== Me) return ee(Me);
      let Pe = null;
      const Be = (0, fe.o)((() => {
        const Me = (0, Ee.e)();
        null !== Me && null === Pe && (Be(), Pe = ee(Me))
      }));
      return () => {
        var ee;
        Be(), null === (ee = Pe) || void 0 === ee || ee()
      }
    }

    function Fe(ee, Me, Pe) {
      return {
        current: () => {
          const Pe = (0, Ee.e)();
          return null === Pe ? Me : ee(Pe)()
        },
        watch: Me => Qe((Be => {
          const fe = ee(Be);
          let Ee = fe();
          return Me(Ee), Pe((() => {
            const ee = fe();
            ee !== Ee && (Ee = ee, Me(ee))
          }))
        }))
      }
    }
  },
  43625: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge
    });
    var Be = Pe(38712),
      fe = Pe(43627),
      Ee = Pe(43634);

    function Ne() {
      var ee, Me;
      return null !== (ee = null === (Me = (0, Be.e)()) || void 0 === Me ? void 0 : Me.itemBridgeSources) && void 0 !== ee ? ee : Ee.c
    }

    function Qe(ee) {
      return {
        current: () => Ne().states[ee].current(),
        watch: Me => (0, fe.j)((Pe => {
          const Be = Pe.itemBridgeSources.states[ee];
          return Me(Be.current()), Be.watch(Me)
        }))
      }
    }

    function Fe(ee) {
      return {
        watch: Me => (0, fe.j)((Pe => Pe.itemBridgeSources.events[ee].watch(Me)))
      }
    }
    const ge = {
      states: {
        inventory: Qe("inventory"),
        hotbar: Qe("hotbar"),
        crafting: Qe("crafting"),
        heldItemAim: Qe("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Fe("hotbarSlotRequested"),
        hotbarScrolled: Fe("hotbarScrolled"),
        numberKeyPressed: Fe("numberKeyPressed"),
        inventoryDropRequested: Fe("inventoryDropRequested"),
        chestToggled: Fe("chestToggled"),
        chestRefreshed: Fe("chestRefreshed"),
        inventorySynced: Fe("inventorySynced"),
        enchantingTableOpened: Fe("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ee => Ne().commands.selectHotbarSlot(ee),
        removeInventoryItem: ee => Ne().commands.removeInventoryItem(ee),
        swapInventorySlots: ee => Ne().commands.swapInventorySlots(ee),
        moveInventoryItem: ee => Ne().commands.moveInventoryItem(ee),
        quickMoveInventoryItem: ee => Ne().commands.quickMoveInventoryItem(ee),
        closeChest: ee => Ne().commands.closeChest(ee),
        focusCrafting: ee => Ne().commands.focusCrafting(ee),
        craftRecipe: ee => Ne().commands.craftRecipe(ee),
        salvageItem: ee => Ne().commands.salvageItem(ee),
        enchantItem: ee => Ne().commands.enchantItem(ee)
      },
      queries: {
        enchantingOffer: ee => Ne().queries.enchantingOffer(ee)
      }
    }
  },
  43634: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Fe
    });
    var Be = Pe(42422),
      fe = Pe(39265);

    function Ee(ee) {
      return {
        current: () => ee,
        watch: () => () => {}
      }
    }

    function Ne() {}
    const Qe = Object.freeze([0, 0, 0]),
      Fe = {
        states: {
          health: Ee({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Ee({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Ee({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Ee({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Ee({}),
          creativeVisibility: Ee({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Ee(null),
          heldItemAim: Ee({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Ee(!1),
          gliderBoostFuel: Ee(0),
          flight: Ee({
            canFly: !1,
            flying: !1
          }),
          crafting: Ee({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Ee({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Ee({}),
          fullInventory: Ee(!1),
          crosshairTarget: Ee({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Ee(!0),
          freeCamera: Ee({
            allowed: !1,
            movesFly: !1
          }),
          replay: Ee(null),
          replayEdits: Ee(null),
          replayRecorder: Ee(fe.b),
          replayVideoExporting: Ee(!1)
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
          selectHotbarSlot: Ne,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Ne,
          setInventoryOpen: Ne,
          changeIronChestPasskey: Ne,
          dragReplayCamera: Ne,
          applyTemporaryThirdPerson: Ne,
          holdEmoteWheel: Ne,
          recordFlyingMiddleText: Ne,
          focusCrafting: Ne,
          craftRecipe: () => ({
            JQ: 0,
            dN: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Ne,
          setShopOpen: Ne,
          buyShopItem: Ne,
          lobbyManage: Ne,
          sendChatMessage: () => !1,
          ignorePlayer: Ne,
          reportPlayer: Ne,
          reportWorldCodeChat: Ne,
          requestDiscordReportKey: Ne,
          reportLobbyOrGame: Ne,
          playEmote: Ne,
          updateMyCosmetic: Ne,
          writeOnBoard: Ne,
          writeBook: Ne,
          writeNameTag: Ne,
          setCustomLobbyBlock: Ne,
          openIronChest: Ne,
          sendCodeCollab: Ne,
          clickCodeBlock: Ne,
          bindCustomButtonKeys: Ne,
          pressCustomButton: Ne,
          moveReplayFreecam: Ne,
          holdReplayFreecamVertical: Ne,
          respawn: Ne,
          wakeUp: Ne,
          requestLeaderboard: Ne,
          completeTask: Ne,
          setServerCookie: Ne,
          achievementRequest: Ne,
          answerUiRequest: Ne,
          chooseRewardedAd: Ne,
          setCameraZoom: Ne,
          setFreeCameraMovesFly: Ne,
          setBlockHighlight: Ne,
          setCrosshairInteractPrompt: Ne,
          setLookSensitivity: Ne,
          replayAction: Ne,
          setReplayPlaying: Ne,
          seekReplay: Ne,
          setReplayCameraMode: Ne,
          syncReplayCameraMode: Ne,
          setReplayCameraKeyframe: Ne,
          moveReplayCameraKeyframe: Ne,
          deleteReplayCameraKeyframes: Ne,
          setReplayPlaybackMark: Ne,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Ne,
          exportReplayVideo: Ne,
          toggleRecording: Ne,
          saveClip: Ne,
          setRecorderPrefs: Ne,
          setReplayViewerOpen: Ne
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Be.d,
          worldCodeAiGameState: () => Be.h
        },
        lookups: {
          localPos: () => Qe,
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
  43587: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ve,
      g: () => be,
      j: () => ne,
      k: () => De,
      l: () => re
    });
    var Be = Pe(41829),
      fe = Pe(1394),
      Ee = Pe(2293),
      Ne = Pe(2300),
      Qe = Pe(4737),
      Fe = Pe(39273),
      ge = Pe(1551),
      Ue = Pe(38712),
      Ke = Pe(5964),
      ke = Pe(3501),
      ie = Pe(43593),
      de = Pe(43599),
      me = Pe(43625);
    let Oe = null;

    function Re(ee) {
      const Me = new Map,
        Pe = Pe => {
          if ("string" !== typeof Pe) return;
          let Be = Me.get(Pe);
          return void 0 === Be && (Be = ee(Pe), void 0 !== Be && Me.set(Pe, Be)), Be
        };
      return new Proxy({}, {
        get: (ee, Me) => Pe(Me),
        has: (ee, Me) => void 0 !== Pe(Me)
      })
    }

    function ue(ee) {
      const Me = (0, Qe.e)(ee);
      return void 0 !== Me && (0, Qe.h)(Me) === ee
    }

    function Ze(ee) {
      var Me;
      const Pe = null === (Me = (0, Ue.e)()) || void 0 === Me ? void 0 : Me.tables;
      if (void 0 === Pe || !ue(ee)) return;
      const Be = {
          displayName: Pe.getDisplayName(ee)
        },
        fe = Pe.getItemStat(ee, "description");
      void 0 !== fe && null !== fe && (Be.description = fe);
      const {
        rootName: Ee
      } = Pe.getMetaInfo(ee);
      Ee !== ee && (Be.rootName = Ee);
      const Ne = Pe.getItemStat(ee, "armourReduction");
      return void 0 !== Ne && null !== Ne && (Be.armourReduction = Ne), Be
    }(0, Ue.o)((ee => {
      Oe = ee
    }));
    const Se = (0, Ne.g)("DisplayName", "Description");

    function re() {
      return Boolean(Ee.e.get("useInventory") && Ee.e.get("useFullInventory"))
    }
    let Ie = null;
    const De = {
        inventory: function() {
          const ee = me.b.states.inventory;
          let Me = null;
          const Pe = ee => {
            var Pe;
            return null === ee.chest ? ee : ((null === (Pe = Me) || void 0 === Pe ? void 0 : Pe.from) === ee && Me.chestVersion === (0, de.e)() || (Me = {
              from: ee,
              chestVersion: (0, de.e)(),
              view: {
                ...ee,
                chest: (0, de.l)(ee.chest)
              }
            }), Me.view)
          };
          return {
            current: () => Pe(ee.current()),
            watch: Me => ee.watch((ee => {
              Me(Pe(ee))
            }))
          }
        }(),
        crafting: me.b.states.crafting,
        stationItems: {
          current() {
            var ee;
            return (null === (ee = Ie) || void 0 === ee ? void 0 : ee.namesVersion) !== (0, Qe.j)() && (Ie = {
              namesVersion: (0, Qe.j)(),
              items: {
                enchantable: Re((ee => {
                  const Me = (0, Qe.e)(ee);
                  return void 0 !== Me && null !== Oe && Oe.enchantmentPerksOf(Me).length > 0 || void 0
                })),
                salvageable: Re((ee => !(!ue(ee) || null === (0, Fe.b)(ee)) || void 0))
              }
            }), Ie.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ee = null;
          const Me = () => {
            var Me;
            return (null === (Me = ee) || void 0 === Me ? void 0 : Me.namesVersion) !== (0, Qe.j)() && (ee = {
              namesVersion: (0, Qe.j)(),
              infos: Re(Ze)
            }), ee.infos
          };
          return {
            current: Me,
            watch: Pe => (0, Ne.s)((Be => {
              Be.some(Se) && (ee = null, Pe(Me()))
            }))
          }
        }(),
        creativeVisibility: (0, Ne.n)((function() {
          const ee = {};
          for (const fe of null !== (Me = null === (Pe = Oe) || void 0 === Pe ? void 0 : Pe.creativeItemIds()) && void 0 !== Me ? Me : []) {
            var Me, Pe, Ne, Fe;
            const ge = (0, Qe.h)(fe);
            if (void 0 === ge) continue;
            const Ue = null !== (Ne = Ee.e.get((0, Be.e)(ge, "showInCreativeInven"))) && void 0 !== Ne ? Ne : null === (Fe = Oe) || void 0 === Fe ? void 0 : Fe.showInCreativeInvenOf(fe);
            "boolean" === typeof Ue && (ee[ge] = Ue)
          }
          return {
            publicLobby: (0, fe.C)((0, ge.c)().lobbyName),
            shownInGame: ee
          }
        }), ["connectedGameChanged"], (0, Ne.g)("ShowInCreativeInven")),
        fullInventory: (0, Ne.n)(re, [], (0, Ne.j)("useInventory", "useFullInventory"))
      },
      be = {
        inventoryDropRequested: me.b.events.inventoryDropRequested,
        chestToggled: me.b.events.chestToggled,
        chestRefreshed: me.b.events.chestRefreshed,
        inventorySynced: me.b.events.inventorySynced,
        enchantingTableOpened: me.b.events.enchantingTableOpened
      },
      ve = {
        removeInventoryItem: me.b.commands.removeInventoryItem,
        swapInventorySlots: me.b.commands.swapInventorySlots,
        moveInventoryItem: me.b.commands.moveInventoryItem,
        quickMoveInventoryItem: me.b.commands.quickMoveInventoryItem,
        closeChest: me.b.commands.closeChest,
        setInventoryOpen(ee) {
          (0, Ke.h)(ke.A.InventoryOpen, ee ? ke.A.InventoryOpen : 0)
        },
        focusCrafting: me.b.commands.focusCrafting,
        craftRecipe: me.b.commands.craftRecipe,
        salvageItem: me.b.commands.salvageItem,
        enchantItem: me.b.commands.enchantItem,
        changeIronChestPasskey(ee) {
          var Me;
          let {
            pos: Pe,
            iQ: Be
          } = ee;
          null === (Me = (0, Ue.e)()) || void 0 === Me || Me.send(ie.c.ChangeIronChestPasskey, (0, ie.h)({
            jB: Pe,
            iQ: Be
          }))
        },
        openIronChest(ee) {
          var Me;
          let {
            pos: Pe,
            iQ: Be
          } = ee;
          null === (Me = (0, Ue.e)()) || void 0 === Me || Me.send(ie.c.OpenIronChest, (0, ie.v)({
            jB: Pe,
            iQ: Be
          }))
        }
      },
      ne = {
        enchantingOffer: me.b.queries.enchantingOffer
      }
  },
  38676: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      g: () => Ue,
      k: () => Ne,
      m: () => fe,
      o: () => Qe,
      p: () => ge
    });
    class Be extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function fe(ee) {
      return ee instanceof RangeError && /call stack/i.test(ee.message) || ee instanceof Error && "InternalError" === ee.name && /recursion/i.test(ee.message)
    }
    const Ee = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Ne(ee) {
      var Me;
      return ee instanceof WebAssembly.RuntimeError || ee instanceof Be || fe(ee) && Ee.test(null !== (Me = ee.stack) && void 0 !== Me ? Me : "")
    }

    function Qe(ee, Me) {
      if (Ne(ee)) throw ee;
      console.error(Me, ee)
    }

    function Fe(ee, Me, Pe, fe, Ee) {
      if (Me % fe !== 0 || Me + Pe > ee.byteLength) throw new Be(`${Ee}: ${Pe} bytes at ${Me}, ${fe}-aligned, outside ${ee.byteLength} bytes of memory`)
    }

    function ge(ee, Me, Pe, Be, fe) {
      return 0 === Pe ? null : (Fe(Me, Pe, Be * ee.BYTES_PER_ELEMENT, ee.BYTES_PER_ELEMENT, fe), new ee(Me, Pe, Be))
    }

    function Ue(ee, Me, Pe, Be, fe) {
      return 0 === Me ? null : (Fe(ee, Me, Pe, Be, fe), new DataView(ee, Me, Pe))
    }
  },
  38712: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be,
      d: () => Re,
      e: () => me,
      g: () => Oe,
      i: () => ke,
      j: () => ie,
      k: () => Ue,
      o: () => Ke,
      s: () => de
    });
    class Be extends Error {
      constructor(ee) {
        super(`the join's code did not load: ${ee instanceof Error?ee.message:String(ee)}`, {
          cause: ee
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ee || void 0 === ee ? void 0 : ee.request
      }
    }
    let fe = null,
      Ee = null,
      Ne = null;
    const Qe = [];
    let Fe = null;

    function ge(ee, Me) {
      try {
        ee(Me)
      } catch (Pe) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Pe)
      }
    }

    function Ue() {
      return Fe
    }

    function Ke(ee) {
      Qe.push(ee), null !== Fe && ge(ee, Fe)
    }

    function ke(ee) {
      return fe ??= Promise.all([Pe.e(89), Pe.e(119), Pe.e(92), Pe.e(177), Pe.e(95), Pe.e(236), Pe.e(267), Pe.e(118), Pe.e(256), Pe.e(136), Pe.e(98), Pe.e(319), Pe.e(97), Pe.e(235), Pe.e(53), Pe.e(190), Pe.e(222), Pe.e(224), Pe.e(292), Pe.e(137), Pe.e(110), Pe.e(73)]).then((() => Pe(44674))).then((Me => {
        Me.loadAudio(ee), Fe = Me;
        for (const ee of Qe) ge(ee, Me);
        return Me
      })).catch((ee => {
        throw fe = null, ee
      })), fe
    }
    async function ie(ee, Me) {
      try {
        const Pe = await ke(ee);
        await Pe.loadClientGame(Me)
      } catch (Pe) {
        throw new Be(Pe)
      }
    }

    function de(ee, Me) {
      Ee = {
        running: ee,
        shell: Me
      }
    }

    function me() {
      return Ne
    }
    async function Oe(ee) {
      const Me = Ee;
      if ((null === Me || void 0 === Me ? void 0 : Me.running) !== ee) throw new Error("the core's session has ended");
      const Pe = await ke(Me.shell.audio).catch((ee => {
        throw new Be(ee)
      }));
      if (null !== Ne) return Ne;
      if (Ee !== Me || ee.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Ne = Pe.startGameHost(ee, Me.shell), null === Ne) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Ne
    }

    function Re() {
      null !== Ne && (null !== Fe ? Fe.endGameHost(Ne) : Ne.closeGame()), Ne = null, Ee = null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);