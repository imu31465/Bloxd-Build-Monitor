export const id = 297;
export const ids = [297];
export const modules = {
  55379: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      CharacterCustomisationUI: () => fJ
    });
    var kD = FD(66),
      sD = FD(3876),
      UD = FD(6261),
      xD = FD(6225),
      dD = FD(1385),
      uD = FD(1393),
      pD = FD(1319),
      zD = FD.n(pD),
      jD = FD(757),
      tD = FD(702),
      eD = FD(693),
      yD = FD(414),
      hD = FD(1447),
      rD = FD(2428),
      GD = FD(1984),
      BD = FD(4429),
      LD = FD(6934),
      SD = FD(4766),
      fD = FD(2772),
      nD = FD(1862),
      qD = FD(4084),
      ID = FD(18),
      cD = FD(55388),
      CD = FD(1978),
      ZD = FD(2420),
      VD = FD(4720),
      bD = FD(2349),
      TD = FD(1788);
    FD(4706), FD(38865), FD(4775);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    FD(4991);
    var iD = FD(2227),
      mD = FD(4806),
      KD = FD(4108),
      ED = FD(2335),
      YD = FD(1927),
      MD = FD(2114);
    class ND {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(DD) {
        null !== DD && DD !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = DD)
      }
      isFor(DD) {
        return null === this.accountId || this.accountId === DD
      }
      overlay(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return DD.map(((DD, FD) => {
          var kD, sD;
          return null !== (kD = null !== (sD = this.slots.get(FD)) && void 0 !== sD ? sD : JD.get(FD)) && void 0 !== kD ? kD : DD
        }))
      }
    }
    class aD extends ED.c {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ND;
        super("saved outfits", (async JD => {
          const FD = DD.isFor(JD.whamm),
            kD = new Map(DD.slots),
            sD = await YD.b.getSavedOutfits(JD);
          return FD ? DD.overlay(sD, kD) : sD
        })), this.unsaved = DD, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(DD, JD) {
        var FD, kD;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(DD)) || this.unsaved.before.set(DD, null !== (FD = null === (kD = this.getState().data) || void 0 === kD ? void 0 : kD[DD]) && void 0 !== FD ? FD : {});
        this.unsaved.slots.set(DD, JD), this.update((FD => FD.map(((FD, kD) => kD === DD ? JD : FD)))), this.sending || this.sendUnsaved()
      }
      clear(DD) {
        this.save(DD, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let DD = !1;
        for (; this.unsaved.slots.size > 0;) {
          const FD = new Map(this.unsaved.slots);
          let kD = this.getState().accountId;
          try {
            const DD = await uD.userContextManager.getCurrentUserContext();
            if (kD = DD.whamm, this.unsaved.moveTo(DD.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: JD,
              data: sD
            } = this.getState();
            let UD = sD;
            JD === DD.whamm && null !== UD || (UD = this.unsaved.overlay(await YD.b.getSavedOutfits(DD)), this.refresh()), await YD.b.setSavedOutfits(DD, UD), this.unsaved.isFor(DD.whamm) && UD.forEach(((DD, JD) => {
              const kD = this.unsaved.slots.get(JD);
              void 0 === kD || kD === FD.get(JD) ? this.unsaved.before.delete(JD) : this.unsaved.before.set(JD, DD)
            }))
          } catch (JD) {
            if (console.error("Failed to save outfits", JD), this.getState().accountId === kD && [...this.unsaved.slots].every((DD => {
                let [JD, kD] = DD;
                return FD.get(JD) === kD
              }))) {
              const JD = [...FD.values()].every(LD.n);
              MD.h.showMessage({
                translationKey: JD ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const kD = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((DD => DD.map(((DD, JD) => {
                var FD;
                return null !== (FD = kD.get(JD)) && void 0 !== FD ? FD : DD
              })))), DD = !0
            }
          }
          for (const [DD, JD] of FD) this.unsaved.slots.get(DD) === JD && this.unsaved.slots.delete(DD)
        }
        this.sending = !1, DD && this.refresh()
      }
    }
    const RD = new aD;
    var HD = FD(1748),
      oD = FD(1349);

    function gD(DD) {
      let {
        wornOutfit: JD,
        onApply: FD
      } = DD;
      const {
        t: sD
      } = (0, hD.I)(), {
        accountId: UD,
        data: xD
      } = (0, ED.e)(RD, !1), {
        userContext: uD
      } = (0, dD.b)();

      function pD(DD) {
        var FD;
        (0, LD.e)(null !== (FD = RD.getState().data) && void 0 !== FD ? FD : [], JD, DD) ? MD.h.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): RD.save(DD, JD)
      }
      return (0, kD.useEffect)((() => {
        RD.ensureLoaded()
      }), []), null === xD || UD !== uD.whamm ? null : (0, oD.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, oD.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: sD("homePage:myOutfits")
        }), (0, oD.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: xD.map(((DD, kD) => {
            const xD = (0, LD.n)(DD);
            return (0, oD.jsxs)("div", {
              className: zD()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !xD
              }),
              children: [(0, oD.jsxs)("div", {
                ...(0, nD.gb)(),
                role: xD ? "button" : "link",
                "data-pad-focusable": !0,
                className: zD()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: xD,
                  CharacterPresetCardActive: !xD && (0, LD.i)(DD, JD)
                }),
                onClick: () => {
                  xD ? pD(kD) : FD(DD)
                },
                children: [xD && (0, oD.jsxs)(oD.Fragment, {
                  children: [(0, oD.jsx)(TD.e, {
                    name: "plus"
                  }), sD("homePage:saveOutfit")]
                }), !xD && (0, oD.jsxs)(oD.Fragment, {
                  children: [(0, oD.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, oD.jsx)(KD.b, {
                      cosmetics: DD
                    })
                  }), (0, oD.jsx)(nD.X, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, LD.i)(JD, DD) || pD(kD)
                    },
                    children: sD("general:save")
                  })]
                })]
              }), !xD && (0, oD.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": sD("general:delete"),
                title: sD("general:delete"),
                onClick: () => {
                  !async function(DD, JD) {
                    const FD = await HD.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: kD,
                        data: sD
                      } = RD.getState();
                    !0 === FD && kD === UD && null !== sD && (0, LD.k)(sD[DD], JD) && RD.clear(DD)
                  }(kD, DD)
                },
                children: (0, oD.jsx)(TD.e, {
                  name: "trash-can"
                })
              })]
            }, kD)
          }))
        })]
      })
    }
    var vD = FD(424),
      PD = FD(1755),
      lD = FD(2342);

    function OD() {
      (0, lD.m)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function QD(DD) {
      let {
        BD: JD,
        LD: FD,
        missingRanks: kD,
        playerRanks: sD,
        canBuy: UD,
        closePopup: xD
      } = DD;
      const {
        t: dD
      } = (0, hD.I)(), uD = (0, qD.o)(Date.now()), pD = eD.o.find((DD => sD.includes(DD.rank))), zD = dD((void 0 === pD ? uD : (0, qD.j)(pD.id)).nameKey), {
        title: jD,
        subtitle: yD,
        textOpts: rD,
        soldRankUnlocks: GD
      } = function(DD, JD, FD, kD) {
        const sD = DD.find((DD => !(0, eD.g)(eD.o, DD)));
        if (void 0 === sD) return {
          title: FD.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === sD) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: kD
            }
          },
          soldRankUnlocks: !1
        };
        const UD = {
          rank: tD.j[sD].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: JD.some(tD.o) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: UD,
            subtitle: {
              ...UD,
              tierRank: kD
            }
          },
          soldRankUnlocks: !1
        }
      }(kD, sD, uD, zD), BD = UD && GD;
      return (0, oD.jsx)(PD.g, {
        className: "RankLockedCosmeticPopup",
        title: jD,
        subtitle: yD,
        textOpts: rD,
        confirm: BD ? {
          text: "general:getItNow",
          onClick: () => {
            xD(), OD()
          }
        } : {
          text: "general:ok",
          onClick: xD
        },
        cancel: BD ? {
          text: "general:cancel",
          onClick: xD
        } : void 0,
        children: (0, oD.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, oD.jsx)(mD.c, {
            BD: JD,
            LD: FD
          })
        })
      })
    }
    var XD = FD(38963),
      wD = FD(4401);

    function WD(DD, JD) {
      const FD = (0, rD.m)(DD, JD);
      return void 0 === (null === FD || void 0 === FD ? void 0 : FD.colourGroup) ? null : `${FD.cosmeticPack}_${DD}_${FD.colourGroup}`
    }

    function AD(DD, JD) {
      const FD = new Set,
        kD = new Set,
        sD = new Set;
      for (const UD of Object.keys(rD.h[DD])) {
        const xD = WD(DD, UD);
        null !== xD && ((0, wD.B)(DD, UD, JD) ? (kD.add(xD), (0, wD.G)((0, rD.m)(DD, UD).cosmeticPack, JD) || sD.add(xD)) : FD.add(xD))
      }
      for (const UD of FD) kD.has(UD) && sD.add(UD);
      return sD
    }

    function DJ(DD, JD, FD) {
      var kD;
      const sD = (0, rD.m)(DD, JD);
      if (void 0 === (null === sD || void 0 === sD ? void 0 : sD.colourGroup)) return null;
      const UD = null === (kD = CD.e[sD.cosmeticPack].colourGroups) || void 0 === kD ? void 0 : kD[sD.colourGroup];
      return !0 !== (null === UD || void 0 === UD ? void 0 : UD.showSwatchSelector) || FD.has(WD(DD, JD)) ? null : UD
    }

    function JJ(DD, JD, FD, kD) {
      return !(0, wD.B)(DD, JD, FD) || kD && null !== (0, wD.p)(DD, JD, FD)
    }

    function FJ(DD, JD, FD, kD) {
      const sD = AD(DD, JD),
        UD = [],
        xD = Object.keys(rD.h[DD]).sort(((JD, FD) => {
          var kD, sD, UD, xD;
          return (null !== (kD = null === (sD = (0, rD.m)(DD, JD)) || void 0 === sD ? void 0 : sD.clientIdx) && void 0 !== kD ? kD : 0) - (null !== (UD = null === (xD = (0, rD.m)(DD, FD)) || void 0 === xD ? void 0 : xD.clientIdx) && void 0 !== UD ? UD : 0)
        }));
      for (const uD of xD) {
        var dD;
        if (!JJ(DD, uD, JD, FD)) continue;
        const xD = DJ(DD, uD, sD),
          pD = (0, rD.j)(uD);
        if (null === xD || !pD) {
          UD.push({
            LD: uD,
            hasColours: !1
          });
          continue
        }
        const zD = (0, CD.j)(xD.colours),
          jD = null !== (dD = kD[WD(DD, uD)]) && void 0 !== dD ? dD : zD;
        (null === (0, rD.m)(DD, `${DD}_${pD[0]}_${jD}`) ? zD : jD).toString() === pD[1].toString() && UD.push({
          LD: uD,
          hasColours: !0
        })
      }
      return UD
    }
    const kJ = CSS.supports("content-visibility", "auto");

    function sJ(DD, JD, FD) {
      const sD = (0, kD.useRef)(null),
        UD = (0, kD.useRef)(new Map),
        xD = (0, kD.useRef)(null),
        dD = (0, kD.useRef)(null),
        [uD, pD] = (0, kD.useState)(new Set);

      function zD() {
        null !== dD.current && (cancelAnimationFrame(dD.current), dD.current = null)
      }

      function jD(DD, JD, FD) {
        if (0 === FD) return void(dD.current = null);
        const kD = sD.current,
          UD = kD.scrollTop;
        kD.scrollTop += DD.getBoundingClientRect().top - kD.getBoundingClientRect().top;
        const xD = kD.scrollTop === UD ? JD + 1 : 0;
        dD.current = xD > 2 ? null : requestAnimationFrame((() => {
          jD(DD, xD, FD - 1)
        }))
      }
      return (0, kD.useEffect)((() => {
        if (kJ) return;
        const DD = new Map;
        for (const [FD, kD] of UD.current) DD.set(kD, FD);
        const JD = new IntersectionObserver((JD => {
          const FD = JD.filter((DD => DD.isIntersecting));
          FD.length > 0 && pD((JD => {
            const kD = new Set(JD);
            for (const sD of FD) kD.add(DD.get(sD.target));
            return kD
          }))
        }), {
          root: sD.current,
          rootMargin: "100% 0px"
        });
        for (const FD of DD.keys()) JD.observe(FD);
        return () => {
          JD.disconnect()
        }
      }), [DD]), (0, kD.useLayoutEffect)((() => {
        var kD;
        const sD = 0 === JD.seq ? DD[0] : DD.includes(JD.tab) ? JD.tab : null !== (kD = xD.current) && void 0 !== kD ? kD : DD[0];
        xD.current = sD, FD(sD);
        const dD = UD.current.get(JD.tab);
        return 0 !== JD.seq && dD && jD(dD, 0, 30), zD
      }), [JD]), {
        listRef: sD,
        listProps: {
          onScroll: function() {
            if (null !== dD.current) return;
            const JD = sD.current,
              kD = JD.getBoundingClientRect().top,
              uD = JD.scrollTop + JD.clientHeight >= JD.scrollHeight - 2;
            let pD = DD[0];
            for (const FD of DD) {
              const DD = UD.current.get(FD);
              DD && (uD || DD.getBoundingClientRect().top <= kD + 48) && (pD = FD)
            }
            pD !== xD.current && (xD.current = pD, FD(pD))
          },
          onWheel: zD,
          onTouchStart: zD,
          onPointerDown: zD,
          onKeyDown: zD
        },
        isSectionDrawn: DD => kJ || uD.has(DD),
        sectionRef: DD => JD => {
          JD ? UD.current.set(DD, JD) : UD.current.delete(DD)
        }
      }
    }
    var UJ = FD(2432),
      xJ = FD(4801),
      dJ = FD(1761);

    function uJ(DD) {
      let {
        emotes: JD,
        equippedEmoteIds: FD,
        ownedPacks: kD,
        onUpdateLoadout: sD,
        onEmoteSelected: UD,
        onEquipPreviewSkin: xD
      } = DD;
      const {
        t: dD
      } = (0, hD.I)(), uD = new Set(FD), pD = FD.length >= jD.n;
      return (0, oD.jsxs)(oD.Fragment, {
        children: [!1, (0, oD.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, oD.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: dD("emotes:equippedCount", {
              count: FD.length,
              max: jD.n
            })
          }), (0, oD.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: dD("emotes:loadoutHint")
          })]
        }), (0, oD.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: JD.map((DD => {
            var JD, xD;
            let {
              LD: jD
            } = DD;
            const tD = jD,
              eD = FD.indexOf(tD),
              yD = -1 !== eD,
              hD = (0, wD.B)("emote", tD, kD),
              rD = hD || !yD && pD;
            return (0, oD.jsxs)("div", {
              className: zD()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: yD
              }),
              onClick: () => {
                UD(tD)
              },
              children: [(0, oD.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, oD.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,xJ.g)("emote",tD)})`
                  },
                  "aria-hidden": !0
                }), (0, oD.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (JD = null === (xD = (0, UJ.k)(tD)) || void 0 === xD ? void 0 : xD.displayName) && void 0 !== JD ? JD : tD
                })]
              }), (0, oD.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [yD && (0, oD.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: eD + 1
                }), hD && (0, oD.jsx)(TD.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, oD.jsx)(dJ.f, {
                  tooltipInner: (0, oD.jsx)(oD.Fragment, {
                    children: dD(yD ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, oD.jsx)("div", {
                    className: zD()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: rD,
                      EmoteCustomPartToggleEquipped: yD
                    }),
                    onClick: DD => {
                      DD.stopPropagation(), rD || function(DD) {
                        uD.has(DD) ? sD(FD.filter((JD => JD !== DD))) : pD || sD([...FD, DD])
                      }(tD)
                    },
                    children: (0, oD.jsx)(TD.e, {
                      name: yD ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, tD)
          }))
        })]
      })
    }
    var pJ = FD(1530);

    function zJ(DD) {
      var JD;
      let {
        BD: FD,
        LD: kD,
        colourGroup: sD,
        onPickColour: UD
      } = DD;
      const xD = null === (JD = (0, rD.j)(kD)) || void 0 === JD ? void 0 : JD[1].toString(),
        dD = sD.colours.map(((DD, JD) => ({
          colour: DD,
          index: JD
        }))).sort(((DD, JD) => DD.colour.order - JD.colour.order));
      return (0, oD.jsxs)(pJ.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, oD.jsx)(TD.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: yD.D[FD]
        }), (0, oD.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: dD.map((DD => {
            let {
              colour: JD,
              index: FD
            } = DD;
            return (0, oD.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${FD+1}`,
              className: zD()("CosmeticColorOption", {
                CosmeticColorOptionSelected: xD === FD.toString()
              }),
              style: {
                backgroundColor: `rgb(${JD.rbg.join(",")})`
              },
              onClick: () => {
                UD(FD)
              }
            }, JD.rbg.join())
          }))
        })]
      })
    }
    var jJ = FD(46524),
      tJ = FD(6565);

    function eJ(DD) {
      let {
        name: JD
      } = DD;
      const {
        t: FD
      } = (0, hD.I)(), {
        clientEscMenuOptions: kD
      } = (0, ID.p)(["clientEscMenuOptions"]), sD = kD.ownCosmeticsInFirstPerson;
      return (0, oD.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [FD("general:showInFirstPerson"), (0, oD.jsx)(tJ.d, {
          checked: (0, jJ.e)(sD, JD),
          onChange: DD => {
            ID.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...sD,
                [JD]: DD.target.checked
              }
            })
          }
        })]
      })
    }
    var yJ = FD(4655),
      hJ = FD(3940);
    const rJ = {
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

    function GJ(DD) {
      let {
        get: {
          kind: JD,
          pack: FD
        }
      } = DD;
      const {
        t: kD
      } = (0, hD.I)();
      return (0, oD.jsxs)(nD.P, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, yJ.f)(FD, "triedOnGet")
        },
        children: [(0, oD.jsx)(TD.e, {
          name: "store"
        }), "characters" === JD ? kD("homePage:getPack", {
          name: (0, hJ.j)(FD)
        }) : kD(rJ[JD])]
      })
    }
    var BJ = FD(4407);

    function LJ(DD) {
      let {
        locked: JD,
        children: FD
      } = DD;
      return JD ? (0, oD.jsx)(SJ, {
        children: FD
      }) : FD
    }

    function SJ(DD) {
      var JD;
      let {
        children: FD
      } = DD;
      const {
        t: kD
      } = (0, hD.I)(), {
        userContext: sD
      } = (0, dD.b)(), UD = null !== (JD = sD.dailyDrop) && void 0 !== JD && JD.hidden ? kD("dailyDrop:lockedFromHidden") : kD("dailyDrop:lockedFrom");
      return (0, oD.jsx)(dJ.f, {
        tooltipInner: (0, oD.jsx)(oD.Fragment, {
          children: UD
        }),
        children: FD
      })
    }
    const fJ = (0, kD.memo)((function(DD) {
      var JD, FD;
      let {
        sections: pD,
        jump: ED,
        onSectionShown: YD
      } = DD;
      const {
        t: MD
      } = (0, hD.I)(), {
        userContext: ND,
        isUserContextUpdating: aD
      } = (0, dD.b)(), RD = (0, sD.d)(), {
        gameState: PD
      } = (0, ID.p)(["gameState"]), [lD, JJ] = (0, kD.useState)({}), kJ = (0, kD.useRef)(lD);
      kJ.current = lD;
      const [UJ, xJ] = (0, kD.useState)({}), [dJ, pJ] = (0, kD.useState)(null), {
        previewEmote: tJ,
        triggerEmote: yJ
      } = (0, SD.e)(), hJ = (0, kD.useRef)(jD.s.reduce(((DD, JD) => (DD[JD] = (0, BD.b)(JD), DD)), {})), rJ = (0, kD.useRef)(!1), SJ = (0, kD.useRef)(null), {
        listRef: fJ,
        listProps: nJ,
        isSectionDrawn: qJ,
        sectionRef: IJ
      } = sJ(pD, ED, YD), [cJ, CJ] = (0, kD.useState)(!1), ZJ = (0, kD.useRef)(tJ);
      ZJ.current = tJ;
      const VJ = (0, kD.useRef)(null),
        bJ = (0, kD.useRef)(null);

      function TJ() {
        null !== VJ.current && (clearTimeout(VJ.current), VJ.current = null);
        const DD = bJ.current;
        null !== DD && (bJ.current = null, (0, XD.c)(ND, [
          ["emote", DD]
        ]))
      }

      function iJ(DD, JD, FD) {
        var kD;
        hJ.current = {
          ...hJ.current,
          [DD]: JD
        }, RD(), FD && (0, XD.c)(ND, [
          [DD, JD]
        ]);
        const sD = (0, rD.j)(JD),
          UD = WD(DD, JD);
        sD && null !== UD && xJ((DD => ({
          ...DD,
          [UD]: parseInt(sD[1])
        }))), null !== (kD = SJ.current) && void 0 !== kD && kD.isReady() && SJ.current.updateCosmetic(DD, JD)
      }

      function mJ(DD) {
        JJ((JD => {
          const FD = {
            ...JD
          };
          return delete FD[DD], FD
        }))
      }

      function KJ(DD) {
        Object.keys(lD).length > 0 && JJ({});
        const JD = (0, wD.l)(DD, hJ.current, EJ, MJ);
        for (const [FD, kD] of JD) iJ(FD, kD, !1);
        JD.length > 0 && (0, XD.c)(ND, JD)
      }(0, fD.e)("cosmeticsUpdated", (DD => {
        let JD = !1;
        for (const {
            local: FD,
            BD: kD,
            LD: sD
          }
          of DD) {
          if (!FD) return;
          JD = !0, rJ.current || iJ(kD, sD, !1), RD()
        }
        JD && (rJ.current = !0)
      })), (0, kD.useEffect)((() => {
        if (!aD) {
          for (const [DD, JD] of Object.entries(ND.getPlayerCosmetics())) iJ(DD, JD, !1);
          RD()
        }
      }), [aD]), (0, kD.useEffect)((() => () => {
        TJ()
      }), []);
      const EJ = ND.getOwnedCosmeticPacks(),
        YJ = (0, BJ.b)(ND.dailyDrop, EJ),
        MJ = (DD, JD) => (0, BJ.e)(YJ, DD, JD),
        NJ = (0, iD.usePurchasesAllowed)(),
        aJ = (0, kD.useMemo)((() => {
          const DD = new Map;
          for (const JD of pD) "characters" !== JD && DD.set(JD, FJ(JD, EJ, NJ, UJ));
          return DD
        }), [pD, EJ, NJ, UJ]),
        RJ = ND.getPlayerRanks(),
        HJ = ND === uD.NULL_USER_CONTEXT ? "" : ND.getPlayerName(),
        oJ = null !== (JD = null !== (FD = lD.nameColour) && void 0 !== FD ? FD : ND.getPlayerCosmetics().nameColour) && void 0 !== JD ? JD : tD.e,
        gJ = (0, kD.useMemo)((() => ({
          name: HJ,
          ranks: RJ,
          nameColour: oJ
        })), [HJ, RJ, oJ]),
        vJ = Object.entries(GD.d).filter((DD => {
          let [JD, FD] = DD;
          const kD = CD.e[FD.cosmeticPack],
            sD = (0, ZD.B)(FD.cosmetics, EJ) || (0, wD.J)(FD.cosmetics, EJ),
            UD = void 0 !== (0, wD.c)(JD);
          return !!(kD.clientSelectable || UD || sD) && !((kD.purchasable || UD) && !sD && !NJ)
        })),
        PJ = "piece" === (null === dJ || void 0 === dJ ? void 0 : dJ.kind) ? dJ : null,
        lJ = null !== PJ && lD[PJ.BD] === PJ.LD,
        OJ = null !== PJ && !lJ && hJ.current[PJ.BD] === PJ.LD,
        QJ = null === PJ ? null : function(DD, JD, FD) {
          return DJ(DD, JD, AD(DD, FD))
        }(PJ.BD, PJ.LD, EJ),
        XJ = (lJ || OJ) && null !== QJ ? PJ : null,
        wJ = NJ && null !== dJ ? (0, wD.e)(dJ, EJ) : null;

      function WJ(DD, JD) {
        let {
          BD: FD,
          LD: kD
        } = DD;
        const sD = `${FD}_${(0,rD.j)(kD)[0]}_${JD}`;
        xJ((DD => ({
          ...DD,
          [WD(FD, kD)]: JD
        }))), pJ({
          kind: "piece",
          BD: FD,
          LD: sD
        }), ((DD, JD) => (0, wD.B)(DD, JD, EJ) || MJ(DD, JD))(FD, sD) ? JJ((DD => ({
          ...DD,
          [FD]: sD
        }))) : (lD[FD] && mJ(FD), iJ(FD, sD, !0))
      }

      function AJ(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kD = JD === hJ.current[DD],
          sD = lD[DD] === JD,
          UD = (0, wD.B)(DD, JD, EJ),
          xD = !UD && (0, BJ.e)(YJ, DD, JD),
          dD = UD || xD,
          uD = dD || kD ? [] : function(DD, JD, FD) {
            if ("cape" === DD) {
              const {
                needsSuperRankPerks: DD,
                rank: kD
              } = tD.h[JD];
              return [...DD && !(0, eD.b)(FD) ? [eD.r.rank] : [], ...void 0 === kD || FD.includes(kD) ? [] : [kD]]
            }
            return "nameColour" !== DD || (0, vD.wd)(FD, JD) ? [] : [eD.r.rank]
          }(DD, JD, RJ),
          pD = 0 === uD.length;
        return (0, oD.jsx)(LJ, {
          locked: xD,
          children: (0, oD.jsxs)("div", {
            "data-pad-focusable": !0,
            className: zD()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: kD && !sD,
              TryingOnCharCustomPartWrapper: sD,
              DisabledCharCustomPartWrapper: !pD,
              CharCustomPartWrapperProfileEffect: "profileEffect" === DD
            }),
            onClick: () => {
              if (!pD) return FD = {
                BD: DD,
                LD: JD,
                missingRanks: uD,
                playerRanks: RJ,
                canBuy: NJ
              }, void HD.NotificationProvider.showCustomPopup({
                body: DD => (0, oD.jsx)(QD, {
                  ...FD,
                  closePopup: DD
                }),
                disableExitButton: !0
              });
              var FD;
              if (pJ({
                  kind: "piece",
                  BD: DD,
                  LD: JD
                }), dD) JJ((FD => {
                if (FD[DD] === JD) {
                  const JD = {
                    ...FD
                  };
                  return delete JD[DD], JD
                }
                return {
                  ...FD,
                  [DD]: JD
                }
              }));
              else {
                var kD;
                if (lD[DD] && mJ(DD), JD === hJ.current[DD]) return;
                (cJ || null !== (kD = SJ.current) && void 0 !== kD && kD.isReady()) && iJ(DD, JD, !0)
              }
            },
            children: ["profileEffect" === DD && (0, oD.jsx)(VD.d, {
              profileEffect: JD,
              name: ND.getPlayerName(),
              cosmetics: ND.getPlayerCosmetics()
            }), "profileEffect" !== DD && (0, oD.jsx)(mD.c, {
              BD: DD,
              LD: JD
            }), dD && (0, oD.jsx)(TD.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), FD && (0, oD.jsx)(TD.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, JD)
      }

      function DF() {
        return (0, oD.jsxs)(oD.Fragment, {
          children: [!1, (0, oD.jsx)(gD, {
            wornOutfit: (0, LD.p)(hJ.current),
            onApply: DD => {
              KJ(DD)
            }
          }), (0, oD.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: vJ.map((DD => {
              let [JD, FD] = DD;
              const {
                cosmetics: kD
              } = FD, sD = (0, GD.g)(FD), UD = (0, wD.C)(kD, EJ), xD = !UD && function(DD, JD) {
                return Object.entries(JD).some((JD => {
                  let [FD, kD] = JD;
                  return (0, BJ.e)(DD, FD, kD)
                }))
              }(YJ, kD), dD = UD || xD, uD = (0, LD.i)(sD, lD), pD = !uD && (0, LD.i)(kD, hJ.current);
              return (0, oD.jsx)(LJ, {
                locked: xD,
                children: (0, oD.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: zD()("CharacterPresetCard", {
                    CharacterPresetCardActive: pD,
                    CharacterPresetCardTryingOn: uD
                  }),
                  onClick: () => {
                    pJ({
                      kind: "characters",
                      setName: JD
                    }), dD && !(0, wD.J)(kD, EJ) ? function(DD) {
                      (0, LD.i)(DD, lD) ? JJ({}): JJ({
                        ...DD
                      })
                    }(sD) : KJ(sD)
                  },
                  children: [(0, oD.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,bD.l)(JD)})`
                    }
                  }), dD && (0, oD.jsx)(TD.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, JD)
            }))
          }), vJ.map((DD => {
            let [JD, {
              cosmetics: FD
            }] = DD;
            return (0, wD.J)(FD, EJ) && (0, oD.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, wD.b)(FD).map((DD => {
                let [JD, FD] = DD;
                return AJ(JD, FD)
              }))
            }, JD)
          }))]
        })
      }

      function JF(DD) {
        return (0, oD.jsxs)(oD.Fragment, {
          children: [("cape" === DD || "nameColour" === DD) && !(0, eD.b)(RJ) && (0, oD.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, oD.jsx)(qD.h, {}), MD((0, qD.o)(Date.now()).unlockWithKey), NJ && (0, oD.jsx)(nD.q, {
              onClick: () => {
                OD()
              },
              children: MD("general:getItNow")
            })]
          }), "characters" === DD && DF(), "emote" === DD && (0, oD.jsx)(uJ, {
            emotes: aJ.get("emote"),
            equippedEmoteIds: (0, wD.t)(hJ.current.emote, EJ, MJ),
            ownedPacks: EJ,
            onUpdateLoadout: DD => {
              const JD = (0, BD.h)(DD);
              var FD;
              hJ.current = {
                ...hJ.current,
                emote: JD
              }, ND.setPlayerCosmetics("emote", JD), RD(), FD = JD, bJ.current = FD, null !== VJ.current && clearTimeout(VJ.current), VJ.current = setTimeout(TJ, 350)
            },
            onEmoteSelected: DD => {
              yJ(DD), pJ({
                kind: "piece",
                BD: "emote",
                LD: DD
              })
            },
            onEquipPreviewSkin: () => {
              ! function(DD, JD) {
                for (const FD of jD.s)(0, GD.k)(FD) && DD(FD, "skin" === FD ? "skin_preview" : `${FD}_none`, !1);
                JD()
              }(iJ, RD)
            }
          }), "characters" !== DD && "emote" !== DD && (JD = DD, (0, oD.jsxs)(oD.Fragment, {
            children: [!1, (0, oD.jsx)("div", {
              className: zD()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === JD
              }),
              children: aJ.get(JD).map((DD => {
                let {
                  LD: FD,
                  hasColours: kD
                } = DD;
                return AJ(JD, FD, kD)
              }))
            })]
          }))]
        });
        var JD
      }
      return (0, oD.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, oD.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, oD.jsx)("div", {
            ref: fJ,
            className: "CharCustomisPartSelectorWrapper",
            ...nJ,
            children: pD.map((DD => {
              const JD = (0, jJ.d)(DD, hJ.current);
              return (0, oD.jsxs)("section", {
                ref: IJ(DD),
                className: zD()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !qJ(DD)
                }),
                children: [(0, oD.jsxs)("h3", {
                  className: zD()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== JD
                  }),
                  children: [(0, oD.jsx)(TD.e, {
                    name: yD.D[DD]
                  }), MD(yD.E[DD]), null !== JD && (0, oD.jsx)(eJ, {
                    name: JD
                  })]
                }), qJ(DD) && JF(DD)]
              }, DD)
            }))
          }), (0, oD.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [cJ && (0, oD.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, oD.jsx)(KD.b, {
                cosmetics: {
                  ...hJ.current,
                  ...lD
                }
              })
            }), !cJ && (0, oD.jsx)(cD.CharacterPreview, {
              ref: SJ,
              forcedCosmetics: lD,
              Qp: tJ.id,
              emotePlaySeq: tJ.seq,
              nametag: gJ,
              onReady: () => {
                for (const DD of jD.s) iJ(DD, hJ.current[DD], !1)
              },
              onDrawn: DD => {
                var JD, FD;
                const kD = null === (JD = SJ.current) || void 0 === JD || null === (FD = JD.getDevTools()) || void 0 === FD ? void 0 : FD.canvas(),
                  sD = (DD, JD) => 0 === Object.keys(kJ.current).length && JSON.stringify(ND.getPlayerCosmetics()) === DD && ZJ.current.seq === JD.seq && null === ZJ.current.id,
                  dD = JSON.stringify(ND.getPlayerCosmetics()),
                  uD = ZJ.current;
                if (!UD.k || !DD || void 0 === kD || !sD(dD, uD)) return;
                const pD = (0, xD.e)(ND),
                  zD = SJ.current.hideNametag();
                (0, xD.b)(kD, pD, (() => sD(dD, uD))).catch((DD => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", DD)
                })).finally(zD)
              },
              onSetupFailed: () => {
                CJ(!0)
              }
            }), null !== XJ && (0, oD.jsx)(zJ, {
              BD: XJ.BD,
              LD: XJ.LD,
              colourGroup: QJ,
              onPickColour: DD => {
                WJ(XJ, DD)
              }
            }), null !== wJ && (0, oD.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, oD.jsx)(GJ, {
                get: wJ
              })
            })]
          })]
        })
      })
    }))
  },
  38963: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      e: () => xD
    });
    var kD = FD(2711),
      sD = FD(1927);
    const UD = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(DD, JD) {
        DD !== this.userContext && this.sendHeld(), this.userContext = DD;
        for (const [kD, sD] of JD) this.pending.set(kD, sD);
        if (null !== this.timer) return;
        const FD = this.lastSentAt + 1100 - Date.now();
        FD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), FD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(DD) {
        const JD = Array.from(this.pending, (DD => {
          let [JD, FD] = DD;
          return {
            BD: JD,
            LD: FD
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const FD = this.heldWaiters;
        this.heldWaiters = [];
        const kD = sD.b.updateCosmetics(DD, JD).then((() => !0), (DD => (console.error("Failed to update cosmetics", DD), !1))),
          UD = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([UD, kD]).then((DD => {
          let [JD, FD] = DD;
          return this.sendsInFlight--, JD && FD
        })), this.inFlight.then((DD => {
          for (const JD of FD) JD(DD)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((DD => {
          this.heldWaiters.push(DD)
        }))
      }
    };

    function xD() {
      return UD.whenSaved()
    }

    function dD(DD, JD) {
      for (const [FD, kD] of JD) DD.setPlayerCosmetics(FD, kD);
      if (null === kD.gameBridge.latest("connectedGame").websocketUrl) UD.save(DD, JD);
      else
        for (const [FD, sD] of JD) kD.gameBridge.send("updateMyCosmetic", {
          BD: FD,
          LD: sD
        })
    }
  },
  44955: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      f: () => uD,
      i: () => dD
    });
    var kD = FD(132);
    const sD = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let UD = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      xD = sD;
    new Map, new Map, new Map;

    function dD(DD) {
      var JD;
      return null !== (JD = (0, kD.b)(UD, DD)) && void 0 !== JD ? JD : null
    }

    function uD(DD) {
      var JD;
      return null !== (JD = (0, kD.b)(xD, DD)) && void 0 !== JD ? JD : null
    }

    function pD(DD, JD) {
      const FD = DD[JD];
      return void 0 === FD || null === ("pet" === JD ? dD(FD) : uD(FD)) ? null : FD
    }
  },
  46524: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      e: () => xD
    });
    var kD = FD(132),
      sD = FD(44955);

    function UD(DD, JD) {
      return "pet" === DD || "aura" === DD ? (0, sD.d)(JD, DD) : null
    }

    function xD(DD, JD) {
      var FD, UD, xD;
      return null !== (FD = null !== (UD = (0, kD.b)(DD, JD)) && void 0 !== UD ? UD : null === (xD = (0, sD.f)(JD)) || void 0 === xD ? void 0 : xD.ownInFirstPerson) && void 0 !== FD && FD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);