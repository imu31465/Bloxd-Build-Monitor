export const id = 323;
export const ids = [323];
export const modules = {
  43740: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      f: () => qe
    });
    const Me = "The world isn't loaded, so no blocks can be seen.",
      qe = "The world isn't loaded, so nothing in it can be seen."
  },
  43681: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => he,
      g: () => de,
      i: () => Xe,
      j: () => ue
    });
    var Me = Ne(29),
      qe = Ne(43685),
      ye = Ne(41496),
      Ye = Ne(43694),
      te = Ne(43677),
      le = Ne(43698),
      se = Ne(43713);

    function Qe(ee) {
      var Pe, Ne;
      const Me = (0, ye.i)();
      return Me ? null === (Pe = (0, qe.c)(Me.api, ee[0], ee[1], ee[2])) || void 0 === Pe || null === (Ne = Pe.persisted) || void 0 === Ne ? void 0 : Ne.shared : void 0
    }

    function xe(ee) {
      return `${ee[0]},${ee[1]},${ee[2]}`
    }
    const Re = new Map;
    let Le = null,
      me = 0;

    function he() {
      return me
    }

    function ue(ee) {
      const Pe = null !== Le && Le.key === xe(ee.pos) ? Le.type : null;
      if (null === Pe) return ee;
      let Ne = null;
      if ("Iron" === Pe) {
        const {
          cachedPasskey: Pe,
          ...Me
        } = He(ee.pos);
        Ne = {
          XY: null !== Pe && void 0 !== Pe ? Pe : [0, 0, 0, 0],
          ...Me
        }
      }
      return {
        ...ee,
        type: Pe,
        ironChest: Ne
      }
    }

    function He(ee) {
      const Pe = Qe(ee),
        Ne = null === Pe || void 0 === Pe ? void 0 : Pe.ownerDbId,
        Me = function(ee) {
          var Pe;
          let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe(ee);
          const Me = xe(ee),
            qe = Re.get(Me);
          return qe ? qe.lastOpened < (null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.passkeyLastUpdated) && void 0 !== Pe ? Pe : 0) ? (Re.delete(Me), null) : [...qe.XY] : null
        }(ee, Pe);
      return void 0 === Ne ? {
        cachedPasskey: Me
      } : {
        ownerDbId: Ne,
        cachedPasskey: Me
      }
    }(0, se.o)(Ye.e, (ee => {
      const Pe = (0, le.g)(Ye.e, ee);
      if (!(0, le.e)(Pe) || Pe.zP) return;
      if (me++, !Pe.FP || null === Pe.jP) return void(Le = null);
      const Ne = xe(Pe.jP);
      Le = {
        key: Ne,
        type: Pe.ZP
      }, null !== Pe.KP && Re.set(Ne, {
        XY: [...Pe.KP],
        lastOpened: Date.now()
      })
    })), (0, se.h)((() => {
      Re.clear(), Le = null, me++
    })), (0, se.k)((() => {
      Me.l.Dx("gameConnectionResumed"), null !== Le && (Le = null, me++, Me.l.Dx("chestToggleFromServer", !1, !0))
    }));
    const Xe = {
        boardEditRequested: {
          watch: ee => (0, Me.m)("EditBoard", (Pe => {
            let {
              pos: Ne
            } = Pe;
            if (null === Ne) return void ee(null);
            const Me = (0, ye.i)(),
              qe = (0, ye.n)();
            Me && qe && ee(qe.readBoardToEdit(Me.api, Me.chunks, Ne))
          }))
        },
        ironChestOpenRequested: {
          watch: ee => (0, Me.m)("OpenIronChest", (Pe => {
            let {
              pos: Ne
            } = Pe;
            ee(function(ee) {
              return {
                pos: ee,
                ...He(ee)
              }
            }(Ne))
          }))
        }
      },
      de = {
        writeOnBoard(ee) {
          var Pe;
          let {
            pos: Ne,
            text: Me,
            Ot: qe,
            textSize: Ye
          } = ee;
          null === (Pe = (0, ye.i)()) || void 0 === Pe || Pe.send(te.e.UpdateBoard, (0, te.Y)({
            Ct: Ne,
            ft: Me,
            Ot: qe,
            ct: Ye
          }))
        },
        writeBook(ee) {
          var Pe;
          let {
            pages: Ne,
            title: Me,
            published: qe
          } = ee;
          null === (Pe = (0, ye.i)()) || void 0 === Pe || Pe.send(te.e.UpdateBook, (0, te.$)({
            Xx: Ne,
            Vx: Me,
            Fx: qe
          }))
        },
        writeNameTag(ee) {
          var Pe;
          null === (Pe = (0, ye.i)()) || void 0 === Pe || Pe.send(te.e.UpdateNameTag, ee)
        },
        setCustomLobbyBlock(ee) {
          let {
            pos: Pe,
            blockName: Ne
          } = ee;
          const Me = (0, ye.n)(),
            qe = (0, ye.i)();
          Me && qe && qe.send(te.e.SetCustomLobbyBlock, (0, te.L)({
            xt: Me.blockIdOf(Ne),
            Qt: Pe
          }))
        }
      }
  },
  43727: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe,
      e: () => Ye,
      g: () => Qe
    });
    var Me = Ne(43666),
      qe = Ne(7832),
      ye = Ne(41496);

    function Ye() {
      var ee;
      const Pe = null === (ee = (0, ye.i)()) || void 0 === ee ? void 0 : ee.api.localId;
      return void 0 === Pe || Pe === Me.$c ? null : String(Pe)
    }
    const te = new Set;
    let le = null;

    function se() {
      const ee = (0, ye.i)();
      if (null === ee) return;
      let Pe = null;
      for (const Me of te) try {
        Me.follow(ee)
      } catch (Ne) {
        Pe ??= {
          error: Ne
        }
      }
      if (null !== Pe) throw Pe.error
    }

    function Qe(ee) {
      let Pe = null,
        Ne = null,
        Me = !1;
      const Ye = {
        follow(qe) {
          if (Me || qe === Pe) return;
          const ye = Ne;
          if (Pe = qe, Ne = null, null === ye || void 0 === ye || ye(), Me) return;
          const Ye = ee(qe);
          Me ? Ye() : Ne = Ye
        }
      };
      te.add(Ye), le ??= (0, qe.s)(se);
      const Qe = () => {
          var ee;
          (Me = !0, te.delete(Ye), 0 === te.size) && (null === (ee = le) || void 0 === ee || ee(), le = null);
          const qe = Ne;
          Pe = null, Ne = null, null === qe || void 0 === qe || qe()
        },
        xe = (0, ye.i)();
      if (null !== xe) try {
        Ye.follow(xe)
      } catch (Re) {
        throw Qe(), Re
      }
      return Qe
    }

    function xe(ee, Pe, Ne) {
      return {
        current: () => {
          const Ne = (0, ye.i)();
          return null === Ne ? Pe : ee(Ne)()
        },
        watch: Pe => Qe((Me => {
          const qe = ee(Me);
          let ye = qe();
          return Pe(ye), Ne((() => {
            const ee = qe();
            ee !== ye && (ye = ee, Pe(ee))
          }))
        }))
      }
    }
  },
  43722: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => se
    });
    var Me = Ne(41496),
      qe = Ne(43727),
      ye = Ne(43731);

    function Ye() {
      var ee, Pe;
      return null !== (ee = null === (Pe = (0, Me.i)()) || void 0 === Pe ? void 0 : Pe.itemBridgeSources) && void 0 !== ee ? ee : ye.d
    }

    function te(ee) {
      return {
        current: () => Ye().states[ee].current(),
        watch: Pe => (0, qe.g)((Ne => {
          const Me = Ne.itemBridgeSources.states[ee];
          return Pe(Me.current()), Me.watch(Pe)
        }))
      }
    }

    function le(ee) {
      return {
        watch: Pe => (0, qe.g)((Ne => Ne.itemBridgeSources.events[ee].watch(Pe)))
      }
    }
    const se = {
      states: {
        inventory: te("inventory"),
        hotbar: te("hotbar"),
        crafting: te("crafting"),
        heldItemAim: te("heldItemAim")
      },
      events: {
        hotbarSlotRequested: le("hotbarSlotRequested"),
        hotbarScrolled: le("hotbarScrolled"),
        numberKeyPressed: le("numberKeyPressed"),
        inventoryDropRequested: le("inventoryDropRequested"),
        chestToggled: le("chestToggled"),
        chestRefreshed: le("chestRefreshed"),
        inventorySynced: le("inventorySynced"),
        enchantingTableOpened: le("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ee => Ye().commands.selectHotbarSlot(ee),
        removeInventoryItem: ee => Ye().commands.removeInventoryItem(ee),
        swapInventorySlots: ee => Ye().commands.swapInventorySlots(ee),
        moveInventoryItem: ee => Ye().commands.moveInventoryItem(ee),
        quickMoveInventoryItem: ee => Ye().commands.quickMoveInventoryItem(ee),
        closeChest: ee => Ye().commands.closeChest(ee),
        focusCrafting: ee => Ye().commands.focusCrafting(ee),
        craftRecipe: ee => Ye().commands.craftRecipe(ee),
        salvageItem: ee => Ye().commands.salvageItem(ee),
        enchantItem: ee => Ye().commands.enchantItem(ee)
      },
      queries: {
        enchantingOffer: ee => Ye().queries.enchantingOffer(ee)
      }
    }
  },
  43731: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le
    });
    var Me = Ne(43740),
      qe = Ne(42115);

    function ye(ee) {
      return {
        current: () => ee,
        watch: () => () => {}
      }
    }

    function Ye() {}
    const te = Object.freeze([0, 0, 0]),
      le = {
        states: {
          health: ye({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: ye({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: ye({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: ye({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: ye({}),
          creativeVisibility: ye({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: ye(null),
          heldItemAim: ye({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: ye(!1),
          gliderBoostFuel: ye(0),
          flight: ye({
            canFly: !1,
            flying: !1
          }),
          crafting: ye({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: ye({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: ye({}),
          fullInventory: ye(!1),
          crosshairTarget: ye({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: ye(!0),
          freeCamera: ye({
            allowed: !1,
            movesFly: !1
          }),
          replay: ye(null),
          replayEdits: ye(null),
          replayRecorder: ye(qe.b),
          replayVideoExporting: ye(!1)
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
          selectHotbarSlot: Ye,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Ye,
          setInventoryOpen: Ye,
          changeIronChestPasskey: Ye,
          dragReplayCamera: Ye,
          applyTemporaryThirdPerson: Ye,
          holdEmoteWheel: Ye,
          recordFlyingMiddleText: Ye,
          focusCrafting: Ye,
          craftRecipe: () => ({
            ux: 0,
            el: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Ye,
          setShopOpen: Ye,
          buyShopItem: Ye,
          saveBedwarsQuickBuy: Ye,
          setLobbyPromoShown: Ye,
          lobbyManage: Ye,
          sendChatMessage: () => !1,
          ignorePlayer: Ye,
          reportPlayer: Ye,
          reportWorldCodeChat: Ye,
          requestDiscordReportKey: Ye,
          reportLobbyOrGame: Ye,
          playEmote: Ye,
          updateMyCosmetic: Ye,
          writeOnBoard: Ye,
          writeBook: Ye,
          writeNameTag: Ye,
          setCustomLobbyBlock: Ye,
          openIronChest: Ye,
          sendCodeCollab: Ye,
          clickCodeBlock: Ye,
          bindCustomButtonKeys: Ye,
          pressCustomButton: Ye,
          moveReplayFreecam: Ye,
          holdReplayFreecamVertical: Ye,
          respawn: Ye,
          wakeUp: Ye,
          requestLeaderboard: Ye,
          completeTask: Ye,
          setServerCookie: Ye,
          achievementRequest: Ye,
          answerUiRequest: Ye,
          chooseRewardedAd: Ye,
          answerCreatorPurchase: Ye,
          setCameraZoom: Ye,
          setFreeCameraMovesFly: Ye,
          setBlockHighlight: Ye,
          setCrosshairInteractPrompt: Ye,
          setLookSensitivity: Ye,
          replayAction: Ye,
          setReplayPlaying: Ye,
          seekReplay: Ye,
          setReplayCameraMode: Ye,
          syncReplayCameraMode: Ye,
          setReplayCameraKeyframe: Ye,
          moveReplayCameraKeyframe: Ye,
          deleteReplayCameraKeyframes: Ye,
          setReplayPlaybackMark: Ye,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Ye,
          exportReplayVideo: Ye,
          toggleRecording: Ye,
          saveClip: Ye,
          setRecorderPrefs: Ye,
          setReplayViewerOpen: Ye
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Me.e,
          worldCodeAiGameState: () => Me.f
        },
        lookups: {
          localPos: () => te,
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
  43675: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ke,
      g: () => je,
      h: () => ze,
      j: () => Ze,
      k: () => Fe
    });
    var Me = Ne(43747),
      qe = Ne(437),
      ye = Ne(2676),
      Ye = Ne(2684),
      te = Ne(6316),
      le = Ne(42122),
      se = Ne(1818),
      Qe = Ne(41496),
      xe = Ne(7721),
      Re = Ne(4223),
      Le = Ne(43677),
      me = Ne(43681),
      he = Ne(43722);
    let ue = null;

    function He(ee) {
      const Pe = new Map,
        Ne = Ne => {
          if ("string" !== typeof Ne) return;
          let Me = Pe.get(Ne);
          return void 0 === Me && (Me = ee(Ne), void 0 !== Me && Pe.set(Ne, Me)), Me
        };
      return new Proxy({}, {
        get: (ee, Pe) => Ne(Pe),
        has: (ee, Pe) => void 0 !== Ne(Pe)
      })
    }

    function Xe(ee) {
      const Pe = (0, te.c)(ee);
      return void 0 !== Pe && (0, te.d)(Pe) === ee
    }

    function de(ee) {
      var Pe;
      const Ne = null === (Pe = (0, Qe.i)()) || void 0 === Pe ? void 0 : Pe.tables;
      if (void 0 === Ne || !Xe(ee)) return;
      const Me = {
          displayName: Ne.getDisplayName(ee)
        },
        qe = Ne.getItemStat(ee, "description");
      void 0 !== qe && null !== qe && (Me.description = qe);
      const {
        rootName: ye
      } = Ne.getMetaInfo(ee);
      ye !== ee && (Me.rootName = ye);
      const Ye = Ne.getItemStat(ee, "armourReduction");
      return void 0 !== Ye && null !== Ye && (Me.armourReduction = Ye), Me
    }(0, Qe.o)((ee => {
      ue = ee
    }));
    const Ve = (0, Ye.f)("DisplayName", "Description");

    function Fe() {
      return Boolean(ye.b.get("useInventory") && ye.b.get("useFullInventory"))
    }
    let Se = null;
    const Ze = {
        inventory: function() {
          const ee = he.e.states.inventory;
          let Pe = null;
          const Ne = ee => {
            var Ne;
            return null === ee.chest ? ee : ((null === (Ne = Pe) || void 0 === Ne ? void 0 : Ne.from) === ee && Pe.chestVersion === (0, me.e)() || (Pe = {
              from: ee,
              chestVersion: (0, me.e)(),
              view: {
                ...ee,
                chest: (0, me.j)(ee.chest)
              }
            }), Pe.view)
          };
          return {
            current: () => Ne(ee.current()),
            watch: Pe => ee.watch((ee => {
              Pe(Ne(ee))
            }))
          }
        }(),
        crafting: he.e.states.crafting,
        stationItems: {
          current() {
            var ee;
            return (null === (ee = Se) || void 0 === ee ? void 0 : ee.namesVersion) !== (0, te.h)() && (Se = {
              namesVersion: (0, te.h)(),
              items: {
                enchantable: He((ee => {
                  const Pe = (0, te.c)(ee);
                  return void 0 !== Pe && null !== ue && ue.enchantmentPerksOf(Pe).length > 0 || void 0
                })),
                salvageable: He((ee => !(!Xe(ee) || null === (0, le.e)(ee)) || void 0))
              }
            }), Se.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ee = null;
          const Pe = () => {
            var Pe;
            return (null === (Pe = ee) || void 0 === Pe ? void 0 : Pe.namesVersion) !== (0, te.h)() && (ee = {
              namesVersion: (0, te.h)(),
              infos: He(de)
            }), ee.infos
          };
          return {
            current: Pe,
            watch: Ne => (0, Ye.o)((Me => {
              Me.some(Ve) && (ee = null, Ne(Pe()))
            }))
          }
        }(),
        creativeVisibility: (0, Ye.h)((function() {
          const ee = {};
          for (const qe of null !== (Pe = null === (Ne = ue) || void 0 === Ne ? void 0 : Ne.creativeItemIds()) && void 0 !== Pe ? Pe : []) {
            var Pe, Ne, Ye, le;
            const se = (0, te.d)(qe);
            if (void 0 === se) continue;
            const Qe = null !== (Ye = ye.b.get((0, Me.h)(se, "showInCreativeInven"))) && void 0 !== Ye ? Ye : null === (le = ue) || void 0 === le ? void 0 : le.showInCreativeInvenOf(qe);
            "boolean" === typeof Qe && (ee[se] = Qe)
          }
          return {
            publicLobby: (0, qe.z)((0, se.e)().lobbyName),
            shownInGame: ee
          }
        }), ["connectedGameChanged"], (0, Ye.f)("ShowInCreativeInven")),
        fullInventory: (0, Ye.h)(Fe, [], (0, Ye.g)("useInventory", "useFullInventory"))
      },
      je = {
        inventoryDropRequested: he.e.events.inventoryDropRequested,
        chestToggled: he.e.events.chestToggled,
        chestRefreshed: he.e.events.chestRefreshed,
        inventorySynced: he.e.events.inventorySynced,
        enchantingTableOpened: he.e.events.enchantingTableOpened
      },
      Ke = {
        removeInventoryItem: he.e.commands.removeInventoryItem,
        swapInventorySlots: he.e.commands.swapInventorySlots,
        moveInventoryItem: he.e.commands.moveInventoryItem,
        quickMoveInventoryItem: he.e.commands.quickMoveInventoryItem,
        closeChest: he.e.commands.closeChest,
        setInventoryOpen(ee) {
          (0, xe.i)(Re.u.InventoryOpen, ee ? Re.u.InventoryOpen : 0)
        },
        focusCrafting: he.e.commands.focusCrafting,
        craftRecipe: he.e.commands.craftRecipe,
        salvageItem: he.e.commands.salvageItem,
        enchantItem: he.e.commands.enchantItem,
        changeIronChestPasskey(ee) {
          var Pe;
          let {
            pos: Ne,
            XY: Me
          } = ee;
          null === (Pe = (0, Qe.i)()) || void 0 === Pe || Pe.send(Le.e.ChangeIronChestPasskey, (0, Le.m)({
            jP: Ne,
            XY: Me
          }))
        },
        openIronChest(ee) {
          var Pe;
          let {
            pos: Ne,
            XY: Me
          } = ee;
          null === (Pe = (0, Qe.i)()) || void 0 === Pe || Pe.send(Le.e.OpenIronChest, (0, Le.F)({
            jP: Ne,
            XY: Me
          }))
        }
      },
      ze = {
        enchantingOffer: he.e.queries.enchantingOffer
      }
  },
  43685: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      f: () => le,
      g: () => te
    });
    var Me = Ne(1609),
      qe = Ne(43666);
    const ye = new TextDecoder,
      Ye = new TextEncoder;

    function te(ee, Pe) {
      const Ne = ee.queries.entityName(Pe);
      if (Ne === qe.Mc) return;
      const Ye = ee.memoryData(ee.scratch(), 4 + Ne, 4, "entity_name's answer");
      if (!Ye) return;
      const te = Ye.getUint32(0, !0),
        le = ye.decode(new Uint8Array(Ye.buffer, Ye.byteOffset + 4, Ne));
      return (0, Me.d)(le, !1, te === qe.Qd ? null : te)
    }

    function le(ee, Pe, Ne) {
      const Me = Ye.encode(Ne);
      if (Me.length > qe.Fb) return !1;
      const ye = ee.memoryView(Uint8Array, ee.scratch(), Me.length, "has_effect's name");
      return !!ye && (ye.set(Me), 1 === ee.queries.hasEffect(Pe, Me.length))
    }

    function se(ee, Pe, Ne, Me) {
      const Ye = ee.queries.blockData(Pe, Ne, Me);
      if (Ye === qe.Mc) return;
      const te = ee.memoryView(Uint8Array, ee.scratch(), Ye, "block_data's answer");
      return te ? JSON.parse(ye.decode(te)) : void 0
    }
  },
  41447: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      c: () => Qe,
      e: () => Ye,
      h: () => qe,
      k: () => te,
      m: () => se
    });
    class Me extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function qe(ee) {
      return ee instanceof RangeError && /call stack/i.test(ee.message) || ee instanceof Error && "InternalError" === ee.name && /recursion/i.test(ee.message)
    }
    const ye = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Ye(ee) {
      var Pe;
      return ee instanceof WebAssembly.RuntimeError || ee instanceof Me || qe(ee) && ye.test(null !== (Pe = ee.stack) && void 0 !== Pe ? Pe : "")
    }

    function te(ee, Pe) {
      if (Ye(ee)) throw ee;
      console.error(Pe, ee)
    }

    function le(ee, Pe, Ne, qe, ye) {
      if (Pe % qe !== 0 || Pe + Ne > ee.byteLength) throw new Me(`${ye}: ${Ne} bytes at ${Pe}, ${qe}-aligned, outside ${ee.byteLength} bytes of memory`)
    }

    function se(ee, Pe, Ne, Me, qe) {
      return 0 === Ne ? null : (le(Pe, Ne, Me * ee.BYTES_PER_ELEMENT, ee.BYTES_PER_ELEMENT, qe), new ee(Pe, Ne, Me))
    }

    function Qe(ee, Pe, Ne, Me, qe) {
      return 0 === Pe ? null : (le(ee, Pe, Ne, Me, qe), new DataView(ee, Pe, Ne))
    }
  },
  41496: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me,
      f: () => He,
      i: () => he,
      j: () => ue,
      k: () => Re,
      l: () => Le,
      n: () => Qe,
      o: () => xe,
      r: () => me
    });
    class Me extends Error {
      constructor(ee) {
        super(`the join's code did not load: ${ee instanceof Error?ee.message:String(ee)}`, {
          cause: ee
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ee || void 0 === ee ? void 0 : ee.request
      }
    }
    let qe = null,
      ye = null,
      Ye = null;
    const te = [];
    let le = null;

    function se(ee, Pe) {
      try {
        ee(Pe)
      } catch (Ne) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Ne)
      }
    }

    function Qe() {
      return le
    }

    function xe(ee) {
      null === le ? te.push(ee) : se(ee, le)
    }

    function Re(ee) {
      return qe ??= Promise.all([Ne.e(104), Ne.e(139), Ne.e(219), Ne.e(110), Ne.e(260), Ne.e(296), Ne.e(137), Ne.e(315), Ne.e(132), Ne.e(351), Ne.e(294), Ne.e(352), Ne.e(115), Ne.e(116), Ne.e(264), Ne.e(61), Ne.e(128), Ne.e(363), Ne.e(337), Ne.e(354), Ne.e(168), Ne.e(314), Ne.e(355), Ne.e(84)]).then((() => Ne(46231))).then((Pe => {
        Pe.loadAudio(ee), le = Pe;
        for (const ee of te.splice(0)) se(ee, Pe);
        return Pe
      })).catch((ee => {
        throw qe = null, ee
      })), qe
    }
    async function Le(ee, Pe) {
      try {
        const Ne = await Re(ee);
        await Ne.loadClientGame(Pe)
      } catch (Ne) {
        throw new Me(Ne)
      }
    }

    function me(ee, Pe) {
      ye = {
        running: ee,
        shell: Pe
      }
    }

    function he() {
      return Ye
    }
    async function ue(ee) {
      const Pe = ye;
      if ((null === Pe || void 0 === Pe ? void 0 : Pe.running) !== ee) throw new Error("the core's session has ended");
      const Ne = await Re(Pe.shell.audio).catch((ee => {
        throw new Me(ee)
      }));
      if (null !== Ye) return Ye;
      if (ye !== Pe || ee.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Ye = Ne.startGameHost(ee, Pe.shell), null === Ye) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Ye
    }

    function He() {
      null !== Ye && (null !== le ? le.endGameHost(Ye) : Ye.closeGame()), Ye = null, ye = null
    }
  },
  43747: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      h: () => te
    });
    var Me = Ne(459),
      qe = Ne(9818);
    const ye = new Set(qe.l),
      Ye = new Map;

    function te(ee, Pe) {
      let Ne = Ye.get(Pe);
      void 0 === Ne && (Ne = new Map, Ye.set(Pe, Ne));
      let qe = Ne.get(ee);
      return void 0 === qe && (qe = `${ee}${(0,Me.s)(Pe)}`, Ne.set(ee, qe)), qe
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);