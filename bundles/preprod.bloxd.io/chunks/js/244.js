export const id = 244;
export const ids = [244, 625];
export const modules = {
  54648: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CharacterCustomisationUI: () => tj
    });
    var HF = pF(51),
      oF = pF(3139),
      vF = pF(5093),
      WF = pF(5065),
      tF = pF(1247),
      KF = pF(1252),
      zF = pF(1233),
      CF = pF.n(zF),
      qF = pF(1371),
      gF = pF(632),
      iF = pF(619),
      lF = pF(1314),
      sF = pF(3232),
      ZF = pF(1777),
      yF = pF(3761),
      JF = pF(36155),
      RF = pF(3235),
      DF = pF(4571),
      hF = pF(2259),
      bF = pF(1665),
      OF = pF(3169),
      YF = pF(3412),
      XF = pF(20),
      QF = pF(3823),
      mF = pF(1712),
      IF = pF(2150);
    class MF {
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return FF.map(((FF, pF) => {
          var HF, oF;
          return null !== (HF = null !== (oF = this.slots.get(pF)) && void 0 !== oF ? oF : jF.get(pF)) && void 0 !== HF ? HF : FF
        }))
      }
    }
    class TF extends QF.d {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new MF;
        super("saved outfits", (async jF => {
          const pF = FF.isFor(jF.whamm),
            HF = new Map(FF.slots),
            oF = await mF.e.getSavedOutfits(jF);
          return pF ? FF.overlay(oF, HF) : oF
        })), this.unsaved = FF, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(FF, jF) {
        var pF, HF;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(FF)) || this.unsaved.before.set(FF, null !== (pF = null === (HF = this.getState().data) || void 0 === HF ? void 0 : HF[FF]) && void 0 !== pF ? pF : {});
        this.unsaved.slots.set(FF, jF), this.update((pF => pF.map(((pF, HF) => HF === FF ? jF : pF)))), this.sending || this.sendUnsaved()
      }
      clear(FF) {
        this.save(FF, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let FF = !1;
        for (; this.unsaved.slots.size > 0;) {
          const pF = new Map(this.unsaved.slots);
          let HF = this.getState().accountId;
          try {
            const FF = await KF.userContextManager.getCurrentUserContext();
            if (HF = FF.whamm, this.unsaved.moveTo(FF.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: jF,
              data: oF
            } = this.getState();
            let vF = oF;
            jF === FF.whamm && null !== vF || (vF = this.unsaved.overlay(await mF.e.getSavedOutfits(FF)), this.refresh()), await mF.e.setSavedOutfits(FF, vF), this.unsaved.isFor(FF.whamm) && vF.forEach(((FF, jF) => {
              const HF = this.unsaved.slots.get(jF);
              void 0 === HF || HF === pF.get(jF) ? this.unsaved.before.delete(jF) : this.unsaved.before.set(jF, FF)
            }))
          } catch (jF) {
            if (console.error("Failed to save outfits", jF), this.getState().accountId === HF && [...this.unsaved.slots].every((FF => {
                let [jF, HF] = FF;
                return pF.get(jF) === HF
              }))) {
              const jF = [...pF.values()].every(JF.j);
              IF.k.showMessage({
                translationKey: jF ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const HF = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((FF => FF.map(((FF, jF) => {
                var pF;
                return null !== (pF = HF.get(jF)) && void 0 !== pF ? pF : FF
              })))), FF = !0
            }
          }
          for (const [FF, jF] of pF) this.unsaved.slots.get(FF) === jF && this.unsaved.slots.delete(FF)
        }
        this.sending = !1, FF && this.refresh()
      }
    }
    const LF = new TF;
    var xF = pF(54652),
      fF = pF(1775),
      aF = pF(3223),
      VF = pF(4362),
      EF = pF(4564),
      dF = pF(3173),
      nF = pF(1550);
    pF(36104), pF(4575);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    pF(5313);
    var BF = pF(3143),
      AF = pF(4590),
      UF = pF(4599),
      eF = pF(1587),
      GF = pF(3447),
      SF = pF(1571),
      wF = pF(1429);

    function cF(FF) {
      let {
        wornOutfit: jF,
        onApply: pF,
        onOverwrite: oF,
        onDelete: vF
      } = FF;
      const {
        t: WF
      } = (0, lF.C)(), {
        accountId: KF,
        data: zF
      } = (0, QF.j)(LF, !1), {
        userContext: qF
      } = (0, tF.c)();

      function gF(FF) {
        var pF;
        return (0, JF.c)(null !== (pF = LF.getState().data) && void 0 !== pF ? pF : [], jF, FF) ? (IF.k.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (LF.save(FF, jF), !0)
      }
      return (0, HF.useEffect)((() => {
        LF.ensureLoaded()
      }), []), null === zF || KF !== qF.whamm ? null : (0, wF.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, wF.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, wF.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: WF("homePage:myOutfits")
          })
        }), (0, wF.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: zF.map(((FF, HF) => {
            const tF = (0, JF.j)(FF);
            return (0, wF.jsxs)("div", {
              className: CF()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !tF
              }),
              children: [(0, wF.jsxs)("div", {
                ...(0, bF.U)(),
                role: tF ? "button" : "link",
                "data-pad-focusable": !0,
                className: CF()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: tF,
                  CharacterPresetCardActive: !tF && (0, JF.d)(FF, jF)
                }),
                onClick: () => {
                  tF ? gF(HF) : pF(FF)
                },
                children: [tF && (0, wF.jsxs)(wF.Fragment, {
                  children: [(0, wF.jsx)(nF.e, {
                    name: "plus"
                  }), WF("homePage:saveOutfit")]
                }), !tF && (0, wF.jsxs)(wF.Fragment, {
                  children: [(0, wF.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, wF.jsx)(GF.d, {
                      cosmetics: FF
                    })
                  }), (0, wF.jsx)(bF.O, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, JF.d)(jF, FF) || gF(HF) && oF(HF, FF)
                    },
                    children: WF("general:save")
                  })]
                })]
              }), !tF && (0, wF.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": WF("general:delete"),
                title: WF("general:delete"),
                onClick: () => {
                  !async function(FF, jF) {
                    const pF = await SF.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: HF,
                        data: oF
                      } = LF.getState();
                    !0 === pF && HF === KF && null !== oF && (0, JF.h)(oF[FF], jF) && (LF.clear(FF), vF(FF))
                  }(HF, FF)
                },
                children: (0, wF.jsx)(nF.e, {
                  name: "trash-can"
                })
              })]
            }, HF)
          }))
        })]
      })
    }
    var uF = pF(362),
      rF = pF(1579);

    function kF() {
      (0, OF.q)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function PF(FF) {
      let {
        Vv: jF,
        Ev: pF,
        missingRanks: HF,
        playerRanks: oF,
        canBuy: vF,
        closePopup: WF
      } = FF;
      const {
        t: tF
      } = (0, lF.C)(), KF = (0, YF.n)(Date.now()), zF = iF.t.find((FF => oF.includes(FF.rank))), CF = tF((void 0 === zF ? KF : (0, YF.j)(zF.id)).nameKey), {
        title: qF,
        subtitle: sF,
        textOpts: ZF,
        soldRankUnlocks: yF
      } = function(FF, jF, pF, HF) {
        const oF = FF.find((FF => !(0, iF.k)(iF.t, FF)));
        if (void 0 === oF) return {
          title: pF.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === oF) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: HF
            }
          },
          soldRankUnlocks: !1
        };
        const vF = {
          rank: gF.k[oF].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: jF.some(gF.s) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: vF,
            subtitle: {
              ...vF,
              tierRank: HF
            }
          },
          soldRankUnlocks: !1
        }
      }(HF, oF, KF, CF), JF = vF && yF;
      return (0, wF.jsx)(rF.f, {
        className: "RankLockedCosmeticPopup",
        title: qF,
        subtitle: sF,
        textOpts: ZF,
        confirm: JF ? {
          text: "general:getItNow",
          onClick: () => {
            WF(), kF()
          }
        } : {
          text: "general:ok",
          onClick: WF
        },
        cancel: JF ? {
          text: "general:cancel",
          onClick: WF
        } : void 0,
        children: (0, wF.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, wF.jsx)(UF.d, {
            Vv: jF,
            Ev: pF
          })
        })
      })
    }
    var NF = pF(36146),
      Fj = pF(36153),
      jj = pF(3295);
    const pj = {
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

    function Hj(FF) {
      let {
        gets: jF
      } = FF;
      const {
        t: pF
      } = (0, lF.C)();
      return (0, wF.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: jF.map((FF => {
          let {
            kind: jF,
            pack: HF
          } = FF;
          return (0, wF.jsxs)(bF.l, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, VF.j)(HF, "triedOnGet")
            },
            children: [(0, wF.jsx)(nF.e, {
              name: "store"
            }), "characters" === jF ? pF("homePage:getPack", {
              name: (0, jj.h)(HF)
            }) : pF(pj[jF])]
          }, jF + HF)
        }))
      })
    }
    var oj = pF(36162);

    function vj(FF) {
      let {
        pack: jF,
        ownedPacks: pF,
        showStoreLink: HF = !1,
        children: oF
      } = FF;
      const {
        t: vF
      } = (0, lF.C)(), WF = fF.c[jF].purchasable && !pF.includes(jF) && fF.t.includes(jF), tF = VF.k[jF];
      return (0, wF.jsxs)("div", {
        className: CF()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: WF
        }),
        children: [tF && (0, wF.jsx)(tF, {}), (0, wF.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, wF.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, jj.h)(jF)
          }), (WF || HF) && (0, wF.jsxs)(bF.A, {
            onClick: () => {
              WF ? (0, VF.j)(jF) : (0, OF.q)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, wF.jsx)(nF.e, {
              name: "store"
            }), " ", vF("general:viewInShop")]
          })]
        }), WF && "bee" === jF && (0, wF.jsx)(VF.e, {}), oF]
      })
    }

    function Wj(FF) {
      let {
        equippedEmoteIds: jF,
        ownedPacks: pF,
        canBuy: HF,
        onUpdateLoadout: oF,
        onEmoteSelected: vF,
        onEquipPreviewSkin: WF
      } = FF;
      const {
        t: tF
      } = (0, lF.C)(), KF = new Set(jF), zF = new Map, gF = Object.keys(sF.f.emote).sort(((FF, jF) => {
        var pF, HF, oF, vF;
        return (null !== (pF = null === (HF = (0, sF.i)("emote", FF)) || void 0 === HF ? void 0 : HF.clientIdx) && void 0 !== pF ? pF : 0) - (null !== (oF = null === (vF = (0, sF.i)("emote", jF)) || void 0 === vF ? void 0 : vF.clientIdx) && void 0 !== oF ? oF : 0)
      })).filter((FF => {
        const jF = (0, sF.j)("emote", FF),
          oF = (0, aF.L)("emote", FF, pF);
        return !(jF.purchasable && !oF && !HF) && (jF.clientSelectable || oF)
      }));
      for (const CF of gF) {
        const FF = (0, sF.i)("emote", CF).cosmeticPack;
        zF.has(FF) || zF.set(FF, []), zF.get(FF).push(CF)
      }
      const iF = Array.from(zF.keys());
      return (0, wF.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, wF.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, wF.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: tF("emotes:equippedCount", {
              count: jF.length,
              max: qF.m
            })
          }), (0, wF.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: tF("emotes:loadoutHint")
          })]
        }), iF.map((FF => {
          const HF = zF.get(FF);
          return (0, wF.jsx)(vj, {
            pack: FF,
            ownedPacks: pF,
            children: (0, wF.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: HF.map((FF => {
                var HF;
                const WF = jF.indexOf(FF),
                  zF = -1 !== WF,
                  gF = jF.length >= qF.m,
                  iF = (0, Fj.k)("emote", FF, pF),
                  lF = iF || !zF && gF,
                  sF = (0, RF.h)(FF);
                return (0, wF.jsxs)("div", {
                  className: CF()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: zF
                  }),
                  onClick: () => {
                    vF(FF)
                  },
                  children: [(0, wF.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, wF.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,AF.g)("emote",FF)})`
                      },
                      "aria-hidden": !0
                    }), (0, wF.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (HF = null === sF || void 0 === sF ? void 0 : sF.displayName) && void 0 !== HF ? HF : FF
                    })]
                  }), (0, wF.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [zF && (0, wF.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: WF + 1
                    }), iF && (0, wF.jsx)(nF.e, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, wF.jsx)(eF.f, {
                      tooltipInner: (0, wF.jsx)(wF.Fragment, {
                        children: tF(zF ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, wF.jsx)("div", {
                        className: CF()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: lF,
                          EmoteCustomPartToggleEquipped: zF
                        }),
                        onClick: pF => {
                          pF.stopPropagation(), lF || function(FF) {
                            KF.has(FF) ? oF(jF.filter((jF => jF !== FF))) : jF.length >= qF.m || oF([...jF, FF])
                          }(FF)
                        },
                        children: (0, wF.jsx)(nF.e, {
                          name: zF ? "minus" : "plus",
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
    const tj = (0, HF.memo)((function(FF) {
      var jF, pF;
      let {
        selectedTab: zF
      } = FF;
      const RF = "characters" === zF ? "skin" : zF,
        {
          t: OF
        } = (0, lF.C)(),
        {
          userContext: QF,
          isUserContextUpdating: mF
        } = (0, tF.c)(),
        IF = (0, oF.e)(),
        {
          gameState: MF
        } = (0, XF.p)(["gameState"]),
        [TF, VF] = (0, HF.useState)({}),
        AF = (0, HF.useRef)(TF);
      AF.current = TF;
      const [eF, GF] = (0, HF.useState)({}), [rF, jj] = (0, HF.useState)(null), {
        previewEmote: pj,
        triggerEmote: tj
      } = (0, DF.d)(), Kj = (0, HF.useRef)(qF.r.reduce(((FF, jF) => (FF[jF] = (0, yF.b)(jF), FF)), {})), zj = (0, HF.useRef)(!1), Cj = (0, HF.useRef)(null), qj = (0, HF.useRef)(pj);
      qj.current = pj;
      const gj = (0, HF.useRef)(null),
        ij = (0, HF.useRef)(null);

      function lj() {
        null !== gj.current && (clearTimeout(gj.current), gj.current = null);
        const FF = ij.current;
        null !== FF && (ij.current = null, (0, NF.d)(QF, [
          ["emote", FF]
        ]))
      }

      function sj(FF, jF, pF) {
        var HF, oF, vF;
        Kj.current = {
          ...Kj.current,
          [FF]: jF
        }, IF(), pF && ((0, NF.d)(QF, [
          [FF, jF]
        ]), jj(null));
        const WF = (0, sF.i)(FF, jF);
        if (null !== WF && void 0 !== WF && WF.colourGroup && null !== (HF = fF.c[WF.cosmeticPack].colourGroups) && void 0 !== HF && null !== (oF = HF[WF.colourGroup]) && void 0 !== oF && oF.showSwatchSelector) {
          const pF = (0, sF.g)(jF);
          pF && GF((jF => ({
            ...jF,
            [`${WF.cosmeticPack}_${FF}_${WF.colourGroup}`]: parseInt(pF[1])
          })))
        }
        null !== (vF = Cj.current) && void 0 !== vF && vF.isReady() && Cj.current.updateCosmetic(FF, jF)
      }

      function Zj(FF) {
        VF((jF => {
          const pF = {
            ...jF
          };
          return delete pF[FF], pF
        }))
      }

      function yj(FF, jF) {
        let {
          undoable: pF
        } = jF;
        Object.keys(TF).length > 0 && VF({});
        const HF = (0, Fj.i)(FF, Kj.current, Jj, ((FF, jF) => (0, oj.g)(Rj, FF, jF)));
        pF ? HF.length > 0 && jj({
          kind: "worn",
          outfit: (0, JF.m)(Kj.current)
        }) : jj(null);
        for (const [oF, vF] of HF) sj(oF, vF, !1);
        HF.length > 0 && (0, NF.d)(QF, HF)
      }(0, hF.c)("cosmeticsUpdated", (FF => {
        let jF = !1;
        for (const {
            local: pF,
            Vv: HF,
            Ev: oF
          }
          of FF) {
          if (!pF) return;
          jF = !0, zj.current || sj(HF, oF, !1), IF()
        }
        jF && (zj.current = !0)
      })), (0, HF.useEffect)((() => {
        if (!mF) {
          for (const [FF, jF] of Object.entries(QF.getPlayerCosmetics())) sj(FF, jF, !1);
          IF()
        }
      }), [mF]), (0, HF.useEffect)((() => () => {
        lj()
      }), []);
      const Jj = QF.getOwnedCosmeticPacks(),
        Rj = (0, oj.e)(QF.dailyDrop, Jj),
        Dj = (0, BF.usePurchasesAllowed)(),
        hj = QF.getPlayerRanks(),
        bj = QF === KF.NULL_USER_CONTEXT ? "" : QF.getPlayerName(),
        Oj = null !== (jF = null !== (pF = TF.nameColour) && void 0 !== pF ? pF : QF.getPlayerCosmetics().nameColour) && void 0 !== jF ? jF : gF.d,
        Yj = (0, HF.useMemo)((() => ({
          name: bj,
          ranks: hj,
          nameColour: Oj
        })), [bj, hj, Oj]),
        Xj = Object.keys(sF.f[RF]).filter((FF => {
          const jF = (0, sF.j)(RF, FF),
            pF = (0, aF.L)(RF, FF, Jj);
          return !(jF.purchasable && !pF && !Dj) && (jF.clientSelectable || pF)
        })).sort(((FF, jF) => {
          var pF, HF, oF, vF;
          return (null !== (pF = null === (HF = (0, sF.i)(RF, FF)) || void 0 === HF ? void 0 : HF.clientIdx) && void 0 !== pF ? pF : 0) - (null !== (oF = null === (vF = (0, sF.i)(RF, jF)) || void 0 === vF ? void 0 : vF.clientIdx) && void 0 !== oF ? oF : 0)
        })),
        Qj = new Map;
      for (const HF of Xj) {
        var mj;
        const FF = null === (mj = (0, sF.i)(RF, HF)) || void 0 === mj ? void 0 : mj.cosmeticPack;
        Qj.has(FF) || Qj.set(FF, []), Qj.get(FF).push(HF)
      }
      const Ij = function(FF, jF) {
          const pF = new Set,
            HF = new Set;
          for (const [oF, vF] of Object.entries(sF.f[FF])) {
            if (void 0 === vF.colourGroup) continue;
            const WF = `${vF.cosmeticPack}_${vF.colourGroup}`;
            ((0, Fj.k)(FF, oF, jF) ? HF : pF).add(WF)
          }
          return new Set([...pF].filter((FF => HF.has(FF))))
        }(RF, Jj),
        Mj = new Map;
      for (const [HF, oF] of Qj) {
        const FF = [],
          jF = new Map;
        for (const HF of oF) {
          var Tj, Lj;
          const pF = null !== (Tj = null === (Lj = (0, sF.i)(RF, HF)) || void 0 === Lj ? void 0 : Lj.colourGroup) && void 0 !== Tj ? Tj : null;
          jF.has(pF) || (jF.set(pF, []), FF.push(pF)), jF.get(pF).push(HF)
        }
        const pF = FF.map((FF => {
          var pF;
          const oF = jF.get(FF),
            vF = FF ? null === (pF = fF.c[HF].colourGroups) || void 0 === pF ? void 0 : pF[FF] : void 0,
            WF = !0 === (null === vF || void 0 === vF ? void 0 : vF.showSwatchSelector) && !Ij.has(`${HF}_${FF}`);
          if (WF && vF) {
            var tF;
            const jF = null !== (tF = eF[`${HF}_${RF}_${FF}`]) && void 0 !== tF ? tF : (0, fF.k)(vF.colours);
            return {
              groupName: FF,
              showSwatch: WF,
              cosmetics: oF.filter((FF => {
                const pF = (0, sF.g)(FF);
                return !pF || jF.toString() === pF[1].toString()
              }))
            }
          }
          return {
            groupName: FF,
            cosmetics: oF,
            showSwatch: WF
          }
        }));
        Mj.set(HF, pF)
      }
      const xj = Array.from(Qj.keys()),
        fj = new Map;
      for (const [HF, oF] of Object.entries(ZF.c)) {
        const FF = fF.c[oF.cosmeticPack],
          jF = (0, aF.H)(oF.cosmetics, Jj) || (0, Fj.v)(oF.cosmetics, Jj),
          pF = void 0 !== (0, Fj.e)(HF);
        (FF.clientSelectable || pF || jF) && ((!FF.purchasable && !pF || jF || Dj) && (fj.has(oF.cosmeticPack) || fj.set(oF.cosmeticPack, []), fj.get(oF.cosmeticPack).push([HF, oF])))
      }
      const aj = Array.from(fj.keys()),
        Vj = Dj ? (0, Fj.j)(zF, TF, Jj) : [],
        [Ej, dj] = (0, HF.useState)(!1);

      function nj(FF, jF) {
        const pF = jF === Kj.current[FF],
          HF = TF[FF] === jF,
          oF = (0, Fj.k)(FF, jF, Jj),
          vF = !oF && (0, oj.g)(Rj, FF, jF),
          WF = oF || vF,
          tF = WF || pF ? [] : function(FF, jF, pF) {
            if ("cape" === FF) {
              const {
                needsSuperRankPerks: FF,
                rank: HF
              } = gF.i[jF];
              return [...FF && !(0, iF.d)(pF) ? [iF.v.rank] : [], ...void 0 === HF || pF.includes(HF) ? [] : [HF]]
            }
            return "nameColour" !== FF || (0, uF.Sd)(pF, jF) ? [] : [iF.v.rank]
          }(FF, jF, hj),
          KF = 0 === tF.length;
        return (0, wF.jsx)(oj.c, {
          locked: vF,
          children: (0, wF.jsxs)("div", {
            "data-pad-focusable": !0,
            className: CF()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: pF && !HF,
              TryingOnCharCustomPartWrapper: HF,
              DisabledCharCustomPartWrapper: !KF,
              CharCustomPartWrapperProfileEffect: "profileEffect" === FF
            }),
            onClick: () => {
              if (!KF) return pF = {
                Vv: FF,
                Ev: jF,
                missingRanks: tF,
                playerRanks: hj,
                canBuy: Dj
              }, void SF.NotificationProvider.showCustomPopup({
                body: FF => (0, wF.jsx)(PF, {
                  ...pF,
                  closePopup: FF
                }),
                disableExitButton: !0
              });
              var pF;
              if (WF) VF((pF => {
                if (pF[FF] === jF) {
                  const jF = {
                    ...pF
                  };
                  return delete jF[FF], jF
                }
                return {
                  ...pF,
                  [FF]: jF
                }
              }));
              else {
                var HF;
                if (TF[FF] && Zj(FF), jF === Kj.current[FF]) return;
                null !== (HF = Cj.current) && void 0 !== HF && HF.isReady() && sj(FF, jF, !0)
              }
            },
            children: ["profileEffect" === FF ? (0, wF.jsx)(EF.d, {
              profileEffect: jF,
              name: QF.getPlayerName(),
              cosmetics: QF.getPlayerCosmetics()
            }) : (0, wF.jsx)(UF.d, {
              Vv: FF,
              Ev: jF
            }), WF && (0, wF.jsx)(nF.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, jF)
      }
      return !Ej && (Vj.length > 0 || null !== rF) && dj(!0), (0, wF.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === RF || "nameColour" === RF) && !(0, iF.d)(hj) && (0, wF.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, wF.jsx)(YF.g, {}), OF((0, YF.n)(Date.now()).unlockWithKey), Dj && (0, wF.jsx)(bF.l, {
            onClick: () => {
              kF()
            },
            children: OF("general:getItNow")
          })]
        }), (0, wF.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === zF && (0, wF.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, wF.jsx)(cF, {
              wornOutfit: (0, JF.m)(Kj.current),
              onApply: FF => {
                yj(FF, {
                  undoable: !0
                })
              },
              onOverwrite: (FF, jF) => {
                jj({
                  kind: "slot",
                  slot: FF,
                  outfit: jF
                })
              },
              onDelete: FF => {
                jj((jF => "slot" === (null === jF || void 0 === jF ? void 0 : jF.kind) && jF.slot === FF ? null : jF))
              }
            }), aj.map((FF => {
              const jF = fj.get(FF);
              return (0, wF.jsxs)(vj, {
                pack: FF,
                ownedPacks: Jj,
                showStoreLink: !fF.r.includes(FF) && jF.some((FF => {
                  let [jF, {
                    cosmetics: pF
                  }] = FF;
                  const HF = (0, Fj.e)(jF);
                  return (0, Fj.o)(pF, Jj) && void 0 !== HF && (0, Fj.r)(HF, Jj)
                })),
                children: [(0, wF.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: jF.map((FF => {
                    let [jF, {
                      cosmetics: pF
                    }] = FF;
                    const HF = (0, Fj.o)(pF, Jj),
                      oF = !HF && (0, oj.i)(Rj, pF),
                      vF = HF || oF,
                      WF = (0, JF.d)(pF, TF),
                      tF = !WF && (0, JF.d)(pF, Kj.current);
                    return (0, wF.jsx)(oj.c, {
                      locked: oF,
                      children: (0, wF.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: CF()("CharacterPresetCard", {
                          CharacterPresetCardActive: tF,
                          CharacterPresetCardTryingOn: WF
                        }),
                        onClick: () => {
                          vF && !(0, Fj.v)(pF, Jj) ? function(FF) {
                            (0, JF.d)(FF, TF) ? VF({}): VF({
                              ...FF
                            })
                          }(pF) : yj(pF, {
                            undoable: !0
                          })
                        },
                        children: [(0, wF.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,dF.j)(jF)})`
                          }
                        }), vF && (0, wF.jsx)(nF.e, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, jF)
                  }))
                }), jF.map((FF => {
                  let [jF, {
                    cosmetics: pF
                  }] = FF;
                  return (0, Fj.v)(pF, Jj) && (0, wF.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, Fj.b)(pF).map((FF => {
                      let [jF, pF] = FF;
                      return nj(jF, pF)
                    }))
                  }, jF)
                }))]
              }, FF)
            }))]
          }), "emote" === zF && (0, wF.jsx)(Wj, {
            equippedEmoteIds: (0, yF.g)(Kj.current.emote),
            ownedPacks: Jj,
            canBuy: Dj,
            onUpdateLoadout: FF => {
              const jF = (0, yF.h)(FF);
              var pF;
              Kj.current = {
                ...Kj.current,
                emote: jF
              }, QF.setPlayerCosmetics("emote", jF), IF(), pF = jF, ij.current = pF, null !== gj.current && clearTimeout(gj.current), gj.current = setTimeout(lj, 350)
            },
            onEmoteSelected: tj,
            onEquipPreviewSkin: () => {
              ! function(FF, jF) {
                for (const pF of qF.r)(0, ZF.e)(pF) && FF(pF, "skin" === pF ? "skin_preview" : `${pF}_none`, !1);
                jF()
              }(sj, IF)
            }
          }), "characters" !== zF && "emote" !== zF && (0, wF.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, xj.map((FF => {
              const jF = Mj.get(FF);
              return (0, wF.jsx)(vj, {
                pack: FF,
                ownedPacks: Jj,
                children: jF.map((jF => {
                  var pF;
                  let {
                    groupName: HF,
                    cosmetics: oF,
                    showSwatch: vF
                  } = jF;
                  const WF = HF ? null === (pF = fF.c[FF].colourGroups) || void 0 === pF ? void 0 : pF[HF] : void 0,
                    tF = `${FF}_${RF}_${HF}`;
                  return (0, wF.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [vF && WF && (0, wF.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...WF.colours.map(((FF, jF) => ({
                        color: FF,
                        index: jF
                      })))].sort(((FF, jF) => FF.color.order - jF.color.order)).map((jF => {
                        var pF;
                        let {
                          color: oF,
                          index: vF
                        } = jF;
                        return (0, wF.jsx)("div", {
                          className: CF()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (pF = eF[tF]) && void 0 !== pF ? pF : (0, fF.k)(WF.colours)) === vF
                          }),
                          style: {
                            backgroundColor: `rgb(${oF.rbg.join(",")})`
                          },
                          onClick: () => {
                            var jF;
                            GF((FF => ({
                              ...FF,
                              [tF]: vF
                            })));
                            const pF = TF[RF],
                              oF = pF ? (0, sF.i)(RF, pF) : null,
                              WF = (null === oF || void 0 === oF ? void 0 : oF.cosmeticPack) === FF,
                              KF = WF ? pF : Kj.current[RF],
                              zF = WF ? oF : (0, sF.i)(RF, KF);
                            if ((null === zF || void 0 === zF ? void 0 : zF.cosmeticPack) !== FF) return;
                            if ((null !== (jF = null === zF || void 0 === zF ? void 0 : zF.colourGroup) && void 0 !== jF ? jF : null) !== HF) return;
                            const CF = (0, sF.g)(KF);
                            if (CF) {
                              const FF = `${RF}_${CF[0]}_${vF}`;
                              (0, Fj.k)(RF, FF, Jj) || (0, oj.g)(Rj, RF, FF) ? VF((jF => ({
                                ...jF,
                                [RF]: FF
                              }))): (WF && Zj(RF), sj(RF, FF, !0))
                            }
                          }
                        }, oF.rbg.join())
                      }))
                    }), oF.map((FF => nj(RF, FF)))]
                  }, null !== HF && void 0 !== HF ? HF : "ungrouped")
                }))
              }, FF)
            }))]
          }), (0, wF.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, wF.jsx)(xF.CharacterPreview, {
              ref: Cj,
              forcedCosmetics: TF,
              dC: pj.id,
              emotePlaySeq: pj.seq,
              nametag: Yj,
              onReady: () => {
                for (const FF of qF.r) sj(FF, Kj.current[FF], !1)
              },
              onDrawn: FF => {
                var jF, pF;
                const HF = null === (jF = Cj.current) || void 0 === jF || null === (pF = jF.getDevTools()) || void 0 === pF ? void 0 : pF.canvas(),
                  oF = (FF, jF) => 0 === Object.keys(AF.current).length && JSON.stringify(QF.getPlayerCosmetics()) === FF && qj.current.seq === jF.seq && null === qj.current.id,
                  tF = JSON.stringify(QF.getPlayerCosmetics()),
                  KF = qj.current;
                if (!vF.p || !FF || void 0 === HF || !oF(tF, KF)) return;
                const zF = (0, WF.e)(QF),
                  CF = Cj.current;
                CF.setNametagShown(!1), (0, WF.b)(HF, zF, (() => oF(tF, KF))).catch((FF => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", FF)
                })).finally((() => {
                  CF.setNametagShown(!0)
                }))
              }
            }), Ej && (0, wF.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [Vj.length > 0 && (0, wF.jsx)(Hj, {
                gets: Vj
              }), rF && (0, wF.jsxs)(bF.f, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === rF.kind ? yj(rF.outfit, {
                    undoable: !1
                  }) : (LF.save(rF.slot, rF.outfit), jj(null))
                },
                children: [(0, wF.jsx)(nF.e, {
                  name: "rotate-left"
                }), OF("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  54652: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CharacterPreview: () => lF
    });
    var HF = pF(51),
      oF = pF(4049),
      vF = pF(1371),
      WF = pF(3761),
      tF = pF(36104),
      KF = pF(5225),
      zF = pF(4612),
      CF = pF(1429);
    let qF = null;
    const gF = [],
      iF = .6 * Math.PI,
      lF = (0, HF.memo)((0, HF.forwardRef)((function(FF, jF) {
        let {
          onReady: pF,
          onDrawn: lF,
          onSetupFailed: sF,
          owner: ZF = "other",
          framing: yF = "player",
          forcedCosmetics: JF,
          dC: RF,
          emotePlaySeq: DF,
          turntableFromYaw: hF = null,
          nametag: bF
        } = FF;
        const OF = (0, HF.useRef)(null),
          {
            width: YF,
            height: XF
          } = (0, oF.d)(OF),
          QF = (0, HF.useRef)({
            width: YF,
            height: XF
          });
        QF.current = {
          width: YF,
          height: XF
        };
        const mF = (0, HF.useRef)(null),
          IF = (0, HF.useRef)({}),
          MF = (0, HF.useRef)({}),
          [TF, LF] = (0, HF.useState)(!1),
          xF = (0, HF.useRef)(pF);
        xF.current = pF;
        const fF = (0, HF.useRef)(lF);
        fF.current = lF;
        const aF = (0, HF.useRef)(sF);
        aF.current = sF;
        const VF = (0, HF.useRef)(null),
          EF = (0, HF.useRef)(!1),
          dF = (0, HF.useRef)(bF);
        dF.current = bF;
        const nF = (0, HF.useRef)(!0),
          BF = (0, HF.useRef)(!1),
          AF = (0, HF.useCallback)((() => {
            const FF = mF.current;
            if (!FF || !fF.current || EF.current || !BF.current) return;
            const jF = {};
            VF.current = jF, queueMicrotask((() => {
              if (VF.current !== jF) return;
              const pF = Promise.all(vF.r.map((jF => FF.untilDrawn(jF)))).then((() => !0), (FF => (console.error("Failed to draw the character preview", FF), !1))),
                HF = new Promise((FF => {
                  setTimeout((() => {
                    FF(!1)
                  }), 1e4)
                }));
              Promise.race([pF, HF]).then((pF => {
                const HF = fF.current;
                mF.current === FF && VF.current === jF && !EF.current && HF && (EF.current = !0, HF(pF))
              }))
            }))
          }), []);
        return (0, HF.useImperativeHandle)(jF, (() => {
          const FF = (FF, jF) => {
            var pF;
            (IF.current[FF] = jF, null !== JF && void 0 !== JF && JF[FF]) || (null === (pF = mF.current) || void 0 === pF || pF.setCosmetic(FF, jF), AF())
          };
          return {
            updateCosmetic: FF,
            setAllCosmetics(jF) {
              for (const HF of vF.r) {
                var pF;
                FF(HF, null !== (pF = jF[HF]) && void 0 !== pF ? pF : (0, WF.b)(HF))
              }
            },
            isReady() {
              var FF, jF;
              return null !== (FF = null === (jF = mF.current) || void 0 === jF ? void 0 : jF.isReady()) && void 0 !== FF && FF
            },
            resetCamera() {
              var FF;
              null === (FF = mF.current) || void 0 === FF || FF.resetCamera()
            },
            setOrbit(FF) {
              var jF;
              null === (jF = mF.current) || void 0 === jF || jF.setOrbit(FF)
            },
            turnCamera(FF) {
              var jF;
              const pF = tF.b[yF];
              null === (jF = mF.current) || void 0 === jF || jF.setOrbit({
                ...pF,
                yaw: pF.yaw + FF
              })
            },
            async ensureReadyForCapture(FF) {
              var jF;
              await (null === (jF = mF.current) || void 0 === jF ? void 0 : jF.untilDrawn(FF))
            },
            getDevTools() {
              var FF;
              return null !== (FF = mF.current) && void 0 !== FF && FF.isReady() ? mF.current.dev : null
            },
            setNametagShown(FF) {
              var jF, pF;
              nF.current = FF, null === (jF = mF.current) || void 0 === jF || jF.setNametag(FF && null !== (pF = dF.current) && void 0 !== pF ? pF : null)
            }
          }
        }), [JF, yF, AF]), (0, HF.useEffect)((() => {
          const FF = KF.c.register(ZF);
          let jF = !0;
          const pF = FF => {
            const pF = mF.current,
              HF = tF.f.openCharacter(OF.current, yF);
            if (mF.current = HF, qF = HF, pF) {
              pF.close();
              const {
                width: FF,
                height: jF
              } = QF.current;
              FF > 0 && jF > 0 && HF.resize(FF, jF)
            }
            MF.current = {}, LF(!1), HF.ready.then((() => {
              if (jF && mF.current === HF)
                if (LF(!0), FF) {
                  HF.resetCamera();
                  for (const FF of vF.r) {
                    var pF;
                    HF.setCosmetic(FF, null !== (pF = IF.current[FF]) && void 0 !== pF ? pF : (0, WF.b)(FF))
                  }
                } else xF.current()
            })).catch((FF => {
              var pF;
              (console.error("Failed to set up the character preview", FF), jF && mF.current === HF) && (null === (pF = aF.current) || void 0 === pF || pF.call(aF))
            }))
          };
          pF(!1);
          const HF = {
            reopen: () => {
              pF(!0)
            }
          };
          return gF.push(HF), () => {
            jF = !1, FF();
            const pF = mF.current;
            qF === pF && (pF.resetCamera(), qF = null), pF.close(), mF.current = null;
            const oF = gF.indexOf(HF);
            if (gF.splice(oF, 1), oF === gF.length && oF > 0) {
              const FF = gF[oF - 1];
              queueMicrotask((() => {
                gF.at(-1) === FF && null === qF && tF.f.sharesCharacter() && FF.reopen()
              }))
            }
          }
        }), []), (0, HF.useEffect)((() => {
          YF <= 0 || XF <= 0 || mF.current.resize(YF, XF)
        }), [YF, XF]), (0, HF.useEffect)((() => {
          if (!TF) return;
          const FF = MF.current;
          for (const jF of vF.r) {
            const pF = null === JF || void 0 === JF ? void 0 : JF[jF],
              HF = FF[jF];
            pF && pF !== HF ? mF.current.setCosmetic(jF, pF) : !pF && HF && IF.current[jF] && mF.current.setCosmetic(jF, IF.current[jF])
          }
          MF.current = {
            ...JF
          }, BF.current = !0, AF()
        }), [JF, TF, AF]), (0, HF.useEffect)((() => {
          TF && mF.current.playEmote(null !== RF && void 0 !== RF ? RF : null)
        }), [RF, DF, TF]), (0, HF.useEffect)((() => {
          TF && nF.current && mF.current.setNametag(null !== bF && void 0 !== bF ? bF : null)
        }), [bF, TF]), (0, HF.useEffect)((() => {
          if (!TF || null === hF) return;
          const FF = mF.current,
            {
              pitch: jF,
              radius: pF
            } = tF.b[yF];
          if ((0, zF.b)()) return FF.setOrbit({
            yaw: hF + iF,
            pitch: jF,
            radius: pF
          }), () => {
            qF === FF && FF.resetCamera()
          };
          const HF = performance.now();
          let oF = 0;
          const vF = WF => {
            mF.current === FF && (FF.setOrbit({
              yaw: hF + (WF - HF) / 6e3 * 2 * Math.PI,
              pitch: jF,
              radius: pF
            }), oF = requestAnimationFrame(vF))
          };
          return oF = requestAnimationFrame(vF), () => {
            cancelAnimationFrame(oF), qF === FF && FF.resetCamera()
          }
        }), [TF, hF]), (0, CF.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: OF
        })
      })))
  },
  36162: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => gF,
      e: () => zF,
      g: () => CF,
      i: () => qF
    });
    var HF = pF(3753),
      oF = pF(3758),
      vF = pF(1587),
      WF = pF(1314),
      tF = pF(1247),
      KF = pF(1429);

    function zF(FF, jF) {
      return null === FF ? null : {
        collected: new Set(FF.collected),
        ownedPacks: jF
      }
    }

    function CF(FF, jF, pF) {
      return null !== FF && !(0, HF.f)(oF.d, jF, pF, FF.collected, FF.ownedPacks)
    }

    function qF(FF, jF) {
      return Object.entries(jF).some((jF => {
        let [pF, HF] = jF;
        return CF(FF, pF, HF)
      }))
    }

    function gF(FF) {
      let {
        locked: jF,
        children: pF
      } = FF;
      return jF ? (0, KF.jsx)(iF, {
        children: pF
      }) : pF
    }

    function iF(FF) {
      var jF;
      let {
        children: pF
      } = FF;
      const {
        t: HF
      } = (0, WF.C)(), {
        userContext: oF
      } = (0, tF.c)(), zF = null !== (jF = oF.dailyDrop) && void 0 !== jF && jF.hidden ? HF("dailyDrop:lockedFromHidden") : HF("dailyDrop:lockedFrom");
      return (0, KF.jsx)(vF.f, {
        tooltipInner: (0, KF.jsx)(KF.Fragment, {
          children: zF
        }),
        children: pF
      })
    }
  },
  36146: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(2223),
      oF = pF(1712);
    const vF = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(FF, jF) {
        FF !== this.userContext && this.sendHeld(), this.userContext = FF;
        for (const [HF, oF] of jF) this.pending.set(HF, oF);
        if (null !== this.timer) return;
        const pF = this.lastSentAt + 1100 - Date.now();
        pF <= 0 ? this.send(FF) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), pF), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(FF) {
        const jF = Array.from(this.pending, (FF => {
          let [jF, pF] = FF;
          return {
            Vv: jF,
            Ev: pF
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), oF.e.updateCosmetics(FF, jF).catch((FF => {
          console.error("Failed to update cosmetics", FF)
        }))
      }
    };

    function WF(FF, jF) {
      for (const [pF, HF] of jF) FF.setPlayerCosmetics(pF, HF);
      if (null === HF.gameBridge.latest("connectedGame").websocketUrl) vF.save(FF, jF);
      else
        for (const [pF, oF] of jF) HF.gameBridge.send("updateMyCosmetic", {
          Vv: pF,
          Ev: oF
        })
    }
  },
  36153: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => gF,
      e: () => lF,
      i: () => CF,
      j: () => yF,
      k: () => zF,
      o: () => qF,
      r: () => sF,
      v: () => iF
    });
    var HF = pF(3223),
      oF = pF(1775),
      vF = pF(3232),
      WF = pF(1777),
      tF = pF(36155),
      KF = pF(1371);

    function zF(FF, jF, pF) {
      return !(0, HF.x)(FF, jF) && !(0, HF.L)(FF, jF, pF)
    }

    function CF(FF, jF, pF, HF) {
      return Object.entries(FF).filter((FF => {
        let [oF, vF] = FF;
        return jF[oF] !== vF && !zF(oF, vF, pF) && !HF(oF, vF)
      }))
    }

    function qF(FF, jF) {
      return !(0, HF.H)(FF, jF)
    }

    function gF(FF) {
      return Object.entries(FF).filter((FF => {
        let [jF, pF] = FF;
        return !(0, HF.x)(jF, pF)
      }))
    }

    function iF(FF, jF) {
      return qF(FF, jF) && gF(FF).some((FF => {
        let [pF, oF] = FF;
        return (0, HF.L)(pF, oF, jF)
      }))
    }

    function lF(FF) {
      return oF.p.find((jF => (0, oF.g)(jF) === FF))
    }

    function sF(FF, jF) {
      return oF.t.includes(FF) && null === (0, HF.m)(FF, jF)
    }

    function ZF(FF, jF, pF) {
      var oF;
      if (!zF(FF, jF, pF)) return null;
      const WF = (0, vF.i)(FF, jF).cosmeticPack;
      return sF(WF, pF) ? WF : null !== (oF = (0, HF.f)(FF, jF).find((FF => sF(FF, pF)))) && void 0 !== oF ? oF : null
    }

    function yF(FF, jF, pF) {
      const vF = function(FF, jF) {
          for (const [oF, vF] of Object.entries(WF.c)) {
            var pF;
            if (!(0, tF.d)(vF.cosmetics, FF) || !qF(vF.cosmetics, jF)) continue;
            const WF = null !== (pF = lF(oF)) && void 0 !== pF ? pF : vF.cosmeticPack;
            if (Object.entries(vF.cosmetics).every((FF => {
                let [pF, oF] = FF;
                return !zF(pF, oF, jF) || (0, HF.b)(WF, pF, oF)
              })) && sF(WF, jF)) return WF
          }
          return null
        }(jF, pF),
        CF = null === vF ? [] : [{
          kind: "characters",
          pack: vF
        }],
        gF = "characters" === FF ? KF.r : [FF, ...KF.r.filter((jF => jF !== FF))];
      for (const WF of gF) {
        const FF = jF[WF];
        if (void 0 === FF || null !== vF && (0, HF.b)(vF, WF, FF)) continue;
        const tF = ZF(WF, FF, pF);
        if (null === tF) continue;
        const KF = void 0 === (0, oF.g)(tF) ? -1 : CF.findIndex((FF => FF.pack === tF)); - 1 === KF ? CF.push({
          kind: WF,
          pack: tF
        }) : CF[KF] = {
          kind: "characters",
          pack: tF
        }
      }
      return CF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);