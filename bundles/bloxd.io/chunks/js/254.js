export const id = 254;
export const ids = [254, 644];
export const modules = {
  55873: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CharacterCustomisationUI: () => ic
    });
    var KF = IF(83),
      sF = IF(3361),
      AF = IF(5286),
      uF = IF(5258),
      iF = IF(1316),
      bF = IF(1322),
      oF = IF(1294),
      rF = IF.n(oF),
      GF = IF(771),
      kF = IF(718),
      QF = IF(709),
      YF = IF(1393),
      zF = IF(3444),
      BF = IF(1826),
      JF = IF(3961),
      SF = IF(36585),
      VF = IF(3450),
      tF = IF(4876),
      RF = IF(2361),
      pF = IF(1714),
      fF = IF(3368),
      MF = IF(3629),
      eF = IF(26),
      DF = IF(4033),
      LF = IF(1756),
      CF = IF(2196);
    class xF {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(FF) {
        null !== FF && FF !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = FF)
      }
      isFor(FF) {
        return null === this.accountId || this.accountId === FF
      }
      overlay(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return FF.map(((FF, IF) => {
          var KF, sF;
          return null !== (KF = null !== (sF = this.slots.get(IF)) && void 0 !== sF ? sF : cF.get(IF)) && void 0 !== KF ? KF : FF
        }))
      }
    }
    class aF extends DF.d {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new xF;
        super("saved outfits", (async cF => {
          const IF = FF.isFor(cF.whamm),
            KF = new Map(FF.slots),
            sF = await LF.d.getSavedOutfits(cF);
          return IF ? FF.overlay(sF, KF) : sF
        })), this.unsaved = FF, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(FF, cF) {
        var IF, KF;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(FF)) || this.unsaved.before.set(FF, null !== (IF = null === (KF = this.getState().data) || void 0 === KF ? void 0 : KF[FF]) && void 0 !== IF ? IF : {});
        this.unsaved.slots.set(FF, cF), this.update((IF => IF.map(((IF, KF) => KF === FF ? cF : IF)))), this.sending || this.sendUnsaved()
      }
      clear(FF) {
        this.save(FF, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let FF = !1;
        for (; this.unsaved.slots.size > 0;) {
          const IF = new Map(this.unsaved.slots);
          let KF = this.getState().accountId;
          try {
            const FF = await bF.userContextManager.getCurrentUserContext();
            if (KF = FF.whamm, this.unsaved.moveTo(FF.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: cF,
              data: sF
            } = this.getState();
            let AF = sF;
            cF === FF.whamm && null !== AF || (AF = this.unsaved.overlay(await LF.d.getSavedOutfits(FF)), this.refresh()), await LF.d.setSavedOutfits(FF, AF), this.unsaved.isFor(FF.whamm) && AF.forEach(((FF, cF) => {
              const KF = this.unsaved.slots.get(cF);
              void 0 === KF || KF === IF.get(cF) ? this.unsaved.before.delete(cF) : this.unsaved.before.set(cF, FF)
            }))
          } catch (cF) {
            if (console.error("Failed to save outfits", cF), this.getState().accountId === KF && [...this.unsaved.slots].every((FF => {
                let [cF, KF] = FF;
                return IF.get(cF) === KF
              }))) {
              const cF = [...IF.values()].every(SF.k);
              CF.j.showMessage({
                translationKey: cF ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const KF = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((FF => FF.map(((FF, cF) => {
                var IF;
                return null !== (IF = KF.get(cF)) && void 0 !== IF ? IF : FF
              })))), FF = !0
            }
          }
          for (const [FF, cF] of IF) this.unsaved.slots.get(FF) === cF && this.unsaved.slots.delete(FF)
        }
        this.sending = !1, FF && this.refresh()
      }
    }
    const qF = new aF;
    var PF = IF(55878),
      TF = IF(1821),
      dF = IF(3440),
      XF = IF(4706),
      yF = IF(4868),
      lF = IF(3377),
      HF = IF(1625);
    IF(36535), IF(4884);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    IF(5491);
    var OF = IF(2387),
      UF = IF(4323),
      hF = IF(4900),
      mF = IF(1600),
      nF = IF(3675),
      ZF = IF(1590),
      jF = IF(1490);

    function NF(FF) {
      let {
        wornOutfit: cF,
        onApply: IF,
        onOverwrite: sF,
        onDelete: AF
      } = FF;
      const {
        t: uF
      } = (0, YF.F)(), {
        accountId: bF,
        data: oF
      } = (0, DF.k)(qF, !1), {
        userContext: GF
      } = (0, iF.e)();

      function kF(FF) {
        var IF;
        return (0, SF.c)(null !== (IF = qF.getState().data) && void 0 !== IF ? IF : [], cF, FF) ? (CF.j.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (qF.save(FF, cF), !0)
      }
      return (0, KF.useEffect)((() => {
        qF.ensureLoaded()
      }), []), null === oF || bF !== GF.whamm ? null : (0, jF.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, jF.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, jF.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: uF("homePage:myOutfits")
          })
        }), (0, jF.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: oF.map(((FF, KF) => {
            const iF = (0, SF.k)(FF);
            return (0, jF.jsxs)("div", {
              className: rF()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !iF
              }),
              children: [(0, jF.jsxs)("div", {
                ...(0, pF.Y)(),
                role: iF ? "button" : "link",
                "data-pad-focusable": !0,
                className: rF()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: iF,
                  CharacterPresetCardActive: !iF && (0, SF.f)(FF, cF)
                }),
                onClick: () => {
                  iF ? kF(KF) : IF(FF)
                },
                children: [iF && (0, jF.jsxs)(jF.Fragment, {
                  children: [(0, jF.jsx)(HF.b, {
                    name: "plus"
                  }), uF("homePage:saveOutfit")]
                }), !iF && (0, jF.jsxs)(jF.Fragment, {
                  children: [(0, jF.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, jF.jsx)(nF.b, {
                      cosmetics: FF
                    })
                  }), (0, jF.jsx)(pF.T, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, SF.f)(cF, FF) || kF(KF) && sF(KF, FF)
                    },
                    children: uF("general:save")
                  })]
                })]
              }), !iF && (0, jF.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": uF("general:delete"),
                title: uF("general:delete"),
                onClick: () => {
                  !async function(FF, cF) {
                    const IF = await ZF.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: KF,
                        data: sF
                      } = qF.getState();
                    !0 === IF && KF === bF && null !== sF && (0, SF.i)(sF[FF], cF) && (qF.clear(FF), AF(FF))
                  }(KF, FF)
                },
                children: (0, jF.jsx)(HF.b, {
                  name: "trash-can"
                })
              })]
            }, KF)
          }))
        })]
      })
    }
    var wF = IF(450),
      EF = IF(1598);

    function gF() {
      (0, fF.o)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function WF(FF) {
      let {
        HI: cF,
        OI: IF,
        missingRanks: KF,
        playerRanks: sF,
        canBuy: AF,
        closePopup: uF
      } = FF;
      const {
        t: iF
      } = (0, YF.F)(), bF = (0, MF.x)(Date.now()), oF = QF.m.find((FF => sF.includes(FF.rank))), rF = iF((void 0 === oF ? bF : (0, MF.r)(oF.id)).nameKey), {
        title: GF,
        subtitle: zF,
        textOpts: BF,
        soldRankUnlocks: JF
      } = function(FF, cF, IF, KF) {
        const sF = FF.find((FF => !(0, QF.g)(QF.m, FF)));
        if (void 0 === sF) return {
          title: IF.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === sF) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: KF
            }
          },
          soldRankUnlocks: !1
        };
        const AF = {
          rank: kF.n[sF].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: cF.some(kF.u) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: AF,
            subtitle: {
              ...AF,
              tierRank: KF
            }
          },
          soldRankUnlocks: !1
        }
      }(KF, sF, bF, rF), SF = AF && JF;
      return (0, jF.jsx)(EF.f, {
        className: "RankLockedCosmeticPopup",
        title: GF,
        subtitle: zF,
        textOpts: BF,
        confirm: SF ? {
          text: "general:getItNow",
          onClick: () => {
            uF(), gF()
          }
        } : {
          text: "general:ok",
          onClick: uF
        },
        cancel: SF ? {
          text: "general:cancel",
          onClick: uF
        } : void 0,
        children: (0, jF.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, jF.jsx)(hF.d, {
            HI: cF,
            OI: IF
          })
        })
      })
    }
    var vF = IF(36580),
      Fc = IF(36583),
      cc = IF(3506);
    const Ic = {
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

    function Kc(FF) {
      let {
        gets: cF
      } = FF;
      const {
        t: IF
      } = (0, YF.F)();
      return (0, jF.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: cF.map((FF => {
          let {
            kind: cF,
            pack: KF
          } = FF;
          return (0, jF.jsxs)(pF.m, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, XF.g)(KF, "triedOnGet")
            },
            children: [(0, jF.jsx)(HF.b, {
              name: "store"
            }), "characters" === cF ? IF("homePage:getPack", {
              name: (0, cc.h)(KF)
            }) : IF(Ic[cF])]
          }, cF + KF)
        }))
      })
    }
    var sc = IF(36591);

    function Ac(FF) {
      let {
        pack: cF,
        ownedPacks: IF,
        showStoreLink: KF = !1,
        children: sF
      } = FF;
      const {
        t: AF
      } = (0, YF.F)(), uF = TF.c[cF].purchasable && !IF.includes(cF) && TF.s.includes(cF), iF = XF.h[cF];
      return (0, jF.jsxs)("div", {
        className: rF()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: uF
        }),
        children: [iF && (0, jF.jsx)(iF, {}), (0, jF.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, jF.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, cc.h)(cF)
          }), (uF || KF) && (0, jF.jsxs)(pF.D, {
            onClick: () => {
              uF ? (0, XF.g)(cF) : (0, fF.o)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, jF.jsx)(HF.b, {
              name: "store"
            }), " ", AF("general:viewInShop")]
          })]
        }), uF && "bee" === cF && (0, jF.jsx)(XF.d, {}), sF]
      })
    }

    function uc(FF) {
      let {
        equippedEmoteIds: cF,
        ownedPacks: IF,
        canBuy: KF,
        onUpdateLoadout: sF,
        onEmoteSelected: AF,
        onEquipPreviewSkin: uF
      } = FF;
      const {
        t: iF
      } = (0, YF.F)(), bF = new Set(cF), oF = new Map, kF = Object.keys(zF.d.emote).sort(((FF, cF) => {
        var IF, KF, sF, AF;
        return (null !== (IF = null === (KF = (0, zF.j)("emote", FF)) || void 0 === KF ? void 0 : KF.clientIdx) && void 0 !== IF ? IF : 0) - (null !== (sF = null === (AF = (0, zF.j)("emote", cF)) || void 0 === AF ? void 0 : AF.clientIdx) && void 0 !== sF ? sF : 0)
      })).filter((FF => {
        const cF = (0, zF.l)("emote", FF),
          sF = (0, dF.A)("emote", FF, IF);
        return !(cF.purchasable && !sF && !KF) && (cF.clientSelectable || sF)
      }));
      for (const rF of kF) {
        const FF = (0, zF.j)("emote", rF).cosmeticPack;
        oF.has(FF) || oF.set(FF, []), oF.get(FF).push(rF)
      }
      const QF = Array.from(oF.keys());
      return (0, jF.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, jF.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, jF.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: iF("emotes:equippedCount", {
              count: cF.length,
              max: GF.n
            })
          }), (0, jF.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: iF("emotes:loadoutHint")
          })]
        }), QF.map((FF => {
          const KF = oF.get(FF);
          return (0, jF.jsx)(Ac, {
            pack: FF,
            ownedPacks: IF,
            children: (0, jF.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: KF.map((FF => {
                var KF;
                const uF = cF.indexOf(FF),
                  oF = -1 !== uF,
                  kF = cF.length >= GF.n,
                  QF = (0, Fc.m)("emote", FF, IF),
                  YF = QF || !oF && kF,
                  zF = (0, VF.g)(FF);
                return (0, jF.jsxs)("div", {
                  className: rF()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: oF
                  }),
                  onClick: () => {
                    AF(FF)
                  },
                  children: [(0, jF.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, jF.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,UF.d)("emote",FF)})`
                      },
                      "aria-hidden": !0
                    }), (0, jF.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (KF = null === zF || void 0 === zF ? void 0 : zF.displayName) && void 0 !== KF ? KF : FF
                    })]
                  }), (0, jF.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [oF && (0, jF.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: uF + 1
                    }), QF && (0, jF.jsx)(HF.b, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, jF.jsx)(mF.h, {
                      tooltipInner: (0, jF.jsx)(jF.Fragment, {
                        children: iF(oF ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, jF.jsx)("div", {
                        className: rF()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: YF,
                          EmoteCustomPartToggleEquipped: oF
                        }),
                        onClick: IF => {
                          IF.stopPropagation(), YF || function(FF) {
                            bF.has(FF) ? sF(cF.filter((cF => cF !== FF))) : cF.length >= GF.n || sF([...cF, FF])
                          }(FF)
                        },
                        children: (0, jF.jsx)(HF.b, {
                          name: oF ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, FF)
              }))
            })
          }, FF)
        }))]
      })
    }
    const ic = (0, KF.memo)((function(FF) {
      var cF, IF;
      let {
        selectedTab: oF
      } = FF;
      const VF = "characters" === oF ? "skin" : oF,
        {
          t: fF
        } = (0, YF.F)(),
        {
          userContext: DF,
          isUserContextUpdating: LF
        } = (0, iF.e)(),
        CF = (0, sF.e)(),
        {
          gameState: xF
        } = (0, eF.n)(["gameState"]),
        [aF, XF] = (0, KF.useState)({}),
        UF = (0, KF.useRef)(aF);
      UF.current = aF;
      const [mF, nF] = (0, KF.useState)({}), [EF, cc] = (0, KF.useState)(null), {
        previewEmote: Ic,
        triggerEmote: ic
      } = (0, tF.c)(), bc = (0, KF.useRef)(GF.w.reduce(((FF, cF) => (FF[cF] = (0, JF.d)(cF), FF)), {})), oc = (0, KF.useRef)(!1), rc = (0, KF.useRef)(null), Gc = (0, KF.useRef)(Ic);
      Gc.current = Ic;
      const kc = (0, KF.useRef)(null),
        Qc = (0, KF.useRef)(null);

      function Yc() {
        null !== kc.current && (clearTimeout(kc.current), kc.current = null);
        const FF = Qc.current;
        null !== FF && (Qc.current = null, (0, vF.e)(DF, [
          ["emote", FF]
        ]))
      }

      function zc(FF, cF, IF) {
        var KF, sF, AF;
        bc.current = {
          ...bc.current,
          [FF]: cF
        }, CF(), IF && ((0, vF.e)(DF, [
          [FF, cF]
        ]), cc(null));
        const uF = (0, zF.j)(FF, cF);
        if (null !== uF && void 0 !== uF && uF.colourGroup && null !== (KF = TF.c[uF.cosmeticPack].colourGroups) && void 0 !== KF && null !== (sF = KF[uF.colourGroup]) && void 0 !== sF && sF.showSwatchSelector) {
          const IF = (0, zF.f)(cF);
          IF && nF((cF => ({
            ...cF,
            [`${uF.cosmeticPack}_${FF}_${uF.colourGroup}`]: parseInt(IF[1])
          })))
        }
        null !== (AF = rc.current) && void 0 !== AF && AF.isReady() && rc.current.updateCosmetic(FF, cF)
      }

      function Bc(FF) {
        XF((cF => {
          const IF = {
            ...cF
          };
          return delete IF[FF], IF
        }))
      }

      function Jc(FF, cF) {
        let {
          undoable: IF
        } = cF;
        Object.keys(aF).length > 0 && XF({});
        const KF = (0, Fc.i)(FF, bc.current, Sc, ((FF, cF) => (0, sc.j)(Vc, FF, cF)));
        IF ? KF.length > 0 && cc({
          kind: "worn",
          outfit: (0, SF.n)(bc.current)
        }) : cc(null);
        for (const [sF, AF] of KF) zc(sF, AF, !1);
        KF.length > 0 && (0, vF.e)(DF, KF)
      }(0, RF.c)("cosmeticsUpdated", (FF => {
        let cF = !1;
        for (const {
            local: IF,
            HI: KF,
            OI: sF
          }
          of FF) {
          if (!IF) return;
          cF = !0, oc.current || zc(KF, sF, !1), CF()
        }
        cF && (oc.current = !0)
      })), (0, KF.useEffect)((() => {
        if (!LF) {
          for (const [FF, cF] of Object.entries(DF.getPlayerCosmetics())) zc(FF, cF, !1);
          CF()
        }
      }), [LF]), (0, KF.useEffect)((() => () => {
        Yc()
      }), []);
      const Sc = DF.getOwnedCosmeticPacks(),
        Vc = (0, sc.g)(DF.dailyDrop, Sc),
        tc = (0, OF.usePurchasesAllowed)(),
        Rc = DF.getPlayerRanks(),
        pc = DF === bF.NULL_USER_CONTEXT ? "" : DF.getPlayerName(),
        fc = null !== (cF = null !== (IF = aF.nameColour) && void 0 !== IF ? IF : DF.getPlayerCosmetics().nameColour) && void 0 !== cF ? cF : kF.e,
        Mc = (0, KF.useMemo)((() => ({
          name: pc,
          ranks: Rc,
          nameColour: fc
        })), [pc, Rc, fc]),
        ec = Object.keys(zF.d[VF]).filter((FF => {
          const cF = (0, zF.l)(VF, FF),
            IF = (0, dF.A)(VF, FF, Sc);
          return !(cF.purchasable && !IF && !tc) && (cF.clientSelectable || IF)
        })).sort(((FF, cF) => {
          var IF, KF, sF, AF;
          return (null !== (IF = null === (KF = (0, zF.j)(VF, FF)) || void 0 === KF ? void 0 : KF.clientIdx) && void 0 !== IF ? IF : 0) - (null !== (sF = null === (AF = (0, zF.j)(VF, cF)) || void 0 === AF ? void 0 : AF.clientIdx) && void 0 !== sF ? sF : 0)
        })),
        Dc = new Map;
      for (const KF of ec) {
        var Lc;
        const FF = null === (Lc = (0, zF.j)(VF, KF)) || void 0 === Lc ? void 0 : Lc.cosmeticPack;
        Dc.has(FF) || Dc.set(FF, []), Dc.get(FF).push(KF)
      }
      const Cc = function(FF, cF) {
          const IF = new Set,
            KF = new Set;
          for (const [sF, AF] of Object.entries(zF.d[FF])) {
            if (void 0 === AF.colourGroup) continue;
            const uF = `${AF.cosmeticPack}_${AF.colourGroup}`;
            ((0, Fc.m)(FF, sF, cF) ? KF : IF).add(uF)
          }
          return new Set([...IF].filter((FF => KF.has(FF))))
        }(VF, Sc),
        xc = new Map;
      for (const [KF, sF] of Dc) {
        const FF = [],
          cF = new Map;
        for (const KF of sF) {
          var ac, qc;
          const IF = null !== (ac = null === (qc = (0, zF.j)(VF, KF)) || void 0 === qc ? void 0 : qc.colourGroup) && void 0 !== ac ? ac : null;
          cF.has(IF) || (cF.set(IF, []), FF.push(IF)), cF.get(IF).push(KF)
        }
        const IF = FF.map((FF => {
          var IF;
          const sF = cF.get(FF),
            AF = FF ? null === (IF = TF.c[KF].colourGroups) || void 0 === IF ? void 0 : IF[FF] : void 0,
            uF = !0 === (null === AF || void 0 === AF ? void 0 : AF.showSwatchSelector) && !Cc.has(`${KF}_${FF}`);
          if (uF && AF) {
            var iF;
            const cF = null !== (iF = mF[`${KF}_${VF}_${FF}`]) && void 0 !== iF ? iF : (0, TF.g)(AF.colours);
            return {
              groupName: FF,
              showSwatch: uF,
              cosmetics: sF.filter((FF => {
                const IF = (0, zF.f)(FF);
                return !IF || cF.toString() === IF[1].toString()
              }))
            }
          }
          return {
            groupName: FF,
            cosmetics: sF,
            showSwatch: uF
          }
        }));
        xc.set(KF, IF)
      }
      const Pc = Array.from(Dc.keys()),
        Tc = new Map;
      for (const [KF, sF] of Object.entries(BF.c)) {
        const FF = TF.c[sF.cosmeticPack],
          cF = (0, dF.x)(sF.cosmetics, Sc) || (0, Fc.t)(sF.cosmetics, Sc),
          IF = void 0 !== (0, Fc.f)(KF);
        (FF.clientSelectable || IF || cF) && ((!FF.purchasable && !IF || cF || tc) && (Tc.has(sF.cosmeticPack) || Tc.set(sF.cosmeticPack, []), Tc.get(sF.cosmeticPack).push([KF, sF])))
      }
      const dc = Array.from(Tc.keys()),
        Xc = tc ? (0, Fc.k)(oF, aF, Sc) : [],
        [yc, lc] = (0, KF.useState)(!1);

      function Hc(FF, cF) {
        const IF = cF === bc.current[FF],
          KF = aF[FF] === cF,
          sF = (0, Fc.m)(FF, cF, Sc),
          AF = !sF && (0, sc.j)(Vc, FF, cF),
          uF = sF || AF,
          iF = uF || IF ? [] : function(FF, cF, IF) {
            if ("cape" === FF) {
              const {
                needsSuperRankPerks: FF,
                rank: KF
              } = kF.k[cF];
              return [...FF && !(0, QF.c)(IF) ? [QF.n.rank] : [], ...void 0 === KF || IF.includes(KF) ? [] : [KF]]
            }
            return "nameColour" !== FF || (0, wF.se)(IF, cF) ? [] : [QF.n.rank]
          }(FF, cF, Rc),
          bF = 0 === iF.length;
        return (0, jF.jsx)(sc.d, {
          locked: AF,
          children: (0, jF.jsxs)("div", {
            "data-pad-focusable": !0,
            className: rF()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: IF && !KF,
              TryingOnCharCustomPartWrapper: KF,
              DisabledCharCustomPartWrapper: !bF,
              CharCustomPartWrapperProfileEffect: "profileEffect" === FF
            }),
            onClick: () => {
              if (!bF) return IF = {
                HI: FF,
                OI: cF,
                missingRanks: iF,
                playerRanks: Rc,
                canBuy: tc
              }, void ZF.NotificationProvider.showCustomPopup({
                body: FF => (0, jF.jsx)(WF, {
                  ...IF,
                  closePopup: FF
                }),
                disableExitButton: !0
              });
              var IF;
              if (uF) XF((IF => {
                if (IF[FF] === cF) {
                  const cF = {
                    ...IF
                  };
                  return delete cF[FF], cF
                }
                return {
                  ...IF,
                  [FF]: cF
                }
              }));
              else {
                var KF;
                if (aF[FF] && Bc(FF), cF === bc.current[FF]) return;
                null !== (KF = rc.current) && void 0 !== KF && KF.isReady() && zc(FF, cF, !0)
              }
            },
            children: ["profileEffect" === FF ? (0, jF.jsx)(yF.d, {
              profileEffect: cF,
              name: DF.getPlayerName(),
              cosmetics: DF.getPlayerCosmetics()
            }) : (0, jF.jsx)(hF.d, {
              HI: FF,
              OI: cF
            }), uF && (0, jF.jsx)(HF.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, cF)
      }
      return !yc && (Xc.length > 0 || null !== EF) && lc(!0), (0, jF.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === VF || "nameColour" === VF) && !(0, QF.c)(Rc) && (0, jF.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, jF.jsx)(MF.k, {}), fF((0, MF.x)(Date.now()).unlockWithKey), tc && (0, jF.jsx)(pF.m, {
            onClick: () => {
              gF()
            },
            children: fF("general:getItNow")
          })]
        }), (0, jF.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === oF && (0, jF.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, jF.jsx)(NF, {
              wornOutfit: (0, SF.n)(bc.current),
              onApply: FF => {
                Jc(FF, {
                  undoable: !0
                })
              },
              onOverwrite: (FF, cF) => {
                cc({
                  kind: "slot",
                  slot: FF,
                  outfit: cF
                })
              },
              onDelete: FF => {
                cc((cF => "slot" === (null === cF || void 0 === cF ? void 0 : cF.kind) && cF.slot === FF ? null : cF))
              }
            }), dc.map((FF => {
              const cF = Tc.get(FF);
              return (0, jF.jsxs)(Ac, {
                pack: FF,
                ownedPacks: Sc,
                showStoreLink: !TF.q.includes(FF) && cF.some((FF => {
                  let [cF, {
                    cosmetics: IF
                  }] = FF;
                  const KF = (0, Fc.f)(cF);
                  return (0, Fc.o)(IF, Sc) && void 0 !== KF && (0, Fc.s)(KF, Sc)
                })),
                children: [(0, jF.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: cF.map((FF => {
                    let [cF, {
                      cosmetics: IF
                    }] = FF;
                    const KF = (0, Fc.o)(IF, Sc),
                      sF = !KF && (0, sc.m)(Vc, IF),
                      AF = KF || sF,
                      uF = (0, SF.f)(IF, aF),
                      iF = !uF && (0, SF.f)(IF, bc.current);
                    return (0, jF.jsx)(sc.d, {
                      locked: sF,
                      children: (0, jF.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: rF()("CharacterPresetCard", {
                          CharacterPresetCardActive: iF,
                          CharacterPresetCardTryingOn: uF
                        }),
                        onClick: () => {
                          AF && !(0, Fc.t)(IF, Sc) ? function(FF) {
                            (0, SF.f)(FF, aF) ? XF({}): XF({
                              ...FF
                            })
                          }(IF) : Jc(IF, {
                            undoable: !0
                          })
                        },
                        children: [(0, jF.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,lF.h)(cF)})`
                          }
                        }), AF && (0, jF.jsx)(HF.b, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, cF)
                  }))
                }), cF.map((FF => {
                  let [cF, {
                    cosmetics: IF
                  }] = FF;
                  return (0, Fc.t)(IF, Sc) && (0, jF.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, Fc.d)(IF).map((FF => {
                      let [cF, IF] = FF;
                      return Hc(cF, IF)
                    }))
                  }, cF)
                }))]
              }, FF)
            }))]
          }), "emote" === oF && (0, jF.jsx)(uc, {
            equippedEmoteIds: (0, JF.j)(bc.current.emote),
            ownedPacks: Sc,
            canBuy: tc,
            onUpdateLoadout: FF => {
              const cF = (0, JF.n)(FF);
              var IF;
              bc.current = {
                ...bc.current,
                emote: cF
              }, DF.setPlayerCosmetics("emote", cF), CF(), IF = cF, Qc.current = IF, null !== kc.current && clearTimeout(kc.current), kc.current = setTimeout(Yc, 350)
            },
            onEmoteSelected: ic,
            onEquipPreviewSkin: () => {
              ! function(FF, cF) {
                for (const IF of GF.w)(0, BF.d)(IF) && FF(IF, "skin" === IF ? "skin_preview" : `${IF}_none`, !1);
                cF()
              }(zc, CF)
            }
          }), "characters" !== oF && "emote" !== oF && (0, jF.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, Pc.map((FF => {
              const cF = xc.get(FF);
              return (0, jF.jsx)(Ac, {
                pack: FF,
                ownedPacks: Sc,
                children: cF.map((cF => {
                  var IF;
                  let {
                    groupName: KF,
                    cosmetics: sF,
                    showSwatch: AF
                  } = cF;
                  const uF = KF ? null === (IF = TF.c[FF].colourGroups) || void 0 === IF ? void 0 : IF[KF] : void 0,
                    iF = `${FF}_${VF}_${KF}`;
                  return (0, jF.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [AF && uF && (0, jF.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...uF.colours.map(((FF, cF) => ({
                        color: FF,
                        index: cF
                      })))].sort(((FF, cF) => FF.color.order - cF.color.order)).map((cF => {
                        var IF;
                        let {
                          color: sF,
                          index: AF
                        } = cF;
                        return (0, jF.jsx)("div", {
                          className: rF()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (IF = mF[iF]) && void 0 !== IF ? IF : (0, TF.g)(uF.colours)) === AF
                          }),
                          style: {
                            backgroundColor: `rgb(${sF.rbg.join(",")})`
                          },
                          onClick: () => {
                            var cF;
                            nF((FF => ({
                              ...FF,
                              [iF]: AF
                            })));
                            const IF = aF[VF],
                              sF = IF ? (0, zF.j)(VF, IF) : null,
                              uF = (null === sF || void 0 === sF ? void 0 : sF.cosmeticPack) === FF,
                              bF = uF ? IF : bc.current[VF],
                              oF = uF ? sF : (0, zF.j)(VF, bF);
                            if ((null === oF || void 0 === oF ? void 0 : oF.cosmeticPack) !== FF) return;
                            if ((null !== (cF = null === oF || void 0 === oF ? void 0 : oF.colourGroup) && void 0 !== cF ? cF : null) !== KF) return;
                            const rF = (0, zF.f)(bF);
                            if (rF) {
                              const FF = `${VF}_${rF[0]}_${AF}`;
                              (0, Fc.m)(VF, FF, Sc) || (0, sc.j)(Vc, VF, FF) ? XF((cF => ({
                                ...cF,
                                [VF]: FF
                              }))): (uF && Bc(VF), zc(VF, FF, !0))
                            }
                          }
                        }, sF.rbg.join())
                      }))
                    }), sF.map((FF => Hc(VF, FF)))]
                  }, null !== KF && void 0 !== KF ? KF : "ungrouped")
                }))
              }, FF)
            }))]
          }), (0, jF.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, jF.jsx)(PF.CharacterPreview, {
              ref: rc,
              forcedCosmetics: aF,
              Mi: Ic.id,
              emotePlaySeq: Ic.seq,
              nametag: Mc,
              onReady: () => {
                for (const FF of GF.w) zc(FF, bc.current[FF], !1)
              },
              onDrawn: FF => {
                var cF, IF;
                const KF = null === (cF = rc.current) || void 0 === cF || null === (IF = cF.getDevTools()) || void 0 === IF ? void 0 : IF.canvas(),
                  sF = (FF, cF) => 0 === Object.keys(UF.current).length && JSON.stringify(DF.getPlayerCosmetics()) === FF && Gc.current.seq === cF.seq && null === Gc.current.id,
                  iF = JSON.stringify(DF.getPlayerCosmetics()),
                  bF = Gc.current;
                if (!AF.i || !FF || void 0 === KF || !sF(iF, bF)) return;
                const oF = (0, uF.f)(DF),
                  rF = rc.current;
                rF.setNametagShown(!1), (0, uF.d)(KF, oF, (() => sF(iF, bF))).catch((FF => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", FF)
                })).finally((() => {
                  rF.setNametagShown(!0)
                }))
              }
            }), yc && (0, jF.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [Xc.length > 0 && (0, jF.jsx)(Kc, {
                gets: Xc
              }), EF && (0, jF.jsxs)(pF.e, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === EF.kind ? Jc(EF.outfit, {
                    undoable: !1
                  }) : (qF.save(EF.slot, EF.outfit), cc(null))
                },
                children: [(0, jF.jsx)(HF.b, {
                  name: "rotate-left"
                }), fF("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  55878: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CharacterPreview: () => BF
    });
    var KF = IF(83),
      sF = IF(4390),
      AF = IF(771),
      uF = IF(3961),
      iF = IF(36535),
      bF = IF(4303),
      oF = IF(4913),
      rF = IF(1516),
      GF = IF(1490);

    function kF(FF, cF, IF) {
      let {
        framing: KF,
        owner: sF
      } = IF;
      try {
        (0, rF.logClientErrorFromEveryPage)(cF, {
          site: "characterPreview",
          step: FF,
          framing: KF,
          owner: sF,
          client: iF.i.client()
        })
      } catch (AF) {
        console.warn("Failed to log the character preview's failure", AF)
      }
    }
    let QF = null;
    const YF = [],
      zF = .6 * Math.PI,
      BF = (0, KF.memo)((0, KF.forwardRef)((function(FF, cF) {
        let {
          onReady: IF,
          onDrawn: rF,
          onSetupFailed: BF,
          owner: JF = "other",
          framing: SF = "player",
          forcedCosmetics: VF,
          Mi: tF,
          emotePlaySeq: RF,
          turntableFromYaw: pF = null,
          nametag: fF
        } = FF;
        const MF = (0, KF.useRef)(null),
          {
            width: eF,
            height: DF
          } = (0, sF.b)(MF),
          LF = (0, KF.useRef)({
            width: eF,
            height: DF
          });
        LF.current = {
          width: eF,
          height: DF
        };
        const CF = (0, KF.useRef)(null),
          xF = (0, KF.useRef)({}),
          aF = (0, KF.useRef)({}),
          [qF, PF] = (0, KF.useState)(!1),
          TF = (0, KF.useRef)(IF);
        TF.current = IF;
        const dF = (0, KF.useRef)(rF);
        dF.current = rF;
        const XF = (0, KF.useRef)(BF);
        XF.current = BF;
        const yF = (0, KF.useRef)(null),
          lF = (0, KF.useRef)(!1),
          HF = (0, KF.useRef)(fF);
        HF.current = fF;
        const OF = (0, KF.useRef)(!0),
          UF = (0, KF.useRef)(!1),
          hF = (0, KF.useRef)({
            framing: SF,
            owner: JF
          }),
          mF = (0, KF.useCallback)((() => {
            const FF = CF.current;
            if (!FF || !dF.current || lF.current || !UF.current) return;
            const cF = {};
            yF.current = cF, queueMicrotask((() => {
              if (yF.current !== cF) return;
              const IF = Promise.all(AF.w.map((cF => FF.untilDrawn(cF)))).then((() => !0), (cF => (console.error("Failed to draw the character preview", cF), CF.current === FF && FF.isReady() && kF("draw", cF, hF.current), !1))),
                KF = new Promise((FF => {
                  setTimeout((() => {
                    FF(!1)
                  }), 1e4)
                }));
              Promise.race([IF, KF]).then((IF => {
                const KF = dF.current;
                CF.current === FF && yF.current === cF && !lF.current && KF && (lF.current = !0, KF(IF))
              }))
            }))
          }), []);
        return (0, KF.useImperativeHandle)(cF, (() => {
          const FF = (FF, cF) => {
            var IF;
            (xF.current[FF] = cF, null !== VF && void 0 !== VF && VF[FF]) || (null === (IF = CF.current) || void 0 === IF || IF.setCosmetic(FF, cF), mF())
          };
          return {
            updateCosmetic: FF,
            setAllCosmetics(cF) {
              for (const KF of AF.w) {
                var IF;
                FF(KF, null !== (IF = cF[KF]) && void 0 !== IF ? IF : (0, uF.d)(KF))
              }
            },
            isReady() {
              var FF, cF;
              return null !== (FF = null === (cF = CF.current) || void 0 === cF ? void 0 : cF.isReady()) && void 0 !== FF && FF
            },
            resetCamera() {
              var FF;
              null === (FF = CF.current) || void 0 === FF || FF.resetCamera()
            },
            setOrbit(FF) {
              var cF;
              null === (cF = CF.current) || void 0 === cF || cF.setOrbit(FF)
            },
            turnCamera(FF) {
              var cF;
              const IF = iF.e[SF];
              null === (cF = CF.current) || void 0 === cF || cF.setOrbit({
                ...IF,
                yaw: IF.yaw + FF
              })
            },
            async ensureReadyForCapture(FF) {
              var cF;
              await (null === (cF = CF.current) || void 0 === cF ? void 0 : cF.untilDrawn(FF))
            },
            getDevTools() {
              var FF;
              return null !== (FF = CF.current) && void 0 !== FF && FF.isReady() ? CF.current.dev : null
            },
            setNametagShown(FF) {
              var cF, IF;
              OF.current = FF, null === (cF = CF.current) || void 0 === cF || cF.setNametag(FF && null !== (IF = HF.current) && void 0 !== IF ? IF : null)
            }
          }
        }), [VF, SF, mF]), (0, KF.useEffect)((() => {
          const FF = bF.b.register(JF);
          let cF = !0;
          const IF = FF => {
            const IF = CF.current,
              KF = iF.i.openCharacter(MF.current, SF);
            if (CF.current = KF, QF = KF, IF) {
              IF.close();
              const {
                width: FF,
                height: cF
              } = LF.current;
              FF > 0 && cF > 0 && KF.resize(FF, cF)
            }
            aF.current = {}, PF(!1), KF.ready.then((() => {
              if (cF && CF.current === KF)
                if (PF(!0), FF) {
                  KF.resetCamera();
                  for (const FF of AF.w) {
                    var IF;
                    KF.setCosmetic(FF, null !== (IF = xF.current[FF]) && void 0 !== IF ? IF : (0, uF.d)(FF))
                  }
                } else TF.current()
            })).catch((FF => {
              var IF;
              (console.error("Failed to set up the character preview", FF), cF && CF.current === KF) && (kF("setup", FF, hF.current), null === (IF = XF.current) || void 0 === IF || IF.call(XF))
            }))
          };
          IF(!1);
          const KF = {
            reopen: () => {
              IF(!0)
            }
          };
          return YF.push(KF), () => {
            cF = !1, FF();
            const IF = CF.current;
            QF === IF && (IF.resetCamera(), QF = null), IF.close(), CF.current = null;
            const sF = YF.indexOf(KF);
            if (YF.splice(sF, 1), sF === YF.length && sF > 0) {
              const FF = YF[sF - 1];
              queueMicrotask((() => {
                YF.at(-1) === FF && null === QF && iF.i.sharesCharacter() && FF.reopen()
              }))
            }
          }
        }), []), (0, KF.useEffect)((() => {
          eF <= 0 || DF <= 0 || CF.current.resize(eF, DF)
        }), [eF, DF]), (0, KF.useEffect)((() => {
          if (!qF) return;
          const FF = aF.current;
          for (const cF of AF.w) {
            const IF = null === VF || void 0 === VF ? void 0 : VF[cF],
              KF = FF[cF];
            IF && IF !== KF ? CF.current.setCosmetic(cF, IF) : !IF && KF && xF.current[cF] && CF.current.setCosmetic(cF, xF.current[cF])
          }
          aF.current = {
            ...VF
          }, UF.current = !0, mF()
        }), [VF, qF, mF]), (0, KF.useEffect)((() => {
          qF && CF.current.playEmote(null !== tF && void 0 !== tF ? tF : null)
        }), [tF, RF, qF]), (0, KF.useEffect)((() => {
          qF && OF.current && CF.current.setNametag(null !== fF && void 0 !== fF ? fF : null)
        }), [fF, qF]), (0, KF.useEffect)((() => {
          if (!qF || null === pF) return;
          const FF = CF.current,
            {
              pitch: cF,
              radius: IF
            } = iF.e[SF];
          if ((0, oF.b)()) return FF.setOrbit({
            yaw: pF + zF,
            pitch: cF,
            radius: IF
          }), () => {
            QF === FF && FF.resetCamera()
          };
          const KF = performance.now();
          let sF = 0;
          const AF = uF => {
            CF.current === FF && (FF.setOrbit({
              yaw: pF + (uF - KF) / 6e3 * 2 * Math.PI,
              pitch: cF,
              radius: IF
            }), sF = requestAnimationFrame(AF))
          };
          return sF = requestAnimationFrame(AF), () => {
            cancelAnimationFrame(sF), QF === FF && FF.resetCamera()
          }
        }), [qF, pF]), (0, GF.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: MF
        })
      })))
  },
  36591: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => kF,
      g: () => oF,
      j: () => rF,
      m: () => GF
    });
    var KF = IF(3950),
      sF = IF(3957),
      AF = IF(1600),
      uF = IF(1393),
      iF = IF(1316),
      bF = IF(1490);

    function oF(FF, cF) {
      return null === FF ? null : {
        collected: new Set(FF.collected),
        ownedPacks: cF
      }
    }

    function rF(FF, cF, IF) {
      return null !== FF && !(0, KF.e)(sF.b, cF, IF, FF.collected, FF.ownedPacks)
    }

    function GF(FF, cF) {
      return Object.entries(cF).some((cF => {
        let [IF, KF] = cF;
        return rF(FF, IF, KF)
      }))
    }

    function kF(FF) {
      let {
        locked: cF,
        children: IF
      } = FF;
      return cF ? (0, bF.jsx)(QF, {
        children: IF
      }) : IF
    }

    function QF(FF) {
      var cF;
      let {
        children: IF
      } = FF;
      const {
        t: KF
      } = (0, uF.F)(), {
        userContext: sF
      } = (0, iF.e)(), oF = null !== (cF = sF.dailyDrop) && void 0 !== cF && cF.hidden ? KF("dailyDrop:lockedFromHidden") : KF("dailyDrop:lockedFrom");
      return (0, bF.jsx)(AF.h, {
        tooltipInner: (0, bF.jsx)(bF.Fragment, {
          children: oF
        }),
        children: IF
      })
    }
  },
  36580: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF
    });
    var KF = IF(2300),
      sF = IF(1756);
    const AF = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(FF, cF) {
        FF !== this.userContext && this.sendHeld(), this.userContext = FF;
        for (const [KF, sF] of cF) this.pending.set(KF, sF);
        if (null !== this.timer) return;
        const IF = this.lastSentAt + 1100 - Date.now();
        IF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), IF), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(FF) {
        const cF = Array.from(this.pending, (FF => {
          let [cF, IF] = FF;
          return {
            HI: cF,
            OI: IF
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), sF.d.updateCosmetics(FF, cF).catch((FF => {
          console.error("Failed to update cosmetics", FF)
        }))
      }
    };

    function uF(FF, cF) {
      for (const [IF, KF] of cF) FF.setPlayerCosmetics(IF, KF);
      if (null === KF.gameBridge.latest("connectedGame").websocketUrl) AF.save(FF, cF);
      else
        for (const [IF, sF] of cF) KF.gameBridge.send("updateMyCosmetic", {
          HI: IF,
          OI: sF
        })
    }
  },
  36583: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => kF,
      f: () => YF,
      i: () => rF,
      k: () => JF,
      m: () => oF,
      o: () => GF,
      s: () => zF,
      t: () => QF
    });
    var KF = IF(3440),
      sF = IF(1821),
      AF = IF(3444),
      uF = IF(1826),
      iF = IF(36585),
      bF = IF(771);

    function oF(FF, cF, IF) {
      return !(0, KF.t)(FF, cF) && !(0, KF.A)(FF, cF, IF)
    }

    function rF(FF, cF, IF, KF) {
      return Object.entries(FF).filter((FF => {
        let [sF, AF] = FF;
        return cF[sF] !== AF && !oF(sF, AF, IF) && !KF(sF, AF)
      }))
    }

    function GF(FF, cF) {
      return !(0, KF.x)(FF, cF)
    }

    function kF(FF) {
      return Object.entries(FF).filter((FF => {
        let [cF, IF] = FF;
        return !(0, KF.t)(cF, IF)
      }))
    }

    function QF(FF, cF) {
      return GF(FF, cF) && kF(FF).some((FF => {
        let [IF, sF] = FF;
        return (0, KF.A)(IF, sF, cF)
      }))
    }

    function YF(FF) {
      return sF.m.find((cF => (0, sF.f)(cF) === FF))
    }

    function zF(FF, cF) {
      return sF.s.includes(FF) && null === (0, KF.n)(FF, cF)
    }

    function BF(FF, cF, IF) {
      var sF;
      if (!oF(FF, cF, IF)) return null;
      const uF = (0, AF.j)(FF, cF).cosmeticPack;
      return zF(uF, IF) ? uF : null !== (sF = (0, KF.f)(FF, cF).find((FF => zF(FF, IF)))) && void 0 !== sF ? sF : null
    }

    function JF(FF, cF, IF) {
      const AF = function(FF, cF) {
          for (const [sF, AF] of Object.entries(uF.c)) {
            var IF;
            if (!(0, iF.f)(AF.cosmetics, FF) || !GF(AF.cosmetics, cF)) continue;
            const uF = null !== (IF = YF(sF)) && void 0 !== IF ? IF : AF.cosmeticPack;
            if (Object.entries(AF.cosmetics).every((FF => {
                let [IF, sF] = FF;
                return !oF(IF, sF, cF) || (0, KF.c)(uF, IF, sF)
              })) && zF(uF, cF)) return uF
          }
          return null
        }(cF, IF),
        rF = null === AF ? [] : [{
          kind: "characters",
          pack: AF
        }],
        kF = "characters" === FF ? bF.w : [FF, ...bF.w.filter((cF => cF !== FF))];
      for (const uF of kF) {
        const FF = cF[uF];
        if (void 0 === FF || null !== AF && (0, KF.c)(AF, uF, FF)) continue;
        const iF = BF(uF, FF, IF);
        if (null === iF) continue;
        const bF = void 0 === (0, sF.f)(iF) ? -1 : rF.findIndex((FF => FF.pack === iF)); - 1 === bF ? rF.push({
          kind: uF,
          pack: iF
        }) : rF[bF] = {
          kind: "characters",
          pack: iF
        }
      }
      return rF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);