export const id = 263;
export const ids = [263, 658];
export const modules = {
  57347: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      CharacterCustomisationUI: () => hn
    });
    var tN = eN(77),
      ON = eN(3745),
      VN = eN(5997),
      uN = eN(5958),
      KN = eN(1373),
      HN = eN(1375),
      FN = eN(1354),
      fN = eN.n(FN),
      rN = eN(772),
      dN = eN(728),
      LN = eN(717),
      BN = eN(435),
      jN = eN(1441),
      TN = eN(3064),
      hN = eN(1918),
      RN = eN(4275),
      XN = eN(6664),
      YN = eN(4597),
      gN = eN(2502),
      JN = eN(1797),
      iN = eN(3921),
      wN = eN(21),
      ZN = eN(57356),
      bN = eN(1916),
      GN = eN(3060),
      sN = eN(4548),
      cN = eN(2992),
      oN = eN(1709);
    eN(37495), eN(37488), eN(4605);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    eN(4795);
    var yN = eN(2534),
      CN = eN(4644),
      MN = eN(3953),
      DN = eN(4341),
      pN = eN(1862),
      vN = eN(2017);
    class IN {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(NN) {
        null !== NN && NN !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = NN)
      }
      isFor(NN) {
        return null === this.accountId || this.accountId === NN
      }
      overlay(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return NN.map(((NN, eN) => {
          var tN, ON;
          return null !== (tN = null !== (ON = this.slots.get(eN)) && void 0 !== ON ? ON : nN.get(eN)) && void 0 !== tN ? tN : NN
        }))
      }
    }
    class SN extends DN.b {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new IN;
        super("saved outfits", (async nN => {
          const eN = NN.isFor(nN.whamm),
            tN = new Map(NN.slots),
            ON = await pN.d.getSavedOutfits(nN);
          return eN ? NN.overlay(ON, tN) : ON
        })), this.unsaved = NN, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(NN, nN) {
        var eN, tN;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(NN)) || this.unsaved.before.set(NN, null !== (eN = null === (tN = this.getState().data) || void 0 === tN ? void 0 : tN[NN]) && void 0 !== eN ? eN : {});
        this.unsaved.slots.set(NN, nN), this.update((eN => eN.map(((eN, tN) => tN === NN ? nN : eN)))), this.sending || this.sendUnsaved()
      }
      clear(NN) {
        this.save(NN, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let NN = !1;
        for (; this.unsaved.slots.size > 0;) {
          const eN = new Map(this.unsaved.slots);
          let tN = this.getState().accountId;
          try {
            const NN = await HN.userContextManager.getCurrentUserContext();
            if (tN = NN.whamm, this.unsaved.moveTo(NN.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: nN,
              data: ON
            } = this.getState();
            let VN = ON;
            nN === NN.whamm && null !== VN || (VN = this.unsaved.overlay(await pN.d.getSavedOutfits(NN)), this.refresh()), await pN.d.setSavedOutfits(NN, VN), this.unsaved.isFor(NN.whamm) && VN.forEach(((NN, nN) => {
              const tN = this.unsaved.slots.get(nN);
              void 0 === tN || tN === eN.get(nN) ? this.unsaved.before.delete(nN) : this.unsaved.before.set(nN, NN)
            }))
          } catch (nN) {
            if (console.error("Failed to save outfits", nN), this.getState().accountId === tN && [...this.unsaved.slots].every((NN => {
                let [nN, tN] = NN;
                return eN.get(nN) === tN
              }))) {
              const nN = [...eN.values()].every(XN.m);
              vN.i.showMessage({
                translationKey: nN ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const tN = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((NN => NN.map(((NN, nN) => {
                var eN;
                return null !== (eN = tN.get(nN)) && void 0 !== eN ? eN : NN
              })))), NN = !0
            }
          }
          for (const [NN, nN] of eN) this.unsaved.slots.get(NN) === nN && this.unsaved.slots.delete(NN)
        }
        this.sending = !1, NN && this.refresh()
      }
    }
    const kN = new SN;
    var UN = eN(1666),
      QN = eN(1521);

    function lN(NN) {
      let {
        wornOutfit: nN,
        onApply: eN
      } = NN;
      const {
        t: ON
      } = (0, jN.D)(), {
        accountId: VN,
        data: uN
      } = (0, DN.e)(kN, !1), {
        userContext: HN
      } = (0, KN.b)();

      function FN(NN) {
        var eN;
        (0, XN.d)(null !== (eN = kN.getState().data) && void 0 !== eN ? eN : [], nN, NN) ? vN.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): kN.save(NN, nN)
      }
      return (0, tN.useEffect)((() => {
        kN.ensureLoaded()
      }), []), null === uN || VN !== HN.whamm ? null : (0, QN.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, QN.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: ON("homePage:myOutfits")
        }), (0, QN.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: uN.map(((NN, tN) => {
            const uN = (0, XN.m)(NN);
            return (0, QN.jsxs)("div", {
              className: fN()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !uN
              }),
              children: [(0, QN.jsxs)("div", {
                ...(0, JN.kb)(),
                role: uN ? "button" : "link",
                "data-pad-focusable": !0,
                className: fN()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: uN,
                  CharacterPresetCardActive: !uN && (0, XN.h)(NN, nN)
                }),
                onClick: () => {
                  uN ? FN(tN) : eN(NN)
                },
                children: [uN && (0, QN.jsxs)(QN.Fragment, {
                  children: [(0, QN.jsx)(oN.d, {
                    name: "plus"
                  }), ON("homePage:saveOutfit")]
                }), !uN && (0, QN.jsxs)(QN.Fragment, {
                  children: [(0, QN.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, QN.jsx)(MN.e, {
                      cosmetics: NN
                    })
                  }), (0, QN.jsx)(JN.bb, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, XN.h)(nN, NN) || FN(tN)
                    },
                    children: ON("general:save")
                  })]
                })]
              }), !uN && (0, QN.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": ON("general:delete"),
                title: ON("general:delete"),
                onClick: () => {
                  !async function(NN, nN) {
                    const eN = await UN.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: tN,
                        data: ON
                      } = kN.getState();
                    !0 === eN && tN === VN && null !== ON && (0, XN.l)(ON[NN], nN) && kN.clear(NN)
                  }(tN, NN)
                },
                children: (0, QN.jsx)(oN.d, {
                  name: "trash-can"
                })
              })]
            }, tN)
          }))
        })]
      })
    }
    var xN = eN(448),
      aN = eN(1670),
      PN = eN(2987);

    function EN() {
      (0, PN.m)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function mN(NN) {
      let {
        eO: nN,
        tO: eN,
        missingRanks: tN,
        playerRanks: ON,
        canBuy: VN,
        closePopup: uN
      } = NN;
      const {
        t: KN
      } = (0, jN.D)(), HN = (0, iN.t)(Date.now()), FN = LN.n.find((NN => ON.includes(NN.rank))), fN = KN((void 0 === FN ? HN : (0, iN.n)(FN.id)).nameKey), {
        title: rN,
        subtitle: BN,
        textOpts: TN,
        soldRankUnlocks: hN
      } = function(NN, nN, eN, tN) {
        const ON = NN.find((NN => !(0, LN.j)(LN.n, NN)));
        if (void 0 === ON) return {
          title: eN.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === ON) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: tN
            }
          },
          soldRankUnlocks: !1
        };
        const VN = {
          rank: dN.i[ON].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: nN.some(dN.s) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: VN,
            subtitle: {
              ...VN,
              tierRank: tN
            }
          },
          soldRankUnlocks: !1
        }
      }(tN, ON, HN, fN), RN = VN && hN;
      return (0, QN.jsx)(aN.i, {
        className: "RankLockedCosmeticPopup",
        title: rN,
        subtitle: BN,
        textOpts: TN,
        confirm: RN ? {
          text: "general:getItNow",
          onClick: () => {
            uN(), EN()
          }
        } : {
          text: "general:ok",
          onClick: uN
        },
        cancel: RN ? {
          text: "general:cancel",
          onClick: uN
        } : void 0,
        children: (0, QN.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, QN.jsx)(CN.b, {
            eO: nN,
            tO: eN
          })
        })
      })
    }
    var WN = eN(37524),
      zN = eN(4252);

    function qN(NN, nN) {
      const eN = (0, TN.n)(NN, nN);
      return void 0 === (null === eN || void 0 === eN ? void 0 : eN.colourGroup) ? null : `${eN.cosmeticPack}_${NN}_${eN.colourGroup}`
    }

    function AN(NN, nN) {
      const eN = new Set,
        tN = new Set;
      for (const ON of Object.keys(TN.g[NN])) {
        const VN = qN(NN, ON);
        null !== VN && ((0, zN.r)(NN, ON, nN) ? tN : eN).add(VN)
      }
      return new Set([...eN].filter((NN => tN.has(NN))))
    }

    function Nn(NN, nN, eN) {
      var tN;
      const ON = (0, TN.n)(NN, nN);
      if (void 0 === (null === ON || void 0 === ON ? void 0 : ON.colourGroup)) return null;
      const VN = null === (tN = bN.b[ON.cosmeticPack].colourGroups) || void 0 === tN ? void 0 : tN[ON.colourGroup];
      return !0 !== (null === VN || void 0 === VN ? void 0 : VN.showSwatchSelector) || eN.has(qN(NN, nN)) ? null : VN
    }

    function nn(NN, nN, eN, tN) {
      const ON = (0, TN.r)(NN, nN),
        VN = (0, GN.F)(NN, nN, eN);
      return !(ON.purchasable && !VN && !tN) && (ON.clientSelectable || VN)
    }

    function en(NN, nN, eN, tN) {
      const ON = AN(NN, nN),
        VN = [],
        uN = Object.keys(TN.g[NN]).sort(((nN, eN) => {
          var tN, ON, VN, uN;
          return (null !== (tN = null === (ON = (0, TN.n)(NN, nN)) || void 0 === ON ? void 0 : ON.clientIdx) && void 0 !== tN ? tN : 0) - (null !== (VN = null === (uN = (0, TN.n)(NN, eN)) || void 0 === uN ? void 0 : uN.clientIdx) && void 0 !== VN ? VN : 0)
        }));
      for (const HN of uN) {
        var KN;
        if (!nn(NN, HN, nN, eN)) continue;
        const uN = Nn(NN, HN, ON),
          FN = (0, TN.k)(HN);
        if (null === uN || !FN) {
          VN.push({
            tO: HN,
            hasColours: !1
          });
          continue
        }
        const fN = (0, bN.e)(uN.colours),
          rN = null !== (KN = tN[qN(NN, HN)]) && void 0 !== KN ? KN : fN;
        (null === (0, TN.n)(NN, `${NN}_${FN[0]}_${rN}`) ? fN : rN).toString() === FN[1].toString() && VN.push({
          tO: HN,
          hasColours: !0
        })
      }
      return VN
    }
    const tn = CSS.supports("content-visibility", "auto");

    function On(NN, nN, eN) {
      const ON = (0, tN.useRef)(null),
        VN = (0, tN.useRef)(new Map),
        uN = (0, tN.useRef)(null),
        KN = (0, tN.useRef)(null),
        [HN, FN] = (0, tN.useState)(new Set);

      function fN() {
        null !== KN.current && (cancelAnimationFrame(KN.current), KN.current = null)
      }

      function rN(NN, nN, eN) {
        if (0 === eN) return void(KN.current = null);
        const tN = ON.current,
          VN = tN.scrollTop;
        tN.scrollTop += NN.getBoundingClientRect().top - tN.getBoundingClientRect().top;
        const uN = tN.scrollTop === VN ? nN + 1 : 0;
        KN.current = uN > 2 ? null : requestAnimationFrame((() => {
          rN(NN, uN, eN - 1)
        }))
      }
      return (0, tN.useEffect)((() => {
        if (tn) return;
        const NN = new Map;
        for (const [eN, tN] of VN.current) NN.set(tN, eN);
        const nN = new IntersectionObserver((nN => {
          const eN = nN.filter((NN => NN.isIntersecting));
          eN.length > 0 && FN((nN => {
            const tN = new Set(nN);
            for (const ON of eN) tN.add(NN.get(ON.target));
            return tN
          }))
        }), {
          root: ON.current,
          rootMargin: "100% 0px"
        });
        for (const eN of NN.keys()) nN.observe(eN);
        return () => {
          nN.disconnect()
        }
      }), [NN]), (0, tN.useLayoutEffect)((() => {
        var tN;
        const ON = 0 === nN.seq ? NN[0] : NN.includes(nN.tab) ? nN.tab : null !== (tN = uN.current) && void 0 !== tN ? tN : NN[0];
        uN.current = ON, eN(ON);
        const KN = VN.current.get(nN.tab);
        return 0 !== nN.seq && KN && rN(KN, 0, 30), fN
      }), [nN]), {
        listRef: ON,
        listProps: {
          onScroll: function() {
            if (null !== KN.current) return;
            const nN = ON.current,
              tN = nN.getBoundingClientRect().top,
              HN = nN.scrollTop + nN.clientHeight >= nN.scrollHeight - 2;
            let FN = NN[0];
            for (const eN of NN) {
              const NN = VN.current.get(eN);
              NN && (HN || NN.getBoundingClientRect().top <= tN + 48) && (FN = eN)
            }
            FN !== uN.current && (uN.current = FN, eN(FN))
          },
          onWheel: fN,
          onTouchStart: fN,
          onPointerDown: fN,
          onKeyDown: fN
        },
        isSectionDrawn: NN => tn || HN.has(NN),
        sectionRef: NN => nN => {
          nN ? VN.current.set(NN, nN) : VN.current.delete(NN)
        }
      }
    }
    var Vn = eN(3072),
      un = eN(4635),
      Kn = eN(1676);

    function Hn(NN) {
      let {
        emotes: nN,
        equippedEmoteIds: eN,
        ownedPacks: tN,
        onUpdateLoadout: ON,
        onEmoteSelected: VN,
        onEquipPreviewSkin: uN
      } = NN;
      const {
        t: KN
      } = (0, jN.D)(), HN = new Set(eN), FN = eN.length >= rN.m;
      return (0, QN.jsxs)(QN.Fragment, {
        children: [!1, (0, QN.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, QN.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: KN("emotes:equippedCount", {
              count: eN.length,
              max: rN.m
            })
          }), (0, QN.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: KN("emotes:loadoutHint")
          })]
        }), (0, QN.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: nN.map((NN => {
            var nN, uN;
            let {
              tO: rN
            } = NN;
            const dN = rN,
              LN = eN.indexOf(dN),
              BN = -1 !== LN,
              jN = (0, zN.r)("emote", dN, tN),
              TN = jN || !BN && FN;
            return (0, QN.jsxs)("div", {
              className: fN()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: BN
              }),
              onClick: () => {
                VN(dN)
              },
              children: [(0, QN.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, QN.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,un.g)("emote",dN)})`
                  },
                  "aria-hidden": !0
                }), (0, QN.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (nN = null === (uN = (0, Vn.h)(dN)) || void 0 === uN ? void 0 : uN.displayName) && void 0 !== nN ? nN : dN
                })]
              }), (0, QN.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [BN && (0, QN.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: LN + 1
                }), jN && (0, QN.jsx)(oN.d, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, QN.jsx)(Kn.g, {
                  tooltipInner: (0, QN.jsx)(QN.Fragment, {
                    children: KN(BN ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, QN.jsx)("div", {
                    className: fN()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: TN,
                      EmoteCustomPartToggleEquipped: BN
                    }),
                    onClick: NN => {
                      NN.stopPropagation(), TN || function(NN) {
                        HN.has(NN) ? ON(eN.filter((nN => nN !== NN))) : FN || ON([...eN, NN])
                      }(dN)
                    },
                    children: (0, QN.jsx)(oN.d, {
                      name: BN ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, dN)
          }))
        })]
      })
    }

    function Fn(NN) {
      var nN;
      let {
        eO: eN,
        tO: tN,
        colourGroup: ON,
        onPickColour: VN
      } = NN;
      const uN = null === (nN = (0, TN.k)(tN)) || void 0 === nN ? void 0 : nN[1].toString(),
        KN = ON.colours.map(((NN, nN) => ({
          colour: NN,
          index: nN
        }))).sort(((NN, nN) => NN.colour.order - nN.colour.order));
      return (0, QN.jsxs)("div", {
        className: "CharCustomisationPiecePanel",
        children: [(0, QN.jsx)(oN.d, {
          className: "CharCustomisationPiecePanelIcon",
          name: BN.E[eN]
        }), (0, QN.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: KN.map((NN => {
            let {
              colour: nN,
              index: eN
            } = NN;
            return (0, QN.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${eN+1}`,
              className: fN()("CosmeticColorOption", {
                CosmeticColorOptionSelected: uN === eN.toString()
              }),
              style: {
                backgroundColor: `rgb(${nN.rbg.join(",")})`
              },
              onClick: () => {
                VN(eN)
              }
            }, nN.rbg.join())
          }))
        })]
      })
    }
    var fn = eN(4502),
      rn = eN(3793);
    const dn = {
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
      hands: "homePage:getTriedOnHands",
      walk: "homePage:getTriedOnWalk"
    };

    function Ln(NN) {
      let {
        get: {
          kind: nN,
          pack: eN
        }
      } = NN;
      const {
        t: tN
      } = (0, jN.D)();
      return (0, QN.jsxs)(JN.R, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, fn.c)(eN, "triedOnGet")
        },
        children: [(0, QN.jsx)(oN.d, {
          name: "store"
        }), "characters" === nN ? tN("homePage:getPack", {
          name: (0, rn.j)(eN)
        }) : tN(dn[nN])]
      })
    }
    var Bn = eN(4256);

    function jn(NN) {
      let {
        locked: nN,
        children: eN
      } = NN;
      return nN ? (0, QN.jsx)(Tn, {
        children: eN
      }) : eN
    }

    function Tn(NN) {
      var nN;
      let {
        children: eN
      } = NN;
      const {
        t: tN
      } = (0, jN.D)(), {
        userContext: ON
      } = (0, KN.b)(), VN = null !== (nN = ON.dailyDrop) && void 0 !== nN && nN.hidden ? tN("dailyDrop:lockedFromHidden") : tN("dailyDrop:lockedFrom");
      return (0, QN.jsx)(Kn.g, {
        tooltipInner: (0, QN.jsx)(QN.Fragment, {
          children: VN
        }),
        children: eN
      })
    }
    const hn = (0, tN.memo)((function(NN) {
      var nN, eN;
      let {
        sections: FN,
        jump: DN,
        onSectionShown: pN
      } = NN;
      const {
        t: vN
      } = (0, jN.D)(), {
        userContext: IN,
        isUserContextUpdating: SN
      } = (0, KN.b)(), kN = (0, ON.c)(), {
        gameState: aN
      } = (0, wN.s)(["gameState"]), [PN, nn] = (0, tN.useState)({}), tn = (0, tN.useRef)(PN);
      tn.current = PN;
      const [Vn, un] = (0, tN.useState)({}), [Kn, fn] = (0, tN.useState)(null), {
        previewEmote: rn,
        triggerEmote: dn
      } = (0, YN.b)(), Tn = (0, tN.useRef)(rN.t.reduce(((NN, nN) => (NN[nN] = (0, RN.c)(nN), NN)), {})), hn = (0, tN.useRef)(!1), Rn = (0, tN.useRef)(null), {
        listRef: Xn,
        listProps: Yn,
        isSectionDrawn: gn,
        sectionRef: Jn
      } = On(FN, DN, pN), [wn, Zn] = (0, tN.useState)(!1), bn = (0, tN.useRef)(rn);
      bn.current = rn;
      const Gn = (0, tN.useRef)(null),
        sn = (0, tN.useRef)(null);

      function cn() {
        null !== Gn.current && (clearTimeout(Gn.current), Gn.current = null);
        const NN = sn.current;
        null !== NN && (sn.current = null, (0, WN.b)(IN, [
          ["emote", NN]
        ]))
      }

      function yn(NN, nN, eN) {
        var tN;
        Tn.current = {
          ...Tn.current,
          [NN]: nN
        }, kN(), eN && (0, WN.b)(IN, [
          [NN, nN]
        ]);
        const ON = (0, TN.k)(nN),
          VN = qN(NN, nN);
        ON && null !== VN && un((NN => ({
          ...NN,
          [VN]: parseInt(ON[1])
        }))), null !== (tN = Rn.current) && void 0 !== tN && tN.isReady() && Rn.current.updateCosmetic(NN, nN)
      }

      function Cn(NN) {
        nn((nN => {
          const eN = {
            ...nN
          };
          return delete eN[NN], eN
        }))
      }

      function Mn(NN) {
        Object.keys(PN).length > 0 && nn({});
        const nN = (0, zN.l)(NN, Tn.current, Dn, vn);
        for (const [eN, tN] of nN) yn(eN, tN, !1);
        nN.length > 0 && (0, WN.b)(IN, nN)
      }(0, gN.c)("cosmeticsUpdated", (NN => {
        let nN = !1;
        for (const {
            local: eN,
            eO: tN,
            tO: ON
          }
          of NN) {
          if (!eN) return;
          nN = !0, hn.current || yn(tN, ON, !1), kN()
        }
        nN && (hn.current = !0)
      })), (0, tN.useEffect)((() => {
        if (!SN) {
          for (const [NN, nN] of Object.entries(IN.getPlayerCosmetics())) yn(NN, nN, !1);
          kN()
        }
      }), [SN]), (0, tN.useEffect)((() => () => {
        cn()
      }), []);
      const Dn = IN.getOwnedCosmeticPacks(),
        pn = (0, Bn.b)(IN.dailyDrop, Dn),
        vn = (NN, nN) => (0, Bn.c)(pn, NN, nN),
        In = (0, yN.usePurchasesAllowed)(),
        Sn = (0, tN.useMemo)((() => {
          const NN = new Map;
          for (const nN of FN) "characters" !== nN && NN.set(nN, en(nN, Dn, In, Vn));
          return NN
        }), [FN, Dn, In, Vn]),
        kn = IN.getPlayerRanks(),
        Un = IN === HN.NULL_USER_CONTEXT ? "" : IN.getPlayerName(),
        Qn = null !== (nN = null !== (eN = PN.nameColour) && void 0 !== eN ? eN : IN.getPlayerCosmetics().nameColour) && void 0 !== nN ? nN : dN.d,
        xn = (0, tN.useMemo)((() => ({
          name: Un,
          ranks: kn,
          nameColour: Qn
        })), [Un, kn, Qn]),
        an = Object.entries(hN.c).filter((NN => {
          let [nN, eN] = NN;
          const tN = bN.b[eN.cosmeticPack],
            ON = (0, GN.E)(eN.cosmetics, Dn) || (0, zN.y)(eN.cosmetics, Dn),
            VN = void 0 !== (0, zN.f)(nN);
          return !!(tN.clientSelectable || VN || ON) && !((tN.purchasable || VN) && !ON && !In)
        })),
        Pn = "piece" === (null === Kn || void 0 === Kn ? void 0 : Kn.kind) ? Kn : null,
        En = null !== Pn && PN[Pn.eO] === Pn.tO,
        mn = null !== Pn && !En && Tn.current[Pn.eO] === Pn.tO,
        Wn = null === Pn ? null : function(NN, nN, eN) {
          return Nn(NN, nN, AN(NN, eN))
        }(Pn.eO, Pn.tO, Dn),
        zn = (En || mn) && null !== Wn ? Pn : null,
        qn = In && null !== Kn ? (0, zN.g)(Kn, Dn) : null;

      function An(NN, nN) {
        let {
          eO: eN,
          tO: tN
        } = NN;
        const ON = `${eN}_${(0,TN.k)(tN)[0]}_${nN}`;
        un((NN => ({
          ...NN,
          [qN(eN, tN)]: nN
        }))), fn({
          kind: "piece",
          eO: eN,
          tO: ON
        }), ((NN, nN) => (0, zN.r)(NN, nN, Dn) || vn(NN, nN))(eN, ON) ? nn((NN => ({
          ...NN,
          [eN]: ON
        }))) : (PN[eN] && Cn(eN), yn(eN, ON, !0))
      }

      function Ne(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = nN === Tn.current[NN],
          ON = PN[NN] === nN,
          VN = (0, zN.r)(NN, nN, Dn),
          uN = !VN && (0, Bn.c)(pn, NN, nN),
          KN = VN || uN,
          HN = KN || tN ? [] : function(NN, nN, eN) {
            if ("cape" === NN) {
              const {
                needsSuperRankPerks: NN,
                rank: tN
              } = dN.h[nN];
              return [...NN && !(0, LN.b)(eN) ? [LN.q.rank] : [], ...void 0 === tN || eN.includes(tN) ? [] : [tN]]
            }
            return "nameColour" !== NN || (0, xN.He)(eN, nN) ? [] : [LN.q.rank]
          }(NN, nN, kn),
          FN = 0 === HN.length;
        return (0, QN.jsx)(jn, {
          locked: uN,
          children: (0, QN.jsxs)("div", {
            "data-pad-focusable": !0,
            className: fN()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: tN && !ON,
              TryingOnCharCustomPartWrapper: ON,
              DisabledCharCustomPartWrapper: !FN,
              CharCustomPartWrapperProfileEffect: "profileEffect" === NN
            }),
            onClick: () => {
              if (!FN) return eN = {
                eO: NN,
                tO: nN,
                missingRanks: HN,
                playerRanks: kn,
                canBuy: In
              }, void UN.NotificationProvider.showCustomPopup({
                body: NN => (0, QN.jsx)(mN, {
                  ...eN,
                  closePopup: NN
                }),
                disableExitButton: !0
              });
              var eN;
              if (fn({
                  kind: "piece",
                  eO: NN,
                  tO: nN
                }), KN) nn((eN => {
                if (eN[NN] === nN) {
                  const nN = {
                    ...eN
                  };
                  return delete nN[NN], nN
                }
                return {
                  ...eN,
                  [NN]: nN
                }
              }));
              else {
                var tN;
                if (PN[NN] && Cn(NN), nN === Tn.current[NN]) return;
                (wn || null !== (tN = Rn.current) && void 0 !== tN && tN.isReady()) && yn(NN, nN, !0)
              }
            },
            children: ["profileEffect" === NN && (0, QN.jsx)(sN.b, {
              profileEffect: nN,
              name: IN.getPlayerName(),
              cosmetics: IN.getPlayerCosmetics()
            }), "profileEffect" !== NN && (0, QN.jsx)(CN.b, {
              eO: NN,
              tO: nN
            }), KN && (0, QN.jsx)(oN.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), eN && (0, QN.jsx)(oN.d, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, nN)
      }

      function ne() {
        return (0, QN.jsxs)(QN.Fragment, {
          children: [!1, (0, QN.jsx)(lN, {
            wornOutfit: (0, XN.n)(Tn.current),
            onApply: NN => {
              Mn(NN)
            }
          }), (0, QN.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: an.map((NN => {
              let [nN, eN] = NN;
              const {
                cosmetics: tN
              } = eN, ON = (0, hN.f)(eN), VN = (0, zN.v)(tN, Dn), uN = !VN && function(NN, nN) {
                return Object.entries(nN).some((nN => {
                  let [eN, tN] = nN;
                  return (0, Bn.c)(NN, eN, tN)
                }))
              }(pn, tN), KN = VN || uN, HN = (0, XN.h)(ON, PN), FN = !HN && (0, XN.h)(tN, Tn.current);
              return (0, QN.jsx)(jn, {
                locked: uN,
                children: (0, QN.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: fN()("CharacterPresetCard", {
                    CharacterPresetCardActive: FN,
                    CharacterPresetCardTryingOn: HN
                  }),
                  onClick: () => {
                    fn({
                      kind: "characters",
                      setName: nN
                    }), KN && !(0, zN.y)(tN, Dn) ? function(NN) {
                      (0, XN.h)(NN, PN) ? nn({}): nn({
                        ...NN
                      })
                    }(ON) : Mn(ON)
                  },
                  children: [(0, QN.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,cN.j)(nN)})`
                    }
                  }), KN && (0, QN.jsx)(oN.d, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, nN)
            }))
          }), an.map((NN => {
            let [nN, {
              cosmetics: eN
            }] = NN;
            return (0, zN.y)(eN, Dn) && (0, QN.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, zN.c)(eN).map((NN => {
                let [nN, eN] = NN;
                return Ne(nN, eN)
              }))
            }, nN)
          }))]
        })
      }

      function ee(NN) {
        return (0, QN.jsxs)(QN.Fragment, {
          children: [("cape" === NN || "nameColour" === NN) && !(0, LN.b)(kn) && (0, QN.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, QN.jsx)(iN.h, {}), vN((0, iN.t)(Date.now()).unlockWithKey), In && (0, QN.jsx)(JN.m, {
              onClick: () => {
                EN()
              },
              children: vN("general:getItNow")
            })]
          }), "characters" === NN && ne(), "emote" === NN && (0, QN.jsx)(Hn, {
            emotes: Sn.get("emote"),
            equippedEmoteIds: (0, zN.m)(Tn.current.emote, Dn, vn),
            ownedPacks: Dn,
            onUpdateLoadout: NN => {
              const nN = (0, RN.j)(NN);
              var eN;
              Tn.current = {
                ...Tn.current,
                emote: nN
              }, IN.setPlayerCosmetics("emote", nN), kN(), eN = nN, sn.current = eN, null !== Gn.current && clearTimeout(Gn.current), Gn.current = setTimeout(cn, 350)
            },
            onEmoteSelected: NN => {
              dn(NN), fn({
                kind: "piece",
                eO: "emote",
                tO: NN
              })
            },
            onEquipPreviewSkin: () => {
              ! function(NN, nN) {
                for (const eN of rN.t)(0, hN.i)(eN) && NN(eN, "skin" === eN ? "skin_preview" : `${eN}_none`, !1);
                nN()
              }(yn, kN)
            }
          }), "characters" !== NN && "emote" !== NN && (nN = NN, (0, QN.jsxs)(QN.Fragment, {
            children: [!1, (0, QN.jsx)("div", {
              className: fN()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === nN
              }),
              children: Sn.get(nN).map((NN => {
                let {
                  tO: eN,
                  hasColours: tN
                } = NN;
                return Ne(nN, eN, tN)
              }))
            })]
          }))]
        });
        var nN
      }
      return (0, QN.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, QN.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, QN.jsx)("div", {
            ref: Xn,
            className: "CharCustomisPartSelectorWrapper",
            ...Yn,
            children: FN.map((NN => (0, QN.jsxs)("section", {
              ref: Jn(NN),
              className: fN()("CharCustomisationSection", {
                CharCustomisationSectionPending: !gn(NN)
              }),
              children: [(0, QN.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, QN.jsx)(oN.d, {
                  name: BN.E[NN]
                }), vN(BN.G[NN])]
              }), gn(NN) && ee(NN)]
            }, NN)))
          }), (0, QN.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [wn && (0, QN.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, QN.jsx)(MN.e, {
                cosmetics: {
                  ...Tn.current,
                  ...PN
                }
              })
            }), !wn && (0, QN.jsx)(ZN.CharacterPreview, {
              ref: Rn,
              forcedCosmetics: PN,
              Nr: rn.id,
              emotePlaySeq: rn.seq,
              nametag: xn,
              onReady: () => {
                for (const NN of rN.t) yn(NN, Tn.current[NN], !1)
              },
              onDrawn: NN => {
                var nN, eN;
                const tN = null === (nN = Rn.current) || void 0 === nN || null === (eN = nN.getDevTools()) || void 0 === eN ? void 0 : eN.canvas(),
                  ON = (NN, nN) => 0 === Object.keys(tn.current).length && JSON.stringify(IN.getPlayerCosmetics()) === NN && bn.current.seq === nN.seq && null === bn.current.id,
                  KN = JSON.stringify(IN.getPlayerCosmetics()),
                  HN = bn.current;
                if (!VN.m || !NN || void 0 === tN || !ON(KN, HN)) return;
                const FN = (0, uN.g)(IN),
                  fN = Rn.current.hideNametag();
                (0, uN.e)(tN, FN, (() => ON(KN, HN))).catch((NN => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", NN)
                })).finally(fN)
              },
              onSetupFailed: () => {
                Zn(!0)
              }
            }), null !== zn && (0, QN.jsx)(Fn, {
              eO: zn.eO,
              tO: zn.tO,
              colourGroup: Wn,
              onPickColour: NN => {
                An(zn, NN)
              }
            }), null !== qn && (0, QN.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, QN.jsx)(Ln, {
                get: qn
              })
            })]
          })]
        })
      })
    }))
  },
  57356: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      CharacterPreview: () => hN
    });
    var tN = eN(77),
      ON = eN(5229),
      VN = eN(772),
      uN = eN(4275),
      KN = eN(37495),
      HN = eN(37488),
      FN = eN(5181),
      fN = eN(4658),
      rN = eN(1546),
      dN = eN(1521);

    function LN(NN, nN, eN) {
      let {
        framing: tN,
        owner: ON
      } = eN;
      try {
        (0, rN.logClientErrorFromEveryPage)(nN, {
          site: "characterPreview",
          step: NN,
          framing: tN,
          owner: ON,
          client: HN.g.client()
        })
      } catch (VN) {
        console.warn("Failed to log the character preview's failure", VN)
      }
    }
    let BN = null;
    const jN = [],
      TN = .6 * Math.PI,
      hN = (0, tN.memo)((0, tN.forwardRef)((function(NN, nN) {
        let {
          onReady: eN,
          onDrawn: rN,
          onSetupFailed: hN,
          owner: RN = "other",
          framing: XN = "player",
          forcedCosmetics: YN,
          Nr: gN,
          emotePlaySeq: JN,
          turntableFromYaw: iN = null,
          nametag: wN
        } = NN;
        const ZN = (0, tN.useRef)(null),
          {
            width: bN,
            height: GN
          } = (0, ON.e)(ZN),
          sN = (0, tN.useRef)({
            width: bN,
            height: GN
          });
        sN.current = {
          width: bN,
          height: GN
        };
        const cN = (0, tN.useRef)(null),
          oN = (0, tN.useRef)({}),
          yN = (0, tN.useRef)({}),
          [CN, MN] = (0, tN.useState)(!1),
          DN = (0, tN.useRef)(eN);
        DN.current = eN;
        const pN = (0, tN.useRef)(rN);
        pN.current = rN;
        const vN = (0, tN.useRef)(hN);
        vN.current = hN;
        const IN = (0, tN.useRef)(null),
          SN = (0, tN.useRef)(!1),
          kN = (0, tN.useRef)(wN);
        kN.current = wN;
        const UN = (0, tN.useRef)(0),
          QN = (0, tN.useRef)(!1),
          lN = (0, tN.useRef)({
            framing: XN,
            owner: RN
          }),
          xN = (0, tN.useCallback)((() => {
            const NN = cN.current;
            if (!NN || !pN.current || SN.current || !QN.current) return;
            const nN = {};
            IN.current = nN, queueMicrotask((() => {
              if (IN.current !== nN) return;
              const eN = Promise.all(VN.t.map((nN => NN.untilDrawn(nN)))).then((() => !0), (nN => (console.error("Failed to draw the character preview", nN), cN.current === NN && NN.isReady() && LN("draw", nN, lN.current), !1))),
                tN = new Promise((NN => {
                  setTimeout((() => {
                    NN(!1)
                  }), 1e4)
                }));
              Promise.race([eN, tN]).then((eN => {
                const tN = pN.current;
                cN.current === NN && IN.current === nN && !SN.current && tN && (SN.current = !0, tN(eN))
              }))
            }))
          }), []);
        return (0, tN.useImperativeHandle)(nN, (() => {
          const NN = (NN, nN) => {
            var eN;
            (oN.current[NN] = nN, null !== YN && void 0 !== YN && YN[NN]) || (null === (eN = cN.current) || void 0 === eN || eN.setCosmetic(NN, nN), xN())
          };
          return {
            updateCosmetic: NN,
            setAllCosmetics(nN) {
              for (const tN of VN.t) {
                var eN;
                NN(tN, null !== (eN = nN[tN]) && void 0 !== eN ? eN : (0, uN.c)(tN))
              }
            },
            isReady() {
              var NN, nN;
              return null !== (NN = null === (nN = cN.current) || void 0 === nN ? void 0 : nN.isReady()) && void 0 !== NN && NN
            },
            resetCamera() {
              var NN;
              null === (NN = cN.current) || void 0 === NN || NN.resetCamera()
            },
            setOrbit(NN) {
              var nN;
              null === (nN = cN.current) || void 0 === nN || nN.setOrbit(NN)
            },
            turnCamera(NN) {
              var nN;
              const eN = KN.e[XN];
              null === (nN = cN.current) || void 0 === nN || nN.setOrbit({
                ...eN,
                yaw: eN.yaw + NN
              })
            },
            async ensureReadyForCapture(NN) {
              var nN;
              await (null === (nN = cN.current) || void 0 === nN ? void 0 : nN.untilDrawn(NN))
            },
            getDevTools() {
              var NN;
              return null !== (NN = cN.current) && void 0 !== NN && NN.isReady() ? cN.current.dev : null
            },
            hideNametag() {
              var NN;
              return UN.current++, null === (NN = cN.current) || void 0 === NN || NN.setNametag(null), () => {
                var NN, nN;
                (UN.current--, 0 === UN.current) && (null === (NN = cN.current) || void 0 === NN || NN.setNametag(null !== (nN = kN.current) && void 0 !== nN ? nN : null))
              }
            }
          }
        }), [YN, XN, xN]), (0, tN.useEffect)((() => {
          const NN = FN.b.register(RN);
          let nN = !0;
          const eN = NN => {
            const eN = cN.current,
              tN = HN.g.openCharacter(ZN.current, XN);
            if (cN.current = tN, BN = tN, eN) {
              eN.close();
              const {
                width: NN,
                height: nN
              } = sN.current;
              NN > 0 && nN > 0 && tN.resize(NN, nN)
            }
            yN.current = {}, MN(!1), tN.ready.then((() => {
              if (nN && cN.current === tN)
                if (MN(!0), NN) {
                  tN.resetCamera();
                  for (const NN of VN.t) {
                    var eN;
                    tN.setCosmetic(NN, null !== (eN = oN.current[NN]) && void 0 !== eN ? eN : (0, uN.c)(NN))
                  }
                } else DN.current()
            })).catch((NN => {
              var eN;
              (console.error("Failed to set up the character preview", NN), nN && cN.current === tN) && (LN("setup", NN, lN.current), null === (eN = vN.current) || void 0 === eN || eN.call(vN))
            }))
          };
          eN(!1);
          const tN = {
            reopen: () => {
              eN(!0)
            }
          };
          return jN.push(tN), () => {
            nN = !1, NN();
            const eN = cN.current;
            BN === eN && (eN.resetCamera(), BN = null), eN.close(), cN.current = null;
            const ON = jN.indexOf(tN);
            if (jN.splice(ON, 1), ON === jN.length && ON > 0) {
              const NN = jN[ON - 1];
              queueMicrotask((() => {
                jN.at(-1) === NN && null === BN && HN.g.sharesCharacter() && NN.reopen()
              }))
            }
          }
        }), []), (0, tN.useEffect)((() => {
          bN <= 0 || GN <= 0 || cN.current.resize(bN, GN)
        }), [bN, GN]), (0, tN.useEffect)((() => {
          if (!CN) return;
          const NN = yN.current;
          for (const nN of VN.t) {
            const eN = null === YN || void 0 === YN ? void 0 : YN[nN],
              tN = NN[nN];
            eN && eN !== tN ? cN.current.setCosmetic(nN, eN) : !eN && tN && oN.current[nN] && cN.current.setCosmetic(nN, oN.current[nN])
          }
          yN.current = {
            ...YN
          }, QN.current = !0, xN()
        }), [YN, CN, xN]), (0, tN.useEffect)((() => {
          CN && cN.current.playEmote(null !== gN && void 0 !== gN ? gN : null)
        }), [gN, JN, CN]), (0, tN.useEffect)((() => {
          CN && 0 === UN.current && cN.current.setNametag(null !== wN && void 0 !== wN ? wN : null)
        }), [wN, CN]), (0, tN.useEffect)((() => {
          if (!CN || null === iN) return;
          const NN = cN.current,
            {
              pitch: nN,
              radius: eN
            } = KN.e[XN];
          if ((0, fN.b)()) return NN.setOrbit({
            yaw: iN + TN,
            pitch: nN,
            radius: eN
          }), () => {
            BN === NN && NN.resetCamera()
          };
          const tN = performance.now();
          let ON = 0;
          const VN = uN => {
            cN.current === NN && (NN.setOrbit({
              yaw: iN + (uN - tN) / 6e3 * 2 * Math.PI,
              pitch: nN,
              radius: eN
            }), ON = requestAnimationFrame(VN))
          };
          return ON = requestAnimationFrame(VN), () => {
            cancelAnimationFrame(ON), BN === NN && NN.resetCamera()
          }
        }), [CN, iN]), (0, dN.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: ZN
        })
      })))
  },
  37524: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(2428),
      ON = eN(1862);
    const VN = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(NN, nN) {
        NN !== this.userContext && this.sendHeld(), this.userContext = NN;
        for (const [tN, ON] of nN) this.pending.set(tN, ON);
        if (null !== this.timer) return;
        const eN = this.lastSentAt + 1100 - Date.now();
        eN <= 0 ? this.send(NN) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eN), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(NN) {
        const nN = Array.from(this.pending, (NN => {
          let [nN, eN] = NN;
          return {
            eO: nN,
            tO: eN
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ON.d.updateCosmetics(NN, nN).catch((NN => {
          console.error("Failed to update cosmetics", NN)
        }))
      }
    };

    function uN(NN, nN) {
      for (const [eN, tN] of nN) NN.setPlayerCosmetics(eN, tN);
      if (null === tN.gameBridge.latest("connectedGame").websocketUrl) VN.save(NN, nN);
      else
        for (const [eN, ON] of nN) tN.gameBridge.send("updateMyCosmetic", {
          eO: eN,
          tO: ON
        })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);