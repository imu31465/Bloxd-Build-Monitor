export const id = 259;
export const ids = [259, 615];
export const modules = {
  54153: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CharacterCustomisationUI: () => rD
    });
    var oC = lC(81),
      aC = lC(3192),
      PC = lC(5003),
      AC = lC(4982),
      KC = lC(1228),
      LC = lC(1237),
      vC = lC(1214),
      bC = lC.n(vC),
      cC = lC(1370),
      hC = lC(682),
      kC = lC(673),
      QC = lC(1312),
      rC = lC(3271),
      yC = lC(1811),
      iC = lC(3766),
      XC = lC(38768),
      RC = lC(3273),
      EC = lC(4517),
      xC = lC(2256),
      nC = lC(1700),
      wC = lC(3308),
      uC = lC(3221),
      jC = lC(22),
      SC = lC(3844),
      BC = lC(1750),
      sC = lC(2139);
    class ZC {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(CC) {
        null !== CC && CC !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = CC)
      }
      isFor(CC) {
        return null === this.accountId || this.accountId === CC
      }
      overlay(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return CC.map(((CC, lC) => {
          var oC, aC;
          return null !== (oC = null !== (aC = this.slots.get(lC)) && void 0 !== aC ? aC : DC.get(lC)) && void 0 !== oC ? oC : CC
        }))
      }
    }
    class UC extends SC.b {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ZC;
        super("saved outfits", (async DC => {
          const lC = CC.isFor(DC.whamm),
            oC = new Map(CC.slots),
            aC = await BC.e.getSavedOutfits(DC);
          return lC ? CC.overlay(aC, oC) : aC
        })), this.unsaved = CC, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(CC, DC) {
        var lC, oC;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(CC)) || this.unsaved.before.set(CC, null !== (lC = null === (oC = this.getState().data) || void 0 === oC ? void 0 : oC[CC]) && void 0 !== lC ? lC : {});
        this.unsaved.slots.set(CC, DC), this.update((lC => lC.map(((lC, oC) => oC === CC ? DC : lC)))), this.sending || this.sendUnsaved()
      }
      clear(CC) {
        this.save(CC, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let CC = !1;
        for (; this.unsaved.slots.size > 0;) {
          const lC = new Map(this.unsaved.slots);
          let oC = this.getState().accountId;
          try {
            const CC = await LC.userContextManager.getCurrentUserContext();
            if (oC = CC.whamm, this.unsaved.moveTo(CC.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: DC,
              data: aC
            } = this.getState();
            let PC = aC;
            DC === CC.whamm && null !== PC || (PC = this.unsaved.overlay(await BC.e.getSavedOutfits(CC)), this.refresh()), await BC.e.setSavedOutfits(CC, PC), this.unsaved.isFor(CC.whamm) && PC.forEach(((CC, DC) => {
              const oC = this.unsaved.slots.get(DC);
              void 0 === oC || oC === lC.get(DC) ? this.unsaved.before.delete(DC) : this.unsaved.before.set(DC, CC)
            }))
          } catch (DC) {
            if (console.error("Failed to save outfits", DC), this.getState().accountId === oC && [...this.unsaved.slots].every((CC => {
                let [DC, oC] = CC;
                return lC.get(DC) === oC
              }))) {
              const DC = [...lC.values()].every(XC.k);
              sC.k.showMessage({
                translationKey: DC ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const oC = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((CC => CC.map(((CC, DC) => {
                var lC;
                return null !== (lC = oC.get(DC)) && void 0 !== lC ? lC : CC
              })))), CC = !0
            }
          }
          for (const [CC, DC] of lC) this.unsaved.slots.get(CC) === DC && this.unsaved.slots.delete(CC)
        }
        this.sending = !1, CC && this.refresh()
      }
    }
    const TC = new UC;
    var dC = lC(54157),
      MC = lC(1803),
      IC = lC(3268),
      eC = lC(4313),
      qC = lC(4509),
      tC = lC(3229),
      FC = lC(1581);
    lC(35897), lC(4525);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    lC(5242);
    var JC = lC(3200),
      OC = lC(4536),
      VC = lC(4540),
      HC = lC(1621),
      WC = lC(3468),
      mC = lC(1607),
      fC = lC(1431);

    function GC(CC) {
      let {
        wornOutfit: DC,
        onApply: lC,
        onOverwrite: aC,
        onDelete: PC
      } = CC;
      const {
        t: AC
      } = (0, QC.E)(), {
        accountId: LC,
        data: vC
      } = (0, SC.g)(TC, !1), {
        userContext: cC
      } = (0, KC.b)();

      function hC(CC) {
        var lC;
        return (0, XC.d)(null !== (lC = TC.getState().data) && void 0 !== lC ? lC : [], DC, CC) ? (sC.k.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (TC.save(CC, DC), !0)
      }
      return (0, oC.useEffect)((() => {
        TC.ensureLoaded()
      }), []), null === vC || LC !== cC.whamm ? null : (0, fC.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, fC.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, fC.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: AC("homePage:myOutfits")
          })
        }), (0, fC.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: vC.map(((CC, oC) => {
            const KC = (0, XC.k)(CC);
            return (0, fC.jsxs)("div", {
              className: bC()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !KC
              }),
              children: [(0, fC.jsxs)("div", {
                ...(0, nC.V)(),
                role: KC ? "button" : "link",
                "data-pad-focusable": !0,
                className: bC()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: KC,
                  CharacterPresetCardActive: !KC && (0, XC.g)(CC, DC)
                }),
                onClick: () => {
                  KC ? hC(oC) : lC(CC)
                },
                children: [KC && (0, fC.jsxs)(fC.Fragment, {
                  children: [(0, fC.jsx)(FC.b, {
                    name: "plus"
                  }), AC("homePage:saveOutfit")]
                }), !KC && (0, fC.jsxs)(fC.Fragment, {
                  children: [(0, fC.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, fC.jsx)(WC.c, {
                      cosmetics: CC
                    })
                  }), (0, fC.jsx)(nC.P, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, XC.g)(DC, CC) || hC(oC) && aC(oC, CC)
                    },
                    children: AC("general:save")
                  })]
                })]
              }), !KC && (0, fC.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": AC("general:delete"),
                title: AC("general:delete"),
                onClick: () => {
                  !async function(CC, DC) {
                    const lC = await mC.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: oC,
                        data: aC
                      } = TC.getState();
                    !0 === lC && oC === LC && null !== aC && (0, XC.i)(aC[CC], DC) && (TC.clear(CC), PC(CC))
                  }(oC, CC)
                },
                children: (0, fC.jsx)(FC.b, {
                  name: "trash-can"
                })
              })]
            }, oC)
          }))
        })]
      })
    }
    var gC = lC(382),
      zC = lC(1615);

    function YC() {
      (0, wC.l)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function NC(CC) {
      let {
        BD: DC,
        sD: lC,
        missingRanks: oC,
        playerRanks: aC,
        canBuy: PC,
        closePopup: AC
      } = CC;
      const {
        t: KC
      } = (0, QC.E)(), LC = (0, uC.r)(Date.now()), vC = kC.q.find((CC => aC.includes(CC.rank))), bC = KC((void 0 === vC ? LC : (0, uC.j)(vC.id)).nameKey), {
        title: cC,
        subtitle: rC,
        textOpts: yC,
        soldRankUnlocks: iC
      } = function(CC, DC, lC, oC) {
        const aC = CC.find((CC => !(0, kC.i)(kC.q, CC)));
        if (void 0 === aC) return {
          title: lC.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === aC) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: oC
            }
          },
          soldRankUnlocks: !1
        };
        const PC = {
          rank: hC.e[aC].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: DC.some(hC.i) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: PC,
            subtitle: {
              ...PC,
              tierRank: oC
            }
          },
          soldRankUnlocks: !1
        }
      }(oC, aC, LC, bC), XC = PC && iC;
      return (0, fC.jsx)(zC.h, {
        className: "RankLockedCosmeticPopup",
        title: cC,
        subtitle: rC,
        textOpts: yC,
        confirm: XC ? {
          text: "general:getItNow",
          onClick: () => {
            AC(), YC()
          }
        } : {
          text: "general:ok",
          onClick: AC
        },
        cancel: XC ? {
          text: "general:cancel",
          onClick: AC
        } : void 0,
        children: (0, fC.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, fC.jsx)(VC.d, {
            BD: DC,
            sD: lC
          })
        })
      })
    }
    var pC = lC(38452);

    function CD(CC, DC, lC) {
      return !(0, IC.v)(CC, DC) && !(0, IC.G)(CC, DC, lC)
    }

    function DD(CC, DC) {
      return !(0, IC.C)(CC, DC)
    }

    function lD(CC) {
      return MC.l.find((DC => (0, MC.g)(DC) === CC))
    }

    function oD(CC, DC, lC) {
      var oC;
      if (!CD(CC, DC, lC)) return null;
      const aC = (0, rC.k)(CC, DC).cosmeticPack;
      return MC.t.includes(aC) ? aC : null !== (oC = (0, IC.f)(CC, DC).find((CC => MC.t.includes(CC)))) && void 0 !== oC ? oC : null
    }

    function aD(CC, DC, lC) {
      const oC = function(CC, DC) {
          for (const [oC, aC] of Object.entries(yC.d)) {
            var lC;
            if (!(0, XC.g)(aC.cosmetics, CC) || !DD(aC.cosmetics, DC)) continue;
            const PC = null !== (lC = lD(oC)) && void 0 !== lC ? lC : aC.cosmeticPack;
            if (Object.entries(aC.cosmetics).every((CC => {
                let [lC, oC] = CC;
                return !CD(lC, oC, DC) || (0, IC.e)(PC, lC, oC)
              })) && MC.t.includes(PC)) return PC
          }
          return null
        }(DC, lC),
        aC = null === oC ? [] : [{
          kind: "characters",
          pack: oC
        }],
        PC = "characters" === CC ? cC.v : [CC, ...cC.v.filter((DC => DC !== CC))];
      for (const AC of PC) {
        const CC = DC[AC];
        if (void 0 === CC || null !== oC && (0, IC.e)(oC, AC, CC)) continue;
        const PC = oD(AC, CC, lC);
        if (null === PC) continue;
        const KC = void 0 === (0, MC.g)(PC) ? -1 : aC.findIndex((CC => CC.pack === PC)); - 1 === KC ? aC.push({
          kind: AC,
          pack: PC
        }) : aC[KC] = {
          kind: "characters",
          pack: PC
        }
      }
      return aC
    }
    var PD = lC(3355);
    const AD = {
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
      aura: "homePage:getTriedOnAura"
    };

    function KD(CC) {
      let {
        gets: DC
      } = CC;
      const {
        t: lC
      } = (0, QC.E)();
      return (0, fC.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: DC.map((CC => {
          let {
            kind: DC,
            pack: oC
          } = CC;
          return (0, fC.jsxs)(nC.k, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, eC.m)(oC, "triedOnGet")
            },
            children: [(0, fC.jsx)(FC.b, {
              name: "store"
            }), "characters" === DC ? lC("homePage:getPack", {
              name: (0, PD.m)(oC)
            }) : lC(AD[DC])]
          }, DC + oC)
        }))
      })
    }
    var LD = lC(3753),
      vD = lC(3762);

    function bD(CC, DC, lC) {
      return null !== CC && !(0, LD.f)(vD.d, DC, lC, CC.collected, CC.ownedPacks)
    }

    function cD(CC) {
      let {
        locked: DC,
        children: lC
      } = CC;
      return DC ? (0, fC.jsx)(hD, {
        children: lC
      }) : lC
    }

    function hD(CC) {
      var DC;
      let {
        children: lC
      } = CC;
      const {
        t: oC
      } = (0, QC.E)(), {
        userContext: aC
      } = (0, KC.b)(), PC = null !== (DC = aC.dailyDrop) && void 0 !== DC && DC.hidden ? oC("dailyDrop:lockedFromHidden") : oC("dailyDrop:lockedFrom");
      return (0, fC.jsx)(HC.f, {
        tooltipInner: (0, fC.jsx)(fC.Fragment, {
          children: PC
        }),
        children: lC
      })
    }

    function kD(CC) {
      let {
        pack: DC,
        ownedPacks: lC,
        showStoreLink: oC = !1,
        children: aC
      } = CC;
      const {
        t: PC
      } = (0, QC.E)(), AC = MC.e[DC].purchasable && !lC.includes(DC) && MC.t.includes(DC), KC = eC.p[DC];
      return (0, fC.jsxs)("div", {
        className: bC()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: AC
        }),
        children: [KC && (0, fC.jsx)(KC, {}), (0, fC.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, fC.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, PD.m)(DC)
          }), (AC || oC) && (0, fC.jsxs)(nC.B, {
            onClick: () => {
              AC ? (0, eC.m)(DC) : (0, wC.l)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, fC.jsx)(FC.b, {
              name: "store"
            }), " ", PC("general:viewInShop")]
          })]
        }), AC && "bee" === DC && (0, fC.jsx)(eC.e, {}), aC]
      })
    }

    function QD(CC) {
      let {
        equippedEmoteIds: DC,
        ownedPacks: lC,
        canBuy: oC,
        onUpdateLoadout: aC,
        onEmoteSelected: PC,
        onEquipPreviewSkin: AC
      } = CC;
      const {
        t: KC
      } = (0, QC.E)(), LC = new Set(DC), vC = new Map, hC = Object.keys(rC.f.emote).sort(((CC, DC) => {
        var lC, oC, aC, PC;
        return (null !== (lC = null === (oC = (0, rC.k)("emote", CC)) || void 0 === oC ? void 0 : oC.clientIdx) && void 0 !== lC ? lC : 0) - (null !== (aC = null === (PC = (0, rC.k)("emote", DC)) || void 0 === PC ? void 0 : PC.clientIdx) && void 0 !== aC ? aC : 0)
      })).filter((CC => {
        const DC = (0, rC.n)("emote", CC),
          aC = (0, IC.G)("emote", CC, lC);
        return !(DC.purchasable && !aC && !oC) && (DC.clientSelectable || aC)
      }));
      for (const bC of hC) {
        const CC = (0, rC.k)("emote", bC).cosmeticPack;
        vC.has(CC) || vC.set(CC, []), vC.get(CC).push(bC)
      }
      const kC = Array.from(vC.keys());
      return (0, fC.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, fC.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, fC.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: KC("emotes:equippedCount", {
              count: DC.length,
              max: cC.p
            })
          }), (0, fC.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: KC("emotes:loadoutHint")
          })]
        }), kC.map((CC => {
          const oC = vC.get(CC);
          return (0, fC.jsx)(kD, {
            pack: CC,
            ownedPacks: lC,
            children: (0, fC.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: oC.map((CC => {
                var oC;
                const AC = DC.indexOf(CC),
                  vC = -1 !== AC,
                  hC = DC.length >= cC.p,
                  kC = CD("emote", CC, lC),
                  QC = kC || !vC && hC,
                  rC = (0, RC.i)(CC);
                return (0, fC.jsxs)("div", {
                  className: bC()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: vC
                  }),
                  onClick: () => {
                    PC(CC)
                  },
                  children: [(0, fC.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, fC.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,OC.e)("emote",CC)})`
                      },
                      "aria-hidden": !0
                    }), (0, fC.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (oC = null === rC || void 0 === rC ? void 0 : rC.displayName) && void 0 !== oC ? oC : CC
                    })]
                  }), (0, fC.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [vC && (0, fC.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: AC + 1
                    }), kC && (0, fC.jsx)(FC.b, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, fC.jsx)(HC.f, {
                      tooltipInner: (0, fC.jsx)(fC.Fragment, {
                        children: KC(vC ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, fC.jsx)("div", {
                        className: bC()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: QC,
                          EmoteCustomPartToggleEquipped: vC
                        }),
                        onClick: lC => {
                          lC.stopPropagation(), QC || function(CC) {
                            LC.has(CC) ? aC(DC.filter((DC => DC !== CC))) : DC.length >= cC.p || aC([...DC, CC])
                          }(CC)
                        },
                        children: (0, fC.jsx)(FC.b, {
                          name: vC ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, CC)
              }))
            })
          }, CC)
        }))]
      })
    }
    const rD = (0, oC.memo)((function(CC) {
      var DC, lC;
      let {
        selectedTab: vC
      } = CC;
      const RC = "characters" === vC ? "skin" : vC,
        {
          t: wC
        } = (0, QC.E)(),
        {
          userContext: SC,
          isUserContextUpdating: BC
        } = (0, KC.b)(),
        sC = (0, aC.e)(),
        {
          gameState: ZC
        } = (0, jC.n)(["gameState"]),
        [UC, eC] = (0, oC.useState)({}),
        OC = (0, oC.useRef)(UC);
      OC.current = UC;
      const [HC, WC] = (0, oC.useState)({}), [zC, oD] = (0, oC.useState)(null), {
        previewEmote: PD,
        triggerEmote: AD
      } = (0, EC.d)(), LD = (0, oC.useRef)(cC.v.reduce(((CC, DC) => (CC[DC] = (0, iC.e)(DC), CC)), {})), vD = (0, oC.useRef)(!1), hD = (0, oC.useRef)(null), rD = (0, oC.useRef)(PD);
      rD.current = PD;
      const yD = (0, oC.useRef)(null),
        iD = (0, oC.useRef)(null);

      function XD() {
        null !== yD.current && (clearTimeout(yD.current), yD.current = null);
        const CC = iD.current;
        null !== CC && (iD.current = null, (0, pC.e)(SC, [
          ["emote", CC]
        ]))
      }

      function RD(CC, DC, lC) {
        var oC, aC, PC;
        LD.current = {
          ...LD.current,
          [CC]: DC
        }, sC(), lC && ((0, pC.e)(SC, [
          [CC, DC]
        ]), oD(null));
        const AC = (0, rC.k)(CC, DC);
        if (null !== AC && void 0 !== AC && AC.colourGroup && null !== (oC = MC.e[AC.cosmeticPack].colourGroups) && void 0 !== oC && null !== (aC = oC[AC.colourGroup]) && void 0 !== aC && aC.showSwatchSelector) {
          const lC = (0, rC.i)(DC);
          lC && WC((DC => ({
            ...DC,
            [`${AC.cosmeticPack}_${CC}_${AC.colourGroup}`]: parseInt(lC[1])
          })))
        }
        null !== (PC = hD.current) && void 0 !== PC && PC.isReady() && hD.current.updateCosmetic(CC, DC)
      }

      function ED(CC) {
        eC((DC => {
          const lC = {
            ...DC
          };
          return delete lC[CC], lC
        }))
      }

      function xD(CC, DC) {
        let {
          undoable: lC
        } = DC;
        Object.keys(UC).length > 0 && eC({});
        const oC = function(CC, DC, lC, oC) {
          return Object.entries(CC).filter((CC => {
            let [aC, PC] = CC;
            return DC[aC] !== PC && !CD(aC, PC, lC) && !oC(aC, PC)
          }))
        }(CC, LD.current, nD, ((CC, DC) => bD(wD, CC, DC)));
        lC ? oC.length > 0 && oD({
          kind: "worn",
          outfit: (0, XC.n)(LD.current)
        }) : oD(null);
        for (const [aC, PC] of oC) RD(aC, PC, !1);
        oC.length > 0 && (0, pC.e)(SC, oC)
      }(0, xC.c)("cosmeticsUpdated", (CC => {
        let DC = !1;
        for (const {
            local: lC,
            BD: oC,
            sD: aC
          }
          of CC) {
          if (!lC) return;
          DC = !0, vD.current || RD(oC, aC, !1), sC()
        }
        DC && (vD.current = !0)
      })), (0, oC.useEffect)((() => {
        if (!BC) {
          for (const [CC, DC] of Object.entries(SC.getPlayerCosmetics())) RD(CC, DC, !1);
          sC()
        }
      }), [BC]), (0, oC.useEffect)((() => () => {
        XD()
      }), []);
      const nD = SC.getOwnedCosmeticPacks(),
        wD = function(CC, DC) {
          return null === CC ? null : {
            collected: new Set(CC.collected),
            ownedPacks: DC
          }
        }(SC.dailyDrop, nD),
        uD = (0, JC.usePurchasesAllowed)(),
        jD = SC.getPlayerRanks(),
        SD = SC === LC.NULL_USER_CONTEXT ? "" : SC.getPlayerName(),
        BD = null !== (DC = null !== (lC = UC.nameColour) && void 0 !== lC ? lC : SC.getPlayerCosmetics().nameColour) && void 0 !== DC ? DC : hC.b,
        sD = (0, oC.useMemo)((() => ({
          name: SD,
          ranks: jD,
          nameColour: BD
        })), [SD, jD, BD]),
        ZD = Object.keys(rC.f[RC]).filter((CC => {
          const DC = (0, rC.n)(RC, CC),
            lC = (0, IC.G)(RC, CC, nD);
          return !(DC.purchasable && !lC && !uD) && (DC.clientSelectable || lC)
        })).sort(((CC, DC) => {
          var lC, oC, aC, PC;
          return (null !== (lC = null === (oC = (0, rC.k)(RC, CC)) || void 0 === oC ? void 0 : oC.clientIdx) && void 0 !== lC ? lC : 0) - (null !== (aC = null === (PC = (0, rC.k)(RC, DC)) || void 0 === PC ? void 0 : PC.clientIdx) && void 0 !== aC ? aC : 0)
        })),
        UD = new Map;
      for (const oC of ZD) {
        var TD;
        const CC = null === (TD = (0, rC.k)(RC, oC)) || void 0 === TD ? void 0 : TD.cosmeticPack;
        UD.has(CC) || UD.set(CC, []), UD.get(CC).push(oC)
      }
      const dD = function(CC, DC) {
          const lC = new Set,
            oC = new Set;
          for (const [aC, PC] of Object.entries(rC.f[CC])) {
            if (void 0 === PC.colourGroup) continue;
            const AC = `${PC.cosmeticPack}_${PC.colourGroup}`;
            (CD(CC, aC, DC) ? oC : lC).add(AC)
          }
          return new Set([...lC].filter((CC => oC.has(CC))))
        }(RC, nD),
        MD = new Map;
      for (const [oC, aC] of UD) {
        const CC = [],
          DC = new Map;
        for (const oC of aC) {
          var ID, eD;
          const lC = null !== (ID = null === (eD = (0, rC.k)(RC, oC)) || void 0 === eD ? void 0 : eD.colourGroup) && void 0 !== ID ? ID : null;
          DC.has(lC) || (DC.set(lC, []), CC.push(lC)), DC.get(lC).push(oC)
        }
        const lC = CC.map((CC => {
          var lC;
          const aC = DC.get(CC),
            PC = CC ? null === (lC = MC.e[oC].colourGroups) || void 0 === lC ? void 0 : lC[CC] : void 0,
            AC = !0 === (null === PC || void 0 === PC ? void 0 : PC.showSwatchSelector) && !dD.has(`${oC}_${CC}`);
          if (AC && PC) {
            var KC;
            const DC = null !== (KC = HC[`${oC}_${RC}_${CC}`]) && void 0 !== KC ? KC : (0, MC.h)(PC.colours);
            return {
              groupName: CC,
              showSwatch: AC,
              cosmetics: aC.filter((CC => {
                const lC = (0, rC.i)(CC);
                return !lC || DC.toString() === lC[1].toString()
              }))
            }
          }
          return {
            groupName: CC,
            cosmetics: aC,
            showSwatch: AC
          }
        }));
        MD.set(oC, lC)
      }
      const qD = Array.from(UD.keys()),
        tD = new Map;
      for (const [oC, aC] of Object.entries(yC.d)) {
        const CC = MC.e[aC.cosmeticPack],
          DC = (0, IC.C)(aC.cosmetics, nD),
          lC = void 0 !== lD(oC);
        (CC.clientSelectable || lC || DC) && ((!CC.purchasable || DC || uD) && (tD.has(aC.cosmeticPack) || tD.set(aC.cosmeticPack, []), tD.get(aC.cosmeticPack).push([oC, aC])))
      }
      const FD = Array.from(tD.keys()),
        JD = uD ? aD(vC, UC, nD) : [],
        [OD, VD] = (0, oC.useState)(!1);
      return !OD && (JD.length > 0 || null !== zC) && VD(!0), (0, fC.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === RC || "nameColour" === RC) && !(0, kC.c)(jD) && (0, fC.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, fC.jsx)(FC.b, {
            name: "bolt"
          }), wC((0, uC.r)(Date.now()).unlockWithKey), uD && (0, fC.jsx)(nC.k, {
            onClick: () => {
              YC()
            },
            children: wC("general:getItNow")
          })]
        }), (0, fC.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === vC && (0, fC.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, fC.jsx)(GC, {
              wornOutfit: (0, XC.n)(LD.current),
              onApply: CC => {
                xD(CC, {
                  undoable: !0
                })
              },
              onOverwrite: (CC, DC) => {
                oD({
                  kind: "slot",
                  slot: CC,
                  outfit: DC
                })
              },
              onDelete: CC => {
                oD((DC => "slot" === (null === DC || void 0 === DC ? void 0 : DC.kind) && DC.slot === CC ? null : DC))
              }
            }), FD.map((CC => {
              const DC = tD.get(CC);
              return (0, fC.jsx)(kD, {
                pack: CC,
                ownedPacks: nD,
                showStoreLink: !MC.p.includes(CC) && DC.some((CC => {
                  let [, {
                    cosmetics: DC
                  }] = CC;
                  return DD(DC, nD)
                })),
                children: (0, fC.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: DC.map((CC => {
                    let [DC, {
                      cosmetics: lC
                    }] = CC;
                    const oC = DD(lC, nD),
                      aC = !oC && function(CC, DC) {
                        return Object.entries(DC).some((DC => {
                          let [lC, oC] = DC;
                          return bD(CC, lC, oC)
                        }))
                      }(wD, lC),
                      PC = oC || aC,
                      AC = (0, XC.g)(lC, UC),
                      KC = !AC && (0, XC.g)(lC, LD.current);
                    return (0, fC.jsx)(cD, {
                      locked: aC,
                      children: (0, fC.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: bC()("CharacterPresetCard", {
                          CharacterPresetCardActive: KC,
                          CharacterPresetCardTryingOn: AC
                        }),
                        onClick: () => {
                          PC ? function(CC) {
                            (0, XC.g)(CC, UC) ? eC({}): eC({
                              ...CC
                            })
                          }(lC) : xD(lC, {
                            undoable: !0
                          })
                        },
                        children: [(0, fC.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,tC.h)(DC)})`
                          }
                        }), PC && (0, fC.jsx)(FC.b, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, DC)
                  }))
                })
              }, CC)
            }))]
          }), "emote" === vC && (0, fC.jsx)(QD, {
            equippedEmoteIds: (0, iC.m)(LD.current.emote),
            ownedPacks: nD,
            canBuy: uD,
            onUpdateLoadout: CC => {
              const DC = (0, iC.q)(CC);
              var lC;
              LD.current = {
                ...LD.current,
                emote: DC
              }, SC.setPlayerCosmetics("emote", DC), sC(), lC = DC, iD.current = lC, null !== yD.current && clearTimeout(yD.current), yD.current = setTimeout(XD, 350)
            },
            onEmoteSelected: AD,
            onEquipPreviewSkin: () => {
              ! function(CC, DC) {
                for (const lC of cC.v)(0, yC.g)(lC) && CC(lC, "skin" === lC ? "skin_preview" : `${lC}_none`, !1);
                DC()
              }(RD, sC)
            }
          }), "characters" !== vC && "emote" !== vC && (0, fC.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, qD.map((CC => {
              const DC = MD.get(CC);
              return (0, fC.jsx)(kD, {
                pack: CC,
                ownedPacks: nD,
                children: DC.map((DC => {
                  var lC;
                  let {
                    groupName: oC,
                    cosmetics: aC,
                    showSwatch: PC
                  } = DC;
                  const AC = oC ? null === (lC = MC.e[CC].colourGroups) || void 0 === lC ? void 0 : lC[oC] : void 0,
                    KC = `${CC}_${RC}_${oC}`;
                  return (0, fC.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [PC && AC && (0, fC.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...AC.colours.map(((CC, DC) => ({
                        color: CC,
                        index: DC
                      })))].sort(((CC, DC) => CC.color.order - DC.color.order)).map((DC => {
                        var lC;
                        let {
                          color: aC,
                          index: PC
                        } = DC;
                        return (0, fC.jsx)("div", {
                          className: bC()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (lC = HC[KC]) && void 0 !== lC ? lC : (0, MC.h)(AC.colours)) === PC
                          }),
                          style: {
                            backgroundColor: `rgb(${aC.rbg.join(",")})`
                          },
                          onClick: () => {
                            var DC;
                            WC((CC => ({
                              ...CC,
                              [KC]: PC
                            })));
                            const lC = UC[RC],
                              aC = lC ? (0, rC.k)(RC, lC) : null,
                              AC = (null === aC || void 0 === aC ? void 0 : aC.cosmeticPack) === CC,
                              LC = AC ? lC : LD.current[RC],
                              vC = AC ? aC : (0, rC.k)(RC, LC);
                            if ((null === vC || void 0 === vC ? void 0 : vC.cosmeticPack) !== CC) return;
                            if ((null !== (DC = null === vC || void 0 === vC ? void 0 : vC.colourGroup) && void 0 !== DC ? DC : null) !== oC) return;
                            const bC = (0, rC.i)(LC);
                            if (bC) {
                              const CC = `${RC}_${bC[0]}_${PC}`;
                              CD(RC, CC, nD) || bD(wD, RC, CC) ? eC((DC => ({
                                ...DC,
                                [RC]: CC
                              }))) : (AC && ED(RC), RD(RC, CC, !0))
                            }
                          }
                        }, aC.rbg.join())
                      }))
                    }), aC.map((CC => {
                      const DC = CC === LD.current[RC],
                        lC = UC[RC] === CC,
                        oC = CD(RC, CC, nD),
                        aC = !oC && bD(wD, RC, CC),
                        PC = oC || aC,
                        AC = PC || DC ? [] : function(CC, DC, lC) {
                          if ("cape" === CC) {
                            const {
                              needsSuperRankPerks: CC,
                              rank: oC
                            } = hC.d[DC];
                            return [...CC && !(0, kC.c)(lC) ? [kC.r.rank] : [], ...void 0 === oC || lC.includes(oC) ? [] : [oC]]
                          }
                          return "nameColour" !== CC || (0, gC.Zd)(lC, DC) ? [] : [kC.r.rank]
                        }(RC, CC, jD),
                        KC = 0 === AC.length;
                      return (0, fC.jsx)(cD, {
                        locked: aC,
                        children: (0, fC.jsxs)("div", {
                          "data-pad-focusable": !0,
                          className: bC()("CharCustomPartWrapper", {
                            SelectedCharCustomPartWrapper: DC && !lC,
                            TryingOnCharCustomPartWrapper: lC,
                            DisabledCharCustomPartWrapper: !KC,
                            CharCustomPartWrapperProfileEffect: "profileEffect" === RC
                          }),
                          onClick: () => {
                            if (!KC) return DC = {
                              BD: RC,
                              sD: CC,
                              missingRanks: AC,
                              playerRanks: jD,
                              canBuy: uD
                            }, void mC.NotificationProvider.showCustomPopup({
                              body: CC => (0, fC.jsx)(NC, {
                                ...DC,
                                closePopup: CC
                              }),
                              disableExitButton: !0
                            });
                            var DC;
                            if (PC) eC((DC => {
                              if (DC[RC] === CC) {
                                const CC = {
                                  ...DC
                                };
                                return delete CC[RC], CC
                              }
                              return {
                                ...DC,
                                [RC]: CC
                              }
                            }));
                            else {
                              var lC;
                              if (UC[RC] && ED(RC), CC === LD.current[RC]) return;
                              null !== (lC = hD.current) && void 0 !== lC && lC.isReady() && RD(RC, CC, !0)
                            }
                          },
                          children: ["profileEffect" === RC ? (0, fC.jsx)(qC.d, {
                            profileEffect: CC,
                            name: SC.getPlayerName(),
                            cosmetics: SC.getPlayerCosmetics()
                          }) : (0, fC.jsx)(VC.d, {
                            BD: RC,
                            sD: CC
                          }), PC && (0, fC.jsx)(FC.b, {
                            name: "lock",
                            className: "LockedCosmeticIcon"
                          })]
                        })
                      }, CC)
                    }))]
                  }, null !== oC && void 0 !== oC ? oC : "ungrouped")
                }))
              }, CC)
            }))]
          }), (0, fC.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, fC.jsx)(dC.CharacterPreview, {
              ref: hD,
              forcedCosmetics: UC,
              cA: PD.id,
              emotePlaySeq: PD.seq,
              nametag: sD,
              onReady: () => {
                for (const CC of cC.v) RD(CC, LD.current[CC], !1)
              },
              onDrawn: CC => {
                var DC, lC;
                const oC = null === (DC = hD.current) || void 0 === DC || null === (lC = DC.getDevTools()) || void 0 === lC ? void 0 : lC.canvas(),
                  aC = (CC, DC) => 0 === Object.keys(OC.current).length && JSON.stringify(SC.getPlayerCosmetics()) === CC && rD.current.seq === DC.seq && null === rD.current.id,
                  KC = JSON.stringify(SC.getPlayerCosmetics()),
                  LC = rD.current;
                if (!PC.n || !CC || void 0 === oC || !aC(KC, LC)) return;
                const vC = (0, AC.e)(SC),
                  bC = hD.current;
                bC.setNametagShown(!1), (0, AC.d)(oC, vC, (() => aC(KC, LC))).catch((CC => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", CC)
                })).finally((() => {
                  bC.setNametagShown(!0)
                }))
              }
            }), OD && (0, fC.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [JD.length > 0 && (0, fC.jsx)(KD, {
                gets: JD
              }), zC && (0, fC.jsxs)(nC.f, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === zC.kind ? xD(zC.outfit, {
                    undoable: !1
                  }) : (TC.save(zC.slot, zC.outfit), oD(null))
                },
                children: [(0, fC.jsx)(FC.b, {
                  name: "rotate-left"
                }), wC("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  54157: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CharacterPreview: () => kC
    });
    var oC = lC(81),
      aC = lC(4038),
      PC = lC(1370),
      AC = lC(3766),
      KC = lC(35897),
      LC = lC(5157),
      vC = lC(1431);
    let bC = null;
    const cC = [],
      hC = .6 * Math.PI,
      kC = (0, oC.memo)((0, oC.forwardRef)((function(CC, DC) {
        let {
          onReady: lC,
          onDrawn: kC,
          onSetupFailed: QC,
          owner: rC = "other",
          framing: yC = "player",
          forcedCosmetics: iC,
          cA: XC,
          emotePlaySeq: RC,
          turntableFromYaw: EC = null,
          nametag: xC
        } = CC;
        const nC = (0, oC.useRef)(null),
          {
            width: wC,
            height: uC
          } = (0, aC.e)(nC),
          jC = (0, oC.useRef)({
            width: wC,
            height: uC
          });
        jC.current = {
          width: wC,
          height: uC
        };
        const SC = (0, oC.useRef)(null),
          BC = (0, oC.useRef)({}),
          sC = (0, oC.useRef)({}),
          [ZC, UC] = (0, oC.useState)(!1),
          TC = (0, oC.useRef)(lC);
        TC.current = lC;
        const dC = (0, oC.useRef)(kC);
        dC.current = kC;
        const MC = (0, oC.useRef)(QC);
        MC.current = QC;
        const IC = (0, oC.useRef)(null),
          eC = (0, oC.useRef)(!1),
          qC = (0, oC.useRef)(xC);
        qC.current = xC;
        const tC = (0, oC.useRef)(!0),
          FC = (0, oC.useRef)(!1),
          JC = (0, oC.useCallback)((() => {
            const CC = SC.current;
            if (!CC || !dC.current || eC.current || !FC.current) return;
            const DC = {};
            IC.current = DC, queueMicrotask((() => {
              if (IC.current !== DC) return;
              const lC = Promise.all(PC.v.map((DC => CC.untilDrawn(DC)))).then((() => !0), (CC => (console.error("Failed to draw the character preview", CC), !1))),
                oC = new Promise((CC => {
                  setTimeout((() => {
                    CC(!1)
                  }), 1e4)
                }));
              Promise.race([lC, oC]).then((lC => {
                const oC = dC.current;
                SC.current === CC && IC.current === DC && !eC.current && oC && (eC.current = !0, oC(lC))
              }))
            }))
          }), []);
        return (0, oC.useImperativeHandle)(DC, (() => {
          const CC = (CC, DC) => {
            var lC;
            (BC.current[CC] = DC, null !== iC && void 0 !== iC && iC[CC]) || (null === (lC = SC.current) || void 0 === lC || lC.setCosmetic(CC, DC), JC())
          };
          return {
            updateCosmetic: CC,
            setAllCosmetics(DC) {
              for (const oC of PC.v) {
                var lC;
                CC(oC, null !== (lC = DC[oC]) && void 0 !== lC ? lC : (0, AC.e)(oC))
              }
            },
            isReady() {
              var CC, DC;
              return null !== (CC = null === (DC = SC.current) || void 0 === DC ? void 0 : DC.isReady()) && void 0 !== CC && CC
            },
            resetCamera() {
              var CC;
              null === (CC = SC.current) || void 0 === CC || CC.resetCamera()
            },
            setOrbit(CC) {
              var DC;
              null === (DC = SC.current) || void 0 === DC || DC.setOrbit(CC)
            },
            turnCamera(CC) {
              var DC;
              const lC = KC.e[yC];
              null === (DC = SC.current) || void 0 === DC || DC.setOrbit({
                ...lC,
                yaw: lC.yaw + CC
              })
            },
            async ensureReadyForCapture(CC) {
              var DC;
              await (null === (DC = SC.current) || void 0 === DC ? void 0 : DC.untilDrawn(CC))
            },
            getDevTools() {
              var CC;
              return null !== (CC = SC.current) && void 0 !== CC && CC.isReady() ? SC.current.dev : null
            },
            setNametagShown(CC) {
              var DC, lC;
              tC.current = CC, null === (DC = SC.current) || void 0 === DC || DC.setNametag(CC && null !== (lC = qC.current) && void 0 !== lC ? lC : null)
            }
          }
        }), [iC, yC, JC]), (0, oC.useEffect)((() => {
          const CC = LC.d.register(rC);
          let DC = !0;
          const lC = CC => {
            const lC = SC.current,
              oC = KC.i.openCharacter(nC.current, yC);
            if (SC.current = oC, bC = oC, lC) {
              lC.close();
              const {
                width: CC,
                height: DC
              } = jC.current;
              CC > 0 && DC > 0 && oC.resize(CC, DC)
            }
            sC.current = {}, UC(!1), oC.ready.then((() => {
              if (DC && SC.current === oC)
                if (UC(!0), CC) {
                  oC.resetCamera();
                  for (const CC of PC.v) {
                    var lC;
                    oC.setCosmetic(CC, null !== (lC = BC.current[CC]) && void 0 !== lC ? lC : (0, AC.e)(CC))
                  }
                } else TC.current()
            })).catch((CC => {
              var lC;
              (console.error("Failed to set up the character preview", CC), DC && SC.current === oC) && (null === (lC = MC.current) || void 0 === lC || lC.call(MC))
            }))
          };
          lC(!1);
          const oC = {
            reopen: () => {
              lC(!0)
            }
          };
          return cC.push(oC), () => {
            DC = !1, CC();
            const lC = SC.current;
            bC === lC && (lC.resetCamera(), bC = null), lC.close(), SC.current = null;
            const aC = cC.indexOf(oC);
            if (cC.splice(aC, 1), aC === cC.length && aC > 0) {
              const CC = cC[aC - 1];
              queueMicrotask((() => {
                cC.at(-1) === CC && null === bC && KC.i.sharesCharacter() && CC.reopen()
              }))
            }
          }
        }), []), (0, oC.useEffect)((() => {
          wC <= 0 || uC <= 0 || SC.current.resize(wC, uC)
        }), [wC, uC]), (0, oC.useEffect)((() => {
          if (!ZC) return;
          const CC = sC.current;
          for (const DC of PC.v) {
            const lC = null === iC || void 0 === iC ? void 0 : iC[DC],
              oC = CC[DC];
            lC && lC !== oC ? SC.current.setCosmetic(DC, lC) : !lC && oC && BC.current[DC] && SC.current.setCosmetic(DC, BC.current[DC])
          }
          sC.current = {
            ...iC
          }, FC.current = !0, JC()
        }), [iC, ZC, JC]), (0, oC.useEffect)((() => {
          ZC && SC.current.playEmote(null !== XC && void 0 !== XC ? XC : null)
        }), [XC, RC, ZC]), (0, oC.useEffect)((() => {
          ZC && tC.current && SC.current.setNametag(null !== xC && void 0 !== xC ? xC : null)
        }), [xC, ZC]), (0, oC.useEffect)((() => {
          if (!ZC || null === EC) return;
          const CC = SC.current,
            {
              pitch: DC,
              radius: lC
            } = KC.e[yC];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return CC.setOrbit({
            yaw: EC + hC,
            pitch: DC,
            radius: lC
          }), () => {
            bC === CC && CC.resetCamera()
          };
          const oC = performance.now();
          let aC = 0;
          const PC = AC => {
            SC.current === CC && (CC.setOrbit({
              yaw: EC + (AC - oC) / 6e3 * 2 * Math.PI,
              pitch: DC,
              radius: lC
            }), aC = requestAnimationFrame(PC))
          };
          return aC = requestAnimationFrame(PC), () => {
            cancelAnimationFrame(aC), bC === CC && CC.resetCamera()
          }
        }), [ZC, EC]), (0, vC.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: nC
        })
      })))
  },
  38452: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC
    });
    var oC = lC(2215),
      aC = lC(1750);
    const PC = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(CC, DC) {
        CC !== this.userContext && this.sendHeld(), this.userContext = CC;
        for (const [oC, aC] of DC) this.pending.set(oC, aC);
        if (null !== this.timer) return;
        const lC = this.lastSentAt + 1100 - Date.now();
        lC <= 0 ? this.send(CC) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), lC), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(CC) {
        const DC = Array.from(this.pending, (CC => {
          let [DC, lC] = CC;
          return {
            BD: DC,
            sD: lC
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), aC.e.updateCosmetics(CC, DC).catch((CC => {
          console.error("Failed to update cosmetics", CC)
        }))
      }
    };

    function AC(CC, DC) {
      for (const [lC, oC] of DC) CC.setPlayerCosmetics(lC, oC);
      if (null === oC.gameBridge.latest("connectedGame").websocketUrl) PC.save(CC, DC);
      else
        for (const [lC, aC] of DC) oC.gameBridge.send("updateMyCosmetic", {
          BD: lC,
          sD: aC
        })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);