export const id = 307;
export const ids = [307];
export const modules = {
  55688: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      CharacterCustomisationUI: () => Dj
    });
    var nU = eU(70),
      FU = eU(4031),
      OU = eU(6651),
      pU = eU(6618),
      KU = eU(1468),
      TU = eU(1475),
      wU = eU(1406),
      qU = eU.n(wU),
      uU = eU(811),
      AU = eU(763),
      lU = eU(752),
      JU = eU(460),
      WU = eU(1527),
      aU = eU(3368),
      zU = eU(2098),
      fU = eU(4660),
      tU = eU(7361),
      HU = eU(5053),
      DU = eU(2742),
      RU = eU(1979),
      LU = eU(4234),
      SU = eU(15),
      cU = eU(55696),
      NU = eU(2089),
      XU = eU(3361),
      oU = eU(5002),
      EU = eU(3321),
      BU = eU(1899);
    eU(4964), eU(39472), eU(5056);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    eU(5290);
    var ZU = eU(2776),
      rU = eU(5096),
      YU = eU(4290),
      IU = eU(4710),
      GU = eU(2020),
      hU = eU(2246);
    class VU {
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
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return UU.map(((UU, eU) => {
          var nU, FU;
          return null !== (nU = null !== (FU = this.slots.get(eU)) && void 0 !== FU ? FU : jU.get(eU)) && void 0 !== nU ? nU : UU
        }))
      }
    }
    class yU extends IU.e {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new VU;
        super("saved outfits", (async jU => {
          const eU = UU.isFor(jU.whamm),
            nU = new Map(UU.slots),
            FU = await GU.e.getSavedOutfits(jU);
          return eU ? UU.overlay(FU, nU) : FU
        })), this.unsaved = UU, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(UU, jU) {
        var eU, nU;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(UU)) || this.unsaved.before.set(UU, null !== (eU = null === (nU = this.getState().data) || void 0 === nU ? void 0 : nU[UU]) && void 0 !== eU ? eU : {});
        this.unsaved.slots.set(UU, jU), this.update((eU => eU.map(((eU, nU) => nU === UU ? jU : eU)))), this.sending || this.sendUnsaved()
      }
      clear(UU) {
        this.save(UU, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let UU = !1;
        for (; this.unsaved.slots.size > 0;) {
          const eU = new Map(this.unsaved.slots);
          let nU = this.getState().accountId;
          try {
            const UU = await TU.userContextManager.getCurrentUserContext();
            if (nU = UU.whamm, this.unsaved.moveTo(UU.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: jU,
              data: FU
            } = this.getState();
            let OU = FU;
            jU === UU.whamm && null !== OU || (OU = this.unsaved.overlay(await GU.e.getSavedOutfits(UU)), this.refresh()), await GU.e.setSavedOutfits(UU, OU), this.unsaved.isFor(UU.whamm) && OU.forEach(((UU, jU) => {
              const nU = this.unsaved.slots.get(jU);
              void 0 === nU || nU === eU.get(jU) ? this.unsaved.before.delete(jU) : this.unsaved.before.set(jU, UU)
            }))
          } catch (jU) {
            if (console.error("Failed to save outfits", jU), this.getState().accountId === nU && [...this.unsaved.slots].every((UU => {
                let [jU, nU] = UU;
                return eU.get(jU) === nU
              }))) {
              const jU = [...eU.values()].every(tU.h);
              hU.h.showMessage({
                translationKey: jU ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const nU = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((UU => UU.map(((UU, jU) => {
                var eU;
                return null !== (eU = nU.get(jU)) && void 0 !== eU ? eU : UU
              })))), UU = !0
            }
          }
          for (const [UU, jU] of eU) this.unsaved.slots.get(UU) === jU && this.unsaved.slots.delete(UU)
        }
        this.sending = !1, UU && this.refresh()
      }
    }
    const iU = new yU;
    var gU = eU(1853),
      QU = eU(1435);

    function CU(UU) {
      let {
        wornOutfit: jU,
        onApply: eU
      } = UU;
      const {
        t: FU
      } = (0, WU.P)(), {
        accountId: OU,
        data: pU
      } = (0, IU.j)(iU, !1), {
        userContext: TU
      } = (0, KU.b)();

      function wU(UU) {
        var eU;
        (0, tU.b)(null !== (eU = iU.getState().data) && void 0 !== eU ? eU : [], jU, UU) ? hU.h.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): iU.save(UU, jU)
      }
      return (0, nU.useEffect)((() => {
        iU.ensureLoaded()
      }), []), null === pU || OU !== TU.whamm ? null : (0, QU.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, QU.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: FU("homePage:myOutfits")
        }), (0, QU.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: pU.map(((UU, nU) => {
            const pU = (0, tU.h)(UU);
            return (0, QU.jsxs)("div", {
              className: qU()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !pU
              }),
              children: [(0, QU.jsxs)("div", {
                ...(0, RU.jb)(),
                role: pU ? "button" : "link",
                "data-pad-focusable": !0,
                className: qU()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: pU,
                  CharacterPresetCardActive: !pU && (0, tU.e)(UU, jU)
                }),
                onClick: () => {
                  pU ? wU(nU) : eU(UU)
                },
                children: [pU && (0, QU.jsxs)(QU.Fragment, {
                  children: [(0, QU.jsx)(BU.c, {
                    name: "plus"
                  }), FU("homePage:saveOutfit")]
                }), !pU && (0, QU.jsxs)(QU.Fragment, {
                  children: [(0, QU.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, QU.jsx)(YU.b, {
                      cosmetics: UU
                    })
                  }), (0, QU.jsx)(RU.Z, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, tU.e)(jU, UU) || wU(nU)
                    },
                    children: FU("general:save")
                  })]
                })]
              }), !pU && (0, QU.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": FU("general:delete"),
                title: FU("general:delete"),
                onClick: () => {
                  !async function(UU, jU) {
                    const eU = await gU.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: nU,
                        data: FU
                      } = iU.getState();
                    !0 === eU && nU === OU && null !== FU && (0, tU.f)(FU[UU], jU) && iU.clear(UU)
                  }(nU, UU)
                },
                children: (0, QU.jsx)(BU.c, {
                  name: "trash-can"
                })
              })]
            }, nU)
          }))
        })]
      })
    }
    var mU = eU(474),
      kU = eU(1858),
      sU = eU(3319);

    function bU() {
      (0, sU.s)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function MU(UU) {
      let {
        Zj: jU,
        rj: eU,
        missingRanks: nU,
        playerRanks: FU,
        canBuy: OU,
        closePopup: pU
      } = UU;
      const {
        t: KU
      } = (0, WU.P)(), TU = (0, LU.n)(Date.now()), wU = lU.u.find((UU => FU.includes(UU.rank))), qU = KU((void 0 === wU ? TU : (0, LU.j)(wU.id)).nameKey), {
        title: uU,
        subtitle: JU,
        textOpts: aU,
        soldRankUnlocks: zU
      } = function(UU, jU, eU, nU) {
        const FU = UU.find((UU => !(0, lU.l)(lU.u, UU)));
        if (void 0 === FU) return {
          title: eU.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === FU) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: nU
            }
          },
          soldRankUnlocks: !1
        };
        const OU = {
          rank: AU.k[FU].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: jU.some(AU.s) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: OU,
            subtitle: {
              ...OU,
              tierRank: nU
            }
          },
          soldRankUnlocks: !1
        }
      }(nU, FU, TU, qU), fU = OU && zU;
      return (0, QU.jsx)(kU.n, {
        className: "RankLockedCosmeticPopup",
        title: uU,
        subtitle: JU,
        textOpts: aU,
        confirm: fU ? {
          text: "general:getItNow",
          onClick: () => {
            pU(), bU()
          }
        } : {
          text: "general:ok",
          onClick: pU
        },
        cancel: fU ? {
          text: "general:cancel",
          onClick: pU
        } : void 0,
        children: (0, QU.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, QU.jsx)(rU.c, {
            Zj: jU,
            rj: eU
          })
        })
      })
    }
    var xU = eU(39551),
      vU = eU(4630);

    function PU(UU, jU) {
      const eU = (0, aU.l)(UU, jU);
      return void 0 === (null === eU || void 0 === eU ? void 0 : eU.colourGroup) ? null : `${eU.cosmeticPack}_${UU}_${eU.colourGroup}`
    }

    function dU(UU, jU) {
      const eU = new Set,
        nU = new Set,
        FU = new Set;
      for (const OU of Object.keys(aU.g[UU])) {
        const pU = PU(UU, OU);
        null !== pU && ((0, vU.r)(UU, OU, jU) ? (nU.add(pU), (0, vU.x)((0, aU.l)(UU, OU).cosmeticPack, jU) || FU.add(pU)) : eU.add(pU))
      }
      for (const OU of eU) nU.has(OU) && FU.add(OU);
      return FU
    }

    function Uj(UU, jU, eU) {
      var nU;
      const FU = (0, aU.l)(UU, jU);
      if (void 0 === (null === FU || void 0 === FU ? void 0 : FU.colourGroup)) return null;
      const OU = null === (nU = NU.b[FU.cosmeticPack].colourGroups) || void 0 === nU ? void 0 : nU[FU.colourGroup];
      return !0 !== (null === OU || void 0 === OU ? void 0 : OU.showSwatchSelector) || eU.has(PU(UU, jU)) ? null : OU
    }

    function jj(UU, jU, eU, nU) {
      return !(0, vU.r)(UU, jU, eU) || nU && null !== (0, vU.m)(UU, jU, eU)
    }

    function ej(UU, jU, eU, nU) {
      const FU = dU(UU, jU),
        OU = [],
        pU = Object.keys(aU.g[UU]).sort(((jU, eU) => {
          var nU, FU, OU, pU;
          return (null !== (nU = null === (FU = (0, aU.l)(UU, jU)) || void 0 === FU ? void 0 : FU.clientIdx) && void 0 !== nU ? nU : 0) - (null !== (OU = null === (pU = (0, aU.l)(UU, eU)) || void 0 === pU ? void 0 : pU.clientIdx) && void 0 !== OU ? OU : 0)
        }));
      for (const TU of pU) {
        var KU;
        if (!jj(UU, TU, jU, eU)) continue;
        const pU = Uj(UU, TU, FU),
          wU = (0, aU.j)(TU);
        if (null === pU || !wU) {
          OU.push({
            rj: TU,
            hasColours: !1
          });
          continue
        }
        const qU = (0, NU.h)(pU.colours),
          uU = null !== (KU = nU[PU(UU, TU)]) && void 0 !== KU ? KU : qU;
        (null === (0, aU.l)(UU, `${UU}_${wU[0]}_${uU}`) ? qU : uU).toString() === wU[1].toString() && OU.push({
          rj: TU,
          hasColours: !0
        })
      }
      return OU
    }
    const nj = CSS.supports("content-visibility", "auto");

    function Fj(UU, jU, eU) {
      const FU = (0, nU.useRef)(null),
        OU = (0, nU.useRef)(new Map),
        pU = (0, nU.useRef)(null),
        KU = (0, nU.useRef)(null),
        [TU, wU] = (0, nU.useState)(new Set);

      function qU() {
        null !== KU.current && (cancelAnimationFrame(KU.current), KU.current = null)
      }

      function uU(UU, jU, eU) {
        if (0 === eU) return void(KU.current = null);
        const nU = FU.current,
          OU = nU.scrollTop;
        nU.scrollTop += UU.getBoundingClientRect().top - nU.getBoundingClientRect().top;
        const pU = nU.scrollTop === OU ? jU + 1 : 0;
        KU.current = pU > 2 ? null : requestAnimationFrame((() => {
          uU(UU, pU, eU - 1)
        }))
      }
      return (0, nU.useEffect)((() => {
        if (nj) return;
        const UU = new Map;
        for (const [eU, nU] of OU.current) UU.set(nU, eU);
        const jU = new IntersectionObserver((jU => {
          const eU = jU.filter((UU => UU.isIntersecting));
          eU.length > 0 && wU((jU => {
            const nU = new Set(jU);
            for (const FU of eU) nU.add(UU.get(FU.target));
            return nU
          }))
        }), {
          root: FU.current,
          rootMargin: "100% 0px"
        });
        for (const eU of UU.keys()) jU.observe(eU);
        return () => {
          jU.disconnect()
        }
      }), [UU]), (0, nU.useLayoutEffect)((() => {
        var nU;
        const FU = 0 === jU.seq ? UU[0] : UU.includes(jU.tab) ? jU.tab : null !== (nU = pU.current) && void 0 !== nU ? nU : UU[0];
        pU.current = FU, eU(FU);
        const KU = OU.current.get(jU.tab);
        return 0 !== jU.seq && KU && uU(KU, 0, 30), qU
      }), [jU]), {
        listRef: FU,
        listProps: {
          onScroll: function() {
            if (null !== KU.current) return;
            const jU = FU.current,
              nU = jU.getBoundingClientRect().top,
              TU = jU.scrollTop + jU.clientHeight >= jU.scrollHeight - 2;
            let wU = UU[0];
            for (const eU of UU) {
              const UU = OU.current.get(eU);
              UU && (TU || UU.getBoundingClientRect().top <= nU + 48) && (wU = eU)
            }
            wU !== pU.current && (pU.current = wU, eU(wU))
          },
          onWheel: qU,
          onTouchStart: qU,
          onPointerDown: qU,
          onKeyDown: qU
        },
        isSectionDrawn: UU => nj || TU.has(UU),
        sectionRef: UU => jU => {
          jU ? OU.current.set(UU, jU) : OU.current.delete(UU)
        }
      }
    }
    var Oj = eU(3373),
      pj = eU(5088),
      Kj = eU(1863);

    function Tj(UU) {
      let {
        emotes: jU,
        equippedEmoteIds: eU,
        ownedPacks: nU,
        onUpdateLoadout: FU,
        onEmoteSelected: OU,
        onEquipPreviewSkin: pU
      } = UU;
      const {
        t: KU
      } = (0, WU.P)(), TU = new Set(eU), wU = eU.length >= uU.k;
      return (0, QU.jsxs)(QU.Fragment, {
        children: [!1, (0, QU.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, QU.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: KU("emotes:equippedCount", {
              count: eU.length,
              max: uU.k
            })
          }), (0, QU.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: KU("emotes:loadoutHint")
          })]
        }), (0, QU.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: jU.map((UU => {
            var jU, pU;
            let {
              rj: uU
            } = UU;
            const AU = uU,
              lU = eU.indexOf(AU),
              JU = -1 !== lU,
              WU = (0, vU.r)("emote", AU, nU),
              aU = WU || !JU && wU;
            return (0, QU.jsxs)("div", {
              className: qU()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: JU
              }),
              onClick: () => {
                OU(AU)
              },
              children: [(0, QU.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, QU.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,pj.g)("emote",AU)})`
                  },
                  "aria-hidden": !0
                }), (0, QU.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (jU = null === (pU = (0, Oj.h)(AU)) || void 0 === pU ? void 0 : pU.displayName) && void 0 !== jU ? jU : AU
                })]
              }), (0, QU.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [JU && (0, QU.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: lU + 1
                }), WU && (0, QU.jsx)(BU.c, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, QU.jsx)(Kj.f, {
                  tooltipInner: (0, QU.jsx)(QU.Fragment, {
                    children: KU(JU ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, QU.jsx)("div", {
                    className: qU()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: aU,
                      EmoteCustomPartToggleEquipped: JU
                    }),
                    onClick: UU => {
                      UU.stopPropagation(), aU || function(UU) {
                        TU.has(UU) ? FU(eU.filter((jU => jU !== UU))) : wU || FU([...eU, UU])
                      }(AU)
                    },
                    children: (0, QU.jsx)(BU.c, {
                      name: JU ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, AU)
          }))
        })]
      })
    }
    var wj = eU(1621);

    function qj(UU) {
      var jU;
      let {
        Zj: eU,
        rj: nU,
        colourGroup: FU,
        onPickColour: OU
      } = UU;
      const pU = null === (jU = (0, aU.j)(nU)) || void 0 === jU ? void 0 : jU[1].toString(),
        KU = FU.colours.map(((UU, jU) => ({
          colour: UU,
          index: jU
        }))).sort(((UU, jU) => UU.colour.order - jU.colour.order));
      return (0, QU.jsxs)(wj.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, QU.jsx)(BU.c, {
          className: "CharCustomisationPiecePanelIcon",
          name: JU.K[eU]
        }), (0, QU.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: KU.map((UU => {
            let {
              colour: jU,
              index: eU
            } = UU;
            return (0, QU.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${eU+1}`,
              className: qU()("CosmeticColorOption", {
                CosmeticColorOptionSelected: pU === eU.toString()
              }),
              style: {
                backgroundColor: `rgb(${jU.rbg.join(",")})`
              },
              onClick: () => {
                OU(eU)
              }
            }, jU.rbg.join())
          }))
        })]
      })
    }
    var uj = eU(46759),
      Aj = eU(6948);

    function lj(UU) {
      let {
        name: jU
      } = UU;
      const {
        t: eU
      } = (0, WU.P)(), {
        clientEscMenuOptions: nU
      } = (0, SU.p)(["clientEscMenuOptions"]), FU = nU.ownCosmeticsInFirstPerson;
      return (0, QU.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [eU("general:showInFirstPerson"), (0, QU.jsx)(Aj.d, {
          checked: (0, uj.f)(FU, jU),
          onChange: UU => {
            SU.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...FU,
                [jU]: UU.target.checked
              }
            })
          }
        })]
      })
    }
    var Jj = eU(4923),
      Wj = eU(4090);
    const aj = {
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

    function zj(UU) {
      let {
        get: {
          kind: jU,
          pack: eU
        }
      } = UU;
      const {
        t: nU
      } = (0, WU.P)();
      return (0, QU.jsxs)(RU.S, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, Jj.d)(eU, "triedOnGet")
        },
        children: [(0, QU.jsx)(BU.c, {
          name: "store"
        }), "characters" === jU ? nU("homePage:getPack", {
          name: (0, Wj.i)(eU)
        }) : nU(aj[jU])]
      })
    }
    var fj = eU(4632);

    function tj(UU) {
      let {
        locked: jU,
        children: eU
      } = UU;
      return jU ? (0, QU.jsx)(Hj, {
        children: eU
      }) : eU
    }

    function Hj(UU) {
      var jU;
      let {
        children: eU
      } = UU;
      const {
        t: nU
      } = (0, WU.P)(), {
        userContext: FU
      } = (0, KU.b)(), OU = null !== (jU = FU.dailyDrop) && void 0 !== jU && jU.hidden ? nU("dailyDrop:lockedFromHidden") : nU("dailyDrop:lockedFrom");
      return (0, QU.jsx)(Kj.f, {
        tooltipInner: (0, QU.jsx)(QU.Fragment, {
          children: OU
        }),
        children: eU
      })
    }
    const Dj = (0, nU.memo)((function(UU) {
      var jU, eU;
      let {
        sections: wU,
        jump: IU,
        onSectionShown: GU
      } = UU;
      const {
        t: hU
      } = (0, WU.P)(), {
        userContext: VU,
        isUserContextUpdating: yU
      } = (0, KU.b)(), iU = (0, FU.c)(), {
        gameState: kU
      } = (0, SU.p)(["gameState"]), [sU, jj] = (0, nU.useState)({}), nj = (0, nU.useRef)(sU);
      nj.current = sU;
      const [Oj, pj] = (0, nU.useState)({}), [Kj, wj] = (0, nU.useState)(null), {
        previewEmote: Aj,
        triggerEmote: Jj
      } = (0, HU.g)(), Wj = (0, nU.useRef)(uU.o.reduce(((UU, jU) => (UU[jU] = (0, fU.d)(jU), UU)), {})), aj = (0, nU.useRef)(!1), Hj = (0, nU.useRef)(null), {
        listRef: Dj,
        listProps: Rj,
        isSectionDrawn: Lj,
        sectionRef: Sj
      } = Fj(wU, IU, GU), [cj, Nj] = (0, nU.useState)(!1), Xj = (0, nU.useRef)(Aj);
      Xj.current = Aj;
      const oj = (0, nU.useRef)(null),
        Ej = (0, nU.useRef)(null);

      function Bj() {
        null !== oj.current && (clearTimeout(oj.current), oj.current = null);
        const UU = Ej.current;
        null !== UU && (Ej.current = null, (0, xU.e)(VU, [
          ["emote", UU]
        ]))
      }

      function Zj(UU, jU, eU) {
        var nU;
        Wj.current = {
          ...Wj.current,
          [UU]: jU
        }, iU(), eU && (0, xU.e)(VU, [
          [UU, jU]
        ]);
        const FU = (0, aU.j)(jU),
          OU = PU(UU, jU);
        FU && null !== OU && pj((UU => ({
          ...UU,
          [OU]: parseInt(FU[1])
        }))), null !== (nU = Hj.current) && void 0 !== nU && nU.isReady() && Hj.current.updateCosmetic(UU, jU)
      }

      function rj(UU) {
        jj((jU => {
          const eU = {
            ...jU
          };
          return delete eU[UU], eU
        }))
      }

      function Yj(UU) {
        Object.keys(sU).length > 0 && jj({});
        const jU = (0, vU.k)(UU, Wj.current, Ij, hj);
        for (const [eU, nU] of jU) Zj(eU, nU, !1);
        jU.length > 0 && (0, xU.e)(VU, jU)
      }(0, DU.b)("cosmeticsUpdated", (UU => {
        let jU = !1;
        for (const {
            local: eU,
            Zj: nU,
            rj: FU
          }
          of UU) {
          if (!eU) return;
          jU = !0, aj.current || Zj(nU, FU, !1), iU()
        }
        jU && (aj.current = !0)
      })), (0, nU.useEffect)((() => {
        if (!yU) {
          for (const [UU, jU] of Object.entries(VU.getPlayerCosmetics())) Zj(UU, jU, !1);
          iU()
        }
      }), [yU]), (0, nU.useEffect)((() => () => {
        Bj()
      }), []);
      const Ij = VU.getOwnedCosmeticPacks(),
        Gj = (0, fj.b)(VU.dailyDrop, Ij),
        hj = (UU, jU) => (0, fj.f)(Gj, UU, jU),
        Vj = (0, ZU.usePurchasesAllowed)(),
        yj = (0, nU.useMemo)((() => {
          const UU = new Map;
          for (const jU of wU) "characters" !== jU && UU.set(jU, ej(jU, Ij, Vj, Oj));
          return UU
        }), [wU, Ij, Vj, Oj]),
        ij = VU.getPlayerRanks(),
        gj = VU === TU.NULL_USER_CONTEXT ? "" : VU.getPlayerName(),
        Qj = null !== (jU = null !== (eU = sU.nameColour) && void 0 !== eU ? eU : VU.getPlayerCosmetics().nameColour) && void 0 !== jU ? jU : AU.e,
        Cj = (0, nU.useMemo)((() => ({
          name: gj,
          ranks: ij,
          nameColour: Qj
        })), [gj, ij, Qj]),
        mj = Object.entries(zU.e).filter((UU => {
          let [jU, eU] = UU;
          const nU = NU.b[eU.cosmeticPack],
            FU = (0, XU.C)(eU.cosmetics, Ij) || (0, vU.A)(eU.cosmetics, Ij),
            OU = void 0 !== (0, vU.c)(jU);
          return !!(nU.clientSelectable || OU || FU) && !((nU.purchasable || OU) && !FU && !Vj)
        })),
        kj = "piece" === (null === Kj || void 0 === Kj ? void 0 : Kj.kind) ? Kj : null,
        sj = null !== kj && sU[kj.Zj] === kj.rj,
        bj = null !== kj && !sj && Wj.current[kj.Zj] === kj.rj,
        Mj = null === kj ? null : function(UU, jU, eU) {
          return Uj(UU, jU, dU(UU, eU))
        }(kj.Zj, kj.rj, Ij),
        xj = (sj || bj) && null !== Mj ? kj : null,
        vj = Vj && null !== Kj ? (0, vU.g)(Kj, Ij) : null;

      function Pj(UU, jU) {
        let {
          Zj: eU,
          rj: nU
        } = UU;
        const FU = `${eU}_${(0,aU.j)(nU)[0]}_${jU}`;
        pj((UU => ({
          ...UU,
          [PU(eU, nU)]: jU
        }))), wj({
          kind: "piece",
          Zj: eU,
          rj: FU
        }), ((UU, jU) => (0, vU.r)(UU, jU, Ij) || hj(UU, jU))(eU, FU) ? jj((UU => ({
          ...UU,
          [eU]: FU
        }))) : (sU[eU] && rj(eU), Zj(eU, FU, !0))
      }

      function dj(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const nU = jU === Wj.current[UU],
          FU = sU[UU] === jU,
          OU = (0, vU.r)(UU, jU, Ij),
          pU = !OU && (0, fj.f)(Gj, UU, jU),
          KU = OU || pU,
          TU = KU || nU ? [] : function(UU, jU, eU) {
            if ("cape" === UU) {
              const {
                needsSuperRankPerks: UU,
                rank: nU
              } = AU.h[jU];
              return [...UU && !(0, lU.d)(eU) ? [lU.w.rank] : [], ...void 0 === nU || eU.includes(nU) ? [] : [nU]]
            }
            return "nameColour" !== UU || (0, mU.id)(eU, jU) ? [] : [lU.w.rank]
          }(UU, jU, ij),
          wU = 0 === TU.length;
        return (0, QU.jsx)(tj, {
          locked: pU,
          children: (0, QU.jsxs)("div", {
            "data-pad-focusable": !0,
            className: qU()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: nU && !FU,
              TryingOnCharCustomPartWrapper: FU,
              DisabledCharCustomPartWrapper: !wU,
              CharCustomPartWrapperProfileEffect: "profileEffect" === UU
            }),
            onClick: () => {
              if (!wU) return eU = {
                Zj: UU,
                rj: jU,
                missingRanks: TU,
                playerRanks: ij,
                canBuy: Vj
              }, void gU.NotificationProvider.showCustomPopup({
                body: UU => (0, QU.jsx)(MU, {
                  ...eU,
                  closePopup: UU
                }),
                disableExitButton: !0
              });
              var eU;
              if (wj({
                  kind: "piece",
                  Zj: UU,
                  rj: jU
                }), KU) jj((eU => {
                if (eU[UU] === jU) {
                  const jU = {
                    ...eU
                  };
                  return delete jU[UU], jU
                }
                return {
                  ...eU,
                  [UU]: jU
                }
              }));
              else {
                var nU;
                if (sU[UU] && rj(UU), jU === Wj.current[UU]) return;
                (cj || null !== (nU = Hj.current) && void 0 !== nU && nU.isReady()) && Zj(UU, jU, !0)
              }
            },
            children: ["profileEffect" === UU && (0, QU.jsx)(oU.c, {
              profileEffect: jU,
              name: VU.getPlayerName(),
              cosmetics: VU.getPlayerCosmetics()
            }), "profileEffect" !== UU && (0, QU.jsx)(rU.c, {
              Zj: UU,
              rj: jU
            }), KU && (0, QU.jsx)(BU.c, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), eU && (0, QU.jsx)(BU.c, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, jU)
      }

      function Ue() {
        return (0, QU.jsxs)(QU.Fragment, {
          children: [!1, (0, QU.jsx)(CU, {
            wornOutfit: (0, tU.l)(Wj.current),
            onApply: UU => {
              Yj(UU)
            }
          }), (0, QU.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: mj.map((UU => {
              let [jU, eU] = UU;
              const {
                cosmetics: nU
              } = eU, FU = (0, zU.i)(eU), OU = (0, vU.u)(nU, Ij), pU = !OU && function(UU, jU) {
                return Object.entries(jU).some((jU => {
                  let [eU, nU] = jU;
                  return (0, fj.f)(UU, eU, nU)
                }))
              }(Gj, nU), KU = OU || pU, TU = (0, tU.e)(FU, sU), wU = !TU && (0, tU.e)(nU, Wj.current);
              return (0, QU.jsx)(tj, {
                locked: pU,
                children: (0, QU.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: qU()("CharacterPresetCard", {
                    CharacterPresetCardActive: wU,
                    CharacterPresetCardTryingOn: TU
                  }),
                  onClick: () => {
                    wj({
                      kind: "characters",
                      setName: jU
                    }), KU && !(0, vU.A)(nU, Ij) ? function(UU) {
                      (0, tU.e)(UU, sU) ? jj({}): jj({
                        ...UU
                      })
                    }(FU) : Yj(FU)
                  },
                  children: [(0, QU.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,EU.k)(jU)})`
                    }
                  }), KU && (0, QU.jsx)(BU.c, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, jU)
            }))
          }), mj.map((UU => {
            let [jU, {
              cosmetics: eU
            }] = UU;
            return (0, vU.A)(eU, Ij) && (0, QU.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, vU.b)(eU).map((UU => {
                let [jU, eU] = UU;
                return dj(jU, eU)
              }))
            }, jU)
          }))]
        })
      }

      function je(UU) {
        return (0, QU.jsxs)(QU.Fragment, {
          children: [("cape" === UU || "nameColour" === UU) && !(0, lU.d)(ij) && (0, QU.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, QU.jsx)(LU.f, {}), hU((0, LU.n)(Date.now()).unlockWithKey), Vj && (0, QU.jsx)(RU.o, {
              onClick: () => {
                bU()
              },
              children: hU("general:getItNow")
            })]
          }), "characters" === UU && Ue(), "emote" === UU && (0, QU.jsx)(Tj, {
            emotes: yj.get("emote"),
            equippedEmoteIds: (0, vU.o)(Wj.current.emote, Ij, hj),
            ownedPacks: Ij,
            onUpdateLoadout: UU => {
              const jU = (0, fU.o)(UU);
              var eU;
              Wj.current = {
                ...Wj.current,
                emote: jU
              }, VU.setPlayerCosmetics("emote", jU), iU(), eU = jU, Ej.current = eU, null !== oj.current && clearTimeout(oj.current), oj.current = setTimeout(Bj, 350)
            },
            onEmoteSelected: UU => {
              Jj(UU), wj({
                kind: "piece",
                Zj: "emote",
                rj: UU
              })
            },
            onEquipPreviewSkin: () => {
              ! function(UU, jU) {
                for (const eU of uU.o)(0, zU.j)(eU) && UU(eU, "skin" === eU ? "skin_preview" : `${eU}_none`, !1);
                jU()
              }(Zj, iU)
            }
          }), "characters" !== UU && "emote" !== UU && (jU = UU, (0, QU.jsxs)(QU.Fragment, {
            children: [!1, (0, QU.jsx)("div", {
              className: qU()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === jU
              }),
              children: yj.get(jU).map((UU => {
                let {
                  rj: eU,
                  hasColours: nU
                } = UU;
                return dj(jU, eU, nU)
              }))
            })]
          }))]
        });
        var jU
      }
      return (0, QU.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, QU.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, QU.jsx)("div", {
            ref: Dj,
            className: "CharCustomisPartSelectorWrapper",
            ...Rj,
            children: wU.map((UU => {
              const jU = (0, uj.c)(UU, Wj.current);
              return (0, QU.jsxs)("section", {
                ref: Sj(UU),
                className: qU()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !Lj(UU)
                }),
                children: [(0, QU.jsxs)("h3", {
                  className: qU()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== jU
                  }),
                  children: [(0, QU.jsx)(BU.c, {
                    name: JU.K[UU]
                  }), hU(JU.O[UU]), null !== jU && (0, QU.jsx)(lj, {
                    name: jU
                  })]
                }), Lj(UU) && je(UU)]
              }, UU)
            }))
          }), (0, QU.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [cj && (0, QU.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, QU.jsx)(YU.b, {
                cosmetics: {
                  ...Wj.current,
                  ...sU
                }
              })
            }), !cj && (0, QU.jsx)(cU.CharacterPreview, {
              ref: Hj,
              forcedCosmetics: sU,
              Ew: Aj.id,
              emotePlaySeq: Aj.seq,
              nametag: Cj,
              loadingOutfit: VU.getPlayerCosmetics(),
              onReady: () => {
                for (const UU of uU.o) Zj(UU, Wj.current[UU], !1)
              },
              onDrawn: UU => {
                var jU, eU;
                const nU = null === (jU = Hj.current) || void 0 === jU || null === (eU = jU.getDevTools()) || void 0 === eU ? void 0 : eU.canvas(),
                  FU = (UU, jU) => 0 === Object.keys(nj.current).length && JSON.stringify(VU.getPlayerCosmetics()) === UU && Xj.current.seq === jU.seq && null === Xj.current.id,
                  KU = JSON.stringify(VU.getPlayerCosmetics()),
                  TU = Xj.current;
                if (!OU.h || !UU || void 0 === nU || !FU(KU, TU)) return;
                const wU = (0, pU.h)(VU),
                  qU = Hj.current.hideNametag();
                (0, pU.e)(nU, wU, (() => FU(KU, TU))).catch((UU => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", UU)
                })).finally(qU)
              },
              onSetupFailed: () => {
                Nj(!0)
              }
            }), null !== xj && (0, QU.jsx)(qj, {
              Zj: xj.Zj,
              rj: xj.rj,
              colourGroup: Mj,
              onPickColour: UU => {
                Pj(xj, UU)
              }
            }), null !== vj && (0, QU.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, QU.jsx)(zj, {
                get: vj
              })
            })]
          })]
        })
      })
    }))
  },
  39551: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      g: () => pU
    });
    var nU = eU(2690),
      FU = eU(2020);
    const OU = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(UU, jU) {
        UU !== this.userContext && this.sendHeld(), this.userContext = UU;
        for (const [nU, FU] of jU) this.pending.set(nU, FU);
        if (null !== this.timer) return;
        const eU = this.lastSentAt + 1100 - Date.now();
        eU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), eU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(UU) {
        const jU = Array.from(this.pending, (UU => {
          let [jU, eU] = UU;
          return {
            Zj: jU,
            rj: eU
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const eU = this.heldWaiters;
        this.heldWaiters = [];
        const nU = FU.e.updateCosmetics(UU, jU).then((() => !0), (UU => (console.error("Failed to update cosmetics", UU), !1))),
          OU = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([OU, nU]).then((UU => {
          let [jU, eU] = UU;
          return this.sendsInFlight--, jU && eU
        })), this.inFlight.then((UU => {
          for (const jU of eU) jU(UU)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((UU => {
          this.heldWaiters.push(UU)
        }))
      }
    };

    function pU() {
      return OU.whenSaved()
    }

    function KU(UU, jU) {
      for (const [eU, nU] of jU) UU.setPlayerCosmetics(eU, nU);
      if (null === nU.gameBridge.latest("connectedGame").websocketUrl) OU.save(UU, jU);
      else
        for (const [eU, FU] of jU) nU.gameBridge.send("updateMyCosmetic", {
          Zj: eU,
          rj: FU
        })
    }
  },
  45227: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU,
      f: () => TU,
      h: () => KU
    });
    var nU = eU(144);
    const FU = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let OU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      pU = FU;
    new Map, new Map, new Map;

    function KU(UU) {
      var jU;
      return null !== (jU = (0, nU.c)(OU, UU)) && void 0 !== jU ? jU : null
    }

    function TU(UU) {
      var jU;
      return null !== (jU = (0, nU.c)(pU, UU)) && void 0 !== jU ? jU : null
    }

    function wU(UU, jU) {
      const eU = UU[jU];
      return void 0 === eU || null === ("pet" === jU ? KU(eU) : TU(eU)) ? null : eU
    }
  },
  46759: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      f: () => pU
    });
    var nU = eU(144),
      FU = eU(45227);

    function OU(UU, jU) {
      return "pet" === UU || "aura" === UU ? (0, FU.c)(jU, UU) : null
    }

    function pU(UU, jU) {
      var eU, OU, pU;
      return null !== (eU = null !== (OU = (0, nU.c)(UU, jU)) && void 0 !== OU ? OU : null === (pU = (0, FU.f)(jU)) || void 0 === pU ? void 0 : pU.ownInFirstPerson) && void 0 !== eU && eU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);