export const id = 282;
export const ids = [282];
export const modules = {
  44228: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      f: () => Rt
    });
    const Lt = "The world isn't loaded, so no blocks can be seen.",
      Rt = "The world isn't loaded, so nothing in it can be seen."
  },
  43441: (tt, pt, ht) => {
    function Lt(tt) {
      return !(!tt.lobbyLeaderboardInfo && !tt.lobbyManage)
    }
    ht.d(pt, {
      c: () => Lt
    })
  },
  40909: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      e: () => Lt
    });
    const Lt = 3,
      Rt = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  40917: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      e: () => Rt
    });
    let Lt = () => null;

    function Rt(tt) {
      Lt = tt
    }

    function At(tt, pt) {
      return Lt(tt, pt)
    }
  },
  45440: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => ft,
      h: () => ot,
      j: () => qt,
      k: () => Kt
    });
    var Lt = ht(26),
      Rt = ht(45442),
      At = ht(40094),
      bt = ht(45445),
      Ut = ht(45432),
      Gt = ht(45451),
      et = ht(45463);

    function kt(tt) {
      var pt, ht;
      const Lt = (0, At.k)();
      return Lt ? null === (pt = (0, Rt.e)(Lt.api, tt[0], tt[1], tt[2])) || void 0 === pt || null === (ht = pt.persisted) || void 0 === ht ? void 0 : ht.shared : void 0
    }

    function mt(tt) {
      return `${tt[0]},${tt[1]},${tt[2]}`
    }
    const Tt = new Map;
    let Ot = null,
      rt = 0;

    function ft() {
      return rt
    }

    function Kt(tt) {
      const pt = null !== Ot && Ot.key === mt(tt.pos) ? Ot.type : null;
      if (null === pt) return tt;
      let ht = null;
      if ("Iron" === pt) {
        const {
          cachedPasskey: pt,
          ...Lt
        } = it(tt.pos);
        ht = {
          ie: null !== pt && void 0 !== pt ? pt : [0, 0, 0, 0],
          ...Lt
        }
      }
      return {
        ...tt,
        type: pt,
        ironChest: ht
      }
    }

    function it(tt) {
      const pt = kt(tt),
        ht = null === pt || void 0 === pt ? void 0 : pt.ownerDbId,
        Lt = function(tt) {
          var pt;
          let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kt(tt);
          const Lt = mt(tt),
            Rt = Tt.get(Lt);
          return Rt ? Rt.lastOpened < (null !== (pt = null === ht || void 0 === ht ? void 0 : ht.passkeyLastUpdated) && void 0 !== pt ? pt : 0) ? (Tt.delete(Lt), null) : [...Rt.ie] : null
        }(tt, pt);
      return void 0 === ht ? {
        cachedPasskey: Lt
      } : {
        ownerDbId: ht,
        cachedPasskey: Lt
      }
    }(0, et.m)(bt.e, (tt => {
      const pt = (0, Gt.h)(bt.e, tt);
      if (!(0, Gt.e)(pt) || pt.RR) return;
      if (rt++, !pt.JL || null === pt.hR) return void(Ot = null);
      const ht = mt(pt.hR);
      Ot = {
        key: ht,
        type: pt.pR
      }, null !== pt.LR && Tt.set(ht, {
        ie: [...pt.LR],
        lastOpened: Date.now()
      })
    })), (0, et.f)((() => {
      Tt.clear(), Ot = null, rt++
    })), (0, et.i)((() => {
      null !== Ot && (Ot = null, rt++, Lt.m.bm("chestToggleFromServer", !1, !0))
    }));
    const qt = {
        boardEditRequested: {
          watch: tt => (0, Lt.o)("EditBoard", (pt => {
            let {
              pos: ht
            } = pt;
            if (null === ht) return void tt(null);
            const Lt = (0, At.k)(),
              Rt = (0, At.t)();
            Lt && Rt && tt(Rt.readBoardToEdit(Lt.api, Lt.chunks, ht))
          }))
        },
        ironChestOpenRequested: {
          watch: tt => (0, Lt.o)("OpenIronChest", (pt => {
            let {
              pos: ht
            } = pt;
            tt(function(tt) {
              return {
                pos: tt,
                ...it(tt)
              }
            }(ht))
          }))
        }
      },
      ot = {
        writeOnBoard(tt) {
          var pt;
          let {
            pos: ht,
            text: Lt,
            Ie: Rt,
            textSize: bt
          } = tt;
          null === (pt = (0, At.k)()) || void 0 === pt || pt.send(Ut.c.UpdateBoard, (0, Ut.Y)({
            qe: ht,
            oe: Lt,
            Ie: Rt,
            Qe: bt
          }))
        },
        writeBook(tt) {
          var pt;
          let {
            pages: ht,
            title: Lt,
            published: Rt
          } = tt;
          null === (pt = (0, At.k)()) || void 0 === pt || pt.send(Ut.c.UpdateBook, (0, Ut._)({
            Ib: ht,
            Qb: Lt,
            Yb: Rt
          }))
        },
        writeNameTag(tt) {
          var pt;
          null === (pt = (0, At.k)()) || void 0 === pt || pt.send(Ut.c.UpdateNameTag, tt)
        },
        setCustomLobbyBlock(tt) {
          let {
            pos: pt,
            blockName: ht
          } = tt;
          const Lt = (0, At.t)(),
            Rt = (0, At.k)();
          Lt && Rt && Rt.send(Ut.c.SetCustomLobbyBlock, (0, Ut.N)({
            Vk: Lt.blockIdOf(ht),
            Hk: pt
          }))
        }
      }
  },
  45470: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      f: () => bt,
      j: () => Ut
    });
    var Lt = ht(45426),
      Rt = ht(7131),
      At = ht(40094);

    function bt() {
      var tt;
      const pt = null === (tt = (0, At.k)()) || void 0 === tt ? void 0 : tt.api.localId;
      return void 0 === pt || pt === Lt.jd ? null : String(pt)
    }

    function Ut(tt) {
      const pt = (0, At.k)();
      if (null !== pt) return tt(pt);
      let ht = null;
      const Lt = (0, Rt.v)((() => {
        const pt = (0, At.k)();
        null !== pt && null === ht && (Lt(), ht = tt(pt))
      }));
      return () => {
        var tt;
        Lt(), null === (tt = ht) || void 0 === tt || tt()
      }
    }

    function Gt(tt, pt, ht) {
      return {
        current: () => {
          const ht = (0, At.k)();
          return null === ht ? pt : tt(ht)()
        },
        watch: pt => Ut((Lt => {
          const Rt = tt(Lt);
          let At = Rt();
          return pt(At), ht((() => {
            const tt = Rt();
            tt !== At && (At = tt, pt(tt))
          }))
        }))
      }
    }
  },
  45465: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et
    });
    var Lt = ht(40094),
      Rt = ht(45470),
      At = ht(45473);

    function bt() {
      var tt, pt;
      return null !== (tt = null === (pt = (0, Lt.k)()) || void 0 === pt ? void 0 : pt.itemBridgeSources) && void 0 !== tt ? tt : At.c
    }

    function Ut(tt) {
      return {
        current: () => bt().states[tt].current(),
        watch: pt => (0, Rt.j)((ht => {
          const Lt = ht.itemBridgeSources.states[tt];
          return pt(Lt.current()), Lt.watch(pt)
        }))
      }
    }

    function Gt(tt) {
      return {
        watch: pt => (0, Rt.j)((ht => ht.itemBridgeSources.events[tt].watch(pt)))
      }
    }
    const et = {
      states: {
        inventory: Ut("inventory"),
        hotbar: Ut("hotbar"),
        crafting: Ut("crafting"),
        heldItemAim: Ut("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Gt("hotbarSlotRequested"),
        hotbarScrolled: Gt("hotbarScrolled"),
        numberKeyPressed: Gt("numberKeyPressed"),
        inventoryDropRequested: Gt("inventoryDropRequested"),
        chestToggled: Gt("chestToggled"),
        chestRefreshed: Gt("chestRefreshed"),
        inventorySynced: Gt("inventorySynced"),
        enchantingTableOpened: Gt("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: tt => bt().commands.selectHotbarSlot(tt),
        removeInventoryItem: tt => bt().commands.removeInventoryItem(tt),
        swapInventorySlots: tt => bt().commands.swapInventorySlots(tt),
        moveInventoryItem: tt => bt().commands.moveInventoryItem(tt),
        quickMoveInventoryItem: tt => bt().commands.quickMoveInventoryItem(tt),
        closeChest: tt => bt().commands.closeChest(tt),
        focusCrafting: tt => bt().commands.focusCrafting(tt),
        craftRecipe: tt => bt().commands.craftRecipe(tt),
        salvageItem: tt => bt().commands.salvageItem(tt),
        enchantItem: tt => bt().commands.enchantItem(tt)
      },
      queries: {
        enchantingOffer: tt => bt().queries.enchantingOffer(tt)
      }
    }
  },
  45473: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt
    });
    var Lt = ht(44228),
      Rt = ht(40909);

    function At(tt) {
      return {
        current: () => tt,
        watch: () => () => {}
      }
    }

    function bt() {}
    const Ut = Object.freeze([0, 0, 0]),
      Gt = {
        states: {
          health: At({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: At({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: At({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: At({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: At({}),
          creativeVisibility: At({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: At(null),
          heldItemAim: At({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: At(!1),
          gliderBoostFuel: At(0),
          flight: At({
            canFly: !1,
            flying: !1
          }),
          crafting: At({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: At({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: At({}),
          fullInventory: At(!1),
          crosshairTarget: At({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: At(!0),
          freeCamera: At({
            allowed: !1,
            movesFly: !1
          }),
          replay: At(null),
          replayEdits: At(null),
          replayRecorder: At(Rt.c),
          replayVideoExporting: At(!1)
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
          selectHotbarSlot: bt,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: bt,
          setInventoryOpen: bt,
          changeIronChestPasskey: bt,
          dragReplayCamera: bt,
          applyTemporaryThirdPerson: bt,
          holdEmoteWheel: bt,
          recordFlyingMiddleText: bt,
          focusCrafting: bt,
          craftRecipe: () => ({
            cG: 0,
            xk: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: bt,
          setShopOpen: bt,
          buyShopItem: bt,
          saveBedwarsQuickBuy: bt,
          lobbyManage: bt,
          sendChatMessage: () => !1,
          ignorePlayer: bt,
          reportPlayer: bt,
          reportWorldCodeChat: bt,
          requestDiscordReportKey: bt,
          reportLobbyOrGame: bt,
          playEmote: bt,
          updateMyCosmetic: bt,
          writeOnBoard: bt,
          writeBook: bt,
          writeNameTag: bt,
          setCustomLobbyBlock: bt,
          openIronChest: bt,
          sendCodeCollab: bt,
          clickCodeBlock: bt,
          bindCustomButtonKeys: bt,
          pressCustomButton: bt,
          moveReplayFreecam: bt,
          holdReplayFreecamVertical: bt,
          respawn: bt,
          wakeUp: bt,
          requestLeaderboard: bt,
          completeTask: bt,
          setServerCookie: bt,
          achievementRequest: bt,
          answerUiRequest: bt,
          chooseRewardedAd: bt,
          setCameraZoom: bt,
          setFreeCameraMovesFly: bt,
          setBlockHighlight: bt,
          setCrosshairInteractPrompt: bt,
          setLookSensitivity: bt,
          replayAction: bt,
          setReplayPlaying: bt,
          seekReplay: bt,
          setReplayCameraMode: bt,
          syncReplayCameraMode: bt,
          setReplayCameraKeyframe: bt,
          moveReplayCameraKeyframe: bt,
          deleteReplayCameraKeyframes: bt,
          setReplayPlaybackMark: bt,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: bt,
          exportReplayVideo: bt,
          toggleRecording: bt,
          saveClip: bt,
          setRecorderPrefs: bt,
          setReplayViewerOpen: bt
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Lt.d,
          worldCodeAiGameState: () => Lt.f
        },
        lookups: {
          localPos: () => Ut,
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
  45428: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Mt,
      d: () => Dt,
      e: () => Ct,
      i: () => Bt,
      j: () => Qt
    });
    var Lt = ht(43616),
      Rt = ht(417),
      At = ht(2419),
      bt = ht(2429),
      Ut = ht(5678),
      Gt = ht(40917),
      et = ht(1613),
      kt = ht(40094),
      mt = ht(7160),
      Tt = ht(3914),
      Ot = ht(45432),
      rt = ht(45440),
      ft = ht(45465);
    let Kt = null;

    function it(tt) {
      const pt = new Map,
        ht = ht => {
          if ("string" !== typeof ht) return;
          let Lt = pt.get(ht);
          return void 0 === Lt && (Lt = tt(ht), void 0 !== Lt && pt.set(ht, Lt)), Lt
        };
      return new Proxy({}, {
        get: (tt, pt) => ht(pt),
        has: (tt, pt) => void 0 !== ht(pt)
      })
    }

    function qt(tt) {
      const pt = (0, Ut.c)(tt);
      return void 0 !== pt && (0, Ut.d)(pt) === tt
    }

    function ot(tt) {
      var pt;
      const ht = null === (pt = (0, kt.k)()) || void 0 === pt ? void 0 : pt.tables;
      if (void 0 === ht || !qt(tt)) return;
      const Lt = {
          displayName: ht.getDisplayName(tt)
        },
        Rt = ht.getItemStat(tt, "description");
      void 0 !== Rt && null !== Rt && (Lt.description = Rt);
      const {
        rootName: At
      } = ht.getMetaInfo(tt);
      At !== tt && (Lt.rootName = At);
      const bt = ht.getItemStat(tt, "armourReduction");
      return void 0 !== bt && null !== bt && (Lt.armourReduction = bt), Lt
    }(0, kt.v)((tt => {
      Kt = tt
    }));
    const It = (0, bt.e)("DisplayName", "Description");

    function Qt() {
      return Boolean(At.d.get("useInventory") && At.d.get("useFullInventory"))
    }
    let Yt = null;
    const Bt = {
        inventory: function() {
          const tt = ft.b.states.inventory;
          let pt = null;
          const ht = tt => {
            var ht;
            return null === tt.chest ? tt : ((null === (ht = pt) || void 0 === ht ? void 0 : ht.from) === tt && pt.chestVersion === (0, rt.d)() || (pt = {
              from: tt,
              chestVersion: (0, rt.d)(),
              view: {
                ...tt,
                chest: (0, rt.k)(tt.chest)
              }
            }), pt.view)
          };
          return {
            current: () => ht(tt.current()),
            watch: pt => tt.watch((tt => {
              pt(ht(tt))
            }))
          }
        }(),
        crafting: ft.b.states.crafting,
        stationItems: {
          current() {
            var tt;
            return (null === (tt = Yt) || void 0 === tt ? void 0 : tt.namesVersion) !== (0, Ut.h)() && (Yt = {
              namesVersion: (0, Ut.h)(),
              items: {
                enchantable: it((tt => {
                  const pt = (0, Ut.c)(tt);
                  return void 0 !== pt && null !== Kt && Kt.enchantmentPerksOf(pt).length > 0 || void 0
                })),
                salvageable: it((tt => !(!qt(tt) || null === (0, Gt.c)(tt)) || void 0))
              }
            }), Yt.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let tt = null;
          const pt = () => {
            var pt;
            return (null === (pt = tt) || void 0 === pt ? void 0 : pt.namesVersion) !== (0, Ut.h)() && (tt = {
              namesVersion: (0, Ut.h)(),
              infos: it(ot)
            }), tt.infos
          };
          return {
            current: pt,
            watch: ht => (0, bt.m)((Lt => {
              Lt.some(It) && (tt = null, ht(pt()))
            }))
          }
        }(),
        creativeVisibility: (0, bt.i)((function() {
          const tt = {};
          for (const Rt of null !== (pt = null === (ht = Kt) || void 0 === ht ? void 0 : ht.creativeItemIds()) && void 0 !== pt ? pt : []) {
            var pt, ht, bt, Gt;
            const et = (0, Ut.d)(Rt);
            if (void 0 === et) continue;
            const kt = null !== (bt = At.d.get((0, Lt.e)(et, "showInCreativeInven"))) && void 0 !== bt ? bt : null === (Gt = Kt) || void 0 === Gt ? void 0 : Gt.showInCreativeInvenOf(Rt);
            "boolean" === typeof kt && (tt[et] = kt)
          }
          return {
            publicLobby: (0, Rt.H)((0, et.d)().lobbyName),
            shownInGame: tt
          }
        }), ["connectedGameChanged"], (0, bt.e)("ShowInCreativeInven")),
        fullInventory: (0, bt.i)(Qt, [], (0, bt.g)("useInventory", "useFullInventory"))
      },
      Dt = {
        inventoryDropRequested: ft.b.events.inventoryDropRequested,
        chestToggled: ft.b.events.chestToggled,
        chestRefreshed: ft.b.events.chestRefreshed,
        inventorySynced: ft.b.events.inventorySynced,
        enchantingTableOpened: ft.b.events.enchantingTableOpened
      },
      Mt = {
        removeInventoryItem: ft.b.commands.removeInventoryItem,
        swapInventorySlots: ft.b.commands.swapInventorySlots,
        moveInventoryItem: ft.b.commands.moveInventoryItem,
        quickMoveInventoryItem: ft.b.commands.quickMoveInventoryItem,
        closeChest: ft.b.commands.closeChest,
        setInventoryOpen(tt) {
          (0, mt.h)(Tt.w.InventoryOpen, tt ? Tt.w.InventoryOpen : 0)
        },
        focusCrafting: ft.b.commands.focusCrafting,
        craftRecipe: ft.b.commands.craftRecipe,
        salvageItem: ft.b.commands.salvageItem,
        enchantItem: ft.b.commands.enchantItem,
        changeIronChestPasskey(tt) {
          var pt;
          let {
            pos: ht,
            ie: Lt
          } = tt;
          null === (pt = (0, kt.k)()) || void 0 === pt || pt.send(Ot.c.ChangeIronChestPasskey, (0, Ot.i)({
            hR: ht,
            ie: Lt
          }))
        },
        openIronChest(tt) {
          var pt;
          let {
            pos: ht,
            ie: Lt
          } = tt;
          null === (pt = (0, kt.k)()) || void 0 === pt || pt.send(Ot.c.OpenIronChest, (0, Ot.C)({
            hR: ht,
            ie: Lt
          }))
        }
      },
      Ct = {
        enchantingOffer: ft.b.queries.enchantingOffer
      }
  },
  40049: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      d: () => kt,
      g: () => bt,
      j: () => Rt,
      m: () => Ut,
      q: () => et
    });
    class Lt extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Rt(tt) {
      return tt instanceof RangeError && /call stack/i.test(tt.message) || tt instanceof Error && "InternalError" === tt.name && /recursion/i.test(tt.message)
    }
    const At = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function bt(tt) {
      var pt;
      return tt instanceof WebAssembly.RuntimeError || tt instanceof Lt || Rt(tt) && At.test(null !== (pt = tt.stack) && void 0 !== pt ? pt : "")
    }

    function Ut(tt, pt) {
      if (bt(tt)) throw tt;
      console.error(pt, tt)
    }

    function Gt(tt, pt, ht, Rt, At) {
      if (pt % Rt !== 0 || pt + ht > tt.byteLength) throw new Lt(`${At}: ${ht} bytes at ${pt}, ${Rt}-aligned, outside ${tt.byteLength} bytes of memory`)
    }

    function et(tt, pt, ht, Lt, Rt) {
      return 0 === ht ? null : (Gt(pt, ht, Lt * tt.BYTES_PER_ELEMENT, tt.BYTES_PER_ELEMENT, Rt), new tt(pt, ht, Lt))
    }

    function kt(tt, pt, ht, Lt, Rt) {
      return 0 === pt ? null : (Gt(tt, pt, ht, Lt, Rt), new DataView(tt, pt, ht))
    }
  },
  40094: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      h: () => it,
      k: () => ft,
      n: () => Kt,
      o: () => Tt,
      q: () => Ot,
      t: () => kt,
      v: () => mt,
      w: () => rt
    });
    class Lt extends Error {
      constructor(tt) {
        super(`the join's code did not load: ${tt instanceof Error?tt.message:String(tt)}`, {
          cause: tt
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === tt || void 0 === tt ? void 0 : tt.request
      }
    }
    let Rt = null,
      At = null,
      bt = null;
    const Ut = [];
    let Gt = null;

    function et(tt, pt) {
      try {
        tt(pt)
      } catch (ht) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", ht)
      }
    }

    function kt() {
      return Gt
    }

    function mt(tt) {
      Ut.push(tt), null !== Gt && et(tt, Gt)
    }

    function Tt(tt) {
      return Rt ??= Promise.all([ht.e(94), ht.e(127), ht.e(97), ht.e(180), ht.e(101), ht.e(251), ht.e(289), ht.e(280), ht.e(125), ht.e(105), ht.e(104), ht.e(146), ht.e(346), ht.e(275), ht.e(347), ht.e(250), ht.e(55), ht.e(188), ht.e(118), ht.e(232), ht.e(147), ht.e(348), ht.e(78)]).then((() => ht(46674))).then((pt => {
        pt.loadAudio(tt), Gt = pt;
        for (const tt of Ut) et(tt, pt);
        return pt
      })).catch((tt => {
        throw Rt = null, tt
      })), Rt
    }
    async function Ot(tt, pt) {
      try {
        const ht = await Tt(tt);
        await ht.loadClientGame(pt)
      } catch (ht) {
        throw new Lt(ht)
      }
    }

    function rt(tt, pt) {
      At = {
        running: tt,
        shell: pt
      }
    }

    function ft() {
      return bt
    }
    async function Kt(tt) {
      const pt = At;
      if ((null === pt || void 0 === pt ? void 0 : pt.running) !== tt) throw new Error("the core's session has ended");
      const ht = await Tt(pt.shell.audio).catch((tt => {
        throw new Lt(tt)
      }));
      if (null !== bt) return bt;
      if (At !== pt || tt.isStopped) throw new Error("the core stopped while the game code loaded");
      if (bt = ht.startGameHost(tt, pt.shell), null === bt) throw new Error("the core's shared tables didn't read, so the game can't start");
      return bt
    }

    function it() {
      null !== bt && (null !== Gt ? Gt.endGameHost(bt) : bt.closeGame()), bt = null, At = null
    }
  },
  43616: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Ut
    });
    var Lt = ht(432),
      Rt = ht(6360);
    const At = new Set(Rt.p),
      bt = new Map;

    function Ut(tt, pt) {
      let ht = bt.get(pt);
      void 0 === ht && (ht = new Map, bt.set(pt, ht));
      let Rt = ht.get(tt);
      return void 0 === Rt && (Rt = `${tt}${(0,Lt.x)(pt)}`, ht.set(tt, Rt)), Rt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);