export const id = 277;
export const ids = [277];
export const modules = {
  53312: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      CharacterCustomisationUI: () => Aw
    });
    var dT = NT(78),
      yT = NT(3792),
      rT = NT(6019),
      xT = NT(5995),
      YT = NT(1337),
      GT = NT(1345),
      oT = NT(1318),
      VT = NT.n(oT),
      hT = NT(757),
      mT = NT(706),
      WT = NT(695),
      BT = NT(425),
      FT = NT(1414),
      RT = NT(3126),
      ST = NT(1944),
      AT = NT(4334),
      DT = NT(6690),
      MT = NT(4687),
      uT = NT(2541),
      fT = NT(1828),
      kT = NT(3987),
      XT = NT(26),
      UT = NT(53316),
      lT = NT(1938),
      bT = NT(3122),
      gT = NT(4640),
      eT = NT(3049),
      LT = NT(1763);
    NT(37431), NT(37413), NT(4694);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    NT(4872);
    var ET = NT(2581),
      iT = NT(4717),
      cT = NT(4026),
      KT = NT(4402),
      jT = NT(1876),
      PT = NT(2051);
    class qT {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(TT) {
        null !== TT && TT !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = TT)
      }
      isFor(TT) {
        return null === this.accountId || this.accountId === TT
      }
      overlay(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return TT.map(((TT, NT) => {
          var dT, yT;
          return null !== (dT = null !== (yT = this.slots.get(NT)) && void 0 !== yT ? yT : wT.get(NT)) && void 0 !== dT ? dT : TT
        }))
      }
    }
    class zT extends KT.b {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new qT;
        super("saved outfits", (async wT => {
          const NT = TT.isFor(wT.whamm),
            dT = new Map(TT.slots),
            yT = await jT.e.getSavedOutfits(wT);
          return NT ? TT.overlay(yT, dT) : yT
        })), this.unsaved = TT, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(TT, wT) {
        var NT, dT;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(TT)) || this.unsaved.before.set(TT, null !== (NT = null === (dT = this.getState().data) || void 0 === dT ? void 0 : dT[TT]) && void 0 !== NT ? NT : {});
        this.unsaved.slots.set(TT, wT), this.update((NT => NT.map(((NT, dT) => dT === TT ? wT : NT)))), this.sending || this.sendUnsaved()
      }
      clear(TT) {
        this.save(TT, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let TT = !1;
        for (; this.unsaved.slots.size > 0;) {
          const NT = new Map(this.unsaved.slots);
          let dT = this.getState().accountId;
          try {
            const TT = await GT.userContextManager.getCurrentUserContext();
            if (dT = TT.whamm, this.unsaved.moveTo(TT.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: wT,
              data: yT
            } = this.getState();
            let rT = yT;
            wT === TT.whamm && null !== rT || (rT = this.unsaved.overlay(await jT.e.getSavedOutfits(TT)), this.refresh()), await jT.e.setSavedOutfits(TT, rT), this.unsaved.isFor(TT.whamm) && rT.forEach(((TT, wT) => {
              const dT = this.unsaved.slots.get(wT);
              void 0 === dT || dT === NT.get(wT) ? this.unsaved.before.delete(wT) : this.unsaved.before.set(wT, TT)
            }))
          } catch (wT) {
            if (console.error("Failed to save outfits", wT), this.getState().accountId === dT && [...this.unsaved.slots].every((TT => {
                let [wT, dT] = TT;
                return NT.get(wT) === dT
              }))) {
              const wT = [...NT.values()].every(DT.g);
              PT.f.showMessage({
                translationKey: wT ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const dT = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((TT => TT.map(((TT, wT) => {
                var NT;
                return null !== (NT = dT.get(wT)) && void 0 !== NT ? NT : TT
              })))), TT = !0
            }
          }
          for (const [TT, wT] of NT) this.unsaved.slots.get(TT) === wT && this.unsaved.slots.delete(TT)
        }
        this.sending = !1, TT && this.refresh()
      }
    }
    const sT = new zT;
    var aT = NT(1720),
      pT = NT(1513);

    function nT(TT) {
      let {
        wornOutfit: wT,
        onApply: NT
      } = TT;
      const {
        t: yT
      } = (0, FT.G)(), {
        accountId: rT,
        data: xT
      } = (0, KT.g)(sT, !1), {
        userContext: GT
      } = (0, YT.b)();

      function oT(TT) {
        var NT;
        (0, DT.b)(null !== (NT = sT.getState().data) && void 0 !== NT ? NT : [], wT, TT) ? PT.f.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): sT.save(TT, wT)
      }
      return (0, dT.useEffect)((() => {
        sT.ensureLoaded()
      }), []), null === xT || rT !== GT.whamm ? null : (0, pT.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, pT.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: yT("homePage:myOutfits")
        }), (0, pT.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: xT.map(((TT, dT) => {
            const xT = (0, DT.g)(TT);
            return (0, pT.jsxs)("div", {
              className: VT()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !xT
              }),
              children: [(0, pT.jsxs)("div", {
                ...(0, fT.ab)(),
                role: xT ? "button" : "link",
                "data-pad-focusable": !0,
                className: VT()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: xT,
                  CharacterPresetCardActive: !xT && (0, DT.e)(TT, wT)
                }),
                onClick: () => {
                  xT ? oT(dT) : NT(TT)
                },
                children: [xT && (0, pT.jsxs)(pT.Fragment, {
                  children: [(0, pT.jsx)(LT.d, {
                    name: "plus"
                  }), yT("homePage:saveOutfit")]
                }), !xT && (0, pT.jsxs)(pT.Fragment, {
                  children: [(0, pT.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, pT.jsx)(cT.d, {
                      cosmetics: TT
                    })
                  }), (0, pT.jsx)(fT.W, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, DT.e)(wT, TT) || oT(dT)
                    },
                    children: yT("general:save")
                  })]
                })]
              }), !xT && (0, pT.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": yT("general:delete"),
                title: yT("general:delete"),
                onClick: () => {
                  !async function(TT, wT) {
                    const NT = await aT.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: dT,
                        data: yT
                      } = sT.getState();
                    !0 === NT && dT === rT && null !== yT && (0, DT.f)(yT[TT], wT) && sT.clear(TT)
                  }(dT, TT)
                },
                children: (0, pT.jsx)(LT.d, {
                  name: "trash-can"
                })
              })]
            }, dT)
          }))
        })]
      })
    }
    var vT = NT(433),
      JT = NT(1725),
      OT = NT(3040);

    function CT() {
      (0, OT.j)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function ZT(TT) {
      let {
        uN: wT,
        fN: NT,
        missingRanks: dT,
        playerRanks: yT,
        canBuy: rT,
        closePopup: xT
      } = TT;
      const {
        t: YT
      } = (0, FT.G)(), GT = (0, kT.w)(Date.now()), oT = WT.n.find((TT => yT.includes(TT.rank))), VT = YT((void 0 === oT ? GT : (0, kT.r)(oT.id)).nameKey), {
        title: hT,
        subtitle: BT,
        textOpts: RT,
        soldRankUnlocks: ST
      } = function(TT, wT, NT, dT) {
        const yT = TT.find((TT => !(0, WT.d)(WT.n, TT)));
        if (void 0 === yT) return {
          title: NT.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === yT) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: dT
            }
          },
          soldRankUnlocks: !1
        };
        const rT = {
          rank: mT.n[yT].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: wT.some(mT.u) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: rT,
            subtitle: {
              ...rT,
              tierRank: dT
            }
          },
          soldRankUnlocks: !1
        }
      }(dT, yT, GT, VT), AT = rT && ST;
      return (0, pT.jsx)(JT.g, {
        className: "RankLockedCosmeticPopup",
        title: hT,
        subtitle: BT,
        textOpts: RT,
        confirm: AT ? {
          text: "general:getItNow",
          onClick: () => {
            xT(), CT()
          }
        } : {
          text: "general:ok",
          onClick: xT
        },
        cancel: AT ? {
          text: "general:cancel",
          onClick: xT
        } : void 0,
        children: (0, pT.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, pT.jsx)(iT.e, {
            uN: wT,
            fN: NT
          })
        })
      })
    }
    var IT = NT(37475),
      tT = NT(4314);

    function QT(TT, wT) {
      const NT = (0, RT.h)(TT, wT);
      return void 0 === (null === NT || void 0 === NT ? void 0 : NT.colourGroup) ? null : `${NT.cosmeticPack}_${TT}_${NT.colourGroup}`
    }

    function HT(TT, wT) {
      const NT = new Set,
        dT = new Set;
      for (const yT of Object.keys(RT.e[TT])) {
        const rT = QT(TT, yT);
        null !== rT && ((0, tT.t)(TT, yT, wT) ? dT : NT).add(rT)
      }
      return new Set([...NT].filter((TT => dT.has(TT))))
    }

    function Tw(TT, wT, NT) {
      var dT;
      const yT = (0, RT.h)(TT, wT);
      if (void 0 === (null === yT || void 0 === yT ? void 0 : yT.colourGroup)) return null;
      const rT = null === (dT = lT.b[yT.cosmeticPack].colourGroups) || void 0 === dT ? void 0 : dT[yT.colourGroup];
      return !0 !== (null === rT || void 0 === rT ? void 0 : rT.showSwatchSelector) || NT.has(QT(TT, wT)) ? null : rT
    }

    function ww(TT, wT, NT, dT) {
      const yT = (0, RT.l)(TT, wT),
        rT = (0, bT.H)(TT, wT, NT);
      return !(yT.purchasable && !rT && !dT) && (yT.clientSelectable || rT)
    }

    function Nw(TT, wT, NT, dT) {
      const yT = HT(TT, wT),
        rT = [],
        xT = Object.keys(RT.e[TT]).sort(((wT, NT) => {
          var dT, yT, rT, xT;
          return (null !== (dT = null === (yT = (0, RT.h)(TT, wT)) || void 0 === yT ? void 0 : yT.clientIdx) && void 0 !== dT ? dT : 0) - (null !== (rT = null === (xT = (0, RT.h)(TT, NT)) || void 0 === xT ? void 0 : xT.clientIdx) && void 0 !== rT ? rT : 0)
        }));
      for (const GT of xT) {
        var YT;
        if (!ww(TT, GT, wT, NT)) continue;
        const xT = Tw(TT, GT, yT),
          oT = (0, RT.f)(GT);
        if (null === xT || !oT) {
          rT.push({
            fN: GT,
            hasColours: !1
          });
          continue
        }
        const VT = (0, lT.g)(xT.colours),
          hT = null !== (YT = dT[QT(TT, GT)]) && void 0 !== YT ? YT : VT;
        (null === (0, RT.h)(TT, `${TT}_${oT[0]}_${hT}`) ? VT : hT).toString() === oT[1].toString() && rT.push({
          fN: GT,
          hasColours: !0
        })
      }
      return rT
    }
    const dw = CSS.supports("content-visibility", "auto");

    function yw(TT, wT, NT) {
      const yT = (0, dT.useRef)(null),
        rT = (0, dT.useRef)(new Map),
        xT = (0, dT.useRef)(null),
        YT = (0, dT.useRef)(null),
        [GT, oT] = (0, dT.useState)(new Set);

      function VT() {
        null !== YT.current && (cancelAnimationFrame(YT.current), YT.current = null)
      }

      function hT(TT, wT, NT) {
        if (0 === NT) return void(YT.current = null);
        const dT = yT.current,
          rT = dT.scrollTop;
        dT.scrollTop += TT.getBoundingClientRect().top - dT.getBoundingClientRect().top;
        const xT = dT.scrollTop === rT ? wT + 1 : 0;
        YT.current = xT > 2 ? null : requestAnimationFrame((() => {
          hT(TT, xT, NT - 1)
        }))
      }
      return (0, dT.useEffect)((() => {
        if (dw) return;
        const TT = new Map;
        for (const [NT, dT] of rT.current) TT.set(dT, NT);
        const wT = new IntersectionObserver((wT => {
          const NT = wT.filter((TT => TT.isIntersecting));
          NT.length > 0 && oT((wT => {
            const dT = new Set(wT);
            for (const yT of NT) dT.add(TT.get(yT.target));
            return dT
          }))
        }), {
          root: yT.current,
          rootMargin: "100% 0px"
        });
        for (const NT of TT.keys()) wT.observe(NT);
        return () => {
          wT.disconnect()
        }
      }), [TT]), (0, dT.useLayoutEffect)((() => {
        var dT;
        const yT = 0 === wT.seq ? TT[0] : TT.includes(wT.tab) ? wT.tab : null !== (dT = xT.current) && void 0 !== dT ? dT : TT[0];
        xT.current = yT, NT(yT);
        const YT = rT.current.get(wT.tab);
        return 0 !== wT.seq && YT && hT(YT, 0, 30), VT
      }), [wT]), {
        listRef: yT,
        listProps: {
          onScroll: function() {
            if (null !== YT.current) return;
            const wT = yT.current,
              dT = wT.getBoundingClientRect().top,
              GT = wT.scrollTop + wT.clientHeight >= wT.scrollHeight - 2;
            let oT = TT[0];
            for (const NT of TT) {
              const TT = rT.current.get(NT);
              TT && (GT || TT.getBoundingClientRect().top <= dT + 48) && (oT = NT)
            }
            oT !== xT.current && (xT.current = oT, NT(oT))
          },
          onWheel: VT,
          onTouchStart: VT,
          onPointerDown: VT,
          onKeyDown: VT
        },
        isSectionDrawn: TT => dw || GT.has(TT),
        sectionRef: TT => wT => {
          wT ? rT.current.set(TT, wT) : rT.current.delete(TT)
        }
      }
    }
    var rw = NT(3131),
      xw = NT(4709),
      Yw = NT(1734);

    function Gw(TT) {
      let {
        emotes: wT,
        equippedEmoteIds: NT,
        ownedPacks: dT,
        onUpdateLoadout: yT,
        onEmoteSelected: rT,
        onEquipPreviewSkin: xT
      } = TT;
      const {
        t: YT
      } = (0, FT.G)(), GT = new Set(NT), oT = NT.length >= hT.n;
      return (0, pT.jsxs)(pT.Fragment, {
        children: [!1, (0, pT.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, pT.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: YT("emotes:equippedCount", {
              count: NT.length,
              max: hT.n
            })
          }), (0, pT.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: YT("emotes:loadoutHint")
          })]
        }), (0, pT.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: wT.map((TT => {
            var wT, xT;
            let {
              fN: hT
            } = TT;
            const mT = hT,
              WT = NT.indexOf(mT),
              BT = -1 !== WT,
              FT = (0, tT.t)("emote", mT, dT),
              RT = FT || !BT && oT;
            return (0, pT.jsxs)("div", {
              className: VT()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: BT
              }),
              onClick: () => {
                rT(mT)
              },
              children: [(0, pT.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, pT.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,xw.h)("emote",mT)})`
                  },
                  "aria-hidden": !0
                }), (0, pT.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (wT = null === (xT = (0, rw.j)(mT)) || void 0 === xT ? void 0 : xT.displayName) && void 0 !== wT ? wT : mT
                })]
              }), (0, pT.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [BT && (0, pT.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: WT + 1
                }), FT && (0, pT.jsx)(LT.d, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, pT.jsx)(Yw.e, {
                  tooltipInner: (0, pT.jsx)(pT.Fragment, {
                    children: YT(BT ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, pT.jsx)("div", {
                    className: VT()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: RT,
                      EmoteCustomPartToggleEquipped: BT
                    }),
                    onClick: TT => {
                      TT.stopPropagation(), RT || function(TT) {
                        GT.has(TT) ? yT(NT.filter((wT => wT !== TT))) : oT || yT([...NT, TT])
                      }(mT)
                    },
                    children: (0, pT.jsx)(LT.d, {
                      name: BT ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, mT)
          }))
        })]
      })
    }
    var ow = NT(1501);

    function Vw(TT) {
      var wT;
      let {
        uN: NT,
        fN: dT,
        colourGroup: yT,
        onPickColour: rT
      } = TT;
      const xT = null === (wT = (0, RT.f)(dT)) || void 0 === wT ? void 0 : wT[1].toString(),
        YT = yT.colours.map(((TT, wT) => ({
          colour: TT,
          index: wT
        }))).sort(((TT, wT) => TT.colour.order - wT.colour.order));
      return (0, pT.jsxs)(ow.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, pT.jsx)(LT.d, {
          className: "CharCustomisationPiecePanelIcon",
          name: BT.B[NT]
        }), (0, pT.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: YT.map((TT => {
            let {
              colour: wT,
              index: NT
            } = TT;
            return (0, pT.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${NT+1}`,
              className: VT()("CosmeticColorOption", {
                CosmeticColorOptionSelected: xT === NT.toString()
              }),
              style: {
                backgroundColor: `rgb(${wT.rbg.join(",")})`
              },
              onClick: () => {
                rT(NT)
              }
            }, wT.rbg.join())
          }))
        })]
      })
    }
    var hw = NT(4594),
      mw = NT(3867);
    const Ww = {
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

    function Bw(TT) {
      let {
        get: {
          kind: wT,
          pack: NT
        }
      } = TT;
      const {
        t: dT
      } = (0, FT.G)();
      return (0, pT.jsxs)(fT.O, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, hw.g)(NT, "triedOnGet")
        },
        children: [(0, pT.jsx)(LT.d, {
          name: "store"
        }), "characters" === wT ? dT("homePage:getPack", {
          name: (0, mw.e)(NT)
        }) : dT(Ww[wT])]
      })
    }
    var Fw = NT(4318);

    function Rw(TT) {
      let {
        locked: wT,
        children: NT
      } = TT;
      return wT ? (0, pT.jsx)(Sw, {
        children: NT
      }) : NT
    }

    function Sw(TT) {
      var wT;
      let {
        children: NT
      } = TT;
      const {
        t: dT
      } = (0, FT.G)(), {
        userContext: yT
      } = (0, YT.b)(), rT = null !== (wT = yT.dailyDrop) && void 0 !== wT && wT.hidden ? dT("dailyDrop:lockedFromHidden") : dT("dailyDrop:lockedFrom");
      return (0, pT.jsx)(Yw.e, {
        tooltipInner: (0, pT.jsx)(pT.Fragment, {
          children: rT
        }),
        children: NT
      })
    }
    const Aw = (0, dT.memo)((function(TT) {
      var wT, NT;
      let {
        sections: oT,
        jump: KT,
        onSectionShown: jT
      } = TT;
      const {
        t: PT
      } = (0, FT.G)(), {
        userContext: qT,
        isUserContextUpdating: zT
      } = (0, YT.b)(), sT = (0, yT.c)(), {
        gameState: JT
      } = (0, XT.i)(["gameState"]), [OT, ww] = (0, dT.useState)({}), dw = (0, dT.useRef)(OT);
      dw.current = OT;
      const [rw, xw] = (0, dT.useState)({}), [Yw, ow] = (0, dT.useState)(null), {
        previewEmote: hw,
        triggerEmote: mw
      } = (0, MT.h)(), Ww = (0, dT.useRef)(hT.u.reduce(((TT, wT) => (TT[wT] = (0, AT.c)(wT), TT)), {})), Sw = (0, dT.useRef)(!1), Aw = (0, dT.useRef)(null), {
        listRef: Dw,
        listProps: Mw,
        isSectionDrawn: uw,
        sectionRef: fw
      } = yw(oT, KT, jT), [kw, Xw] = (0, dT.useState)(!1), Uw = (0, dT.useRef)(hw);
      Uw.current = hw;
      const lw = (0, dT.useRef)(null),
        bw = (0, dT.useRef)(null);

      function gw() {
        null !== lw.current && (clearTimeout(lw.current), lw.current = null);
        const TT = bw.current;
        null !== TT && (bw.current = null, (0, IT.b)(qT, [
          ["emote", TT]
        ]))
      }

      function ew(TT, wT, NT) {
        var dT;
        Ww.current = {
          ...Ww.current,
          [TT]: wT
        }, sT(), NT && (0, IT.b)(qT, [
          [TT, wT]
        ]);
        const yT = (0, RT.f)(wT),
          rT = QT(TT, wT);
        yT && null !== rT && xw((TT => ({
          ...TT,
          [rT]: parseInt(yT[1])
        }))), null !== (dT = Aw.current) && void 0 !== dT && dT.isReady() && Aw.current.updateCosmetic(TT, wT)
      }

      function Lw(TT) {
        ww((wT => {
          const NT = {
            ...wT
          };
          return delete NT[TT], NT
        }))
      }

      function Ew(TT) {
        Object.keys(OT).length > 0 && ww({});
        const wT = (0, tT.q)(TT, Ww.current, iw, jw);
        for (const [NT, dT] of wT) ew(NT, dT, !1);
        wT.length > 0 && (0, IT.b)(qT, wT)
      }(0, uT.e)("cosmeticsUpdated", (TT => {
        let wT = !1;
        for (const {
            local: NT,
            uN: dT,
            fN: yT
          }
          of TT) {
          if (!NT) return;
          wT = !0, Sw.current || ew(dT, yT, !1), sT()
        }
        wT && (Sw.current = !0)
      })), (0, dT.useEffect)((() => {
        if (!zT) {
          for (const [TT, wT] of Object.entries(qT.getPlayerCosmetics())) ew(TT, wT, !1);
          sT()
        }
      }), [zT]), (0, dT.useEffect)((() => () => {
        gw()
      }), []);
      const iw = qT.getOwnedCosmeticPacks(),
        Kw = (0, Fw.c)(qT.dailyDrop, iw),
        jw = (TT, wT) => (0, Fw.g)(Kw, TT, wT),
        Pw = (0, ET.usePurchasesAllowed)(),
        qw = (0, dT.useMemo)((() => {
          const TT = new Map;
          for (const wT of oT) "characters" !== wT && TT.set(wT, Nw(wT, iw, Pw, rw));
          return TT
        }), [oT, iw, Pw, rw]),
        zw = qT.getPlayerRanks(),
        sw = qT === GT.NULL_USER_CONTEXT ? "" : qT.getPlayerName(),
        aw = null !== (wT = null !== (NT = OT.nameColour) && void 0 !== NT ? NT : qT.getPlayerCosmetics().nameColour) && void 0 !== wT ? wT : mT.c,
        pw = (0, dT.useMemo)((() => ({
          name: sw,
          ranks: zw,
          nameColour: aw
        })), [sw, zw, aw]),
        nw = Object.entries(ST.c).filter((TT => {
          let [wT, NT] = TT;
          const dT = lT.b[NT.cosmeticPack],
            yT = (0, bT.F)(NT.cosmetics, iw) || (0, tT.y)(NT.cosmetics, iw),
            rT = void 0 !== (0, tT.h)(wT);
          return !!(dT.clientSelectable || rT || yT) && !((dT.purchasable || rT) && !yT && !Pw)
        })),
        vw = "piece" === (null === Yw || void 0 === Yw ? void 0 : Yw.kind) ? Yw : null,
        Jw = null !== vw && OT[vw.uN] === vw.fN,
        Ow = null !== vw && !Jw && Ww.current[vw.uN] === vw.fN,
        Cw = null === vw ? null : function(TT, wT, NT) {
          return Tw(TT, wT, HT(TT, NT))
        }(vw.uN, vw.fN, iw),
        Zw = (Jw || Ow) && null !== Cw ? vw : null,
        Iw = Pw && null !== Yw ? (0, tT.l)(Yw, iw) : null;

      function tw(TT, wT) {
        let {
          uN: NT,
          fN: dT
        } = TT;
        const yT = `${NT}_${(0,RT.f)(dT)[0]}_${wT}`;
        xw((TT => ({
          ...TT,
          [QT(NT, dT)]: wT
        }))), ow({
          kind: "piece",
          uN: NT,
          fN: yT
        }), ((TT, wT) => (0, tT.t)(TT, wT, iw) || jw(TT, wT))(NT, yT) ? ww((TT => ({
          ...TT,
          [NT]: yT
        }))) : (OT[NT] && Lw(NT), ew(NT, yT, !0))
      }

      function Qw(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dT = wT === Ww.current[TT],
          yT = OT[TT] === wT,
          rT = (0, tT.t)(TT, wT, iw),
          xT = !rT && (0, Fw.g)(Kw, TT, wT),
          YT = rT || xT,
          GT = YT || dT ? [] : function(TT, wT, NT) {
            if ("cape" === TT) {
              const {
                needsSuperRankPerks: TT,
                rank: dT
              } = mT.j[wT];
              return [...TT && !(0, WT.b)(NT) ? [WT.r.rank] : [], ...void 0 === dT || NT.includes(dT) ? [] : [dT]]
            }
            return "nameColour" !== TT || (0, vT.jd)(NT, wT) ? [] : [WT.r.rank]
          }(TT, wT, zw),
          oT = 0 === GT.length;
        return (0, pT.jsx)(Rw, {
          locked: xT,
          children: (0, pT.jsxs)("div", {
            "data-pad-focusable": !0,
            className: VT()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: dT && !yT,
              TryingOnCharCustomPartWrapper: yT,
              DisabledCharCustomPartWrapper: !oT,
              CharCustomPartWrapperProfileEffect: "profileEffect" === TT
            }),
            onClick: () => {
              if (!oT) return NT = {
                uN: TT,
                fN: wT,
                missingRanks: GT,
                playerRanks: zw,
                canBuy: Pw
              }, void aT.NotificationProvider.showCustomPopup({
                body: TT => (0, pT.jsx)(ZT, {
                  ...NT,
                  closePopup: TT
                }),
                disableExitButton: !0
              });
              var NT;
              if (ow({
                  kind: "piece",
                  uN: TT,
                  fN: wT
                }), YT) ww((NT => {
                if (NT[TT] === wT) {
                  const wT = {
                    ...NT
                  };
                  return delete wT[TT], wT
                }
                return {
                  ...NT,
                  [TT]: wT
                }
              }));
              else {
                var dT;
                if (OT[TT] && Lw(TT), wT === Ww.current[TT]) return;
                (kw || null !== (dT = Aw.current) && void 0 !== dT && dT.isReady()) && ew(TT, wT, !0)
              }
            },
            children: ["profileEffect" === TT && (0, pT.jsx)(gT.d, {
              profileEffect: wT,
              name: qT.getPlayerName(),
              cosmetics: qT.getPlayerCosmetics()
            }), "profileEffect" !== TT && (0, pT.jsx)(iT.e, {
              uN: TT,
              fN: wT
            }), YT && (0, pT.jsx)(LT.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), NT && (0, pT.jsx)(LT.d, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, wT)
      }

      function Hw() {
        return (0, pT.jsxs)(pT.Fragment, {
          children: [!1, (0, pT.jsx)(nT, {
            wornOutfit: (0, DT.h)(Ww.current),
            onApply: TT => {
              Ew(TT)
            }
          }), (0, pT.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: nw.map((TT => {
              let [wT, NT] = TT;
              const {
                cosmetics: dT
              } = NT, yT = (0, ST.e)(NT), rT = (0, tT.u)(dT, iw), xT = !rT && function(TT, wT) {
                return Object.entries(wT).some((wT => {
                  let [NT, dT] = wT;
                  return (0, Fw.g)(TT, NT, dT)
                }))
              }(Kw, dT), YT = rT || xT, GT = (0, DT.e)(yT, OT), oT = !GT && (0, DT.e)(dT, Ww.current);
              return (0, pT.jsx)(Rw, {
                locked: xT,
                children: (0, pT.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: VT()("CharacterPresetCard", {
                    CharacterPresetCardActive: oT,
                    CharacterPresetCardTryingOn: GT
                  }),
                  onClick: () => {
                    ow({
                      kind: "characters",
                      setName: wT
                    }), YT && !(0, tT.y)(dT, iw) ? function(TT) {
                      (0, DT.e)(TT, OT) ? ww({}): ww({
                        ...TT
                      })
                    }(yT) : Ew(yT)
                  },
                  children: [(0, pT.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,eT.i)(wT)})`
                    }
                  }), YT && (0, pT.jsx)(LT.d, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, wT)
            }))
          }), nw.map((TT => {
            let [wT, {
              cosmetics: NT
            }] = TT;
            return (0, tT.y)(NT, iw) && (0, pT.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, tT.d)(NT).map((TT => {
                let [wT, NT] = TT;
                return Qw(wT, NT)
              }))
            }, wT)
          }))]
        })
      }

      function TN(TT) {
        return (0, pT.jsxs)(pT.Fragment, {
          children: [("cape" === TT || "nameColour" === TT) && !(0, WT.b)(zw) && (0, pT.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, pT.jsx)(kT.m, {}), PT((0, kT.w)(Date.now()).unlockWithKey), Pw && (0, pT.jsx)(fT.m, {
              onClick: () => {
                CT()
              },
              children: PT("general:getItNow")
            })]
          }), "characters" === TT && Hw(), "emote" === TT && (0, pT.jsx)(Gw, {
            emotes: qw.get("emote"),
            equippedEmoteIds: (0, tT.r)(Ww.current.emote, iw, jw),
            ownedPacks: iw,
            onUpdateLoadout: TT => {
              const wT = (0, AT.i)(TT);
              var NT;
              Ww.current = {
                ...Ww.current,
                emote: wT
              }, qT.setPlayerCosmetics("emote", wT), sT(), NT = wT, bw.current = NT, null !== lw.current && clearTimeout(lw.current), lw.current = setTimeout(gw, 350)
            },
            onEmoteSelected: TT => {
              mw(TT), ow({
                kind: "piece",
                uN: "emote",
                fN: TT
              })
            },
            onEquipPreviewSkin: () => {
              ! function(TT, wT) {
                for (const NT of hT.u)(0, ST.g)(NT) && TT(NT, "skin" === NT ? "skin_preview" : `${NT}_none`, !1);
                wT()
              }(ew, sT)
            }
          }), "characters" !== TT && "emote" !== TT && (wT = TT, (0, pT.jsxs)(pT.Fragment, {
            children: [!1, (0, pT.jsx)("div", {
              className: VT()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === wT
              }),
              children: qw.get(wT).map((TT => {
                let {
                  fN: NT,
                  hasColours: dT
                } = TT;
                return Qw(wT, NT, dT)
              }))
            })]
          }))]
        });
        var wT
      }
      return (0, pT.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, pT.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, pT.jsx)("div", {
            ref: Dw,
            className: "CharCustomisPartSelectorWrapper",
            ...Mw,
            children: oT.map((TT => (0, pT.jsxs)("section", {
              ref: fw(TT),
              className: VT()("CharCustomisationSection", {
                CharCustomisationSectionPending: !uw(TT)
              }),
              children: [(0, pT.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, pT.jsx)(LT.d, {
                  name: BT.B[TT]
                }), PT(BT.D[TT])]
              }), uw(TT) && TN(TT)]
            }, TT)))
          }), (0, pT.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [kw && (0, pT.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, pT.jsx)(cT.d, {
                cosmetics: {
                  ...Ww.current,
                  ...OT
                }
              })
            }), !kw && (0, pT.jsx)(UT.CharacterPreview, {
              ref: Aw,
              forcedCosmetics: OT,
              wY: hw.id,
              emotePlaySeq: hw.seq,
              nametag: pw,
              onReady: () => {
                for (const TT of hT.u) ew(TT, Ww.current[TT], !1)
              },
              onDrawn: TT => {
                var wT, NT;
                const dT = null === (wT = Aw.current) || void 0 === wT || null === (NT = wT.getDevTools()) || void 0 === NT ? void 0 : NT.canvas(),
                  yT = (TT, wT) => 0 === Object.keys(dw.current).length && JSON.stringify(qT.getPlayerCosmetics()) === TT && Uw.current.seq === wT.seq && null === Uw.current.id,
                  YT = JSON.stringify(qT.getPlayerCosmetics()),
                  GT = Uw.current;
                if (!rT.j || !TT || void 0 === dT || !yT(YT, GT)) return;
                const oT = (0, xT.h)(qT),
                  VT = Aw.current.hideNametag();
                (0, xT.e)(dT, oT, (() => yT(YT, GT))).catch((TT => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", TT)
                })).finally(VT)
              },
              onSetupFailed: () => {
                Xw(!0)
              }
            }), null !== Zw && (0, pT.jsx)(Vw, {
              uN: Zw.uN,
              fN: Zw.fN,
              colourGroup: Cw,
              onPickColour: TT => {
                tw(Zw, TT)
              }
            }), null !== Iw && (0, pT.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, pT.jsx)(Bw, {
                get: Iw
              })
            })]
          })]
        })
      })
    }))
  },
  37475: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(2496),
      yT = NT(1876);
    const rT = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(TT, wT) {
        TT !== this.userContext && this.sendHeld(), this.userContext = TT;
        for (const [dT, yT] of wT) this.pending.set(dT, yT);
        if (null !== this.timer) return;
        const NT = this.lastSentAt + 1100 - Date.now();
        NT <= 0 ? this.send(TT) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), NT), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(TT) {
        const wT = Array.from(this.pending, (TT => {
          let [wT, NT] = TT;
          return {
            uN: wT,
            fN: NT
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), yT.e.updateCosmetics(TT, wT).catch((TT => {
          console.error("Failed to update cosmetics", TT)
        }))
      }
    };

    function xT(TT, wT) {
      for (const [NT, dT] of wT) TT.setPlayerCosmetics(NT, dT);
      if (null === dT.gameBridge.latest("connectedGame").websocketUrl) rT.save(TT, wT);
      else
        for (const [NT, yT] of wT) dT.gameBridge.send("updateMyCosmetic", {
          uN: NT,
          fN: yT
        })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);