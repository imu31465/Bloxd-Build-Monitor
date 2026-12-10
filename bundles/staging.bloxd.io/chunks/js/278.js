export const id = 278;
export const ids = [278];
export const modules = {
  41982: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr,
      h: () => xr
    });
    const mr = "The world isn't loaded, so no blocks can be seen.",
      xr = "The world isn't loaded, so nothing in it can be seen."
  },
  42003: (rr, Wr, or) => {
    function mr(rr) {
      return !(!rr.lobbyLeaderboardInfo && !rr.lobbyManage)
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  41932: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Nr,
      g: () => pr,
      i: () => Dr,
      l: () => Ur
    });
    var mr = or(25),
      xr = or(41939),
      Vr = or(39879),
      Zr = or(41947),
      dr = or(41926),
      Rr = or(41956),
      gr = or(41967);

    function Xr(rr) {
      var Wr, or;
      const mr = (0, Vr.i)();
      return mr ? null === (Wr = (0, xr.c)(mr.api, rr[0], rr[1], rr[2])) || void 0 === Wr || null === (or = Wr.persisted) || void 0 === or ? void 0 : or.shared : void 0
    }

    function nr(rr) {
      return `${rr[0]},${rr[1]},${rr[2]}`
    }
    const Sr = new Map;
    let Er = null,
      Br = 0;

    function Nr() {
      return Br
    }

    function Ur(rr) {
      const Wr = null !== Er && Er.key === nr(rr.pos) ? Er.type : null;
      if (null === Wr) return rr;
      let or = null;
      if ("Iron" === Wr) {
        const {
          cachedPasskey: Wr,
          ...mr
        } = zr(rr.pos);
        or = {
          tR: null !== Wr && void 0 !== Wr ? Wr : [0, 0, 0, 0],
          ...mr
        }
      }
      return {
        ...rr,
        type: Wr,
        ironChest: or
      }
    }

    function zr(rr) {
      const Wr = Xr(rr),
        or = null === Wr || void 0 === Wr ? void 0 : Wr.ownerDbId,
        mr = function(rr) {
          var Wr;
          let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xr(rr);
          const mr = nr(rr),
            xr = Sr.get(mr);
          return xr ? xr.lastOpened < (null !== (Wr = null === or || void 0 === or ? void 0 : or.passkeyLastUpdated) && void 0 !== Wr ? Wr : 0) ? (Sr.delete(mr), null) : [...xr.tR] : null
        }(rr, Wr);
      return void 0 === or ? {
        cachedPasskey: mr
      } : {
        ownerDbId: or,
        cachedPasskey: mr
      }
    }(0, gr.m)(Zr.d, (rr => {
      const Wr = (0, Rr.d)(Zr.d, rr);
      if (!(0, Rr.b)(Wr) || Wr.hW) return;
      if (Br++, !Wr.AW || null === Wr.OW) return void(Er = null);
      const or = nr(Wr.OW);
      Er = {
        key: or,
        type: Wr.wW
      }, null !== Wr.kW && Sr.set(or, {
        tR: [...Wr.kW],
        lastOpened: Date.now()
      })
    })), (0, gr.f)((() => {
      Sr.clear(), Er = null, Br++
    })), (0, gr.i)((() => {
      null !== Er && (Er = null, Br++, mr.l.Un("chestToggleFromServer", !1, !0))
    }));
    const Dr = {
        boardEditRequested: {
          watch: rr => (0, mr.m)("EditBoard", (Wr => {
            let {
              pos: or
            } = Wr;
            if (null === or) return void rr(null);
            const mr = (0, Vr.i)(),
              xr = (0, Vr.q)();
            mr && xr && rr(xr.readBoardToEdit(mr.api, mr.chunks, or))
          }))
        },
        ironChestOpenRequested: {
          watch: rr => (0, mr.m)("OpenIronChest", (Wr => {
            let {
              pos: or
            } = Wr;
            rr(function(rr) {
              return {
                pos: rr,
                ...zr(rr)
              }
            }(or))
          }))
        }
      },
      pr = {
        writeOnBoard(rr) {
          var Wr;
          let {
            pos: or,
            text: mr,
            Dg: xr,
            textSize: Zr
          } = rr;
          null === (Wr = (0, Vr.i)()) || void 0 === Wr || Wr.send(dr.d.UpdateBoard, (0, dr.R)({
            Ug: or,
            zg: mr,
            Dg: xr,
            pg: Zr
          }))
        },
        writeBook(rr) {
          var Wr;
          let {
            pages: or,
            title: mr,
            published: xr
          } = rr;
          null === (Wr = (0, Vr.i)()) || void 0 === Wr || Wr.send(dr.d.UpdateBook, (0, dr.V)({
            PX: or,
            jX: mr,
            rn: xr
          }))
        },
        writeNameTag(rr) {
          var Wr;
          null === (Wr = (0, Vr.i)()) || void 0 === Wr || Wr.send(dr.d.UpdateNameTag, rr)
        },
        setCustomLobbyBlock(rr) {
          let {
            pos: Wr,
            blockName: or
          } = rr;
          const mr = (0, Vr.q)(),
            xr = (0, Vr.i)();
          mr && xr && xr.send(dr.d.SetCustomLobbyBlock, (0, dr.I)({
            bX: mr.blockIdOf(or),
            cX: Wr
          }))
        }
      }
  },
  41972: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr,
      i: () => Zr,
      k: () => dr
    });
    var mr = or(41910),
      xr = or(6985),
      Vr = or(39879);

    function Zr() {
      var rr;
      const Wr = null === (rr = (0, Vr.i)()) || void 0 === rr ? void 0 : rr.api.localId;
      return void 0 === Wr || Wr === mr.ld ? null : String(Wr)
    }

    function dr(rr) {
      const Wr = (0, Vr.i)();
      if (null !== Wr) return rr(Wr);
      let or = null;
      const mr = (0, xr.D)((() => {
        const Wr = (0, Vr.i)();
        null !== Wr && null === or && (mr(), or = rr(Wr))
      }));
      return () => {
        var rr;
        mr(), null === (rr = or) || void 0 === rr || rr()
      }
    }

    function Rr(rr, Wr, or) {
      return {
        current: () => {
          const or = (0, Vr.i)();
          return null === or ? Wr : rr(or)()
        },
        watch: Wr => dr((mr => {
          const xr = rr(mr);
          let Vr = xr();
          return Wr(Vr), or((() => {
            const rr = xr();
            rr !== Vr && (Vr = rr, Wr(rr))
          }))
        }))
      }
    }
  },
  41970: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => gr
    });
    var mr = or(39879),
      xr = or(41972),
      Vr = or(41977);

    function Zr() {
      var rr, Wr;
      return null !== (rr = null === (Wr = (0, mr.i)()) || void 0 === Wr ? void 0 : Wr.itemBridgeSources) && void 0 !== rr ? rr : Vr.e
    }

    function dr(rr) {
      return {
        current: () => Zr().states[rr].current(),
        watch: Wr => (0, xr.k)((or => {
          const mr = or.itemBridgeSources.states[rr];
          return Wr(mr.current()), mr.watch(Wr)
        }))
      }
    }

    function Rr(rr) {
      return {
        watch: Wr => (0, xr.k)((or => or.itemBridgeSources.events[rr].watch(Wr)))
      }
    }
    const gr = {
      states: {
        inventory: dr("inventory"),
        hotbar: dr("hotbar"),
        crafting: dr("crafting"),
        heldItemAim: dr("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Rr("hotbarSlotRequested"),
        hotbarScrolled: Rr("hotbarScrolled"),
        numberKeyPressed: Rr("numberKeyPressed"),
        inventoryDropRequested: Rr("inventoryDropRequested"),
        chestToggled: Rr("chestToggled"),
        chestRefreshed: Rr("chestRefreshed"),
        inventorySynced: Rr("inventorySynced"),
        enchantingTableOpened: Rr("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: rr => Zr().commands.selectHotbarSlot(rr),
        removeInventoryItem: rr => Zr().commands.removeInventoryItem(rr),
        swapInventorySlots: rr => Zr().commands.swapInventorySlots(rr),
        moveInventoryItem: rr => Zr().commands.moveInventoryItem(rr),
        quickMoveInventoryItem: rr => Zr().commands.quickMoveInventoryItem(rr),
        closeChest: rr => Zr().commands.closeChest(rr),
        focusCrafting: rr => Zr().commands.focusCrafting(rr),
        craftRecipe: rr => Zr().commands.craftRecipe(rr),
        salvageItem: rr => Zr().commands.salvageItem(rr),
        enchantItem: rr => Zr().commands.enchantItem(rr)
      },
      queries: {
        enchantingOffer: rr => Zr().queries.enchantingOffer(rr)
      }
    }
  },
  41977: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr
    });
    var mr = or(41982),
      xr = or(40599);

    function Vr(rr) {
      return {
        current: () => rr,
        watch: () => () => {}
      }
    }

    function Zr() {}
    const dr = Object.freeze([0, 0, 0]),
      Rr = {
        states: {
          health: Vr({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Vr({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Vr({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Vr({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Vr({}),
          creativeVisibility: Vr({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Vr(null),
          heldItemAim: Vr({
            gun: !1,
            aimable: !1,
            chargeName: null
          }),
          crouching: Vr(!1),
          gliderBoostFuel: Vr(0),
          flight: Vr({
            canFly: !1,
            flying: !1
          }),
          crafting: Vr({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Vr({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Vr({}),
          fullInventory: Vr(!1),
          crosshairTarget: Vr({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Vr(!0),
          freeCamera: Vr({
            allowed: !1,
            movesFly: !1
          }),
          replay: Vr(null),
          replayEdits: Vr(null),
          replayRecorder: Vr(xr.c),
          replayVideoExporting: Vr(!1)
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
          selectHotbarSlot: Zr,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Zr,
          setInventoryOpen: Zr,
          changeIronChestPasskey: Zr,
          dragReplayCamera: Zr,
          applyTemporaryThirdPerson: Zr,
          holdEmoteWheel: Zr,
          recordFlyingMiddleText: Zr,
          focusCrafting: Zr,
          craftRecipe: () => ({
            Eg: 0,
            EX: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Zr,
          setShopOpen: Zr,
          buyShopItem: Zr,
          saveBedwarsQuickBuy: Zr,
          lobbyManage: Zr,
          sendChatMessage: () => !1,
          ignorePlayer: Zr,
          reportPlayer: Zr,
          reportWorldCodeChat: Zr,
          requestDiscordReportKey: Zr,
          reportLobbyOrGame: Zr,
          playEmote: Zr,
          updateMyCosmetic: Zr,
          writeOnBoard: Zr,
          writeBook: Zr,
          writeNameTag: Zr,
          setCustomLobbyBlock: Zr,
          openIronChest: Zr,
          sendCodeCollab: Zr,
          clickCodeBlock: Zr,
          bindCustomButtonKeys: Zr,
          pressCustomButton: Zr,
          moveReplayFreecam: Zr,
          holdReplayFreecamVertical: Zr,
          respawn: Zr,
          wakeUp: Zr,
          requestLeaderboard: Zr,
          completeTask: Zr,
          setServerCookie: Zr,
          achievementRequest: Zr,
          answerUiRequest: Zr,
          chooseRewardedAd: Zr,
          setCameraZoom: Zr,
          setFreeCameraMovesFly: Zr,
          setBlockHighlight: Zr,
          setCrosshairInteractPrompt: Zr,
          setLookSensitivity: Zr,
          replayAction: Zr,
          setReplayPlaying: Zr,
          seekReplay: Zr,
          setReplayCameraMode: Zr,
          syncReplayCameraMode: Zr,
          setReplayCameraKeyframe: Zr,
          moveReplayCameraKeyframe: Zr,
          deleteReplayCameraKeyframes: Zr,
          setReplayPlaybackMark: Zr,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Zr,
          exportReplayVideo: Zr,
          toggleRecording: Zr,
          saveClip: Zr,
          setRecorderPrefs: Zr,
          setReplayViewerOpen: Zr
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => mr.d,
          worldCodeAiGameState: () => mr.h
        },
        lookups: {
          localPos: () => dr,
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
  41918: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => ar,
      e: () => Fr,
      g: () => Cr,
      h: () => Qr,
      k: () => Lr
    });
    var mr = or(41991),
      xr = or(400),
      Vr = or(2347),
      Zr = or(2358),
      dr = or(5636),
      Rr = or(40608),
      gr = or(1587),
      Xr = or(39879),
      nr = or(7020),
      Sr = or(3903),
      Er = or(41926),
      Br = or(41932),
      Nr = or(41970);
    let Ur = null;

    function zr(rr) {
      const Wr = new Map,
        or = or => {
          if ("string" !== typeof or) return;
          let mr = Wr.get(or);
          return void 0 === mr && (mr = rr(or), void 0 !== mr && Wr.set(or, mr)), mr
        };
      return new Proxy({}, {
        get: (rr, Wr) => or(Wr),
        has: (rr, Wr) => void 0 !== or(Wr)
      })
    }

    function Dr(rr) {
      const Wr = (0, dr.e)(rr);
      return void 0 !== Wr && (0, dr.g)(Wr) === rr
    }

    function pr(rr) {
      var Wr;
      const or = null === (Wr = (0, Xr.i)()) || void 0 === Wr ? void 0 : Wr.tables;
      if (void 0 === or || !Dr(rr)) return;
      const mr = {
          displayName: or.getDisplayName(rr)
        },
        xr = or.getItemStat(rr, "description");
      void 0 !== xr && null !== xr && (mr.description = xr);
      const {
        rootName: Vr
      } = or.getMetaInfo(rr);
      Vr !== rr && (mr.rootName = Vr);
      const Zr = or.getItemStat(rr, "armourReduction");
      return void 0 !== Zr && null !== Zr && (mr.armourReduction = Zr), mr
    }(0, Xr.s)((rr => {
      Ur = rr
    }));
    const Kr = (0, Zr.e)("DisplayName", "Description");

    function Lr() {
      return Boolean(Vr.c.get("useInventory") && Vr.c.get("useFullInventory"))
    }
    let lr = null;
    const Qr = {
        inventory: function() {
          const rr = Nr.c.states.inventory;
          let Wr = null;
          const or = rr => {
            var or;
            return null === rr.chest ? rr : ((null === (or = Wr) || void 0 === or ? void 0 : or.from) === rr && Wr.chestVersion === (0, Br.e)() || (Wr = {
              from: rr,
              chestVersion: (0, Br.e)(),
              view: {
                ...rr,
                chest: (0, Br.l)(rr.chest)
              }
            }), Wr.view)
          };
          return {
            current: () => or(rr.current()),
            watch: Wr => rr.watch((rr => {
              Wr(or(rr))
            }))
          }
        }(),
        crafting: Nr.c.states.crafting,
        stationItems: {
          current() {
            var rr;
            return (null === (rr = lr) || void 0 === rr ? void 0 : rr.namesVersion) !== (0, dr.h)() && (lr = {
              namesVersion: (0, dr.h)(),
              items: {
                enchantable: zr((rr => {
                  const Wr = (0, dr.e)(rr);
                  return void 0 !== Wr && null !== Ur && Ur.enchantmentPerksOf(Wr).length > 0 || void 0
                })),
                salvageable: zr((rr => !(!Dr(rr) || null === (0, Rr.e)(rr)) || void 0))
              }
            }), lr.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let rr = null;
          const Wr = () => {
            var Wr;
            return (null === (Wr = rr) || void 0 === Wr ? void 0 : Wr.namesVersion) !== (0, dr.h)() && (rr = {
              namesVersion: (0, dr.h)(),
              infos: zr(pr)
            }), rr.infos
          };
          return {
            current: Wr,
            watch: or => (0, Zr.m)((mr => {
              mr.some(Kr) && (rr = null, or(Wr()))
            }))
          }
        }(),
        creativeVisibility: (0, Zr.g)((function() {
          const rr = {};
          for (const xr of null !== (Wr = null === (or = Ur) || void 0 === or ? void 0 : or.creativeItemIds()) && void 0 !== Wr ? Wr : []) {
            var Wr, or, Zr, Rr;
            const gr = (0, dr.g)(xr);
            if (void 0 === gr) continue;
            const Xr = null !== (Zr = Vr.c.get((0, mr.f)(gr, "showInCreativeInven"))) && void 0 !== Zr ? Zr : null === (Rr = Ur) || void 0 === Rr ? void 0 : Rr.showInCreativeInvenOf(xr);
            "boolean" === typeof Xr && (rr[gr] = Xr)
          }
          return {
            publicLobby: (0, xr.w)((0, gr.c)().lobbyName),
            shownInGame: rr
          }
        }), ["connectedGameChanged"], (0, Zr.e)("ShowInCreativeInven")),
        fullInventory: (0, Zr.g)(Lr, [], (0, Zr.f)("useInventory", "useFullInventory"))
      },
      Fr = {
        inventoryDropRequested: Nr.c.events.inventoryDropRequested,
        chestToggled: Nr.c.events.chestToggled,
        chestRefreshed: Nr.c.events.chestRefreshed,
        inventorySynced: Nr.c.events.inventorySynced,
        enchantingTableOpened: Nr.c.events.enchantingTableOpened
      },
      ar = {
        removeInventoryItem: Nr.c.commands.removeInventoryItem,
        swapInventorySlots: Nr.c.commands.swapInventorySlots,
        moveInventoryItem: Nr.c.commands.moveInventoryItem,
        quickMoveInventoryItem: Nr.c.commands.quickMoveInventoryItem,
        closeChest: Nr.c.commands.closeChest,
        setInventoryOpen(rr) {
          (0, nr.h)(Sr.y.InventoryOpen, rr ? Sr.y.InventoryOpen : 0)
        },
        focusCrafting: Nr.c.commands.focusCrafting,
        craftRecipe: Nr.c.commands.craftRecipe,
        salvageItem: Nr.c.commands.salvageItem,
        enchantItem: Nr.c.commands.enchantItem,
        changeIronChestPasskey(rr) {
          var Wr;
          let {
            pos: or,
            tR: mr
          } = rr;
          null === (Wr = (0, Xr.i)()) || void 0 === Wr || Wr.send(Er.d.ChangeIronChestPasskey, (0, Er.h)({
            OW: or,
            tR: mr
          }))
        },
        openIronChest(rr) {
          var Wr;
          let {
            pos: or,
            tR: mr
          } = rr;
          null === (Wr = (0, Xr.i)()) || void 0 === Wr || Wr.send(Er.d.OpenIronChest, (0, Er.C)({
            OW: or,
            tR: mr
          }))
        }
      },
      Cr = {
        enchantingOffer: Nr.c.queries.enchantingOffer
      }
  },
  39841: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      g: () => Xr,
      h: () => Zr,
      k: () => xr,
      n: () => dr,
      o: () => gr
    });
    class mr extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function xr(rr) {
      return rr instanceof RangeError && /call stack/i.test(rr.message) || rr instanceof Error && "InternalError" === rr.name && /recursion/i.test(rr.message)
    }
    const Vr = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Zr(rr) {
      var Wr;
      return rr instanceof WebAssembly.RuntimeError || rr instanceof mr || xr(rr) && Vr.test(null !== (Wr = rr.stack) && void 0 !== Wr ? Wr : "")
    }

    function dr(rr, Wr) {
      if (Zr(rr)) throw rr;
      console.error(Wr, rr)
    }

    function Rr(rr, Wr, or, xr, Vr) {
      if (Wr % xr !== 0 || Wr + or > rr.byteLength) throw new mr(`${Vr}: ${or} bytes at ${Wr}, ${xr}-aligned, outside ${rr.byteLength} bytes of memory`)
    }

    function gr(rr, Wr, or, mr, xr) {
      return 0 === or ? null : (Rr(Wr, or, mr * rr.BYTES_PER_ELEMENT, rr.BYTES_PER_ELEMENT, xr), new rr(Wr, or, mr))
    }

    function Xr(rr, Wr, or, mr, xr) {
      return 0 === Wr ? null : (Rr(rr, Wr, or, mr, xr), new DataView(rr, Wr, or))
    }
  },
  39879: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr,
      h: () => zr,
      i: () => Nr,
      k: () => Ur,
      m: () => Sr,
      o: () => Er,
      q: () => Xr,
      s: () => nr,
      t: () => Br
    });
    class mr extends Error {
      constructor(rr) {
        super(`the join's code did not load: ${rr instanceof Error?rr.message:String(rr)}`, {
          cause: rr
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === rr || void 0 === rr ? void 0 : rr.request
      }
    }
    let xr = null,
      Vr = null,
      Zr = null;
    const dr = [];
    let Rr = null;

    function gr(rr, Wr) {
      try {
        rr(Wr)
      } catch (or) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", or)
      }
    }

    function Xr() {
      return Rr
    }

    function nr(rr) {
      null === Rr ? dr.push(rr) : gr(rr, Rr)
    }

    function Sr(rr) {
      return xr ??= Promise.all([or.e(97), or.e(131), or.e(190), or.e(104), or.e(253), or.e(284), or.e(129), or.e(272), or.e(308), or.e(125), or.e(309), or.e(118), or.e(251), or.e(107), or.e(56), or.e(122), or.e(198), or.e(290), or.e(152), or.e(310), or.e(79)]).then((() => or(44174))).then((Wr => {
        Wr.loadAudio(rr), Rr = Wr;
        for (const rr of dr.splice(0)) gr(rr, Wr);
        return Wr
      })).catch((rr => {
        throw xr = null, rr
      })), xr
    }
    async function Er(rr, Wr) {
      try {
        const or = await Sr(rr);
        await or.loadClientGame(Wr)
      } catch (or) {
        throw new mr(or)
      }
    }

    function Br(rr, Wr) {
      Vr = {
        running: rr,
        shell: Wr
      }
    }

    function Nr() {
      return Zr
    }
    async function Ur(rr) {
      const Wr = Vr;
      if ((null === Wr || void 0 === Wr ? void 0 : Wr.running) !== rr) throw new Error("the core's session has ended");
      const or = await Sr(Wr.shell.audio).catch((rr => {
        throw new mr(rr)
      }));
      if (null !== Zr) return Zr;
      if (Vr !== Wr || rr.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Zr = or.startGameHost(rr, Wr.shell), null === Zr) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Zr
    }

    function zr() {
      null !== Zr && (null !== Rr ? Rr.endGameHost(Zr) : Zr.closeGame()), Zr = null, Vr = null
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);