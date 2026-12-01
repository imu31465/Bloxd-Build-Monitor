export const id = 244;
export const ids = [244, 625];
export const modules = {
  54905: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CharacterCustomisationUI: () => QM
    });
    var Be = Pe(59),
      fe = Pe(3159),
      Ee = Pe(4928),
      Ne = Pe(4908),
      Qe = Pe(1272),
      Fe = Pe(1276),
      ge = Pe(1251),
      Ue = Pe.n(ge),
      Ke = Pe(1408),
      ke = Pe(651),
      ie = Pe(638),
      de = Pe(1355),
      me = Pe(3248),
      Oe = Pe(1820),
      Re = Pe(3738),
      ue = Pe(36244),
      Ze = Pe(3252),
      Se = Pe(4515),
      re = Pe(2306),
      Ie = Pe(1702),
      De = Pe(3194),
      be = Pe(3416),
      ve = Pe(24),
      ne = Pe(3797),
      Ae = Pe(1754),
      ae = Pe(2193);
    class oe {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(ee) {
        null !== ee && ee !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = ee)
      }
      isFor(ee) {
        return null === this.accountId || this.accountId === ee
      }
      overlay(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ee.map(((ee, Pe) => {
          var Be, fe;
          return null !== (Be = null !== (fe = this.slots.get(Pe)) && void 0 !== fe ? fe : Me.get(Pe)) && void 0 !== Be ? Be : ee
        }))
      }
    }
    class we extends ne.b {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new oe;
        super("saved outfits", (async Me => {
          const Pe = ee.isFor(Me.whamm),
            Be = new Map(ee.slots),
            fe = await Ae.e.getSavedOutfits(Me);
          return Pe ? ee.overlay(fe, Be) : fe
        })), this.unsaved = ee, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ee, Me) {
        var Pe, Be;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ee)) || this.unsaved.before.set(ee, null !== (Pe = null === (Be = this.getState().data) || void 0 === Be ? void 0 : Be[ee]) && void 0 !== Pe ? Pe : {});
        this.unsaved.slots.set(ee, Me), this.update((Pe => Pe.map(((Pe, Be) => Be === ee ? Me : Pe)))), this.sending || this.sendUnsaved()
      }
      clear(ee) {
        this.save(ee, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ee = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Pe = new Map(this.unsaved.slots);
          let Be = this.getState().accountId;
          try {
            const ee = await Fe.userContextManager.getCurrentUserContext();
            if (Be = ee.whamm, this.unsaved.moveTo(ee.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Me,
              data: fe
            } = this.getState();
            let Ee = fe;
            Me === ee.whamm && null !== Ee || (Ee = this.unsaved.overlay(await Ae.e.getSavedOutfits(ee)), this.refresh()), await Ae.e.setSavedOutfits(ee, Ee), this.unsaved.isFor(ee.whamm) && Ee.forEach(((ee, Me) => {
              const Be = this.unsaved.slots.get(Me);
              void 0 === Be || Be === Pe.get(Me) ? this.unsaved.before.delete(Me) : this.unsaved.before.set(Me, ee)
            }))
          } catch (Me) {
            if (console.error("Failed to save outfits", Me), this.getState().accountId === Be && [...this.unsaved.slots].every((ee => {
                let [Me, Be] = ee;
                return Pe.get(Me) === Be
              }))) {
              const Me = [...Pe.values()].every(ue.n);
              ae.h.showMessage({
                translationKey: Me ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Be = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ee => ee.map(((ee, Me) => {
                var Pe;
                return null !== (Pe = Be.get(Me)) && void 0 !== Pe ? Pe : ee
              })))), ee = !0
            }
          }
          for (const [ee, Me] of Pe) this.unsaved.slots.get(ee) === Me && this.unsaved.slots.delete(ee)
        }
        this.sending = !1, ee && this.refresh()
      }
    }
    const Je = new we;
    var Xe = Pe(54912),
      le = Pe(1814),
      Ge = Pe(3239),
      Ve = Pe(4286),
      ye = Pe(4511),
      Le = Pe(3201),
      Ce = Pe(1585);
    Pe(36198), Pe(4517);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Pe(5171);
    var We = Pe(3168),
      Ye = Pe(4531),
      Te = Pe(4534),
      xe = Pe(1617),
      He = Pe(3448),
      qe = Pe(1605),
      ze = Pe(1456);

    function pe(ee) {
      let {
        wornOutfit: Me,
        onApply: Pe,
        onOverwrite: fe,
        onDelete: Ee
      } = ee;
      const {
        t: Ne
      } = (0, de.A)(), {
        accountId: Fe,
        data: ge
      } = (0, ne.f)(Je, !1), {
        userContext: Ke
      } = (0, Qe.c)();

      function ke(ee) {
        var Pe;
        return (0, ue.e)(null !== (Pe = Je.getState().data) && void 0 !== Pe ? Pe : [], Me, ee) ? (ae.h.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (Je.save(ee, Me), !0)
      }
      return (0, Be.useEffect)((() => {
        Je.ensureLoaded()
      }), []), null === ge || Fe !== Ke.whamm ? null : (0, ze.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, ze.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, ze.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: Ne("homePage:myOutfits")
          })
        }), (0, ze.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: ge.map(((ee, Be) => {
            const Qe = (0, ue.n)(ee);
            return (0, ze.jsxs)("div", {
              className: Ue()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Qe
              }),
              children: [(0, ze.jsxs)("div", {
                ...(0, Ie.ab)(),
                role: Qe ? "button" : "link",
                "data-pad-focusable": !0,
                className: Ue()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Qe,
                  CharacterPresetCardActive: !Qe && (0, ue.i)(ee, Me)
                }),
                onClick: () => {
                  Qe ? ke(Be) : Pe(ee)
                },
                children: [Qe && (0, ze.jsxs)(ze.Fragment, {
                  children: [(0, ze.jsx)(Ce.c, {
                    name: "plus"
                  }), Ne("homePage:saveOutfit")]
                }), !Qe && (0, ze.jsxs)(ze.Fragment, {
                  children: [(0, ze.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, ze.jsx)(He.c, {
                      cosmetics: ee
                    })
                  }), (0, ze.jsx)(Ie.S, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, ue.i)(Me, ee) || ke(Be) && fe(Be, ee)
                    },
                    children: Ne("general:save")
                  })]
                })]
              }), !Qe && (0, ze.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Ne("general:delete"),
                title: Ne("general:delete"),
                onClick: () => {
                  !async function(ee, Me) {
                    const Pe = await qe.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: Be,
                        data: fe
                      } = Je.getState();
                    !0 === Pe && Be === Fe && null !== fe && (0, ue.j)(fe[ee], Me) && (Je.clear(ee), Ee(ee))
                  }(Be, ee)
                },
                children: (0, ze.jsx)(Ce.c, {
                  name: "trash-can"
                })
              })]
            }, Be)
          }))
        })]
      })
    }
    var ce = Pe(349),
      je = Pe(1612);

    function se() {
      (0, De.n)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function he(ee) {
      let {
        lE: Me,
        GE: Pe,
        missingRanks: Be,
        playerRanks: fe,
        canBuy: Ee,
        closePopup: Ne
      } = ee;
      const {
        t: Qe
      } = (0, de.A)(), Fe = (0, be.s)(Date.now()), ge = ie.s.find((ee => fe.includes(ee.rank))), Ue = Qe((void 0 === ge ? Fe : (0, be.l)(ge.id)).nameKey), {
        title: Ke,
        subtitle: me,
        textOpts: Oe,
        soldRankUnlocks: Re
      } = function(ee, Me, Pe, Be) {
        const fe = ee.find((ee => !(0, ie.i)(ie.s, ee)));
        if (void 0 === fe) return {
          title: Pe.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === fe) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Be
            }
          },
          soldRankUnlocks: !1
        };
        const Ee = {
          rank: ke.f[fe].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Me.some(ke.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Ee,
            subtitle: {
              ...Ee,
              tierRank: Be
            }
          },
          soldRankUnlocks: !1
        }
      }(Be, fe, Fe, Ue), ue = Ee && Re;
      return (0, ze.jsx)(je.j, {
        className: "RankLockedCosmeticPopup",
        title: Ke,
        subtitle: me,
        textOpts: Oe,
        confirm: ue ? {
          text: "general:getItNow",
          onClick: () => {
            Ne(), se()
          }
        } : {
          text: "general:ok",
          onClick: Ne
        },
        cancel: ue ? {
          text: "general:cancel",
          onClick: Ne
        } : void 0,
        children: (0, ze.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, ze.jsx)(Te.d, {
            lE: Me,
            GE: Pe
          })
        })
      })
    }
    var te = Pe(36237),
      eM = Pe(36239),
      MM = Pe(3306);
    const PM = {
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

    function BM(ee) {
      let {
        gets: Me
      } = ee;
      const {
        t: Pe
      } = (0, de.A)();
      return (0, ze.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: Me.map((ee => {
          let {
            kind: Me,
            pack: Be
          } = ee;
          return (0, ze.jsxs)(Ie.o, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, Ve.h)(Be, "triedOnGet")
            },
            children: [(0, ze.jsx)(Ce.c, {
              name: "store"
            }), "characters" === Me ? Pe("homePage:getPack", {
              name: (0, MM.g)(Be)
            }) : Pe(PM[Me])]
          }, Me + Be)
        }))
      })
    }
    var fM = Pe(36250);

    function EM(ee) {
      let {
        pack: Me,
        ownedPacks: Pe,
        showStoreLink: Be = !1,
        children: fe
      } = ee;
      const {
        t: Ee
      } = (0, de.A)(), Ne = le.e[Me].purchasable && !Pe.includes(Me) && le.p.includes(Me), Qe = Ve.j[Me];
      return (0, ze.jsxs)("div", {
        className: Ue()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: Ne
        }),
        children: [Qe && (0, ze.jsx)(Qe, {}), (0, ze.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, ze.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, MM.g)(Me)
          }), (Ne || Be) && (0, ze.jsxs)(Ie.H, {
            onClick: () => {
              Ne ? (0, Ve.h)(Me) : (0, De.n)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, ze.jsx)(Ce.c, {
              name: "store"
            }), " ", Ee("general:viewInShop")]
          })]
        }), Ne && "bee" === Me && (0, ze.jsx)(Ve.b, {}), fe]
      })
    }

    function NM(ee) {
      let {
        equippedEmoteIds: Me,
        ownedPacks: Pe,
        canBuy: Be,
        onUpdateLoadout: fe,
        onEmoteSelected: Ee,
        onEquipPreviewSkin: Ne
      } = ee;
      const {
        t: Qe
      } = (0, de.A)(), Fe = new Set(Me), ge = new Map, ke = Object.keys(me.h.emote).sort(((ee, Me) => {
        var Pe, Be, fe, Ee;
        return (null !== (Pe = null === (Be = (0, me.p)("emote", ee)) || void 0 === Be ? void 0 : Be.clientIdx) && void 0 !== Pe ? Pe : 0) - (null !== (fe = null === (Ee = (0, me.p)("emote", Me)) || void 0 === Ee ? void 0 : Ee.clientIdx) && void 0 !== fe ? fe : 0)
      })).filter((ee => {
        const Me = (0, me.q)("emote", ee),
          fe = (0, Ge.A)("emote", ee, Pe);
        return !(Me.purchasable && !fe && !Be) && (Me.clientSelectable || fe)
      }));
      for (const Ue of ke) {
        const ee = (0, me.p)("emote", Ue).cosmeticPack;
        ge.has(ee) || ge.set(ee, []), ge.get(ee).push(Ue)
      }
      const ie = Array.from(ge.keys());
      return (0, ze.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, ze.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, ze.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Qe("emotes:equippedCount", {
              count: Me.length,
              max: Ke.n
            })
          }), (0, ze.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Qe("emotes:loadoutHint")
          })]
        }), ie.map((ee => {
          const Be = ge.get(ee);
          return (0, ze.jsx)(EM, {
            pack: ee,
            ownedPacks: Pe,
            children: (0, ze.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: Be.map((ee => {
                var Be;
                const Ne = Me.indexOf(ee),
                  ge = -1 !== Ne,
                  ke = Me.length >= Ke.n,
                  ie = (0, eM.o)("emote", ee, Pe),
                  de = ie || !ge && ke,
                  me = (0, Ze.f)(ee);
                return (0, ze.jsxs)("div", {
                  className: Ue()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: ge
                  }),
                  onClick: () => {
                    Ee(ee)
                  },
                  children: [(0, ze.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, ze.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,Ye.d)("emote",ee)})`
                      },
                      "aria-hidden": !0
                    }), (0, ze.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (Be = null === me || void 0 === me ? void 0 : me.displayName) && void 0 !== Be ? Be : ee
                    })]
                  }), (0, ze.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [ge && (0, ze.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: Ne + 1
                    }), ie && (0, ze.jsx)(Ce.c, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, ze.jsx)(xe.g, {
                      tooltipInner: (0, ze.jsx)(ze.Fragment, {
                        children: Qe(ge ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, ze.jsx)("div", {
                        className: Ue()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: de,
                          EmoteCustomPartToggleEquipped: ge
                        }),
                        onClick: Pe => {
                          Pe.stopPropagation(), de || function(ee) {
                            Fe.has(ee) ? fe(Me.filter((Me => Me !== ee))) : Me.length >= Ke.n || fe([...Me, ee])
                          }(ee)
                        },
                        children: (0, ze.jsx)(Ce.c, {
                          name: ge ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, ee)
              }))
            })
          }, ee)
        }))]
      })
    }
    const QM = (0, Be.memo)((function(ee) {
      var Me, Pe;
      let {
        selectedTab: ge
      } = ee;
      const Ze = "characters" === ge ? "skin" : ge,
        {
          t: De
        } = (0, de.A)(),
        {
          userContext: ne,
          isUserContextUpdating: Ae
        } = (0, Qe.c)(),
        ae = (0, fe.c)(),
        {
          gameState: oe
        } = (0, ve.o)(["gameState"]),
        [we, Ve] = (0, Be.useState)({}),
        Ye = (0, Be.useRef)(we);
      Ye.current = we;
      const [xe, He] = (0, Be.useState)({}), [je, MM] = (0, Be.useState)(null), {
        previewEmote: PM,
        triggerEmote: QM
      } = (0, Se.b)(), FM = (0, Be.useRef)(Ke.u.reduce(((ee, Me) => (ee[Me] = (0, Re.b)(Me), ee)), {})), gM = (0, Be.useRef)(!1), UM = (0, Be.useRef)(null), KM = (0, Be.useRef)(PM);
      KM.current = PM;
      const kM = (0, Be.useRef)(null),
        iM = (0, Be.useRef)(null);

      function dM() {
        null !== kM.current && (clearTimeout(kM.current), kM.current = null);
        const ee = iM.current;
        null !== ee && (iM.current = null, (0, te.d)(ne, [
          ["emote", ee]
        ]))
      }

      function mM(ee, Me, Pe) {
        var Be, fe, Ee;
        FM.current = {
          ...FM.current,
          [ee]: Me
        }, ae(), Pe && ((0, te.d)(ne, [
          [ee, Me]
        ]), MM(null));
        const Ne = (0, me.p)(ee, Me);
        if (null !== Ne && void 0 !== Ne && Ne.colourGroup && null !== (Be = le.e[Ne.cosmeticPack].colourGroups) && void 0 !== Be && null !== (fe = Be[Ne.colourGroup]) && void 0 !== fe && fe.showSwatchSelector) {
          const Pe = (0, me.l)(Me);
          Pe && He((Me => ({
            ...Me,
            [`${Ne.cosmeticPack}_${ee}_${Ne.colourGroup}`]: parseInt(Pe[1])
          })))
        }
        null !== (Ee = UM.current) && void 0 !== Ee && Ee.isReady() && UM.current.updateCosmetic(ee, Me)
      }

      function OM(ee) {
        Ve((Me => {
          const Pe = {
            ...Me
          };
          return delete Pe[ee], Pe
        }))
      }

      function RM(ee, Me) {
        let {
          undoable: Pe
        } = Me;
        Object.keys(we).length > 0 && Ve({});
        const Be = (0, eM.j)(ee, FM.current, uM, ((ee, Me) => (0, fM.l)(ZM, ee, Me)));
        Pe ? Be.length > 0 && MM({
          kind: "worn",
          outfit: (0, ue.r)(FM.current)
        }) : MM(null);
        for (const [fe, Ee] of Be) mM(fe, Ee, !1);
        Be.length > 0 && (0, te.d)(ne, Be)
      }(0, re.b)("cosmeticsUpdated", (ee => {
        let Me = !1;
        for (const {
            local: Pe,
            lE: Be,
            GE: fe
          }
          of ee) {
          if (!Pe) return;
          Me = !0, gM.current || mM(Be, fe, !1), ae()
        }
        Me && (gM.current = !0)
      })), (0, Be.useEffect)((() => {
        if (!Ae) {
          for (const [ee, Me] of Object.entries(ne.getPlayerCosmetics())) mM(ee, Me, !1);
          ae()
        }
      }), [Ae]), (0, Be.useEffect)((() => () => {
        dM()
      }), []);
      const uM = ne.getOwnedCosmeticPacks(),
        ZM = (0, fM.i)(ne.dailyDrop, uM),
        SM = (0, We.usePurchasesAllowed)(),
        rM = ne.getPlayerRanks(),
        IM = ne === Fe.NULL_USER_CONTEXT ? "" : ne.getPlayerName(),
        DM = null !== (Me = null !== (Pe = we.nameColour) && void 0 !== Pe ? Pe : ne.getPlayerCosmetics().nameColour) && void 0 !== Me ? Me : ke.c,
        bM = (0, Be.useMemo)((() => ({
          name: IM,
          ranks: rM,
          nameColour: DM
        })), [IM, rM, DM]),
        vM = Object.keys(me.h[Ze]).filter((ee => {
          const Me = (0, me.q)(Ze, ee),
            Pe = (0, Ge.A)(Ze, ee, uM);
          return !(Me.purchasable && !Pe && !SM) && (Me.clientSelectable || Pe)
        })).sort(((ee, Me) => {
          var Pe, Be, fe, Ee;
          return (null !== (Pe = null === (Be = (0, me.p)(Ze, ee)) || void 0 === Be ? void 0 : Be.clientIdx) && void 0 !== Pe ? Pe : 0) - (null !== (fe = null === (Ee = (0, me.p)(Ze, Me)) || void 0 === Ee ? void 0 : Ee.clientIdx) && void 0 !== fe ? fe : 0)
        })),
        nM = new Map;
      for (const Be of vM) {
        var AM;
        const ee = null === (AM = (0, me.p)(Ze, Be)) || void 0 === AM ? void 0 : AM.cosmeticPack;
        nM.has(ee) || nM.set(ee, []), nM.get(ee).push(Be)
      }
      const aM = function(ee, Me) {
          const Pe = new Set,
            Be = new Set;
          for (const [fe, Ee] of Object.entries(me.h[ee])) {
            if (void 0 === Ee.colourGroup) continue;
            const Ne = `${Ee.cosmeticPack}_${Ee.colourGroup}`;
            ((0, eM.o)(ee, fe, Me) ? Be : Pe).add(Ne)
          }
          return new Set([...Pe].filter((ee => Be.has(ee))))
        }(Ze, uM),
        oM = new Map;
      for (const [Be, fe] of nM) {
        const ee = [],
          Me = new Map;
        for (const Be of fe) {
          var wM, JM;
          const Pe = null !== (wM = null === (JM = (0, me.p)(Ze, Be)) || void 0 === JM ? void 0 : JM.colourGroup) && void 0 !== wM ? wM : null;
          Me.has(Pe) || (Me.set(Pe, []), ee.push(Pe)), Me.get(Pe).push(Be)
        }
        const Pe = ee.map((ee => {
          var Pe;
          const fe = Me.get(ee),
            Ee = ee ? null === (Pe = le.e[Be].colourGroups) || void 0 === Pe ? void 0 : Pe[ee] : void 0,
            Ne = !0 === (null === Ee || void 0 === Ee ? void 0 : Ee.showSwatchSelector) && !aM.has(`${Be}_${ee}`);
          if (Ne && Ee) {
            var Qe;
            const Me = null !== (Qe = xe[`${Be}_${Ze}_${ee}`]) && void 0 !== Qe ? Qe : (0, le.k)(Ee.colours);
            return {
              groupName: ee,
              showSwatch: Ne,
              cosmetics: fe.filter((ee => {
                const Pe = (0, me.l)(ee);
                return !Pe || Me.toString() === Pe[1].toString()
              }))
            }
          }
          return {
            groupName: ee,
            cosmetics: fe,
            showSwatch: Ne
          }
        }));
        oM.set(Be, Pe)
      }
      const XM = Array.from(nM.keys()),
        lM = new Map;
      for (const [Be, fe] of Object.entries(Oe.e)) {
        const ee = le.e[fe.cosmeticPack],
          Me = (0, Ge.x)(fe.cosmetics, uM) || (0, eM.x)(fe.cosmetics, uM),
          Pe = void 0 !== (0, eM.f)(Be);
        (ee.clientSelectable || Pe || Me) && ((!ee.purchasable && !Pe || Me || SM) && (lM.has(fe.cosmeticPack) || lM.set(fe.cosmeticPack, []), lM.get(fe.cosmeticPack).push([Be, fe])))
      }
      const GM = Array.from(lM.keys()),
        VM = SM ? (0, eM.m)(ge, we, uM) : [],
        [yM, LM] = (0, Be.useState)(!1);

      function CM(ee, Me) {
        const Pe = Me === FM.current[ee],
          Be = we[ee] === Me,
          fe = (0, eM.o)(ee, Me, uM),
          Ee = !fe && (0, fM.l)(ZM, ee, Me),
          Ne = fe || Ee,
          Qe = Ne || Pe ? [] : function(ee, Me, Pe) {
            if ("cape" === ee) {
              const {
                needsSuperRankPerks: ee,
                rank: Be
              } = ke.e[Me];
              return [...ee && !(0, ie.c)(Pe) ? [ie.w.rank] : [], ...void 0 === Be || Pe.includes(Be) ? [] : [Be]]
            }
            return "nameColour" !== ee || (0, ce.Ud)(Pe, Me) ? [] : [ie.w.rank]
          }(ee, Me, rM),
          Fe = 0 === Qe.length;
        return (0, ze.jsx)(fM.e, {
          locked: Ee,
          children: (0, ze.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Ue()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: Pe && !Be,
              TryingOnCharCustomPartWrapper: Be,
              DisabledCharCustomPartWrapper: !Fe,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ee
            }),
            onClick: () => {
              if (!Fe) return Pe = {
                lE: ee,
                GE: Me,
                missingRanks: Qe,
                playerRanks: rM,
                canBuy: SM
              }, void qe.NotificationProvider.showCustomPopup({
                body: ee => (0, ze.jsx)(he, {
                  ...Pe,
                  closePopup: ee
                }),
                disableExitButton: !0
              });
              var Pe;
              if (Ne) Ve((Pe => {
                if (Pe[ee] === Me) {
                  const Me = {
                    ...Pe
                  };
                  return delete Me[ee], Me
                }
                return {
                  ...Pe,
                  [ee]: Me
                }
              }));
              else {
                var Be;
                if (we[ee] && OM(ee), Me === FM.current[ee]) return;
                null !== (Be = UM.current) && void 0 !== Be && Be.isReady() && mM(ee, Me, !0)
              }
            },
            children: ["profileEffect" === ee ? (0, ze.jsx)(ye.e, {
              profileEffect: Me,
              name: ne.getPlayerName(),
              cosmetics: ne.getPlayerCosmetics()
            }) : (0, ze.jsx)(Te.d, {
              lE: ee,
              GE: Me
            }), Ne && (0, ze.jsx)(Ce.c, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, Me)
      }
      return !yM && (VM.length > 0 || null !== je) && LM(!0), (0, ze.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === Ze || "nameColour" === Ze) && !(0, ie.c)(rM) && (0, ze.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, ze.jsx)(be.e, {}), De((0, be.s)(Date.now()).unlockWithKey), SM && (0, ze.jsx)(Ie.o, {
            onClick: () => {
              se()
            },
            children: De("general:getItNow")
          })]
        }), (0, ze.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === ge && (0, ze.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, ze.jsx)(pe, {
              wornOutfit: (0, ue.r)(FM.current),
              onApply: ee => {
                RM(ee, {
                  undoable: !0
                })
              },
              onOverwrite: (ee, Me) => {
                MM({
                  kind: "slot",
                  slot: ee,
                  outfit: Me
                })
              },
              onDelete: ee => {
                MM((Me => "slot" === (null === Me || void 0 === Me ? void 0 : Me.kind) && Me.slot === ee ? null : Me))
              }
            }), GM.map((ee => {
              const Me = lM.get(ee);
              return (0, ze.jsxs)(EM, {
                pack: ee,
                ownedPacks: uM,
                showStoreLink: !le.o.includes(ee) && Me.some((ee => {
                  let [Me, {
                    cosmetics: Pe
                  }] = ee;
                  const Be = (0, eM.f)(Me);
                  return (0, eM.q)(Pe, uM) && void 0 !== Be && (0, eM.t)(Be, uM)
                })),
                children: [(0, ze.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: Me.map((ee => {
                    let [Me, {
                      cosmetics: Pe
                    }] = ee;
                    const Be = (0, eM.q)(Pe, uM),
                      fe = !Be && (0, fM.o)(ZM, Pe),
                      Ee = Be || fe,
                      Ne = (0, ue.i)(Pe, we),
                      Qe = !Ne && (0, ue.i)(Pe, FM.current);
                    return (0, ze.jsx)(fM.e, {
                      locked: fe,
                      children: (0, ze.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: Ue()("CharacterPresetCard", {
                          CharacterPresetCardActive: Qe,
                          CharacterPresetCardTryingOn: Ne
                        }),
                        onClick: () => {
                          Ee && !(0, eM.x)(Pe, uM) ? function(ee) {
                            (0, ue.i)(ee, we) ? Ve({}): Ve({
                              ...ee
                            })
                          }(Pe) : RM(Pe, {
                            undoable: !0
                          })
                        },
                        children: [(0, ze.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,Le.l)(Me)})`
                          }
                        }), Ee && (0, ze.jsx)(Ce.c, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, Me)
                  }))
                }), Me.map((ee => {
                  let [Me, {
                    cosmetics: Pe
                  }] = ee;
                  return (0, eM.x)(Pe, uM) && (0, ze.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, eM.e)(Pe).map((ee => {
                      let [Me, Pe] = ee;
                      return CM(Me, Pe)
                    }))
                  }, Me)
                }))]
              }, ee)
            }))]
          }), "emote" === ge && (0, ze.jsx)(NM, {
            equippedEmoteIds: (0, Re.h)(FM.current.emote),
            ownedPacks: uM,
            canBuy: SM,
            onUpdateLoadout: ee => {
              const Me = (0, Re.j)(ee);
              var Pe;
              FM.current = {
                ...FM.current,
                emote: Me
              }, ne.setPlayerCosmetics("emote", Me), ae(), Pe = Me, iM.current = Pe, null !== kM.current && clearTimeout(kM.current), kM.current = setTimeout(dM, 350)
            },
            onEmoteSelected: QM,
            onEquipPreviewSkin: () => {
              ! function(ee, Me) {
                for (const Pe of Ke.u)(0, Oe.i)(Pe) && ee(Pe, "skin" === Pe ? "skin_preview" : `${Pe}_none`, !1);
                Me()
              }(mM, ae)
            }
          }), "characters" !== ge && "emote" !== ge && (0, ze.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, XM.map((ee => {
              const Me = oM.get(ee);
              return (0, ze.jsx)(EM, {
                pack: ee,
                ownedPacks: uM,
                children: Me.map((Me => {
                  var Pe;
                  let {
                    groupName: Be,
                    cosmetics: fe,
                    showSwatch: Ee
                  } = Me;
                  const Ne = Be ? null === (Pe = le.e[ee].colourGroups) || void 0 === Pe ? void 0 : Pe[Be] : void 0,
                    Qe = `${ee}_${Ze}_${Be}`;
                  return (0, ze.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [Ee && Ne && (0, ze.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...Ne.colours.map(((ee, Me) => ({
                        color: ee,
                        index: Me
                      })))].sort(((ee, Me) => ee.color.order - Me.color.order)).map((Me => {
                        var Pe;
                        let {
                          color: fe,
                          index: Ee
                        } = Me;
                        return (0, ze.jsx)("div", {
                          className: Ue()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (Pe = xe[Qe]) && void 0 !== Pe ? Pe : (0, le.k)(Ne.colours)) === Ee
                          }),
                          style: {
                            backgroundColor: `rgb(${fe.rbg.join(",")})`
                          },
                          onClick: () => {
                            var Me;
                            He((ee => ({
                              ...ee,
                              [Qe]: Ee
                            })));
                            const Pe = we[Ze],
                              fe = Pe ? (0, me.p)(Ze, Pe) : null,
                              Ne = (null === fe || void 0 === fe ? void 0 : fe.cosmeticPack) === ee,
                              Fe = Ne ? Pe : FM.current[Ze],
                              ge = Ne ? fe : (0, me.p)(Ze, Fe);
                            if ((null === ge || void 0 === ge ? void 0 : ge.cosmeticPack) !== ee) return;
                            if ((null !== (Me = null === ge || void 0 === ge ? void 0 : ge.colourGroup) && void 0 !== Me ? Me : null) !== Be) return;
                            const Ue = (0, me.l)(Fe);
                            if (Ue) {
                              const ee = `${Ze}_${Ue[0]}_${Ee}`;
                              (0, eM.o)(Ze, ee, uM) || (0, fM.l)(ZM, Ze, ee) ? Ve((Me => ({
                                ...Me,
                                [Ze]: ee
                              }))): (Ne && OM(Ze), mM(Ze, ee, !0))
                            }
                          }
                        }, fe.rbg.join())
                      }))
                    }), fe.map((ee => CM(Ze, ee)))]
                  }, null !== Be && void 0 !== Be ? Be : "ungrouped")
                }))
              }, ee)
            }))]
          }), (0, ze.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, ze.jsx)(Xe.CharacterPreview, {
              ref: UM,
              forcedCosmetics: we,
              XU: PM.id,
              emotePlaySeq: PM.seq,
              nametag: bM,
              onReady: () => {
                for (const ee of Ke.u) mM(ee, FM.current[ee], !1)
              },
              onDrawn: ee => {
                var Me, Pe;
                const Be = null === (Me = UM.current) || void 0 === Me || null === (Pe = Me.getDevTools()) || void 0 === Pe ? void 0 : Pe.canvas(),
                  fe = (ee, Me) => 0 === Object.keys(Ye.current).length && JSON.stringify(ne.getPlayerCosmetics()) === ee && KM.current.seq === Me.seq && null === KM.current.id,
                  Qe = JSON.stringify(ne.getPlayerCosmetics()),
                  Fe = KM.current;
                if (!Ee.o || !ee || void 0 === Be || !fe(Qe, Fe)) return;
                const ge = (0, Ne.g)(ne),
                  Ue = UM.current;
                Ue.setNametagShown(!1), (0, Ne.d)(Be, ge, (() => fe(Qe, Fe))).catch((ee => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", ee)
                })).finally((() => {
                  Ue.setNametagShown(!0)
                }))
              }
            }), yM && (0, ze.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [VM.length > 0 && (0, ze.jsx)(BM, {
                gets: VM
              }), je && (0, ze.jsxs)(Ie.h, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === je.kind ? RM(je.outfit, {
                    undoable: !1
                  }) : (Je.save(je.slot, je.outfit), MM(null))
                },
                children: [(0, ze.jsx)(Ce.c, {
                  name: "rotate-left"
                }), De("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  54912: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CharacterPreview: () => de
    });
    var Be = Pe(59),
      fe = Pe(4009),
      Ee = Pe(1408),
      Ne = Pe(3738),
      Qe = Pe(36198),
      Fe = Pe(5074),
      ge = Pe(4545),
      Ue = Pe(1456);
    let Ke = null;
    const ke = [],
      ie = .6 * Math.PI,
      de = (0, Be.memo)((0, Be.forwardRef)((function(ee, Me) {
        let {
          onReady: Pe,
          onDrawn: de,
          onSetupFailed: me,
          owner: Oe = "other",
          framing: Re = "player",
          forcedCosmetics: ue,
          XU: Ze,
          emotePlaySeq: Se,
          turntableFromYaw: re = null,
          nametag: Ie
        } = ee;
        const De = (0, Be.useRef)(null),
          {
            width: be,
            height: ve
          } = (0, fe.b)(De),
          ne = (0, Be.useRef)({
            width: be,
            height: ve
          });
        ne.current = {
          width: be,
          height: ve
        };
        const Ae = (0, Be.useRef)(null),
          ae = (0, Be.useRef)({}),
          oe = (0, Be.useRef)({}),
          [we, Je] = (0, Be.useState)(!1),
          Xe = (0, Be.useRef)(Pe);
        Xe.current = Pe;
        const le = (0, Be.useRef)(de);
        le.current = de;
        const Ge = (0, Be.useRef)(me);
        Ge.current = me;
        const Ve = (0, Be.useRef)(null),
          ye = (0, Be.useRef)(!1),
          Le = (0, Be.useRef)(Ie);
        Le.current = Ie;
        const Ce = (0, Be.useRef)(!0),
          We = (0, Be.useRef)(!1),
          Ye = (0, Be.useCallback)((() => {
            const ee = Ae.current;
            if (!ee || !le.current || ye.current || !We.current) return;
            const Me = {};
            Ve.current = Me, queueMicrotask((() => {
              if (Ve.current !== Me) return;
              const Pe = Promise.all(Ee.u.map((Me => ee.untilDrawn(Me)))).then((() => !0), (ee => (console.error("Failed to draw the character preview", ee), !1))),
                Be = new Promise((ee => {
                  setTimeout((() => {
                    ee(!1)
                  }), 1e4)
                }));
              Promise.race([Pe, Be]).then((Pe => {
                const Be = le.current;
                Ae.current === ee && Ve.current === Me && !ye.current && Be && (ye.current = !0, Be(Pe))
              }))
            }))
          }), []);
        return (0, Be.useImperativeHandle)(Me, (() => {
          const ee = (ee, Me) => {
            var Pe;
            (ae.current[ee] = Me, null !== ue && void 0 !== ue && ue[ee]) || (null === (Pe = Ae.current) || void 0 === Pe || Pe.setCosmetic(ee, Me), Ye())
          };
          return {
            updateCosmetic: ee,
            setAllCosmetics(Me) {
              for (const Be of Ee.u) {
                var Pe;
                ee(Be, null !== (Pe = Me[Be]) && void 0 !== Pe ? Pe : (0, Ne.b)(Be))
              }
            },
            isReady() {
              var ee, Me;
              return null !== (ee = null === (Me = Ae.current) || void 0 === Me ? void 0 : Me.isReady()) && void 0 !== ee && ee
            },
            resetCamera() {
              var ee;
              null === (ee = Ae.current) || void 0 === ee || ee.resetCamera()
            },
            setOrbit(ee) {
              var Me;
              null === (Me = Ae.current) || void 0 === Me || Me.setOrbit(ee)
            },
            turnCamera(ee) {
              var Me;
              const Pe = Qe.d[Re];
              null === (Me = Ae.current) || void 0 === Me || Me.setOrbit({
                ...Pe,
                yaw: Pe.yaw + ee
              })
            },
            async ensureReadyForCapture(ee) {
              var Me;
              await (null === (Me = Ae.current) || void 0 === Me ? void 0 : Me.untilDrawn(ee))
            },
            getDevTools() {
              var ee;
              return null !== (ee = Ae.current) && void 0 !== ee && ee.isReady() ? Ae.current.dev : null
            },
            setNametagShown(ee) {
              var Me, Pe;
              Ce.current = ee, null === (Me = Ae.current) || void 0 === Me || Me.setNametag(ee && null !== (Pe = Le.current) && void 0 !== Pe ? Pe : null)
            }
          }
        }), [ue, Re, Ye]), (0, Be.useEffect)((() => {
          const ee = Fe.e.register(Oe);
          let Me = !0;
          const Pe = ee => {
            const Pe = Ae.current,
              Be = Qe.i.openCharacter(De.current, Re);
            if (Ae.current = Be, Ke = Be, Pe) {
              Pe.close();
              const {
                width: ee,
                height: Me
              } = ne.current;
              ee > 0 && Me > 0 && Be.resize(ee, Me)
            }
            oe.current = {}, Je(!1), Be.ready.then((() => {
              if (Me && Ae.current === Be)
                if (Je(!0), ee) {
                  Be.resetCamera();
                  for (const ee of Ee.u) {
                    var Pe;
                    Be.setCosmetic(ee, null !== (Pe = ae.current[ee]) && void 0 !== Pe ? Pe : (0, Ne.b)(ee))
                  }
                } else Xe.current()
            })).catch((ee => {
              var Pe;
              (console.error("Failed to set up the character preview", ee), Me && Ae.current === Be) && (null === (Pe = Ge.current) || void 0 === Pe || Pe.call(Ge))
            }))
          };
          Pe(!1);
          const Be = {
            reopen: () => {
              Pe(!0)
            }
          };
          return ke.push(Be), () => {
            Me = !1, ee();
            const Pe = Ae.current;
            Ke === Pe && (Pe.resetCamera(), Ke = null), Pe.close(), Ae.current = null;
            const fe = ke.indexOf(Be);
            if (ke.splice(fe, 1), fe === ke.length && fe > 0) {
              const ee = ke[fe - 1];
              queueMicrotask((() => {
                ke.at(-1) === ee && null === Ke && Qe.i.sharesCharacter() && ee.reopen()
              }))
            }
          }
        }), []), (0, Be.useEffect)((() => {
          be <= 0 || ve <= 0 || Ae.current.resize(be, ve)
        }), [be, ve]), (0, Be.useEffect)((() => {
          if (!we) return;
          const ee = oe.current;
          for (const Me of Ee.u) {
            const Pe = null === ue || void 0 === ue ? void 0 : ue[Me],
              Be = ee[Me];
            Pe && Pe !== Be ? Ae.current.setCosmetic(Me, Pe) : !Pe && Be && ae.current[Me] && Ae.current.setCosmetic(Me, ae.current[Me])
          }
          oe.current = {
            ...ue
          }, We.current = !0, Ye()
        }), [ue, we, Ye]), (0, Be.useEffect)((() => {
          we && Ae.current.playEmote(null !== Ze && void 0 !== Ze ? Ze : null)
        }), [Ze, Se, we]), (0, Be.useEffect)((() => {
          we && Ce.current && Ae.current.setNametag(null !== Ie && void 0 !== Ie ? Ie : null)
        }), [Ie, we]), (0, Be.useEffect)((() => {
          if (!we || null === re) return;
          const ee = Ae.current,
            {
              pitch: Me,
              radius: Pe
            } = Qe.d[Re];
          if ((0, ge.d)()) return ee.setOrbit({
            yaw: re + ie,
            pitch: Me,
            radius: Pe
          }), () => {
            Ke === ee && ee.resetCamera()
          };
          const Be = performance.now();
          let fe = 0;
          const Ee = Ne => {
            Ae.current === ee && (ee.setOrbit({
              yaw: re + (Ne - Be) / 6e3 * 2 * Math.PI,
              pitch: Me,
              radius: Pe
            }), fe = requestAnimationFrame(Ee))
          };
          return fe = requestAnimationFrame(Ee), () => {
            cancelAnimationFrame(fe), Ke === ee && ee.resetCamera()
          }
        }), [we, re]), (0, Ue.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: De
        })
      })))
  },
  36250: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke,
      i: () => ge,
      l: () => Ue,
      o: () => Ke
    });
    var Be = Pe(3726),
      fe = Pe(3731),
      Ee = Pe(1617),
      Ne = Pe(1355),
      Qe = Pe(1272),
      Fe = Pe(1456);

    function ge(ee, Me) {
      return null === ee ? null : {
        collected: new Set(ee.collected),
        ownedPacks: Me
      }
    }

    function Ue(ee, Me, Pe) {
      return null !== ee && !(0, Be.f)(fe.d, Me, Pe, ee.collected, ee.ownedPacks)
    }

    function Ke(ee, Me) {
      return Object.entries(Me).some((Me => {
        let [Pe, Be] = Me;
        return Ue(ee, Pe, Be)
      }))
    }

    function ke(ee) {
      let {
        locked: Me,
        children: Pe
      } = ee;
      return Me ? (0, Fe.jsx)(ie, {
        children: Pe
      }) : Pe
    }

    function ie(ee) {
      var Me;
      let {
        children: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ne.A)(), {
        userContext: fe
      } = (0, Qe.c)(), ge = null !== (Me = fe.dailyDrop) && void 0 !== Me && Me.hidden ? Be("dailyDrop:lockedFromHidden") : Be("dailyDrop:lockedFrom");
      return (0, Fe.jsx)(Ee.g, {
        tooltipInner: (0, Fe.jsx)(Fe.Fragment, {
          children: ge
        }),
        children: Pe
      })
    }
  },
  36237: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(2269),
      fe = Pe(1754);
    const Ee = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ee, Me) {
        ee !== this.userContext && this.sendHeld(), this.userContext = ee;
        for (const [Be, fe] of Me) this.pending.set(Be, fe);
        if (null !== this.timer) return;
        const Pe = this.lastSentAt + 1100 - Date.now();
        Pe <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Pe), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ee) {
        const Me = Array.from(this.pending, (ee => {
          let [Me, Pe] = ee;
          return {
            lE: Me,
            GE: Pe
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), fe.e.updateCosmetics(ee, Me).catch((ee => {
          console.error("Failed to update cosmetics", ee)
        }))
      }
    };

    function Ne(ee, Me) {
      for (const [Pe, Be] of Me) ee.setPlayerCosmetics(Pe, Be);
      if (null === Be.gameBridge.latest("connectedGame").websocketUrl) Ee.save(ee, Me);
      else
        for (const [Pe, fe] of Me) Be.gameBridge.send("updateMyCosmetic", {
          lE: Pe,
          GE: fe
        })
    }
  },
  36239: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ke,
      f: () => de,
      j: () => Ue,
      m: () => Re,
      o: () => ge,
      q: () => Ke,
      t: () => me,
      x: () => ie
    });
    var Be = Pe(3239),
      fe = Pe(1814),
      Ee = Pe(3248),
      Ne = Pe(1820),
      Qe = Pe(36244),
      Fe = Pe(1408);

    function ge(ee, Me, Pe) {
      return !(0, Be.q)(ee, Me) && !(0, Be.A)(ee, Me, Pe)
    }

    function Ue(ee, Me, Pe, Be) {
      return Object.entries(ee).filter((ee => {
        let [fe, Ee] = ee;
        return Me[fe] !== Ee && !ge(fe, Ee, Pe) && !Be(fe, Ee)
      }))
    }

    function Ke(ee, Me) {
      return !(0, Be.x)(ee, Me)
    }

    function ke(ee) {
      return Object.entries(ee).filter((ee => {
        let [Me, Pe] = ee;
        return !(0, Be.q)(Me, Pe)
      }))
    }

    function ie(ee, Me) {
      return Ke(ee, Me) && ke(ee).some((ee => {
        let [Pe, fe] = ee;
        return (0, Be.A)(Pe, fe, Me)
      }))
    }

    function de(ee) {
      return fe.n.find((Me => (0, fe.h)(Me) === ee))
    }

    function me(ee, Me) {
      return fe.p.includes(ee) && null === (0, Be.k)(ee, Me)
    }

    function Oe(ee, Me, Pe) {
      var fe;
      if (!ge(ee, Me, Pe)) return null;
      const Ne = (0, Ee.p)(ee, Me).cosmeticPack;
      return me(Ne, Pe) ? Ne : null !== (fe = (0, Be.d)(ee, Me).find((ee => me(ee, Pe)))) && void 0 !== fe ? fe : null
    }

    function Re(ee, Me, Pe) {
      const Ee = function(ee, Me) {
          for (const [fe, Ee] of Object.entries(Ne.e)) {
            var Pe;
            if (!(0, Qe.i)(Ee.cosmetics, ee) || !Ke(Ee.cosmetics, Me)) continue;
            const Ne = null !== (Pe = de(fe)) && void 0 !== Pe ? Pe : Ee.cosmeticPack;
            if (Object.entries(Ee.cosmetics).every((ee => {
                let [Pe, fe] = ee;
                return !ge(Pe, fe, Me) || (0, Be.c)(Ne, Pe, fe)
              })) && me(Ne, Me)) return Ne
          }
          return null
        }(Me, Pe),
        Ue = null === Ee ? [] : [{
          kind: "characters",
          pack: Ee
        }],
        ke = "characters" === ee ? Fe.u : [ee, ...Fe.u.filter((Me => Me !== ee))];
      for (const Ne of ke) {
        const ee = Me[Ne];
        if (void 0 === ee || null !== Ee && (0, Be.c)(Ee, Ne, ee)) continue;
        const Qe = Oe(Ne, ee, Pe);
        if (null === Qe) continue;
        const Fe = void 0 === (0, fe.h)(Qe) ? -1 : Ue.findIndex((ee => ee.pack === Qe)); - 1 === Fe ? Ue.push({
          kind: Ne,
          pack: Qe
        }) : Ue[Fe] = {
          kind: "characters",
          pack: Qe
        }
      }
      return Ue
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);