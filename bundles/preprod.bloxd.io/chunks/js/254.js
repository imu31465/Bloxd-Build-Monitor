export const id = 254;
export const ids = [254, 645];
export const modules = {
  56179: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CharacterCustomisationUI: () => nu
    });
    var tU = FU(55),
      aU = FU(3450),
      gU = FU(5510),
      pU = FU(5483),
      nU = FU(1342),
      NU = FU(1345),
      dU = FU(1331),
      AU = FU.n(dU),
      oU = FU(1487),
      WU = FU(703),
      KU = FU(692),
      xU = FU(1424),
      LU = FU(3516),
      eU = FU(1906),
      bU = FU(4089),
      qU = FU(36857),
      CU = FU(3523),
      vU = FU(5065),
      iU = FU(2453),
      sU = FU(1796),
      GU = FU(3458),
      PU = FU(3721),
      hU = FU(22),
      EU = FU(4166),
      yU = FU(1849),
      cU = FU(2305);
    class zU {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(UU) {
        null !== UU && UU !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = UU)
      }
      isFor(UU) {
        return null === this.accountId || this.accountId === UU
      }
      overlay(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return UU.map(((UU, FU) => {
          var tU, aU;
          return null !== (tU = null !== (aU = this.slots.get(FU)) && void 0 !== aU ? aU : uU.get(FU)) && void 0 !== tU ? tU : UU
        }))
      }
    }
    class JU extends EU.d {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new zU;
        super("saved outfits", (async uU => {
          const FU = UU.isFor(uU.whamm),
            tU = new Map(UU.slots),
            aU = await yU.e.getSavedOutfits(uU);
          return FU ? UU.overlay(aU, tU) : aU
        })), this.unsaved = UU, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(UU, uU) {
        var FU, tU;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(UU)) || this.unsaved.before.set(UU, null !== (FU = null === (tU = this.getState().data) || void 0 === tU ? void 0 : tU[UU]) && void 0 !== FU ? FU : {});
        this.unsaved.slots.set(UU, uU), this.update((FU => FU.map(((FU, tU) => tU === UU ? uU : FU)))), this.sending || this.sendUnsaved()
      }
      clear(UU) {
        this.save(UU, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let UU = !1;
        for (; this.unsaved.slots.size > 0;) {
          const FU = new Map(this.unsaved.slots);
          let tU = this.getState().accountId;
          try {
            const UU = await NU.userContextManager.getCurrentUserContext();
            if (tU = UU.whamm, this.unsaved.moveTo(UU.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: uU,
              data: aU
            } = this.getState();
            let gU = aU;
            uU === UU.whamm && null !== gU || (gU = this.unsaved.overlay(await yU.e.getSavedOutfits(UU)), this.refresh()), await yU.e.setSavedOutfits(UU, gU), this.unsaved.isFor(UU.whamm) && gU.forEach(((UU, uU) => {
              const tU = this.unsaved.slots.get(uU);
              void 0 === tU || tU === FU.get(uU) ? this.unsaved.before.delete(uU) : this.unsaved.before.set(uU, UU)
            }))
          } catch (uU) {
            if (console.error("Failed to save outfits", uU), this.getState().accountId === tU && [...this.unsaved.slots].every((UU => {
                let [uU, tU] = UU;
                return FU.get(uU) === tU
              }))) {
              const uU = [...FU.values()].every(qU.h);
              cU.i.showMessage({
                translationKey: uU ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const tU = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((UU => UU.map(((UU, uU) => {
                var FU;
                return null !== (FU = tU.get(uU)) && void 0 !== FU ? FU : UU
              })))), UU = !0
            }
          }
          for (const [UU, uU] of FU) this.unsaved.slots.get(UU) === uU && this.unsaved.slots.delete(UU)
        }
        this.sending = !1, UU && this.refresh()
      }
    }
    const SU = new JU;
    var ZU = FU(56184),
      jU = FU(1900),
      QU = FU(3509),
      rU = FU(4874),
      IU = FU(5061),
      kU = FU(3467),
      BU = FU(1712);
    FU(36805), FU(5067);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    FU(5709);
    var MU = FU(2497),
      XU = FU(4461),
      RU = FU(5071),
      fU = FU(1679),
      lU = FU(3763),
      OU = FU(1667),
      TU = FU(1548);

    function HU(UU) {
      let {
        wornOutfit: uU,
        onApply: FU,
        onOverwrite: aU,
        onDelete: gU
      } = UU;
      const {
        t: pU
      } = (0, xU.C)(), {
        accountId: NU,
        data: dU
      } = (0, EU.i)(SU, !1), {
        userContext: oU
      } = (0, nU.b)();

      function WU(UU) {
        var FU;
        return (0, qU.c)(null !== (FU = SU.getState().data) && void 0 !== FU ? FU : [], uU, UU) ? (cU.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (SU.save(UU, uU), !0)
      }
      return (0, tU.useEffect)((() => {
        SU.ensureLoaded()
      }), []), null === dU || NU !== oU.whamm ? null : (0, TU.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, TU.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, TU.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: pU("homePage:myOutfits")
          })
        }), (0, TU.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: dU.map(((UU, tU) => {
            const nU = (0, qU.h)(UU);
            return (0, TU.jsxs)("div", {
              className: AU()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !nU
              }),
              children: [(0, TU.jsxs)("div", {
                ...(0, sU.ib)(),
                role: nU ? "button" : "link",
                "data-pad-focusable": !0,
                className: AU()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: nU,
                  CharacterPresetCardActive: !nU && (0, qU.f)(UU, uU)
                }),
                onClick: () => {
                  nU ? WU(tU) : FU(UU)
                },
                children: [nU && (0, TU.jsxs)(TU.Fragment, {
                  children: [(0, TU.jsx)(BU.c, {
                    name: "plus"
                  }), pU("homePage:saveOutfit")]
                }), !nU && (0, TU.jsxs)(TU.Fragment, {
                  children: [(0, TU.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, TU.jsx)(lU.d, {
                      cosmetics: UU
                    })
                  }), (0, TU.jsx)(sU.bb, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, qU.f)(uU, UU) || WU(tU) && aU(tU, UU)
                    },
                    children: pU("general:save")
                  })]
                })]
              }), !nU && (0, TU.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": pU("general:delete"),
                title: pU("general:delete"),
                onClick: () => {
                  !async function(UU, uU) {
                    const FU = await OU.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: tU,
                        data: aU
                      } = SU.getState();
                    !0 === FU && tU === NU && null !== aU && (0, qU.g)(aU[UU], uU) && (SU.clear(UU), gU(UU))
                  }(tU, UU)
                },
                children: (0, TU.jsx)(BU.c, {
                  name: "trash-can"
                })
              })]
            }, tU)
          }))
        })]
      })
    }
    var mU = FU(384),
      wU = FU(1670);

    function YU() {
      (0, GU.p)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function VU(UU) {
      let {
        hU: uU,
        EU: FU,
        missingRanks: tU,
        playerRanks: aU,
        canBuy: gU,
        closePopup: pU
      } = UU;
      const {
        t: nU
      } = (0, xU.C)(), NU = (0, PU.l)(Date.now()), dU = KU.n.find((UU => aU.includes(UU.rank))), AU = nU((void 0 === dU ? NU : (0, PU.j)(dU.id)).nameKey), {
        title: oU,
        subtitle: LU,
        textOpts: eU,
        soldRankUnlocks: bU
      } = function(UU, uU, FU, tU) {
        const aU = UU.find((UU => !(0, KU.i)(KU.n, UU)));
        if (void 0 === aU) return {
          title: FU.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === aU) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: tU
            }
          },
          soldRankUnlocks: !1
        };
        const gU = {
          rank: WU.k[aU].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: uU.some(WU.v) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: gU,
            subtitle: {
              ...gU,
              tierRank: tU
            }
          },
          soldRankUnlocks: !1
        }
      }(tU, aU, NU, AU), qU = gU && bU;
      return (0, TU.jsx)(wU.j, {
        className: "RankLockedCosmeticPopup",
        title: oU,
        subtitle: LU,
        textOpts: eU,
        confirm: qU ? {
          text: "general:getItNow",
          onClick: () => {
            pU(), YU()
          }
        } : {
          text: "general:ok",
          onClick: pU
        },
        cancel: qU ? {
          text: "general:cancel",
          onClick: pU
        } : void 0,
        children: (0, TU.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, TU.jsx)(RU.d, {
            hU: uU,
            EU: FU
          })
        })
      })
    }
    var DU = FU(36846),
      Uu = FU(36848),
      uu = FU(3591);
    const Fu = {
      skin: "homePage:getTriedOnSkin",
      hat: "homePage:getTriedOnHat",
      head: "homePage:getTriedOnHead",
      eyebrows: "homePage:getTriedOnEyebrows",
      eyes: "homePage:getTriedOnEyes",
      back: "homePage:getTriedOnBack",
      body: "homePage:getTriedOnBody",
      legs: "homePage:getTriedOnLegs",
      shoes: "homePage:getTriedOnShoes",
      cape: "homePage:getTriedOnCape",
      nameColour: "homePage:getTriedOnNameColour",
      profileEffect: "homePage:getTriedOnProfileEffect",
      emote: "homePage:getTriedOnEmote",
      pet: "homePage:getTriedOnPet",
      aura: "homePage:getTriedOnAura",
      hands: "homePage:getTriedOnHands"
    };

    function tu(UU) {
      let {
        gets: uU
      } = UU;
      const {
        t: FU
      } = (0, xU.C)();
      return (0, TU.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: uU.map((UU => {
          let {
            kind: uU,
            pack: tU
          } = UU;
          return (0, TU.jsxs)(sU.r, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, rU.h)(tU, "triedOnGet")
            },
            children: [(0, TU.jsx)(BU.c, {
              name: "store"
            }), "characters" === uU ? FU("homePage:getPack", {
              name: (0, uu.k)(tU)
            }) : FU(Fu[uU])]
          }, uU + tU)
        }))
      })
    }
    var au = FU(36864);

    function gu(UU) {
      let {
        pack: uU,
        ownedPacks: FU,
        showStoreLink: tU = !1,
        children: aU
      } = UU;
      const {
        t: gU
      } = (0, xU.C)(), pU = jU.e[uU].purchasable && !FU.includes(uU) && jU.y.includes(uU), nU = rU.l[uU];
      return (0, TU.jsxs)("div", {
        className: AU()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: pU
        }),
        children: [nU && (0, TU.jsx)(nU, {}), (0, TU.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, TU.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, uu.k)(uU)
          }), (pU || tU) && (0, TU.jsxs)(sU.P, {
            onClick: () => {
              pU ? (0, rU.h)(uU) : (0, GU.p)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, TU.jsx)(BU.c, {
              name: "store"
            }), " ", gU("general:viewInShop")]
          })]
        }), pU && "bee" === uU && (0, TU.jsx)(rU.c, {}), aU]
      })
    }

    function pu(UU) {
      let {
        equippedEmoteIds: uU,
        ownedPacks: FU,
        canBuy: tU,
        onUpdateLoadout: aU,
        onEmoteSelected: gU,
        onEquipPreviewSkin: pU
      } = UU;
      const {
        t: nU
      } = (0, xU.C)(), NU = new Set(uU), dU = new Map, WU = Object.keys(LU.g.emote).sort(((UU, uU) => {
        var FU, tU, aU, gU;
        return (null !== (FU = null === (tU = (0, LU.i)("emote", UU)) || void 0 === tU ? void 0 : tU.clientIdx) && void 0 !== FU ? FU : 0) - (null !== (aU = null === (gU = (0, LU.i)("emote", uU)) || void 0 === gU ? void 0 : gU.clientIdx) && void 0 !== aU ? aU : 0)
      })).filter((UU => {
        const uU = (0, LU.l)("emote", UU),
          aU = (0, QU.G)("emote", UU, FU);
        return !(uU.purchasable && !aU && !tU) && (uU.clientSelectable || aU)
      }));
      for (const AU of WU) {
        const UU = (0, LU.i)("emote", AU).cosmeticPack;
        dU.has(UU) || dU.set(UU, []), dU.get(UU).push(AU)
      }
      const KU = Array.from(dU.keys());
      return (0, TU.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, TU.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, TU.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: nU("emotes:equippedCount", {
              count: uU.length,
              max: oU.k
            })
          }), (0, TU.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: nU("emotes:loadoutHint")
          })]
        }), KU.map((UU => {
          const tU = dU.get(UU);
          return (0, TU.jsx)(gu, {
            pack: UU,
            ownedPacks: FU,
            children: (0, TU.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: tU.map((UU => {
                var tU;
                const pU = uU.indexOf(UU),
                  dU = -1 !== pU,
                  WU = uU.length >= oU.k,
                  KU = (0, Uu.i)("emote", UU, FU),
                  xU = KU || !dU && WU,
                  LU = (0, CU.g)(UU);
                return (0, TU.jsxs)("div", {
                  className: AU()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: dU
                  }),
                  onClick: () => {
                    gU(UU)
                  },
                  children: [(0, TU.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, TU.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,XU.e)("emote",UU)})`
                      },
                      "aria-hidden": !0
                    }), (0, TU.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (tU = null === LU || void 0 === LU ? void 0 : LU.displayName) && void 0 !== tU ? tU : UU
                    })]
                  }), (0, TU.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [dU && (0, TU.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: pU + 1
                    }), KU && (0, TU.jsx)(BU.c, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, TU.jsx)(fU.e, {
                      tooltipInner: (0, TU.jsx)(TU.Fragment, {
                        children: nU(dU ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, TU.jsx)("div", {
                        className: AU()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: xU,
                          EmoteCustomPartToggleEquipped: dU
                        }),
                        onClick: FU => {
                          FU.stopPropagation(), xU || function(UU) {
                            NU.has(UU) ? aU(uU.filter((uU => uU !== UU))) : uU.length >= oU.k || aU([...uU, UU])
                          }(UU)
                        },
                        children: (0, TU.jsx)(BU.c, {
                          name: dU ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, UU)
              }))
            })
          }, UU)
        }))]
      })
    }
    const nu = (0, tU.memo)((function(UU) {
      var uU, FU;
      let {
        selectedTab: dU
      } = UU;
      const CU = "characters" === dU ? "skin" : dU,
        {
          t: GU
        } = (0, xU.C)(),
        {
          userContext: EU,
          isUserContextUpdating: yU
        } = (0, nU.b)(),
        cU = (0, aU.d)(),
        {
          gameState: zU
        } = (0, hU.m)(["gameState"]),
        [JU, rU] = (0, tU.useState)({}),
        XU = (0, tU.useRef)(JU);
      XU.current = JU;
      const [fU, lU] = (0, tU.useState)({}), [wU, uu] = (0, tU.useState)(null), {
        previewEmote: Fu,
        triggerEmote: nu
      } = (0, vU.c)(), Nu = (0, tU.useRef)(oU.r.reduce(((UU, uU) => (UU[uU] = (0, bU.e)(uU), UU)), {})), du = (0, tU.useRef)(!1), Au = (0, tU.useRef)(null), ou = (0, tU.useRef)(Fu);
      ou.current = Fu;
      const Wu = (0, tU.useRef)(null),
        Ku = (0, tU.useRef)(null);

      function xu() {
        null !== Wu.current && (clearTimeout(Wu.current), Wu.current = null);
        const UU = Ku.current;
        null !== UU && (Ku.current = null, (0, DU.e)(EU, [
          ["emote", UU]
        ]))
      }

      function Lu(UU, uU, FU) {
        var tU, aU, gU;
        Nu.current = {
          ...Nu.current,
          [UU]: uU
        }, cU(), FU && ((0, DU.e)(EU, [
          [UU, uU]
        ]), uu(null));
        const pU = (0, LU.i)(UU, uU);
        if (null !== pU && void 0 !== pU && pU.colourGroup && null !== (tU = jU.e[pU.cosmeticPack].colourGroups) && void 0 !== tU && null !== (aU = tU[pU.colourGroup]) && void 0 !== aU && aU.showSwatchSelector) {
          const FU = (0, LU.h)(uU);
          FU && lU((uU => ({
            ...uU,
            [`${pU.cosmeticPack}_${UU}_${pU.colourGroup}`]: parseInt(FU[1])
          })))
        }
        null !== (gU = Au.current) && void 0 !== gU && gU.isReady() && Au.current.updateCosmetic(UU, uU)
      }

      function eu(UU) {
        rU((uU => {
          const FU = {
            ...uU
          };
          return delete FU[UU], FU
        }))
      }

      function bu(UU, uU) {
        let {
          undoable: FU
        } = uU;
        Object.keys(JU).length > 0 && rU({});
        const tU = (0, Uu.e)(UU, Nu.current, qu, ((UU, uU) => (0, au.e)(Cu, UU, uU)));
        FU ? tU.length > 0 && uu({
          kind: "worn",
          outfit: (0, qU.j)(Nu.current)
        }) : uu(null);
        for (const [aU, gU] of tU) Lu(aU, gU, !1);
        tU.length > 0 && (0, DU.e)(EU, tU)
      }(0, iU.c)("cosmeticsUpdated", (UU => {
        let uU = !1;
        for (const {
            local: FU,
            hU: tU,
            EU: aU
          }
          of UU) {
          if (!FU) return;
          uU = !0, du.current || Lu(tU, aU, !1), cU()
        }
        uU && (du.current = !0)
      })), (0, tU.useEffect)((() => {
        if (!yU) {
          for (const [UU, uU] of Object.entries(EU.getPlayerCosmetics())) Lu(UU, uU, !1);
          cU()
        }
      }), [yU]), (0, tU.useEffect)((() => () => {
        xu()
      }), []);
      const qu = EU.getOwnedCosmeticPacks(),
        Cu = (0, au.d)(EU.dailyDrop, qu),
        vu = (0, MU.usePurchasesAllowed)(),
        iu = EU.getPlayerRanks(),
        su = EU === NU.NULL_USER_CONTEXT ? "" : EU.getPlayerName(),
        Gu = null !== (uU = null !== (FU = JU.nameColour) && void 0 !== FU ? FU : EU.getPlayerCosmetics().nameColour) && void 0 !== uU ? uU : WU.b,
        Pu = (0, tU.useMemo)((() => ({
          name: su,
          ranks: iu,
          nameColour: Gu
        })), [su, iu, Gu]),
        hu = Object.keys(LU.g[CU]).filter((UU => {
          const uU = (0, LU.l)(CU, UU),
            FU = (0, QU.G)(CU, UU, qu);
          return !(uU.purchasable && !FU && !vu) && (uU.clientSelectable || FU)
        })).sort(((UU, uU) => {
          var FU, tU, aU, gU;
          return (null !== (FU = null === (tU = (0, LU.i)(CU, UU)) || void 0 === tU ? void 0 : tU.clientIdx) && void 0 !== FU ? FU : 0) - (null !== (aU = null === (gU = (0, LU.i)(CU, uU)) || void 0 === gU ? void 0 : gU.clientIdx) && void 0 !== aU ? aU : 0)
        })),
        Eu = new Map;
      for (const tU of hu) {
        var yu;
        const UU = null === (yu = (0, LU.i)(CU, tU)) || void 0 === yu ? void 0 : yu.cosmeticPack;
        Eu.has(UU) || Eu.set(UU, []), Eu.get(UU).push(tU)
      }
      const cu = function(UU, uU) {
          const FU = new Set,
            tU = new Set;
          for (const [aU, gU] of Object.entries(LU.g[UU])) {
            if (void 0 === gU.colourGroup) continue;
            const pU = `${gU.cosmeticPack}_${gU.colourGroup}`;
            ((0, Uu.i)(UU, aU, uU) ? tU : FU).add(pU)
          }
          return new Set([...FU].filter((UU => tU.has(UU))))
        }(CU, qu),
        zu = new Map;
      for (const [tU, aU] of Eu) {
        const UU = [],
          uU = new Map;
        for (const tU of aU) {
          var Ju, Su;
          const FU = null !== (Ju = null === (Su = (0, LU.i)(CU, tU)) || void 0 === Su ? void 0 : Su.colourGroup) && void 0 !== Ju ? Ju : null;
          uU.has(FU) || (uU.set(FU, []), UU.push(FU)), uU.get(FU).push(tU)
        }
        const FU = UU.map((UU => {
          var FU;
          const aU = uU.get(UU),
            gU = UU ? null === (FU = jU.e[tU].colourGroups) || void 0 === FU ? void 0 : FU[UU] : void 0,
            pU = !0 === (null === gU || void 0 === gU ? void 0 : gU.showSwatchSelector) && !cu.has(`${tU}_${UU}`);
          if (pU && gU) {
            var nU;
            const uU = null !== (nU = fU[`${tU}_${CU}_${UU}`]) && void 0 !== nU ? nU : (0, jU.m)(gU.colours);
            return {
              groupName: UU,
              showSwatch: pU,
              cosmetics: aU.filter((UU => {
                const FU = (0, LU.h)(UU);
                return !FU || uU.toString() === FU[1].toString()
              }))
            }
          }
          return {
            groupName: UU,
            cosmetics: aU,
            showSwatch: pU
          }
        }));
        zu.set(tU, FU)
      }
      const Zu = Array.from(Eu.keys()),
        ju = new Map;
      for (const [tU, aU] of Object.entries(eU.e)) {
        const UU = jU.e[aU.cosmeticPack],
          uU = (0, QU.D)(aU.cosmetics, qu) || (0, Uu.q)(aU.cosmetics, qu),
          FU = void 0 !== (0, Uu.d)(tU);
        (UU.clientSelectable || FU || uU) && ((!UU.purchasable && !FU || uU || vu) && (ju.has(aU.cosmeticPack) || ju.set(aU.cosmeticPack, []), ju.get(aU.cosmeticPack).push([tU, aU])))
      }
      const Qu = Array.from(ju.keys()),
        ru = vu ? (0, Uu.f)(dU, JU, qu) : [],
        [Iu, ku] = (0, tU.useState)(!1);

      function Bu(UU, uU) {
        const FU = uU === Nu.current[UU],
          tU = JU[UU] === uU,
          aU = (0, Uu.i)(UU, uU, qu),
          gU = !aU && (0, au.e)(Cu, UU, uU),
          pU = aU || gU,
          nU = pU || FU ? [] : function(UU, uU, FU) {
            if ("cape" === UU) {
              const {
                needsSuperRankPerks: UU,
                rank: tU
              } = WU.i[uU];
              return [...UU && !(0, KU.b)(FU) ? [KU.p.rank] : [], ...void 0 === tU || FU.includes(tU) ? [] : [tU]]
            }
            return "nameColour" !== UU || (0, mU._d)(FU, uU) ? [] : [KU.p.rank]
          }(UU, uU, iu),
          NU = 0 === nU.length;
        return (0, TU.jsx)(au.b, {
          locked: gU,
          children: (0, TU.jsxs)("div", {
            "data-pad-focusable": !0,
            className: AU()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: FU && !tU,
              TryingOnCharCustomPartWrapper: tU,
              DisabledCharCustomPartWrapper: !NU,
              CharCustomPartWrapperProfileEffect: "profileEffect" === UU
            }),
            onClick: () => {
              if (!NU) return FU = {
                hU: UU,
                EU: uU,
                missingRanks: nU,
                playerRanks: iu,
                canBuy: vu
              }, void OU.NotificationProvider.showCustomPopup({
                body: UU => (0, TU.jsx)(VU, {
                  ...FU,
                  closePopup: UU
                }),
                disableExitButton: !0
              });
              var FU;
              if (pU) rU((FU => {
                if (FU[UU] === uU) {
                  const uU = {
                    ...FU
                  };
                  return delete uU[UU], uU
                }
                return {
                  ...FU,
                  [UU]: uU
                }
              }));
              else {
                var tU;
                if (JU[UU] && eu(UU), uU === Nu.current[UU]) return;
                null !== (tU = Au.current) && void 0 !== tU && tU.isReady() && Lu(UU, uU, !0)
              }
            },
            children: ["profileEffect" === UU ? (0, TU.jsx)(IU.c, {
              profileEffect: uU,
              name: EU.getPlayerName(),
              cosmetics: EU.getPlayerCosmetics()
            }) : (0, TU.jsx)(RU.d, {
              hU: UU,
              EU: uU
            }), pU && (0, TU.jsx)(BU.c, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, uU)
      }
      return !Iu && (ru.length > 0 || null !== wU) && ku(!0), (0, TU.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === CU || "nameColour" === CU) && !(0, KU.b)(iu) && (0, TU.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, TU.jsx)(PU.f, {}), GU((0, PU.l)(Date.now()).unlockWithKey), vu && (0, TU.jsx)(sU.r, {
            onClick: () => {
              YU()
            },
            children: GU("general:getItNow")
          })]
        }), (0, TU.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === dU && (0, TU.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, TU.jsx)(HU, {
              wornOutfit: (0, qU.j)(Nu.current),
              onApply: UU => {
                bu(UU, {
                  undoable: !0
                })
              },
              onOverwrite: (UU, uU) => {
                uu({
                  kind: "slot",
                  slot: UU,
                  outfit: uU
                })
              },
              onDelete: UU => {
                uu((uU => "slot" === (null === uU || void 0 === uU ? void 0 : uU.kind) && uU.slot === UU ? null : uU))
              }
            }), Qu.map((UU => {
              const uU = ju.get(UU);
              return (0, TU.jsxs)(gu, {
                pack: UU,
                ownedPacks: qu,
                showStoreLink: !jU.u.includes(UU) && uU.some((UU => {
                  let [uU, {
                    cosmetics: FU
                  }] = UU;
                  const tU = (0, Uu.d)(uU);
                  return (0, Uu.k)(FU, qu) && void 0 !== tU && (0, Uu.m)(tU, qu)
                })),
                children: [(0, TU.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: uU.map((UU => {
                    let [uU, {
                      cosmetics: FU
                    }] = UU;
                    const tU = (0, Uu.k)(FU, qu),
                      aU = !tU && (0, au.h)(Cu, FU),
                      gU = tU || aU,
                      pU = (0, qU.f)(FU, JU),
                      nU = !pU && (0, qU.f)(FU, Nu.current);
                    return (0, TU.jsx)(au.b, {
                      locked: aU,
                      children: (0, TU.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: AU()("CharacterPresetCard", {
                          CharacterPresetCardActive: nU,
                          CharacterPresetCardTryingOn: pU
                        }),
                        onClick: () => {
                          gU && !(0, Uu.q)(FU, qu) ? function(UU) {
                            (0, qU.f)(UU, JU) ? rU({}): rU({
                              ...UU
                            })
                          }(FU) : bu(FU, {
                            undoable: !0
                          })
                        },
                        children: [(0, TU.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,kU.i)(uU)})`
                          }
                        }), gU && (0, TU.jsx)(BU.c, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, uU)
                  }))
                }), uU.map((UU => {
                  let [uU, {
                    cosmetics: FU
                  }] = UU;
                  return (0, Uu.q)(FU, qu) && (0, TU.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, Uu.b)(FU).map((UU => {
                      let [uU, FU] = UU;
                      return Bu(uU, FU)
                    }))
                  }, uU)
                }))]
              }, UU)
            }))]
          }), "emote" === dU && (0, TU.jsx)(pu, {
            equippedEmoteIds: (0, bU.j)(Nu.current.emote),
            ownedPacks: qu,
            canBuy: vu,
            onUpdateLoadout: UU => {
              const uU = (0, bU.n)(UU);
              var FU;
              Nu.current = {
                ...Nu.current,
                emote: uU
              }, EU.setPlayerCosmetics("emote", uU), cU(), FU = uU, Ku.current = FU, null !== Wu.current && clearTimeout(Wu.current), Wu.current = setTimeout(xu, 350)
            },
            onEmoteSelected: nu,
            onEquipPreviewSkin: () => {
              ! function(UU, uU) {
                for (const FU of oU.r)(0, eU.i)(FU) && UU(FU, "skin" === FU ? "skin_preview" : `${FU}_none`, !1);
                uU()
              }(Lu, cU)
            }
          }), "characters" !== dU && "emote" !== dU && (0, TU.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, Zu.map((UU => {
              const uU = zu.get(UU);
              return (0, TU.jsx)(gu, {
                pack: UU,
                ownedPacks: qu,
                children: uU.map((uU => {
                  var FU;
                  let {
                    groupName: tU,
                    cosmetics: aU,
                    showSwatch: gU
                  } = uU;
                  const pU = tU ? null === (FU = jU.e[UU].colourGroups) || void 0 === FU ? void 0 : FU[tU] : void 0,
                    nU = `${UU}_${CU}_${tU}`;
                  return (0, TU.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [gU && pU && (0, TU.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...pU.colours.map(((UU, uU) => ({
                        color: UU,
                        index: uU
                      })))].sort(((UU, uU) => UU.color.order - uU.color.order)).map((uU => {
                        var FU;
                        let {
                          color: aU,
                          index: gU
                        } = uU;
                        return (0, TU.jsx)("div", {
                          className: AU()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (FU = fU[nU]) && void 0 !== FU ? FU : (0, jU.m)(pU.colours)) === gU
                          }),
                          style: {
                            backgroundColor: `rgb(${aU.rbg.join(",")})`
                          },
                          onClick: () => {
                            var uU;
                            lU((UU => ({
                              ...UU,
                              [nU]: gU
                            })));
                            const FU = JU[CU],
                              aU = FU ? (0, LU.i)(CU, FU) : null,
                              pU = (null === aU || void 0 === aU ? void 0 : aU.cosmeticPack) === UU,
                              NU = pU ? FU : Nu.current[CU],
                              dU = pU ? aU : (0, LU.i)(CU, NU);
                            if ((null === dU || void 0 === dU ? void 0 : dU.cosmeticPack) !== UU) return;
                            if ((null !== (uU = null === dU || void 0 === dU ? void 0 : dU.colourGroup) && void 0 !== uU ? uU : null) !== tU) return;
                            const AU = (0, LU.h)(NU);
                            if (AU) {
                              const UU = `${CU}_${AU[0]}_${gU}`;
                              (0, Uu.i)(CU, UU, qu) || (0, au.e)(Cu, CU, UU) ? rU((uU => ({
                                ...uU,
                                [CU]: UU
                              }))): (pU && eu(CU), Lu(CU, UU, !0))
                            }
                          }
                        }, aU.rbg.join())
                      }))
                    }), aU.map((UU => Bu(CU, UU)))]
                  }, null !== tU && void 0 !== tU ? tU : "ungrouped")
                }))
              }, UU)
            }))]
          }), (0, TU.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, TU.jsx)(ZU.CharacterPreview, {
              ref: Au,
              forcedCosmetics: JU,
              hA: Fu.id,
              emotePlaySeq: Fu.seq,
              nametag: Pu,
              onReady: () => {
                for (const UU of oU.r) Lu(UU, Nu.current[UU], !1)
              },
              onDrawn: UU => {
                var uU, FU;
                const tU = null === (uU = Au.current) || void 0 === uU || null === (FU = uU.getDevTools()) || void 0 === FU ? void 0 : FU.canvas(),
                  aU = (UU, uU) => 0 === Object.keys(XU.current).length && JSON.stringify(EU.getPlayerCosmetics()) === UU && ou.current.seq === uU.seq && null === ou.current.id,
                  nU = JSON.stringify(EU.getPlayerCosmetics()),
                  NU = ou.current;
                if (!gU.q || !UU || void 0 === tU || !aU(nU, NU)) return;
                const dU = (0, pU.d)(EU),
                  AU = Au.current;
                AU.setNametagShown(!1), (0, pU.b)(tU, dU, (() => aU(nU, NU))).catch((UU => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", UU)
                })).finally((() => {
                  AU.setNametagShown(!0)
                }))
              }
            }), Iu && (0, TU.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [ru.length > 0 && (0, TU.jsx)(tu, {
                gets: ru
              }), wU && (0, TU.jsxs)(sU.f, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === wU.kind ? bu(wU.outfit, {
                    undoable: !1
                  }) : (SU.save(wU.slot, wU.outfit), uu(null))
                },
                children: [(0, TU.jsx)(BU.c, {
                  name: "rotate-left"
                }), GU("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  56184: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CharacterPreview: () => xU
    });
    var tU = FU(55),
      aU = FU(4527),
      gU = FU(1487),
      pU = FU(4089),
      nU = FU(36805),
      NU = FU(4448),
      dU = FU(5079),
      AU = FU(1548);
    let oU = null;
    const WU = [],
      KU = .6 * Math.PI,
      xU = (0, tU.memo)((0, tU.forwardRef)((function(UU, uU) {
        let {
          onReady: FU,
          onDrawn: xU,
          onSetupFailed: LU,
          owner: eU = "other",
          framing: bU = "player",
          forcedCosmetics: qU,
          hA: CU,
          emotePlaySeq: vU,
          turntableFromYaw: iU = null,
          nametag: sU
        } = UU;
        const GU = (0, tU.useRef)(null),
          {
            width: PU,
            height: hU
          } = (0, aU.b)(GU),
          EU = (0, tU.useRef)({
            width: PU,
            height: hU
          });
        EU.current = {
          width: PU,
          height: hU
        };
        const yU = (0, tU.useRef)(null),
          cU = (0, tU.useRef)({}),
          zU = (0, tU.useRef)({}),
          [JU, SU] = (0, tU.useState)(!1),
          ZU = (0, tU.useRef)(FU);
        ZU.current = FU;
        const jU = (0, tU.useRef)(xU);
        jU.current = xU;
        const QU = (0, tU.useRef)(LU);
        QU.current = LU;
        const rU = (0, tU.useRef)(null),
          IU = (0, tU.useRef)(!1),
          kU = (0, tU.useRef)(sU);
        kU.current = sU;
        const BU = (0, tU.useRef)(!0),
          MU = (0, tU.useRef)(!1),
          XU = (0, tU.useCallback)((() => {
            const UU = yU.current;
            if (!UU || !jU.current || IU.current || !MU.current) return;
            const uU = {};
            rU.current = uU, queueMicrotask((() => {
              if (rU.current !== uU) return;
              const FU = Promise.all(gU.r.map((uU => UU.untilDrawn(uU)))).then((() => !0), (UU => (console.error("Failed to draw the character preview", UU), !1))),
                tU = new Promise((UU => {
                  setTimeout((() => {
                    UU(!1)
                  }), 1e4)
                }));
              Promise.race([FU, tU]).then((FU => {
                const tU = jU.current;
                yU.current === UU && rU.current === uU && !IU.current && tU && (IU.current = !0, tU(FU))
              }))
            }))
          }), []);
        return (0, tU.useImperativeHandle)(uU, (() => {
          const UU = (UU, uU) => {
            var FU;
            (cU.current[UU] = uU, null !== qU && void 0 !== qU && qU[UU]) || (null === (FU = yU.current) || void 0 === FU || FU.setCosmetic(UU, uU), XU())
          };
          return {
            updateCosmetic: UU,
            setAllCosmetics(uU) {
              for (const tU of gU.r) {
                var FU;
                UU(tU, null !== (FU = uU[tU]) && void 0 !== FU ? FU : (0, pU.e)(tU))
              }
            },
            isReady() {
              var UU, uU;
              return null !== (UU = null === (uU = yU.current) || void 0 === uU ? void 0 : uU.isReady()) && void 0 !== UU && UU
            },
            resetCamera() {
              var UU;
              null === (UU = yU.current) || void 0 === UU || UU.resetCamera()
            },
            setOrbit(UU) {
              var uU;
              null === (uU = yU.current) || void 0 === uU || uU.setOrbit(UU)
            },
            turnCamera(UU) {
              var uU;
              const FU = nU.c[bU];
              null === (uU = yU.current) || void 0 === uU || uU.setOrbit({
                ...FU,
                yaw: FU.yaw + UU
              })
            },
            async ensureReadyForCapture(UU) {
              var uU;
              await (null === (uU = yU.current) || void 0 === uU ? void 0 : uU.untilDrawn(UU))
            },
            getDevTools() {
              var UU;
              return null !== (UU = yU.current) && void 0 !== UU && UU.isReady() ? yU.current.dev : null
            },
            setNametagShown(UU) {
              var uU, FU;
              BU.current = UU, null === (uU = yU.current) || void 0 === uU || uU.setNametag(UU && null !== (FU = kU.current) && void 0 !== FU ? FU : null)
            }
          }
        }), [qU, bU, XU]), (0, tU.useEffect)((() => {
          const UU = NU.e.register(eU);
          let uU = !0;
          const FU = UU => {
            const FU = yU.current,
              tU = nU.i.openCharacter(GU.current, bU);
            if (yU.current = tU, oU = tU, FU) {
              FU.close();
              const {
                width: UU,
                height: uU
              } = EU.current;
              UU > 0 && uU > 0 && tU.resize(UU, uU)
            }
            zU.current = {}, SU(!1), tU.ready.then((() => {
              if (uU && yU.current === tU)
                if (SU(!0), UU) {
                  tU.resetCamera();
                  for (const UU of gU.r) {
                    var FU;
                    tU.setCosmetic(UU, null !== (FU = cU.current[UU]) && void 0 !== FU ? FU : (0, pU.e)(UU))
                  }
                } else ZU.current()
            })).catch((UU => {
              var FU;
              (console.error("Failed to set up the character preview", UU), uU && yU.current === tU) && (null === (FU = QU.current) || void 0 === FU || FU.call(QU))
            }))
          };
          FU(!1);
          const tU = {
            reopen: () => {
              FU(!0)
            }
          };
          return WU.push(tU), () => {
            uU = !1, UU();
            const FU = yU.current;
            oU === FU && (FU.resetCamera(), oU = null), FU.close(), yU.current = null;
            const aU = WU.indexOf(tU);
            if (WU.splice(aU, 1), aU === WU.length && aU > 0) {
              const UU = WU[aU - 1];
              queueMicrotask((() => {
                WU.at(-1) === UU && null === oU && nU.i.sharesCharacter() && UU.reopen()
              }))
            }
          }
        }), []), (0, tU.useEffect)((() => {
          PU <= 0 || hU <= 0 || yU.current.resize(PU, hU)
        }), [PU, hU]), (0, tU.useEffect)((() => {
          if (!JU) return;
          const UU = zU.current;
          for (const uU of gU.r) {
            const FU = null === qU || void 0 === qU ? void 0 : qU[uU],
              tU = UU[uU];
            FU && FU !== tU ? yU.current.setCosmetic(uU, FU) : !FU && tU && cU.current[uU] && yU.current.setCosmetic(uU, cU.current[uU])
          }
          zU.current = {
            ...qU
          }, MU.current = !0, XU()
        }), [qU, JU, XU]), (0, tU.useEffect)((() => {
          JU && yU.current.playEmote(null !== CU && void 0 !== CU ? CU : null)
        }), [CU, vU, JU]), (0, tU.useEffect)((() => {
          JU && BU.current && yU.current.setNametag(null !== sU && void 0 !== sU ? sU : null)
        }), [sU, JU]), (0, tU.useEffect)((() => {
          if (!JU || null === iU) return;
          const UU = yU.current,
            {
              pitch: uU,
              radius: FU
            } = nU.c[bU];
          if ((0, dU.e)()) return UU.setOrbit({
            yaw: iU + KU,
            pitch: uU,
            radius: FU
          }), () => {
            oU === UU && UU.resetCamera()
          };
          const tU = performance.now();
          let aU = 0;
          const gU = pU => {
            yU.current === UU && (UU.setOrbit({
              yaw: iU + (pU - tU) / 6e3 * 2 * Math.PI,
              pitch: uU,
              radius: FU
            }), aU = requestAnimationFrame(gU))
          };
          return aU = requestAnimationFrame(gU), () => {
            cancelAnimationFrame(aU), oU === UU && UU.resetCamera()
          }
        }), [JU, iU]), (0, AU.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: GU
        })
      })))
  },
  36864: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU,
      d: () => dU,
      e: () => AU,
      h: () => oU
    });
    var tU = FU(4080),
      aU = FU(4086),
      gU = FU(1679),
      pU = FU(1424),
      nU = FU(1342),
      NU = FU(1548);

    function dU(UU, uU) {
      return null === UU ? null : {
        collected: new Set(UU.collected),
        ownedPacks: uU
      }
    }

    function AU(UU, uU, FU) {
      return null !== UU && !(0, tU.h)(aU.c, uU, FU, UU.collected, UU.ownedPacks)
    }

    function oU(UU, uU) {
      return Object.entries(uU).some((uU => {
        let [FU, tU] = uU;
        return AU(UU, FU, tU)
      }))
    }

    function WU(UU) {
      let {
        locked: uU,
        children: FU
      } = UU;
      return uU ? (0, NU.jsx)(KU, {
        children: FU
      }) : FU
    }

    function KU(UU) {
      var uU;
      let {
        children: FU
      } = UU;
      const {
        t: tU
      } = (0, pU.C)(), {
        userContext: aU
      } = (0, nU.b)(), dU = null !== (uU = aU.dailyDrop) && void 0 !== uU && uU.hidden ? tU("dailyDrop:lockedFromHidden") : tU("dailyDrop:lockedFrom");
      return (0, NU.jsx)(gU.e, {
        tooltipInner: (0, NU.jsx)(NU.Fragment, {
          children: dU
        }),
        children: FU
      })
    }
  },
  36846: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(2400),
      aU = FU(1849);
    const gU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(UU, uU) {
        UU !== this.userContext && this.sendHeld(), this.userContext = UU;
        for (const [tU, aU] of uU) this.pending.set(tU, aU);
        if (null !== this.timer) return;
        const FU = this.lastSentAt + 1100 - Date.now();
        FU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const uU = Array.from(this.pending, (UU => {
          let [uU, FU] = UU;
          return {
            hU: uU,
            EU: FU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), aU.e.updateCosmetics(UU, uU).catch((UU => {
          console.error("Failed to update cosmetics", UU)
        }))
      }
    };

    function pU(UU, uU) {
      for (const [FU, tU] of uU) UU.setPlayerCosmetics(FU, tU);
      if (null === tU.gameBridge.latest("connectedGame").websocketUrl) gU.save(UU, uU);
      else
        for (const [FU, aU] of uU) tU.gameBridge.send("updateMyCosmetic", {
          hU: FU,
          EU: aU
        })
    }
  },
  36848: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU,
      d: () => xU,
      e: () => AU,
      f: () => bU,
      i: () => dU,
      k: () => oU,
      m: () => LU,
      q: () => KU
    });
    var tU = FU(3509),
      aU = FU(1900),
      gU = FU(3516),
      pU = FU(1906),
      nU = FU(36857),
      NU = FU(1487);

    function dU(UU, uU, FU) {
      return !(0, tU.x)(UU, uU) && !(0, tU.G)(UU, uU, FU)
    }

    function AU(UU, uU, FU, tU) {
      return Object.entries(UU).filter((UU => {
        let [aU, gU] = UU;
        return uU[aU] !== gU && !dU(aU, gU, FU) && !tU(aU, gU)
      }))
    }

    function oU(UU, uU) {
      return !(0, tU.D)(UU, uU)
    }

    function WU(UU) {
      return Object.entries(UU).filter((UU => {
        let [uU, FU] = UU;
        return !(0, tU.x)(uU, FU)
      }))
    }

    function KU(UU, uU) {
      return oU(UU, uU) && WU(UU).some((UU => {
        let [FU, aU] = UU;
        return (0, tU.G)(FU, aU, uU)
      }))
    }

    function xU(UU) {
      return aU.q.find((uU => (0, aU.i)(uU) === UU))
    }

    function LU(UU, uU) {
      return aU.y.includes(UU) && null === (0, tU.n)(UU, uU)
    }

    function eU(UU, uU, FU) {
      var aU;
      if (!dU(UU, uU, FU)) return null;
      const pU = (0, gU.i)(UU, uU).cosmeticPack;
      return LU(pU, FU) ? pU : null !== (aU = (0, tU.h)(UU, uU).find((UU => LU(UU, FU)))) && void 0 !== aU ? aU : null
    }

    function bU(UU, uU, FU) {
      const gU = function(UU, uU) {
          for (const [aU, gU] of Object.entries(pU.e)) {
            var FU;
            if (!(0, nU.f)(gU.cosmetics, UU) || !oU(gU.cosmetics, uU)) continue;
            const pU = null !== (FU = xU(aU)) && void 0 !== FU ? FU : gU.cosmeticPack;
            if (Object.entries(gU.cosmetics).every((UU => {
                let [FU, aU] = UU;
                return !dU(FU, aU, uU) || (0, tU.d)(pU, FU, aU)
              })) && LU(pU, uU)) return pU
          }
          return null
        }(uU, FU),
        AU = null === gU ? [] : [{
          kind: "characters",
          pack: gU
        }],
        WU = "characters" === UU ? NU.r : [UU, ...NU.r.filter((uU => uU !== UU))];
      for (const pU of WU) {
        const UU = uU[pU];
        if (void 0 === UU || null !== gU && (0, tU.d)(gU, pU, UU)) continue;
        const nU = eU(pU, UU, FU);
        if (null === nU) continue;
        const NU = void 0 === (0, aU.i)(nU) ? -1 : AU.findIndex((UU => UU.pack === nU)); - 1 === NU ? AU.push({
          kind: pU,
          pack: nU
        }) : AU[NU] = {
          kind: "characters",
          pack: nU
        }
      }
      return AU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);