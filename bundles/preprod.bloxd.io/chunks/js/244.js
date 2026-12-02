export const id = 244;
export const ids = [244, 628];
export const modules = {
  55063: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      CharacterCustomisationUI: () => SX
    });
    var tV = PV(70),
      pV = PV(3354),
      fV = PV(5307),
      IV = PV(5282),
      SV = PV(1270),
      gV = PV(1272),
      jV = PV(1250),
      ZV = PV.n(jV),
      cV = PV(1400),
      bV = PV(663),
      kV = PV(653),
      LV = PV(1338),
      TV = PV(3413),
      wV = PV(1850),
      nV = PV(3929),
      eV = PV(36548),
      sV = PV(3415),
      YV = PV(4885),
      UV = PV(2337),
      CV = PV(1736),
      lV = PV(3360),
      EV = PV(3596),
      OV = PV(24),
      FV = PV(4004),
      KV = PV(1786),
      rV = PV(2219);
    class WV {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(VV) {
        null !== VV && VV !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = VV)
      }
      isFor(VV) {
        return null === this.accountId || this.accountId === VV
      }
      overlay(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return VV.map(((VV, PV) => {
          var tV, pV;
          return null !== (tV = null !== (pV = this.slots.get(PV)) && void 0 !== pV ? pV : XV.get(PV)) && void 0 !== tV ? tV : VV
        }))
      }
    }
    class dV extends FV.c {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new WV;
        super("saved outfits", (async XV => {
          const PV = VV.isFor(XV.whamm),
            tV = new Map(VV.slots),
            pV = await KV.e.getSavedOutfits(XV);
          return PV ? VV.overlay(pV, tV) : pV
        })), this.unsaved = VV, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(VV, XV) {
        var PV, tV;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(VV)) || this.unsaved.before.set(VV, null !== (PV = null === (tV = this.getState().data) || void 0 === tV ? void 0 : tV[VV]) && void 0 !== PV ? PV : {});
        this.unsaved.slots.set(VV, XV), this.update((PV => PV.map(((PV, tV) => tV === VV ? XV : PV)))), this.sending || this.sendUnsaved()
      }
      clear(VV) {
        this.save(VV, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let VV = !1;
        for (; this.unsaved.slots.size > 0;) {
          const PV = new Map(this.unsaved.slots);
          let tV = this.getState().accountId;
          try {
            const VV = await gV.userContextManager.getCurrentUserContext();
            if (tV = VV.whamm, this.unsaved.moveTo(VV.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: XV,
              data: pV
            } = this.getState();
            let fV = pV;
            XV === VV.whamm && null !== fV || (fV = this.unsaved.overlay(await KV.e.getSavedOutfits(VV)), this.refresh()), await KV.e.setSavedOutfits(VV, fV), this.unsaved.isFor(VV.whamm) && fV.forEach(((VV, XV) => {
              const tV = this.unsaved.slots.get(XV);
              void 0 === tV || tV === PV.get(XV) ? this.unsaved.before.delete(XV) : this.unsaved.before.set(XV, VV)
            }))
          } catch (XV) {
            if (console.error("Failed to save outfits", XV), this.getState().accountId === tV && [...this.unsaved.slots].every((VV => {
                let [XV, tV] = VV;
                return PV.get(XV) === tV
              }))) {
              const XV = [...PV.values()].every(eV.h);
              rV.i.showMessage({
                translationKey: XV ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const tV = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((VV => VV.map(((VV, XV) => {
                var PV;
                return null !== (PV = tV.get(XV)) && void 0 !== PV ? PV : VV
              })))), VV = !0
            }
          }
          for (const [VV, XV] of PV) this.unsaved.slots.get(VV) === XV && this.unsaved.slots.delete(VV)
        }
        this.sending = !1, VV && this.refresh()
      }
    }
    const aV = new dV;
    var iV = PV(55068),
      zV = PV(1845),
      uV = PV(3407),
      vV = PV(4682),
      DV = PV(4883),
      BV = PV(3364),
      QV = PV(1596);
    PV(36497), PV(4892);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    PV(5495);
    var oV = PV(2421),
      hV = PV(4290),
      qV = PV(4902),
      GV = PV(1646),
      JV = PV(3633),
      NV = PV(1634),
      RV = PV(1452);

    function MV(VV) {
      let {
        wornOutfit: XV,
        onApply: PV,
        onOverwrite: pV,
        onDelete: fV
      } = VV;
      const {
        t: IV
      } = (0, LV.F)(), {
        accountId: gV,
        data: jV
      } = (0, FV.f)(aV, !1), {
        userContext: cV
      } = (0, SV.d)();

      function bV(VV) {
        var PV;
        return (0, eV.b)(null !== (PV = aV.getState().data) && void 0 !== PV ? PV : [], XV, VV) ? (rV.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (aV.save(VV, XV), !0)
      }
      return (0, tV.useEffect)((() => {
        aV.ensureLoaded()
      }), []), null === jV || gV !== cV.whamm ? null : (0, RV.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, RV.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, RV.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: IV("homePage:myOutfits")
          })
        }), (0, RV.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: jV.map(((VV, tV) => {
            const SV = (0, eV.h)(VV);
            return (0, RV.jsxs)("div", {
              className: ZV()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !SV
              }),
              children: [(0, RV.jsxs)("div", {
                ...(0, CV.W)(),
                role: SV ? "button" : "link",
                "data-pad-focusable": !0,
                className: ZV()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: SV,
                  CharacterPresetCardActive: !SV && (0, eV.c)(VV, XV)
                }),
                onClick: () => {
                  SV ? bV(tV) : PV(VV)
                },
                children: [SV && (0, RV.jsxs)(RV.Fragment, {
                  children: [(0, RV.jsx)(QV.e, {
                    name: "plus"
                  }), IV("homePage:saveOutfit")]
                }), !SV && (0, RV.jsxs)(RV.Fragment, {
                  children: [(0, RV.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, RV.jsx)(JV.b, {
                      cosmetics: VV
                    })
                  }), (0, RV.jsx)(CV.N, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, eV.c)(XV, VV) || bV(tV) && pV(tV, VV)
                    },
                    children: IV("general:save")
                  })]
                })]
              }), !SV && (0, RV.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": IV("general:delete"),
                title: IV("general:delete"),
                onClick: () => {
                  !async function(VV, XV) {
                    const PV = await NV.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: tV,
                        data: pV
                      } = aV.getState();
                    !0 === PV && tV === gV && null !== pV && (0, eV.f)(pV[VV], XV) && (aV.clear(VV), fV(VV))
                  }(tV, VV)
                },
                children: (0, RV.jsx)(QV.e, {
                  name: "trash-can"
                })
              })]
            }, tV)
          }))
        })]
      })
    }
    var AV = PV(411),
      yV = PV(1639);

    function xV() {
      (0, lV.q)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function HV(VV) {
      let {
        af: XV,
        zf: PV,
        missingRanks: tV,
        playerRanks: pV,
        canBuy: fV,
        closePopup: IV
      } = VV;
      const {
        t: SV
      } = (0, LV.F)(), gV = (0, EV.r)(Date.now()), jV = kV.q.find((VV => pV.includes(VV.rank))), ZV = SV((void 0 === jV ? gV : (0, EV.m)(jV.id)).nameKey), {
        title: cV,
        subtitle: TV,
        textOpts: wV,
        soldRankUnlocks: nV
      } = function(VV, XV, PV, tV) {
        const pV = VV.find((VV => !(0, kV.k)(kV.q, VV)));
        if (void 0 === pV) return {
          title: PV.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === pV) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: tV
            }
          },
          soldRankUnlocks: !1
        };
        const fV = {
          rank: bV.l[pV].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: XV.some(bV.t) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: fV,
            subtitle: {
              ...fV,
              tierRank: tV
            }
          },
          soldRankUnlocks: !1
        }
      }(tV, pV, gV, ZV), eV = fV && nV;
      return (0, RV.jsx)(yV.i, {
        className: "RankLockedCosmeticPopup",
        title: cV,
        subtitle: TV,
        textOpts: wV,
        confirm: eV ? {
          text: "general:getItNow",
          onClick: () => {
            IV(), xV()
          }
        } : {
          text: "general:ok",
          onClick: IV
        },
        cancel: eV ? {
          text: "general:cancel",
          onClick: IV
        } : void 0,
        children: (0, RV.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, RV.jsx)(qV.e, {
            af: XV,
            zf: PV
          })
        })
      })
    }
    var mV = PV(36532),
      VX = PV(36539),
      XX = PV(3475);
    const PX = {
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

    function tX(VV) {
      let {
        gets: XV
      } = VV;
      const {
        t: PV
      } = (0, LV.F)();
      return (0, RV.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: XV.map((VV => {
          let {
            kind: XV,
            pack: tV
          } = VV;
          return (0, RV.jsxs)(CV.k, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, vV.h)(tV, "triedOnGet")
            },
            children: [(0, RV.jsx)(QV.e, {
              name: "store"
            }), "characters" === XV ? PV("homePage:getPack", {
              name: (0, XX.i)(tV)
            }) : PV(PX[XV])]
          }, XV + tV)
        }))
      })
    }
    var pX = PV(36554);

    function fX(VV) {
      let {
        pack: XV,
        ownedPacks: PV,
        showStoreLink: tV = !1,
        children: pV
      } = VV;
      const {
        t: fV
      } = (0, LV.F)(), IV = zV.e[XV].purchasable && !PV.includes(XV) && zV.t.includes(XV), SV = vV.i[XV];
      return (0, RV.jsxs)("div", {
        className: ZV()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: IV
        }),
        children: [SV && (0, RV.jsx)(SV, {}), (0, RV.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, RV.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, XX.i)(XV)
          }), (IV || tV) && (0, RV.jsxs)(CV.B, {
            onClick: () => {
              IV ? (0, vV.h)(XV) : (0, lV.q)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, RV.jsx)(QV.e, {
              name: "store"
            }), " ", fV("general:viewInShop")]
          })]
        }), IV && "bee" === XV && (0, RV.jsx)(vV.c, {}), pV]
      })
    }

    function IX(VV) {
      let {
        equippedEmoteIds: XV,
        ownedPacks: PV,
        canBuy: tV,
        onUpdateLoadout: pV,
        onEmoteSelected: fV,
        onEquipPreviewSkin: IV
      } = VV;
      const {
        t: SV
      } = (0, LV.F)(), gV = new Set(XV), jV = new Map, bV = Object.keys(TV.h.emote).sort(((VV, XV) => {
        var PV, tV, pV, fV;
        return (null !== (PV = null === (tV = (0, TV.o)("emote", VV)) || void 0 === tV ? void 0 : tV.clientIdx) && void 0 !== PV ? PV : 0) - (null !== (pV = null === (fV = (0, TV.o)("emote", XV)) || void 0 === fV ? void 0 : fV.clientIdx) && void 0 !== pV ? pV : 0)
      })).filter((VV => {
        const XV = (0, TV.r)("emote", VV),
          pV = (0, uV.G)("emote", VV, PV);
        return !(XV.purchasable && !pV && !tV) && (XV.clientSelectable || pV)
      }));
      for (const ZV of bV) {
        const VV = (0, TV.o)("emote", ZV).cosmeticPack;
        jV.has(VV) || jV.set(VV, []), jV.get(VV).push(ZV)
      }
      const kV = Array.from(jV.keys());
      return (0, RV.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, RV.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, RV.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: SV("emotes:equippedCount", {
              count: XV.length,
              max: cV.o
            })
          }), (0, RV.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: SV("emotes:loadoutHint")
          })]
        }), kV.map((VV => {
          const tV = jV.get(VV);
          return (0, RV.jsx)(fX, {
            pack: VV,
            ownedPacks: PV,
            children: (0, RV.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: tV.map((VV => {
                var tV;
                const IV = XV.indexOf(VV),
                  jV = -1 !== IV,
                  bV = XV.length >= cV.o,
                  kV = (0, VX.p)("emote", VV, PV),
                  LV = kV || !jV && bV,
                  TV = (0, sV.h)(VV);
                return (0, RV.jsxs)("div", {
                  className: ZV()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: jV
                  }),
                  onClick: () => {
                    fV(VV)
                  },
                  children: [(0, RV.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, RV.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,hV.c)("emote",VV)})`
                      },
                      "aria-hidden": !0
                    }), (0, RV.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (tV = null === TV || void 0 === TV ? void 0 : TV.displayName) && void 0 !== tV ? tV : VV
                    })]
                  }), (0, RV.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [jV && (0, RV.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: IV + 1
                    }), kV && (0, RV.jsx)(QV.e, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, RV.jsx)(GV.h, {
                      tooltipInner: (0, RV.jsx)(RV.Fragment, {
                        children: SV(jV ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, RV.jsx)("div", {
                        className: ZV()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: LV,
                          EmoteCustomPartToggleEquipped: jV
                        }),
                        onClick: PV => {
                          PV.stopPropagation(), LV || function(VV) {
                            gV.has(VV) ? pV(XV.filter((XV => XV !== VV))) : XV.length >= cV.o || pV([...XV, VV])
                          }(VV)
                        },
                        children: (0, RV.jsx)(QV.e, {
                          name: jV ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, VV)
              }))
            })
          }, VV)
        }))]
      })
    }
    const SX = (0, tV.memo)((function(VV) {
      var XV, PV;
      let {
        selectedTab: jV
      } = VV;
      const sV = "characters" === jV ? "skin" : jV,
        {
          t: lV
        } = (0, LV.F)(),
        {
          userContext: FV,
          isUserContextUpdating: KV
        } = (0, SV.d)(),
        rV = (0, pV.c)(),
        {
          gameState: WV
        } = (0, OV.k)(["gameState"]),
        [dV, vV] = (0, tV.useState)({}),
        hV = (0, tV.useRef)(dV);
      hV.current = dV;
      const [GV, JV] = (0, tV.useState)({}), [yV, XX] = (0, tV.useState)(null), {
        previewEmote: PX,
        triggerEmote: SX
      } = (0, YV.c)(), gX = (0, tV.useRef)(cV.y.reduce(((VV, XV) => (VV[XV] = (0, nV.c)(XV), VV)), {})), jX = (0, tV.useRef)(!1), ZX = (0, tV.useRef)(null), cX = (0, tV.useRef)(PX);
      cX.current = PX;
      const bX = (0, tV.useRef)(null),
        kX = (0, tV.useRef)(null);

      function LX() {
        null !== bX.current && (clearTimeout(bX.current), bX.current = null);
        const VV = kX.current;
        null !== VV && (kX.current = null, (0, mV.b)(FV, [
          ["emote", VV]
        ]))
      }

      function TX(VV, XV, PV) {
        var tV, pV, fV;
        gX.current = {
          ...gX.current,
          [VV]: XV
        }, rV(), PV && ((0, mV.b)(FV, [
          [VV, XV]
        ]), XX(null));
        const IV = (0, TV.o)(VV, XV);
        if (null !== IV && void 0 !== IV && IV.colourGroup && null !== (tV = zV.e[IV.cosmeticPack].colourGroups) && void 0 !== tV && null !== (pV = tV[IV.colourGroup]) && void 0 !== pV && pV.showSwatchSelector) {
          const PV = (0, TV.k)(XV);
          PV && JV((XV => ({
            ...XV,
            [`${IV.cosmeticPack}_${VV}_${IV.colourGroup}`]: parseInt(PV[1])
          })))
        }
        null !== (fV = ZX.current) && void 0 !== fV && fV.isReady() && ZX.current.updateCosmetic(VV, XV)
      }

      function wX(VV) {
        vV((XV => {
          const PV = {
            ...XV
          };
          return delete PV[VV], PV
        }))
      }

      function nX(VV, XV) {
        let {
          undoable: PV
        } = XV;
        Object.keys(dV).length > 0 && vV({});
        const tV = (0, VX.j)(VV, gX.current, eX, ((VV, XV) => (0, pX.h)(sX, VV, XV)));
        PV ? tV.length > 0 && XX({
          kind: "worn",
          outfit: (0, eV.l)(gX.current)
        }) : XX(null);
        for (const [pV, fV] of tV) TX(pV, fV, !1);
        tV.length > 0 && (0, mV.b)(FV, tV)
      }(0, UV.c)("cosmeticsUpdated", (VV => {
        let XV = !1;
        for (const {
            local: PV,
            af: tV,
            zf: pV
          }
          of VV) {
          if (!PV) return;
          XV = !0, jX.current || TX(tV, pV, !1), rV()
        }
        XV && (jX.current = !0)
      })), (0, tV.useEffect)((() => {
        if (!KV) {
          for (const [VV, XV] of Object.entries(FV.getPlayerCosmetics())) TX(VV, XV, !1);
          rV()
        }
      }), [KV]), (0, tV.useEffect)((() => () => {
        LX()
      }), []);
      const eX = FV.getOwnedCosmeticPacks(),
        sX = (0, pX.f)(FV.dailyDrop, eX),
        YX = (0, oV.usePurchasesAllowed)(),
        UX = FV.getPlayerRanks(),
        CX = FV === gV.NULL_USER_CONTEXT ? "" : FV.getPlayerName(),
        lX = null !== (XV = null !== (PV = dV.nameColour) && void 0 !== PV ? PV : FV.getPlayerCosmetics().nameColour) && void 0 !== XV ? XV : bV.c,
        EX = (0, tV.useMemo)((() => ({
          name: CX,
          ranks: UX,
          nameColour: lX
        })), [CX, UX, lX]),
        OX = Object.keys(TV.h[sV]).filter((VV => {
          const XV = (0, TV.r)(sV, VV),
            PV = (0, uV.G)(sV, VV, eX);
          return !(XV.purchasable && !PV && !YX) && (XV.clientSelectable || PV)
        })).sort(((VV, XV) => {
          var PV, tV, pV, fV;
          return (null !== (PV = null === (tV = (0, TV.o)(sV, VV)) || void 0 === tV ? void 0 : tV.clientIdx) && void 0 !== PV ? PV : 0) - (null !== (pV = null === (fV = (0, TV.o)(sV, XV)) || void 0 === fV ? void 0 : fV.clientIdx) && void 0 !== pV ? pV : 0)
        })),
        FX = new Map;
      for (const tV of OX) {
        var KX;
        const VV = null === (KX = (0, TV.o)(sV, tV)) || void 0 === KX ? void 0 : KX.cosmeticPack;
        FX.has(VV) || FX.set(VV, []), FX.get(VV).push(tV)
      }
      const rX = function(VV, XV) {
          const PV = new Set,
            tV = new Set;
          for (const [pV, fV] of Object.entries(TV.h[VV])) {
            if (void 0 === fV.colourGroup) continue;
            const IV = `${fV.cosmeticPack}_${fV.colourGroup}`;
            ((0, VX.p)(VV, pV, XV) ? tV : PV).add(IV)
          }
          return new Set([...PV].filter((VV => tV.has(VV))))
        }(sV, eX),
        WX = new Map;
      for (const [tV, pV] of FX) {
        const VV = [],
          XV = new Map;
        for (const tV of pV) {
          var dX, aX;
          const PV = null !== (dX = null === (aX = (0, TV.o)(sV, tV)) || void 0 === aX ? void 0 : aX.colourGroup) && void 0 !== dX ? dX : null;
          XV.has(PV) || (XV.set(PV, []), VV.push(PV)), XV.get(PV).push(tV)
        }
        const PV = VV.map((VV => {
          var PV;
          const pV = XV.get(VV),
            fV = VV ? null === (PV = zV.e[tV].colourGroups) || void 0 === PV ? void 0 : PV[VV] : void 0,
            IV = !0 === (null === fV || void 0 === fV ? void 0 : fV.showSwatchSelector) && !rX.has(`${tV}_${VV}`);
          if (IV && fV) {
            var SV;
            const XV = null !== (SV = GV[`${tV}_${sV}_${VV}`]) && void 0 !== SV ? SV : (0, zV.j)(fV.colours);
            return {
              groupName: VV,
              showSwatch: IV,
              cosmetics: pV.filter((VV => {
                const PV = (0, TV.k)(VV);
                return !PV || XV.toString() === PV[1].toString()
              }))
            }
          }
          return {
            groupName: VV,
            cosmetics: pV,
            showSwatch: IV
          }
        }));
        WX.set(tV, PV)
      }
      const iX = Array.from(FX.keys()),
        zX = new Map;
      for (const [tV, pV] of Object.entries(wV.c)) {
        const VV = zV.e[pV.cosmeticPack],
          XV = (0, uV.C)(pV.cosmetics, eX) || (0, VX.w)(pV.cosmetics, eX),
          PV = void 0 !== (0, VX.f)(tV);
        (VV.clientSelectable || PV || XV) && ((!VV.purchasable && !PV || XV || YX) && (zX.has(pV.cosmeticPack) || zX.set(pV.cosmeticPack, []), zX.get(pV.cosmeticPack).push([tV, pV])))
      }
      const uX = Array.from(zX.keys()),
        vX = YX ? (0, VX.m)(jV, dV, eX) : [],
        [DX, BX] = (0, tV.useState)(!1);

      function QX(VV, XV) {
        const PV = XV === gX.current[VV],
          tV = dV[VV] === XV,
          pV = (0, VX.p)(VV, XV, eX),
          fV = !pV && (0, pX.h)(sX, VV, XV),
          IV = pV || fV,
          SV = IV || PV ? [] : function(VV, XV, PV) {
            if ("cape" === VV) {
              const {
                needsSuperRankPerks: VV,
                rank: tV
              } = bV.i[XV];
              return [...VV && !(0, kV.d)(PV) ? [kV.t.rank] : [], ...void 0 === tV || PV.includes(tV) ? [] : [tV]]
            }
            return "nameColour" !== VV || (0, AV.he)(PV, XV) ? [] : [kV.t.rank]
          }(VV, XV, UX),
          gV = 0 === SV.length;
        return (0, RV.jsx)(pX.e, {
          locked: fV,
          children: (0, RV.jsxs)("div", {
            "data-pad-focusable": !0,
            className: ZV()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: PV && !tV,
              TryingOnCharCustomPartWrapper: tV,
              DisabledCharCustomPartWrapper: !gV,
              CharCustomPartWrapperProfileEffect: "profileEffect" === VV
            }),
            onClick: () => {
              if (!gV) return PV = {
                af: VV,
                zf: XV,
                missingRanks: SV,
                playerRanks: UX,
                canBuy: YX
              }, void NV.NotificationProvider.showCustomPopup({
                body: VV => (0, RV.jsx)(HV, {
                  ...PV,
                  closePopup: VV
                }),
                disableExitButton: !0
              });
              var PV;
              if (IV) vV((PV => {
                if (PV[VV] === XV) {
                  const XV = {
                    ...PV
                  };
                  return delete XV[VV], XV
                }
                return {
                  ...PV,
                  [VV]: XV
                }
              }));
              else {
                var tV;
                if (dV[VV] && wX(VV), XV === gX.current[VV]) return;
                null !== (tV = ZX.current) && void 0 !== tV && tV.isReady() && TX(VV, XV, !0)
              }
            },
            children: ["profileEffect" === VV ? (0, RV.jsx)(DV.b, {
              profileEffect: XV,
              name: FV.getPlayerName(),
              cosmetics: FV.getPlayerCosmetics()
            }) : (0, RV.jsx)(qV.e, {
              af: VV,
              zf: XV
            }), IV && (0, RV.jsx)(QV.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, XV)
      }
      return !DX && (vX.length > 0 || null !== yV) && BX(!0), (0, RV.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === sV || "nameColour" === sV) && !(0, kV.d)(UX) && (0, RV.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, RV.jsx)(EV.j, {}), lV((0, EV.r)(Date.now()).unlockWithKey), YX && (0, RV.jsx)(CV.k, {
            onClick: () => {
              xV()
            },
            children: lV("general:getItNow")
          })]
        }), (0, RV.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === jV && (0, RV.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, RV.jsx)(MV, {
              wornOutfit: (0, eV.l)(gX.current),
              onApply: VV => {
                nX(VV, {
                  undoable: !0
                })
              },
              onOverwrite: (VV, XV) => {
                XX({
                  kind: "slot",
                  slot: VV,
                  outfit: XV
                })
              },
              onDelete: VV => {
                XX((XV => "slot" === (null === XV || void 0 === XV ? void 0 : XV.kind) && XV.slot === VV ? null : XV))
              }
            }), uX.map((VV => {
              const XV = zX.get(VV);
              return (0, RV.jsxs)(fX, {
                pack: VV,
                ownedPacks: eX,
                showStoreLink: !zV.r.includes(VV) && XV.some((VV => {
                  let [XV, {
                    cosmetics: PV
                  }] = VV;
                  const tV = (0, VX.f)(XV);
                  return (0, VX.r)(PV, eX) && void 0 !== tV && (0, VX.s)(tV, eX)
                })),
                children: [(0, RV.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: XV.map((VV => {
                    let [XV, {
                      cosmetics: PV
                    }] = VV;
                    const tV = (0, VX.r)(PV, eX),
                      pV = !tV && (0, pX.j)(sX, PV),
                      fV = tV || pV,
                      IV = (0, eV.c)(PV, dV),
                      SV = !IV && (0, eV.c)(PV, gX.current);
                    return (0, RV.jsx)(pX.e, {
                      locked: pV,
                      children: (0, RV.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: ZV()("CharacterPresetCard", {
                          CharacterPresetCardActive: SV,
                          CharacterPresetCardTryingOn: IV
                        }),
                        onClick: () => {
                          fV && !(0, VX.w)(PV, eX) ? function(VV) {
                            (0, eV.c)(VV, dV) ? vV({}): vV({
                              ...VV
                            })
                          }(PV) : nX(PV, {
                            undoable: !0
                          })
                        },
                        children: [(0, RV.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,BV.h)(XV)})`
                          }
                        }), fV && (0, RV.jsx)(QV.e, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, XV)
                  }))
                }), XV.map((VV => {
                  let [XV, {
                    cosmetics: PV
                  }] = VV;
                  return (0, VX.w)(PV, eX) && (0, RV.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, VX.c)(PV).map((VV => {
                      let [XV, PV] = VV;
                      return QX(XV, PV)
                    }))
                  }, XV)
                }))]
              }, VV)
            }))]
          }), "emote" === jV && (0, RV.jsx)(IX, {
            equippedEmoteIds: (0, nV.j)(gX.current.emote),
            ownedPacks: eX,
            canBuy: YX,
            onUpdateLoadout: VV => {
              const XV = (0, nV.n)(VV);
              var PV;
              gX.current = {
                ...gX.current,
                emote: XV
              }, FV.setPlayerCosmetics("emote", XV), rV(), PV = XV, kX.current = PV, null !== bX.current && clearTimeout(bX.current), bX.current = setTimeout(LX, 350)
            },
            onEmoteSelected: SX,
            onEquipPreviewSkin: () => {
              ! function(VV, XV) {
                for (const PV of cV.y)(0, wV.g)(PV) && VV(PV, "skin" === PV ? "skin_preview" : `${PV}_none`, !1);
                XV()
              }(TX, rV)
            }
          }), "characters" !== jV && "emote" !== jV && (0, RV.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, iX.map((VV => {
              const XV = WX.get(VV);
              return (0, RV.jsx)(fX, {
                pack: VV,
                ownedPacks: eX,
                children: XV.map((XV => {
                  var PV;
                  let {
                    groupName: tV,
                    cosmetics: pV,
                    showSwatch: fV
                  } = XV;
                  const IV = tV ? null === (PV = zV.e[VV].colourGroups) || void 0 === PV ? void 0 : PV[tV] : void 0,
                    SV = `${VV}_${sV}_${tV}`;
                  return (0, RV.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [fV && IV && (0, RV.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...IV.colours.map(((VV, XV) => ({
                        color: VV,
                        index: XV
                      })))].sort(((VV, XV) => VV.color.order - XV.color.order)).map((XV => {
                        var PV;
                        let {
                          color: pV,
                          index: fV
                        } = XV;
                        return (0, RV.jsx)("div", {
                          className: ZV()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (PV = GV[SV]) && void 0 !== PV ? PV : (0, zV.j)(IV.colours)) === fV
                          }),
                          style: {
                            backgroundColor: `rgb(${pV.rbg.join(",")})`
                          },
                          onClick: () => {
                            var XV;
                            JV((VV => ({
                              ...VV,
                              [SV]: fV
                            })));
                            const PV = dV[sV],
                              pV = PV ? (0, TV.o)(sV, PV) : null,
                              IV = (null === pV || void 0 === pV ? void 0 : pV.cosmeticPack) === VV,
                              gV = IV ? PV : gX.current[sV],
                              jV = IV ? pV : (0, TV.o)(sV, gV);
                            if ((null === jV || void 0 === jV ? void 0 : jV.cosmeticPack) !== VV) return;
                            if ((null !== (XV = null === jV || void 0 === jV ? void 0 : jV.colourGroup) && void 0 !== XV ? XV : null) !== tV) return;
                            const ZV = (0, TV.k)(gV);
                            if (ZV) {
                              const VV = `${sV}_${ZV[0]}_${fV}`;
                              (0, VX.p)(sV, VV, eX) || (0, pX.h)(sX, sV, VV) ? vV((XV => ({
                                ...XV,
                                [sV]: VV
                              }))): (IV && wX(sV), TX(sV, VV, !0))
                            }
                          }
                        }, pV.rbg.join())
                      }))
                    }), pV.map((VV => QX(sV, VV)))]
                  }, null !== tV && void 0 !== tV ? tV : "ungrouped")
                }))
              }, VV)
            }))]
          }), (0, RV.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, RV.jsx)(iV.CharacterPreview, {
              ref: ZX,
              forcedCosmetics: dV,
              og: PX.id,
              emotePlaySeq: PX.seq,
              nametag: EX,
              onReady: () => {
                for (const VV of cV.y) TX(VV, gX.current[VV], !1)
              },
              onDrawn: VV => {
                var XV, PV;
                const tV = null === (XV = ZX.current) || void 0 === XV || null === (PV = XV.getDevTools()) || void 0 === PV ? void 0 : PV.canvas(),
                  pV = (VV, XV) => 0 === Object.keys(hV.current).length && JSON.stringify(FV.getPlayerCosmetics()) === VV && cX.current.seq === XV.seq && null === cX.current.id,
                  SV = JSON.stringify(FV.getPlayerCosmetics()),
                  gV = cX.current;
                if (!fV.k || !VV || void 0 === tV || !pV(SV, gV)) return;
                const jV = (0, IV.f)(FV),
                  ZV = ZX.current;
                ZV.setNametagShown(!1), (0, IV.c)(tV, jV, (() => pV(SV, gV))).catch((VV => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", VV)
                })).finally((() => {
                  ZV.setNametagShown(!0)
                }))
              }
            }), DX && (0, RV.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [vX.length > 0 && (0, RV.jsx)(tX, {
                gets: vX
              }), yV && (0, RV.jsxs)(CV.d, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === yV.kind ? nX(yV.outfit, {
                    undoable: !1
                  }) : (aV.save(yV.slot, yV.outfit), XX(null))
                },
                children: [(0, RV.jsx)(QV.e, {
                  name: "rotate-left"
                }), lV("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  55068: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      CharacterPreview: () => LV
    });
    var tV = PV(70),
      pV = PV(4359),
      fV = PV(1400),
      IV = PV(3929),
      SV = PV(36497),
      gV = PV(4276),
      jV = PV(4910),
      ZV = PV(1452);
    let cV = null;
    const bV = [],
      kV = .6 * Math.PI,
      LV = (0, tV.memo)((0, tV.forwardRef)((function(VV, XV) {
        let {
          onReady: PV,
          onDrawn: LV,
          onSetupFailed: TV,
          owner: wV = "other",
          framing: nV = "player",
          forcedCosmetics: eV,
          og: sV,
          emotePlaySeq: YV,
          turntableFromYaw: UV = null,
          nametag: CV
        } = VV;
        const lV = (0, tV.useRef)(null),
          {
            width: EV,
            height: OV
          } = (0, pV.c)(lV),
          FV = (0, tV.useRef)({
            width: EV,
            height: OV
          });
        FV.current = {
          width: EV,
          height: OV
        };
        const KV = (0, tV.useRef)(null),
          rV = (0, tV.useRef)({}),
          WV = (0, tV.useRef)({}),
          [dV, aV] = (0, tV.useState)(!1),
          iV = (0, tV.useRef)(PV);
        iV.current = PV;
        const zV = (0, tV.useRef)(LV);
        zV.current = LV;
        const uV = (0, tV.useRef)(TV);
        uV.current = TV;
        const vV = (0, tV.useRef)(null),
          DV = (0, tV.useRef)(!1),
          BV = (0, tV.useRef)(CV);
        BV.current = CV;
        const QV = (0, tV.useRef)(!0),
          oV = (0, tV.useRef)(!1),
          hV = (0, tV.useCallback)((() => {
            const VV = KV.current;
            if (!VV || !zV.current || DV.current || !oV.current) return;
            const XV = {};
            vV.current = XV, queueMicrotask((() => {
              if (vV.current !== XV) return;
              const PV = Promise.all(fV.y.map((XV => VV.untilDrawn(XV)))).then((() => !0), (VV => (console.error("Failed to draw the character preview", VV), !1))),
                tV = new Promise((VV => {
                  setTimeout((() => {
                    VV(!1)
                  }), 1e4)
                }));
              Promise.race([PV, tV]).then((PV => {
                const tV = zV.current;
                KV.current === VV && vV.current === XV && !DV.current && tV && (DV.current = !0, tV(PV))
              }))
            }))
          }), []);
        return (0, tV.useImperativeHandle)(XV, (() => {
          const VV = (VV, XV) => {
            var PV;
            (rV.current[VV] = XV, null !== eV && void 0 !== eV && eV[VV]) || (null === (PV = KV.current) || void 0 === PV || PV.setCosmetic(VV, XV), hV())
          };
          return {
            updateCosmetic: VV,
            setAllCosmetics(XV) {
              for (const tV of fV.y) {
                var PV;
                VV(tV, null !== (PV = XV[tV]) && void 0 !== PV ? PV : (0, IV.c)(tV))
              }
            },
            isReady() {
              var VV, XV;
              return null !== (VV = null === (XV = KV.current) || void 0 === XV ? void 0 : XV.isReady()) && void 0 !== VV && VV
            },
            resetCamera() {
              var VV;
              null === (VV = KV.current) || void 0 === VV || VV.resetCamera()
            },
            setOrbit(VV) {
              var XV;
              null === (XV = KV.current) || void 0 === XV || XV.setOrbit(VV)
            },
            turnCamera(VV) {
              var XV;
              const PV = SV.b[nV];
              null === (XV = KV.current) || void 0 === XV || XV.setOrbit({
                ...PV,
                yaw: PV.yaw + VV
              })
            },
            async ensureReadyForCapture(VV) {
              var XV;
              await (null === (XV = KV.current) || void 0 === XV ? void 0 : XV.untilDrawn(VV))
            },
            getDevTools() {
              var VV;
              return null !== (VV = KV.current) && void 0 !== VV && VV.isReady() ? KV.current.dev : null
            },
            setNametagShown(VV) {
              var XV, PV;
              QV.current = VV, null === (XV = KV.current) || void 0 === XV || XV.setNametag(VV && null !== (PV = BV.current) && void 0 !== PV ? PV : null)
            }
          }
        }), [eV, nV, hV]), (0, tV.useEffect)((() => {
          const VV = gV.c.register(wV);
          let XV = !0;
          const PV = VV => {
            const PV = KV.current,
              tV = SV.h.openCharacter(lV.current, nV);
            if (KV.current = tV, cV = tV, PV) {
              PV.close();
              const {
                width: VV,
                height: XV
              } = FV.current;
              VV > 0 && XV > 0 && tV.resize(VV, XV)
            }
            WV.current = {}, aV(!1), tV.ready.then((() => {
              if (XV && KV.current === tV)
                if (aV(!0), VV) {
                  tV.resetCamera();
                  for (const VV of fV.y) {
                    var PV;
                    tV.setCosmetic(VV, null !== (PV = rV.current[VV]) && void 0 !== PV ? PV : (0, IV.c)(VV))
                  }
                } else iV.current()
            })).catch((VV => {
              var PV;
              (console.error("Failed to set up the character preview", VV), XV && KV.current === tV) && (null === (PV = uV.current) || void 0 === PV || PV.call(uV))
            }))
          };
          PV(!1);
          const tV = {
            reopen: () => {
              PV(!0)
            }
          };
          return bV.push(tV), () => {
            XV = !1, VV();
            const PV = KV.current;
            cV === PV && (PV.resetCamera(), cV = null), PV.close(), KV.current = null;
            const pV = bV.indexOf(tV);
            if (bV.splice(pV, 1), pV === bV.length && pV > 0) {
              const VV = bV[pV - 1];
              queueMicrotask((() => {
                bV.at(-1) === VV && null === cV && SV.h.sharesCharacter() && VV.reopen()
              }))
            }
          }
        }), []), (0, tV.useEffect)((() => {
          EV <= 0 || OV <= 0 || KV.current.resize(EV, OV)
        }), [EV, OV]), (0, tV.useEffect)((() => {
          if (!dV) return;
          const VV = WV.current;
          for (const XV of fV.y) {
            const PV = null === eV || void 0 === eV ? void 0 : eV[XV],
              tV = VV[XV];
            PV && PV !== tV ? KV.current.setCosmetic(XV, PV) : !PV && tV && rV.current[XV] && KV.current.setCosmetic(XV, rV.current[XV])
          }
          WV.current = {
            ...eV
          }, oV.current = !0, hV()
        }), [eV, dV, hV]), (0, tV.useEffect)((() => {
          dV && KV.current.playEmote(null !== sV && void 0 !== sV ? sV : null)
        }), [sV, YV, dV]), (0, tV.useEffect)((() => {
          dV && QV.current && KV.current.setNametag(null !== CV && void 0 !== CV ? CV : null)
        }), [CV, dV]), (0, tV.useEffect)((() => {
          if (!dV || null === UV) return;
          const VV = KV.current,
            {
              pitch: XV,
              radius: PV
            } = SV.b[nV];
          if ((0, jV.b)()) return VV.setOrbit({
            yaw: UV + kV,
            pitch: XV,
            radius: PV
          }), () => {
            cV === VV && VV.resetCamera()
          };
          const tV = performance.now();
          let pV = 0;
          const fV = IV => {
            KV.current === VV && (VV.setOrbit({
              yaw: UV + (IV - tV) / 6e3 * 2 * Math.PI,
              pitch: XV,
              radius: PV
            }), pV = requestAnimationFrame(fV))
          };
          return pV = requestAnimationFrame(fV), () => {
            cancelAnimationFrame(pV), cV === VV && VV.resetCamera()
          }
        }), [dV, UV]), (0, ZV.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: lV
        })
      })))
  },
  36554: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      f: () => jV,
      h: () => ZV,
      j: () => cV
    });
    var tV = PV(3924),
      pV = PV(3926),
      fV = PV(1646),
      IV = PV(1338),
      SV = PV(1270),
      gV = PV(1452);

    function jV(VV, XV) {
      return null === VV ? null : {
        collected: new Set(VV.collected),
        ownedPacks: XV
      }
    }

    function ZV(VV, XV, PV) {
      return null !== VV && !(0, tV.c)(pV.c, XV, PV, VV.collected, VV.ownedPacks)
    }

    function cV(VV, XV) {
      return Object.entries(XV).some((XV => {
        let [PV, tV] = XV;
        return ZV(VV, PV, tV)
      }))
    }

    function bV(VV) {
      let {
        locked: XV,
        children: PV
      } = VV;
      return XV ? (0, gV.jsx)(kV, {
        children: PV
      }) : PV
    }

    function kV(VV) {
      var XV;
      let {
        children: PV
      } = VV;
      const {
        t: tV
      } = (0, IV.F)(), {
        userContext: pV
      } = (0, SV.d)(), jV = null !== (XV = pV.dailyDrop) && void 0 !== XV && XV.hidden ? tV("dailyDrop:lockedFromHidden") : tV("dailyDrop:lockedFrom");
      return (0, gV.jsx)(fV.h, {
        tooltipInner: (0, gV.jsx)(gV.Fragment, {
          children: jV
        }),
        children: PV
      })
    }
  },
  36532: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(2298),
      pV = PV(1786);
    const fV = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(VV, XV) {
        VV !== this.userContext && this.sendHeld(), this.userContext = VV;
        for (const [tV, pV] of XV) this.pending.set(tV, pV);
        if (null !== this.timer) return;
        const PV = this.lastSentAt + 1100 - Date.now();
        PV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), PV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(VV) {
        const XV = Array.from(this.pending, (VV => {
          let [XV, PV] = VV;
          return {
            af: XV,
            zf: PV
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), pV.e.updateCosmetics(VV, XV).catch((VV => {
          console.error("Failed to update cosmetics", VV)
        }))
      }
    };

    function IV(VV, XV) {
      for (const [PV, tV] of XV) VV.setPlayerCosmetics(PV, tV);
      if (null === tV.gameBridge.latest("connectedGame").websocketUrl) fV.save(VV, XV);
      else
        for (const [PV, pV] of XV) tV.gameBridge.send("updateMyCosmetic", {
          af: PV,
          zf: pV
        })
    }
  },
  36539: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => bV,
      f: () => LV,
      j: () => ZV,
      m: () => nV,
      p: () => jV,
      r: () => cV,
      s: () => TV,
      w: () => kV
    });
    var tV = PV(3407),
      pV = PV(1845),
      fV = PV(3413),
      IV = PV(1850),
      SV = PV(36548),
      gV = PV(1400);

    function jV(VV, XV, PV) {
      return !(0, tV.u)(VV, XV) && !(0, tV.G)(VV, XV, PV)
    }

    function ZV(VV, XV, PV, tV) {
      return Object.entries(VV).filter((VV => {
        let [pV, fV] = VV;
        return XV[pV] !== fV && !jV(pV, fV, PV) && !tV(pV, fV)
      }))
    }

    function cV(VV, XV) {
      return !(0, tV.C)(VV, XV)
    }

    function bV(VV) {
      return Object.entries(VV).filter((VV => {
        let [XV, PV] = VV;
        return !(0, tV.u)(XV, PV)
      }))
    }

    function kV(VV, XV) {
      return cV(VV, XV) && bV(VV).some((VV => {
        let [PV, pV] = VV;
        return (0, tV.G)(PV, pV, XV)
      }))
    }

    function LV(VV) {
      return pV.q.find((XV => (0, pV.h)(XV) === VV))
    }

    function TV(VV, XV) {
      return pV.t.includes(VV) && null === (0, tV.m)(VV, XV)
    }

    function wV(VV, XV, PV) {
      var pV;
      if (!jV(VV, XV, PV)) return null;
      const IV = (0, fV.o)(VV, XV).cosmeticPack;
      return TV(IV, PV) ? IV : null !== (pV = (0, tV.e)(VV, XV).find((VV => TV(VV, PV)))) && void 0 !== pV ? pV : null
    }

    function nV(VV, XV, PV) {
      const fV = function(VV, XV) {
          for (const [pV, fV] of Object.entries(IV.c)) {
            var PV;
            if (!(0, SV.c)(fV.cosmetics, VV) || !cV(fV.cosmetics, XV)) continue;
            const IV = null !== (PV = LV(pV)) && void 0 !== PV ? PV : fV.cosmeticPack;
            if (Object.entries(fV.cosmetics).every((VV => {
                let [PV, pV] = VV;
                return !jV(PV, pV, XV) || (0, tV.c)(IV, PV, pV)
              })) && TV(IV, XV)) return IV
          }
          return null
        }(XV, PV),
        ZV = null === fV ? [] : [{
          kind: "characters",
          pack: fV
        }],
        bV = "characters" === VV ? gV.y : [VV, ...gV.y.filter((XV => XV !== VV))];
      for (const IV of bV) {
        const VV = XV[IV];
        if (void 0 === VV || null !== fV && (0, tV.c)(fV, IV, VV)) continue;
        const SV = wV(IV, VV, PV);
        if (null === SV) continue;
        const gV = void 0 === (0, pV.h)(SV) ? -1 : ZV.findIndex((VV => VV.pack === SV)); - 1 === gV ? ZV.push({
          kind: IV,
          pack: SV
        }) : ZV[gV] = {
          kind: "characters",
          pack: SV
        }
      }
      return ZV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);