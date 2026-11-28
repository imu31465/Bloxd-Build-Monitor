export const id = 255;
export const ids = [255];
export const modules = {
  41211: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      f: () => qt
    });
    const dt = "The world isn't loaded, so no blocks can be seen.",
      qt = "The world isn't loaded, so nothing in it can be seen."
  },
  40580: (tt, jt, bt) => {
    function dt(tt) {
      return !(!tt.lobbyLeaderboardInfo && !tt.lobbyManage)
    }
    bt.d(jt, {
      b: () => dt
    })
  },
  38250: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      g: () => dt
    });
    const dt = 3,
      qt = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38259: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      f: () => qt
    });
    let dt = () => null;

    function qt(tt) {
      dt = tt
    }

    function Kt(tt, jt) {
      return dt(tt, jt)
    }
  },
  42448: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => nt,
      e: () => Rt,
      f: () => it,
      i: () => ot
    });
    var dt = bt(19),
      qt = bt(42454),
      Kt = bt(42435),
      Wt = bt(42456),
      Dt = bt(42442),
      Qt = bt(42463),
      Ct = bt(42483);

    function Jt(tt) {
      var jt, bt;
      const dt = (0, Kt.k)();
      return dt ? null === (jt = (0, qt.e)(dt.api, tt[0], tt[1], tt[2])) || void 0 === jt || null === (bt = jt.persisted) || void 0 === bt ? void 0 : bt.shared : void 0
    }

    function Vt(tt) {
      return `${tt[0]},${tt[1]},${tt[2]}`
    }
    const pt = new Map;
    let It = null,
      Tt = 0;

    function nt() {
      return Tt
    }

    function ot(tt) {
      const jt = null !== It && It.key === Vt(tt.pos) ? It.type : null;
      if (null === jt) return tt;
      let bt = null;
      if ("Iron" === jt) {
        const {
          cachedPasskey: jt,
          ...dt
        } = rt(tt.pos);
        bt = {
          AD: null !== jt && void 0 !== jt ? jt : [0, 0, 0, 0],
          ...dt
        }
      }
      return {
        ...tt,
        type: jt,
        ironChest: bt
      }
    }

    function rt(tt) {
      const jt = Jt(tt),
        bt = null === jt || void 0 === jt ? void 0 : jt.ownerDbId,
        dt = function(tt) {
          var jt;
          let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jt(tt);
          const dt = Vt(tt),
            qt = pt.get(dt);
          return qt ? qt.lastOpened < (null !== (jt = null === bt || void 0 === bt ? void 0 : bt.passkeyLastUpdated) && void 0 !== jt ? jt : 0) ? (pt.delete(dt), null) : [...qt.AD] : null
        }(tt, jt);
      return void 0 === bt ? {
        cachedPasskey: dt
      } : {
        ownerDbId: bt,
        cachedPasskey: dt
      }
    }(0, Ct.m)(Wt.d, (tt => {
      const jt = (0, Qt.f)(Wt.d, tt);
      if (!(0, Qt.d)(jt) || jt.Fq) return;
      if (Tt++, !jt.Pq || null === jt.Xq) return void(It = null);
      const bt = Vt(jt.Xq);
      It = {
        key: bt,
        type: jt.gq
      }, null !== jt.Eq && pt.set(bt, {
        AD: [...jt.Eq],
        lastOpened: Date.now()
      })
    })), (0, Ct.g)((() => {
      pt.clear(), It = null, Tt++
    })), (0, Ct.i)((() => {
      null !== It && (It = null, Tt++, dt.k.kC("chestToggleFromServer", !1, !0))
    }));
    const it = {
        boardEditRequested: {
          watch: tt => (0, dt.o)("EditBoard", (jt => {
            let {
              pos: bt
            } = jt;
            if (null === bt) return void tt(null);
            const dt = (0, Kt.k)(),
              qt = (0, Kt.u)();
            dt && qt && tt(qt.readBoardToEdit(dt.api, dt.chunks, bt))
          }))
        },
        ironChestOpenRequested: {
          watch: tt => (0, dt.o)("OpenIronChest", (jt => {
            let {
              pos: bt
            } = jt;
            tt(function(tt) {
              return {
                pos: tt,
                ...rt(tt)
              }
            }(bt))
          }))
        }
      },
      Rt = {
        writeOnBoard(tt) {
          var jt;
          let {
            pos: bt,
            text: dt,
            qa: qt,
            textSize: Wt
          } = tt;
          null === (jt = (0, Kt.k)()) || void 0 === jt || jt.send(Dt.c.UpdateBoard, (0, Dt.U)({
            ba: bt,
            da: dt,
            qa: qt,
            Ka: Wt
          }))
        },
        writeBook(tt) {
          var jt;
          let {
            pages: bt,
            title: dt,
            published: qt
          } = tt;
          null === (jt = (0, Kt.k)()) || void 0 === jt || jt.send(Dt.c.UpdateBook, (0, Dt.X)({
            pC: bt,
            IC: dt,
            TC: qt
          }))
        },
        writeNameTag(tt) {
          var jt;
          null === (jt = (0, Kt.k)()) || void 0 === jt || jt.send(Dt.c.UpdateNameTag, tt)
        },
        setCustomLobbyBlock(tt) {
          let {
            pos: jt,
            blockName: bt
          } = tt;
          const dt = (0, Kt.u)(),
            qt = (0, Kt.k)();
          dt && qt && qt.send(Dt.c.SetCustomLobbyBlock, (0, Dt.J)({
            WD: dt.blockIdOf(bt),
            KD: jt
          }))
        }
      }
  },
  42496: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Qt,
      c: () => Wt,
      d: () => Dt
    });
    var dt = bt(42419),
      qt = bt(5581),
      Kt = bt(42435);

    function Wt() {
      var tt;
      const jt = null === (tt = (0, Kt.k)()) || void 0 === tt ? void 0 : tt.api.localId;
      return void 0 === jt || jt === dt.jd ? null : String(jt)
    }

    function Dt(tt) {
      const jt = (0, Kt.k)();
      if (null !== jt) return tt(jt);
      let bt = null;
      const dt = (0, qt.o)((() => {
        const jt = (0, Kt.k)();
        null !== jt && null === bt && (dt(), bt = tt(jt))
      }));
      return () => {
        var tt;
        dt(), null === (tt = bt) || void 0 === tt || tt()
      }
    }

    function Qt(tt, jt, bt) {
      return {
        current: () => {
          const bt = (0, Kt.k)();
          return null === bt ? jt : tt(bt)()
        },
        watch: jt => Dt((dt => {
          const qt = tt(dt);
          let Kt = qt();
          return jt(Kt), bt((() => {
            const tt = qt();
            tt !== Kt && (Kt = tt, jt(tt))
          }))
        }))
      }
    }
  },
  42489: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct
    });
    var dt = bt(42435),
      qt = bt(42496),
      Kt = bt(42503);

    function Wt() {
      var tt, jt;
      return null !== (tt = null === (jt = (0, dt.k)()) || void 0 === jt ? void 0 : jt.itemBridgeSources) && void 0 !== tt ? tt : Kt.b
    }

    function Dt(tt) {
      return {
        current: () => Wt().states[tt].current(),
        watch: jt => (0, qt.d)((bt => {
          const dt = bt.itemBridgeSources.states[tt];
          return jt(dt.current()), dt.watch(jt)
        }))
      }
    }

    function Qt(tt) {
      return {
        watch: jt => (0, qt.d)((bt => bt.itemBridgeSources.events[tt].watch(jt)))
      }
    }
    const Ct = {
      states: {
        inventory: Dt("inventory"),
        hotbar: Dt("hotbar"),
        crafting: Dt("crafting"),
        heldItemAim: Dt("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Qt("hotbarSlotRequested"),
        hotbarScrolled: Qt("hotbarScrolled"),
        numberKeyPressed: Qt("numberKeyPressed"),
        inventoryDropRequested: Qt("inventoryDropRequested"),
        chestToggled: Qt("chestToggled"),
        chestRefreshed: Qt("chestRefreshed"),
        inventorySynced: Qt("inventorySynced"),
        enchantingTableOpened: Qt("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: tt => Wt().commands.selectHotbarSlot(tt),
        removeInventoryItem: tt => Wt().commands.removeInventoryItem(tt),
        swapInventorySlots: tt => Wt().commands.swapInventorySlots(tt),
        moveInventoryItem: tt => Wt().commands.moveInventoryItem(tt),
        quickMoveInventoryItem: tt => Wt().commands.quickMoveInventoryItem(tt),
        closeChest: tt => Wt().commands.closeChest(tt),
        focusCrafting: tt => Wt().commands.focusCrafting(tt),
        craftRecipe: tt => Wt().commands.craftRecipe(tt),
        salvageItem: tt => Wt().commands.salvageItem(tt),
        enchantItem: tt => Wt().commands.enchantItem(tt)
      },
      queries: {
        enchantingOffer: tt => Wt().queries.enchantingOffer(tt)
      }
    }
  },
  42503: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Qt
    });
    var dt = bt(41211),
      qt = bt(38250);

    function Kt(tt) {
      return {
        current: () => tt,
        watch: () => () => {}
      }
    }

    function Wt() {}
    const Dt = Object.freeze([0, 0, 0]),
      Qt = {
        states: {
          health: Kt({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Kt({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Kt({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Kt({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Kt({}),
          creativeVisibility: Kt({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Kt(null),
          heldItemAim: Kt({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Kt(!1),
          gliderBoostFuel: Kt(0),
          flight: Kt({
            canFly: !1,
            flying: !1
          }),
          crafting: Kt({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Kt({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Kt({}),
          fullInventory: Kt(!1),
          crosshairTarget: Kt({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Kt(!0),
          freeCamera: Kt({
            allowed: !1,
            movesFly: !1
          }),
          replay: Kt(null),
          replayEdits: Kt(null),
          replayRecorder: Kt(qt.d),
          replayVideoExporting: Kt(!1)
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
          selectHotbarSlot: Wt,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Wt,
          setInventoryOpen: Wt,
          changeIronChestPasskey: Wt,
          dragReplayCamera: Wt,
          applyTemporaryThirdPerson: Wt,
          holdEmoteWheel: Wt,
          recordFlyingMiddleText: Wt,
          focusCrafting: Wt,
          craftRecipe: () => ({
            TD: 0,
            yC: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Wt,
          setShopOpen: Wt,
          buyShopItem: Wt,
          lobbyManage: Wt,
          sendChatMessage: () => !1,
          ignorePlayer: Wt,
          reportPlayer: Wt,
          reportWorldCodeChat: Wt,
          requestDiscordReportKey: Wt,
          reportLobbyOrGame: Wt,
          playEmote: Wt,
          updateMyCosmetic: Wt,
          writeOnBoard: Wt,
          writeBook: Wt,
          writeNameTag: Wt,
          setCustomLobbyBlock: Wt,
          openIronChest: Wt,
          sendCodeCollab: Wt,
          clickCodeBlock: Wt,
          bindCustomButtonKeys: Wt,
          pressCustomButton: Wt,
          moveReplayFreecam: Wt,
          holdReplayFreecamVertical: Wt,
          respawn: Wt,
          wakeUp: Wt,
          requestLeaderboard: Wt,
          completeTask: Wt,
          setServerCookie: Wt,
          answerUiRequest: Wt,
          chooseRewardedAd: Wt,
          setCameraZoom: Wt,
          setFreeCameraMovesFly: Wt,
          setBlockHighlight: Wt,
          setCrosshairInteractPrompt: Wt,
          setLookSensitivity: Wt,
          replayAction: Wt,
          setReplayPlaying: Wt,
          seekReplay: Wt,
          setReplayCameraMode: Wt,
          syncReplayCameraMode: Wt,
          setReplayCameraKeyframe: Wt,
          moveReplayCameraKeyframe: Wt,
          deleteReplayCameraKeyframes: Wt,
          setReplayPlaybackMark: Wt,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Wt,
          exportReplayVideo: Wt,
          toggleRecording: Wt,
          saveClip: Wt,
          setRecorderPrefs: Wt,
          setReplayViewerOpen: Wt
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => dt.c,
          worldCodeAiGameState: () => dt.f
        },
        lookups: {
          localPos: () => Dt,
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
  42426: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => vt,
      d: () => Nt,
      g: () => Ot,
      k: () => Yt,
      o: () => lt
    });
    var dt = bt(40732),
      qt = bt(1246),
      Kt = bt(2085),
      Wt = bt(2089),
      Dt = bt(4507),
      Qt = bt(38259),
      Ct = bt(1403),
      Jt = bt(42435),
      Vt = bt(5609),
      pt = bt(3329),
      It = bt(42442),
      Tt = bt(42448),
      nt = bt(42489);
    let ot = null;

    function rt(tt) {
      const jt = new Map,
        bt = bt => {
          if ("string" !== typeof bt) return;
          let dt = jt.get(bt);
          return void 0 === dt && (dt = tt(bt), void 0 !== dt && jt.set(bt, dt)), dt
        };
      return new Proxy({}, {
        get: (tt, jt) => bt(jt),
        has: (tt, jt) => void 0 !== bt(jt)
      })
    }

    function it(tt) {
      const jt = (0, Dt.b)(tt);
      return void 0 !== jt && (0, Dt.c)(jt) === tt
    }

    function Rt(tt) {
      var jt;
      const bt = null === (jt = (0, Jt.k)()) || void 0 === jt ? void 0 : jt.tables;
      if (void 0 === bt || !it(tt)) return;
      const dt = {
          displayName: bt.getDisplayName(tt)
        },
        qt = bt.getItemStat(tt, "description");
      void 0 !== qt && null !== qt && (dt.description = qt);
      const {
        rootName: Kt
      } = bt.getMetaInfo(tt);
      Kt !== tt && (dt.rootName = Kt);
      const Wt = bt.getItemStat(tt, "armourReduction");
      return void 0 !== Wt && null !== Wt && (dt.armourReduction = Wt), dt
    }(0, Jt.w)((tt => {
      ot = tt
    }));
    const zt = (0, Wt.h)("DisplayName", "Description");

    function lt() {
      return Boolean(Kt.e.get("useInventory") && Kt.e.get("useFullInventory"))
    }
    let Bt = null;
    const Yt = {
        inventory: function() {
          const tt = nt.c.states.inventory;
          let jt = null;
          const bt = tt => {
            var bt;
            return null === tt.chest ? tt : ((null === (bt = jt) || void 0 === bt ? void 0 : bt.from) === tt && jt.chestVersion === (0, Tt.d)() || (jt = {
              from: tt,
              chestVersion: (0, Tt.d)(),
              view: {
                ...tt,
                chest: (0, Tt.i)(tt.chest)
              }
            }), jt.view)
          };
          return {
            current: () => bt(tt.current()),
            watch: jt => tt.watch((tt => {
              jt(bt(tt))
            }))
          }
        }(),
        crafting: nt.c.states.crafting,
        stationItems: {
          current() {
            var tt;
            return (null === (tt = Bt) || void 0 === tt ? void 0 : tt.namesVersion) !== (0, Dt.d)() && (Bt = {
              namesVersion: (0, Dt.d)(),
              items: {
                enchantable: rt((tt => {
                  const jt = (0, Dt.b)(tt);
                  return void 0 !== jt && null !== ot && ot.enchantmentPerksOf(jt).length > 0 || void 0
                })),
                salvageable: rt((tt => !(!it(tt) || null === (0, Qt.b)(tt)) || void 0))
              }
            }), Bt.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let tt = null;
          const jt = () => {
            var jt;
            return (null === (jt = tt) || void 0 === jt ? void 0 : jt.namesVersion) !== (0, Dt.d)() && (tt = {
              namesVersion: (0, Dt.d)(),
              infos: rt(Rt)
            }), tt.infos
          };
          return {
            current: jt,
            watch: bt => (0, Wt.o)((dt => {
              dt.some(zt) && (tt = null, bt(jt()))
            }))
          }
        }(),
        creativeVisibility: (0, Wt.m)((function() {
          const tt = {};
          for (const qt of null !== (jt = null === (bt = ot) || void 0 === bt ? void 0 : bt.creativeItemIds()) && void 0 !== jt ? jt : []) {
            var jt, bt, Wt, Qt;
            const Ct = (0, Dt.c)(qt);
            if (void 0 === Ct) continue;
            const Jt = null !== (Wt = Kt.e.get((0, dt.d)(Ct, "showInCreativeInven"))) && void 0 !== Wt ? Wt : null === (Qt = ot) || void 0 === Qt ? void 0 : Qt.showInCreativeInvenOf(qt);
            "boolean" === typeof Jt && (tt[Ct] = Jt)
          }
          return {
            publicLobby: (0, qt.F)((0, Ct.e)().lobbyName),
            shownInGame: tt
          }
        }), ["connectedGameChanged"], (0, Wt.h)("ShowInCreativeInven")),
        fullInventory: (0, Wt.m)(lt, [], (0, Wt.l)("useInventory", "useFullInventory"))
      },
      Nt = {
        inventoryDropRequested: nt.c.events.inventoryDropRequested,
        chestToggled: nt.c.events.chestToggled,
        chestRefreshed: nt.c.events.chestRefreshed,
        inventorySynced: nt.c.events.inventorySynced,
        enchantingTableOpened: nt.c.events.enchantingTableOpened
      },
      vt = {
        removeInventoryItem: nt.c.commands.removeInventoryItem,
        swapInventorySlots: nt.c.commands.swapInventorySlots,
        moveInventoryItem: nt.c.commands.moveInventoryItem,
        quickMoveInventoryItem: nt.c.commands.quickMoveInventoryItem,
        closeChest: nt.c.commands.closeChest,
        setInventoryOpen(tt) {
          (0, Vt.i)(pt.s.InventoryOpen, tt ? pt.s.InventoryOpen : 0)
        },
        focusCrafting: nt.c.commands.focusCrafting,
        craftRecipe: nt.c.commands.craftRecipe,
        salvageItem: nt.c.commands.salvageItem,
        enchantItem: nt.c.commands.enchantItem,
        changeIronChestPasskey(tt) {
          var jt;
          let {
            pos: bt,
            AD: dt
          } = tt;
          null === (jt = (0, Jt.k)()) || void 0 === jt || jt.send(It.c.ChangeIronChestPasskey, (0, It.h)({
            Xq: bt,
            AD: dt
          }))
        },
        openIronChest(tt) {
          var jt;
          let {
            pos: bt,
            AD: dt
          } = tt;
          null === (jt = (0, Jt.k)()) || void 0 === jt || jt.send(It.c.OpenIronChest, (0, It.A)({
            Xq: bt,
            AD: dt
          }))
        }
      },
      Ot = {
        enchantingOffer: nt.c.queries.enchantingOffer
      }
  },
  42485: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt,
      c: () => Jt,
      f: () => Wt,
      i: () => qt,
      j: () => Dt,
      m: () => Ct
    });
    class dt extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function qt(tt) {
      return tt instanceof RangeError && /call stack/i.test(tt.message) || tt instanceof Error && "InternalError" === tt.name && /recursion/i.test(tt.message)
    }
    const Kt = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Wt(tt) {
      var jt;
      return tt instanceof WebAssembly.RuntimeError || tt instanceof dt || qt(tt) && Kt.test(null !== (jt = tt.stack) && void 0 !== jt ? jt : "")
    }

    function Dt(tt, jt) {
      if (Wt(tt)) throw tt;
      console.error(jt, tt)
    }

    function Qt(tt, jt, bt, qt, Kt) {
      if (jt % qt !== 0 || jt + bt > tt.byteLength) throw new dt(`${Kt}: ${bt} bytes at ${jt}, ${qt}-aligned, outside ${tt.byteLength} bytes of memory`)
    }

    function Ct(tt, jt, bt, dt, qt) {
      return 0 === bt ? null : (Qt(jt, bt, dt * tt.BYTES_PER_ELEMENT, tt.BYTES_PER_ELEMENT, qt), new tt(jt, bt, dt))
    }

    function Jt(tt, jt, bt, dt, qt) {
      return 0 === jt ? null : (Qt(tt, jt, bt, dt, qt), new DataView(tt, jt, bt))
    }
  },
  42435: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt,
      g: () => rt,
      k: () => nt,
      o: () => ot,
      p: () => pt,
      r: () => It,
      u: () => Jt,
      w: () => Vt,
      x: () => Tt
    });
    class dt extends Error {
      constructor(tt) {
        super(`the join's code did not load: ${tt instanceof Error?tt.message:String(tt)}`, {
          cause: tt
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === tt || void 0 === tt ? void 0 : tt.request
      }
    }
    let qt = null,
      Kt = null,
      Wt = null;
    const Dt = [];
    let Qt = null;

    function Ct(tt, jt) {
      try {
        tt(jt)
      } catch (bt) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", bt)
      }
    }

    function Jt() {
      return Qt
    }

    function Vt(tt) {
      Dt.push(tt), null !== Qt && Ct(tt, Qt)
    }

    function pt(tt) {
      return qt ??= Promise.all([bt.e(85), bt.e(113), bt.e(88), bt.e(177), bt.e(91), bt.e(225), bt.e(253), bt.e(112), bt.e(142), bt.e(246), bt.e(245), bt.e(307), bt.e(244), bt.e(223), bt.e(50), bt.e(224), bt.e(127), bt.e(214), bt.e(281), bt.e(143), bt.e(103), bt.e(69)]).then((() => bt(54958))).then((jt => {
        jt.loadAudio(tt), Qt = jt;
        for (const tt of Dt) Ct(tt, jt);
        return jt
      })).catch((tt => {
        throw qt = null, tt
      })), qt
    }
    async function It(tt, jt) {
      try {
        const bt = await pt(tt);
        await bt.loadClientGame(jt)
      } catch (bt) {
        throw new dt(bt)
      }
    }

    function Tt(tt, jt) {
      Kt = {
        running: tt,
        shell: jt
      }
    }

    function nt() {
      return Wt
    }
    async function ot(tt) {
      const jt = Kt;
      if ((null === jt || void 0 === jt ? void 0 : jt.running) !== tt) throw new Error("the core's session has ended");
      const bt = await pt(jt.shell.audio).catch((tt => {
        throw new dt(tt)
      }));
      if (null !== Wt) return Wt;
      if (Kt !== jt || tt.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Wt = bt.startGameHost(tt, jt.shell), null === Wt) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Wt
    }

    function rt() {
      null !== Wt && (null !== Qt ? Qt.endGameHost(Wt) : Wt.closeGame()), Wt = null, Kt = null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);