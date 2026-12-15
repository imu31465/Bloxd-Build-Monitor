export const id = 284;
export const ids = [284];
export const modules = {
  54370: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      CharacterCustomisationUI: () => Uy
    });
    var kO = EO(58),
      LO = EO(3806),
      zO = EO(6024),
      nO = EO(5996),
      dO = EO(1284),
      BO = EO(1286),
      HO = EO(1230),
      QO = EO.n(HO),
      hO = EO(709),
      VO = EO(681),
      tO = EO(672),
      gO = EO(399),
      wO = EO(1358),
      bO = EO(3080),
      DO = EO(1877),
      UO = EO(4308),
      RO = EO(6697),
      KO = EO(4661),
      cO = EO(2498),
      FO = EO(1768),
      fO = EO(3990),
      GO = EO(21),
      ZO = EO(54379),
      vO = EO(1868),
      JO = EO(3074),
      pO = EO(4621),
      mO = EO(2998),
      jO = EO(1674);
    EO(38235), EO(38226), EO(4665);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    EO(4861);
    var sO = EO(2531),
      oO = EO(4687),
      iO = EO(4028),
      lO = EO(4376),
      TO = EO(1812),
      uO = EO(1986);
    class qO {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(OO) {
        null !== OO && OO !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = OO)
      }
      isFor(OO) {
        return null === this.accountId || this.accountId === OO
      }
      overlay(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return OO.map(((OO, EO) => {
          var kO, LO;
          return null !== (kO = null !== (LO = this.slots.get(EO)) && void 0 !== LO ? LO : yO.get(EO)) && void 0 !== kO ? kO : OO
        }))
      }
    }
    class xO extends lO.c {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new qO;
        super("saved outfits", (async yO => {
          const EO = OO.isFor(yO.whamm),
            kO = new Map(OO.slots),
            LO = await TO.d.getSavedOutfits(yO);
          return EO ? OO.overlay(LO, kO) : LO
        })), this.unsaved = OO, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(OO, yO) {
        var EO, kO;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(OO)) || this.unsaved.before.set(OO, null !== (EO = null === (kO = this.getState().data) || void 0 === kO ? void 0 : kO[OO]) && void 0 !== EO ? EO : {});
        this.unsaved.slots.set(OO, yO), this.update((EO => EO.map(((EO, kO) => kO === OO ? yO : EO)))), this.sending || this.sendUnsaved()
      }
      clear(OO) {
        this.save(OO, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let OO = !1;
        for (; this.unsaved.slots.size > 0;) {
          const EO = new Map(this.unsaved.slots);
          let kO = this.getState().accountId;
          try {
            const OO = await BO.userContextManager.getCurrentUserContext();
            if (kO = OO.whamm, this.unsaved.moveTo(OO.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: yO,
              data: LO
            } = this.getState();
            let zO = LO;
            yO === OO.whamm && null !== zO || (zO = this.unsaved.overlay(await TO.d.getSavedOutfits(OO)), this.refresh()), await TO.d.setSavedOutfits(OO, zO), this.unsaved.isFor(OO.whamm) && zO.forEach(((OO, yO) => {
              const kO = this.unsaved.slots.get(yO);
              void 0 === kO || kO === EO.get(yO) ? this.unsaved.before.delete(yO) : this.unsaved.before.set(yO, OO)
            }))
          } catch (yO) {
            if (console.error("Failed to save outfits", yO), this.getState().accountId === kO && [...this.unsaved.slots].every((OO => {
                let [yO, kO] = OO;
                return EO.get(yO) === kO
              }))) {
              const yO = [...EO.values()].every(RO.k);
              uO.k.showMessage({
                translationKey: yO ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const kO = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((OO => OO.map(((OO, yO) => {
                var EO;
                return null !== (EO = kO.get(yO)) && void 0 !== EO ? EO : OO
              })))), OO = !0
            }
          }
          for (const [OO, yO] of EO) this.unsaved.slots.get(OO) === yO && this.unsaved.slots.delete(OO)
        }
        this.sending = !1, OO && this.refresh()
      }
    }
    const NO = new xO;
    var IO = EO(1631),
      YO = EO(1265);

    function XO(OO) {
      let {
        wornOutfit: yO,
        onApply: EO
      } = OO;
      const {
        t: LO
      } = (0, wO.B)(), {
        accountId: zO,
        data: nO
      } = (0, lO.g)(NO, !1), {
        userContext: BO
      } = (0, dO.d)();

      function HO(OO) {
        var EO;
        (0, RO.d)(null !== (EO = NO.getState().data) && void 0 !== EO ? EO : [], yO, OO) ? uO.k.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): NO.save(OO, yO)
      }
      return (0, kO.useEffect)((() => {
        NO.ensureLoaded()
      }), []), null === nO || zO !== BO.whamm ? null : (0, YO.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, YO.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: LO("homePage:myOutfits")
        }), (0, YO.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: nO.map(((OO, kO) => {
            const nO = (0, RO.k)(OO);
            return (0, YO.jsxs)("div", {
              className: QO()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !nO
              }),
              children: [(0, YO.jsxs)("div", {
                ...(0, FO.gb)(),
                role: nO ? "button" : "link",
                "data-pad-focusable": !0,
                className: QO()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: nO,
                  CharacterPresetCardActive: !nO && (0, RO.g)(OO, yO)
                }),
                onClick: () => {
                  nO ? HO(kO) : EO(OO)
                },
                children: [nO && (0, YO.jsxs)(YO.Fragment, {
                  children: [(0, YO.jsx)(jO.c, {
                    name: "plus"
                  }), LO("homePage:saveOutfit")]
                }), !nO && (0, YO.jsxs)(YO.Fragment, {
                  children: [(0, YO.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, YO.jsx)(iO.d, {
                      cosmetics: OO
                    })
                  }), (0, YO.jsx)(FO.X, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, RO.g)(yO, OO) || HO(kO)
                    },
                    children: LO("general:save")
                  })]
                })]
              }), !nO && (0, YO.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": LO("general:delete"),
                title: LO("general:delete"),
                onClick: () => {
                  !async function(OO, yO) {
                    const EO = await IO.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: kO,
                        data: LO
                      } = NO.getState();
                    !0 === EO && kO === zO && null !== LO && (0, RO.h)(LO[OO], yO) && NO.clear(OO)
                  }(kO, OO)
                },
                children: (0, YO.jsx)(jO.c, {
                  name: "trash-can"
                })
              })]
            }, kO)
          }))
        })]
      })
    }
    var aO = EO(404),
      CO = EO(1637),
      PO = EO(2992);

    function rO() {
      (0, PO.r)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function WO(OO) {
      let {
        nk: yO,
        dk: EO,
        missingRanks: kO,
        playerRanks: LO,
        canBuy: zO,
        closePopup: nO
      } = OO;
      const {
        t: dO
      } = (0, wO.B)(), BO = (0, fO.s)(Date.now()), HO = tO.q.find((OO => LO.includes(OO.rank))), QO = dO((void 0 === HO ? BO : (0, fO.o)(HO.id)).nameKey), {
        title: hO,
        subtitle: gO,
        textOpts: bO,
        soldRankUnlocks: DO
      } = function(OO, yO, EO, kO) {
        const LO = OO.find((OO => !(0, tO.j)(tO.q, OO)));
        if (void 0 === LO) return {
          title: EO.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === LO) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: kO
            }
          },
          soldRankUnlocks: !1
        };
        const zO = {
          rank: VO.k[LO].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: yO.some(VO.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: zO,
            subtitle: {
              ...zO,
              tierRank: kO
            }
          },
          soldRankUnlocks: !1
        }
      }(kO, LO, BO, QO), UO = zO && DO;
      return (0, YO.jsx)(CO.g, {
        className: "RankLockedCosmeticPopup",
        title: hO,
        subtitle: gO,
        textOpts: bO,
        confirm: UO ? {
          text: "general:getItNow",
          onClick: () => {
            nO(), rO()
          }
        } : {
          text: "general:ok",
          onClick: nO
        },
        cancel: UO ? {
          text: "general:cancel",
          onClick: nO
        } : void 0,
        children: (0, YO.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, YO.jsx)(oO.d, {
            nk: yO,
            dk: EO
          })
        })
      })
    }
    var AO = EO(38308),
      eO = EO(4288);

    function SO(OO, yO) {
      const EO = (0, bO.j)(OO, yO);
      return void 0 === (null === EO || void 0 === EO ? void 0 : EO.colourGroup) ? null : `${EO.cosmeticPack}_${OO}_${EO.colourGroup}`
    }

    function MO(OO, yO) {
      const EO = new Set,
        kO = new Set,
        LO = new Set;
      for (const zO of Object.keys(bO.e[OO])) {
        const nO = SO(OO, zO);
        null !== nO && ((0, eO.w)(OO, zO, yO) ? (kO.add(nO), (0, eO.C)((0, bO.j)(OO, zO).cosmeticPack, yO) || LO.add(nO)) : EO.add(nO))
      }
      for (const zO of EO) kO.has(zO) && LO.add(zO);
      return LO
    }

    function Oy(OO, yO, EO) {
      var kO;
      const LO = (0, bO.j)(OO, yO);
      if (void 0 === (null === LO || void 0 === LO ? void 0 : LO.colourGroup)) return null;
      const zO = null === (kO = vO.b[LO.cosmeticPack].colourGroups) || void 0 === kO ? void 0 : kO[LO.colourGroup];
      return !0 !== (null === zO || void 0 === zO ? void 0 : zO.showSwatchSelector) || EO.has(SO(OO, yO)) ? null : zO
    }

    function yy(OO, yO, EO, kO) {
      return !(0, eO.w)(OO, yO, EO) || kO && null !== (0, eO.p)(OO, yO, EO)
    }

    function Ey(OO, yO, EO, kO) {
      const LO = MO(OO, yO),
        zO = [],
        nO = Object.keys(bO.e[OO]).sort(((yO, EO) => {
          var kO, LO, zO, nO;
          return (null !== (kO = null === (LO = (0, bO.j)(OO, yO)) || void 0 === LO ? void 0 : LO.clientIdx) && void 0 !== kO ? kO : 0) - (null !== (zO = null === (nO = (0, bO.j)(OO, EO)) || void 0 === nO ? void 0 : nO.clientIdx) && void 0 !== zO ? zO : 0)
        }));
      for (const BO of nO) {
        var dO;
        if (!yy(OO, BO, yO, EO)) continue;
        const nO = Oy(OO, BO, LO),
          HO = (0, bO.h)(BO);
        if (null === nO || !HO) {
          zO.push({
            dk: BO,
            hasColours: !1
          });
          continue
        }
        const QO = (0, vO.h)(nO.colours),
          hO = null !== (dO = kO[SO(OO, BO)]) && void 0 !== dO ? dO : QO;
        (null === (0, bO.j)(OO, `${OO}_${HO[0]}_${hO}`) ? QO : hO).toString() === HO[1].toString() && zO.push({
          dk: BO,
          hasColours: !0
        })
      }
      return zO
    }
    const ky = CSS.supports("content-visibility", "auto");

    function Ly(OO, yO, EO) {
      const LO = (0, kO.useRef)(null),
        zO = (0, kO.useRef)(new Map),
        nO = (0, kO.useRef)(null),
        dO = (0, kO.useRef)(null),
        [BO, HO] = (0, kO.useState)(new Set);

      function QO() {
        null !== dO.current && (cancelAnimationFrame(dO.current), dO.current = null)
      }

      function hO(OO, yO, EO) {
        if (0 === EO) return void(dO.current = null);
        const kO = LO.current,
          zO = kO.scrollTop;
        kO.scrollTop += OO.getBoundingClientRect().top - kO.getBoundingClientRect().top;
        const nO = kO.scrollTop === zO ? yO + 1 : 0;
        dO.current = nO > 2 ? null : requestAnimationFrame((() => {
          hO(OO, nO, EO - 1)
        }))
      }
      return (0, kO.useEffect)((() => {
        if (ky) return;
        const OO = new Map;
        for (const [EO, kO] of zO.current) OO.set(kO, EO);
        const yO = new IntersectionObserver((yO => {
          const EO = yO.filter((OO => OO.isIntersecting));
          EO.length > 0 && HO((yO => {
            const kO = new Set(yO);
            for (const LO of EO) kO.add(OO.get(LO.target));
            return kO
          }))
        }), {
          root: LO.current,
          rootMargin: "100% 0px"
        });
        for (const EO of OO.keys()) yO.observe(EO);
        return () => {
          yO.disconnect()
        }
      }), [OO]), (0, kO.useLayoutEffect)((() => {
        var kO;
        const LO = 0 === yO.seq ? OO[0] : OO.includes(yO.tab) ? yO.tab : null !== (kO = nO.current) && void 0 !== kO ? kO : OO[0];
        nO.current = LO, EO(LO);
        const dO = zO.current.get(yO.tab);
        return 0 !== yO.seq && dO && hO(dO, 0, 30), QO
      }), [yO]), {
        listRef: LO,
        listProps: {
          onScroll: function() {
            if (null !== dO.current) return;
            const yO = LO.current,
              kO = yO.getBoundingClientRect().top,
              BO = yO.scrollTop + yO.clientHeight >= yO.scrollHeight - 2;
            let HO = OO[0];
            for (const EO of OO) {
              const OO = zO.current.get(EO);
              OO && (BO || OO.getBoundingClientRect().top <= kO + 48) && (HO = EO)
            }
            HO !== nO.current && (nO.current = HO, EO(HO))
          },
          onWheel: QO,
          onTouchStart: QO,
          onPointerDown: QO,
          onKeyDown: QO
        },
        isSectionDrawn: OO => ky || BO.has(OO),
        sectionRef: OO => yO => {
          yO ? zO.current.set(OO, yO) : zO.current.delete(OO)
        }
      }
    }
    var zy = EO(3088),
      ny = EO(4684),
      dy = EO(1643);

    function By(OO) {
      let {
        emotes: yO,
        equippedEmoteIds: EO,
        ownedPacks: kO,
        onUpdateLoadout: LO,
        onEmoteSelected: zO,
        onEquipPreviewSkin: nO
      } = OO;
      const {
        t: dO
      } = (0, wO.B)(), BO = new Set(EO), HO = EO.length >= hO.k;
      return (0, YO.jsxs)(YO.Fragment, {
        children: [!1, (0, YO.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, YO.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: dO("emotes:equippedCount", {
              count: EO.length,
              max: hO.k
            })
          }), (0, YO.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: dO("emotes:loadoutHint")
          })]
        }), (0, YO.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: yO.map((OO => {
            var yO, nO;
            let {
              dk: hO
            } = OO;
            const VO = hO,
              tO = EO.indexOf(VO),
              gO = -1 !== tO,
              wO = (0, eO.w)("emote", VO, kO),
              bO = wO || !gO && HO;
            return (0, YO.jsxs)("div", {
              className: QO()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: gO
              }),
              onClick: () => {
                zO(VO)
              },
              children: [(0, YO.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, YO.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,ny.f)("emote",VO)})`
                  },
                  "aria-hidden": !0
                }), (0, YO.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (yO = null === (nO = (0, zy.i)(VO)) || void 0 === nO ? void 0 : nO.displayName) && void 0 !== yO ? yO : VO
                })]
              }), (0, YO.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [gO && (0, YO.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: tO + 1
                }), wO && (0, YO.jsx)(jO.c, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, YO.jsx)(dy.g, {
                  tooltipInner: (0, YO.jsx)(YO.Fragment, {
                    children: dO(gO ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, YO.jsx)("div", {
                    className: QO()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: bO,
                      EmoteCustomPartToggleEquipped: gO
                    }),
                    onClick: OO => {
                      OO.stopPropagation(), bO || function(OO) {
                        BO.has(OO) ? LO(EO.filter((yO => yO !== OO))) : HO || LO([...EO, OO])
                      }(VO)
                    },
                    children: (0, YO.jsx)(jO.c, {
                      name: gO ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, VO)
          }))
        })]
      })
    }
    var Hy = EO(1431);

    function Qy(OO) {
      var yO;
      let {
        nk: EO,
        dk: kO,
        colourGroup: LO,
        onPickColour: zO
      } = OO;
      const nO = null === (yO = (0, bO.h)(kO)) || void 0 === yO ? void 0 : yO[1].toString(),
        dO = LO.colours.map(((OO, yO) => ({
          colour: OO,
          index: yO
        }))).sort(((OO, yO) => OO.colour.order - yO.colour.order));
      return (0, YO.jsxs)(Hy.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, YO.jsx)(jO.c, {
          className: "CharCustomisationPiecePanelIcon",
          name: gO.C[EO]
        }), (0, YO.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: dO.map((OO => {
            let {
              colour: yO,
              index: EO
            } = OO;
            return (0, YO.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${EO+1}`,
              className: QO()("CosmeticColorOption", {
                CosmeticColorOptionSelected: nO === EO.toString()
              }),
              style: {
                backgroundColor: `rgb(${yO.rbg.join(",")})`
              },
              onClick: () => {
                zO(EO)
              }
            }, yO.rbg.join())
          }))
        })]
      })
    }
    var hy = EO(4579),
      Vy = EO(3871);
    const ty = {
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

    function gy(OO) {
      let {
        get: {
          kind: yO,
          pack: EO
        }
      } = OO;
      const {
        t: kO
      } = (0, wO.B)();
      return (0, YO.jsxs)(FO.L, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, hy.d)(EO, "triedOnGet")
        },
        children: [(0, YO.jsx)(jO.c, {
          name: "store"
        }), "characters" === yO ? kO("homePage:getPack", {
          name: (0, Vy.f)(EO)
        }) : kO(ty[yO])]
      })
    }
    var wy = EO(4296);

    function by(OO) {
      let {
        locked: yO,
        children: EO
      } = OO;
      return yO ? (0, YO.jsx)(Dy, {
        children: EO
      }) : EO
    }

    function Dy(OO) {
      var yO;
      let {
        children: EO
      } = OO;
      const {
        t: kO
      } = (0, wO.B)(), {
        userContext: LO
      } = (0, dO.d)(), zO = null !== (yO = LO.dailyDrop) && void 0 !== yO && yO.hidden ? kO("dailyDrop:lockedFromHidden") : kO("dailyDrop:lockedFrom");
      return (0, YO.jsx)(dy.g, {
        tooltipInner: (0, YO.jsx)(YO.Fragment, {
          children: zO
        }),
        children: EO
      })
    }
    const Uy = (0, kO.memo)((function(OO) {
      var yO, EO;
      let {
        sections: HO,
        jump: lO,
        onSectionShown: TO
      } = OO;
      const {
        t: uO
      } = (0, wO.B)(), {
        userContext: qO,
        isUserContextUpdating: xO
      } = (0, dO.d)(), NO = (0, LO.d)(), {
        gameState: CO
      } = (0, GO.r)(["gameState"]), [PO, yy] = (0, kO.useState)({}), ky = (0, kO.useRef)(PO);
      ky.current = PO;
      const [zy, ny] = (0, kO.useState)({}), [dy, Hy] = (0, kO.useState)(null), {
        previewEmote: hy,
        triggerEmote: Vy
      } = (0, KO.h)(), ty = (0, kO.useRef)(hO.q.reduce(((OO, yO) => (OO[yO] = (0, UO.e)(yO), OO)), {})), Dy = (0, kO.useRef)(!1), Uy = (0, kO.useRef)(null), {
        listRef: Ry,
        listProps: Ky,
        isSectionDrawn: cy,
        sectionRef: Fy
      } = Ly(HO, lO, TO), [fy, Gy] = (0, kO.useState)(!1), Zy = (0, kO.useRef)(hy);
      Zy.current = hy;
      const vy = (0, kO.useRef)(null),
        Jy = (0, kO.useRef)(null);

      function py() {
        null !== vy.current && (clearTimeout(vy.current), vy.current = null);
        const OO = Jy.current;
        null !== OO && (Jy.current = null, (0, AO.b)(qO, [
          ["emote", OO]
        ]))
      }

      function my(OO, yO, EO) {
        var kO;
        ty.current = {
          ...ty.current,
          [OO]: yO
        }, NO(), EO && (0, AO.b)(qO, [
          [OO, yO]
        ]);
        const LO = (0, bO.h)(yO),
          zO = SO(OO, yO);
        LO && null !== zO && ny((OO => ({
          ...OO,
          [zO]: parseInt(LO[1])
        }))), null !== (kO = Uy.current) && void 0 !== kO && kO.isReady() && Uy.current.updateCosmetic(OO, yO)
      }

      function jy(OO) {
        yy((yO => {
          const EO = {
            ...yO
          };
          return delete EO[OO], EO
        }))
      }

      function sy(OO) {
        Object.keys(PO).length > 0 && yy({});
        const yO = (0, eO.o)(OO, ty.current, oy, ly);
        for (const [EO, kO] of yO) my(EO, kO, !1);
        yO.length > 0 && (0, AO.b)(qO, yO)
      }(0, cO.c)("cosmeticsUpdated", (OO => {
        let yO = !1;
        for (const {
            local: EO,
            nk: kO,
            dk: LO
          }
          of OO) {
          if (!EO) return;
          yO = !0, Dy.current || my(kO, LO, !1), NO()
        }
        yO && (Dy.current = !0)
      })), (0, kO.useEffect)((() => {
        if (!xO) {
          for (const [OO, yO] of Object.entries(qO.getPlayerCosmetics())) my(OO, yO, !1);
          NO()
        }
      }), [xO]), (0, kO.useEffect)((() => () => {
        py()
      }), []);
      const oy = qO.getOwnedCosmeticPacks(),
        iy = (0, wy.d)(qO.dailyDrop, oy),
        ly = (OO, yO) => (0, wy.h)(iy, OO, yO),
        Ty = (0, sO.usePurchasesAllowed)(),
        uy = (0, kO.useMemo)((() => {
          const OO = new Map;
          for (const yO of HO) "characters" !== yO && OO.set(yO, Ey(yO, oy, Ty, zy));
          return OO
        }), [HO, oy, Ty, zy]),
        qy = qO.getPlayerRanks(),
        xy = qO === BO.NULL_USER_CONTEXT ? "" : qO.getPlayerName(),
        Ny = null !== (yO = null !== (EO = PO.nameColour) && void 0 !== EO ? EO : qO.getPlayerCosmetics().nameColour) && void 0 !== yO ? yO : VO.e,
        Iy = (0, kO.useMemo)((() => ({
          name: xy,
          ranks: qy,
          nameColour: Ny
        })), [xy, qy, Ny]),
        Yy = Object.entries(DO.b).filter((OO => {
          let [yO, EO] = OO;
          const kO = vO.b[EO.cosmeticPack],
            LO = (0, JO.y)(EO.cosmetics, oy) || (0, eO.G)(EO.cosmetics, oy),
            zO = void 0 !== (0, eO.f)(yO);
          return !!(kO.clientSelectable || zO || LO) && !((kO.purchasable || zO) && !LO && !Ty)
        })),
        Xy = "piece" === (null === dy || void 0 === dy ? void 0 : dy.kind) ? dy : null,
        ay = null !== Xy && PO[Xy.nk] === Xy.dk,
        Cy = null !== Xy && !ay && ty.current[Xy.nk] === Xy.dk,
        Py = null === Xy ? null : function(OO, yO, EO) {
          return Oy(OO, yO, MO(OO, EO))
        }(Xy.nk, Xy.dk, oy),
        ry = (ay || Cy) && null !== Py ? Xy : null,
        Wy = Ty && null !== dy ? (0, eO.j)(dy, oy) : null;

      function Ay(OO, yO) {
        let {
          nk: EO,
          dk: kO
        } = OO;
        const LO = `${EO}_${(0,bO.h)(kO)[0]}_${yO}`;
        ny((OO => ({
          ...OO,
          [SO(EO, kO)]: yO
        }))), Hy({
          kind: "piece",
          nk: EO,
          dk: LO
        }), ((OO, yO) => (0, eO.w)(OO, yO, oy) || ly(OO, yO))(EO, LO) ? yy((OO => ({
          ...OO,
          [EO]: LO
        }))) : (PO[EO] && jy(EO), my(EO, LO, !0))
      }

      function ey(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kO = yO === ty.current[OO],
          LO = PO[OO] === yO,
          zO = (0, eO.w)(OO, yO, oy),
          nO = !zO && (0, wy.h)(iy, OO, yO),
          dO = zO || nO,
          BO = dO || kO ? [] : function(OO, yO, EO) {
            if ("cape" === OO) {
              const {
                needsSuperRankPerks: OO,
                rank: kO
              } = VO.i[yO];
              return [...OO && !(0, tO.d)(EO) ? [tO.u.rank] : [], ...void 0 === kO || EO.includes(kO) ? [] : [kO]]
            }
            return "nameColour" !== OO || (0, aO.Xc)(EO, yO) ? [] : [tO.u.rank]
          }(OO, yO, qy),
          HO = 0 === BO.length;
        return (0, YO.jsx)(by, {
          locked: nO,
          children: (0, YO.jsxs)("div", {
            "data-pad-focusable": !0,
            className: QO()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: kO && !LO,
              TryingOnCharCustomPartWrapper: LO,
              DisabledCharCustomPartWrapper: !HO,
              CharCustomPartWrapperProfileEffect: "profileEffect" === OO
            }),
            onClick: () => {
              if (!HO) return EO = {
                nk: OO,
                dk: yO,
                missingRanks: BO,
                playerRanks: qy,
                canBuy: Ty
              }, void IO.NotificationProvider.showCustomPopup({
                body: OO => (0, YO.jsx)(WO, {
                  ...EO,
                  closePopup: OO
                }),
                disableExitButton: !0
              });
              var EO;
              if (Hy({
                  kind: "piece",
                  nk: OO,
                  dk: yO
                }), dO) yy((EO => {
                if (EO[OO] === yO) {
                  const yO = {
                    ...EO
                  };
                  return delete yO[OO], yO
                }
                return {
                  ...EO,
                  [OO]: yO
                }
              }));
              else {
                var kO;
                if (PO[OO] && jy(OO), yO === ty.current[OO]) return;
                (fy || null !== (kO = Uy.current) && void 0 !== kO && kO.isReady()) && my(OO, yO, !0)
              }
            },
            children: ["profileEffect" === OO && (0, YO.jsx)(pO.c, {
              profileEffect: yO,
              name: qO.getPlayerName(),
              cosmetics: qO.getPlayerCosmetics()
            }), "profileEffect" !== OO && (0, YO.jsx)(oO.d, {
              nk: OO,
              dk: yO
            }), dO && (0, YO.jsx)(jO.c, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), EO && (0, YO.jsx)(jO.c, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, yO)
      }

      function Sy() {
        return (0, YO.jsxs)(YO.Fragment, {
          children: [!1, (0, YO.jsx)(XO, {
            wornOutfit: (0, RO.n)(ty.current),
            onApply: OO => {
              sy(OO)
            }
          }), (0, YO.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: Yy.map((OO => {
              let [yO, EO] = OO;
              const {
                cosmetics: kO
              } = EO, LO = (0, DO.e)(EO), zO = (0, eO.z)(kO, oy), nO = !zO && function(OO, yO) {
                return Object.entries(yO).some((yO => {
                  let [EO, kO] = yO;
                  return (0, wy.h)(OO, EO, kO)
                }))
              }(iy, kO), dO = zO || nO, BO = (0, RO.g)(LO, PO), HO = !BO && (0, RO.g)(kO, ty.current);
              return (0, YO.jsx)(by, {
                locked: nO,
                children: (0, YO.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: QO()("CharacterPresetCard", {
                    CharacterPresetCardActive: HO,
                    CharacterPresetCardTryingOn: BO
                  }),
                  onClick: () => {
                    Hy({
                      kind: "characters",
                      setName: yO
                    }), dO && !(0, eO.G)(kO, oy) ? function(OO) {
                      (0, RO.g)(OO, PO) ? yy({}): yy({
                        ...OO
                      })
                    }(LO) : sy(LO)
                  },
                  children: [(0, YO.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,mO.j)(yO)})`
                    }
                  }), dO && (0, YO.jsx)(jO.c, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, yO)
            }))
          }), Yy.map((OO => {
            let [yO, {
              cosmetics: EO
            }] = OO;
            return (0, eO.G)(EO, oy) && (0, YO.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, eO.d)(EO).map((OO => {
                let [yO, EO] = OO;
                return ey(yO, EO)
              }))
            }, yO)
          }))]
        })
      }

      function My(OO) {
        return (0, YO.jsxs)(YO.Fragment, {
          children: [("cape" === OO || "nameColour" === OO) && !(0, tO.d)(qy) && (0, YO.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, YO.jsx)(fO.h, {}), uO((0, fO.s)(Date.now()).unlockWithKey), Ty && (0, YO.jsx)(FO.j, {
              onClick: () => {
                rO()
              },
              children: uO("general:getItNow")
            })]
          }), "characters" === OO && Sy(), "emote" === OO && (0, YO.jsx)(By, {
            emotes: uy.get("emote"),
            equippedEmoteIds: (0, eO.t)(ty.current.emote, oy, ly),
            ownedPacks: oy,
            onUpdateLoadout: OO => {
              const yO = (0, UO.l)(OO);
              var EO;
              ty.current = {
                ...ty.current,
                emote: yO
              }, qO.setPlayerCosmetics("emote", yO), NO(), EO = yO, Jy.current = EO, null !== vy.current && clearTimeout(vy.current), vy.current = setTimeout(py, 350)
            },
            onEmoteSelected: OO => {
              Vy(OO), Hy({
                kind: "piece",
                nk: "emote",
                dk: OO
              })
            },
            onEquipPreviewSkin: () => {
              ! function(OO, yO) {
                for (const EO of hO.q)(0, DO.f)(EO) && OO(EO, "skin" === EO ? "skin_preview" : `${EO}_none`, !1);
                yO()
              }(my, NO)
            }
          }), "characters" !== OO && "emote" !== OO && (yO = OO, (0, YO.jsxs)(YO.Fragment, {
            children: [!1, (0, YO.jsx)("div", {
              className: QO()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === yO
              }),
              children: uy.get(yO).map((OO => {
                let {
                  dk: EO,
                  hasColours: kO
                } = OO;
                return ey(yO, EO, kO)
              }))
            })]
          }))]
        });
        var yO
      }
      return (0, YO.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, YO.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, YO.jsx)("div", {
            ref: Ry,
            className: "CharCustomisPartSelectorWrapper",
            ...Ky,
            children: HO.map((OO => (0, YO.jsxs)("section", {
              ref: Fy(OO),
              className: QO()("CharCustomisationSection", {
                CharCustomisationSectionPending: !cy(OO)
              }),
              children: [(0, YO.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, YO.jsx)(jO.c, {
                  name: gO.C[OO]
                }), uO(gO.F[OO])]
              }), cy(OO) && My(OO)]
            }, OO)))
          }), (0, YO.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [fy && (0, YO.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, YO.jsx)(iO.d, {
                cosmetics: {
                  ...ty.current,
                  ...PO
                }
              })
            }), !fy && (0, YO.jsx)(ZO.CharacterPreview, {
              ref: Uy,
              forcedCosmetics: PO,
              Fd: hy.id,
              emotePlaySeq: hy.seq,
              nametag: Iy,
              onReady: () => {
                for (const OO of hO.q) my(OO, ty.current[OO], !1)
              },
              onDrawn: OO => {
                var yO, EO;
                const kO = null === (yO = Uy.current) || void 0 === yO || null === (EO = yO.getDevTools()) || void 0 === EO ? void 0 : EO.canvas(),
                  LO = (OO, yO) => 0 === Object.keys(ky.current).length && JSON.stringify(qO.getPlayerCosmetics()) === OO && Zy.current.seq === yO.seq && null === Zy.current.id,
                  dO = JSON.stringify(qO.getPlayerCosmetics()),
                  BO = Zy.current;
                if (!zO.k || !OO || void 0 === kO || !LO(dO, BO)) return;
                const HO = (0, nO.c)(qO),
                  QO = Uy.current.hideNametag();
                (0, nO.b)(kO, HO, (() => LO(dO, BO))).catch((OO => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", OO)
                })).finally(QO)
              },
              onSetupFailed: () => {
                Gy(!0)
              }
            }), null !== ry && (0, YO.jsx)(Qy, {
              nk: ry.nk,
              dk: ry.dk,
              colourGroup: Py,
              onPickColour: OO => {
                Ay(ry, OO)
              }
            }), null !== Wy && (0, YO.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, YO.jsx)(gy, {
                get: Wy
              })
            })]
          })]
        })
      })
    }))
  },
  38308: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(2436),
      LO = EO(1812);
    const zO = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(OO, yO) {
        OO !== this.userContext && this.sendHeld(), this.userContext = OO;
        for (const [kO, LO] of yO) this.pending.set(kO, LO);
        if (null !== this.timer) return;
        const EO = this.lastSentAt + 1100 - Date.now();
        EO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), EO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(OO) {
        const yO = Array.from(this.pending, (OO => {
          let [yO, EO] = OO;
          return {
            nk: yO,
            dk: EO
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), LO.d.updateCosmetics(OO, yO).catch((OO => {
          console.error("Failed to update cosmetics", OO)
        }))
      }
    };

    function nO(OO, yO) {
      for (const [EO, kO] of yO) OO.setPlayerCosmetics(EO, kO);
      if (null === kO.gameBridge.latest("connectedGame").websocketUrl) zO.save(OO, yO);
      else
        for (const [EO, LO] of yO) kO.gameBridge.send("updateMyCosmetic", {
          nk: EO,
          dk: LO
        })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);