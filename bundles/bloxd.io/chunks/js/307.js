export const id = 307;
export const ids = [307];
export const modules = {
  55430: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      CharacterCustomisationUI: () => ZD
    });
    var TO = MO(63),
      SO = MO(3928),
      HO = MO(6451),
      IO = MO(6404),
      uO = MO(1410),
      kO = MO(1415),
      aO = MO(1348),
      QO = MO.n(aO),
      LO = MO(706),
      gO = MO(654),
      zO = MO(647),
      EO = MO(383),
      PO = MO(1489),
      xO = MO(3269),
      XO = MO(2048),
      pO = MO(4513),
      wO = MO(7195),
      CO = MO(4887),
      ZO = MO(2654),
      KO = MO(1940),
      UO = MO(4129),
      sO = MO(13),
      AO = MO(55434),
      RO = MO(2042),
      jO = MO(3260),
      eO = MO(4840),
      yO = MO(3208),
      iO = MO(1844);
    MO(4811), MO(39046), MO(4893);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    MO(5107);
    var YO = MO(2685),
      WO = MO(4928),
      fO = MO(4189),
      NO = MO(4575),
      lO = MO(1989),
      dO = MO(2160);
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
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return OO.map(((OO, MO) => {
          var TO, SO;
          return null !== (TO = null !== (SO = this.slots.get(MO)) && void 0 !== SO ? SO : DO.get(MO)) && void 0 !== TO ? TO : OO
        }))
      }
    }
    class hO extends NO.c {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new qO;
        super("saved outfits", (async DO => {
          const MO = OO.isFor(DO.whamm),
            TO = new Map(OO.slots),
            SO = await lO.d.getSavedOutfits(DO);
          return MO ? OO.overlay(SO, TO) : SO
        })), this.unsaved = OO, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(OO, DO) {
        var MO, TO;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(OO)) || this.unsaved.before.set(OO, null !== (MO = null === (TO = this.getState().data) || void 0 === TO ? void 0 : TO[OO]) && void 0 !== MO ? MO : {});
        this.unsaved.slots.set(OO, DO), this.update((MO => MO.map(((MO, TO) => TO === OO ? DO : MO)))), this.sending || this.sendUnsaved()
      }
      clear(OO) {
        this.save(OO, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let OO = !1;
        for (; this.unsaved.slots.size > 0;) {
          const MO = new Map(this.unsaved.slots);
          let TO = this.getState().accountId;
          try {
            const OO = await kO.userContextManager.getCurrentUserContext();
            if (TO = OO.whamm, this.unsaved.moveTo(OO.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: DO,
              data: SO
            } = this.getState();
            let HO = SO;
            DO === OO.whamm && null !== HO || (HO = this.unsaved.overlay(await lO.d.getSavedOutfits(OO)), this.refresh()), await lO.d.setSavedOutfits(OO, HO), this.unsaved.isFor(OO.whamm) && HO.forEach(((OO, DO) => {
              const TO = this.unsaved.slots.get(DO);
              void 0 === TO || TO === MO.get(DO) ? this.unsaved.before.delete(DO) : this.unsaved.before.set(DO, OO)
            }))
          } catch (DO) {
            if (console.error("Failed to save outfits", DO), this.getState().accountId === TO && [...this.unsaved.slots].every((OO => {
                let [DO, TO] = OO;
                return MO.get(DO) === TO
              }))) {
              const DO = [...MO.values()].every(wO.h);
              dO.g.showMessage({
                translationKey: DO ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const TO = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((OO => OO.map(((OO, DO) => {
                var MO;
                return null !== (MO = TO.get(DO)) && void 0 !== MO ? MO : OO
              })))), OO = !0
            }
          }
          for (const [OO, DO] of MO) this.unsaved.slots.get(OO) === DO && this.unsaved.slots.delete(OO)
        }
        this.sending = !1, OO && this.refresh()
      }
    }
    const rO = new hO;
    var cO = MO(1804),
      JO = MO(1386);

    function BO(OO) {
      let {
        wornOutfit: DO,
        onApply: MO
      } = OO;
      const {
        t: SO
      } = (0, PO.E)(), {
        accountId: HO,
        data: IO
      } = (0, NO.f)(rO, !1), {
        userContext: kO
      } = (0, uO.d)();

      function aO(OO) {
        var MO;
        (0, wO.b)(null !== (MO = rO.getState().data) && void 0 !== MO ? MO : [], DO, OO) ? dO.g.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): rO.save(OO, DO)
      }
      return (0, TO.useEffect)((() => {
        rO.ensureLoaded()
      }), []), null === IO || HO !== kO.whamm ? null : (0, JO.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, JO.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: SO("homePage:myOutfits")
        }), (0, JO.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: IO.map(((OO, TO) => {
            const IO = (0, wO.h)(OO);
            return (0, JO.jsxs)("div", {
              className: QO()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !IO
              }),
              children: [(0, JO.jsxs)("div", {
                ...(0, KO.kb)(),
                role: IO ? "button" : "link",
                "data-pad-focusable": !0,
                className: QO()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: IO,
                  CharacterPresetCardActive: !IO && (0, wO.e)(OO, DO)
                }),
                onClick: () => {
                  IO ? aO(TO) : MO(OO)
                },
                children: [IO && (0, JO.jsxs)(JO.Fragment, {
                  children: [(0, JO.jsx)(iO.b, {
                    name: "plus"
                  }), SO("homePage:saveOutfit")]
                }), !IO && (0, JO.jsxs)(JO.Fragment, {
                  children: [(0, JO.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, JO.jsx)(fO.e, {
                      cosmetics: OO
                    })
                  }), (0, JO.jsx)(KO.X, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, wO.e)(DO, OO) || aO(TO)
                    },
                    children: SO("general:save")
                  })]
                })]
              }), !IO && (0, JO.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": SO("general:delete"),
                title: SO("general:delete"),
                onClick: () => {
                  !async function(OO, DO) {
                    const MO = await cO.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: TO,
                        data: SO
                      } = rO.getState();
                    !0 === MO && TO === HO && null !== SO && (0, wO.f)(SO[OO], DO) && rO.clear(OO)
                  }(TO, OO)
                },
                children: (0, JO.jsx)(iO.b, {
                  name: "trash-can"
                })
              })]
            }, TO)
          }))
        })]
      })
    }
    var mO = MO(390),
      FO = MO(1809),
      tO = MO(3204);

    function oO() {
      (0, tO.s)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function vO(OO) {
      let {
        lD: DO,
        dD: MO,
        missingRanks: TO,
        playerRanks: SO,
        canBuy: HO,
        closePopup: IO
      } = OO;
      const {
        t: uO
      } = (0, PO.E)(), kO = (0, UO.t)(Date.now()), aO = zO.k.find((OO => SO.includes(OO.rank))), QO = uO((void 0 === aO ? kO : (0, UO.m)(aO.id)).nameKey), {
        title: LO,
        subtitle: EO,
        textOpts: xO,
        soldRankUnlocks: XO
      } = function(OO, DO, MO, TO) {
        const SO = OO.find((OO => !(0, zO.e)(zO.k, OO)));
        if (void 0 === SO) return {
          title: MO.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === SO) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: TO
            }
          },
          soldRankUnlocks: !1
        };
        const HO = {
          rank: gO.n[SO].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: DO.some(gO.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: HO,
            subtitle: {
              ...HO,
              tierRank: TO
            }
          },
          soldRankUnlocks: !1
        }
      }(TO, SO, kO, QO), pO = HO && XO;
      return (0, JO.jsx)(FO.h, {
        className: "RankLockedCosmeticPopup",
        title: LO,
        subtitle: EO,
        textOpts: xO,
        confirm: pO ? {
          text: "general:getItNow",
          onClick: () => {
            IO(), oO()
          }
        } : {
          text: "general:ok",
          onClick: IO
        },
        cancel: pO ? {
          text: "general:cancel",
          onClick: IO
        } : void 0,
        children: (0, JO.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, JO.jsx)(WO.c, {
            lD: DO,
            dD: MO
          })
        })
      })
    }
    var VO = MO(39115),
      bO = MO(4486);

    function GO(OO, DO) {
      const MO = (0, xO.e)(OO, DO);
      return void 0 === (null === MO || void 0 === MO ? void 0 : MO.colourGroup) ? null : `${MO.cosmeticPack}_${OO}_${MO.colourGroup}`
    }

    function nO(OO, DO) {
      const MO = new Set,
        TO = new Set,
        SO = new Set;
      for (const HO of Object.keys(xO.c[OO])) {
        const IO = GO(OO, HO);
        null !== IO && ((0, bO.y)(OO, HO, DO) ? (TO.add(IO), (0, bO.F)((0, xO.e)(OO, HO).cosmeticPack, DO) || SO.add(IO)) : MO.add(IO))
      }
      for (const HO of MO) TO.has(HO) && SO.add(HO);
      return SO
    }

    function OD(OO, DO, MO) {
      var TO;
      const SO = (0, xO.e)(OO, DO);
      if (void 0 === (null === SO || void 0 === SO ? void 0 : SO.colourGroup)) return null;
      const HO = null === (TO = RO.c[SO.cosmeticPack].colourGroups) || void 0 === TO ? void 0 : TO[SO.colourGroup];
      return !0 !== (null === HO || void 0 === HO ? void 0 : HO.showSwatchSelector) || MO.has(GO(OO, DO)) ? null : HO
    }

    function DD(OO, DO, MO, TO) {
      return !(0, bO.y)(OO, DO, MO) || TO && null !== (0, bO.q)(OO, DO, MO)
    }

    function MD(OO, DO, MO, TO) {
      const SO = nO(OO, DO),
        HO = [],
        IO = Object.keys(xO.c[OO]).sort(((DO, MO) => {
          var TO, SO, HO, IO;
          return (null !== (TO = null === (SO = (0, xO.e)(OO, DO)) || void 0 === SO ? void 0 : SO.clientIdx) && void 0 !== TO ? TO : 0) - (null !== (HO = null === (IO = (0, xO.e)(OO, MO)) || void 0 === IO ? void 0 : IO.clientIdx) && void 0 !== HO ? HO : 0)
        }));
      for (const kO of IO) {
        var uO;
        if (!DD(OO, kO, DO, MO)) continue;
        const IO = OD(OO, kO, SO),
          aO = (0, xO.d)(kO);
        if (null === IO || !aO) {
          HO.push({
            dD: kO,
            hasColours: !1
          });
          continue
        }
        const QO = (0, RO.i)(IO.colours),
          LO = null !== (uO = TO[GO(OO, kO)]) && void 0 !== uO ? uO : QO;
        (null === (0, xO.e)(OO, `${OO}_${aO[0]}_${LO}`) ? QO : LO).toString() === aO[1].toString() && HO.push({
          dD: kO,
          hasColours: !0
        })
      }
      return HO
    }
    const TD = CSS.supports("content-visibility", "auto");

    function SD(OO, DO, MO) {
      const SO = (0, TO.useRef)(null),
        HO = (0, TO.useRef)(new Map),
        IO = (0, TO.useRef)(null),
        uO = (0, TO.useRef)(null),
        [kO, aO] = (0, TO.useState)(new Set);

      function QO() {
        null !== uO.current && (cancelAnimationFrame(uO.current), uO.current = null)
      }

      function LO(OO, DO, MO) {
        if (0 === MO) return void(uO.current = null);
        const TO = SO.current,
          HO = TO.scrollTop;
        TO.scrollTop += OO.getBoundingClientRect().top - TO.getBoundingClientRect().top;
        const IO = TO.scrollTop === HO ? DO + 1 : 0;
        uO.current = IO > 2 ? null : requestAnimationFrame((() => {
          LO(OO, IO, MO - 1)
        }))
      }
      return (0, TO.useEffect)((() => {
        if (TD) return;
        const OO = new Map;
        for (const [MO, TO] of HO.current) OO.set(TO, MO);
        const DO = new IntersectionObserver((DO => {
          const MO = DO.filter((OO => OO.isIntersecting));
          MO.length > 0 && aO((DO => {
            const TO = new Set(DO);
            for (const SO of MO) TO.add(OO.get(SO.target));
            return TO
          }))
        }), {
          root: SO.current,
          rootMargin: "100% 0px"
        });
        for (const MO of OO.keys()) DO.observe(MO);
        return () => {
          DO.disconnect()
        }
      }), [OO]), (0, TO.useLayoutEffect)((() => {
        var TO;
        const SO = 0 === DO.seq ? OO[0] : OO.includes(DO.tab) ? DO.tab : null !== (TO = IO.current) && void 0 !== TO ? TO : OO[0];
        IO.current = SO, MO(SO);
        const uO = HO.current.get(DO.tab);
        return 0 !== DO.seq && uO && LO(uO, 0, 30), QO
      }), [DO]), {
        listRef: SO,
        listProps: {
          onScroll: function() {
            if (null !== uO.current) return;
            const DO = SO.current,
              TO = DO.getBoundingClientRect().top,
              kO = DO.scrollTop + DO.clientHeight >= DO.scrollHeight - 2;
            let aO = OO[0];
            for (const MO of OO) {
              const OO = HO.current.get(MO);
              OO && (kO || OO.getBoundingClientRect().top <= TO + 48) && (aO = MO)
            }
            aO !== IO.current && (IO.current = aO, MO(aO))
          },
          onWheel: QO,
          onTouchStart: QO,
          onPointerDown: QO,
          onKeyDown: QO
        },
        isSectionDrawn: OO => TD || kO.has(OO),
        sectionRef: OO => DO => {
          DO ? HO.current.set(OO, DO) : HO.current.delete(OO)
        }
      }
    }
    var HD = MO(3271),
      ID = MO(4925),
      uD = MO(1812);

    function kD(OO) {
      let {
        emotes: DO,
        equippedEmoteIds: MO,
        ownedPacks: TO,
        onUpdateLoadout: SO,
        onEmoteSelected: HO,
        onEquipPreviewSkin: IO
      } = OO;
      const {
        t: uO
      } = (0, PO.E)(), kO = new Set(MO), aO = MO.length >= LO.j;
      return (0, JO.jsxs)(JO.Fragment, {
        children: [!1, (0, JO.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, JO.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: uO("emotes:equippedCount", {
              count: MO.length,
              max: LO.j
            })
          }), (0, JO.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: uO("emotes:loadoutHint")
          })]
        }), (0, JO.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: DO.map((OO => {
            var DO, IO;
            let {
              dD: LO
            } = OO;
            const gO = LO,
              zO = MO.indexOf(gO),
              EO = -1 !== zO,
              PO = (0, bO.y)("emote", gO, TO),
              xO = PO || !EO && aO;
            return (0, JO.jsxs)("div", {
              className: QO()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: EO
              }),
              onClick: () => {
                HO(gO)
              },
              children: [(0, JO.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, JO.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,ID.e)("emote",gO)})`
                  },
                  "aria-hidden": !0
                }), (0, JO.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (DO = null === (IO = (0, HD.i)(gO)) || void 0 === IO ? void 0 : IO.displayName) && void 0 !== DO ? DO : gO
                })]
              }), (0, JO.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [EO && (0, JO.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: zO + 1
                }), PO && (0, JO.jsx)(iO.b, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, JO.jsx)(uD.d, {
                  tooltipInner: (0, JO.jsx)(JO.Fragment, {
                    children: uO(EO ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, JO.jsx)("div", {
                    className: QO()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: xO,
                      EmoteCustomPartToggleEquipped: EO
                    }),
                    onClick: OO => {
                      OO.stopPropagation(), xO || function(OO) {
                        kO.has(OO) ? SO(MO.filter((DO => DO !== OO))) : aO || SO([...MO, OO])
                      }(gO)
                    },
                    children: (0, JO.jsx)(iO.b, {
                      name: EO ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, gO)
          }))
        })]
      })
    }
    var aD = MO(1564);

    function QD(OO) {
      var DO;
      let {
        lD: MO,
        dD: TO,
        colourGroup: SO,
        onPickColour: HO
      } = OO;
      const IO = null === (DO = (0, xO.d)(TO)) || void 0 === DO ? void 0 : DO[1].toString(),
        uO = SO.colours.map(((OO, DO) => ({
          colour: OO,
          index: DO
        }))).sort(((OO, DO) => OO.colour.order - DO.colour.order));
      return (0, JO.jsxs)(aD.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, JO.jsx)(iO.b, {
          className: "CharCustomisationPiecePanelIcon",
          name: EO.S[MO]
        }), (0, JO.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: uO.map((OO => {
            let {
              colour: DO,
              index: MO
            } = OO;
            return (0, JO.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${MO+1}`,
              className: QO()("CosmeticColorOption", {
                CosmeticColorOptionSelected: IO === MO.toString()
              }),
              style: {
                backgroundColor: `rgb(${DO.rbg.join(",")})`
              },
              onClick: () => {
                HO(MO)
              }
            }, DO.rbg.join())
          }))
        })]
      })
    }
    var LD = MO(46437),
      gD = MO(6797);

    function zD(OO) {
      let {
        name: DO
      } = OO;
      const {
        t: MO
      } = (0, PO.E)(), {
        clientEscMenuOptions: TO
      } = (0, sO.n)(["clientEscMenuOptions"]), SO = TO.ownCosmeticsInFirstPerson;
      return (0, JO.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [MO("general:showInFirstPerson"), (0, JO.jsx)(gD.c, {
          checked: (0, LD.h)(SO, DO),
          onChange: OO => {
            sO.e.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...SO,
                [DO]: OO.target.checked
              }
            })
          }
        })]
      })
    }
    var ED = MO(4768),
      PD = MO(3986);
    const xD = {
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

    function XD(OO) {
      let {
        get: {
          kind: DO,
          pack: MO
        }
      } = OO;
      const {
        t: TO
      } = (0, PO.E)();
      return (0, JO.jsxs)(KO.N, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, ED.f)(MO, "triedOnGet")
        },
        children: [(0, JO.jsx)(iO.b, {
          name: "store"
        }), "characters" === DO ? TO("homePage:getPack", {
          name: (0, PD.g)(MO)
        }) : TO(xD[DO])]
      })
    }
    var pD = MO(4488);

    function wD(OO) {
      let {
        locked: DO,
        children: MO
      } = OO;
      return DO ? (0, JO.jsx)(CD, {
        children: MO
      }) : MO
    }

    function CD(OO) {
      var DO;
      let {
        children: MO
      } = OO;
      const {
        t: TO
      } = (0, PO.E)(), {
        userContext: SO
      } = (0, uO.d)(), HO = null !== (DO = SO.dailyDrop) && void 0 !== DO && DO.hidden ? TO("dailyDrop:lockedFromHidden") : TO("dailyDrop:lockedFrom");
      return (0, JO.jsx)(uD.d, {
        tooltipInner: (0, JO.jsx)(JO.Fragment, {
          children: HO
        }),
        children: MO
      })
    }
    const ZD = (0, TO.memo)((function(OO) {
      var DO, MO;
      let {
        sections: aO,
        jump: NO,
        onSectionShown: lO
      } = OO;
      const {
        t: dO
      } = (0, PO.E)(), {
        userContext: qO,
        isUserContextUpdating: hO
      } = (0, uO.d)(), rO = (0, SO.e)(), {
        gameState: FO
      } = (0, sO.n)(["gameState"]), [tO, DD] = (0, TO.useState)({}), TD = (0, TO.useRef)(tO);
      TD.current = tO;
      const [HD, ID] = (0, TO.useState)({}), [uD, aD] = (0, TO.useState)(null), {
        previewEmote: gD,
        triggerEmote: ED
      } = (0, CO.e)(), PD = (0, TO.useRef)(LO.s.reduce(((OO, DO) => (OO[DO] = (0, pO.e)(DO), OO)), {})), xD = (0, TO.useRef)(!1), CD = (0, TO.useRef)(null), {
        listRef: ZD,
        listProps: KD,
        isSectionDrawn: UD,
        sectionRef: sD
      } = SD(aO, NO, lO), [AD, RD] = (0, TO.useState)(!1), jD = (0, TO.useRef)(gD);
      jD.current = gD;
      const eD = (0, TO.useRef)(null),
        yD = (0, TO.useRef)(null);

      function iD() {
        null !== eD.current && (clearTimeout(eD.current), eD.current = null);
        const OO = yD.current;
        null !== OO && (yD.current = null, (0, VO.c)(qO, [
          ["emote", OO]
        ]))
      }

      function YD(OO, DO, MO) {
        var TO;
        PD.current = {
          ...PD.current,
          [OO]: DO
        }, rO(), MO && (0, VO.c)(qO, [
          [OO, DO]
        ]);
        const SO = (0, xO.d)(DO),
          HO = GO(OO, DO);
        SO && null !== HO && ID((OO => ({
          ...OO,
          [HO]: parseInt(SO[1])
        }))), null !== (TO = CD.current) && void 0 !== TO && TO.isReady() && CD.current.updateCosmetic(OO, DO)
      }

      function WD(OO) {
        DD((DO => {
          const MO = {
            ...DO
          };
          return delete MO[OO], MO
        }))
      }

      function fD(OO) {
        Object.keys(tO).length > 0 && DD({});
        const DO = (0, bO.n)(OO, PD.current, ND, dD);
        for (const [MO, TO] of DO) YD(MO, TO, !1);
        DO.length > 0 && (0, VO.c)(qO, DO)
      }(0, ZO.b)("cosmeticsUpdated", (OO => {
        let DO = !1;
        for (const {
            local: MO,
            lD: TO,
            dD: SO
          }
          of OO) {
          if (!MO) return;
          DO = !0, xD.current || YD(TO, SO, !1), rO()
        }
        DO && (xD.current = !0)
      })), (0, TO.useEffect)((() => {
        if (!hO) {
          for (const [OO, DO] of Object.entries(qO.getPlayerCosmetics())) YD(OO, DO, !1);
          rO()
        }
      }), [hO]), (0, TO.useEffect)((() => () => {
        iD()
      }), []);
      const ND = qO.getOwnedCosmeticPacks(),
        lD = (0, pD.c)(qO.dailyDrop, ND),
        dD = (OO, DO) => (0, pD.g)(lD, OO, DO),
        qD = (0, YO.usePurchasesAllowed)(),
        hD = (0, TO.useMemo)((() => {
          const OO = new Map;
          for (const DO of aO) "characters" !== DO && OO.set(DO, MD(DO, ND, qD, HD));
          return OO
        }), [aO, ND, qD, HD]),
        rD = qO.getPlayerRanks(),
        cD = qO === kO.NULL_USER_CONTEXT ? "" : qO.getPlayerName(),
        JD = null !== (DO = null !== (MO = tO.nameColour) && void 0 !== MO ? MO : qO.getPlayerCosmetics().nameColour) && void 0 !== DO ? DO : gO.c,
        BD = (0, TO.useMemo)((() => ({
          name: cD,
          ranks: rD,
          nameColour: JD
        })), [cD, rD, JD]),
        mD = Object.entries(XO.e).filter((OO => {
          let [DO, MO] = OO;
          const TO = RO.c[MO.cosmeticPack],
            SO = (0, jO.w)(MO.cosmetics, ND) || (0, bO.J)(MO.cosmetics, ND),
            HO = void 0 !== (0, bO.h)(DO);
          return !!(TO.clientSelectable || HO || SO) && !((TO.purchasable || HO) && !SO && !qD)
        })),
        FD = "piece" === (null === uD || void 0 === uD ? void 0 : uD.kind) ? uD : null,
        tD = null !== FD && tO[FD.lD] === FD.dD,
        oD = null !== FD && !tD && PD.current[FD.lD] === FD.dD,
        vD = null === FD ? null : function(OO, DO, MO) {
          return OD(OO, DO, nO(OO, MO))
        }(FD.lD, FD.dD, ND),
        VD = (tD || oD) && null !== vD ? FD : null,
        bD = qD && null !== uD ? (0, bO.i)(uD, ND) : null;

      function GD(OO, DO) {
        let {
          lD: MO,
          dD: TO
        } = OO;
        const SO = `${MO}_${(0,xO.d)(TO)[0]}_${DO}`;
        ID((OO => ({
          ...OO,
          [GO(MO, TO)]: DO
        }))), aD({
          kind: "piece",
          lD: MO,
          dD: SO
        }), ((OO, DO) => (0, bO.y)(OO, DO, ND) || dD(OO, DO))(MO, SO) ? DD((OO => ({
          ...OO,
          [MO]: SO
        }))) : (tO[MO] && WD(MO), YD(MO, SO, !0))
      }

      function nD(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const TO = DO === PD.current[OO],
          SO = tO[OO] === DO,
          HO = (0, bO.y)(OO, DO, ND),
          IO = !HO && (0, pD.g)(lD, OO, DO),
          uO = HO || IO,
          kO = uO || TO ? [] : function(OO, DO, MO) {
            if ("cape" === OO) {
              const {
                needsSuperRankPerks: OO,
                rank: TO
              } = gO.j[DO];
              return [...OO && !(0, zO.b)(MO) ? [zO.o.rank] : [], ...void 0 === TO || MO.includes(TO) ? [] : [TO]]
            }
            return "nameColour" !== OO || (0, mO.td)(MO, DO) ? [] : [zO.o.rank]
          }(OO, DO, rD),
          aO = 0 === kO.length;
        return (0, JO.jsx)(wD, {
          locked: IO,
          children: (0, JO.jsxs)("div", {
            "data-pad-focusable": !0,
            className: QO()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: TO && !SO,
              TryingOnCharCustomPartWrapper: SO,
              DisabledCharCustomPartWrapper: !aO,
              CharCustomPartWrapperProfileEffect: "profileEffect" === OO
            }),
            onClick: () => {
              if (!aO) return MO = {
                lD: OO,
                dD: DO,
                missingRanks: kO,
                playerRanks: rD,
                canBuy: qD
              }, void cO.NotificationProvider.showCustomPopup({
                body: OO => (0, JO.jsx)(vO, {
                  ...MO,
                  closePopup: OO
                }),
                disableExitButton: !0
              });
              var MO;
              if (aD({
                  kind: "piece",
                  lD: OO,
                  dD: DO
                }), uO) DD((MO => {
                if (MO[OO] === DO) {
                  const DO = {
                    ...MO
                  };
                  return delete DO[OO], DO
                }
                return {
                  ...MO,
                  [OO]: DO
                }
              }));
              else {
                var TO;
                if (tO[OO] && WD(OO), DO === PD.current[OO]) return;
                (AD || null !== (TO = CD.current) && void 0 !== TO && TO.isReady()) && YD(OO, DO, !0)
              }
            },
            children: ["profileEffect" === OO && (0, JO.jsx)(eO.b, {
              profileEffect: DO,
              name: qO.getPlayerName(),
              cosmetics: qO.getPlayerCosmetics()
            }), "profileEffect" !== OO && (0, JO.jsx)(WO.c, {
              lD: OO,
              dD: DO
            }), uO && (0, JO.jsx)(iO.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), MO && (0, JO.jsx)(iO.b, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, DO)
      }

      function OM() {
        return (0, JO.jsxs)(JO.Fragment, {
          children: [!1, (0, JO.jsx)(BO, {
            wornOutfit: (0, wO.j)(PD.current),
            onApply: OO => {
              fD(OO)
            }
          }), (0, JO.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: mD.map((OO => {
              let [DO, MO] = OO;
              const {
                cosmetics: TO
              } = MO, SO = (0, XO.g)(MO), HO = (0, bO.B)(TO, ND), IO = !HO && function(OO, DO) {
                return Object.entries(DO).some((DO => {
                  let [MO, TO] = DO;
                  return (0, pD.g)(OO, MO, TO)
                }))
              }(lD, TO), uO = HO || IO, kO = (0, wO.e)(SO, tO), aO = !kO && (0, wO.e)(TO, PD.current);
              return (0, JO.jsx)(wD, {
                locked: IO,
                children: (0, JO.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: QO()("CharacterPresetCard", {
                    CharacterPresetCardActive: aO,
                    CharacterPresetCardTryingOn: kO
                  }),
                  onClick: () => {
                    aD({
                      kind: "characters",
                      setName: DO
                    }), uO && !(0, bO.J)(TO, ND) ? function(OO) {
                      (0, wO.e)(OO, tO) ? DD({}): DD({
                        ...OO
                      })
                    }(SO) : fD(SO)
                  },
                  children: [(0, JO.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,yO.h)(DO)})`
                    }
                  }), uO && (0, JO.jsx)(iO.b, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, DO)
            }))
          }), mD.map((OO => {
            let [DO, {
              cosmetics: MO
            }] = OO;
            return (0, bO.J)(MO, ND) && (0, JO.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, bO.e)(MO).map((OO => {
                let [DO, MO] = OO;
                return nD(DO, MO)
              }))
            }, DO)
          }))]
        })
      }

      function DM(OO) {
        return (0, JO.jsxs)(JO.Fragment, {
          children: [("cape" === OO || "nameColour" === OO) && !(0, zO.b)(rD) && (0, JO.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, JO.jsx)(UO.j, {}), dO((0, UO.t)(Date.now()).unlockWithKey), qD && (0, JO.jsx)(KO.m, {
              onClick: () => {
                oO()
              },
              children: dO("general:getItNow")
            })]
          }), "characters" === OO && OM(), "emote" === OO && (0, JO.jsx)(kD, {
            emotes: hD.get("emote"),
            equippedEmoteIds: (0, bO.t)(PD.current.emote, ND, dD),
            ownedPacks: ND,
            onUpdateLoadout: OO => {
              const DO = (0, pO.l)(OO);
              var MO;
              PD.current = {
                ...PD.current,
                emote: DO
              }, qO.setPlayerCosmetics("emote", DO), rO(), MO = DO, yD.current = MO, null !== eD.current && clearTimeout(eD.current), eD.current = setTimeout(iD, 350)
            },
            onEmoteSelected: OO => {
              ED(OO), aD({
                kind: "piece",
                lD: "emote",
                dD: OO
              })
            },
            onEquipPreviewSkin: () => {
              ! function(OO, DO) {
                for (const MO of LO.s)(0, XO.k)(MO) && OO(MO, "skin" === MO ? "skin_preview" : `${MO}_none`, !1);
                DO()
              }(YD, rO)
            }
          }), "characters" !== OO && "emote" !== OO && (DO = OO, (0, JO.jsxs)(JO.Fragment, {
            children: [!1, (0, JO.jsx)("div", {
              className: QO()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === DO
              }),
              children: hD.get(DO).map((OO => {
                let {
                  dD: MO,
                  hasColours: TO
                } = OO;
                return nD(DO, MO, TO)
              }))
            })]
          }))]
        });
        var DO
      }
      return (0, JO.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, JO.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, JO.jsx)("div", {
            ref: ZD,
            className: "CharCustomisPartSelectorWrapper",
            ...KD,
            children: aO.map((OO => {
              const DO = (0, LD.d)(OO, PD.current);
              return (0, JO.jsxs)("section", {
                ref: sD(OO),
                className: QO()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !UD(OO)
                }),
                children: [(0, JO.jsxs)("h3", {
                  className: QO()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== DO
                  }),
                  children: [(0, JO.jsx)(iO.b, {
                    name: EO.S[OO]
                  }), dO(EO.V[OO]), null !== DO && (0, JO.jsx)(zD, {
                    name: DO
                  })]
                }), UD(OO) && DM(OO)]
              }, OO)
            }))
          }), (0, JO.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [AD && (0, JO.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, JO.jsx)(fO.e, {
                cosmetics: {
                  ...PD.current,
                  ...tO
                }
              })
            }), !AD && (0, JO.jsx)(AO.CharacterPreview, {
              ref: CD,
              forcedCosmetics: tO,
              sa: gD.id,
              emotePlaySeq: gD.seq,
              nametag: BD,
              loadingOutfit: qO.getPlayerCosmetics(),
              onReady: () => {
                for (const OO of LO.s) YD(OO, PD.current[OO], !1)
              },
              onDrawn: OO => {
                var DO, MO;
                const TO = null === (DO = CD.current) || void 0 === DO || null === (MO = DO.getDevTools()) || void 0 === MO ? void 0 : MO.canvas(),
                  SO = (OO, DO) => 0 === Object.keys(TD.current).length && JSON.stringify(qO.getPlayerCosmetics()) === OO && jD.current.seq === DO.seq && null === jD.current.id,
                  uO = JSON.stringify(qO.getPlayerCosmetics()),
                  kO = jD.current;
                if (!HO.k || !OO || void 0 === TO || !SO(uO, kO)) return;
                const aO = (0, IO.f)(qO),
                  QO = CD.current.hideNametag();
                (0, IO.d)(TO, aO, (() => SO(uO, kO))).catch((OO => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", OO)
                })).finally(QO)
              },
              onSetupFailed: () => {
                RD(!0)
              }
            }), null !== VD && (0, JO.jsx)(QD, {
              lD: VD.lD,
              dD: VD.dD,
              colourGroup: vD,
              onPickColour: OO => {
                GD(VD, OO)
              }
            }), null !== bD && (0, JO.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, JO.jsx)(XD, {
                get: bD
              })
            })]
          })]
        })
      })
    }))
  },
  39115: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      f: () => IO
    });
    var TO = MO(2601),
      SO = MO(1989);
    const HO = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(OO, DO) {
        OO !== this.userContext && this.sendHeld(), this.userContext = OO;
        for (const [TO, SO] of DO) this.pending.set(TO, SO);
        if (null !== this.timer) return;
        const MO = this.lastSentAt + 1100 - Date.now();
        MO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), MO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(OO) {
        const DO = Array.from(this.pending, (OO => {
          let [DO, MO] = OO;
          return {
            lD: DO,
            dD: MO
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const MO = this.heldWaiters;
        this.heldWaiters = [];
        const TO = SO.d.updateCosmetics(OO, DO).then((() => !0), (OO => (console.error("Failed to update cosmetics", OO), !1))),
          HO = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([HO, TO]).then((OO => {
          let [DO, MO] = OO;
          return this.sendsInFlight--, DO && MO
        })), this.inFlight.then((OO => {
          for (const DO of MO) DO(OO)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((OO => {
          this.heldWaiters.push(OO)
        }))
      }
    };

    function IO() {
      return HO.whenSaved()
    }

    function uO(OO, DO) {
      for (const [MO, TO] of DO) OO.setPlayerCosmetics(MO, TO);
      if (null === TO.gameBridge.latest("connectedGame").websocketUrl) HO.save(OO, DO);
      else
        for (const [MO, SO] of DO) TO.gameBridge.send("updateMyCosmetic", {
          lD: MO,
          dD: SO
        })
    }
  },
  44901: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      d: () => kO,
      h: () => uO
    });
    var TO = MO(115);
    const SO = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let HO = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      IO = SO;
    new Map, new Map, new Map;

    function uO(OO) {
      var DO;
      return null !== (DO = (0, TO.e)(HO, OO)) && void 0 !== DO ? DO : null
    }

    function kO(OO) {
      var DO;
      return null !== (DO = (0, TO.e)(IO, OO)) && void 0 !== DO ? DO : null
    }

    function aO(OO, DO) {
      const MO = OO[DO];
      return void 0 === MO || null === ("pet" === DO ? uO(MO) : kO(MO)) ? null : MO
    }
  },
  46437: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      h: () => IO
    });
    var TO = MO(115),
      SO = MO(44901);

    function HO(OO, DO) {
      return "pet" === OO || "aura" === OO ? (0, SO.b)(DO, OO) : null
    }

    function IO(OO, DO) {
      var MO, HO, IO;
      return null !== (MO = null !== (HO = (0, TO.e)(OO, DO)) && void 0 !== HO ? HO : null === (IO = (0, SO.d)(DO)) || void 0 === IO ? void 0 : IO.ownInFirstPerson) && void 0 !== MO && MO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);