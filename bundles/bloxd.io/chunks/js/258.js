export const id = 258;
export const ids = [258, 654];
export const modules = {
  57163: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CharacterCustomisationUI: () => xJ
    });
    var AP = RP(71),
      fP = RP(3609),
      sP = RP(5666),
      SP = RP(5632),
      GP = RP(1357),
      lP = RP(1364),
      wP = RP(1337),
      IP = RP.n(wP),
      gP = RP(795),
      jP = RP(752),
      vP = RP(741),
      yP = RP(445),
      zP = RP(1442),
      pP = RP(2951),
      xP = RP(1918),
      LP = RP(4154),
      HP = RP(40490),
      ZP = RP(4443),
      nP = RP(2460),
      DP = RP(1784),
      TP = RP(3779),
      hP = RP(16),
      aP = RP(57170),
      YP = RP(1909),
      iP = RP(2942),
      WP = RP(4411),
      mP = RP(2876),
      OP = RP(1706);
    RP(37190), RP(37184), RP(4451);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    RP(4643);
    var rP = RP(2492),
      XP = RP(4477),
      oP = RP(3816),
      NP = RP(4219),
      cP = RP(1843),
      FP = RP(2e3);
    class kP {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(PP) {
        null !== PP && PP !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = PP)
      }
      isFor(PP) {
        return null === this.accountId || this.accountId === PP
      }
      overlay(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return PP.map(((PP, RP) => {
          var AP, fP;
          return null !== (AP = null !== (fP = this.slots.get(RP)) && void 0 !== fP ? fP : JP.get(RP)) && void 0 !== AP ? AP : PP
        }))
      }
    }
    class qP extends NP.e {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new kP;
        super("saved outfits", (async JP => {
          const RP = PP.isFor(JP.whamm),
            AP = new Map(PP.slots),
            fP = await cP.e.getSavedOutfits(JP);
          return RP ? PP.overlay(fP, AP) : fP
        })), this.unsaved = PP, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(PP, JP) {
        var RP, AP;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(PP)) || this.unsaved.before.set(PP, null !== (RP = null === (AP = this.getState().data) || void 0 === AP ? void 0 : AP[PP]) && void 0 !== RP ? RP : {});
        this.unsaved.slots.set(PP, JP), this.update((RP => RP.map(((RP, AP) => AP === PP ? JP : RP)))), this.sending || this.sendUnsaved()
      }
      clear(PP) {
        this.save(PP, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let PP = !1;
        for (; this.unsaved.slots.size > 0;) {
          const RP = new Map(this.unsaved.slots);
          let AP = this.getState().accountId;
          try {
            const PP = await lP.userContextManager.getCurrentUserContext();
            if (AP = PP.whamm, this.unsaved.moveTo(PP.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: JP,
              data: fP
            } = this.getState();
            let sP = fP;
            JP === PP.whamm && null !== sP || (sP = this.unsaved.overlay(await cP.e.getSavedOutfits(PP)), this.refresh()), await cP.e.setSavedOutfits(PP, sP), this.unsaved.isFor(PP.whamm) && sP.forEach(((PP, JP) => {
              const AP = this.unsaved.slots.get(JP);
              void 0 === AP || AP === RP.get(JP) ? this.unsaved.before.delete(JP) : this.unsaved.before.set(JP, PP)
            }))
          } catch (JP) {
            if (console.error("Failed to save outfits", JP), this.getState().accountId === AP && [...this.unsaved.slots].every((PP => {
                let [JP, AP] = PP;
                return RP.get(JP) === AP
              }))) {
              const JP = [...RP.values()].every(HP.l);
              FP.i.showMessage({
                translationKey: JP ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const AP = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((PP => PP.map(((PP, JP) => {
                var RP;
                return null !== (RP = AP.get(JP)) && void 0 !== RP ? RP : PP
              })))), PP = !0
            }
          }
          for (const [PP, JP] of RP) this.unsaved.slots.get(PP) === JP && this.unsaved.slots.delete(PP)
        }
        this.sending = !1, PP && this.refresh()
      }
    }
    const eP = new qP;
    var dP = RP(1658),
      KP = RP(1536);

    function BP(PP) {
      let {
        wornOutfit: JP,
        onApply: RP
      } = PP;
      const {
        t: fP
      } = (0, zP.A)(), {
        accountId: sP,
        data: SP
      } = (0, NP.j)(eP, !1), {
        userContext: lP
      } = (0, GP.e)();

      function wP(PP) {
        var RP;
        (0, HP.d)(null !== (RP = eP.getState().data) && void 0 !== RP ? RP : [], JP, PP) ? FP.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): eP.save(PP, JP)
      }
      return (0, AP.useEffect)((() => {
        eP.ensureLoaded()
      }), []), null === SP || sP !== lP.whamm ? null : (0, KP.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, KP.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: fP("homePage:myOutfits")
        }), (0, KP.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: SP.map(((PP, AP) => {
            const SP = (0, HP.l)(PP);
            return (0, KP.jsxs)("div", {
              className: IP()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !SP
              }),
              children: [(0, KP.jsxs)("div", {
                ...(0, DP.X)(),
                role: SP ? "button" : "link",
                "data-pad-focusable": !0,
                className: IP()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: SP,
                  CharacterPresetCardActive: !SP && (0, HP.g)(PP, JP)
                }),
                onClick: () => {
                  SP ? wP(AP) : RP(PP)
                },
                children: [SP && (0, KP.jsxs)(KP.Fragment, {
                  children: [(0, KP.jsx)(OP.b, {
                    name: "plus"
                  }), fP("homePage:saveOutfit")]
                }), !SP && (0, KP.jsxs)(KP.Fragment, {
                  children: [(0, KP.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, KP.jsx)(oP.b, {
                      cosmetics: PP
                    })
                  }), (0, KP.jsx)(DP.O, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, HP.g)(JP, PP) || wP(AP)
                    },
                    children: fP("general:save")
                  })]
                })]
              }), !SP && (0, KP.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": fP("general:delete"),
                title: fP("general:delete"),
                onClick: () => {
                  !async function(PP, JP) {
                    const RP = await dP.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: AP,
                        data: fP
                      } = eP.getState();
                    !0 === RP && AP === sP && null !== fP && (0, HP.j)(fP[PP], JP) && eP.clear(PP)
                  }(AP, PP)
                },
                children: (0, KP.jsx)(OP.b, {
                  name: "trash-can"
                })
              })]
            }, AP)
          }))
        })]
      })
    }
    var QP = RP(457),
      CP = RP(1664),
      MP = RP(2869);

    function UP() {
      (0, MP.o)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function tP(PP) {
      let {
        YA: JP,
        iA: RP,
        missingRanks: AP,
        playerRanks: fP,
        canBuy: sP,
        closePopup: SP
      } = PP;
      const {
        t: GP
      } = (0, zP.A)(), lP = (0, TP.r)(Date.now()), wP = vP.n.find((PP => fP.includes(PP.rank))), IP = GP((void 0 === wP ? lP : (0, TP.l)(wP.id)).nameKey), {
        title: gP,
        subtitle: yP,
        textOpts: pP,
        soldRankUnlocks: xP
      } = function(PP, JP, RP, AP) {
        const fP = PP.find((PP => !(0, vP.g)(vP.n, PP)));
        if (void 0 === fP) return {
          title: RP.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === fP) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: AP
            }
          },
          soldRankUnlocks: !1
        };
        const sP = {
          rank: jP.f[fP].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: JP.some(jP.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: sP,
            subtitle: {
              ...sP,
              tierRank: AP
            }
          },
          soldRankUnlocks: !1
        }
      }(AP, fP, lP, IP), LP = sP && xP;
      return (0, KP.jsx)(CP.j, {
        className: "RankLockedCosmeticPopup",
        title: gP,
        subtitle: yP,
        textOpts: pP,
        confirm: LP ? {
          text: "general:getItNow",
          onClick: () => {
            SP(), UP()
          }
        } : {
          text: "general:ok",
          onClick: SP
        },
        cancel: LP ? {
          text: "general:cancel",
          onClick: SP
        } : void 0,
        children: (0, KP.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, KP.jsx)(XP.b, {
            YA: JP,
            iA: RP
          })
        })
      })
    }
    var bP = RP(37227),
      VP = RP(4127);

    function EP(PP, JP) {
      const RP = (0, pP.j)(PP, JP);
      return void 0 === (null === RP || void 0 === RP ? void 0 : RP.colourGroup) ? null : `${RP.cosmeticPack}_${PP}_${RP.colourGroup}`
    }

    function uP(PP, JP) {
      const RP = new Set,
        AP = new Set;
      for (const fP of Object.keys(pP.f[PP])) {
        const sP = EP(PP, fP);
        null !== sP && ((0, VP.t)(PP, fP, JP) ? AP : RP).add(sP)
      }
      return new Set([...RP].filter((PP => AP.has(PP))))
    }

    function PJ(PP, JP, RP) {
      var AP;
      const fP = (0, pP.j)(PP, JP);
      if (void 0 === (null === fP || void 0 === fP ? void 0 : fP.colourGroup)) return null;
      const sP = null === (AP = YP.e[fP.cosmeticPack].colourGroups) || void 0 === AP ? void 0 : AP[fP.colourGroup];
      return !0 !== (null === sP || void 0 === sP ? void 0 : sP.showSwatchSelector) || RP.has(EP(PP, JP)) ? null : sP
    }

    function JJ(PP, JP, RP, AP) {
      const fP = (0, pP.m)(PP, JP),
        sP = (0, iP.L)(PP, JP, RP);
      return !(fP.purchasable && !sP && !AP) && (fP.clientSelectable || sP)
    }

    function RJ(PP, JP, RP, AP) {
      const fP = uP(PP, JP),
        sP = [],
        SP = Object.keys(pP.f[PP]).sort(((JP, RP) => {
          var AP, fP, sP, SP;
          return (null !== (AP = null === (fP = (0, pP.j)(PP, JP)) || void 0 === fP ? void 0 : fP.clientIdx) && void 0 !== AP ? AP : 0) - (null !== (sP = null === (SP = (0, pP.j)(PP, RP)) || void 0 === SP ? void 0 : SP.clientIdx) && void 0 !== sP ? sP : 0)
        }));
      for (const lP of SP) {
        var GP;
        if (!JJ(PP, lP, JP, RP)) continue;
        const SP = PJ(PP, lP, fP),
          wP = (0, pP.g)(lP);
        if (null === SP || !wP) {
          sP.push({
            iA: lP,
            hasColours: !1
          });
          continue
        }
        const IP = (0, YP.k)(SP.colours),
          gP = null !== (GP = AP[EP(PP, lP)]) && void 0 !== GP ? GP : IP;
        (null === (0, pP.j)(PP, `${PP}_${wP[0]}_${gP}`) ? IP : gP).toString() === wP[1].toString() && sP.push({
          iA: lP,
          hasColours: !0
        })
      }
      return sP
    }
    const AJ = CSS.supports("content-visibility", "auto");

    function fJ(PP, JP, RP) {
      const fP = (0, AP.useRef)(null),
        sP = (0, AP.useRef)(new Map),
        SP = (0, AP.useRef)(null),
        GP = (0, AP.useRef)(null),
        [lP, wP] = (0, AP.useState)(new Set);

      function IP() {
        null !== GP.current && (cancelAnimationFrame(GP.current), GP.current = null)
      }

      function gP(PP, JP, RP) {
        if (0 === RP) return void(GP.current = null);
        const AP = fP.current,
          sP = AP.scrollTop;
        AP.scrollTop += PP.getBoundingClientRect().top - AP.getBoundingClientRect().top;
        const SP = AP.scrollTop === sP ? JP + 1 : 0;
        GP.current = SP > 2 ? null : requestAnimationFrame((() => {
          gP(PP, SP, RP - 1)
        }))
      }
      return (0, AP.useEffect)((() => {
        if (AJ) return;
        const PP = new Map;
        for (const [RP, AP] of sP.current) PP.set(AP, RP);
        const JP = new IntersectionObserver((JP => {
          const RP = JP.filter((PP => PP.isIntersecting));
          RP.length > 0 && wP((JP => {
            const AP = new Set(JP);
            for (const fP of RP) AP.add(PP.get(fP.target));
            return AP
          }))
        }), {
          root: fP.current,
          rootMargin: "100% 0px"
        });
        for (const RP of PP.keys()) JP.observe(RP);
        return () => {
          JP.disconnect()
        }
      }), [PP]), (0, AP.useLayoutEffect)((() => {
        var AP;
        const fP = 0 === JP.seq ? PP[0] : PP.includes(JP.tab) ? JP.tab : null !== (AP = SP.current) && void 0 !== AP ? AP : PP[0];
        SP.current = fP, RP(fP);
        const GP = sP.current.get(JP.tab);
        return 0 !== JP.seq && GP && gP(GP, 0, 30), IP
      }), [JP]), {
        listRef: fP,
        listProps: {
          onScroll: function() {
            if (null !== GP.current) return;
            const JP = fP.current,
              AP = JP.getBoundingClientRect().top,
              lP = JP.scrollTop + JP.clientHeight >= JP.scrollHeight - 2;
            let wP = PP[0];
            for (const RP of PP) {
              const PP = sP.current.get(RP);
              PP && (lP || PP.getBoundingClientRect().top <= AP + 48) && (wP = RP)
            }
            wP !== SP.current && (SP.current = wP, RP(wP))
          },
          onWheel: IP,
          onTouchStart: IP,
          onPointerDown: IP,
          onKeyDown: IP
        },
        isSectionDrawn: PP => AJ || lP.has(PP),
        sectionRef: PP => JP => {
          JP ? sP.current.set(PP, JP) : sP.current.delete(PP)
        }
      }
    }
    var sJ = RP(2956),
      SJ = RP(4468),
      GJ = RP(1673);

    function lJ(PP) {
      let {
        emotes: JP,
        equippedEmoteIds: RP,
        ownedPacks: AP,
        onUpdateLoadout: fP,
        onEmoteSelected: sP,
        onEquipPreviewSkin: SP
      } = PP;
      const {
        t: GP
      } = (0, zP.A)(), lP = new Set(RP), wP = RP.length >= gP.k;
      return (0, KP.jsxs)(KP.Fragment, {
        children: [!1, (0, KP.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, KP.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: GP("emotes:equippedCount", {
              count: RP.length,
              max: gP.k
            })
          }), (0, KP.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: GP("emotes:loadoutHint")
          })]
        }), (0, KP.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: JP.map((PP => {
            var JP, SP;
            let {
              iA: gP
            } = PP;
            const jP = gP,
              vP = RP.indexOf(jP),
              yP = -1 !== vP,
              zP = (0, VP.t)("emote", jP, AP),
              pP = zP || !yP && wP;
            return (0, KP.jsxs)("div", {
              className: IP()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: yP
              }),
              onClick: () => {
                sP(jP)
              },
              children: [(0, KP.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, KP.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,SJ.h)("emote",jP)})`
                  },
                  "aria-hidden": !0
                }), (0, KP.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (JP = null === (SP = (0, sJ.g)(jP)) || void 0 === SP ? void 0 : SP.displayName) && void 0 !== JP ? JP : jP
                })]
              }), (0, KP.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [yP && (0, KP.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: vP + 1
                }), zP && (0, KP.jsx)(OP.b, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, KP.jsx)(GJ.g, {
                  tooltipInner: (0, KP.jsx)(KP.Fragment, {
                    children: GP(yP ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, KP.jsx)("div", {
                    className: IP()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: pP,
                      EmoteCustomPartToggleEquipped: yP
                    }),
                    onClick: PP => {
                      PP.stopPropagation(), pP || function(PP) {
                        lP.has(PP) ? fP(RP.filter((JP => JP !== PP))) : wP || fP([...RP, PP])
                      }(jP)
                    },
                    children: (0, KP.jsx)(OP.b, {
                      name: yP ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, jP)
          }))
        })]
      })
    }

    function wJ(PP) {
      var JP;
      let {
        YA: RP,
        iA: AP,
        colourGroup: fP,
        onPickColour: sP
      } = PP;
      const SP = null === (JP = (0, pP.g)(AP)) || void 0 === JP ? void 0 : JP[1].toString(),
        GP = fP.colours.map(((PP, JP) => ({
          colour: PP,
          index: JP
        }))).sort(((PP, JP) => PP.colour.order - JP.colour.order));
      return (0, KP.jsxs)("div", {
        className: "CharCustomisationPiecePanel",
        children: [(0, KP.jsx)(OP.b, {
          className: "CharCustomisationPiecePanelIcon",
          name: yP.K[RP]
        }), (0, KP.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: GP.map((PP => {
            let {
              colour: JP,
              index: RP
            } = PP;
            return (0, KP.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${RP+1}`,
              className: IP()("CosmeticColorOption", {
                CosmeticColorOptionSelected: SP === RP.toString()
              }),
              style: {
                backgroundColor: `rgb(${JP.rbg.join(",")})`
              },
              onClick: () => {
                sP(RP)
              }
            }, JP.rbg.join())
          }))
        })]
      })
    }
    var IJ = RP(4364),
      gJ = RP(3661);
    const jJ = {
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

    function vJ(PP) {
      let {
        get: {
          kind: JP,
          pack: RP
        }
      } = PP;
      const {
        t: AP
      } = (0, zP.A)();
      return (0, KP.jsxs)(DP.G, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, IJ.l)(RP, "triedOnGet")
        },
        children: [(0, KP.jsx)(OP.b, {
          name: "store"
        }), "characters" === JP ? AP("homePage:getPack", {
          name: (0, gJ.f)(RP)
        }) : AP(jJ[JP])]
      })
    }
    var yJ = RP(4134);

    function zJ(PP) {
      let {
        locked: JP,
        children: RP
      } = PP;
      return JP ? (0, KP.jsx)(pJ, {
        children: RP
      }) : RP
    }

    function pJ(PP) {
      var JP;
      let {
        children: RP
      } = PP;
      const {
        t: AP
      } = (0, zP.A)(), {
        userContext: fP
      } = (0, GP.e)(), sP = null !== (JP = fP.dailyDrop) && void 0 !== JP && JP.hidden ? AP("dailyDrop:lockedFromHidden") : AP("dailyDrop:lockedFrom");
      return (0, KP.jsx)(GJ.g, {
        tooltipInner: (0, KP.jsx)(KP.Fragment, {
          children: sP
        }),
        children: RP
      })
    }
    const xJ = (0, AP.memo)((function(PP) {
      var JP, RP;
      let {
        sections: wP,
        jump: NP,
        onSectionShown: cP
      } = PP;
      const {
        t: FP
      } = (0, zP.A)(), {
        userContext: kP,
        isUserContextUpdating: qP
      } = (0, GP.e)(), eP = (0, fP.c)(), {
        gameState: CP
      } = (0, hP.q)(["gameState"]), [MP, JJ] = (0, AP.useState)({}), AJ = (0, AP.useRef)(MP);
      AJ.current = MP;
      const [sJ, SJ] = (0, AP.useState)({}), [GJ, IJ] = (0, AP.useState)(null), {
        previewEmote: gJ,
        triggerEmote: jJ
      } = (0, ZP.e)(), pJ = (0, AP.useRef)(gP.p.reduce(((PP, JP) => (PP[JP] = (0, LP.b)(JP), PP)), {})), xJ = (0, AP.useRef)(!1), LJ = (0, AP.useRef)(null), {
        listRef: HJ,
        listProps: ZJ,
        isSectionDrawn: nJ,
        sectionRef: DJ
      } = fJ(wP, NP, cP), [TJ, hJ] = (0, AP.useState)(!1), aJ = (0, AP.useRef)(gJ);
      aJ.current = gJ;
      const YJ = (0, AP.useRef)(null),
        iJ = (0, AP.useRef)(null);

      function WJ() {
        null !== YJ.current && (clearTimeout(YJ.current), YJ.current = null);
        const PP = iJ.current;
        null !== PP && (iJ.current = null, (0, bP.b)(kP, [
          ["emote", PP]
        ]))
      }

      function mJ(PP, JP, RP) {
        var AP;
        pJ.current = {
          ...pJ.current,
          [PP]: JP
        }, eP(), RP && (0, bP.b)(kP, [
          [PP, JP]
        ]);
        const fP = (0, pP.g)(JP),
          sP = EP(PP, JP);
        fP && null !== sP && SJ((PP => ({
          ...PP,
          [sP]: parseInt(fP[1])
        }))), null !== (AP = LJ.current) && void 0 !== AP && AP.isReady() && LJ.current.updateCosmetic(PP, JP)
      }

      function OJ(PP) {
        JJ((JP => {
          const RP = {
            ...JP
          };
          return delete RP[PP], RP
        }))
      }

      function rJ(PP) {
        Object.keys(MP).length > 0 && JJ({});
        const JP = (0, VP.l)(PP, pJ.current, XJ, NJ);
        for (const [RP, AP] of JP) mJ(RP, AP, !1);
        JP.length > 0 && (0, bP.b)(kP, JP)
      }(0, nP.e)("cosmeticsUpdated", (PP => {
        let JP = !1;
        for (const {
            local: RP,
            YA: AP,
            iA: fP
          }
          of PP) {
          if (!RP) return;
          JP = !0, xJ.current || mJ(AP, fP, !1), eP()
        }
        JP && (xJ.current = !0)
      })), (0, AP.useEffect)((() => {
        if (!qP) {
          for (const [PP, JP] of Object.entries(kP.getPlayerCosmetics())) mJ(PP, JP, !1);
          eP()
        }
      }), [qP]), (0, AP.useEffect)((() => () => {
        WJ()
      }), []);
      const XJ = kP.getOwnedCosmeticPacks(),
        oJ = (0, yJ.b)(kP.dailyDrop, XJ),
        NJ = (PP, JP) => (0, yJ.d)(oJ, PP, JP),
        cJ = (0, rP.usePurchasesAllowed)(),
        FJ = (0, AP.useMemo)((() => {
          const PP = new Map;
          for (const JP of wP) "characters" !== JP && PP.set(JP, RJ(JP, XJ, cJ, sJ));
          return PP
        }), [wP, XJ, cJ, sJ]),
        kJ = kP.getPlayerRanks(),
        qJ = kP === lP.NULL_USER_CONTEXT ? "" : kP.getPlayerName(),
        eJ = null !== (JP = null !== (RP = MP.nameColour) && void 0 !== RP ? RP : kP.getPlayerCosmetics().nameColour) && void 0 !== JP ? JP : jP.b,
        dJ = (0, AP.useMemo)((() => ({
          name: qJ,
          ranks: kJ,
          nameColour: eJ
        })), [qJ, kJ, eJ]),
        KJ = Object.entries(xP.c).filter((PP => {
          let [JP, RP] = PP;
          const AP = YP.e[RP.cosmeticPack],
            fP = (0, iP.J)(RP.cosmetics, XJ) || (0, VP.B)(RP.cosmetics, XJ),
            sP = void 0 !== (0, VP.f)(JP);
          return !!(AP.clientSelectable || sP || fP) && !((AP.purchasable || sP) && !fP && !cJ)
        })),
        BJ = "piece" === (null === GJ || void 0 === GJ ? void 0 : GJ.kind) ? GJ : null,
        QJ = null !== BJ && MP[BJ.YA] === BJ.iA,
        CJ = null !== BJ && !QJ && pJ.current[BJ.YA] === BJ.iA,
        MJ = null === BJ ? null : function(PP, JP, RP) {
          return PJ(PP, JP, uP(PP, RP))
        }(BJ.YA, BJ.iA, XJ),
        UJ = (QJ || CJ) && null !== MJ ? BJ : null,
        tJ = cJ && null !== GJ ? (0, VP.g)(GJ, XJ) : null;

      function bJ(PP, JP) {
        let {
          YA: RP,
          iA: AP
        } = PP;
        const fP = `${RP}_${(0,pP.g)(AP)[0]}_${JP}`;
        SJ((PP => ({
          ...PP,
          [EP(RP, AP)]: JP
        }))), IJ({
          kind: "piece",
          YA: RP,
          iA: fP
        }), ((PP, JP) => (0, VP.t)(PP, JP, XJ) || NJ(PP, JP))(RP, fP) ? JJ((PP => ({
          ...PP,
          [RP]: fP
        }))) : (MP[RP] && OJ(RP), mJ(RP, fP, !0))
      }

      function VJ(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = JP === pJ.current[PP],
          fP = MP[PP] === JP,
          sP = (0, VP.t)(PP, JP, XJ),
          SP = !sP && (0, yJ.d)(oJ, PP, JP),
          GP = sP || SP,
          lP = GP || AP ? [] : function(PP, JP, RP) {
            if ("cape" === PP) {
              const {
                needsSuperRankPerks: PP,
                rank: AP
              } = jP.e[JP];
              return [...PP && !(0, vP.b)(RP) ? [vP.r.rank] : [], ...void 0 === AP || RP.includes(AP) ? [] : [AP]]
            }
            return "nameColour" !== PP || (0, QP.ue)(RP, JP) ? [] : [vP.r.rank]
          }(PP, JP, kJ),
          wP = 0 === lP.length;
        return (0, KP.jsx)(zJ, {
          locked: SP,
          children: (0, KP.jsxs)("div", {
            "data-pad-focusable": !0,
            className: IP()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: AP && !fP,
              TryingOnCharCustomPartWrapper: fP,
              DisabledCharCustomPartWrapper: !wP,
              CharCustomPartWrapperProfileEffect: "profileEffect" === PP
            }),
            onClick: () => {
              if (!wP) return RP = {
                YA: PP,
                iA: JP,
                missingRanks: lP,
                playerRanks: kJ,
                canBuy: cJ
              }, void dP.NotificationProvider.showCustomPopup({
                body: PP => (0, KP.jsx)(tP, {
                  ...RP,
                  closePopup: PP
                }),
                disableExitButton: !0
              });
              var RP;
              if (IJ({
                  kind: "piece",
                  YA: PP,
                  iA: JP
                }), GP) JJ((RP => {
                if (RP[PP] === JP) {
                  const JP = {
                    ...RP
                  };
                  return delete JP[PP], JP
                }
                return {
                  ...RP,
                  [PP]: JP
                }
              }));
              else {
                var AP;
                if (MP[PP] && OJ(PP), JP === pJ.current[PP]) return;
                (TJ || null !== (AP = LJ.current) && void 0 !== AP && AP.isReady()) && mJ(PP, JP, !0)
              }
            },
            children: ["profileEffect" === PP && (0, KP.jsx)(WP.d, {
              profileEffect: JP,
              name: kP.getPlayerName(),
              cosmetics: kP.getPlayerCosmetics()
            }), "profileEffect" !== PP && (0, KP.jsx)(XP.b, {
              YA: PP,
              iA: JP
            }), GP && (0, KP.jsx)(OP.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), RP && (0, KP.jsx)(OP.b, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, JP)
      }

      function EJ() {
        return (0, KP.jsxs)(KP.Fragment, {
          children: [!1, (0, KP.jsx)(BP, {
            wornOutfit: (0, HP.m)(pJ.current),
            onApply: PP => {
              rJ(PP)
            }
          }), (0, KP.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: KJ.map((PP => {
              let [JP, RP] = PP;
              const {
                cosmetics: AP
              } = RP, fP = (0, xP.e)(RP), sP = (0, VP.x)(AP, XJ), SP = !sP && function(PP, JP) {
                return Object.entries(JP).some((JP => {
                  let [RP, AP] = JP;
                  return (0, yJ.d)(PP, RP, AP)
                }))
              }(oJ, AP), GP = sP || SP, lP = (0, HP.g)(fP, MP), wP = !lP && (0, HP.g)(AP, pJ.current);
              return (0, KP.jsx)(zJ, {
                locked: SP,
                children: (0, KP.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: IP()("CharacterPresetCard", {
                    CharacterPresetCardActive: wP,
                    CharacterPresetCardTryingOn: lP
                  }),
                  onClick: () => {
                    IJ({
                      kind: "characters",
                      setName: JP
                    }), GP && !(0, VP.B)(AP, XJ) ? function(PP) {
                      (0, HP.g)(PP, MP) ? JJ({}): JJ({
                        ...PP
                      })
                    }(fP) : rJ(fP)
                  },
                  children: [(0, KP.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,mP.i)(JP)})`
                    }
                  }), GP && (0, KP.jsx)(OP.b, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, JP)
            }))
          }), KJ.map((PP => {
            let [JP, {
              cosmetics: RP
            }] = PP;
            return (0, VP.B)(RP, XJ) && (0, KP.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, VP.e)(RP).map((PP => {
                let [JP, RP] = PP;
                return VJ(JP, RP)
              }))
            }, JP)
          }))]
        })
      }

      function uJ(PP) {
        return (0, KP.jsxs)(KP.Fragment, {
          children: [("cape" === PP || "nameColour" === PP) && !(0, vP.b)(kJ) && (0, KP.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, KP.jsx)(TP.f, {}), FP((0, TP.r)(Date.now()).unlockWithKey), cJ && (0, KP.jsx)(DP.j, {
              onClick: () => {
                UP()
              },
              children: FP("general:getItNow")
            })]
          }), "characters" === PP && EJ(), "emote" === PP && (0, KP.jsx)(lJ, {
            emotes: FJ.get("emote"),
            equippedEmoteIds: (0, VP.n)(pJ.current.emote, XJ, NJ),
            ownedPacks: XJ,
            onUpdateLoadout: PP => {
              const JP = (0, LP.j)(PP);
              var RP;
              pJ.current = {
                ...pJ.current,
                emote: JP
              }, kP.setPlayerCosmetics("emote", JP), eP(), RP = JP, iJ.current = RP, null !== YJ.current && clearTimeout(YJ.current), YJ.current = setTimeout(WJ, 350)
            },
            onEmoteSelected: PP => {
              jJ(PP), IJ({
                kind: "piece",
                YA: "emote",
                iA: PP
              })
            },
            onEquipPreviewSkin: () => {
              ! function(PP, JP) {
                for (const RP of gP.p)(0, xP.g)(RP) && PP(RP, "skin" === RP ? "skin_preview" : `${RP}_none`, !1);
                JP()
              }(mJ, eP)
            }
          }), "characters" !== PP && "emote" !== PP && (JP = PP, (0, KP.jsxs)(KP.Fragment, {
            children: [!1, (0, KP.jsx)("div", {
              className: IP()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === JP
              }),
              children: FJ.get(JP).map((PP => {
                let {
                  iA: RP,
                  hasColours: AP
                } = PP;
                return VJ(JP, RP, AP)
              }))
            })]
          }))]
        });
        var JP
      }
      return (0, KP.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, KP.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, KP.jsx)("div", {
            ref: HJ,
            className: "CharCustomisPartSelectorWrapper",
            ...ZJ,
            children: wP.map((PP => (0, KP.jsxs)("section", {
              ref: DJ(PP),
              className: IP()("CharCustomisationSection", {
                CharCustomisationSectionPending: !nJ(PP)
              }),
              children: [(0, KP.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, KP.jsx)(OP.b, {
                  name: yP.K[PP]
                }), FP(yP.O[PP])]
              }), nJ(PP) && uJ(PP)]
            }, PP)))
          }), (0, KP.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [TJ && (0, KP.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, KP.jsx)(oP.b, {
                cosmetics: {
                  ...pJ.current,
                  ...MP
                }
              })
            }), !TJ && (0, KP.jsx)(aP.CharacterPreview, {
              ref: LJ,
              forcedCosmetics: MP,
              JG: gJ.id,
              emotePlaySeq: gJ.seq,
              nametag: dJ,
              onReady: () => {
                for (const PP of gP.p) mJ(PP, pJ.current[PP], !1)
              },
              onDrawn: PP => {
                var JP, RP;
                const AP = null === (JP = LJ.current) || void 0 === JP || null === (RP = JP.getDevTools()) || void 0 === RP ? void 0 : RP.canvas(),
                  fP = (PP, JP) => 0 === Object.keys(AJ.current).length && JSON.stringify(kP.getPlayerCosmetics()) === PP && aJ.current.seq === JP.seq && null === aJ.current.id,
                  GP = JSON.stringify(kP.getPlayerCosmetics()),
                  lP = aJ.current;
                if (!sP.k || !PP || void 0 === AP || !fP(GP, lP)) return;
                const wP = (0, SP.c)(kP),
                  IP = LJ.current.hideNametag();
                (0, SP.b)(AP, wP, (() => fP(GP, lP))).catch((PP => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", PP)
                })).finally(IP)
              },
              onSetupFailed: () => {
                hJ(!0)
              }
            }), null !== UJ && (0, KP.jsx)(wJ, {
              YA: UJ.YA,
              iA: UJ.iA,
              colourGroup: MJ,
              onPickColour: PP => {
                bJ(UJ, PP)
              }
            }), null !== tJ && (0, KP.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, KP.jsx)(vJ, {
                get: tJ
              })
            })]
          })]
        })
      })
    }))
  },
  57170: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CharacterPreview: () => xP
    });
    var AP = RP(71),
      fP = RP(4940),
      sP = RP(795),
      SP = RP(4154),
      GP = RP(37190),
      lP = RP(37184),
      wP = RP(4890),
      IP = RP(4500),
      gP = RP(1556),
      jP = RP(1536);

    function vP(PP, JP, RP) {
      let {
        framing: AP,
        owner: fP
      } = RP;
      try {
        (0, gP.logClientErrorFromEveryPage)(JP, {
          site: "characterPreview",
          step: PP,
          framing: AP,
          owner: fP,
          client: lP.i.client()
        })
      } catch (sP) {
        console.warn("Failed to log the character preview's failure", sP)
      }
    }
    let yP = null;
    const zP = [],
      pP = .6 * Math.PI,
      xP = (0, AP.memo)((0, AP.forwardRef)((function(PP, JP) {
        let {
          onReady: RP,
          onDrawn: gP,
          onSetupFailed: xP,
          owner: LP = "other",
          framing: HP = "player",
          forcedCosmetics: ZP,
          JG: nP,
          emotePlaySeq: DP,
          turntableFromYaw: TP = null,
          nametag: hP
        } = PP;
        const aP = (0, AP.useRef)(null),
          {
            width: YP,
            height: iP
          } = (0, fP.b)(aP),
          WP = (0, AP.useRef)({
            width: YP,
            height: iP
          });
        WP.current = {
          width: YP,
          height: iP
        };
        const mP = (0, AP.useRef)(null),
          OP = (0, AP.useRef)({}),
          rP = (0, AP.useRef)({}),
          [XP, oP] = (0, AP.useState)(!1),
          NP = (0, AP.useRef)(RP);
        NP.current = RP;
        const cP = (0, AP.useRef)(gP);
        cP.current = gP;
        const FP = (0, AP.useRef)(xP);
        FP.current = xP;
        const kP = (0, AP.useRef)(null),
          qP = (0, AP.useRef)(!1),
          eP = (0, AP.useRef)(hP);
        eP.current = hP;
        const dP = (0, AP.useRef)(0),
          KP = (0, AP.useRef)(!1),
          BP = (0, AP.useRef)({
            framing: HP,
            owner: LP
          }),
          QP = (0, AP.useCallback)((() => {
            const PP = mP.current;
            if (!PP || !cP.current || qP.current || !KP.current) return;
            const JP = {};
            kP.current = JP, queueMicrotask((() => {
              if (kP.current !== JP) return;
              const RP = Promise.all(sP.p.map((JP => PP.untilDrawn(JP)))).then((() => !0), (JP => (console.error("Failed to draw the character preview", JP), mP.current === PP && PP.isReady() && vP("draw", JP, BP.current), !1))),
                AP = new Promise((PP => {
                  setTimeout((() => {
                    PP(!1)
                  }), 1e4)
                }));
              Promise.race([RP, AP]).then((RP => {
                const AP = cP.current;
                mP.current === PP && kP.current === JP && !qP.current && AP && (qP.current = !0, AP(RP))
              }))
            }))
          }), []);
        return (0, AP.useImperativeHandle)(JP, (() => {
          const PP = (PP, JP) => {
            var RP;
            (OP.current[PP] = JP, null !== ZP && void 0 !== ZP && ZP[PP]) || (null === (RP = mP.current) || void 0 === RP || RP.setCosmetic(PP, JP), QP())
          };
          return {
            updateCosmetic: PP,
            setAllCosmetics(JP) {
              for (const AP of sP.p) {
                var RP;
                PP(AP, null !== (RP = JP[AP]) && void 0 !== RP ? RP : (0, SP.b)(AP))
              }
            },
            isReady() {
              var PP, JP;
              return null !== (PP = null === (JP = mP.current) || void 0 === JP ? void 0 : JP.isReady()) && void 0 !== PP && PP
            },
            resetCamera() {
              var PP;
              null === (PP = mP.current) || void 0 === PP || PP.resetCamera()
            },
            setOrbit(PP) {
              var JP;
              null === (JP = mP.current) || void 0 === JP || JP.setOrbit(PP)
            },
            turnCamera(PP) {
              var JP;
              const RP = GP.d[HP];
              null === (JP = mP.current) || void 0 === JP || JP.setOrbit({
                ...RP,
                yaw: RP.yaw + PP
              })
            },
            async ensureReadyForCapture(PP) {
              var JP;
              await (null === (JP = mP.current) || void 0 === JP ? void 0 : JP.untilDrawn(PP))
            },
            getDevTools() {
              var PP;
              return null !== (PP = mP.current) && void 0 !== PP && PP.isReady() ? mP.current.dev : null
            },
            hideNametag() {
              var PP;
              return dP.current++, null === (PP = mP.current) || void 0 === PP || PP.setNametag(null), () => {
                var PP, JP;
                (dP.current--, 0 === dP.current) && (null === (PP = mP.current) || void 0 === PP || PP.setNametag(null !== (JP = eP.current) && void 0 !== JP ? JP : null))
              }
            }
          }
        }), [ZP, HP, QP]), (0, AP.useEffect)((() => {
          const PP = wP.d.register(LP);
          let JP = !0;
          const RP = PP => {
            const RP = mP.current,
              AP = lP.i.openCharacter(aP.current, HP);
            if (mP.current = AP, yP = AP, RP) {
              RP.close();
              const {
                width: PP,
                height: JP
              } = WP.current;
              PP > 0 && JP > 0 && AP.resize(PP, JP)
            }
            rP.current = {}, oP(!1), AP.ready.then((() => {
              if (JP && mP.current === AP)
                if (oP(!0), PP) {
                  AP.resetCamera();
                  for (const PP of sP.p) {
                    var RP;
                    AP.setCosmetic(PP, null !== (RP = OP.current[PP]) && void 0 !== RP ? RP : (0, SP.b)(PP))
                  }
                } else NP.current()
            })).catch((PP => {
              var RP;
              (console.error("Failed to set up the character preview", PP), JP && mP.current === AP) && (vP("setup", PP, BP.current), null === (RP = FP.current) || void 0 === RP || RP.call(FP))
            }))
          };
          RP(!1);
          const AP = {
            reopen: () => {
              RP(!0)
            }
          };
          return zP.push(AP), () => {
            JP = !1, PP();
            const RP = mP.current;
            yP === RP && (RP.resetCamera(), yP = null), RP.close(), mP.current = null;
            const fP = zP.indexOf(AP);
            if (zP.splice(fP, 1), fP === zP.length && fP > 0) {
              const PP = zP[fP - 1];
              queueMicrotask((() => {
                zP.at(-1) === PP && null === yP && lP.i.sharesCharacter() && PP.reopen()
              }))
            }
          }
        }), []), (0, AP.useEffect)((() => {
          YP <= 0 || iP <= 0 || mP.current.resize(YP, iP)
        }), [YP, iP]), (0, AP.useEffect)((() => {
          if (!XP) return;
          const PP = rP.current;
          for (const JP of sP.p) {
            const RP = null === ZP || void 0 === ZP ? void 0 : ZP[JP],
              AP = PP[JP];
            RP && RP !== AP ? mP.current.setCosmetic(JP, RP) : !RP && AP && OP.current[JP] && mP.current.setCosmetic(JP, OP.current[JP])
          }
          rP.current = {
            ...ZP
          }, KP.current = !0, QP()
        }), [ZP, XP, QP]), (0, AP.useEffect)((() => {
          XP && mP.current.playEmote(null !== nP && void 0 !== nP ? nP : null)
        }), [nP, DP, XP]), (0, AP.useEffect)((() => {
          XP && 0 === dP.current && mP.current.setNametag(null !== hP && void 0 !== hP ? hP : null)
        }), [hP, XP]), (0, AP.useEffect)((() => {
          if (!XP || null === TP) return;
          const PP = mP.current,
            {
              pitch: JP,
              radius: RP
            } = GP.d[HP];
          if ((0, IP.b)()) return PP.setOrbit({
            yaw: TP + pP,
            pitch: JP,
            radius: RP
          }), () => {
            yP === PP && PP.resetCamera()
          };
          const AP = performance.now();
          let fP = 0;
          const sP = SP => {
            mP.current === PP && (PP.setOrbit({
              yaw: TP + (SP - AP) / 6e3 * 2 * Math.PI,
              pitch: JP,
              radius: RP
            }), fP = requestAnimationFrame(sP))
          };
          return fP = requestAnimationFrame(sP), () => {
            cancelAnimationFrame(fP), yP === PP && PP.resetCamera()
          }
        }), [XP, TP]), (0, jP.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: aP
        })
      })))
  },
  37227: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    var AP = RP(2404),
      fP = RP(1843);
    const sP = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(PP, JP) {
        PP !== this.userContext && this.sendHeld(), this.userContext = PP;
        for (const [AP, fP] of JP) this.pending.set(AP, fP);
        if (null !== this.timer) return;
        const RP = this.lastSentAt + 1100 - Date.now();
        RP <= 0 ? this.send(PP) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), RP), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(PP) {
        const JP = Array.from(this.pending, (PP => {
          let [JP, RP] = PP;
          return {
            YA: JP,
            iA: RP
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), fP.e.updateCosmetics(PP, JP).catch((PP => {
          console.error("Failed to update cosmetics", PP)
        }))
      }
    };

    function SP(PP, JP) {
      for (const [RP, AP] of JP) PP.setPlayerCosmetics(RP, AP);
      if (null === AP.gameBridge.latest("connectedGame").websocketUrl) sP.save(PP, JP);
      else
        for (const [RP, fP] of JP) AP.gameBridge.send("updateMyCosmetic", {
          YA: RP,
          iA: fP
        })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);