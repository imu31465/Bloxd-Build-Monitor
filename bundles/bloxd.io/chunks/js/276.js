export const id = 276;
export const ids = [276];
export const modules = {
  43857: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le,
      h: () => Me
    });
    const le = "The world isn't loaded, so no blocks can be seen.",
      Me = "The world isn't loaded, so nothing in it can be seen."
  },
  43116: (ee, Qe, je) => {
    function le(ee) {
      return !(!ee.lobbyLeaderboardInfo && !ee.lobbyManage)
    }
    je.d(Qe, {
      d: () => le
    })
  },
  40581: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => le
    });
    const le = 3,
      Me = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40583: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => Me
    });
    let le = () => null;

    function Me(ee) {
      le = ee
    }

    function ae(ee, Qe) {
      return le(ee, Qe)
    }
  },
  45040: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => fe,
      g: () => pe,
      j: () => me,
      m: () => Ne
    });
    var le = je(28),
      Me = je(45049),
      ae = je(39735),
      Re = je(45057),
      ne = je(45036),
      Ye = je(45066),
      re = je(45080);

    function oe(ee) {
      var Qe, je;
      const le = (0, ae.k)();
      return le ? null === (Qe = (0, Me.c)(le.api, ee[0], ee[1], ee[2])) || void 0 === Qe || null === (je = Qe.persisted) || void 0 === je ? void 0 : je.shared : void 0
    }

    function Ke(ee) {
      return `${ee[0]},${ee[1]},${ee[2]}`
    }
    const ie = new Map;
    let Ae = null,
      we = 0;

    function fe() {
      return we
    }

    function Ne(ee) {
      const Qe = null !== Ae && Ae.key === Ke(ee.pos) ? Ae.type : null;
      if (null === Qe) return ee;
      let je = null;
      if ("Iron" === Qe) {
        const {
          cachedPasskey: Qe,
          ...le
        } = Pe(ee.pos);
        je = {
          DR: null !== Qe && void 0 !== Qe ? Qe : [0, 0, 0, 0],
          ...le
        }
      }
      return {
        ...ee,
        type: Qe,
        ironChest: je
      }
    }

    function Pe(ee) {
      const Qe = oe(ee),
        je = null === Qe || void 0 === Qe ? void 0 : Qe.ownerDbId,
        le = function(ee) {
          var Qe;
          let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oe(ee);
          const le = Ke(ee),
            Me = ie.get(le);
          return Me ? Me.lastOpened < (null !== (Qe = null === je || void 0 === je ? void 0 : je.passkeyLastUpdated) && void 0 !== Qe ? Qe : 0) ? (ie.delete(le), null) : [...Me.DR] : null
        }(ee, Qe);
      return void 0 === je ? {
        cachedPasskey: le
      } : {
        ownerDbId: je,
        cachedPasskey: le
      }
    }(0, re.g)(Re.e, (ee => {
      const Qe = (0, Ye.c)(Re.e, ee);
      if (!(0, Ye.b)(Qe) || Qe.Ca) return;
      if (we++, !Qe.Ta || null === Qe.Ja) return void(Ae = null);
      const je = Ke(Qe.Ja);
      Ae = {
        key: je,
        type: Qe.qa
      }, null !== Qe.Wa && ie.set(je, {
        DR: [...Qe.Wa],
        lastOpened: Date.now()
      })
    })), (0, re.c)((() => {
      ie.clear(), Ae = null, we++
    })), (0, re.f)((() => {
      null !== Ae && (Ae = null, we++, le.i.iK("chestToggleFromServer", !1, !0))
    }));
    const me = {
        boardEditRequested: {
          watch: ee => (0, le.k)("EditBoard", (Qe => {
            let {
              pos: je
            } = Qe;
            if (null === je) return void ee(null);
            const le = (0, ae.k)(),
              Me = (0, ae.v)();
            le && Me && ee(Me.readBoardToEdit(le.api, le.chunks, je))
          }))
        },
        ironChestOpenRequested: {
          watch: ee => (0, le.k)("OpenIronChest", (Qe => {
            let {
              pos: je
            } = Qe;
            ee(function(ee) {
              return {
                pos: ee,
                ...Pe(ee)
              }
            }(je))
          }))
        }
      },
      pe = {
        writeOnBoard(ee) {
          var Qe;
          let {
            pos: je,
            text: le,
            dr: Me,
            textSize: Re
          } = ee;
          null === (Qe = (0, ae.k)()) || void 0 === Qe || Qe.send(ne.e.UpdateBoard, (0, ne.db)({
            sr: je,
            br: le,
            dr: Me,
            kr: Re
          }))
        },
        writeBook(ee) {
          var Qe;
          let {
            pages: je,
            title: le,
            published: Me
          } = ee;
          null === (Qe = (0, ae.k)()) || void 0 === Qe || Qe.send(ne.e.UpdateBook, (0, ne.gb)({
            Co: je,
            yo: le,
            Io: Me
          }))
        },
        writeNameTag(ee) {
          var Qe;
          null === (Qe = (0, ae.k)()) || void 0 === Qe || Qe.send(ne.e.UpdateNameTag, ee)
        },
        setCustomLobbyBlock(ee) {
          let {
            pos: Qe,
            blockName: je
          } = ee;
          const le = (0, ae.v)(),
            Me = (0, ae.k)();
          le && Me && Me.send(ne.e.SetCustomLobbyBlock, (0, ne.R)({
            ER: le.blockIdOf(je),
            xR: Qe
          }))
        }
      }
  },
  45092: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      f: () => Re,
      i: () => ne
    });
    var le = je(45026),
      Me = je(6823),
      ae = je(39735);

    function Re() {
      var ee;
      const Qe = null === (ee = (0, ae.k)()) || void 0 === ee ? void 0 : ee.api.localId;
      return void 0 === Qe || Qe === le.Nc ? null : String(Qe)
    }

    function ne(ee) {
      const Qe = (0, ae.k)();
      if (null !== Qe) return ee(Qe);
      let je = null;
      const le = (0, Me.x)((() => {
        const Qe = (0, ae.k)();
        null !== Qe && null === je && (le(), je = ee(Qe))
      }));
      return () => {
        var ee;
        le(), null === (ee = je) || void 0 === ee || ee()
      }
    }

    function Ye(ee, Qe, je) {
      return {
        current: () => {
          const je = (0, ae.k)();
          return null === je ? Qe : ee(je)()
        },
        watch: Qe => ne((le => {
          const Me = ee(le);
          let ae = Me();
          return Qe(ae), je((() => {
            const ee = Me();
            ee !== ae && (ae = ee, Qe(ee))
          }))
        }))
      }
    }
  },
  45084: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(39735),
      Me = je(45092),
      ae = je(45099);

    function Re() {
      var ee, Qe;
      return null !== (ee = null === (Qe = (0, le.k)()) || void 0 === Qe ? void 0 : Qe.itemBridgeSources) && void 0 !== ee ? ee : ae.d
    }

    function ne(ee) {
      return {
        current: () => Re().states[ee].current(),
        watch: Qe => (0, Me.i)((je => {
          const le = je.itemBridgeSources.states[ee];
          return Qe(le.current()), le.watch(Qe)
        }))
      }
    }

    function Ye(ee) {
      return {
        watch: Qe => (0, Me.i)((je => je.itemBridgeSources.events[ee].watch(Qe)))
      }
    }
    const re = {
      states: {
        inventory: ne("inventory"),
        hotbar: ne("hotbar"),
        crafting: ne("crafting"),
        heldItemAim: ne("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Ye("hotbarSlotRequested"),
        hotbarScrolled: Ye("hotbarScrolled"),
        numberKeyPressed: Ye("numberKeyPressed"),
        inventoryDropRequested: Ye("inventoryDropRequested"),
        chestToggled: Ye("chestToggled"),
        chestRefreshed: Ye("chestRefreshed"),
        inventorySynced: Ye("inventorySynced"),
        enchantingTableOpened: Ye("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: ee => Re().commands.selectHotbarSlot(ee),
        removeInventoryItem: ee => Re().commands.removeInventoryItem(ee),
        swapInventorySlots: ee => Re().commands.swapInventorySlots(ee),
        moveInventoryItem: ee => Re().commands.moveInventoryItem(ee),
        quickMoveInventoryItem: ee => Re().commands.quickMoveInventoryItem(ee),
        closeChest: ee => Re().commands.closeChest(ee),
        focusCrafting: ee => Re().commands.focusCrafting(ee),
        craftRecipe: ee => Re().commands.craftRecipe(ee),
        salvageItem: ee => Re().commands.salvageItem(ee),
        enchantItem: ee => Re().commands.enchantItem(ee)
      },
      queries: {
        enchantingOffer: ee => Re().queries.enchantingOffer(ee)
      }
    }
  },
  45099: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye
    });
    var le = je(43857),
      Me = je(40581);

    function ae(ee) {
      return {
        current: () => ee,
        watch: () => () => {}
      }
    }

    function Re() {}
    const ne = Object.freeze([0, 0, 0]),
      Ye = {
        states: {
          health: ae({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: ae({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: ae({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: ae({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: ae({}),
          creativeVisibility: ae({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: ae(null),
          heldItemAim: ae({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: ae(!1),
          gliderBoostFuel: ae(0),
          flight: ae({
            canFly: !1,
            flying: !1
          }),
          crafting: ae({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: ae({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: ae({}),
          fullInventory: ae(!1),
          crosshairTarget: ae({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: ae(!0),
          freeCamera: ae({
            allowed: !1,
            movesFly: !1
          }),
          replay: ae(null),
          replayEdits: ae(null),
          replayRecorder: ae(Me.c),
          replayVideoExporting: ae(!1)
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
          selectHotbarSlot: Re,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Re,
          setInventoryOpen: Re,
          changeIronChestPasskey: Re,
          dragReplayCamera: Re,
          applyTemporaryThirdPerson: Re,
          holdEmoteWheel: Re,
          recordFlyingMiddleText: Re,
          focusCrafting: Re,
          craftRecipe: () => ({
            ko: 0,
            ZR: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Re,
          setShopOpen: Re,
          buyShopItem: Re,
          saveBedwarsQuickBuy: Re,
          lobbyManage: Re,
          sendChatMessage: () => !1,
          ignorePlayer: Re,
          reportPlayer: Re,
          reportWorldCodeChat: Re,
          requestDiscordReportKey: Re,
          reportLobbyOrGame: Re,
          playEmote: Re,
          updateMyCosmetic: Re,
          writeOnBoard: Re,
          writeBook: Re,
          writeNameTag: Re,
          setCustomLobbyBlock: Re,
          openIronChest: Re,
          sendCodeCollab: Re,
          clickCodeBlock: Re,
          bindCustomButtonKeys: Re,
          pressCustomButton: Re,
          moveReplayFreecam: Re,
          holdReplayFreecamVertical: Re,
          respawn: Re,
          wakeUp: Re,
          requestLeaderboard: Re,
          completeTask: Re,
          setServerCookie: Re,
          achievementRequest: Re,
          answerUiRequest: Re,
          chooseRewardedAd: Re,
          setCameraZoom: Re,
          setFreeCameraMovesFly: Re,
          setBlockHighlight: Re,
          setCrosshairInteractPrompt: Re,
          setLookSensitivity: Re,
          replayAction: Re,
          setReplayPlaying: Re,
          seekReplay: Re,
          setReplayCameraMode: Re,
          syncReplayCameraMode: Re,
          setReplayCameraKeyframe: Re,
          moveReplayCameraKeyframe: Re,
          deleteReplayCameraKeyframes: Re,
          setReplayPlaybackMark: Re,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Re,
          exportReplayVideo: Re,
          toggleRecording: Re,
          saveClip: Re,
          setRecorderPrefs: Re,
          setReplayViewerOpen: Re
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => le.d,
          worldCodeAiGameState: () => le.h
        },
        lookups: {
          localPos: () => ne,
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
  45029: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Fe,
      f: () => Ge,
      j: () => ge,
      k: () => he,
      m: () => ve
    });
    var le = je(43265),
      Me = je(430),
      ae = je(2407),
      Re = je(2419),
      ne = je(5422),
      Ye = je(40583),
      re = je(1624),
      oe = je(39735),
      Ke = je(6856),
      ie = je(3845),
      Ae = je(45036),
      we = je(45040),
      fe = je(45084);
    let Ne = null;

    function Pe(ee) {
      const Qe = new Map,
        je = je => {
          if ("string" !== typeof je) return;
          let le = Qe.get(je);
          return void 0 === le && (le = ee(je), void 0 !== le && Qe.set(je, le)), le
        };
      return new Proxy({}, {
        get: (ee, Qe) => je(Qe),
        has: (ee, Qe) => void 0 !== je(Qe)
      })
    }

    function me(ee) {
      const Qe = (0, ne.b)(ee);
      return void 0 !== Qe && (0, ne.f)(Qe) === ee
    }

    function pe(ee) {
      var Qe;
      const je = null === (Qe = (0, oe.k)()) || void 0 === Qe ? void 0 : Qe.tables;
      if (void 0 === je || !me(ee)) return;
      const le = {
          displayName: je.getDisplayName(ee)
        },
        Me = je.getItemStat(ee, "description");
      void 0 !== Me && null !== Me && (le.description = Me);
      const {
        rootName: ae
      } = je.getMetaInfo(ee);
      ae !== ee && (le.rootName = ae);
      const Re = je.getItemStat(ee, "armourReduction");
      return void 0 !== Re && null !== Re && (le.armourReduction = Re), le
    }(0, oe.w)((ee => {
      Ne = ee
    }));
    const ce = (0, Re.k)("DisplayName", "Description");

    function ve() {
      return Boolean(ae.e.get("useInventory") && ae.e.get("useFullInventory"))
    }
    let Se = null;
    const he = {
        inventory: function() {
          const ee = fe.c.states.inventory;
          let Qe = null;
          const je = ee => {
            var je;
            return null === ee.chest ? ee : ((null === (je = Qe) || void 0 === je ? void 0 : je.from) === ee && Qe.chestVersion === (0, we.e)() || (Qe = {
              from: ee,
              chestVersion: (0, we.e)(),
              view: {
                ...ee,
                chest: (0, we.m)(ee.chest)
              }
            }), Qe.view)
          };
          return {
            current: () => je(ee.current()),
            watch: Qe => ee.watch((ee => {
              Qe(je(ee))
            }))
          }
        }(),
        crafting: fe.c.states.crafting,
        stationItems: {
          current() {
            var ee;
            return (null === (ee = Se) || void 0 === ee ? void 0 : ee.namesVersion) !== (0, ne.g)() && (Se = {
              namesVersion: (0, ne.g)(),
              items: {
                enchantable: Pe((ee => {
                  const Qe = (0, ne.b)(ee);
                  return void 0 !== Qe && null !== Ne && Ne.enchantmentPerksOf(Qe).length > 0 || void 0
                })),
                salvageable: Pe((ee => !(!me(ee) || null === (0, Ye.e)(ee)) || void 0))
              }
            }), Se.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let ee = null;
          const Qe = () => {
            var Qe;
            return (null === (Qe = ee) || void 0 === Qe ? void 0 : Qe.namesVersion) !== (0, ne.g)() && (ee = {
              namesVersion: (0, ne.g)(),
              infos: Pe(pe)
            }), ee.infos
          };
          return {
            current: Qe,
            watch: je => (0, Re.w)((le => {
              le.some(ce) && (ee = null, je(Qe()))
            }))
          }
        }(),
        creativeVisibility: (0, Re.p)((function() {
          const ee = {};
          for (const Me of null !== (Qe = null === (je = Ne) || void 0 === je ? void 0 : je.creativeItemIds()) && void 0 !== Qe ? Qe : []) {
            var Qe, je, Re, Ye;
            const re = (0, ne.f)(Me);
            if (void 0 === re) continue;
            const oe = null !== (Re = ae.e.get((0, le.d)(re, "showInCreativeInven"))) && void 0 !== Re ? Re : null === (Ye = Ne) || void 0 === Ye ? void 0 : Ye.showInCreativeInvenOf(Me);
            "boolean" === typeof oe && (ee[re] = oe)
          }
          return {
            publicLobby: (0, Me.J)((0, re.d)().lobbyName),
            shownInGame: ee
          }
        }), ["connectedGameChanged"], (0, Re.k)("ShowInCreativeInven")),
        fullInventory: (0, Re.p)(ve, [], (0, Re.l)("useInventory", "useFullInventory"))
      },
      Ge = {
        inventoryDropRequested: fe.c.events.inventoryDropRequested,
        chestToggled: fe.c.events.chestToggled,
        chestRefreshed: fe.c.events.chestRefreshed,
        inventorySynced: fe.c.events.inventorySynced,
        enchantingTableOpened: fe.c.events.enchantingTableOpened
      },
      Fe = {
        removeInventoryItem: fe.c.commands.removeInventoryItem,
        swapInventorySlots: fe.c.commands.swapInventorySlots,
        moveInventoryItem: fe.c.commands.moveInventoryItem,
        quickMoveInventoryItem: fe.c.commands.quickMoveInventoryItem,
        closeChest: fe.c.commands.closeChest,
        setInventoryOpen(ee) {
          (0, Ke.i)(ie.B.InventoryOpen, ee ? ie.B.InventoryOpen : 0)
        },
        focusCrafting: fe.c.commands.focusCrafting,
        craftRecipe: fe.c.commands.craftRecipe,
        salvageItem: fe.c.commands.salvageItem,
        enchantItem: fe.c.commands.enchantItem,
        changeIronChestPasskey(ee) {
          var Qe;
          let {
            pos: je,
            DR: le
          } = ee;
          null === (Qe = (0, oe.k)()) || void 0 === Qe || Qe.send(Ae.e.ChangeIronChestPasskey, (0, Ae.n)({
            Ja: je,
            DR: le
          }))
        },
        openIronChest(ee) {
          var Qe;
          let {
            pos: je,
            DR: le
          } = ee;
          null === (Qe = (0, oe.k)()) || void 0 === Qe || Qe.send(Ae.e.OpenIronChest, (0, Ae.I)({
            Ja: je,
            DR: le
          }))
        }
      },
      ge = {
        enchantingOffer: fe.c.queries.enchantingOffer
      }
  },
  39696: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      g: () => oe,
      k: () => Re,
      l: () => Me,
      n: () => ne,
      p: () => re
    });
    class le extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Me(ee) {
      return ee instanceof RangeError && /call stack/i.test(ee.message) || ee instanceof Error && "InternalError" === ee.name && /recursion/i.test(ee.message)
    }
    const ae = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Re(ee) {
      var Qe;
      return ee instanceof WebAssembly.RuntimeError || ee instanceof le || Me(ee) && ae.test(null !== (Qe = ee.stack) && void 0 !== Qe ? Qe : "")
    }

    function ne(ee, Qe) {
      if (Re(ee)) throw ee;
      console.error(Qe, ee)
    }

    function Ye(ee, Qe, je, Me, ae) {
      if (Qe % Me !== 0 || Qe + je > ee.byteLength) throw new le(`${ae}: ${je} bytes at ${Qe}, ${Me}-aligned, outside ${ee.byteLength} bytes of memory`)
    }

    function re(ee, Qe, je, le, Me) {
      return 0 === je ? null : (Ye(Qe, je, le * ee.BYTES_PER_ELEMENT, ee.BYTES_PER_ELEMENT, Me), new ee(Qe, je, le))
    }

    function oe(ee, Qe, je, le, Me) {
      return 0 === Qe ? null : (Ye(ee, Qe, je, le, Me), new DataView(ee, Qe, je))
    }
  },
  39735: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le,
      h: () => Pe,
      k: () => fe,
      l: () => Ne,
      p: () => ie,
      r: () => Ae,
      v: () => oe,
      w: () => Ke,
      z: () => we
    });
    class le extends Error {
      constructor(ee) {
        super(`the join's code did not load: ${ee instanceof Error?ee.message:String(ee)}`, {
          cause: ee
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ee || void 0 === ee ? void 0 : ee.request
      }
    }
    let Me = null,
      ae = null,
      Re = null;
    const ne = [];
    let Ye = null;

    function re(ee, Qe) {
      try {
        ee(Qe)
      } catch (je) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", je)
      }
    }

    function oe() {
      return Ye
    }

    function Ke(ee) {
      ne.push(ee), null !== Ye && re(ee, Ye)
    }

    function ie(ee) {
      return Me ??= Promise.all([je.e(94), je.e(127), je.e(97), je.e(181), je.e(101), je.e(246), je.e(286), je.e(125), je.e(274), je.e(105), je.e(146), je.e(342), je.e(270), je.e(343), je.e(104), je.e(245), je.e(55), je.e(188), je.e(118), je.e(231), je.e(147), je.e(344), je.e(78)]).then((() => je(46298))).then((Qe => {
        Qe.loadAudio(ee), Ye = Qe;
        for (const ee of ne) re(ee, Qe);
        return Qe
      })).catch((ee => {
        throw Me = null, ee
      })), Me
    }
    async function Ae(ee, Qe) {
      try {
        const je = await ie(ee);
        await je.loadClientGame(Qe)
      } catch (je) {
        throw new le(je)
      }
    }

    function we(ee, Qe) {
      ae = {
        running: ee,
        shell: Qe
      }
    }

    function fe() {
      return Re
    }
    async function Ne(ee) {
      const Qe = ae;
      if ((null === Qe || void 0 === Qe ? void 0 : Qe.running) !== ee) throw new Error("the core's session has ended");
      const je = await ie(Qe.shell.audio).catch((ee => {
        throw new le(ee)
      }));
      if (null !== Re) return Re;
      if (ae !== Qe || ee.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Re = je.startGameHost(ee, Qe.shell), null === Re) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Re
    }

    function Pe() {
      null !== Re && (null !== Ye ? Ye.endGameHost(Re) : Re.closeGame()), Re = null, ae = null
    }
  },
  43265: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      d: () => ne
    });
    var le = je(450),
      Me = je(6075);
    const ae = new Set(Me.p),
      Re = new Map;

    function ne(ee, Qe) {
      let je = Re.get(Qe);
      void 0 === je && (je = new Map, Re.set(Qe, je));
      let Me = je.get(ee);
      return void 0 === Me && (Me = `${ee}${(0,le.z)(Qe)}`, je.set(ee, Me)), Me
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);