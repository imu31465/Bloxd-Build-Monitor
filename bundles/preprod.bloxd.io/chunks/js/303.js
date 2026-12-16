export const id = 303;
export const ids = [303];
export const modules = {
  56094: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      CharacterCustomisationUI: () => ZJ
    });
    var pI = iI(66),
      rI = iI(4056),
      mI = iI(6541),
      EI = iI(6505),
      gI = iI(1481),
      wI = iI(1488),
      MI = iI(1427),
      uI = iI.n(MI),
      xI = iI(813),
      kI = iI(756),
      eI = iI(749),
      PI = iI(453),
      DI = iI(1566),
      LI = iI(3366),
      XI = iI(2129),
      HI = iI(4702),
      qI = iI(7271),
      hI = iI(5072),
      ZI = iI(2734),
      KI = iI(2008),
      yI = iI(4260),
      cI = iI(12),
      nI = iI(56098),
      CI = iI(2123),
      FI = iI(3360),
      NI = iI(5024),
      AI = iI(3281),
      VI = iI(1908);
    iI(4984), iI(39196), iI(5077);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    iI(5296);
    var bI = iI(2771),
      WI = iI(5100),
      GI = iI(4325),
      jI = iI(4759),
      oI = iI(2066),
      fI = iI(2253);
    class sI {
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
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return II.map(((II, iI) => {
          var pI, rI;
          return null !== (pI = null !== (rI = this.slots.get(iI)) && void 0 !== rI ? rI : JI.get(iI)) && void 0 !== pI ? pI : II
        }))
      }
    }
    class tI extends jI.c {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new sI;
        super("saved outfits", (async JI => {
          const iI = II.isFor(JI.whamm),
            pI = new Map(II.slots),
            rI = await oI.e.getSavedOutfits(JI);
          return iI ? II.overlay(rI, pI) : rI
        })), this.unsaved = II, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(II, JI) {
        var iI, pI;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(II)) || this.unsaved.before.set(II, null !== (iI = null === (pI = this.getState().data) || void 0 === pI ? void 0 : pI[II]) && void 0 !== iI ? iI : {});
        this.unsaved.slots.set(II, JI), this.update((iI => iI.map(((iI, pI) => pI === II ? JI : iI)))), this.sending || this.sendUnsaved()
      }
      clear(II) {
        this.save(II, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let II = !1;
        for (; this.unsaved.slots.size > 0;) {
          const iI = new Map(this.unsaved.slots);
          let pI = this.getState().accountId;
          try {
            const II = await wI.userContextManager.getCurrentUserContext();
            if (pI = II.whamm, this.unsaved.moveTo(II.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: JI,
              data: rI
            } = this.getState();
            let mI = rI;
            JI === II.whamm && null !== mI || (mI = this.unsaved.overlay(await oI.e.getSavedOutfits(II)), this.refresh()), await oI.e.setSavedOutfits(II, mI), this.unsaved.isFor(II.whamm) && mI.forEach(((II, JI) => {
              const pI = this.unsaved.slots.get(JI);
              void 0 === pI || pI === iI.get(JI) ? this.unsaved.before.delete(JI) : this.unsaved.before.set(JI, II)
            }))
          } catch (JI) {
            if (console.error("Failed to save outfits", JI), this.getState().accountId === pI && [...this.unsaved.slots].every((II => {
                let [JI, pI] = II;
                return iI.get(JI) === pI
              }))) {
              const JI = [...iI.values()].every(qI.h);
              fI.k.showMessage({
                translationKey: JI ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const pI = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((II => II.map(((II, JI) => {
                var iI;
                return null !== (iI = pI.get(JI)) && void 0 !== iI ? iI : II
              })))), II = !0
            }
          }
          for (const [II, JI] of iI) this.unsaved.slots.get(II) === JI && this.unsaved.slots.delete(II)
        }
        this.sending = !1, II && this.refresh()
      }
    }
    const SI = new tI;
    var TI = iI(1857),
      dI = iI(1453);

    function aI(II) {
      let {
        wornOutfit: JI,
        onApply: iI
      } = II;
      const {
        t: rI
      } = (0, DI.D)(), {
        accountId: mI,
        data: EI
      } = (0, jI.h)(SI, !1), {
        userContext: wI
      } = (0, gI.b)();

      function MI(II) {
        var iI;
        (0, qI.c)(null !== (iI = SI.getState().data) && void 0 !== iI ? iI : [], JI, II) ? fI.k.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): SI.save(II, JI)
      }
      return (0, pI.useEffect)((() => {
        SI.ensureLoaded()
      }), []), null === EI || mI !== wI.whamm ? null : (0, dI.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, dI.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: rI("homePage:myOutfits")
        }), (0, dI.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: EI.map(((II, pI) => {
            const EI = (0, qI.h)(II);
            return (0, dI.jsxs)("div", {
              className: uI()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !EI
              }),
              children: [(0, dI.jsxs)("div", {
                ...(0, KI.fb)(),
                role: EI ? "button" : "link",
                "data-pad-focusable": !0,
                className: uI()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: EI,
                  CharacterPresetCardActive: !EI && (0, qI.e)(II, JI)
                }),
                onClick: () => {
                  EI ? MI(pI) : iI(II)
                },
                children: [EI && (0, dI.jsxs)(dI.Fragment, {
                  children: [(0, dI.jsx)(VI.d, {
                    name: "plus"
                  }), rI("homePage:saveOutfit")]
                }), !EI && (0, dI.jsxs)(dI.Fragment, {
                  children: [(0, dI.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, dI.jsx)(GI.b, {
                      cosmetics: II
                    })
                  }), (0, dI.jsx)(KI.V, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, qI.e)(JI, II) || MI(pI)
                    },
                    children: rI("general:save")
                  })]
                })]
              }), !EI && (0, dI.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": rI("general:delete"),
                title: rI("general:delete"),
                onClick: () => {
                  !async function(II, JI) {
                    const iI = await TI.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: pI,
                        data: rI
                      } = SI.getState();
                    !0 === iI && pI === mI && null !== rI && (0, qI.f)(rI[II], JI) && SI.clear(II)
                  }(pI, II)
                },
                children: (0, dI.jsx)(VI.d, {
                  name: "trash-can"
                })
              })]
            }, pI)
          }))
        })]
      })
    }
    var OI = iI(468),
      YI = iI(1866),
      RI = iI(3274);

    function QI() {
      (0, RI.j)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function UI(II) {
      let {
        EI: JI,
        gI: iI,
        missingRanks: pI,
        playerRanks: rI,
        canBuy: mI,
        closePopup: EI
      } = II;
      const {
        t: gI
      } = (0, DI.D)(), wI = (0, yI.q)(Date.now()), MI = eI.p.find((II => rI.includes(II.rank))), uI = gI((void 0 === MI ? wI : (0, yI.n)(MI.id)).nameKey), {
        title: xI,
        subtitle: PI,
        textOpts: LI,
        soldRankUnlocks: XI
      } = function(II, JI, iI, pI) {
        const rI = II.find((II => !(0, eI.k)(eI.p, II)));
        if (void 0 === rI) return {
          title: iI.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === rI) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: pI
            }
          },
          soldRankUnlocks: !1
        };
        const mI = {
          rank: kI.l[rI].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: JI.some(kI.s) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: mI,
            subtitle: {
              ...mI,
              tierRank: pI
            }
          },
          soldRankUnlocks: !1
        }
      }(pI, rI, wI, uI), HI = mI && XI;
      return (0, dI.jsx)(YI.f, {
        className: "RankLockedCosmeticPopup",
        title: xI,
        subtitle: PI,
        textOpts: LI,
        confirm: HI ? {
          text: "general:getItNow",
          onClick: () => {
            EI(), QI()
          }
        } : {
          text: "general:ok",
          onClick: EI
        },
        cancel: HI ? {
          text: "general:cancel",
          onClick: EI
        } : void 0,
        children: (0, dI.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, dI.jsx)(WI.e, {
            EI: JI,
            gI: iI
          })
        })
      })
    }
    var lI = iI(39341),
      vI = iI(4672);

    function zI(II, JI) {
      const iI = (0, LI.k)(II, JI);
      return void 0 === (null === iI || void 0 === iI ? void 0 : iI.colourGroup) ? null : `${iI.cosmeticPack}_${II}_${iI.colourGroup}`
    }

    function BI(II, JI) {
      const iI = new Set,
        pI = new Set,
        rI = new Set;
      for (const mI of Object.keys(LI.e[II])) {
        const EI = zI(II, mI);
        null !== EI && ((0, vI.A)(II, mI, JI) ? (pI.add(EI), (0, vI.F)((0, LI.k)(II, mI).cosmeticPack, JI) || rI.add(EI)) : iI.add(EI))
      }
      for (const mI of iI) pI.has(mI) && rI.add(mI);
      return rI
    }

    function IJ(II, JI, iI) {
      var pI;
      const rI = (0, LI.k)(II, JI);
      if (void 0 === (null === rI || void 0 === rI ? void 0 : rI.colourGroup)) return null;
      const mI = null === (pI = CI.d[rI.cosmeticPack].colourGroups) || void 0 === pI ? void 0 : pI[rI.colourGroup];
      return !0 !== (null === mI || void 0 === mI ? void 0 : mI.showSwatchSelector) || iI.has(zI(II, JI)) ? null : mI
    }

    function JJ(II, JI, iI, pI) {
      return !(0, vI.A)(II, JI, iI) || pI && null !== (0, vI.q)(II, JI, iI)
    }

    function iJ(II, JI, iI, pI) {
      const rI = BI(II, JI),
        mI = [],
        EI = Object.keys(LI.e[II]).sort(((JI, iI) => {
          var pI, rI, mI, EI;
          return (null !== (pI = null === (rI = (0, LI.k)(II, JI)) || void 0 === rI ? void 0 : rI.clientIdx) && void 0 !== pI ? pI : 0) - (null !== (mI = null === (EI = (0, LI.k)(II, iI)) || void 0 === EI ? void 0 : EI.clientIdx) && void 0 !== mI ? mI : 0)
        }));
      for (const wI of EI) {
        var gI;
        if (!JJ(II, wI, JI, iI)) continue;
        const EI = IJ(II, wI, rI),
          MI = (0, LI.h)(wI);
        if (null === EI || !MI) {
          mI.push({
            gI: wI,
            hasColours: !1
          });
          continue
        }
        const uI = (0, CI.g)(EI.colours),
          xI = null !== (gI = pI[zI(II, wI)]) && void 0 !== gI ? gI : uI;
        (null === (0, LI.k)(II, `${II}_${MI[0]}_${xI}`) ? uI : xI).toString() === MI[1].toString() && mI.push({
          gI: wI,
          hasColours: !0
        })
      }
      return mI
    }
    const pJ = CSS.supports("content-visibility", "auto");

    function rJ(II, JI, iI) {
      const rI = (0, pI.useRef)(null),
        mI = (0, pI.useRef)(new Map),
        EI = (0, pI.useRef)(null),
        gI = (0, pI.useRef)(null),
        [wI, MI] = (0, pI.useState)(new Set);

      function uI() {
        null !== gI.current && (cancelAnimationFrame(gI.current), gI.current = null)
      }

      function xI(II, JI, iI) {
        if (0 === iI) return void(gI.current = null);
        const pI = rI.current,
          mI = pI.scrollTop;
        pI.scrollTop += II.getBoundingClientRect().top - pI.getBoundingClientRect().top;
        const EI = pI.scrollTop === mI ? JI + 1 : 0;
        gI.current = EI > 2 ? null : requestAnimationFrame((() => {
          xI(II, EI, iI - 1)
        }))
      }
      return (0, pI.useEffect)((() => {
        if (pJ) return;
        const II = new Map;
        for (const [iI, pI] of mI.current) II.set(pI, iI);
        const JI = new IntersectionObserver((JI => {
          const iI = JI.filter((II => II.isIntersecting));
          iI.length > 0 && MI((JI => {
            const pI = new Set(JI);
            for (const rI of iI) pI.add(II.get(rI.target));
            return pI
          }))
        }), {
          root: rI.current,
          rootMargin: "100% 0px"
        });
        for (const iI of II.keys()) JI.observe(iI);
        return () => {
          JI.disconnect()
        }
      }), [II]), (0, pI.useLayoutEffect)((() => {
        var pI;
        const rI = 0 === JI.seq ? II[0] : II.includes(JI.tab) ? JI.tab : null !== (pI = EI.current) && void 0 !== pI ? pI : II[0];
        EI.current = rI, iI(rI);
        const gI = mI.current.get(JI.tab);
        return 0 !== JI.seq && gI && xI(gI, 0, 30), uI
      }), [JI]), {
        listRef: rI,
        listProps: {
          onScroll: function() {
            if (null !== gI.current) return;
            const JI = rI.current,
              pI = JI.getBoundingClientRect().top,
              wI = JI.scrollTop + JI.clientHeight >= JI.scrollHeight - 2;
            let MI = II[0];
            for (const iI of II) {
              const II = mI.current.get(iI);
              II && (wI || II.getBoundingClientRect().top <= pI + 48) && (MI = iI)
            }
            MI !== EI.current && (EI.current = MI, iI(MI))
          },
          onWheel: uI,
          onTouchStart: uI,
          onPointerDown: uI,
          onKeyDown: uI
        },
        isSectionDrawn: II => pJ || wI.has(II),
        sectionRef: II => JI => {
          JI ? mI.current.set(II, JI) : mI.current.delete(II)
        }
      }
    }
    var mJ = iI(3371),
      EJ = iI(5093),
      gJ = iI(1868);

    function wJ(II) {
      let {
        emotes: JI,
        equippedEmoteIds: iI,
        ownedPacks: pI,
        onUpdateLoadout: rI,
        onEmoteSelected: mI,
        onEquipPreviewSkin: EI
      } = II;
      const {
        t: gI
      } = (0, DI.D)(), wI = new Set(iI), MI = iI.length >= xI.l;
      return (0, dI.jsxs)(dI.Fragment, {
        children: [!1, (0, dI.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, dI.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: gI("emotes:equippedCount", {
              count: iI.length,
              max: xI.l
            })
          }), (0, dI.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: gI("emotes:loadoutHint")
          })]
        }), (0, dI.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: JI.map((II => {
            var JI, EI;
            let {
              gI: xI
            } = II;
            const kI = xI,
              eI = iI.indexOf(kI),
              PI = -1 !== eI,
              DI = (0, vI.A)("emote", kI, pI),
              LI = DI || !PI && MI;
            return (0, dI.jsxs)("div", {
              className: uI()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: PI
              }),
              onClick: () => {
                mI(kI)
              },
              children: [(0, dI.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, dI.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,EJ.g)("emote",kI)})`
                  },
                  "aria-hidden": !0
                }), (0, dI.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (JI = null === (EI = (0, mJ.f)(kI)) || void 0 === EI ? void 0 : EI.displayName) && void 0 !== JI ? JI : kI
                })]
              }), (0, dI.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [PI && (0, dI.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: eI + 1
                }), DI && (0, dI.jsx)(VI.d, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, dI.jsx)(gJ.g, {
                  tooltipInner: (0, dI.jsx)(dI.Fragment, {
                    children: gI(PI ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, dI.jsx)("div", {
                    className: uI()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: LI,
                      EmoteCustomPartToggleEquipped: PI
                    }),
                    onClick: II => {
                      II.stopPropagation(), LI || function(II) {
                        wI.has(II) ? rI(iI.filter((JI => JI !== II))) : MI || rI([...iI, II])
                      }(kI)
                    },
                    children: (0, dI.jsx)(VI.d, {
                      name: PI ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, kI)
          }))
        })]
      })
    }
    var MJ = iI(1639);

    function uJ(II) {
      var JI;
      let {
        EI: iI,
        gI: pI,
        colourGroup: rI,
        onPickColour: mI
      } = II;
      const EI = null === (JI = (0, LI.h)(pI)) || void 0 === JI ? void 0 : JI[1].toString(),
        gI = rI.colours.map(((II, JI) => ({
          colour: II,
          index: JI
        }))).sort(((II, JI) => II.colour.order - JI.colour.order));
      return (0, dI.jsxs)(MJ.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, dI.jsx)(VI.d, {
          className: "CharCustomisationPiecePanelIcon",
          name: PI.K[iI]
        }), (0, dI.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: gI.map((II => {
            let {
              colour: JI,
              index: iI
            } = II;
            return (0, dI.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${iI+1}`,
              className: uI()("CosmeticColorOption", {
                CosmeticColorOptionSelected: EI === iI.toString()
              }),
              style: {
                backgroundColor: `rgb(${JI.rbg.join(",")})`
              },
              onClick: () => {
                mI(iI)
              }
            }, JI.rbg.join())
          }))
        })]
      })
    }
    var xJ = iI(47006),
      kJ = iI(6857);

    function eJ(II) {
      let {
        name: JI
      } = II;
      const {
        t: iI
      } = (0, DI.D)(), {
        clientEscMenuOptions: pI
      } = (0, cI.o)(["clientEscMenuOptions"]), rI = pI.ownCosmeticsInFirstPerson;
      return (0, dI.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [iI("general:showInFirstPerson"), (0, dI.jsx)(kJ.b, {
          checked: (0, xJ.h)(rI, JI),
          onChange: II => {
            cI.d.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...rI,
                [JI]: II.target.checked
              }
            })
          }
        })]
      })
    }
    var PJ = iI(4948),
      DJ = iI(4115);
    const LJ = {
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

    function XJ(II) {
      let {
        get: {
          kind: JI,
          pack: iI
        }
      } = II;
      const {
        t: pI
      } = (0, DI.D)();
      return (0, dI.jsxs)(KI.O, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, PJ.g)(iI, "triedOnGet")
        },
        children: [(0, dI.jsx)(VI.d, {
          name: "store"
        }), "characters" === JI ? pI("homePage:getPack", {
          name: (0, DJ.h)(iI)
        }) : pI(LJ[JI])]
      })
    }
    var HJ = iI(4680);

    function qJ(II) {
      let {
        locked: JI,
        children: iI
      } = II;
      return JI ? (0, dI.jsx)(hJ, {
        children: iI
      }) : iI
    }

    function hJ(II) {
      var JI;
      let {
        children: iI
      } = II;
      const {
        t: pI
      } = (0, DI.D)(), {
        userContext: rI
      } = (0, gI.b)(), mI = null !== (JI = rI.dailyDrop) && void 0 !== JI && JI.hidden ? pI("dailyDrop:lockedFromHidden") : pI("dailyDrop:lockedFrom");
      return (0, dI.jsx)(gJ.g, {
        tooltipInner: (0, dI.jsx)(dI.Fragment, {
          children: mI
        }),
        children: iI
      })
    }
    const ZJ = (0, pI.memo)((function(II) {
      var JI, iI;
      let {
        sections: MI,
        jump: jI,
        onSectionShown: oI
      } = II;
      const {
        t: fI
      } = (0, DI.D)(), {
        userContext: sI,
        isUserContextUpdating: tI
      } = (0, gI.b)(), SI = (0, rI.b)(), {
        gameState: YI
      } = (0, cI.o)(["gameState"]), [RI, JJ] = (0, pI.useState)({}), pJ = (0, pI.useRef)(RI);
      pJ.current = RI;
      const [mJ, EJ] = (0, pI.useState)({}), [gJ, MJ] = (0, pI.useState)(null), {
        previewEmote: kJ,
        triggerEmote: PJ
      } = (0, hI.c)(), DJ = (0, pI.useRef)(xI.s.reduce(((II, JI) => (II[JI] = (0, HI.e)(JI), II)), {})), LJ = (0, pI.useRef)(!1), hJ = (0, pI.useRef)(null), {
        listRef: ZJ,
        listProps: KJ,
        isSectionDrawn: yJ,
        sectionRef: cJ
      } = rJ(MI, jI, oI), [nJ, CJ] = (0, pI.useState)(!1), FJ = (0, pI.useRef)(kJ);
      FJ.current = kJ;
      const NJ = (0, pI.useRef)(null),
        AJ = (0, pI.useRef)(null);

      function VJ() {
        null !== NJ.current && (clearTimeout(NJ.current), NJ.current = null);
        const II = AJ.current;
        null !== II && (AJ.current = null, (0, lI.d)(sI, [
          ["emote", II]
        ]))
      }

      function bJ(II, JI, iI) {
        var pI;
        DJ.current = {
          ...DJ.current,
          [II]: JI
        }, SI(), iI && (0, lI.d)(sI, [
          [II, JI]
        ]);
        const rI = (0, LI.h)(JI),
          mI = zI(II, JI);
        rI && null !== mI && EJ((II => ({
          ...II,
          [mI]: parseInt(rI[1])
        }))), null !== (pI = hJ.current) && void 0 !== pI && pI.isReady() && hJ.current.updateCosmetic(II, JI)
      }

      function WJ(II) {
        JJ((JI => {
          const iI = {
            ...JI
          };
          return delete iI[II], iI
        }))
      }

      function GJ(II) {
        Object.keys(RI).length > 0 && JJ({});
        const JI = (0, vI.n)(II, DJ.current, jJ, fJ);
        for (const [iI, pI] of JI) bJ(iI, pI, !1);
        JI.length > 0 && (0, lI.d)(sI, JI)
      }(0, ZI.e)("cosmeticsUpdated", (II => {
        let JI = !1;
        for (const {
            local: iI,
            EI: pI,
            gI: rI
          }
          of II) {
          if (!iI) return;
          JI = !0, LJ.current || bJ(pI, rI, !1), SI()
        }
        JI && (LJ.current = !0)
      })), (0, pI.useEffect)((() => {
        if (!tI) {
          for (const [II, JI] of Object.entries(sI.getPlayerCosmetics())) bJ(II, JI, !1);
          SI()
        }
      }), [tI]), (0, pI.useEffect)((() => () => {
        VJ()
      }), []);
      const jJ = sI.getOwnedCosmeticPacks(),
        oJ = (0, HJ.d)(sI.dailyDrop, jJ),
        fJ = (II, JI) => (0, HJ.e)(oJ, II, JI),
        sJ = (0, bI.usePurchasesAllowed)(),
        tJ = (0, pI.useMemo)((() => {
          const II = new Map;
          for (const JI of MI) "characters" !== JI && II.set(JI, iJ(JI, jJ, sJ, mJ));
          return II
        }), [MI, jJ, sJ, mJ]),
        SJ = sI.getPlayerRanks(),
        TJ = sI === wI.NULL_USER_CONTEXT ? "" : sI.getPlayerName(),
        dJ = null !== (JI = null !== (iI = RI.nameColour) && void 0 !== iI ? iI : sI.getPlayerCosmetics().nameColour) && void 0 !== JI ? JI : kI.e,
        aJ = (0, pI.useMemo)((() => ({
          name: TJ,
          ranks: SJ,
          nameColour: dJ
        })), [TJ, SJ, dJ]),
        OJ = Object.entries(XI.d).filter((II => {
          let [JI, iI] = II;
          const pI = CI.d[iI.cosmeticPack],
            rI = (0, FI.C)(iI.cosmetics, jJ) || (0, vI.I)(iI.cosmetics, jJ),
            mI = void 0 !== (0, vI.h)(JI);
          return !!(pI.clientSelectable || mI || rI) && !((pI.purchasable || mI) && !rI && !sJ)
        })),
        YJ = "piece" === (null === gJ || void 0 === gJ ? void 0 : gJ.kind) ? gJ : null,
        RJ = null !== YJ && RI[YJ.EI] === YJ.gI,
        QJ = null !== YJ && !RJ && DJ.current[YJ.EI] === YJ.gI,
        UJ = null === YJ ? null : function(II, JI, iI) {
          return IJ(II, JI, BI(II, iI))
        }(YJ.EI, YJ.gI, jJ),
        lJ = (RJ || QJ) && null !== UJ ? YJ : null,
        vJ = sJ && null !== gJ ? (0, vI.i)(gJ, jJ) : null;

      function zJ(II, JI) {
        let {
          EI: iI,
          gI: pI
        } = II;
        const rI = `${iI}_${(0,LI.h)(pI)[0]}_${JI}`;
        EJ((II => ({
          ...II,
          [zI(iI, pI)]: JI
        }))), MJ({
          kind: "piece",
          EI: iI,
          gI: rI
        }), ((II, JI) => (0, vI.A)(II, JI, jJ) || fJ(II, JI))(iI, rI) ? JJ((II => ({
          ...II,
          [iI]: rI
        }))) : (RI[iI] && WJ(iI), bJ(iI, rI, !0))
      }

      function BJ(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pI = JI === DJ.current[II],
          rI = RI[II] === JI,
          mI = (0, vI.A)(II, JI, jJ),
          EI = !mI && (0, HJ.e)(oJ, II, JI),
          gI = mI || EI,
          wI = gI || pI ? [] : function(II, JI, iI) {
            if ("cape" === II) {
              const {
                needsSuperRankPerks: II,
                rank: pI
              } = kI.j[JI];
              return [...II && !(0, eI.c)(iI) ? [eI.s.rank] : [], ...void 0 === pI || iI.includes(pI) ? [] : [pI]]
            }
            return "nameColour" !== II || (0, OI.pd)(iI, JI) ? [] : [eI.s.rank]
          }(II, JI, SJ),
          MI = 0 === wI.length;
        return (0, dI.jsx)(qJ, {
          locked: EI,
          children: (0, dI.jsxs)("div", {
            "data-pad-focusable": !0,
            className: uI()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: pI && !rI,
              TryingOnCharCustomPartWrapper: rI,
              DisabledCharCustomPartWrapper: !MI,
              CharCustomPartWrapperProfileEffect: "profileEffect" === II
            }),
            onClick: () => {
              if (!MI) return iI = {
                EI: II,
                gI: JI,
                missingRanks: wI,
                playerRanks: SJ,
                canBuy: sJ
              }, void TI.NotificationProvider.showCustomPopup({
                body: II => (0, dI.jsx)(UI, {
                  ...iI,
                  closePopup: II
                }),
                disableExitButton: !0
              });
              var iI;
              if (MJ({
                  kind: "piece",
                  EI: II,
                  gI: JI
                }), gI) JJ((iI => {
                if (iI[II] === JI) {
                  const JI = {
                    ...iI
                  };
                  return delete JI[II], JI
                }
                return {
                  ...iI,
                  [II]: JI
                }
              }));
              else {
                var pI;
                if (RI[II] && WJ(II), JI === DJ.current[II]) return;
                (nJ || null !== (pI = hJ.current) && void 0 !== pI && pI.isReady()) && bJ(II, JI, !0)
              }
            },
            children: ["profileEffect" === II && (0, dI.jsx)(NI.e, {
              profileEffect: JI,
              name: sI.getPlayerName(),
              cosmetics: sI.getPlayerCosmetics()
            }), "profileEffect" !== II && (0, dI.jsx)(WI.e, {
              EI: II,
              gI: JI
            }), gI && (0, dI.jsx)(VI.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), iI && (0, dI.jsx)(VI.d, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, JI)
      }

      function Ii() {
        return (0, dI.jsxs)(dI.Fragment, {
          children: [!1, (0, dI.jsx)(aI, {
            wornOutfit: (0, qI.k)(DJ.current),
            onApply: II => {
              GJ(II)
            }
          }), (0, dI.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: OJ.map((II => {
              let [JI, iI] = II;
              const {
                cosmetics: pI
              } = iI, rI = (0, XI.f)(iI), mI = (0, vI.B)(pI, jJ), EI = !mI && function(II, JI) {
                return Object.entries(JI).some((JI => {
                  let [iI, pI] = JI;
                  return (0, HJ.e)(II, iI, pI)
                }))
              }(oJ, pI), gI = mI || EI, wI = (0, qI.e)(rI, RI), MI = !wI && (0, qI.e)(pI, DJ.current);
              return (0, dI.jsx)(qJ, {
                locked: EI,
                children: (0, dI.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: uI()("CharacterPresetCard", {
                    CharacterPresetCardActive: MI,
                    CharacterPresetCardTryingOn: wI
                  }),
                  onClick: () => {
                    MJ({
                      kind: "characters",
                      setName: JI
                    }), gI && !(0, vI.I)(pI, jJ) ? function(II) {
                      (0, qI.e)(II, RI) ? JJ({}): JJ({
                        ...II
                      })
                    }(rI) : GJ(rI)
                  },
                  children: [(0, dI.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,AI.h)(JI)})`
                    }
                  }), gI && (0, dI.jsx)(VI.d, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, JI)
            }))
          }), OJ.map((II => {
            let [JI, {
              cosmetics: iI
            }] = II;
            return (0, vI.I)(iI, jJ) && (0, dI.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, vI.e)(iI).map((II => {
                let [JI, iI] = II;
                return BJ(JI, iI)
              }))
            }, JI)
          }))]
        })
      }

      function Ji(II) {
        return (0, dI.jsxs)(dI.Fragment, {
          children: [("cape" === II || "nameColour" === II) && !(0, eI.c)(SJ) && (0, dI.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, dI.jsx)(yI.h, {}), fI((0, yI.q)(Date.now()).unlockWithKey), sJ && (0, dI.jsx)(KI.p, {
              onClick: () => {
                QI()
              },
              children: fI("general:getItNow")
            })]
          }), "characters" === II && Ii(), "emote" === II && (0, dI.jsx)(wJ, {
            emotes: tJ.get("emote"),
            equippedEmoteIds: (0, vI.u)(DJ.current.emote, jJ, fJ),
            ownedPacks: jJ,
            onUpdateLoadout: II => {
              const JI = (0, HI.m)(II);
              var iI;
              DJ.current = {
                ...DJ.current,
                emote: JI
              }, sI.setPlayerCosmetics("emote", JI), SI(), iI = JI, AJ.current = iI, null !== NJ.current && clearTimeout(NJ.current), NJ.current = setTimeout(VJ, 350)
            },
            onEmoteSelected: II => {
              PJ(II), MJ({
                kind: "piece",
                EI: "emote",
                gI: II
              })
            },
            onEquipPreviewSkin: () => {
              ! function(II, JI) {
                for (const iI of xI.s)(0, XI.h)(iI) && II(iI, "skin" === iI ? "skin_preview" : `${iI}_none`, !1);
                JI()
              }(bJ, SI)
            }
          }), "characters" !== II && "emote" !== II && (JI = II, (0, dI.jsxs)(dI.Fragment, {
            children: [!1, (0, dI.jsx)("div", {
              className: uI()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === JI
              }),
              children: tJ.get(JI).map((II => {
                let {
                  gI: iI,
                  hasColours: pI
                } = II;
                return BJ(JI, iI, pI)
              }))
            })]
          }))]
        });
        var JI
      }
      return (0, dI.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, dI.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, dI.jsx)("div", {
            ref: ZJ,
            className: "CharCustomisPartSelectorWrapper",
            ...KJ,
            children: MI.map((II => {
              const JI = (0, xJ.d)(II, DJ.current);
              return (0, dI.jsxs)("section", {
                ref: cJ(II),
                className: uI()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !yJ(II)
                }),
                children: [(0, dI.jsxs)("h3", {
                  className: uI()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== JI
                  }),
                  children: [(0, dI.jsx)(VI.d, {
                    name: PI.K[II]
                  }), fI(PI.O[II]), null !== JI && (0, dI.jsx)(eJ, {
                    name: JI
                  })]
                }), yJ(II) && Ji(II)]
              }, II)
            }))
          }), (0, dI.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [nJ && (0, dI.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, dI.jsx)(GI.b, {
                cosmetics: {
                  ...DJ.current,
                  ...RI
                }
              })
            }), !nJ && (0, dI.jsx)(nI.CharacterPreview, {
              ref: hJ,
              forcedCosmetics: RI,
              ag: kJ.id,
              emotePlaySeq: kJ.seq,
              nametag: aJ,
              loadingOutfit: sI.getPlayerCosmetics(),
              onReady: () => {
                for (const II of xI.s) bJ(II, DJ.current[II], !1)
              },
              onDrawn: II => {
                var JI, iI;
                const pI = null === (JI = hJ.current) || void 0 === JI || null === (iI = JI.getDevTools()) || void 0 === iI ? void 0 : iI.canvas(),
                  rI = (II, JI) => 0 === Object.keys(pJ.current).length && JSON.stringify(sI.getPlayerCosmetics()) === II && FJ.current.seq === JI.seq && null === FJ.current.id,
                  gI = JSON.stringify(sI.getPlayerCosmetics()),
                  wI = FJ.current;
                if (!mI.k || !II || void 0 === pI || !rI(gI, wI)) return;
                const MI = (0, EI.f)(sI),
                  uI = hJ.current.hideNametag();
                (0, EI.e)(pI, MI, (() => rI(gI, wI))).catch((II => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", II)
                })).finally(uI)
              },
              onSetupFailed: () => {
                CJ(!0)
              }
            }), null !== lJ && (0, dI.jsx)(uJ, {
              EI: lJ.EI,
              gI: lJ.gI,
              colourGroup: UJ,
              onPickColour: II => {
                zJ(lJ, II)
              }
            }), null !== vJ && (0, dI.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, dI.jsx)(XJ, {
                get: vJ
              })
            })]
          })]
        })
      })
    }))
  },
  39341: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      h: () => EI
    });
    var pI = iI(2679),
      rI = iI(2066);
    const mI = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(II, JI) {
        II !== this.userContext && this.sendHeld(), this.userContext = II;
        for (const [pI, rI] of JI) this.pending.set(pI, rI);
        if (null !== this.timer) return;
        const iI = this.lastSentAt + 1100 - Date.now();
        iI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), iI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(II) {
        const JI = Array.from(this.pending, (II => {
          let [JI, iI] = II;
          return {
            EI: JI,
            gI: iI
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const iI = this.heldWaiters;
        this.heldWaiters = [];
        const pI = rI.e.updateCosmetics(II, JI).then((() => !0), (II => (console.error("Failed to update cosmetics", II), !1))),
          mI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([mI, pI]).then((II => {
          let [JI, iI] = II;
          return this.sendsInFlight--, JI && iI
        })), this.inFlight.then((II => {
          for (const JI of iI) JI(II)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((II => {
          this.heldWaiters.push(II)
        }))
      }
    };

    function EI() {
      return mI.whenSaved()
    }

    function gI(II, JI) {
      for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
      if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
      else
        for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
          EI: iI,
          gI: rI
        })
    }
  },
  45392: (II, JI, iI) => {
    iI.d(JI, {
      d: () => MI,
      h: () => wI,
      k: () => gI
    });
    var pI = iI(139);
    const rI = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let mI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      EI = rI;
    new Map, new Map, new Map;

    function gI(II) {
      var JI;
      return null !== (JI = (0, pI.b)(mI, II)) && void 0 !== JI ? JI : null
    }

    function wI(II) {
      var JI;
      return null !== (JI = (0, pI.b)(EI, II)) && void 0 !== JI ? JI : null
    }

    function MI(II, JI) {
      const iI = II[JI];
      return void 0 === iI || null === ("pet" === JI ? gI(iI) : wI(iI)) ? null : iI
    }
  },
  47006: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      h: () => EI
    });
    var pI = iI(139),
      rI = iI(45392);

    function mI(II, JI) {
      return "pet" === II || "aura" === II ? (0, rI.d)(JI, II) : null
    }

    function EI(II, JI) {
      var iI, mI, EI;
      return null !== (iI = null !== (mI = (0, pI.b)(II, JI)) && void 0 !== mI ? mI : null === (EI = (0, rI.h)(JI)) || void 0 === EI ? void 0 : EI.ownInFirstPerson) && void 0 !== iI && iI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);