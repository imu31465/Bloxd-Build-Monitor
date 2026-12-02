export const id = 252;
export const ids = [252, 642];
export const modules = {
  55729: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      CharacterCustomisationUI: () => ko
    });
    var qU = yU(68),
      RU = yU(3383),
      DU = yU(5366),
      VU = yU(5336),
      kU = yU(1369),
      MU = yU(1377),
      ZU = yU(1350),
      nU = yU.n(ZU),
      TU = yU(1493),
      hU = yU(718),
      PU = yU(703),
      pU = yU(1440),
      mU = yU(3444),
      CU = yU(1913),
      wU = yU(3990),
      KU = yU(36544),
      FU = yU(3453),
      eU = yU(4904),
      lU = yU(2385),
      sU = yU(1799),
      rU = yU(3392),
      aU = yU(3628),
      OU = yU(21),
      JU = yU(4053),
      GU = yU(1860),
      YU = yU(2251);
    class QU {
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
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return UU.map(((UU, yU) => {
          var qU, RU;
          return null !== (qU = null !== (RU = this.slots.get(yU)) && void 0 !== RU ? RU : oU.get(yU)) && void 0 !== qU ? qU : UU
        }))
      }
    }
    class AU extends JU.e {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new QU;
        super("saved outfits", (async oU => {
          const yU = UU.isFor(oU.whamm),
            qU = new Map(UU.slots),
            RU = await GU.b.getSavedOutfits(oU);
          return yU ? UU.overlay(RU, qU) : RU
        })), this.unsaved = UU, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(UU, oU) {
        var yU, qU;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(UU)) || this.unsaved.before.set(UU, null !== (yU = null === (qU = this.getState().data) || void 0 === qU ? void 0 : qU[UU]) && void 0 !== yU ? yU : {});
        this.unsaved.slots.set(UU, oU), this.update((yU => yU.map(((yU, qU) => qU === UU ? oU : yU)))), this.sending || this.sendUnsaved()
      }
      clear(UU) {
        this.save(UU, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let UU = !1;
        for (; this.unsaved.slots.size > 0;) {
          const yU = new Map(this.unsaved.slots);
          let qU = this.getState().accountId;
          try {
            const UU = await MU.userContextManager.getCurrentUserContext();
            if (qU = UU.whamm, this.unsaved.moveTo(UU.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: oU,
              data: RU
            } = this.getState();
            let DU = RU;
            oU === UU.whamm && null !== DU || (DU = this.unsaved.overlay(await GU.b.getSavedOutfits(UU)), this.refresh()), await GU.b.setSavedOutfits(UU, DU), this.unsaved.isFor(UU.whamm) && DU.forEach(((UU, oU) => {
              const qU = this.unsaved.slots.get(oU);
              void 0 === qU || qU === yU.get(oU) ? this.unsaved.before.delete(oU) : this.unsaved.before.set(oU, UU)
            }))
          } catch (oU) {
            if (console.error("Failed to save outfits", oU), this.getState().accountId === qU && [...this.unsaved.slots].every((UU => {
                let [oU, qU] = UU;
                return yU.get(oU) === qU
              }))) {
              const oU = [...yU.values()].every(KU.j);
              YU.g.showMessage({
                translationKey: oU ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const qU = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((UU => UU.map(((UU, oU) => {
                var yU;
                return null !== (yU = qU.get(oU)) && void 0 !== yU ? yU : UU
              })))), UU = !0
            }
          }
          for (const [UU, oU] of yU) this.unsaved.slots.get(UU) === oU && this.unsaved.slots.delete(UU)
        }
        this.sending = !1, UU && this.refresh()
      }
    }
    const HU = new AU;
    var bU = yU(55736),
      xU = yU(1909),
      NU = yU(3439),
      zU = yU(4706),
      vU = yU(4900),
      tU = yU(3396),
      gU = yU(1721);
    yU(36501), yU(4910);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    yU(5555);
    var LU = yU(2466),
      IU = yU(4335),
      BU = yU(4925),
      jU = yU(1695),
      SU = yU(3673),
      dU = yU(1687),
      uU = yU(1548);

    function XU(UU) {
      let {
        wornOutfit: oU,
        onApply: yU,
        onOverwrite: RU,
        onDelete: DU
      } = UU;
      const {
        t: VU
      } = (0, pU.J)(), {
        accountId: MU,
        data: ZU
      } = (0, JU.h)(HU, !1), {
        userContext: TU
      } = (0, kU.c)();

      function hU(UU) {
        var yU;
        return (0, KU.b)(null !== (yU = HU.getState().data) && void 0 !== yU ? yU : [], oU, UU) ? (YU.g.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (HU.save(UU, oU), !0)
      }
      return (0, qU.useEffect)((() => {
        HU.ensureLoaded()
      }), []), null === ZU || MU !== TU.whamm ? null : (0, uU.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, uU.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, uU.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: VU("homePage:myOutfits")
          })
        }), (0, uU.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: ZU.map(((UU, qU) => {
            const kU = (0, KU.j)(UU);
            return (0, uU.jsxs)("div", {
              className: nU()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !kU
              }),
              children: [(0, uU.jsxs)("div", {
                ...(0, sU._)(),
                role: kU ? "button" : "link",
                "data-pad-focusable": !0,
                className: nU()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: kU,
                  CharacterPresetCardActive: !kU && (0, KU.e)(UU, oU)
                }),
                onClick: () => {
                  kU ? hU(qU) : yU(UU)
                },
                children: [kU && (0, uU.jsxs)(uU.Fragment, {
                  children: [(0, uU.jsx)(gU.c, {
                    name: "plus"
                  }), VU("homePage:saveOutfit")]
                }), !kU && (0, uU.jsxs)(uU.Fragment, {
                  children: [(0, uU.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, uU.jsx)(SU.b, {
                      cosmetics: UU
                    })
                  }), (0, uU.jsx)(sU.S, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, KU.e)(oU, UU) || hU(qU) && RU(qU, UU)
                    },
                    children: VU("general:save")
                  })]
                })]
              }), !kU && (0, uU.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": VU("general:delete"),
                title: VU("general:delete"),
                onClick: () => {
                  !async function(UU, oU) {
                    const yU = await dU.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: qU,
                        data: RU
                      } = HU.getState();
                    !0 === yU && qU === MU && null !== RU && (0, KU.h)(RU[UU], oU) && (HU.clear(UU), DU(UU))
                  }(qU, UU)
                },
                children: (0, uU.jsx)(gU.c, {
                  name: "trash-can"
                })
              })]
            }, qU)
          }))
        })]
      })
    }
    var EU = yU(411),
      WU = yU(1691);

    function cU() {
      (0, rU.m)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function iU(UU) {
      let {
        hR: oU,
        PR: yU,
        missingRanks: qU,
        playerRanks: RU,
        canBuy: DU,
        closePopup: VU
      } = UU;
      const {
        t: kU
      } = (0, pU.J)(), MU = (0, aU.s)(Date.now()), ZU = PU.s.find((UU => RU.includes(UU.rank))), nU = kU((void 0 === ZU ? MU : (0, aU.m)(ZU.id)).nameKey), {
        title: TU,
        subtitle: mU,
        textOpts: CU,
        soldRankUnlocks: wU
      } = function(UU, oU, yU, qU) {
        const RU = UU.find((UU => !(0, PU.k)(PU.s, UU)));
        if (void 0 === RU) return {
          title: yU.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === RU) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: qU
            }
          },
          soldRankUnlocks: !1
        };
        const DU = {
          rank: hU.f[RU].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: oU.some(hU.i) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: DU,
            subtitle: {
              ...DU,
              tierRank: qU
            }
          },
          soldRankUnlocks: !1
        }
      }(qU, RU, MU, nU), KU = DU && wU;
      return (0, uU.jsx)(WU.g, {
        className: "RankLockedCosmeticPopup",
        title: TU,
        subtitle: mU,
        textOpts: CU,
        confirm: KU ? {
          text: "general:getItNow",
          onClick: () => {
            VU(), cU()
          }
        } : {
          text: "general:ok",
          onClick: VU
        },
        cancel: KU ? {
          text: "general:cancel",
          onClick: VU
        } : void 0,
        children: (0, uU.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, uU.jsx)(BU.c, {
            hR: oU,
            PR: yU
          })
        })
      })
    }
    var fU = yU(36534),
      Uo = yU(36540),
      oo = yU(3521);
    const yo = {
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

    function qo(UU) {
      let {
        gets: oU
      } = UU;
      const {
        t: yU
      } = (0, pU.J)();
      return (0, uU.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: oU.map((UU => {
          let {
            kind: oU,
            pack: qU
          } = UU;
          return (0, uU.jsxs)(sU.l, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, zU.e)(qU, "triedOnGet")
            },
            children: [(0, uU.jsx)(gU.c, {
              name: "store"
            }), "characters" === oU ? yU("homePage:getPack", {
              name: (0, oo.g)(qU)
            }) : yU(yo[oU])]
          }, oU + qU)
        }))
      })
    }
    var Ro = yU(36546);

    function Do(UU) {
      let {
        pack: oU,
        ownedPacks: yU,
        showStoreLink: qU = !1,
        children: RU
      } = UU;
      const {
        t: DU
      } = (0, pU.J)(), VU = xU.b[oU].purchasable && !yU.includes(oU) && xU.p.includes(oU), kU = zU.i[oU];
      return (0, uU.jsxs)("div", {
        className: nU()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: VU
        }),
        children: [kU && (0, uU.jsx)(kU, {}), (0, uU.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, uU.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, oo.g)(oU)
          }), (VU || qU) && (0, uU.jsxs)(sU.D, {
            onClick: () => {
              VU ? (0, zU.e)(oU) : (0, rU.m)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, uU.jsx)(gU.c, {
              name: "store"
            }), " ", DU("general:viewInShop")]
          })]
        }), VU && "bee" === oU && (0, uU.jsx)(zU.b, {}), RU]
      })
    }

    function Vo(UU) {
      let {
        equippedEmoteIds: oU,
        ownedPacks: yU,
        canBuy: qU,
        onUpdateLoadout: RU,
        onEmoteSelected: DU,
        onEquipPreviewSkin: VU
      } = UU;
      const {
        t: kU
      } = (0, pU.J)(), MU = new Set(oU), ZU = new Map, hU = Object.keys(mU.g.emote).sort(((UU, oU) => {
        var yU, qU, RU, DU;
        return (null !== (yU = null === (qU = (0, mU.o)("emote", UU)) || void 0 === qU ? void 0 : qU.clientIdx) && void 0 !== yU ? yU : 0) - (null !== (RU = null === (DU = (0, mU.o)("emote", oU)) || void 0 === DU ? void 0 : DU.clientIdx) && void 0 !== RU ? RU : 0)
      })).filter((UU => {
        const oU = (0, mU.r)("emote", UU),
          RU = (0, NU.E)("emote", UU, yU);
        return !(oU.purchasable && !RU && !qU) && (oU.clientSelectable || RU)
      }));
      for (const nU of hU) {
        const UU = (0, mU.o)("emote", nU).cosmeticPack;
        ZU.has(UU) || ZU.set(UU, []), ZU.get(UU).push(nU)
      }
      const PU = Array.from(ZU.keys());
      return (0, uU.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, uU.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, uU.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: kU("emotes:equippedCount", {
              count: oU.length,
              max: TU.n
            })
          }), (0, uU.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: kU("emotes:loadoutHint")
          })]
        }), PU.map((UU => {
          const qU = ZU.get(UU);
          return (0, uU.jsx)(Do, {
            pack: UU,
            ownedPacks: yU,
            children: (0, uU.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: qU.map((UU => {
                var qU;
                const VU = oU.indexOf(UU),
                  ZU = -1 !== VU,
                  hU = oU.length >= TU.n,
                  PU = (0, Uo.p)("emote", UU, yU),
                  pU = PU || !ZU && hU,
                  mU = (0, FU.h)(UU);
                return (0, uU.jsxs)("div", {
                  className: nU()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: ZU
                  }),
                  onClick: () => {
                    DU(UU)
                  },
                  children: [(0, uU.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, uU.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,IU.e)("emote",UU)})`
                      },
                      "aria-hidden": !0
                    }), (0, uU.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (qU = null === mU || void 0 === mU ? void 0 : mU.displayName) && void 0 !== qU ? qU : UU
                    })]
                  }), (0, uU.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [ZU && (0, uU.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: VU + 1
                    }), PU && (0, uU.jsx)(gU.c, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, uU.jsx)(jU.h, {
                      tooltipInner: (0, uU.jsx)(uU.Fragment, {
                        children: kU(ZU ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, uU.jsx)("div", {
                        className: nU()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: pU,
                          EmoteCustomPartToggleEquipped: ZU
                        }),
                        onClick: yU => {
                          yU.stopPropagation(), pU || function(UU) {
                            MU.has(UU) ? RU(oU.filter((oU => oU !== UU))) : oU.length >= TU.n || RU([...oU, UU])
                          }(UU)
                        },
                        children: (0, uU.jsx)(gU.c, {
                          name: ZU ? "minus" : "plus",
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
    const ko = (0, qU.memo)((function(UU) {
      var oU, yU;
      let {
        selectedTab: ZU
      } = UU;
      const FU = "characters" === ZU ? "skin" : ZU,
        {
          t: rU
        } = (0, pU.J)(),
        {
          userContext: JU,
          isUserContextUpdating: GU
        } = (0, kU.c)(),
        YU = (0, RU.c)(),
        {
          gameState: QU
        } = (0, OU.q)(["gameState"]),
        [AU, zU] = (0, qU.useState)({}),
        IU = (0, qU.useRef)(AU);
      IU.current = AU;
      const [jU, SU] = (0, qU.useState)({}), [WU, oo] = (0, qU.useState)(null), {
        previewEmote: yo,
        triggerEmote: ko
      } = (0, eU.d)(), Mo = (0, qU.useRef)(TU.u.reduce(((UU, oU) => (UU[oU] = (0, wU.d)(oU), UU)), {})), Zo = (0, qU.useRef)(!1), no = (0, qU.useRef)(null), To = (0, qU.useRef)(yo);
      To.current = yo;
      const ho = (0, qU.useRef)(null),
        Po = (0, qU.useRef)(null);

      function po() {
        null !== ho.current && (clearTimeout(ho.current), ho.current = null);
        const UU = Po.current;
        null !== UU && (Po.current = null, (0, fU.e)(JU, [
          ["emote", UU]
        ]))
      }

      function mo(UU, oU, yU) {
        var qU, RU, DU;
        Mo.current = {
          ...Mo.current,
          [UU]: oU
        }, YU(), yU && ((0, fU.e)(JU, [
          [UU, oU]
        ]), oo(null));
        const VU = (0, mU.o)(UU, oU);
        if (null !== VU && void 0 !== VU && VU.colourGroup && null !== (qU = xU.b[VU.cosmeticPack].colourGroups) && void 0 !== qU && null !== (RU = qU[VU.colourGroup]) && void 0 !== RU && RU.showSwatchSelector) {
          const yU = (0, mU.k)(oU);
          yU && SU((oU => ({
            ...oU,
            [`${VU.cosmeticPack}_${UU}_${VU.colourGroup}`]: parseInt(yU[1])
          })))
        }
        null !== (DU = no.current) && void 0 !== DU && DU.isReady() && no.current.updateCosmetic(UU, oU)
      }

      function Co(UU) {
        zU((oU => {
          const yU = {
            ...oU
          };
          return delete yU[UU], yU
        }))
      }

      function wo(UU, oU) {
        let {
          undoable: yU
        } = oU;
        Object.keys(AU).length > 0 && zU({});
        const qU = (0, Uo.j)(UU, Mo.current, Ko, ((UU, oU) => (0, Ro.j)(Fo, UU, oU)));
        yU ? qU.length > 0 && oo({
          kind: "worn",
          outfit: (0, KU.l)(Mo.current)
        }) : oo(null);
        for (const [RU, DU] of qU) mo(RU, DU, !1);
        qU.length > 0 && (0, fU.e)(JU, qU)
      }(0, lU.c)("cosmeticsUpdated", (UU => {
        let oU = !1;
        for (const {
            local: yU,
            hR: qU,
            PR: RU
          }
          of UU) {
          if (!yU) return;
          oU = !0, Zo.current || mo(qU, RU, !1), YU()
        }
        oU && (Zo.current = !0)
      })), (0, qU.useEffect)((() => {
        if (!GU) {
          for (const [UU, oU] of Object.entries(JU.getPlayerCosmetics())) mo(UU, oU, !1);
          YU()
        }
      }), [GU]), (0, qU.useEffect)((() => () => {
        po()
      }), []);
      const Ko = JU.getOwnedCosmeticPacks(),
        Fo = (0, Ro.f)(JU.dailyDrop, Ko),
        eo = (0, LU.usePurchasesAllowed)(),
        so = JU.getPlayerRanks(),
        ro = JU === MU.NULL_USER_CONTEXT ? "" : JU.getPlayerName(),
        ao = null !== (oU = null !== (yU = AU.nameColour) && void 0 !== yU ? yU : JU.getPlayerCosmetics().nameColour) && void 0 !== oU ? oU : hU.b,
        Oo = (0, qU.useMemo)((() => ({
          name: ro,
          ranks: so,
          nameColour: ao
        })), [ro, so, ao]),
        Jo = Object.keys(mU.g[FU]).filter((UU => {
          const oU = (0, mU.r)(FU, UU),
            yU = (0, NU.E)(FU, UU, Ko);
          return !(oU.purchasable && !yU && !eo) && (oU.clientSelectable || yU)
        })).sort(((UU, oU) => {
          var yU, qU, RU, DU;
          return (null !== (yU = null === (qU = (0, mU.o)(FU, UU)) || void 0 === qU ? void 0 : qU.clientIdx) && void 0 !== yU ? yU : 0) - (null !== (RU = null === (DU = (0, mU.o)(FU, oU)) || void 0 === DU ? void 0 : DU.clientIdx) && void 0 !== RU ? RU : 0)
        })),
        Go = new Map;
      for (const qU of Jo) {
        var Yo;
        const UU = null === (Yo = (0, mU.o)(FU, qU)) || void 0 === Yo ? void 0 : Yo.cosmeticPack;
        Go.has(UU) || Go.set(UU, []), Go.get(UU).push(qU)
      }
      const Qo = function(UU, oU) {
          const yU = new Set,
            qU = new Set;
          for (const [RU, DU] of Object.entries(mU.g[UU])) {
            if (void 0 === DU.colourGroup) continue;
            const VU = `${DU.cosmeticPack}_${DU.colourGroup}`;
            ((0, Uo.p)(UU, RU, oU) ? qU : yU).add(VU)
          }
          return new Set([...yU].filter((UU => qU.has(UU))))
        }(FU, Ko),
        Ao = new Map;
      for (const [qU, RU] of Go) {
        const UU = [],
          oU = new Map;
        for (const qU of RU) {
          var Ho, bo;
          const yU = null !== (Ho = null === (bo = (0, mU.o)(FU, qU)) || void 0 === bo ? void 0 : bo.colourGroup) && void 0 !== Ho ? Ho : null;
          oU.has(yU) || (oU.set(yU, []), UU.push(yU)), oU.get(yU).push(qU)
        }
        const yU = UU.map((UU => {
          var yU;
          const RU = oU.get(UU),
            DU = UU ? null === (yU = xU.b[qU].colourGroups) || void 0 === yU ? void 0 : yU[UU] : void 0,
            VU = !0 === (null === DU || void 0 === DU ? void 0 : DU.showSwatchSelector) && !Qo.has(`${qU}_${UU}`);
          if (VU && DU) {
            var kU;
            const oU = null !== (kU = jU[`${qU}_${FU}_${UU}`]) && void 0 !== kU ? kU : (0, xU.h)(DU.colours);
            return {
              groupName: UU,
              showSwatch: VU,
              cosmetics: RU.filter((UU => {
                const yU = (0, mU.k)(UU);
                return !yU || oU.toString() === yU[1].toString()
              }))
            }
          }
          return {
            groupName: UU,
            cosmetics: RU,
            showSwatch: VU
          }
        }));
        Ao.set(qU, yU)
      }
      const xo = Array.from(Go.keys()),
        No = new Map;
      for (const [qU, RU] of Object.entries(CU.c)) {
        const UU = xU.b[RU.cosmeticPack],
          oU = (0, NU.B)(RU.cosmetics, Ko) || (0, Uo.w)(RU.cosmetics, Ko),
          yU = void 0 !== (0, Uo.i)(qU);
        (UU.clientSelectable || yU || oU) && ((!UU.purchasable && !yU || oU || eo) && (No.has(RU.cosmeticPack) || No.set(RU.cosmeticPack, []), No.get(RU.cosmeticPack).push([qU, RU])))
      }
      const zo = Array.from(No.keys()),
        vo = eo ? (0, Uo.m)(ZU, AU, Ko) : [],
        [to, go] = (0, qU.useState)(!1);

      function Lo(UU, oU) {
        const yU = oU === Mo.current[UU],
          qU = AU[UU] === oU,
          RU = (0, Uo.p)(UU, oU, Ko),
          DU = !RU && (0, Ro.j)(Fo, UU, oU),
          VU = RU || DU,
          kU = VU || yU ? [] : function(UU, oU, yU) {
            if ("cape" === UU) {
              const {
                needsSuperRankPerks: UU,
                rank: qU
              } = hU.e[oU];
              return [...UU && !(0, PU.d)(yU) ? [PU.u.rank] : [], ...void 0 === qU || yU.includes(qU) ? [] : [qU]]
            }
            return "nameColour" !== UU || (0, EU.le)(yU, oU) ? [] : [PU.u.rank]
          }(UU, oU, so),
          MU = 0 === kU.length;
        return (0, uU.jsx)(Ro.e, {
          locked: DU,
          children: (0, uU.jsxs)("div", {
            "data-pad-focusable": !0,
            className: nU()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: yU && !qU,
              TryingOnCharCustomPartWrapper: qU,
              DisabledCharCustomPartWrapper: !MU,
              CharCustomPartWrapperProfileEffect: "profileEffect" === UU
            }),
            onClick: () => {
              if (!MU) return yU = {
                hR: UU,
                PR: oU,
                missingRanks: kU,
                playerRanks: so,
                canBuy: eo
              }, void dU.NotificationProvider.showCustomPopup({
                body: UU => (0, uU.jsx)(iU, {
                  ...yU,
                  closePopup: UU
                }),
                disableExitButton: !0
              });
              var yU;
              if (VU) zU((yU => {
                if (yU[UU] === oU) {
                  const oU = {
                    ...yU
                  };
                  return delete oU[UU], oU
                }
                return {
                  ...yU,
                  [UU]: oU
                }
              }));
              else {
                var qU;
                if (AU[UU] && Co(UU), oU === Mo.current[UU]) return;
                null !== (qU = no.current) && void 0 !== qU && qU.isReady() && mo(UU, oU, !0)
              }
            },
            children: ["profileEffect" === UU ? (0, uU.jsx)(vU.c, {
              profileEffect: oU,
              name: JU.getPlayerName(),
              cosmetics: JU.getPlayerCosmetics()
            }) : (0, uU.jsx)(BU.c, {
              hR: UU,
              PR: oU
            }), VU && (0, uU.jsx)(gU.c, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, oU)
      }
      return !to && (vo.length > 0 || null !== WU) && go(!0), (0, uU.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === FU || "nameColour" === FU) && !(0, PU.d)(so) && (0, uU.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, uU.jsx)(aU.i, {}), rU((0, aU.s)(Date.now()).unlockWithKey), eo && (0, uU.jsx)(sU.l, {
            onClick: () => {
              cU()
            },
            children: rU("general:getItNow")
          })]
        }), (0, uU.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === ZU && (0, uU.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, uU.jsx)(XU, {
              wornOutfit: (0, KU.l)(Mo.current),
              onApply: UU => {
                wo(UU, {
                  undoable: !0
                })
              },
              onOverwrite: (UU, oU) => {
                oo({
                  kind: "slot",
                  slot: UU,
                  outfit: oU
                })
              },
              onDelete: UU => {
                oo((oU => "slot" === (null === oU || void 0 === oU ? void 0 : oU.kind) && oU.slot === UU ? null : oU))
              }
            }), zo.map((UU => {
              const oU = No.get(UU);
              return (0, uU.jsxs)(Do, {
                pack: UU,
                ownedPacks: Ko,
                showStoreLink: !xU.n.includes(UU) && oU.some((UU => {
                  let [oU, {
                    cosmetics: yU
                  }] = UU;
                  const qU = (0, Uo.i)(oU);
                  return (0, Uo.s)(yU, Ko) && void 0 !== qU && (0, Uo.t)(qU, Ko)
                })),
                children: [(0, uU.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: oU.map((UU => {
                    let [oU, {
                      cosmetics: yU
                    }] = UU;
                    const qU = (0, Uo.s)(yU, Ko),
                      RU = !qU && (0, Ro.k)(Fo, yU),
                      DU = qU || RU,
                      VU = (0, KU.e)(yU, AU),
                      kU = !VU && (0, KU.e)(yU, Mo.current);
                    return (0, uU.jsx)(Ro.e, {
                      locked: RU,
                      children: (0, uU.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: nU()("CharacterPresetCard", {
                          CharacterPresetCardActive: kU,
                          CharacterPresetCardTryingOn: VU
                        }),
                        onClick: () => {
                          DU && !(0, Uo.w)(yU, Ko) ? function(UU) {
                            (0, KU.e)(UU, AU) ? zU({}): zU({
                              ...UU
                            })
                          }(yU) : wo(yU, {
                            undoable: !0
                          })
                        },
                        children: [(0, uU.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,tU.j)(oU)})`
                          }
                        }), DU && (0, uU.jsx)(gU.c, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, oU)
                  }))
                }), oU.map((UU => {
                  let [oU, {
                    cosmetics: yU
                  }] = UU;
                  return (0, Uo.w)(yU, Ko) && (0, uU.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, Uo.e)(yU).map((UU => {
                      let [oU, yU] = UU;
                      return Lo(oU, yU)
                    }))
                  }, oU)
                }))]
              }, UU)
            }))]
          }), "emote" === ZU && (0, uU.jsx)(Vo, {
            equippedEmoteIds: (0, wU.l)(Mo.current.emote),
            ownedPacks: Ko,
            canBuy: eo,
            onUpdateLoadout: UU => {
              const oU = (0, wU.m)(UU);
              var yU;
              Mo.current = {
                ...Mo.current,
                emote: oU
              }, JU.setPlayerCosmetics("emote", oU), YU(), yU = oU, Po.current = yU, null !== ho.current && clearTimeout(ho.current), ho.current = setTimeout(po, 350)
            },
            onEmoteSelected: ko,
            onEquipPreviewSkin: () => {
              ! function(UU, oU) {
                for (const yU of TU.u)(0, CU.f)(yU) && UU(yU, "skin" === yU ? "skin_preview" : `${yU}_none`, !1);
                oU()
              }(mo, YU)
            }
          }), "characters" !== ZU && "emote" !== ZU && (0, uU.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, xo.map((UU => {
              const oU = Ao.get(UU);
              return (0, uU.jsx)(Do, {
                pack: UU,
                ownedPacks: Ko,
                children: oU.map((oU => {
                  var yU;
                  let {
                    groupName: qU,
                    cosmetics: RU,
                    showSwatch: DU
                  } = oU;
                  const VU = qU ? null === (yU = xU.b[UU].colourGroups) || void 0 === yU ? void 0 : yU[qU] : void 0,
                    kU = `${UU}_${FU}_${qU}`;
                  return (0, uU.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [DU && VU && (0, uU.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...VU.colours.map(((UU, oU) => ({
                        color: UU,
                        index: oU
                      })))].sort(((UU, oU) => UU.color.order - oU.color.order)).map((oU => {
                        var yU;
                        let {
                          color: RU,
                          index: DU
                        } = oU;
                        return (0, uU.jsx)("div", {
                          className: nU()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (yU = jU[kU]) && void 0 !== yU ? yU : (0, xU.h)(VU.colours)) === DU
                          }),
                          style: {
                            backgroundColor: `rgb(${RU.rbg.join(",")})`
                          },
                          onClick: () => {
                            var oU;
                            SU((UU => ({
                              ...UU,
                              [kU]: DU
                            })));
                            const yU = AU[FU],
                              RU = yU ? (0, mU.o)(FU, yU) : null,
                              VU = (null === RU || void 0 === RU ? void 0 : RU.cosmeticPack) === UU,
                              MU = VU ? yU : Mo.current[FU],
                              ZU = VU ? RU : (0, mU.o)(FU, MU);
                            if ((null === ZU || void 0 === ZU ? void 0 : ZU.cosmeticPack) !== UU) return;
                            if ((null !== (oU = null === ZU || void 0 === ZU ? void 0 : ZU.colourGroup) && void 0 !== oU ? oU : null) !== qU) return;
                            const nU = (0, mU.k)(MU);
                            if (nU) {
                              const UU = `${FU}_${nU[0]}_${DU}`;
                              (0, Uo.p)(FU, UU, Ko) || (0, Ro.j)(Fo, FU, UU) ? zU((oU => ({
                                ...oU,
                                [FU]: UU
                              }))): (VU && Co(FU), mo(FU, UU, !0))
                            }
                          }
                        }, RU.rbg.join())
                      }))
                    }), RU.map((UU => Lo(FU, UU)))]
                  }, null !== qU && void 0 !== qU ? qU : "ungrouped")
                }))
              }, UU)
            }))]
          }), (0, uU.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, uU.jsx)(bU.CharacterPreview, {
              ref: no,
              forcedCosmetics: AU,
              vV: yo.id,
              emotePlaySeq: yo.seq,
              nametag: Oo,
              onReady: () => {
                for (const UU of TU.u) mo(UU, Mo.current[UU], !1)
              },
              onDrawn: UU => {
                var oU, yU;
                const qU = null === (oU = no.current) || void 0 === oU || null === (yU = oU.getDevTools()) || void 0 === yU ? void 0 : yU.canvas(),
                  RU = (UU, oU) => 0 === Object.keys(IU.current).length && JSON.stringify(JU.getPlayerCosmetics()) === UU && To.current.seq === oU.seq && null === To.current.id,
                  kU = JSON.stringify(JU.getPlayerCosmetics()),
                  MU = To.current;
                if (!DU.q || !UU || void 0 === qU || !RU(kU, MU)) return;
                const ZU = (0, VU.e)(JU),
                  nU = no.current;
                nU.setNametagShown(!1), (0, VU.b)(qU, ZU, (() => RU(kU, MU))).catch((UU => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", UU)
                })).finally((() => {
                  nU.setNametagShown(!0)
                }))
              }
            }), to && (0, uU.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [vo.length > 0 && (0, uU.jsx)(qo, {
                gets: vo
              }), WU && (0, uU.jsxs)(sU.e, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === WU.kind ? wo(WU.outfit, {
                    undoable: !1
                  }) : (HU.save(WU.slot, WU.outfit), oo(null))
                },
                children: [(0, uU.jsx)(gU.c, {
                  name: "rotate-left"
                }), rU("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  55736: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      CharacterPreview: () => pU
    });
    var qU = yU(68),
      RU = yU(4404),
      DU = yU(1493),
      VU = yU(3990),
      kU = yU(36501),
      MU = yU(4322),
      ZU = yU(4935),
      nU = yU(1548);
    let TU = null;
    const hU = [],
      PU = .6 * Math.PI,
      pU = (0, qU.memo)((0, qU.forwardRef)((function(UU, oU) {
        let {
          onReady: yU,
          onDrawn: pU,
          onSetupFailed: mU,
          owner: CU = "other",
          framing: wU = "player",
          forcedCosmetics: KU,
          vV: FU,
          emotePlaySeq: eU,
          turntableFromYaw: lU = null,
          nametag: sU
        } = UU;
        const rU = (0, qU.useRef)(null),
          {
            width: aU,
            height: OU
          } = (0, RU.e)(rU),
          JU = (0, qU.useRef)({
            width: aU,
            height: OU
          });
        JU.current = {
          width: aU,
          height: OU
        };
        const GU = (0, qU.useRef)(null),
          YU = (0, qU.useRef)({}),
          QU = (0, qU.useRef)({}),
          [AU, HU] = (0, qU.useState)(!1),
          bU = (0, qU.useRef)(yU);
        bU.current = yU;
        const xU = (0, qU.useRef)(pU);
        xU.current = pU;
        const NU = (0, qU.useRef)(mU);
        NU.current = mU;
        const zU = (0, qU.useRef)(null),
          vU = (0, qU.useRef)(!1),
          tU = (0, qU.useRef)(sU);
        tU.current = sU;
        const gU = (0, qU.useRef)(!0),
          LU = (0, qU.useRef)(!1),
          IU = (0, qU.useCallback)((() => {
            const UU = GU.current;
            if (!UU || !xU.current || vU.current || !LU.current) return;
            const oU = {};
            zU.current = oU, queueMicrotask((() => {
              if (zU.current !== oU) return;
              const yU = Promise.all(DU.u.map((oU => UU.untilDrawn(oU)))).then((() => !0), (UU => (console.error("Failed to draw the character preview", UU), !1))),
                qU = new Promise((UU => {
                  setTimeout((() => {
                    UU(!1)
                  }), 1e4)
                }));
              Promise.race([yU, qU]).then((yU => {
                const qU = xU.current;
                GU.current === UU && zU.current === oU && !vU.current && qU && (vU.current = !0, qU(yU))
              }))
            }))
          }), []);
        return (0, qU.useImperativeHandle)(oU, (() => {
          const UU = (UU, oU) => {
            var yU;
            (YU.current[UU] = oU, null !== KU && void 0 !== KU && KU[UU]) || (null === (yU = GU.current) || void 0 === yU || yU.setCosmetic(UU, oU), IU())
          };
          return {
            updateCosmetic: UU,
            setAllCosmetics(oU) {
              for (const qU of DU.u) {
                var yU;
                UU(qU, null !== (yU = oU[qU]) && void 0 !== yU ? yU : (0, VU.d)(qU))
              }
            },
            isReady() {
              var UU, oU;
              return null !== (UU = null === (oU = GU.current) || void 0 === oU ? void 0 : oU.isReady()) && void 0 !== UU && UU
            },
            resetCamera() {
              var UU;
              null === (UU = GU.current) || void 0 === UU || UU.resetCamera()
            },
            setOrbit(UU) {
              var oU;
              null === (oU = GU.current) || void 0 === oU || oU.setOrbit(UU)
            },
            turnCamera(UU) {
              var oU;
              const yU = kU.b[wU];
              null === (oU = GU.current) || void 0 === oU || oU.setOrbit({
                ...yU,
                yaw: yU.yaw + UU
              })
            },
            async ensureReadyForCapture(UU) {
              var oU;
              await (null === (oU = GU.current) || void 0 === oU ? void 0 : oU.untilDrawn(UU))
            },
            getDevTools() {
              var UU;
              return null !== (UU = GU.current) && void 0 !== UU && UU.isReady() ? GU.current.dev : null
            },
            setNametagShown(UU) {
              var oU, yU;
              gU.current = UU, null === (oU = GU.current) || void 0 === oU || oU.setNametag(UU && null !== (yU = tU.current) && void 0 !== yU ? yU : null)
            }
          }
        }), [KU, wU, IU]), (0, qU.useEffect)((() => {
          const UU = MU.e.register(CU);
          let oU = !0;
          const yU = UU => {
            const yU = GU.current,
              qU = kU.f.openCharacter(rU.current, wU);
            if (GU.current = qU, TU = qU, yU) {
              yU.close();
              const {
                width: UU,
                height: oU
              } = JU.current;
              UU > 0 && oU > 0 && qU.resize(UU, oU)
            }
            QU.current = {}, HU(!1), qU.ready.then((() => {
              if (oU && GU.current === qU)
                if (HU(!0), UU) {
                  qU.resetCamera();
                  for (const UU of DU.u) {
                    var yU;
                    qU.setCosmetic(UU, null !== (yU = YU.current[UU]) && void 0 !== yU ? yU : (0, VU.d)(UU))
                  }
                } else bU.current()
            })).catch((UU => {
              var yU;
              (console.error("Failed to set up the character preview", UU), oU && GU.current === qU) && (null === (yU = NU.current) || void 0 === yU || yU.call(NU))
            }))
          };
          yU(!1);
          const qU = {
            reopen: () => {
              yU(!0)
            }
          };
          return hU.push(qU), () => {
            oU = !1, UU();
            const yU = GU.current;
            TU === yU && (yU.resetCamera(), TU = null), yU.close(), GU.current = null;
            const RU = hU.indexOf(qU);
            if (hU.splice(RU, 1), RU === hU.length && RU > 0) {
              const UU = hU[RU - 1];
              queueMicrotask((() => {
                hU.at(-1) === UU && null === TU && kU.f.sharesCharacter() && UU.reopen()
              }))
            }
          }
        }), []), (0, qU.useEffect)((() => {
          aU <= 0 || OU <= 0 || GU.current.resize(aU, OU)
        }), [aU, OU]), (0, qU.useEffect)((() => {
          if (!AU) return;
          const UU = QU.current;
          for (const oU of DU.u) {
            const yU = null === KU || void 0 === KU ? void 0 : KU[oU],
              qU = UU[oU];
            yU && yU !== qU ? GU.current.setCosmetic(oU, yU) : !yU && qU && YU.current[oU] && GU.current.setCosmetic(oU, YU.current[oU])
          }
          QU.current = {
            ...KU
          }, LU.current = !0, IU()
        }), [KU, AU, IU]), (0, qU.useEffect)((() => {
          AU && GU.current.playEmote(null !== FU && void 0 !== FU ? FU : null)
        }), [FU, eU, AU]), (0, qU.useEffect)((() => {
          AU && gU.current && GU.current.setNametag(null !== sU && void 0 !== sU ? sU : null)
        }), [sU, AU]), (0, qU.useEffect)((() => {
          if (!AU || null === lU) return;
          const UU = GU.current,
            {
              pitch: oU,
              radius: yU
            } = kU.b[wU];
          if ((0, ZU.d)()) return UU.setOrbit({
            yaw: lU + PU,
            pitch: oU,
            radius: yU
          }), () => {
            TU === UU && UU.resetCamera()
          };
          const qU = performance.now();
          let RU = 0;
          const DU = VU => {
            GU.current === UU && (UU.setOrbit({
              yaw: lU + (VU - qU) / 6e3 * 2 * Math.PI,
              pitch: oU,
              radius: yU
            }), RU = requestAnimationFrame(DU))
          };
          return RU = requestAnimationFrame(DU), () => {
            cancelAnimationFrame(RU), TU === UU && UU.resetCamera()
          }
        }), [AU, lU]), (0, nU.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: rU
        })
      })))
  },
  36546: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => hU,
      f: () => ZU,
      j: () => nU,
      k: () => TU
    });
    var qU = yU(3977),
      RU = yU(3983),
      DU = yU(1695),
      VU = yU(1440),
      kU = yU(1369),
      MU = yU(1548);

    function ZU(UU, oU) {
      return null === UU ? null : {
        collected: new Set(UU.collected),
        ownedPacks: oU
      }
    }

    function nU(UU, oU, yU) {
      return null !== UU && !(0, qU.h)(RU.e, oU, yU, UU.collected, UU.ownedPacks)
    }

    function TU(UU, oU) {
      return Object.entries(oU).some((oU => {
        let [yU, qU] = oU;
        return nU(UU, yU, qU)
      }))
    }

    function hU(UU) {
      let {
        locked: oU,
        children: yU
      } = UU;
      return oU ? (0, MU.jsx)(PU, {
        children: yU
      }) : yU
    }

    function PU(UU) {
      var oU;
      let {
        children: yU
      } = UU;
      const {
        t: qU
      } = (0, VU.J)(), {
        userContext: RU
      } = (0, kU.c)(), ZU = null !== (oU = RU.dailyDrop) && void 0 !== oU && oU.hidden ? qU("dailyDrop:lockedFromHidden") : qU("dailyDrop:lockedFrom");
      return (0, MU.jsx)(DU.h, {
        tooltipInner: (0, MU.jsx)(MU.Fragment, {
          children: ZU
        }),
        children: yU
      })
    }
  },
  36534: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => VU
    });
    var qU = yU(2335),
      RU = yU(1860);
    const DU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(UU, oU) {
        UU !== this.userContext && this.sendHeld(), this.userContext = UU;
        for (const [qU, RU] of oU) this.pending.set(qU, RU);
        if (null !== this.timer) return;
        const yU = this.lastSentAt + 1100 - Date.now();
        yU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), yU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const oU = Array.from(this.pending, (UU => {
          let [oU, yU] = UU;
          return {
            hR: oU,
            PR: yU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), RU.b.updateCosmetics(UU, oU).catch((UU => {
          console.error("Failed to update cosmetics", UU)
        }))
      }
    };

    function VU(UU, oU) {
      for (const [yU, qU] of oU) UU.setPlayerCosmetics(yU, qU);
      if (null === qU.gameBridge.latest("connectedGame").websocketUrl) DU.save(UU, oU);
      else
        for (const [yU, RU] of oU) qU.gameBridge.send("updateMyCosmetic", {
          hR: yU,
          PR: RU
        })
    }
  },
  36540: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => hU,
      i: () => pU,
      j: () => nU,
      m: () => wU,
      p: () => ZU,
      s: () => TU,
      t: () => mU,
      w: () => PU
    });
    var qU = yU(3439),
      RU = yU(1909),
      DU = yU(3444),
      VU = yU(1913),
      kU = yU(36544),
      MU = yU(1493);

    function ZU(UU, oU, yU) {
      return !(0, qU.s)(UU, oU) && !(0, qU.E)(UU, oU, yU)
    }

    function nU(UU, oU, yU, qU) {
      return Object.entries(UU).filter((UU => {
        let [RU, DU] = UU;
        return oU[RU] !== DU && !ZU(RU, DU, yU) && !qU(RU, DU)
      }))
    }

    function TU(UU, oU) {
      return !(0, qU.B)(UU, oU)
    }

    function hU(UU) {
      return Object.entries(UU).filter((UU => {
        let [oU, yU] = UU;
        return !(0, qU.s)(oU, yU)
      }))
    }

    function PU(UU, oU) {
      return TU(UU, oU) && hU(UU).some((UU => {
        let [yU, RU] = UU;
        return (0, qU.E)(yU, RU, oU)
      }))
    }

    function pU(UU) {
      return RU.j.find((oU => (0, RU.e)(oU) === UU))
    }

    function mU(UU, oU) {
      return RU.p.includes(UU) && null === (0, qU.k)(UU, oU)
    }

    function CU(UU, oU, yU) {
      var RU;
      if (!ZU(UU, oU, yU)) return null;
      const VU = (0, DU.o)(UU, oU).cosmeticPack;
      return mU(VU, yU) ? VU : null !== (RU = (0, qU.d)(UU, oU).find((UU => mU(UU, yU)))) && void 0 !== RU ? RU : null
    }

    function wU(UU, oU, yU) {
      const DU = function(UU, oU) {
          for (const [RU, DU] of Object.entries(VU.c)) {
            var yU;
            if (!(0, kU.e)(DU.cosmetics, UU) || !TU(DU.cosmetics, oU)) continue;
            const VU = null !== (yU = pU(RU)) && void 0 !== yU ? yU : DU.cosmeticPack;
            if (Object.entries(DU.cosmetics).every((UU => {
                let [yU, RU] = UU;
                return !ZU(yU, RU, oU) || (0, qU.b)(VU, yU, RU)
              })) && mU(VU, oU)) return VU
          }
          return null
        }(oU, yU),
        nU = null === DU ? [] : [{
          kind: "characters",
          pack: DU
        }],
        hU = "characters" === UU ? MU.u : [UU, ...MU.u.filter((oU => oU !== UU))];
      for (const VU of hU) {
        const UU = oU[VU];
        if (void 0 === UU || null !== DU && (0, qU.b)(DU, VU, UU)) continue;
        const kU = CU(VU, UU, yU);
        if (null === kU) continue;
        const MU = void 0 === (0, RU.e)(kU) ? -1 : nU.findIndex((UU => UU.pack === kU)); - 1 === MU ? nU.push({
          kind: VU,
          pack: kU
        }) : nU[MU] = {
          kind: "characters",
          pack: kU
        }
      }
      return nU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);