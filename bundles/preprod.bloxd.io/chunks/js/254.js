export const id = 254;
export const ids = [254, 645];
export const modules = {
  55996: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CharacterCustomisationUI: () => gR
    });
    var WI = sI(73),
      QI = sI(3453),
      TI = sI(5438),
      eI = sI(5420),
      gI = sI(1388),
      MI = sI(1394),
      OI = sI(1368),
      lI = sI.n(OI),
      AI = sI(1511),
      cI = sI(724),
      zI = sI(709),
      JI = sI(1468),
      qI = sI(3506),
      XI = sI(1976),
      wI = sI(4055),
      EI = sI(36719),
      kI = sI(3515),
      bI = sI(5010),
      xI = sI(2488),
      SI = sI(1829),
      HI = sI(3464),
      pI = sI(3711),
      vI = sI(30),
      KI = sI(4124),
      rI = sI(1895),
      dI = sI(2362);
    class jI {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(II) {
        null !== II && II !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = II)
      }
      isFor(II) {
        return null === this.accountId || this.accountId === II
      }
      overlay(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return II.map(((II, sI) => {
          var WI, QI;
          return null !== (WI = null !== (QI = this.slots.get(sI)) && void 0 !== QI ? QI : RI.get(sI)) && void 0 !== WI ? WI : II
        }))
      }
    }
    class nI extends KI.d {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new jI;
        super("saved outfits", (async RI => {
          const sI = II.isFor(RI.whamm),
            WI = new Map(II.slots),
            QI = await rI.c.getSavedOutfits(RI);
          return sI ? II.overlay(QI, WI) : QI
        })), this.unsaved = II, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(II, RI) {
        var sI, WI;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(II)) || this.unsaved.before.set(II, null !== (sI = null === (WI = this.getState().data) || void 0 === WI ? void 0 : WI[II]) && void 0 !== sI ? sI : {});
        this.unsaved.slots.set(II, RI), this.update((sI => sI.map(((sI, WI) => WI === II ? RI : sI)))), this.sending || this.sendUnsaved()
      }
      clear(II) {
        this.save(II, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let II = !1;
        for (; this.unsaved.slots.size > 0;) {
          const sI = new Map(this.unsaved.slots);
          let WI = this.getState().accountId;
          try {
            const II = await MI.userContextManager.getCurrentUserContext();
            if (WI = II.whamm, this.unsaved.moveTo(II.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: RI,
              data: QI
            } = this.getState();
            let TI = QI;
            RI === II.whamm && null !== TI || (TI = this.unsaved.overlay(await rI.c.getSavedOutfits(II)), this.refresh()), await rI.c.setSavedOutfits(II, TI), this.unsaved.isFor(II.whamm) && TI.forEach(((II, RI) => {
              const WI = this.unsaved.slots.get(RI);
              void 0 === WI || WI === sI.get(RI) ? this.unsaved.before.delete(RI) : this.unsaved.before.set(RI, II)
            }))
          } catch (RI) {
            if (console.error("Failed to save outfits", RI), this.getState().accountId === WI && [...this.unsaved.slots].every((II => {
                let [RI, WI] = II;
                return sI.get(RI) === WI
              }))) {
              const RI = [...sI.values()].every(EI.i);
              dI.d.showMessage({
                translationKey: RI ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const WI = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((II => II.map(((II, RI) => {
                var sI;
                return null !== (sI = WI.get(RI)) && void 0 !== sI ? sI : II
              })))), II = !0
            }
          }
          for (const [II, RI] of sI) this.unsaved.slots.get(II) === RI && this.unsaved.slots.delete(II)
        }
        this.sending = !1, II && this.refresh()
      }
    }
    const ZI = new nI;
    var LI = sI(56e3),
      CI = sI(1969),
      FI = sI(3503),
      iI = sI(4788),
      mI = sI(5004),
      VI = sI(3467),
      DI = sI(1747);
    sI(36667), sI(5018);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    sI(5660);
    var BI = sI(2528),
      tI = sI(4395),
      fI = sI(5029),
      YI = sI(1714),
      UI = sI(3742),
      GI = sI(1703),
      uI = sI(1575);

    function NI(II) {
      let {
        wornOutfit: RI,
        onApply: sI,
        onOverwrite: QI,
        onDelete: TI
      } = II;
      const {
        t: eI
      } = (0, JI.H)(), {
        accountId: MI,
        data: OI
      } = (0, KI.j)(ZI, !1), {
        userContext: AI
      } = (0, gI.b)();

      function cI(II) {
        var sI;
        return (0, EI.c)(null !== (sI = ZI.getState().data) && void 0 !== sI ? sI : [], RI, II) ? (dI.d.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (ZI.save(II, RI), !0)
      }
      return (0, WI.useEffect)((() => {
        ZI.ensureLoaded()
      }), []), null === OI || MI !== AI.whamm ? null : (0, uI.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, uI.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, uI.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: eI("homePage:myOutfits")
          })
        }), (0, uI.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: OI.map(((II, WI) => {
            const gI = (0, EI.i)(II);
            return (0, uI.jsxs)("div", {
              className: lI()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !gI
              }),
              children: [(0, uI.jsxs)("div", {
                ...(0, SI._)(),
                role: gI ? "button" : "link",
                "data-pad-focusable": !0,
                className: lI()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: gI,
                  CharacterPresetCardActive: !gI && (0, EI.d)(II, RI)
                }),
                onClick: () => {
                  gI ? cI(WI) : sI(II)
                },
                children: [gI && (0, uI.jsxs)(uI.Fragment, {
                  children: [(0, uI.jsx)(DI.b, {
                    name: "plus"
                  }), eI("homePage:saveOutfit")]
                }), !gI && (0, uI.jsxs)(uI.Fragment, {
                  children: [(0, uI.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, uI.jsx)(UI.d, {
                      cosmetics: II
                    })
                  }), (0, uI.jsx)(SI.V, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, EI.d)(RI, II) || cI(WI) && QI(WI, II)
                    },
                    children: eI("general:save")
                  })]
                })]
              }), !gI && (0, uI.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": eI("general:delete"),
                title: eI("general:delete"),
                onClick: () => {
                  !async function(II, RI) {
                    const sI = await GI.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: WI,
                        data: QI
                      } = ZI.getState();
                    !0 === sI && WI === MI && null !== QI && (0, EI.h)(QI[II], RI) && (ZI.clear(II), TI(II))
                  }(WI, II)
                },
                children: (0, uI.jsx)(DI.b, {
                  name: "trash-can"
                })
              })]
            }, WI)
          }))
        })]
      })
    }
    var aI = sI(421),
      oI = sI(1710);

    function PI() {
      (0, HI.t)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function yI(II) {
      let {
        vI: RI,
        KI: sI,
        missingRanks: WI,
        playerRanks: QI,
        canBuy: TI,
        closePopup: eI
      } = II;
      const {
        t: gI
      } = (0, JI.H)(), MI = (0, pI.p)(Date.now()), OI = zI.j.find((II => QI.includes(II.rank))), lI = gI((void 0 === OI ? MI : (0, pI.k)(OI.id)).nameKey), {
        title: AI,
        subtitle: qI,
        textOpts: XI,
        soldRankUnlocks: wI
      } = function(II, RI, sI, WI) {
        const QI = II.find((II => !(0, zI.e)(zI.j, II)));
        if (void 0 === QI) return {
          title: sI.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === QI) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: WI
            }
          },
          soldRankUnlocks: !1
        };
        const TI = {
          rank: cI.h[QI].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: RI.some(cI.p) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: TI,
            subtitle: {
              ...TI,
              tierRank: WI
            }
          },
          soldRankUnlocks: !1
        }
      }(WI, QI, MI, lI), EI = TI && wI;
      return (0, uI.jsx)(oI.k, {
        className: "RankLockedCosmeticPopup",
        title: AI,
        subtitle: qI,
        textOpts: XI,
        confirm: EI ? {
          text: "general:getItNow",
          onClick: () => {
            eI(), PI()
          }
        } : {
          text: "general:ok",
          onClick: eI
        },
        cancel: EI ? {
          text: "general:cancel",
          onClick: eI
        } : void 0,
        children: (0, uI.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, uI.jsx)(fI.e, {
            vI: RI,
            KI: sI
          })
        })
      })
    }
    var hI = sI(36710),
      IR = sI(36714),
      RR = sI(3579);
    const sR = {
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

    function WR(II) {
      let {
        gets: RI
      } = II;
      const {
        t: sI
      } = (0, JI.H)();
      return (0, uI.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: RI.map((II => {
          let {
            kind: RI,
            pack: WI
          } = II;
          return (0, uI.jsxs)(SI.s, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, iI.j)(WI, "triedOnGet")
            },
            children: [(0, uI.jsx)(DI.b, {
              name: "store"
            }), "characters" === RI ? sI("homePage:getPack", {
              name: (0, RR.h)(WI)
            }) : sI(sR[RI])]
          }, RI + WI)
        }))
      })
    }
    var QR = sI(36725);

    function TR(II) {
      let {
        pack: RI,
        ownedPacks: sI,
        showStoreLink: WI = !1,
        children: QI
      } = II;
      const {
        t: TI
      } = (0, JI.H)(), eI = CI.e[RI].purchasable && !sI.includes(RI) && CI.q.includes(RI), gI = iI.k[RI];
      return (0, uI.jsxs)("div", {
        className: lI()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: eI
        }),
        children: [gI && (0, uI.jsx)(gI, {}), (0, uI.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, uI.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, RR.h)(RI)
          }), (eI || WI) && (0, uI.jsxs)(SI.K, {
            onClick: () => {
              eI ? (0, iI.j)(RI) : (0, HI.t)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, uI.jsx)(DI.b, {
              name: "store"
            }), " ", TI("general:viewInShop")]
          })]
        }), eI && "bee" === RI && (0, uI.jsx)(iI.d, {}), QI]
      })
    }

    function eR(II) {
      let {
        equippedEmoteIds: RI,
        ownedPacks: sI,
        canBuy: WI,
        onUpdateLoadout: QI,
        onEmoteSelected: TI,
        onEquipPreviewSkin: eI
      } = II;
      const {
        t: gI
      } = (0, JI.H)(), MI = new Set(RI), OI = new Map, cI = Object.keys(qI.f.emote).sort(((II, RI) => {
        var sI, WI, QI, TI;
        return (null !== (sI = null === (WI = (0, qI.m)("emote", II)) || void 0 === WI ? void 0 : WI.clientIdx) && void 0 !== sI ? sI : 0) - (null !== (QI = null === (TI = (0, qI.m)("emote", RI)) || void 0 === TI ? void 0 : TI.clientIdx) && void 0 !== QI ? QI : 0)
      })).filter((II => {
        const RI = (0, qI.n)("emote", II),
          QI = (0, FI.z)("emote", II, sI);
        return !(RI.purchasable && !QI && !WI) && (RI.clientSelectable || QI)
      }));
      for (const lI of cI) {
        const II = (0, qI.m)("emote", lI).cosmeticPack;
        OI.has(II) || OI.set(II, []), OI.get(II).push(lI)
      }
      const zI = Array.from(OI.keys());
      return (0, uI.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, uI.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, uI.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: gI("emotes:equippedCount", {
              count: RI.length,
              max: AI.j
            })
          }), (0, uI.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: gI("emotes:loadoutHint")
          })]
        }), zI.map((II => {
          const WI = OI.get(II);
          return (0, uI.jsx)(TR, {
            pack: II,
            ownedPacks: sI,
            children: (0, uI.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: WI.map((II => {
                var WI;
                const eI = RI.indexOf(II),
                  OI = -1 !== eI,
                  cI = RI.length >= AI.j,
                  zI = (0, IR.p)("emote", II, sI),
                  JI = zI || !OI && cI,
                  qI = (0, kI.h)(II);
                return (0, uI.jsxs)("div", {
                  className: lI()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: OI
                  }),
                  onClick: () => {
                    TI(II)
                  },
                  children: [(0, uI.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, uI.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,tI.g)("emote",II)})`
                      },
                      "aria-hidden": !0
                    }), (0, uI.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (WI = null === qI || void 0 === qI ? void 0 : qI.displayName) && void 0 !== WI ? WI : II
                    })]
                  }), (0, uI.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [OI && (0, uI.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: eI + 1
                    }), zI && (0, uI.jsx)(DI.b, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, uI.jsx)(YI.g, {
                      tooltipInner: (0, uI.jsx)(uI.Fragment, {
                        children: gI(OI ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, uI.jsx)("div", {
                        className: lI()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: JI,
                          EmoteCustomPartToggleEquipped: OI
                        }),
                        onClick: sI => {
                          sI.stopPropagation(), JI || function(II) {
                            MI.has(II) ? QI(RI.filter((RI => RI !== II))) : RI.length >= AI.j || QI([...RI, II])
                          }(II)
                        },
                        children: (0, uI.jsx)(DI.b, {
                          name: OI ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, II)
              }))
            })
          }, II)
        }))]
      })
    }
    const gR = (0, WI.memo)((function(II) {
      var RI, sI;
      let {
        selectedTab: OI
      } = II;
      const kI = "characters" === OI ? "skin" : OI,
        {
          t: HI
        } = (0, JI.H)(),
        {
          userContext: KI,
          isUserContextUpdating: rI
        } = (0, gI.b)(),
        dI = (0, QI.c)(),
        {
          gameState: jI
        } = (0, vI.n)(["gameState"]),
        [nI, iI] = (0, WI.useState)({}),
        tI = (0, WI.useRef)(nI);
      tI.current = nI;
      const [YI, UI] = (0, WI.useState)({}), [oI, RR] = (0, WI.useState)(null), {
        previewEmote: sR,
        triggerEmote: gR
      } = (0, bI.b)(), MR = (0, WI.useRef)(AI.s.reduce(((II, RI) => (II[RI] = (0, wI.c)(RI), II)), {})), OR = (0, WI.useRef)(!1), lR = (0, WI.useRef)(null), AR = (0, WI.useRef)(sR);
      AR.current = sR;
      const cR = (0, WI.useRef)(null),
        zR = (0, WI.useRef)(null);

      function JR() {
        null !== cR.current && (clearTimeout(cR.current), cR.current = null);
        const II = zR.current;
        null !== II && (zR.current = null, (0, hI.b)(KI, [
          ["emote", II]
        ]))
      }

      function qR(II, RI, sI) {
        var WI, QI, TI;
        MR.current = {
          ...MR.current,
          [II]: RI
        }, dI(), sI && ((0, hI.b)(KI, [
          [II, RI]
        ]), RR(null));
        const eI = (0, qI.m)(II, RI);
        if (null !== eI && void 0 !== eI && eI.colourGroup && null !== (WI = CI.e[eI.cosmeticPack].colourGroups) && void 0 !== WI && null !== (QI = WI[eI.colourGroup]) && void 0 !== QI && QI.showSwatchSelector) {
          const sI = (0, qI.i)(RI);
          sI && UI((RI => ({
            ...RI,
            [`${eI.cosmeticPack}_${II}_${eI.colourGroup}`]: parseInt(sI[1])
          })))
        }
        null !== (TI = lR.current) && void 0 !== TI && TI.isReady() && lR.current.updateCosmetic(II, RI)
      }

      function XR(II) {
        iI((RI => {
          const sI = {
            ...RI
          };
          return delete sI[II], sI
        }))
      }

      function wR(II, RI) {
        let {
          undoable: sI
        } = RI;
        Object.keys(nI).length > 0 && iI({});
        const WI = (0, IR.j)(II, MR.current, ER, ((II, RI) => (0, QR.f)(kR, II, RI)));
        sI ? WI.length > 0 && RR({
          kind: "worn",
          outfit: (0, EI.j)(MR.current)
        }) : RR(null);
        for (const [QI, TI] of WI) qR(QI, TI, !1);
        WI.length > 0 && (0, hI.b)(KI, WI)
      }(0, xI.b)("cosmeticsUpdated", (II => {
        let RI = !1;
        for (const {
            local: sI,
            vI: WI,
            KI: QI
          }
          of II) {
          if (!sI) return;
          RI = !0, OR.current || qR(WI, QI, !1), dI()
        }
        RI && (OR.current = !0)
      })), (0, WI.useEffect)((() => {
        if (!rI) {
          for (const [II, RI] of Object.entries(KI.getPlayerCosmetics())) qR(II, RI, !1);
          dI()
        }
      }), [rI]), (0, WI.useEffect)((() => () => {
        JR()
      }), []);
      const ER = KI.getOwnedCosmeticPacks(),
        kR = (0, QR.c)(KI.dailyDrop, ER),
        bR = (0, BI.usePurchasesAllowed)(),
        xR = KI.getPlayerRanks(),
        SR = KI === MI.NULL_USER_CONTEXT ? "" : KI.getPlayerName(),
        HR = null !== (RI = null !== (sI = nI.nameColour) && void 0 !== sI ? sI : KI.getPlayerCosmetics().nameColour) && void 0 !== RI ? RI : cI.c,
        pR = (0, WI.useMemo)((() => ({
          name: SR,
          ranks: xR,
          nameColour: HR
        })), [SR, xR, HR]),
        vR = Object.keys(qI.f[kI]).filter((II => {
          const RI = (0, qI.n)(kI, II),
            sI = (0, FI.z)(kI, II, ER);
          return !(RI.purchasable && !sI && !bR) && (RI.clientSelectable || sI)
        })).sort(((II, RI) => {
          var sI, WI, QI, TI;
          return (null !== (sI = null === (WI = (0, qI.m)(kI, II)) || void 0 === WI ? void 0 : WI.clientIdx) && void 0 !== sI ? sI : 0) - (null !== (QI = null === (TI = (0, qI.m)(kI, RI)) || void 0 === TI ? void 0 : TI.clientIdx) && void 0 !== QI ? QI : 0)
        })),
        KR = new Map;
      for (const WI of vR) {
        var rR;
        const II = null === (rR = (0, qI.m)(kI, WI)) || void 0 === rR ? void 0 : rR.cosmeticPack;
        KR.has(II) || KR.set(II, []), KR.get(II).push(WI)
      }
      const dR = function(II, RI) {
          const sI = new Set,
            WI = new Set;
          for (const [QI, TI] of Object.entries(qI.f[II])) {
            if (void 0 === TI.colourGroup) continue;
            const eI = `${TI.cosmeticPack}_${TI.colourGroup}`;
            ((0, IR.p)(II, QI, RI) ? WI : sI).add(eI)
          }
          return new Set([...sI].filter((II => WI.has(II))))
        }(kI, ER),
        jR = new Map;
      for (const [WI, QI] of KR) {
        const II = [],
          RI = new Map;
        for (const WI of QI) {
          var nR, ZR;
          const sI = null !== (nR = null === (ZR = (0, qI.m)(kI, WI)) || void 0 === ZR ? void 0 : ZR.colourGroup) && void 0 !== nR ? nR : null;
          RI.has(sI) || (RI.set(sI, []), II.push(sI)), RI.get(sI).push(WI)
        }
        const sI = II.map((II => {
          var sI;
          const QI = RI.get(II),
            TI = II ? null === (sI = CI.e[WI].colourGroups) || void 0 === sI ? void 0 : sI[II] : void 0,
            eI = !0 === (null === TI || void 0 === TI ? void 0 : TI.showSwatchSelector) && !dR.has(`${WI}_${II}`);
          if (eI && TI) {
            var gI;
            const RI = null !== (gI = YI[`${WI}_${kI}_${II}`]) && void 0 !== gI ? gI : (0, CI.l)(TI.colours);
            return {
              groupName: II,
              showSwatch: eI,
              cosmetics: QI.filter((II => {
                const sI = (0, qI.i)(II);
                return !sI || RI.toString() === sI[1].toString()
              }))
            }
          }
          return {
            groupName: II,
            cosmetics: QI,
            showSwatch: eI
          }
        }));
        jR.set(WI, sI)
      }
      const LR = Array.from(KR.keys()),
        CR = new Map;
      for (const [WI, QI] of Object.entries(XI.d)) {
        const II = CI.e[QI.cosmeticPack],
          RI = (0, FI.y)(QI.cosmetics, ER) || (0, IR.w)(QI.cosmetics, ER),
          sI = void 0 !== (0, IR.i)(WI);
        (II.clientSelectable || sI || RI) && ((!II.purchasable && !sI || RI || bR) && (CR.has(QI.cosmeticPack) || CR.set(QI.cosmeticPack, []), CR.get(QI.cosmeticPack).push([WI, QI])))
      }
      const FR = Array.from(CR.keys()),
        iR = bR ? (0, IR.l)(OI, nI, ER) : [],
        [mR, VR] = (0, WI.useState)(!1);

      function DR(II, RI) {
        const sI = RI === MR.current[II],
          WI = nI[II] === RI,
          QI = (0, IR.p)(II, RI, ER),
          TI = !QI && (0, QR.f)(kR, II, RI),
          eI = QI || TI,
          gI = eI || sI ? [] : function(II, RI, sI) {
            if ("cape" === II) {
              const {
                needsSuperRankPerks: II,
                rank: WI
              } = cI.e[RI];
              return [...II && !(0, zI.c)(sI) ? [zI.l.rank] : [], ...void 0 === WI || sI.includes(WI) ? [] : [WI]]
            }
            return "nameColour" !== II || (0, aI.le)(sI, RI) ? [] : [zI.l.rank]
          }(II, RI, xR),
          MI = 0 === gI.length;
        return (0, uI.jsx)(QR.b, {
          locked: TI,
          children: (0, uI.jsxs)("div", {
            "data-pad-focusable": !0,
            className: lI()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: sI && !WI,
              TryingOnCharCustomPartWrapper: WI,
              DisabledCharCustomPartWrapper: !MI,
              CharCustomPartWrapperProfileEffect: "profileEffect" === II
            }),
            onClick: () => {
              if (!MI) return sI = {
                vI: II,
                KI: RI,
                missingRanks: gI,
                playerRanks: xR,
                canBuy: bR
              }, void GI.NotificationProvider.showCustomPopup({
                body: II => (0, uI.jsx)(yI, {
                  ...sI,
                  closePopup: II
                }),
                disableExitButton: !0
              });
              var sI;
              if (eI) iI((sI => {
                if (sI[II] === RI) {
                  const RI = {
                    ...sI
                  };
                  return delete RI[II], RI
                }
                return {
                  ...sI,
                  [II]: RI
                }
              }));
              else {
                var WI;
                if (nI[II] && XR(II), RI === MR.current[II]) return;
                null !== (WI = lR.current) && void 0 !== WI && WI.isReady() && qR(II, RI, !0)
              }
            },
            children: ["profileEffect" === II ? (0, uI.jsx)(mI.b, {
              profileEffect: RI,
              name: KI.getPlayerName(),
              cosmetics: KI.getPlayerCosmetics()
            }) : (0, uI.jsx)(fI.e, {
              vI: II,
              KI: RI
            }), eI && (0, uI.jsx)(DI.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, RI)
      }
      return !mR && (iR.length > 0 || null !== oI) && VR(!0), (0, uI.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === kI || "nameColour" === kI) && !(0, zI.c)(xR) && (0, uI.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, uI.jsx)(pI.f, {}), HI((0, pI.p)(Date.now()).unlockWithKey), bR && (0, uI.jsx)(SI.s, {
            onClick: () => {
              PI()
            },
            children: HI("general:getItNow")
          })]
        }), (0, uI.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === OI && (0, uI.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, uI.jsx)(NI, {
              wornOutfit: (0, EI.j)(MR.current),
              onApply: II => {
                wR(II, {
                  undoable: !0
                })
              },
              onOverwrite: (II, RI) => {
                RR({
                  kind: "slot",
                  slot: II,
                  outfit: RI
                })
              },
              onDelete: II => {
                RR((RI => "slot" === (null === RI || void 0 === RI ? void 0 : RI.kind) && RI.slot === II ? null : RI))
              }
            }), FR.map((II => {
              const RI = CR.get(II);
              return (0, uI.jsxs)(TR, {
                pack: II,
                ownedPacks: ER,
                showStoreLink: !CI.p.includes(II) && RI.some((II => {
                  let [RI, {
                    cosmetics: sI
                  }] = II;
                  const WI = (0, IR.i)(RI);
                  return (0, IR.r)(sI, ER) && void 0 !== WI && (0, IR.t)(WI, ER)
                })),
                children: [(0, uI.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: RI.map((II => {
                    let [RI, {
                      cosmetics: sI
                    }] = II;
                    const WI = (0, IR.r)(sI, ER),
                      QI = !WI && (0, QR.h)(kR, sI),
                      TI = WI || QI,
                      eI = (0, EI.d)(sI, nI),
                      gI = !eI && (0, EI.d)(sI, MR.current);
                    return (0, uI.jsx)(QR.b, {
                      locked: QI,
                      children: (0, uI.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: lI()("CharacterPresetCard", {
                          CharacterPresetCardActive: gI,
                          CharacterPresetCardTryingOn: eI
                        }),
                        onClick: () => {
                          TI && !(0, IR.w)(sI, ER) ? function(II) {
                            (0, EI.d)(II, nI) ? iI({}): iI({
                              ...II
                            })
                          }(sI) : wR(sI, {
                            undoable: !0
                          })
                        },
                        children: [(0, uI.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,VI.e)(RI)})`
                          }
                        }), TI && (0, uI.jsx)(DI.b, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, RI)
                  }))
                }), RI.map((II => {
                  let [RI, {
                    cosmetics: sI
                  }] = II;
                  return (0, IR.w)(sI, ER) && (0, uI.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, IR.e)(sI).map((II => {
                      let [RI, sI] = II;
                      return DR(RI, sI)
                    }))
                  }, RI)
                }))]
              }, II)
            }))]
          }), "emote" === OI && (0, uI.jsx)(eR, {
            equippedEmoteIds: (0, wI.k)(MR.current.emote),
            ownedPacks: ER,
            canBuy: bR,
            onUpdateLoadout: II => {
              const RI = (0, wI.m)(II);
              var sI;
              MR.current = {
                ...MR.current,
                emote: RI
              }, KI.setPlayerCosmetics("emote", RI), dI(), sI = RI, zR.current = sI, null !== cR.current && clearTimeout(cR.current), cR.current = setTimeout(JR, 350)
            },
            onEmoteSelected: gR,
            onEquipPreviewSkin: () => {
              ! function(II, RI) {
                for (const sI of AI.s)(0, XI.g)(sI) && II(sI, "skin" === sI ? "skin_preview" : `${sI}_none`, !1);
                RI()
              }(qR, dI)
            }
          }), "characters" !== OI && "emote" !== OI && (0, uI.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, LR.map((II => {
              const RI = jR.get(II);
              return (0, uI.jsx)(TR, {
                pack: II,
                ownedPacks: ER,
                children: RI.map((RI => {
                  var sI;
                  let {
                    groupName: WI,
                    cosmetics: QI,
                    showSwatch: TI
                  } = RI;
                  const eI = WI ? null === (sI = CI.e[II].colourGroups) || void 0 === sI ? void 0 : sI[WI] : void 0,
                    gI = `${II}_${kI}_${WI}`;
                  return (0, uI.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [TI && eI && (0, uI.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...eI.colours.map(((II, RI) => ({
                        color: II,
                        index: RI
                      })))].sort(((II, RI) => II.color.order - RI.color.order)).map((RI => {
                        var sI;
                        let {
                          color: QI,
                          index: TI
                        } = RI;
                        return (0, uI.jsx)("div", {
                          className: lI()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (sI = YI[gI]) && void 0 !== sI ? sI : (0, CI.l)(eI.colours)) === TI
                          }),
                          style: {
                            backgroundColor: `rgb(${QI.rbg.join(",")})`
                          },
                          onClick: () => {
                            var RI;
                            UI((II => ({
                              ...II,
                              [gI]: TI
                            })));
                            const sI = nI[kI],
                              QI = sI ? (0, qI.m)(kI, sI) : null,
                              eI = (null === QI || void 0 === QI ? void 0 : QI.cosmeticPack) === II,
                              MI = eI ? sI : MR.current[kI],
                              OI = eI ? QI : (0, qI.m)(kI, MI);
                            if ((null === OI || void 0 === OI ? void 0 : OI.cosmeticPack) !== II) return;
                            if ((null !== (RI = null === OI || void 0 === OI ? void 0 : OI.colourGroup) && void 0 !== RI ? RI : null) !== WI) return;
                            const lI = (0, qI.i)(MI);
                            if (lI) {
                              const II = `${kI}_${lI[0]}_${TI}`;
                              (0, IR.p)(kI, II, ER) || (0, QR.f)(kR, kI, II) ? iI((RI => ({
                                ...RI,
                                [kI]: II
                              }))): (eI && XR(kI), qR(kI, II, !0))
                            }
                          }
                        }, QI.rbg.join())
                      }))
                    }), QI.map((II => DR(kI, II)))]
                  }, null !== WI && void 0 !== WI ? WI : "ungrouped")
                }))
              }, II)
            }))]
          }), (0, uI.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, uI.jsx)(LI.CharacterPreview, {
              ref: lR,
              forcedCosmetics: nI,
              rl: sR.id,
              emotePlaySeq: sR.seq,
              nametag: pR,
              onReady: () => {
                for (const II of AI.s) qR(II, MR.current[II], !1)
              },
              onDrawn: II => {
                var RI, sI;
                const WI = null === (RI = lR.current) || void 0 === RI || null === (sI = RI.getDevTools()) || void 0 === sI ? void 0 : sI.canvas(),
                  QI = (II, RI) => 0 === Object.keys(tI.current).length && JSON.stringify(KI.getPlayerCosmetics()) === II && AR.current.seq === RI.seq && null === AR.current.id,
                  gI = JSON.stringify(KI.getPlayerCosmetics()),
                  MI = AR.current;
                if (!TI.m || !II || void 0 === WI || !QI(gI, MI)) return;
                const OI = (0, eI.d)(KI),
                  lI = lR.current;
                lI.setNametagShown(!1), (0, eI.c)(WI, OI, (() => QI(gI, MI))).catch((II => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", II)
                })).finally((() => {
                  lI.setNametagShown(!0)
                }))
              }
            }), mR && (0, uI.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [iR.length > 0 && (0, uI.jsx)(WR, {
                gets: iR
              }), oI && (0, uI.jsxs)(SI.g, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === oI.kind ? wR(oI.outfit, {
                    undoable: !1
                  }) : (ZI.save(oI.slot, oI.outfit), RR(null))
                },
                children: [(0, uI.jsx)(DI.b, {
                  name: "rotate-left"
                }), HI("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  56e3: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CharacterPreview: () => XI
    });
    var WI = sI(73),
      QI = sI(4472),
      TI = sI(1511),
      eI = sI(4055),
      gI = sI(36667),
      MI = sI(4387),
      OI = sI(5038),
      lI = sI(1611),
      AI = sI(1575);

    function cI(II, RI, sI) {
      let {
        framing: WI,
        owner: QI
      } = sI;
      try {
        (0, lI.logClientErrorFromEveryPage)(RI, {
          site: "characterPreview",
          step: II,
          framing: WI,
          owner: QI,
          client: gI.i.client()
        })
      } catch (TI) {
        console.warn("Failed to log the character preview's failure", TI)
      }
    }
    let zI = null;
    const JI = [],
      qI = .6 * Math.PI,
      XI = (0, WI.memo)((0, WI.forwardRef)((function(II, RI) {
        let {
          onReady: sI,
          onDrawn: lI,
          onSetupFailed: XI,
          owner: wI = "other",
          framing: EI = "player",
          forcedCosmetics: kI,
          rl: bI,
          emotePlaySeq: xI,
          turntableFromYaw: SI = null,
          nametag: HI
        } = II;
        const pI = (0, WI.useRef)(null),
          {
            width: vI,
            height: KI
          } = (0, QI.b)(pI),
          rI = (0, WI.useRef)({
            width: vI,
            height: KI
          });
        rI.current = {
          width: vI,
          height: KI
        };
        const dI = (0, WI.useRef)(null),
          jI = (0, WI.useRef)({}),
          nI = (0, WI.useRef)({}),
          [ZI, LI] = (0, WI.useState)(!1),
          CI = (0, WI.useRef)(sI);
        CI.current = sI;
        const FI = (0, WI.useRef)(lI);
        FI.current = lI;
        const iI = (0, WI.useRef)(XI);
        iI.current = XI;
        const mI = (0, WI.useRef)(null),
          VI = (0, WI.useRef)(!1),
          DI = (0, WI.useRef)(HI);
        DI.current = HI;
        const BI = (0, WI.useRef)(!0),
          tI = (0, WI.useRef)(!1),
          fI = (0, WI.useRef)({
            framing: EI,
            owner: wI
          }),
          YI = (0, WI.useCallback)((() => {
            const II = dI.current;
            if (!II || !FI.current || VI.current || !tI.current) return;
            const RI = {};
            mI.current = RI, queueMicrotask((() => {
              if (mI.current !== RI) return;
              const sI = Promise.all(TI.s.map((RI => II.untilDrawn(RI)))).then((() => !0), (RI => (console.error("Failed to draw the character preview", RI), dI.current === II && II.isReady() && cI("draw", RI, fI.current), !1))),
                WI = new Promise((II => {
                  setTimeout((() => {
                    II(!1)
                  }), 1e4)
                }));
              Promise.race([sI, WI]).then((sI => {
                const WI = FI.current;
                dI.current === II && mI.current === RI && !VI.current && WI && (VI.current = !0, WI(sI))
              }))
            }))
          }), []);
        return (0, WI.useImperativeHandle)(RI, (() => {
          const II = (II, RI) => {
            var sI;
            (jI.current[II] = RI, null !== kI && void 0 !== kI && kI[II]) || (null === (sI = dI.current) || void 0 === sI || sI.setCosmetic(II, RI), YI())
          };
          return {
            updateCosmetic: II,
            setAllCosmetics(RI) {
              for (const WI of TI.s) {
                var sI;
                II(WI, null !== (sI = RI[WI]) && void 0 !== sI ? sI : (0, eI.c)(WI))
              }
            },
            isReady() {
              var II, RI;
              return null !== (II = null === (RI = dI.current) || void 0 === RI ? void 0 : RI.isReady()) && void 0 !== II && II
            },
            resetCamera() {
              var II;
              null === (II = dI.current) || void 0 === II || II.resetCamera()
            },
            setOrbit(II) {
              var RI;
              null === (RI = dI.current) || void 0 === RI || RI.setOrbit(II)
            },
            turnCamera(II) {
              var RI;
              const sI = gI.c[EI];
              null === (RI = dI.current) || void 0 === RI || RI.setOrbit({
                ...sI,
                yaw: sI.yaw + II
              })
            },
            async ensureReadyForCapture(II) {
              var RI;
              await (null === (RI = dI.current) || void 0 === RI ? void 0 : RI.untilDrawn(II))
            },
            getDevTools() {
              var II;
              return null !== (II = dI.current) && void 0 !== II && II.isReady() ? dI.current.dev : null
            },
            setNametagShown(II) {
              var RI, sI;
              BI.current = II, null === (RI = dI.current) || void 0 === RI || RI.setNametag(II && null !== (sI = DI.current) && void 0 !== sI ? sI : null)
            }
          }
        }), [kI, EI, YI]), (0, WI.useEffect)((() => {
          const II = MI.d.register(wI);
          let RI = !0;
          const sI = II => {
            const sI = dI.current,
              WI = gI.i.openCharacter(pI.current, EI);
            if (dI.current = WI, zI = WI, sI) {
              sI.close();
              const {
                width: II,
                height: RI
              } = rI.current;
              II > 0 && RI > 0 && WI.resize(II, RI)
            }
            nI.current = {}, LI(!1), WI.ready.then((() => {
              if (RI && dI.current === WI)
                if (LI(!0), II) {
                  WI.resetCamera();
                  for (const II of TI.s) {
                    var sI;
                    WI.setCosmetic(II, null !== (sI = jI.current[II]) && void 0 !== sI ? sI : (0, eI.c)(II))
                  }
                } else CI.current()
            })).catch((II => {
              var sI;
              (console.error("Failed to set up the character preview", II), RI && dI.current === WI) && (cI("setup", II, fI.current), null === (sI = iI.current) || void 0 === sI || sI.call(iI))
            }))
          };
          sI(!1);
          const WI = {
            reopen: () => {
              sI(!0)
            }
          };
          return JI.push(WI), () => {
            RI = !1, II();
            const sI = dI.current;
            zI === sI && (sI.resetCamera(), zI = null), sI.close(), dI.current = null;
            const QI = JI.indexOf(WI);
            if (JI.splice(QI, 1), QI === JI.length && QI > 0) {
              const II = JI[QI - 1];
              queueMicrotask((() => {
                JI.at(-1) === II && null === zI && gI.i.sharesCharacter() && II.reopen()
              }))
            }
          }
        }), []), (0, WI.useEffect)((() => {
          vI <= 0 || KI <= 0 || dI.current.resize(vI, KI)
        }), [vI, KI]), (0, WI.useEffect)((() => {
          if (!ZI) return;
          const II = nI.current;
          for (const RI of TI.s) {
            const sI = null === kI || void 0 === kI ? void 0 : kI[RI],
              WI = II[RI];
            sI && sI !== WI ? dI.current.setCosmetic(RI, sI) : !sI && WI && jI.current[RI] && dI.current.setCosmetic(RI, jI.current[RI])
          }
          nI.current = {
            ...kI
          }, tI.current = !0, YI()
        }), [kI, ZI, YI]), (0, WI.useEffect)((() => {
          ZI && dI.current.playEmote(null !== bI && void 0 !== bI ? bI : null)
        }), [bI, xI, ZI]), (0, WI.useEffect)((() => {
          ZI && BI.current && dI.current.setNametag(null !== HI && void 0 !== HI ? HI : null)
        }), [HI, ZI]), (0, WI.useEffect)((() => {
          if (!ZI || null === SI) return;
          const II = dI.current,
            {
              pitch: RI,
              radius: sI
            } = gI.c[EI];
          if ((0, OI.e)()) return II.setOrbit({
            yaw: SI + qI,
            pitch: RI,
            radius: sI
          }), () => {
            zI === II && II.resetCamera()
          };
          const WI = performance.now();
          let QI = 0;
          const TI = eI => {
            dI.current === II && (II.setOrbit({
              yaw: SI + (eI - WI) / 6e3 * 2 * Math.PI,
              pitch: RI,
              radius: sI
            }), QI = requestAnimationFrame(TI))
          };
          return QI = requestAnimationFrame(TI), () => {
            cancelAnimationFrame(QI), zI === II && II.resetCamera()
          }
        }), [ZI, SI]), (0, AI.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: pI
        })
      })))
  },
  36725: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      c: () => OI,
      f: () => lI,
      h: () => AI
    });
    var WI = sI(4045),
      QI = sI(4049),
      TI = sI(1714),
      eI = sI(1468),
      gI = sI(1388),
      MI = sI(1575);

    function OI(II, RI) {
      return null === II ? null : {
        collected: new Set(II.collected),
        ownedPacks: RI
      }
    }

    function lI(II, RI, sI) {
      return null !== II && !(0, WI.f)(QI.e, RI, sI, II.collected, II.ownedPacks)
    }

    function AI(II, RI) {
      return Object.entries(RI).some((RI => {
        let [sI, WI] = RI;
        return lI(II, sI, WI)
      }))
    }

    function cI(II) {
      let {
        locked: RI,
        children: sI
      } = II;
      return RI ? (0, MI.jsx)(zI, {
        children: sI
      }) : sI
    }

    function zI(II) {
      var RI;
      let {
        children: sI
      } = II;
      const {
        t: WI
      } = (0, eI.H)(), {
        userContext: QI
      } = (0, gI.b)(), OI = null !== (RI = QI.dailyDrop) && void 0 !== RI && RI.hidden ? WI("dailyDrop:lockedFromHidden") : WI("dailyDrop:lockedFrom");
      return (0, MI.jsx)(TI.g, {
        tooltipInner: (0, MI.jsx)(MI.Fragment, {
          children: OI
        }),
        children: sI
      })
    }
  },
  36710: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI
    });
    var WI = sI(2452),
      QI = sI(1895);
    const TI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(II, RI) {
        II !== this.userContext && this.sendHeld(), this.userContext = II;
        for (const [WI, QI] of RI) this.pending.set(WI, QI);
        if (null !== this.timer) return;
        const sI = this.lastSentAt + 1100 - Date.now();
        sI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), sI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const RI = Array.from(this.pending, (II => {
          let [RI, sI] = II;
          return {
            vI: RI,
            KI: sI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), QI.c.updateCosmetics(II, RI).catch((II => {
          console.error("Failed to update cosmetics", II)
        }))
      }
    };

    function eI(II, RI) {
      for (const [sI, WI] of RI) II.setPlayerCosmetics(sI, WI);
      if (null === WI.gameBridge.latest("connectedGame").websocketUrl) TI.save(II, RI);
      else
        for (const [sI, QI] of RI) WI.gameBridge.send("updateMyCosmetic", {
          vI: sI,
          KI: QI
        })
    }
  },
  36714: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI,
      i: () => JI,
      j: () => lI,
      l: () => wI,
      p: () => OI,
      r: () => AI,
      t: () => qI,
      w: () => zI
    });
    var WI = sI(3503),
      QI = sI(1969),
      TI = sI(3506),
      eI = sI(1976),
      gI = sI(36719),
      MI = sI(1511);

    function OI(II, RI, sI) {
      return !(0, WI.t)(II, RI) && !(0, WI.z)(II, RI, sI)
    }

    function lI(II, RI, sI, WI) {
      return Object.entries(II).filter((II => {
        let [QI, TI] = II;
        return RI[QI] !== TI && !OI(QI, TI, sI) && !WI(QI, TI)
      }))
    }

    function AI(II, RI) {
      return !(0, WI.y)(II, RI)
    }

    function cI(II) {
      return Object.entries(II).filter((II => {
        let [RI, sI] = II;
        return !(0, WI.t)(RI, sI)
      }))
    }

    function zI(II, RI) {
      return AI(II, RI) && cI(II).some((II => {
        let [sI, QI] = II;
        return (0, WI.z)(sI, QI, RI)
      }))
    }

    function JI(II) {
      return QI.n.find((RI => (0, QI.h)(RI) === II))
    }

    function qI(II, RI) {
      return QI.q.includes(II) && null === (0, WI.m)(II, RI)
    }

    function XI(II, RI, sI) {
      var QI;
      if (!OI(II, RI, sI)) return null;
      const eI = (0, TI.m)(II, RI).cosmeticPack;
      return qI(eI, sI) ? eI : null !== (QI = (0, WI.d)(II, RI).find((II => qI(II, sI)))) && void 0 !== QI ? QI : null
    }

    function wI(II, RI, sI) {
      const TI = function(II, RI) {
          for (const [QI, TI] of Object.entries(eI.d)) {
            var sI;
            if (!(0, gI.d)(TI.cosmetics, II) || !AI(TI.cosmetics, RI)) continue;
            const eI = null !== (sI = JI(QI)) && void 0 !== sI ? sI : TI.cosmeticPack;
            if (Object.entries(TI.cosmetics).every((II => {
                let [sI, QI] = II;
                return !OI(sI, QI, RI) || (0, WI.c)(eI, sI, QI)
              })) && qI(eI, RI)) return eI
          }
          return null
        }(RI, sI),
        lI = null === TI ? [] : [{
          kind: "characters",
          pack: TI
        }],
        cI = "characters" === II ? MI.s : [II, ...MI.s.filter((RI => RI !== II))];
      for (const eI of cI) {
        const II = RI[eI];
        if (void 0 === II || null !== TI && (0, WI.c)(TI, eI, II)) continue;
        const gI = XI(eI, II, sI);
        if (null === gI) continue;
        const MI = void 0 === (0, QI.h)(gI) ? -1 : lI.findIndex((II => II.pack === gI)); - 1 === MI ? lI.push({
          kind: eI,
          pack: gI
        }) : lI[MI] = {
          kind: "characters",
          pack: gI
        }
      }
      return lI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);