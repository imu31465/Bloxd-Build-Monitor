export const id = 252;
export const ids = [252, 611];
export const modules = {
  45423: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      CharacterCustomisationUI: () => tZ
    });
    var eJ = cJ(45),
      sJ = cJ(3063),
      nJ = cJ(4808),
      WJ = cJ(4794),
      PJ = cJ(1138),
      xJ = cJ(1140),
      FJ = cJ(1116),
      iJ = cJ.n(FJ),
      hJ = cJ(1266),
      SJ = cJ(631),
      RJ = cJ(620),
      CJ = cJ(1201),
      tJ = cJ(3198),
      gJ = cJ(1660),
      pJ = cJ(3696),
      qJ = cJ(38188),
      jJ = cJ(3200),
      IJ = cJ(4400),
      wJ = cJ(2132),
      LJ = cJ(1536),
      AJ = cJ(3232),
      bJ = cJ(3334),
      EJ = cJ(16),
      HJ = cJ(3858),
      aJ = cJ(1591),
      vJ = cJ(2013);
    class zJ {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(JJ) {
        null !== JJ && JJ !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = JJ)
      }
      isFor(JJ) {
        return null === this.accountId || this.accountId === JJ
      }
      overlay(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return JJ.map(((JJ, cJ) => {
          var eJ, sJ;
          return null !== (eJ = null !== (sJ = this.slots.get(cJ)) && void 0 !== sJ ? sJ : ZJ.get(cJ)) && void 0 !== eJ ? eJ : JJ
        }))
      }
    }
    class QJ extends HJ.b {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new zJ;
        super("saved outfits", (async ZJ => {
          const cJ = JJ.isFor(ZJ.whamm),
            eJ = new Map(JJ.slots),
            sJ = await aJ.b.getSavedOutfits(ZJ);
          return cJ ? JJ.overlay(sJ, eJ) : sJ
        })), this.unsaved = JJ, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(JJ, ZJ) {
        var cJ, eJ;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(JJ)) || this.unsaved.before.set(JJ, null !== (cJ = null === (eJ = this.getState().data) || void 0 === eJ ? void 0 : eJ[JJ]) && void 0 !== cJ ? cJ : {});
        this.unsaved.slots.set(JJ, ZJ), this.update((cJ => cJ.map(((cJ, eJ) => eJ === JJ ? ZJ : cJ)))), this.sending || this.sendUnsaved()
      }
      clear(JJ) {
        this.save(JJ, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let JJ = !1;
        for (; this.unsaved.slots.size > 0;) {
          const cJ = new Map(this.unsaved.slots);
          let eJ = this.getState().accountId;
          try {
            const JJ = await xJ.userContextManager.getCurrentUserContext();
            if (eJ = JJ.whamm, this.unsaved.moveTo(JJ.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: ZJ,
              data: sJ
            } = this.getState();
            let nJ = sJ;
            ZJ === JJ.whamm && null !== nJ || (nJ = this.unsaved.overlay(await aJ.b.getSavedOutfits(JJ)), this.refresh()), await aJ.b.setSavedOutfits(JJ, nJ), this.unsaved.isFor(JJ.whamm) && nJ.forEach(((JJ, ZJ) => {
              const eJ = this.unsaved.slots.get(ZJ);
              void 0 === eJ || eJ === cJ.get(ZJ) ? this.unsaved.before.delete(ZJ) : this.unsaved.before.set(ZJ, JJ)
            }))
          } catch (ZJ) {
            if (console.error("Failed to save outfits", ZJ), this.getState().accountId === eJ && [...this.unsaved.slots].every((JJ => {
                let [ZJ, eJ] = JJ;
                return cJ.get(ZJ) === eJ
              }))) {
              const ZJ = [...cJ.values()].every(qJ.f);
              vJ.e.showMessage({
                translationKey: ZJ ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const eJ = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((JJ => JJ.map(((JJ, ZJ) => {
                var cJ;
                return null !== (cJ = eJ.get(ZJ)) && void 0 !== cJ ? cJ : JJ
              })))), JJ = !0
            }
          }
          for (const [JJ, ZJ] of cJ) this.unsaved.slots.get(JJ) === ZJ && this.unsaved.slots.delete(JJ)
        }
        this.sending = !1, JJ && this.refresh()
      }
    }
    const VJ = new QJ;
    var GJ = cJ(45428),
      kJ = cJ(1656),
      dJ = cJ(3311),
      MJ = cJ(4208),
      YJ = cJ(4392),
      uJ = cJ(3255),
      OJ = cJ(1409);
    cJ(35509), cJ(4402);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    var KJ = cJ(3237),
      lJ = cJ(4410),
      NJ = cJ(4413),
      yJ = cJ(1440),
      DJ = cJ(3380),
      BJ = cJ(1427),
      rJ = cJ(1317);

    function mJ(JJ) {
      let {
        wornOutfit: ZJ,
        onApply: cJ,
        onOverwrite: sJ,
        onDelete: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, CJ.y)(), {
        accountId: xJ,
        data: FJ
      } = (0, HJ.i)(VJ, !1), {
        userContext: hJ
      } = (0, PJ.b)();
      async function SJ(JJ, ZJ) {
        const cJ = await BJ.NotificationProvider.showPromptPopup({
            title: "homePage:deleteOutfitConfirm",
            confirmText: "general:delete",
            cancelText: "general:cancel",
            destructive: !0
          }).getResult(),
          {
            accountId: eJ,
            data: sJ
          } = VJ.getState();
        var WJ, PJ;
        !0 === cJ && eJ === xJ && null !== sJ && (WJ = sJ[JJ], PJ = ZJ, (0, qJ.d)(WJ, PJ) && (0, qJ.d)(PJ, WJ)) && (VJ.clear(JJ), nJ(JJ))
      }
      return (0, eJ.useEffect)((() => {
        VJ.ensureLoaded()
      }), []), null === FJ || xJ !== hJ.whamm ? null : (0, rJ.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, rJ.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, rJ.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: WJ("homePage:myOutfits")
          })
        }), (0, rJ.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: FJ.map(((JJ, eJ) => {
            const nJ = (0, qJ.f)(JJ);
            return (0, rJ.jsxs)("div", {
              className: iJ()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !nJ
              }),
              children: [(0, rJ.jsxs)("div", {
                ...(0, LJ.cb)(),
                role: nJ ? "button" : "link",
                "data-pad-focusable": !0,
                className: iJ()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: nJ,
                  CharacterPresetCardActive: !nJ && (0, qJ.d)(JJ, ZJ)
                }),
                onClick: () => {
                  nJ ? VJ.save(eJ, ZJ) : cJ(JJ)
                },
                children: [nJ && (0, rJ.jsxs)(rJ.Fragment, {
                  children: [(0, rJ.jsx)(OJ.e, {
                    name: "plus"
                  }), WJ("homePage:saveOutfit")]
                }), !nJ && (0, rJ.jsxs)(rJ.Fragment, {
                  children: [(0, rJ.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, rJ.jsx)(DJ.b, {
                      cosmetics: JJ
                    })
                  }), (0, rJ.jsx)(LJ.X, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, qJ.d)(ZJ, JJ) || (VJ.save(eJ, ZJ), sJ(eJ, JJ))
                    },
                    children: WJ("general:save")
                  })]
                })]
              }), !nJ && (0, rJ.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": WJ("general:delete"),
                title: WJ("general:delete"),
                onClick: () => {
                  SJ(eJ, JJ)
                },
                children: (0, rJ.jsx)(OJ.e, {
                  name: "trash-can"
                })
              })]
            }, eJ)
          }))
        })]
      })
    }
    var fJ = cJ(378),
      XJ = cJ(1433);

    function UJ() {
      (0, AJ.h)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function TJ(JJ) {
      let {
        xs: ZJ,
        Fs: cJ,
        missingRanks: eJ,
        playerRanks: sJ,
        canBuy: nJ,
        closePopup: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, CJ.y)(), xJ = (0, bJ.w)(Date.now()), FJ = RJ.q.find((JJ => sJ.includes(JJ.rank))), iJ = PJ((void 0 === FJ ? xJ : (0, bJ.r)(FJ.id)).nameKey), {
        title: hJ,
        subtitle: tJ,
        textOpts: gJ,
        soldRankUnlocks: pJ
      } = function(JJ, ZJ, cJ, eJ) {
        const sJ = JJ.find((JJ => !(0, RJ.h)(RJ.q, JJ)));
        if (void 0 === sJ) return {
          title: cJ.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === sJ) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: eJ
            }
          },
          soldRankUnlocks: !1
        };
        const nJ = {
          rank: SJ.l[sJ].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: ZJ.some(SJ.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: nJ,
            subtitle: {
              ...nJ,
              tierRank: eJ
            }
          },
          soldRankUnlocks: !1
        }
      }(eJ, sJ, xJ, iJ), qJ = nJ && pJ;
      return (0, rJ.jsx)(XJ.i, {
        className: "RankLockedCosmeticPopup",
        title: hJ,
        subtitle: tJ,
        textOpts: gJ,
        confirm: qJ ? {
          text: "general:getItNow",
          onClick: () => {
            WJ(), UJ()
          }
        } : {
          text: "general:ok",
          onClick: WJ
        },
        cancel: qJ ? {
          text: "general:cancel",
          onClick: WJ
        } : void 0,
        children: (0, rJ.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, rJ.jsx)(NJ.c, {
            xs: ZJ,
            Fs: cJ
          })
        })
      })
    }
    var oJ = cJ(37866);

    function JZ(JJ, ZJ, cJ) {
      return !(0, dJ.y)(JJ, ZJ) && !(0, dJ.H)(JJ, ZJ, cJ)
    }

    function ZZ(JJ, ZJ) {
      return !(0, dJ.G)(JJ, ZJ)
    }

    function cZ(JJ) {
      return kJ.k.find((ZJ => (0, kJ.e)(ZJ) === JJ))
    }

    function eZ(JJ, ZJ, cJ) {
      var eJ;
      if (!JZ(JJ, ZJ, cJ)) return null;
      const sJ = (0, tJ.k)(JJ, ZJ).cosmeticPack;
      return kJ.p.includes(sJ) ? sJ : null !== (eJ = (0, dJ.f)(JJ, ZJ).find((JJ => kJ.p.includes(JJ)))) && void 0 !== eJ ? eJ : null
    }

    function sZ(JJ, ZJ, cJ) {
      const eJ = function(JJ, ZJ) {
          for (const [eJ, sJ] of Object.entries(gJ.d)) {
            var cJ;
            if (!(0, qJ.d)(sJ.cosmetics, JJ) || !ZZ(sJ.cosmetics, ZJ)) continue;
            const nJ = null !== (cJ = cZ(eJ)) && void 0 !== cJ ? cJ : sJ.cosmeticPack;
            if (Object.entries(sJ.cosmetics).every((JJ => {
                let [cJ, eJ] = JJ;
                return !JZ(cJ, eJ, ZJ) || (0, dJ.b)(nJ, cJ, eJ)
              })) && kJ.p.includes(nJ)) return nJ
          }
          return null
        }(ZJ, cJ),
        sJ = null === eJ ? [] : [{
          kind: "characters",
          pack: eJ
        }],
        nJ = "characters" === JJ ? hJ.p : [JJ, ...hJ.p.filter((ZJ => ZJ !== JJ))];
      for (const WJ of nJ) {
        const JJ = ZJ[WJ];
        if (void 0 === JJ || null !== eJ && (0, dJ.b)(eJ, WJ, JJ)) continue;
        const nJ = eZ(WJ, JJ, cJ);
        if (null === nJ) continue;
        const PJ = void 0 === (0, kJ.e)(nJ) ? -1 : sJ.findIndex((JJ => JJ.pack === nJ)); - 1 === PJ ? sJ.push({
          kind: WJ,
          pack: nJ
        }) : sJ[PJ] = {
          kind: "characters",
          pack: nJ
        }
      }
      return sJ
    }
    var nZ = cJ(3099);
    const WZ = {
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

    function PZ(JJ) {
      let {
        gets: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, CJ.y)();
      return (0, rJ.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: ZJ.map((JJ => {
          let {
            kind: ZJ,
            pack: eJ
          } = JJ;
          return (0, rJ.jsxs)(LJ.o, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, MJ.f)(eJ, "triedOnGet")
            },
            children: [(0, rJ.jsx)(OJ.e, {
              name: "store"
            }), "characters" === ZJ ? cJ("homePage:getPack", {
              name: (0, nZ.h)(eJ)
            }) : cJ(WZ[ZJ])]
          }, ZJ + eJ)
        }))
      })
    }
    var xZ = cJ(3681),
      FZ = cJ(3689);

    function iZ(JJ, ZJ, cJ) {
      return null !== JJ && !(0, xZ.e)(FZ.b, ZJ, cJ, JJ.collected, JJ.ownedPacks)
    }

    function hZ(JJ) {
      let {
        locked: ZJ,
        children: cJ
      } = JJ;
      return ZJ ? (0, rJ.jsx)(SZ, {
        children: cJ
      }) : cJ
    }

    function SZ(JJ) {
      var ZJ;
      let {
        children: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, CJ.y)(), {
        userContext: sJ
      } = (0, PJ.b)(), nJ = null !== (ZJ = sJ.dailyDrop) && void 0 !== ZJ && ZJ.hidden ? eJ("dailyDrop:lockedFromHidden") : eJ("dailyDrop:lockedFrom");
      return (0, rJ.jsx)(yJ.e, {
        tooltipInner: (0, rJ.jsx)(rJ.Fragment, {
          children: nJ
        }),
        children: cJ
      })
    }

    function RZ(JJ) {
      let {
        pack: ZJ,
        ownedPacks: cJ,
        showStoreLink: eJ = !1,
        children: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, CJ.y)(), WJ = kJ.d[ZJ].purchasable && !cJ.includes(ZJ) && kJ.p.includes(ZJ), PJ = MJ.i[ZJ];
      return (0, rJ.jsxs)("div", {
        className: iJ()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: WJ
        }),
        children: [PJ && (0, rJ.jsx)(PJ, {}), (0, rJ.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, rJ.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, nZ.h)(ZJ)
          }), (WJ || eJ) && (0, rJ.jsxs)(LJ.I, {
            onClick: () => {
              WJ ? (0, MJ.f)(ZJ) : (0, AJ.h)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, rJ.jsx)(OJ.e, {
              name: "store"
            }), " ", nJ("general:viewInShop")]
          })]
        }), WJ && "bee" === ZJ && (0, rJ.jsx)(MJ.b, {}), sJ]
      })
    }

    function CZ(JJ) {
      let {
        equippedEmoteIds: ZJ,
        ownedPacks: cJ,
        canBuy: eJ,
        onUpdateLoadout: sJ,
        onEmoteSelected: nJ,
        onEquipPreviewSkin: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, CJ.y)(), xJ = new Set(ZJ), FJ = new Map, SJ = Object.keys(tJ.f.emote).sort(((JJ, ZJ) => {
        var cJ, eJ, sJ, nJ;
        return (null !== (cJ = null === (eJ = (0, tJ.k)("emote", JJ)) || void 0 === eJ ? void 0 : eJ.clientIdx) && void 0 !== cJ ? cJ : 0) - (null !== (sJ = null === (nJ = (0, tJ.k)("emote", ZJ)) || void 0 === nJ ? void 0 : nJ.clientIdx) && void 0 !== sJ ? sJ : 0)
      })).filter((JJ => {
        const ZJ = (0, tJ.n)("emote", JJ),
          sJ = (0, dJ.H)("emote", JJ, cJ);
        return !(ZJ.purchasable && !sJ && !eJ) && (ZJ.clientSelectable || sJ)
      }));
      for (const iJ of SJ) {
        const JJ = (0, tJ.k)("emote", iJ).cosmeticPack;
        FJ.has(JJ) || FJ.set(JJ, []), FJ.get(JJ).push(iJ)
      }
      const RJ = Array.from(FJ.keys());
      return (0, rJ.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, rJ.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, rJ.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: PJ("emotes:equippedCount", {
              count: ZJ.length,
              max: hJ.k
            })
          }), (0, rJ.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: PJ("emotes:loadoutHint")
          })]
        }), RJ.map((JJ => {
          const eJ = FJ.get(JJ);
          return (0, rJ.jsx)(RZ, {
            pack: JJ,
            ownedPacks: cJ,
            children: (0, rJ.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: eJ.map((JJ => {
                var eJ;
                const WJ = ZJ.indexOf(JJ),
                  FJ = -1 !== WJ,
                  SJ = ZJ.length >= hJ.k,
                  RJ = JZ("emote", JJ, cJ),
                  CJ = RJ || !FJ && SJ,
                  tJ = (0, jJ.f)(JJ);
                return (0, rJ.jsxs)("div", {
                  className: iJ()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: FJ
                  }),
                  onClick: () => {
                    nJ(JJ)
                  },
                  children: [(0, rJ.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, rJ.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,lJ.f)("emote",JJ)})`
                      },
                      "aria-hidden": !0
                    }), (0, rJ.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (eJ = null === tJ || void 0 === tJ ? void 0 : tJ.displayName) && void 0 !== eJ ? eJ : JJ
                    })]
                  }), (0, rJ.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [FJ && (0, rJ.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: WJ + 1
                    }), RJ && (0, rJ.jsx)(OJ.e, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, rJ.jsx)(yJ.e, {
                      tooltipInner: (0, rJ.jsx)(rJ.Fragment, {
                        children: PJ(FJ ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, rJ.jsx)("div", {
                        className: iJ()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: CJ,
                          EmoteCustomPartToggleEquipped: FJ
                        }),
                        onClick: cJ => {
                          cJ.stopPropagation(), CJ || function(JJ) {
                            xJ.has(JJ) ? sJ(ZJ.filter((ZJ => ZJ !== JJ))) : ZJ.length >= hJ.k || sJ([...ZJ, JJ])
                          }(JJ)
                        },
                        children: (0, rJ.jsx)(OJ.e, {
                          name: FJ ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, JJ)
              }))
            })
          }, JJ)
        }))]
      })
    }
    const tZ = (0, eJ.memo)((function(JJ) {
      var ZJ, cJ;
      let {
        selectedTab: FJ
      } = JJ;
      const jJ = "characters" === FJ ? "skin" : FJ,
        {
          t: AJ
        } = (0, CJ.y)(),
        {
          userContext: HJ,
          isUserContextUpdating: aJ
        } = (0, PJ.b)(),
        vJ = (0, sJ.e)(),
        {
          gameState: zJ
        } = (0, EJ.n)(["gameState"]),
        [QJ, MJ] = (0, eJ.useState)({}),
        lJ = (0, eJ.useRef)(QJ);
      lJ.current = QJ;
      const [yJ, DJ] = (0, eJ.useState)({}), [XJ, eZ] = (0, eJ.useState)(null), {
        previewEmote: nZ,
        triggerEmote: WZ
      } = (0, IJ.d)(), xZ = (0, eJ.useRef)(hJ.p.reduce(((JJ, ZJ) => (JJ[ZJ] = (0, pJ.b)(ZJ), JJ)), {})), FZ = (0, eJ.useRef)(!1), SZ = (0, eJ.useRef)(null), tZ = (0, eJ.useRef)(nZ);
      tZ.current = nZ;
      const gZ = (0, eJ.useRef)(null),
        pZ = (0, eJ.useRef)(null);

      function qZ() {
        null !== gZ.current && (clearTimeout(gZ.current), gZ.current = null);
        const JJ = pZ.current;
        null !== JJ && (pZ.current = null, (0, oJ.b)(HJ, [
          ["emote", JJ]
        ]))
      }

      function jZ(JJ, ZJ, cJ) {
        var eJ, sJ, nJ;
        xZ.current = {
          ...xZ.current,
          [JJ]: ZJ
        }, vJ(), cJ && ((0, oJ.b)(HJ, [
          [JJ, ZJ]
        ]), eZ(null));
        const WJ = (0, tJ.k)(JJ, ZJ);
        if (null !== WJ && void 0 !== WJ && WJ.colourGroup && null !== (eJ = kJ.d[WJ.cosmeticPack].colourGroups) && void 0 !== eJ && null !== (sJ = eJ[WJ.colourGroup]) && void 0 !== sJ && sJ.showSwatchSelector) {
          const cJ = (0, tJ.i)(ZJ);
          cJ && DJ((ZJ => ({
            ...ZJ,
            [`${WJ.cosmeticPack}_${JJ}_${WJ.colourGroup}`]: parseInt(cJ[1])
          })))
        }
        null !== (nJ = SZ.current) && void 0 !== nJ && nJ.isReady() && SZ.current.updateCosmetic(JJ, ZJ)
      }

      function IZ(JJ) {
        MJ((ZJ => {
          const cJ = {
            ...ZJ
          };
          return delete cJ[JJ], cJ
        }))
      }

      function wZ(JJ, ZJ) {
        let {
          undoable: cJ
        } = ZJ;
        Object.keys(QJ).length > 0 && MJ({});
        const eJ = function(JJ, ZJ, cJ, eJ) {
          return Object.entries(JJ).filter((JJ => {
            let [sJ, nJ] = JJ;
            return ZJ[sJ] !== nJ && !JZ(sJ, nJ, cJ) && !eJ(sJ, nJ)
          }))
        }(JJ, xZ.current, LZ, ((JJ, ZJ) => iZ(AZ, JJ, ZJ)));
        cJ ? eJ.length > 0 && eZ({
          kind: "worn",
          outfit: (0, qJ.i)(xZ.current)
        }) : eZ(null);
        for (const [sJ, nJ] of eJ) jZ(sJ, nJ, !1);
        eJ.length > 0 && (0, oJ.b)(HJ, eJ)
      }(0, wJ.c)("cosmeticsUpdated", (JJ => {
        let ZJ = !1;
        for (const {
            local: cJ,
            xs: eJ,
            Fs: sJ
          }
          of JJ) {
          if (!cJ) return;
          ZJ = !0, FZ.current || jZ(eJ, sJ, !1), vJ()
        }
        ZJ && (FZ.current = !0)
      })), (0, eJ.useEffect)((() => {
        if (!aJ) {
          for (const [JJ, ZJ] of Object.entries(HJ.getPlayerCosmetics())) jZ(JJ, ZJ, !1);
          vJ()
        }
      }), [aJ]), (0, eJ.useEffect)((() => () => {
        qZ()
      }), []);
      const LZ = HJ.getOwnedCosmeticPacks(),
        AZ = function(JJ, ZJ) {
          return null === JJ ? null : {
            collected: new Set(JJ.collected),
            ownedPacks: ZJ
          }
        }(HJ.dailyDrop, LZ),
        bZ = (0, KJ.usePurchasesAllowed)(),
        EZ = HJ.getPlayerRanks(),
        HZ = HJ === xJ.NULL_USER_CONTEXT ? "" : HJ.getPlayerName(),
        aZ = null !== (ZJ = null !== (cJ = QJ.nameColour) && void 0 !== cJ ? cJ : HJ.getPlayerCosmetics().nameColour) && void 0 !== ZJ ? ZJ : SJ.d,
        vZ = (0, eJ.useMemo)((() => ({
          name: HZ,
          ranks: EZ,
          nameColour: aZ
        })), [HZ, EZ, aZ]),
        zZ = Object.keys(tJ.f[jJ]).filter((JJ => {
          const ZJ = (0, tJ.n)(jJ, JJ),
            cJ = (0, dJ.H)(jJ, JJ, LZ);
          return !(ZJ.purchasable && !cJ && !bZ) && (ZJ.clientSelectable || cJ)
        })).sort(((JJ, ZJ) => {
          var cJ, eJ, sJ, nJ;
          return (null !== (cJ = null === (eJ = (0, tJ.k)(jJ, JJ)) || void 0 === eJ ? void 0 : eJ.clientIdx) && void 0 !== cJ ? cJ : 0) - (null !== (sJ = null === (nJ = (0, tJ.k)(jJ, ZJ)) || void 0 === nJ ? void 0 : nJ.clientIdx) && void 0 !== sJ ? sJ : 0)
        })),
        QZ = new Map;
      for (const eJ of zZ) {
        var VZ;
        const JJ = null === (VZ = (0, tJ.k)(jJ, eJ)) || void 0 === VZ ? void 0 : VZ.cosmeticPack;
        QZ.has(JJ) || QZ.set(JJ, []), QZ.get(JJ).push(eJ)
      }
      const GZ = function(JJ, ZJ) {
          const cJ = new Set,
            eJ = new Set;
          for (const [sJ, nJ] of Object.entries(tJ.f[JJ])) {
            if (void 0 === nJ.colourGroup) continue;
            const WJ = `${nJ.cosmeticPack}_${nJ.colourGroup}`;
            (JZ(JJ, sJ, ZJ) ? eJ : cJ).add(WJ)
          }
          return new Set([...cJ].filter((JJ => eJ.has(JJ))))
        }(jJ, LZ),
        kZ = new Map;
      for (const [eJ, sJ] of QZ) {
        const JJ = [],
          ZJ = new Map;
        for (const eJ of sJ) {
          var dZ, MZ;
          const cJ = null !== (dZ = null === (MZ = (0, tJ.k)(jJ, eJ)) || void 0 === MZ ? void 0 : MZ.colourGroup) && void 0 !== dZ ? dZ : null;
          ZJ.has(cJ) || (ZJ.set(cJ, []), JJ.push(cJ)), ZJ.get(cJ).push(eJ)
        }
        const cJ = JJ.map((JJ => {
          var cJ;
          const sJ = ZJ.get(JJ),
            nJ = JJ ? null === (cJ = kJ.d[eJ].colourGroups) || void 0 === cJ ? void 0 : cJ[JJ] : void 0,
            WJ = !0 === (null === nJ || void 0 === nJ ? void 0 : nJ.showSwatchSelector) && !GZ.has(`${eJ}_${JJ}`);
          if (WJ && nJ) {
            var PJ;
            const ZJ = null !== (PJ = yJ[`${eJ}_${jJ}_${JJ}`]) && void 0 !== PJ ? PJ : (0, kJ.i)(nJ.colours);
            return {
              groupName: JJ,
              showSwatch: WJ,
              cosmetics: sJ.filter((JJ => {
                const cJ = (0, tJ.i)(JJ);
                return !cJ || ZJ.toString() === cJ[1].toString()
              }))
            }
          }
          return {
            groupName: JJ,
            cosmetics: sJ,
            showSwatch: WJ
          }
        }));
        kZ.set(eJ, cJ)
      }
      const YZ = Array.from(QZ.keys()),
        uZ = new Map;
      for (const [eJ, sJ] of Object.entries(gJ.d)) {
        const JJ = kJ.d[sJ.cosmeticPack],
          ZJ = (0, dJ.G)(sJ.cosmetics, LZ),
          cJ = void 0 !== cZ(eJ);
        (JJ.clientSelectable || cJ || ZJ) && ((!JJ.purchasable || ZJ || bZ) && (uZ.has(sJ.cosmeticPack) || uZ.set(sJ.cosmeticPack, []), uZ.get(sJ.cosmeticPack).push([eJ, sJ])))
      }
      const OZ = Array.from(uZ.keys()),
        KZ = bZ ? sZ(FJ, QJ, LZ) : [],
        [lZ, NZ] = (0, eJ.useState)(!1);
      return !lZ && (KZ.length > 0 || null !== XJ) && NZ(!0), (0, rJ.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === jJ || "nameColour" === jJ) && !(0, RJ.e)(EZ) && (0, rJ.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, rJ.jsx)(OJ.e, {
            name: "bolt"
          }), AJ((0, bJ.w)(Date.now()).unlockWithKey), bZ && (0, rJ.jsx)(LJ.o, {
            onClick: () => {
              UJ()
            },
            children: AJ("general:getItNow")
          })]
        }), (0, rJ.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === FJ && (0, rJ.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, rJ.jsx)(mJ, {
              wornOutfit: (0, qJ.i)(xZ.current),
              onApply: JJ => {
                wZ(JJ, {
                  undoable: !0
                })
              },
              onOverwrite: (JJ, ZJ) => {
                eZ({
                  kind: "slot",
                  slot: JJ,
                  outfit: ZJ
                })
              },
              onDelete: JJ => {
                eZ((ZJ => "slot" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.kind) && ZJ.slot === JJ ? null : ZJ))
              }
            }), OZ.map((JJ => {
              const ZJ = uZ.get(JJ);
              return (0, rJ.jsx)(RZ, {
                pack: JJ,
                ownedPacks: LZ,
                showStoreLink: !kJ.l.includes(JJ) && ZJ.some((JJ => {
                  let [, {
                    cosmetics: ZJ
                  }] = JJ;
                  return ZZ(ZJ, LZ)
                })),
                children: (0, rJ.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: ZJ.map((JJ => {
                    let [ZJ, {
                      cosmetics: cJ
                    }] = JJ;
                    const eJ = ZZ(cJ, LZ),
                      sJ = !eJ && function(JJ, ZJ) {
                        return Object.entries(ZJ).some((ZJ => {
                          let [cJ, eJ] = ZJ;
                          return iZ(JJ, cJ, eJ)
                        }))
                      }(AZ, cJ),
                      nJ = eJ || sJ,
                      WJ = (0, qJ.d)(cJ, QJ),
                      PJ = !WJ && (0, qJ.d)(cJ, xZ.current);
                    return (0, rJ.jsx)(hZ, {
                      locked: sJ,
                      children: (0, rJ.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: iJ()("CharacterPresetCard", {
                          CharacterPresetCardActive: PJ,
                          CharacterPresetCardTryingOn: WJ
                        }),
                        onClick: () => {
                          nJ ? function(JJ) {
                            (0, qJ.d)(JJ, QJ) ? MJ({}): MJ({
                              ...JJ
                            })
                          }(cJ) : wZ(cJ, {
                            undoable: !0
                          })
                        },
                        children: [(0, rJ.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,uJ.j)(ZJ)})`
                          }
                        }), nJ && (0, rJ.jsx)(OJ.e, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, ZJ)
                  }))
                })
              }, JJ)
            }))]
          }), "emote" === FJ && (0, rJ.jsx)(CZ, {
            equippedEmoteIds: (0, pJ.h)(xZ.current.emote),
            ownedPacks: LZ,
            canBuy: bZ,
            onUpdateLoadout: JJ => {
              const ZJ = (0, pJ.j)(JJ);
              var cJ;
              xZ.current = {
                ...xZ.current,
                emote: ZJ
              }, HJ.setPlayerCosmetics("emote", ZJ), vJ(), cJ = ZJ, pZ.current = cJ, null !== gZ.current && clearTimeout(gZ.current), gZ.current = setTimeout(qZ, 350)
            },
            onEmoteSelected: WZ,
            onEquipPreviewSkin: () => {
              ! function(JJ, ZJ) {
                for (const cJ of hJ.p)(0, gJ.g)(cJ) && JJ(cJ, "skin" === cJ ? "skin_preview" : `${cJ}_none`, !1);
                ZJ()
              }(jZ, vJ)
            }
          }), "characters" !== FJ && "emote" !== FJ && (0, rJ.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, YZ.map((JJ => {
              const ZJ = kZ.get(JJ);
              return (0, rJ.jsx)(RZ, {
                pack: JJ,
                ownedPacks: LZ,
                children: ZJ.map((ZJ => {
                  var cJ;
                  let {
                    groupName: eJ,
                    cosmetics: sJ,
                    showSwatch: nJ
                  } = ZJ;
                  const WJ = eJ ? null === (cJ = kJ.d[JJ].colourGroups) || void 0 === cJ ? void 0 : cJ[eJ] : void 0,
                    PJ = `${JJ}_${jJ}_${eJ}`;
                  return (0, rJ.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [nJ && WJ && (0, rJ.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...WJ.colours.map(((JJ, ZJ) => ({
                        color: JJ,
                        index: ZJ
                      })))].sort(((JJ, ZJ) => JJ.color.order - ZJ.color.order)).map((ZJ => {
                        var cJ;
                        let {
                          color: sJ,
                          index: nJ
                        } = ZJ;
                        return (0, rJ.jsx)("div", {
                          className: iJ()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (cJ = yJ[PJ]) && void 0 !== cJ ? cJ : (0, kJ.i)(WJ.colours)) === nJ
                          }),
                          style: {
                            backgroundColor: `rgb(${sJ.rbg.join(",")})`
                          },
                          onClick: () => {
                            var ZJ;
                            DJ((JJ => ({
                              ...JJ,
                              [PJ]: nJ
                            })));
                            const cJ = QJ[jJ],
                              sJ = cJ ? (0, tJ.k)(jJ, cJ) : null,
                              WJ = (null === sJ || void 0 === sJ ? void 0 : sJ.cosmeticPack) === JJ,
                              xJ = WJ ? cJ : xZ.current[jJ],
                              FJ = WJ ? sJ : (0, tJ.k)(jJ, xJ);
                            if ((null === FJ || void 0 === FJ ? void 0 : FJ.cosmeticPack) !== JJ) return;
                            if ((null !== (ZJ = null === FJ || void 0 === FJ ? void 0 : FJ.colourGroup) && void 0 !== ZJ ? ZJ : null) !== eJ) return;
                            const iJ = (0, tJ.i)(xJ);
                            if (iJ) {
                              const JJ = `${jJ}_${iJ[0]}_${nJ}`;
                              JZ(jJ, JJ, LZ) || iZ(AZ, jJ, JJ) ? MJ((ZJ => ({
                                ...ZJ,
                                [jJ]: JJ
                              }))) : (WJ && IZ(jJ), jZ(jJ, JJ, !0))
                            }
                          }
                        }, sJ.rbg.join())
                      }))
                    }), sJ.map((JJ => {
                      const ZJ = JJ === xZ.current[jJ],
                        cJ = QJ[jJ] === JJ,
                        eJ = JZ(jJ, JJ, LZ),
                        sJ = !eJ && iZ(AZ, jJ, JJ),
                        nJ = eJ || sJ,
                        WJ = nJ || ZJ ? [] : function(JJ, ZJ, cJ) {
                          if ("cape" === JJ) {
                            const {
                              needsSuperRankPerks: JJ,
                              rank: eJ
                            } = SJ.h[ZJ];
                            return [...JJ && !(0, RJ.e)(cJ) ? [RJ.u.rank] : [], ...void 0 === eJ || cJ.includes(eJ) ? [] : [eJ]]
                          }
                          return "nameColour" !== JJ || (0, fJ.fe)(cJ, ZJ) ? [] : [RJ.u.rank]
                        }(jJ, JJ, EZ),
                        PJ = 0 === WJ.length;
                      return (0, rJ.jsx)(hZ, {
                        locked: sJ,
                        children: (0, rJ.jsxs)("div", {
                          "data-pad-focusable": !0,
                          className: iJ()("CharCustomPartWrapper", {
                            SelectedCharCustomPartWrapper: ZJ && !cJ,
                            TryingOnCharCustomPartWrapper: cJ,
                            DisabledCharCustomPartWrapper: !PJ,
                            CharCustomPartWrapperProfileEffect: "profileEffect" === jJ
                          }),
                          onClick: () => {
                            if (!PJ) return ZJ = {
                              xs: jJ,
                              Fs: JJ,
                              missingRanks: WJ,
                              playerRanks: EZ,
                              canBuy: bZ
                            }, void BJ.NotificationProvider.showCustomPopup({
                              body: JJ => (0, rJ.jsx)(TJ, {
                                ...ZJ,
                                closePopup: JJ
                              }),
                              disableExitButton: !0
                            });
                            var ZJ;
                            if (nJ) MJ((ZJ => {
                              if (ZJ[jJ] === JJ) {
                                const JJ = {
                                  ...ZJ
                                };
                                return delete JJ[jJ], JJ
                              }
                              return {
                                ...ZJ,
                                [jJ]: JJ
                              }
                            }));
                            else {
                              var cJ;
                              if (QJ[jJ] && IZ(jJ), JJ === xZ.current[jJ]) return;
                              null !== (cJ = SZ.current) && void 0 !== cJ && cJ.isReady() && jZ(jJ, JJ, !0)
                            }
                          },
                          children: ["profileEffect" === jJ ? (0, rJ.jsx)(YJ.d, {
                            profileEffect: JJ,
                            name: HJ.getPlayerName(),
                            cosmetics: HJ.getPlayerCosmetics()
                          }) : (0, rJ.jsx)(NJ.c, {
                            xs: jJ,
                            Fs: JJ
                          }), nJ && (0, rJ.jsx)(OJ.e, {
                            name: "lock",
                            className: "LockedCosmeticIcon"
                          })]
                        })
                      }, JJ)
                    }))]
                  }, null !== eJ && void 0 !== eJ ? eJ : "ungrouped")
                }))
              }, JJ)
            }))]
          }), (0, rJ.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, rJ.jsx)(GJ.CharacterPreview, {
              ref: SZ,
              forcedCosmetics: QJ,
              LP: nZ.id,
              emotePlaySeq: nZ.seq,
              nametag: vZ,
              onReady: () => {
                for (const JJ of hJ.p) jZ(JJ, xZ.current[JJ], !1)
              },
              onDrawn: JJ => {
                var ZJ, cJ;
                const eJ = null === (ZJ = SZ.current) || void 0 === ZJ || null === (cJ = ZJ.getDevTools()) || void 0 === cJ ? void 0 : cJ.canvas(),
                  sJ = (JJ, ZJ) => 0 === Object.keys(lJ.current).length && JSON.stringify(HJ.getPlayerCosmetics()) === JJ && tZ.current.seq === ZJ.seq && null === tZ.current.id,
                  PJ = JSON.stringify(HJ.getPlayerCosmetics()),
                  xJ = tZ.current;
                if (!nJ.n || !JJ || void 0 === eJ || !sJ(PJ, xJ)) return;
                const FJ = (0, WJ.g)(HJ),
                  iJ = SZ.current;
                iJ.setNametagShown(!1), (0, WJ.c)(eJ, FJ, (() => sJ(PJ, xJ))).catch((JJ => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", JJ)
                })).finally((() => {
                  iJ.setNametagShown(!0)
                }))
              }
            }), lZ && (0, rJ.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [KZ.length > 0 && (0, rJ.jsx)(PZ, {
                gets: KZ
              }), XJ && (0, rJ.jsxs)(LJ.e, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === XJ.kind ? wZ(XJ.outfit, {
                    undoable: !1
                  }) : (VJ.save(XJ.slot, XJ.outfit), eZ(null))
                },
                children: [(0, rJ.jsx)(OJ.e, {
                  name: "rotate-left"
                }), AJ("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  45428: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      CharacterPreview: () => RJ
    });
    var eJ = cJ(45),
      sJ = cJ(3940),
      nJ = cJ(1266),
      WJ = cJ(3696),
      PJ = cJ(35509),
      xJ = cJ(4940),
      FJ = cJ(1317);
    let iJ = null;
    const hJ = [],
      SJ = .6 * Math.PI,
      RJ = (0, eJ.memo)((0, eJ.forwardRef)((function(JJ, ZJ) {
        let {
          onReady: cJ,
          onDrawn: RJ,
          onSetupFailed: CJ,
          owner: tJ = "other",
          framing: gJ = "player",
          forcedCosmetics: pJ,
          LP: qJ,
          emotePlaySeq: jJ,
          turntableFromYaw: IJ = null,
          nametag: wJ
        } = JJ;
        const LJ = (0, eJ.useRef)(null),
          {
            width: AJ,
            height: bJ
          } = (0, sJ.b)(LJ),
          EJ = (0, eJ.useRef)({
            width: AJ,
            height: bJ
          });
        EJ.current = {
          width: AJ,
          height: bJ
        };
        const HJ = (0, eJ.useRef)(null),
          aJ = (0, eJ.useRef)({}),
          vJ = (0, eJ.useRef)({}),
          [zJ, QJ] = (0, eJ.useState)(!1),
          VJ = (0, eJ.useRef)(cJ);
        VJ.current = cJ;
        const GJ = (0, eJ.useRef)(RJ);
        GJ.current = RJ;
        const kJ = (0, eJ.useRef)(CJ);
        kJ.current = CJ;
        const dJ = (0, eJ.useRef)(null),
          MJ = (0, eJ.useRef)(!1),
          YJ = (0, eJ.useRef)(wJ);
        YJ.current = wJ;
        const uJ = (0, eJ.useRef)(!0),
          OJ = (0, eJ.useRef)(!1),
          KJ = (0, eJ.useCallback)((() => {
            const JJ = HJ.current;
            if (!JJ || !GJ.current || MJ.current || !OJ.current) return;
            const ZJ = {};
            dJ.current = ZJ, queueMicrotask((() => {
              if (dJ.current !== ZJ) return;
              const cJ = Promise.all(nJ.p.map((ZJ => JJ.untilDrawn(ZJ)))).then((() => !0), (JJ => (console.error("Failed to draw the character preview", JJ), !1))),
                eJ = new Promise((JJ => {
                  setTimeout((() => {
                    JJ(!1)
                  }), 1e4)
                }));
              Promise.race([cJ, eJ]).then((cJ => {
                const eJ = GJ.current;
                HJ.current === JJ && dJ.current === ZJ && !MJ.current && eJ && (MJ.current = !0, eJ(cJ))
              }))
            }))
          }), []);
        return (0, eJ.useImperativeHandle)(ZJ, (() => {
          const JJ = (JJ, ZJ) => {
            var cJ;
            (aJ.current[JJ] = ZJ, null !== pJ && void 0 !== pJ && pJ[JJ]) || (null === (cJ = HJ.current) || void 0 === cJ || cJ.setCosmetic(JJ, ZJ), KJ())
          };
          return {
            updateCosmetic: JJ,
            setAllCosmetics(ZJ) {
              for (const eJ of nJ.p) {
                var cJ;
                JJ(eJ, null !== (cJ = ZJ[eJ]) && void 0 !== cJ ? cJ : (0, WJ.b)(eJ))
              }
            },
            isReady() {
              var JJ, ZJ;
              return null !== (JJ = null === (ZJ = HJ.current) || void 0 === ZJ ? void 0 : ZJ.isReady()) && void 0 !== JJ && JJ
            },
            resetCamera() {
              var JJ;
              null === (JJ = HJ.current) || void 0 === JJ || JJ.resetCamera()
            },
            setOrbit(JJ) {
              var ZJ;
              null === (ZJ = HJ.current) || void 0 === ZJ || ZJ.setOrbit(JJ)
            },
            turnCamera(JJ) {
              var ZJ;
              const cJ = PJ.b[gJ];
              null === (ZJ = HJ.current) || void 0 === ZJ || ZJ.setOrbit({
                ...cJ,
                yaw: cJ.yaw + JJ
              })
            },
            async ensureReadyForCapture(JJ) {
              var ZJ;
              await (null === (ZJ = HJ.current) || void 0 === ZJ ? void 0 : ZJ.untilDrawn(JJ))
            },
            getDevTools() {
              var JJ;
              return null !== (JJ = HJ.current) && void 0 !== JJ && JJ.isReady() ? HJ.current.dev : null
            },
            setNametagShown(JJ) {
              var ZJ, cJ;
              uJ.current = JJ, null === (ZJ = HJ.current) || void 0 === ZJ || ZJ.setNametag(JJ && null !== (cJ = YJ.current) && void 0 !== cJ ? cJ : null)
            }
          }
        }), [pJ, gJ, KJ]), (0, eJ.useEffect)((() => {
          const JJ = xJ.c.register(tJ);
          let ZJ = !0;
          const cJ = JJ => {
            const cJ = HJ.current,
              eJ = PJ.f.openCharacter(LJ.current, gJ);
            if (HJ.current = eJ, iJ = eJ, cJ) {
              cJ.close();
              const {
                width: JJ,
                height: ZJ
              } = EJ.current;
              JJ > 0 && ZJ > 0 && eJ.resize(JJ, ZJ)
            }
            vJ.current = {}, QJ(!1), eJ.ready.then((() => {
              if (ZJ && HJ.current === eJ)
                if (QJ(!0), JJ) {
                  eJ.resetCamera();
                  for (const JJ of nJ.p) {
                    var cJ;
                    eJ.setCosmetic(JJ, null !== (cJ = aJ.current[JJ]) && void 0 !== cJ ? cJ : (0, WJ.b)(JJ))
                  }
                } else VJ.current()
            })).catch((JJ => {
              var cJ;
              (console.error("Failed to set up the character preview", JJ), ZJ && HJ.current === eJ) && (null === (cJ = kJ.current) || void 0 === cJ || cJ.call(kJ))
            }))
          };
          cJ(!1);
          const eJ = {
            reopen: () => {
              cJ(!0)
            }
          };
          return hJ.push(eJ), () => {
            ZJ = !1, JJ();
            const cJ = HJ.current;
            iJ === cJ && (cJ.resetCamera(), iJ = null), cJ.close(), HJ.current = null;
            const sJ = hJ.indexOf(eJ);
            if (hJ.splice(sJ, 1), sJ === hJ.length && sJ > 0) {
              const JJ = hJ[sJ - 1];
              queueMicrotask((() => {
                hJ.at(-1) === JJ && null === iJ && PJ.f.sharesCharacter() && JJ.reopen()
              }))
            }
          }
        }), []), (0, eJ.useEffect)((() => {
          AJ <= 0 || bJ <= 0 || HJ.current.resize(AJ, bJ)
        }), [AJ, bJ]), (0, eJ.useEffect)((() => {
          if (!zJ) return;
          const JJ = vJ.current;
          for (const ZJ of nJ.p) {
            const cJ = null === pJ || void 0 === pJ ? void 0 : pJ[ZJ],
              eJ = JJ[ZJ];
            cJ && cJ !== eJ ? HJ.current.setCosmetic(ZJ, cJ) : !cJ && eJ && aJ.current[ZJ] && HJ.current.setCosmetic(ZJ, aJ.current[ZJ])
          }
          vJ.current = {
            ...pJ
          }, OJ.current = !0, KJ()
        }), [pJ, zJ, KJ]), (0, eJ.useEffect)((() => {
          zJ && HJ.current.playEmote(null !== qJ && void 0 !== qJ ? qJ : null)
        }), [qJ, jJ, zJ]), (0, eJ.useEffect)((() => {
          zJ && uJ.current && HJ.current.setNametag(null !== wJ && void 0 !== wJ ? wJ : null)
        }), [wJ, zJ]), (0, eJ.useEffect)((() => {
          if (!zJ || null === IJ) return;
          const JJ = HJ.current,
            {
              pitch: ZJ,
              radius: cJ
            } = PJ.b[gJ];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return JJ.setOrbit({
            yaw: IJ + SJ,
            pitch: ZJ,
            radius: cJ
          }), () => {
            iJ === JJ && JJ.resetCamera()
          };
          const eJ = performance.now();
          let sJ = 0;
          const nJ = WJ => {
            HJ.current === JJ && (JJ.setOrbit({
              yaw: IJ + (WJ - eJ) / 6e3 * 2 * Math.PI,
              pitch: ZJ,
              radius: cJ
            }), sJ = requestAnimationFrame(nJ))
          };
          return sJ = requestAnimationFrame(nJ), () => {
            cancelAnimationFrame(sJ), iJ === JJ && JJ.resetCamera()
          }
        }), [zJ, IJ]), (0, FJ.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: LJ
        })
      })))
  },
  37866: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(2085),
      sJ = cJ(1591);
    const nJ = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(JJ, ZJ) {
        JJ !== this.userContext && this.sendHeld(), this.userContext = JJ;
        for (const [eJ, sJ] of ZJ) this.pending.set(eJ, sJ);
        if (null !== this.timer) return;
        const cJ = this.lastSentAt + 1100 - Date.now();
        cJ <= 0 ? this.send(JJ) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), cJ), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(JJ) {
        const ZJ = Array.from(this.pending, (JJ => {
          let [ZJ, cJ] = JJ;
          return {
            xs: ZJ,
            Fs: cJ
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), sJ.b.updateCosmetics(JJ, ZJ).catch((JJ => {
          console.error("Failed to update cosmetics", JJ)
        }))
      }
    };

    function WJ(JJ, ZJ) {
      for (const [cJ, eJ] of ZJ) JJ.setPlayerCosmetics(cJ, eJ);
      if (null === eJ.gameBridge.latest("connectedGame").websocketUrl) nJ.save(JJ, ZJ);
      else
        for (const [cJ, sJ] of ZJ) eJ.gameBridge.send("updateMyCosmetic", {
          xs: cJ,
          Fs: sJ
        })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);