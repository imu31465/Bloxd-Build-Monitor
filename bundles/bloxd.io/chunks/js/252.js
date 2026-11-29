export const id = 252;
export const ids = [252, 611];
export const modules = {
  45481: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      CharacterCustomisationUI: () => NR
    });
    var fX = CX(58),
      aX = CX(3059),
      nX = CX(4721),
      AX = CX(4707),
      oX = CX(1213),
      iX = CX(1216),
      LX = CX(1189),
      cX = CX.n(LX),
      dX = CX(1329),
      hX = CX(663),
      PX = CX(658),
      GX = CX(1275),
      NX = CX(3191),
      eX = CX(1717),
      bX = CX(3643),
      QX = CX(38134),
      TX = CX(3194),
      uX = CX(4311),
      jX = CX(2188),
      SX = CX(1590),
      zX = CX(3224),
      WX = CX(3326),
      ZX = CX(23),
      JX = CX(3784),
      pX = CX(1649),
      BX = CX(2070);
    class VX {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(XX) {
        null !== XX && XX !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = XX)
      }
      isFor(XX) {
        return null === this.accountId || this.accountId === XX
      }
      overlay(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return XX.map(((XX, CX) => {
          var fX, aX;
          return null !== (fX = null !== (aX = this.slots.get(CX)) && void 0 !== aX ? aX : RX.get(CX)) && void 0 !== fX ? fX : XX
        }))
      }
    }
    class MX extends JX.e {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new VX;
        super("saved outfits", (async RX => {
          const CX = XX.isFor(RX.whamm),
            fX = new Map(XX.slots),
            aX = await pX.b.getSavedOutfits(RX);
          return CX ? XX.overlay(aX, fX) : aX
        })), this.unsaved = XX, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(XX, RX) {
        var CX, fX;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(XX)) || this.unsaved.before.set(XX, null !== (CX = null === (fX = this.getState().data) || void 0 === fX ? void 0 : fX[XX]) && void 0 !== CX ? CX : {});
        this.unsaved.slots.set(XX, RX), this.update((CX => CX.map(((CX, fX) => fX === XX ? RX : CX)))), this.sending || this.sendUnsaved()
      }
      clear(XX) {
        this.save(XX, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let XX = !1;
        for (; this.unsaved.slots.size > 0;) {
          const CX = new Map(this.unsaved.slots);
          let fX = this.getState().accountId;
          try {
            const XX = await iX.userContextManager.getCurrentUserContext();
            if (fX = XX.whamm, this.unsaved.moveTo(XX.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: RX,
              data: aX
            } = this.getState();
            let nX = aX;
            RX === XX.whamm && null !== nX || (nX = this.unsaved.overlay(await pX.b.getSavedOutfits(XX)), this.refresh()), await pX.b.setSavedOutfits(XX, nX), this.unsaved.isFor(XX.whamm) && nX.forEach(((XX, RX) => {
              const fX = this.unsaved.slots.get(RX);
              void 0 === fX || fX === CX.get(RX) ? this.unsaved.before.delete(RX) : this.unsaved.before.set(RX, XX)
            }))
          } catch (RX) {
            if (console.error("Failed to save outfits", RX), this.getState().accountId === fX && [...this.unsaved.slots].every((XX => {
                let [RX, fX] = XX;
                return CX.get(RX) === fX
              }))) {
              const RX = [...CX.values()].every(QX.e);
              BX.j.showMessage({
                translationKey: RX ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const fX = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((XX => XX.map(((XX, RX) => {
                var CX;
                return null !== (CX = fX.get(RX)) && void 0 !== CX ? CX : XX
              })))), XX = !0
            }
          }
          for (const [XX, RX] of CX) this.unsaved.slots.get(XX) === RX && this.unsaved.slots.delete(XX)
        }
        this.sending = !1, XX && this.refresh()
      }
    }
    const UX = new MX;
    var FX = CX(45487),
      xX = CX(1711),
      yX = CX(3305),
      kX = CX(4131),
      mX = CX(4305),
      vX = CX(3248),
      KX = CX(1482);
    CX(35535), CX(4314);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    var qX = CX(3228),
      lX = CX(4327),
      YX = CX(4329),
      DX = CX(1517),
      IX = CX(3374),
      wX = CX(1503),
      HX = CX(1373);

    function sX(XX) {
      let {
        wornOutfit: RX,
        onApply: CX,
        onOverwrite: aX,
        onDelete: nX
      } = XX;
      const {
        t: AX
      } = (0, GX.E)(), {
        accountId: iX,
        data: LX
      } = (0, JX.j)(UX, !1), {
        userContext: dX
      } = (0, oX.e)();
      async function hX(XX, RX) {
        const CX = await wX.NotificationProvider.showPromptPopup({
            title: "homePage:deleteOutfitConfirm",
            confirmText: "general:delete",
            cancelText: "general:cancel",
            destructive: !0
          }).getResult(),
          {
            accountId: fX,
            data: aX
          } = UX.getState();
        var AX, oX;
        !0 === CX && fX === iX && null !== aX && (AX = aX[XX], oX = RX, (0, QX.d)(AX, oX) && (0, QX.d)(oX, AX)) && (UX.clear(XX), nX(XX))
      }
      return (0, fX.useEffect)((() => {
        UX.ensureLoaded()
      }), []), null === LX || iX !== dX.whamm ? null : (0, HX.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, HX.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, HX.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: AX("homePage:myOutfits")
          })
        }), (0, HX.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: LX.map(((XX, fX) => {
            const nX = (0, QX.e)(XX);
            return (0, HX.jsxs)("div", {
              className: cX()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !nX
              }),
              children: [(0, HX.jsxs)("div", {
                ...(0, SX.X)(),
                role: nX ? "button" : "link",
                "data-pad-focusable": !0,
                className: cX()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: nX,
                  CharacterPresetCardActive: !nX && (0, QX.d)(XX, RX)
                }),
                onClick: () => {
                  nX ? UX.save(fX, RX) : CX(XX)
                },
                children: [nX && (0, HX.jsxs)(HX.Fragment, {
                  children: [(0, HX.jsx)(KX.c, {
                    name: "plus"
                  }), AX("homePage:saveOutfit")]
                }), !nX && (0, HX.jsxs)(HX.Fragment, {
                  children: [(0, HX.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, HX.jsx)(IX.c, {
                      cosmetics: XX
                    })
                  }), (0, HX.jsx)(SX.R, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, QX.d)(RX, XX) || (UX.save(fX, RX), aX(fX, XX))
                    },
                    children: AX("general:save")
                  })]
                })]
              }), !nX && (0, HX.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": AX("general:delete"),
                title: AX("general:delete"),
                onClick: () => {
                  hX(fX, XX)
                },
                children: (0, HX.jsx)(KX.c, {
                  name: "trash-can"
                })
              })]
            }, fX)
          }))
        })]
      })
    }
    var OX = CX(395),
      gX = CX(1512);

    function EX() {
      (0, zX.p)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function tX(XX) {
      let {
        Aa: RX,
        oa: CX,
        missingRanks: fX,
        playerRanks: aX,
        canBuy: nX,
        closePopup: AX
      } = XX;
      const {
        t: oX
      } = (0, GX.E)(), iX = (0, WX.p)(Date.now()), LX = PX.q.find((XX => aX.includes(XX.rank))), cX = oX((void 0 === LX ? iX : (0, WX.j)(LX.id)).nameKey), {
        title: dX,
        subtitle: NX,
        textOpts: eX,
        soldRankUnlocks: bX
      } = function(XX, RX, CX, fX) {
        const aX = XX.find((XX => !(0, PX.j)(PX.q, XX)));
        if (void 0 === aX) return {
          title: CX.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === aX) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: fX
            }
          },
          soldRankUnlocks: !1
        };
        const nX = {
          rank: hX.l[aX].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: RX.some(hX.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: nX,
            subtitle: {
              ...nX,
              tierRank: fX
            }
          },
          soldRankUnlocks: !1
        }
      }(fX, aX, iX, cX), QX = nX && bX;
      return (0, HX.jsx)(gX.g, {
        className: "RankLockedCosmeticPopup",
        title: dX,
        subtitle: NX,
        textOpts: eX,
        confirm: QX ? {
          text: "general:getItNow",
          onClick: () => {
            AX(), EX()
          }
        } : {
          text: "general:ok",
          onClick: AX
        },
        cancel: QX ? {
          text: "general:cancel",
          onClick: AX
        } : void 0,
        children: (0, HX.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, HX.jsx)(YX.c, {
            Aa: RX,
            oa: CX
          })
        })
      })
    }
    var rX = CX(37816);

    function XR(XX, RX, CX) {
      return !(0, yX.v)(XX, RX) && !(0, yX.G)(XX, RX, CX)
    }

    function RR(XX, RX) {
      return !(0, yX.C)(XX, RX)
    }

    function CR(XX) {
      return xX.p.find((RX => (0, xX.f)(RX) === XX))
    }

    function fR(XX, RX, CX) {
      var fX;
      if (!XR(XX, RX, CX)) return null;
      const aX = (0, NX.j)(XX, RX).cosmeticPack;
      return xX.s.includes(aX) ? aX : null !== (fX = (0, yX.d)(XX, RX).find((XX => xX.s.includes(XX)))) && void 0 !== fX ? fX : null
    }

    function aR(XX, RX, CX) {
      const fX = function(XX, RX) {
          for (const [fX, aX] of Object.entries(eX.b)) {
            var CX;
            if (!(0, QX.d)(aX.cosmetics, XX) || !RR(aX.cosmetics, RX)) continue;
            const nX = null !== (CX = CR(fX)) && void 0 !== CX ? CX : aX.cosmeticPack;
            if (Object.entries(aX.cosmetics).every((XX => {
                let [CX, fX] = XX;
                return !XR(CX, fX, RX) || (0, yX.b)(nX, CX, fX)
              })) && xX.s.includes(nX)) return nX
          }
          return null
        }(RX, CX),
        aX = null === fX ? [] : [{
          kind: "characters",
          pack: fX
        }],
        nX = "characters" === XX ? dX.w : [XX, ...dX.w.filter((RX => RX !== XX))];
      for (const AX of nX) {
        const XX = RX[AX];
        if (void 0 === XX || null !== fX && (0, yX.b)(fX, AX, XX)) continue;
        const nX = fR(AX, XX, CX);
        if (null === nX) continue;
        const oX = void 0 === (0, xX.f)(nX) ? -1 : aX.findIndex((XX => XX.pack === nX)); - 1 === oX ? aX.push({
          kind: AX,
          pack: nX
        }) : aX[oX] = {
          kind: "characters",
          pack: nX
        }
      }
      return aX
    }
    var nR = CX(3091);
    const AR = {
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
      aura: "homePage:getTriedOnAura"
    };

    function oR(XX) {
      let {
        gets: RX
      } = XX;
      const {
        t: CX
      } = (0, GX.E)();
      return (0, HX.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: RX.map((XX => {
          let {
            kind: RX,
            pack: fX
          } = XX;
          return (0, HX.jsxs)(SX.n, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, kX.k)(fX, "triedOnGet")
            },
            children: [(0, HX.jsx)(KX.c, {
              name: "store"
            }), "characters" === RX ? CX("homePage:getPack", {
              name: (0, nR.h)(fX)
            }) : CX(AR[RX])]
          }, RX + fX)
        }))
      })
    }
    var iR = CX(3631),
      LR = CX(3639);

    function cR(XX, RX, CX) {
      return null !== XX && !(0, iR.e)(LR.d, RX, CX, XX.collected, XX.ownedPacks)
    }

    function dR(XX) {
      let {
        locked: RX,
        children: CX
      } = XX;
      return RX ? (0, HX.jsx)(hR, {
        children: CX
      }) : CX
    }

    function hR(XX) {
      var RX;
      let {
        children: CX
      } = XX;
      const {
        t: fX
      } = (0, GX.E)(), {
        userContext: aX
      } = (0, oX.e)(), nX = null !== (RX = aX.dailyDrop) && void 0 !== RX && RX.hidden ? fX("dailyDrop:lockedFromHidden") : fX("dailyDrop:lockedFrom");
      return (0, HX.jsx)(DX.e, {
        tooltipInner: (0, HX.jsx)(HX.Fragment, {
          children: nX
        }),
        children: CX
      })
    }

    function PR(XX) {
      let {
        pack: RX,
        ownedPacks: CX,
        showStoreLink: fX = !1,
        children: aX
      } = XX;
      const {
        t: nX
      } = (0, GX.E)(), AX = xX.c[RX].purchasable && !CX.includes(RX) && xX.s.includes(RX), oX = kX.n[RX];
      return (0, HX.jsxs)("div", {
        className: cX()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: AX
        }),
        children: [oX && (0, HX.jsx)(oX, {}), (0, HX.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, HX.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, nR.h)(RX)
          }), (AX || fX) && (0, HX.jsxs)(SX.D, {
            onClick: () => {
              AX ? (0, kX.k)(RX) : (0, zX.p)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, HX.jsx)(KX.c, {
              name: "store"
            }), " ", nX("general:viewInShop")]
          })]
        }), AX && "bee" === RX && (0, HX.jsx)(kX.e, {}), aX]
      })
    }

    function GR(XX) {
      let {
        equippedEmoteIds: RX,
        ownedPacks: CX,
        canBuy: fX,
        onUpdateLoadout: aX,
        onEmoteSelected: nX,
        onEquipPreviewSkin: AX
      } = XX;
      const {
        t: oX
      } = (0, GX.E)(), iX = new Set(RX), LX = new Map, hX = Object.keys(NX.f.emote).sort(((XX, RX) => {
        var CX, fX, aX, nX;
        return (null !== (CX = null === (fX = (0, NX.j)("emote", XX)) || void 0 === fX ? void 0 : fX.clientIdx) && void 0 !== CX ? CX : 0) - (null !== (aX = null === (nX = (0, NX.j)("emote", RX)) || void 0 === nX ? void 0 : nX.clientIdx) && void 0 !== aX ? aX : 0)
      })).filter((XX => {
        const RX = (0, NX.k)("emote", XX),
          aX = (0, yX.G)("emote", XX, CX);
        return !(RX.purchasable && !aX && !fX) && (RX.clientSelectable || aX)
      }));
      for (const cX of hX) {
        const XX = (0, NX.j)("emote", cX).cosmeticPack;
        LX.has(XX) || LX.set(XX, []), LX.get(XX).push(cX)
      }
      const PX = Array.from(LX.keys());
      return (0, HX.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, HX.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, HX.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: oX("emotes:equippedCount", {
              count: RX.length,
              max: dX.m
            })
          }), (0, HX.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: oX("emotes:loadoutHint")
          })]
        }), PX.map((XX => {
          const fX = LX.get(XX);
          return (0, HX.jsx)(PR, {
            pack: XX,
            ownedPacks: CX,
            children: (0, HX.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: fX.map((XX => {
                var fX;
                const AX = RX.indexOf(XX),
                  LX = -1 !== AX,
                  hX = RX.length >= dX.m,
                  PX = XR("emote", XX, CX),
                  GX = PX || !LX && hX,
                  NX = (0, TX.h)(XX);
                return (0, HX.jsxs)("div", {
                  className: cX()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: LX
                  }),
                  onClick: () => {
                    nX(XX)
                  },
                  children: [(0, HX.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, HX.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,lX.e)("emote",XX)})`
                      },
                      "aria-hidden": !0
                    }), (0, HX.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (fX = null === NX || void 0 === NX ? void 0 : NX.displayName) && void 0 !== fX ? fX : XX
                    })]
                  }), (0, HX.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [LX && (0, HX.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: AX + 1
                    }), PX && (0, HX.jsx)(KX.c, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, HX.jsx)(DX.e, {
                      tooltipInner: (0, HX.jsx)(HX.Fragment, {
                        children: oX(LX ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, HX.jsx)("div", {
                        className: cX()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: GX,
                          EmoteCustomPartToggleEquipped: LX
                        }),
                        onClick: CX => {
                          CX.stopPropagation(), GX || function(XX) {
                            iX.has(XX) ? aX(RX.filter((RX => RX !== XX))) : RX.length >= dX.m || aX([...RX, XX])
                          }(XX)
                        },
                        children: (0, HX.jsx)(KX.c, {
                          name: LX ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, XX)
              }))
            })
          }, XX)
        }))]
      })
    }
    const NR = (0, fX.memo)((function(XX) {
      var RX, CX;
      let {
        selectedTab: LX
      } = XX;
      const TX = "characters" === LX ? "skin" : LX,
        {
          t: zX
        } = (0, GX.E)(),
        {
          userContext: JX,
          isUserContextUpdating: pX
        } = (0, oX.e)(),
        BX = (0, aX.b)(),
        {
          gameState: VX
        } = (0, ZX.n)(["gameState"]),
        [MX, kX] = (0, fX.useState)({}),
        lX = (0, fX.useRef)(MX);
      lX.current = MX;
      const [DX, IX] = (0, fX.useState)({}), [gX, fR] = (0, fX.useState)(null), {
        previewEmote: nR,
        triggerEmote: AR
      } = (0, uX.c)(), iR = (0, fX.useRef)(dX.w.reduce(((XX, RX) => (XX[RX] = (0, bX.d)(RX), XX)), {})), LR = (0, fX.useRef)(!1), hR = (0, fX.useRef)(null), NR = (0, fX.useRef)(nR);
      NR.current = nR;
      const eR = (0, fX.useRef)(null),
        bR = (0, fX.useRef)(null);

      function QR() {
        null !== eR.current && (clearTimeout(eR.current), eR.current = null);
        const XX = bR.current;
        null !== XX && (bR.current = null, (0, rX.b)(JX, [
          ["emote", XX]
        ]))
      }

      function TR(XX, RX, CX) {
        var fX, aX, nX;
        iR.current = {
          ...iR.current,
          [XX]: RX
        }, BX(), CX && ((0, rX.b)(JX, [
          [XX, RX]
        ]), fR(null));
        const AX = (0, NX.j)(XX, RX);
        if (null !== AX && void 0 !== AX && AX.colourGroup && null !== (fX = xX.c[AX.cosmeticPack].colourGroups) && void 0 !== fX && null !== (aX = fX[AX.colourGroup]) && void 0 !== aX && aX.showSwatchSelector) {
          const CX = (0, NX.h)(RX);
          CX && IX((RX => ({
            ...RX,
            [`${AX.cosmeticPack}_${XX}_${AX.colourGroup}`]: parseInt(CX[1])
          })))
        }
        null !== (nX = hR.current) && void 0 !== nX && nX.isReady() && hR.current.updateCosmetic(XX, RX)
      }

      function uR(XX) {
        kX((RX => {
          const CX = {
            ...RX
          };
          return delete CX[XX], CX
        }))
      }

      function jR(XX, RX) {
        let {
          undoable: CX
        } = RX;
        Object.keys(MX).length > 0 && kX({});
        const fX = function(XX, RX, CX, fX) {
          return Object.entries(XX).filter((XX => {
            let [aX, nX] = XX;
            return RX[aX] !== nX && !XR(aX, nX, CX) && !fX(aX, nX)
          }))
        }(XX, iR.current, SR, ((XX, RX) => cR(zR, XX, RX)));
        CX ? fX.length > 0 && fR({
          kind: "worn",
          outfit: (0, QX.g)(iR.current)
        }) : fR(null);
        for (const [aX, nX] of fX) TR(aX, nX, !1);
        fX.length > 0 && (0, rX.b)(JX, fX)
      }(0, jX.d)("cosmeticsUpdated", (XX => {
        let RX = !1;
        for (const {
            local: CX,
            Aa: fX,
            oa: aX
          }
          of XX) {
          if (!CX) return;
          RX = !0, LR.current || TR(fX, aX, !1), BX()
        }
        RX && (LR.current = !0)
      })), (0, fX.useEffect)((() => {
        if (!pX) {
          for (const [XX, RX] of Object.entries(JX.getPlayerCosmetics())) TR(XX, RX, !1);
          BX()
        }
      }), [pX]), (0, fX.useEffect)((() => () => {
        QR()
      }), []);
      const SR = JX.getOwnedCosmeticPacks(),
        zR = function(XX, RX) {
          return null === XX ? null : {
            collected: new Set(XX.collected),
            ownedPacks: RX
          }
        }(JX.dailyDrop, SR),
        WR = (0, qX.usePurchasesAllowed)(),
        ZR = JX.getPlayerRanks(),
        JR = JX === iX.NULL_USER_CONTEXT ? "" : JX.getPlayerName(),
        pR = null !== (RX = null !== (CX = MX.nameColour) && void 0 !== CX ? CX : JX.getPlayerCosmetics().nameColour) && void 0 !== RX ? RX : hX.b,
        BR = (0, fX.useMemo)((() => ({
          name: JR,
          ranks: ZR,
          nameColour: pR
        })), [JR, ZR, pR]),
        VR = Object.keys(NX.f[TX]).filter((XX => {
          const RX = (0, NX.k)(TX, XX),
            CX = (0, yX.G)(TX, XX, SR);
          return !(RX.purchasable && !CX && !WR) && (RX.clientSelectable || CX)
        })).sort(((XX, RX) => {
          var CX, fX, aX, nX;
          return (null !== (CX = null === (fX = (0, NX.j)(TX, XX)) || void 0 === fX ? void 0 : fX.clientIdx) && void 0 !== CX ? CX : 0) - (null !== (aX = null === (nX = (0, NX.j)(TX, RX)) || void 0 === nX ? void 0 : nX.clientIdx) && void 0 !== aX ? aX : 0)
        })),
        MR = new Map;
      for (const fX of VR) {
        var UR;
        const XX = null === (UR = (0, NX.j)(TX, fX)) || void 0 === UR ? void 0 : UR.cosmeticPack;
        MR.has(XX) || MR.set(XX, []), MR.get(XX).push(fX)
      }
      const FR = function(XX, RX) {
          const CX = new Set,
            fX = new Set;
          for (const [aX, nX] of Object.entries(NX.f[XX])) {
            if (void 0 === nX.colourGroup) continue;
            const AX = `${nX.cosmeticPack}_${nX.colourGroup}`;
            (XR(XX, aX, RX) ? fX : CX).add(AX)
          }
          return new Set([...CX].filter((XX => fX.has(XX))))
        }(TX, SR),
        xR = new Map;
      for (const [fX, aX] of MR) {
        const XX = [],
          RX = new Map;
        for (const fX of aX) {
          var yR, kR;
          const CX = null !== (yR = null === (kR = (0, NX.j)(TX, fX)) || void 0 === kR ? void 0 : kR.colourGroup) && void 0 !== yR ? yR : null;
          RX.has(CX) || (RX.set(CX, []), XX.push(CX)), RX.get(CX).push(fX)
        }
        const CX = XX.map((XX => {
          var CX;
          const aX = RX.get(XX),
            nX = XX ? null === (CX = xX.c[fX].colourGroups) || void 0 === CX ? void 0 : CX[XX] : void 0,
            AX = !0 === (null === nX || void 0 === nX ? void 0 : nX.showSwatchSelector) && !FR.has(`${fX}_${XX}`);
          if (AX && nX) {
            var oX;
            const RX = null !== (oX = DX[`${fX}_${TX}_${XX}`]) && void 0 !== oX ? oX : (0, xX.i)(nX.colours);
            return {
              groupName: XX,
              showSwatch: AX,
              cosmetics: aX.filter((XX => {
                const CX = (0, NX.h)(XX);
                return !CX || RX.toString() === CX[1].toString()
              }))
            }
          }
          return {
            groupName: XX,
            cosmetics: aX,
            showSwatch: AX
          }
        }));
        xR.set(fX, CX)
      }
      const mR = Array.from(MR.keys()),
        vR = new Map;
      for (const [fX, aX] of Object.entries(eX.b)) {
        const XX = xX.c[aX.cosmeticPack],
          RX = (0, yX.C)(aX.cosmetics, SR),
          CX = void 0 !== CR(fX);
        (XX.clientSelectable || CX || RX) && ((!XX.purchasable || RX || WR) && (vR.has(aX.cosmeticPack) || vR.set(aX.cosmeticPack, []), vR.get(aX.cosmeticPack).push([fX, aX])))
      }
      const KR = Array.from(vR.keys()),
        qR = WR ? aR(LX, MX, SR) : [],
        [lR, YR] = (0, fX.useState)(!1);
      return !lR && (qR.length > 0 || null !== gX) && YR(!0), (0, HX.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === TX || "nameColour" === TX) && !(0, PX.e)(ZR) && (0, HX.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, HX.jsx)(KX.c, {
            name: "bolt"
          }), zX((0, WX.p)(Date.now()).unlockWithKey), WR && (0, HX.jsx)(SX.n, {
            onClick: () => {
              EX()
            },
            children: zX("general:getItNow")
          })]
        }), (0, HX.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === LX && (0, HX.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, HX.jsx)(sX, {
              wornOutfit: (0, QX.g)(iR.current),
              onApply: XX => {
                jR(XX, {
                  undoable: !0
                })
              },
              onOverwrite: (XX, RX) => {
                fR({
                  kind: "slot",
                  slot: XX,
                  outfit: RX
                })
              },
              onDelete: XX => {
                fR((RX => "slot" === (null === RX || void 0 === RX ? void 0 : RX.kind) && RX.slot === XX ? null : RX))
              }
            }), KR.map((XX => {
              const RX = vR.get(XX);
              return (0, HX.jsx)(PR, {
                pack: XX,
                ownedPacks: SR,
                showStoreLink: !xX.r.includes(XX) && RX.some((XX => {
                  let [, {
                    cosmetics: RX
                  }] = XX;
                  return RR(RX, SR)
                })),
                children: (0, HX.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: RX.map((XX => {
                    let [RX, {
                      cosmetics: CX
                    }] = XX;
                    const fX = RR(CX, SR),
                      aX = !fX && function(XX, RX) {
                        return Object.entries(RX).some((RX => {
                          let [CX, fX] = RX;
                          return cR(XX, CX, fX)
                        }))
                      }(zR, CX),
                      nX = fX || aX,
                      AX = (0, QX.d)(CX, MX),
                      oX = !AX && (0, QX.d)(CX, iR.current);
                    return (0, HX.jsx)(dR, {
                      locked: aX,
                      children: (0, HX.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: cX()("CharacterPresetCard", {
                          CharacterPresetCardActive: oX,
                          CharacterPresetCardTryingOn: AX
                        }),
                        onClick: () => {
                          nX ? function(XX) {
                            (0, QX.d)(XX, MX) ? kX({}): kX({
                              ...XX
                            })
                          }(CX) : jR(CX, {
                            undoable: !0
                          })
                        },
                        children: [(0, HX.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,vX.g)(RX)})`
                          }
                        }), nX && (0, HX.jsx)(KX.c, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, RX)
                  }))
                })
              }, XX)
            }))]
          }), "emote" === LX && (0, HX.jsx)(GR, {
            equippedEmoteIds: (0, bX.g)(iR.current.emote),
            ownedPacks: SR,
            canBuy: WR,
            onUpdateLoadout: XX => {
              const RX = (0, bX.k)(XX);
              var CX;
              iR.current = {
                ...iR.current,
                emote: RX
              }, JX.setPlayerCosmetics("emote", RX), BX(), CX = RX, bR.current = CX, null !== eR.current && clearTimeout(eR.current), eR.current = setTimeout(QR, 350)
            },
            onEmoteSelected: AR,
            onEquipPreviewSkin: () => {
              ! function(XX, RX) {
                for (const CX of dX.w)(0, eX.d)(CX) && XX(CX, "skin" === CX ? "skin_preview" : `${CX}_none`, !1);
                RX()
              }(TR, BX)
            }
          }), "characters" !== LX && "emote" !== LX && (0, HX.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, mR.map((XX => {
              const RX = xR.get(XX);
              return (0, HX.jsx)(PR, {
                pack: XX,
                ownedPacks: SR,
                children: RX.map((RX => {
                  var CX;
                  let {
                    groupName: fX,
                    cosmetics: aX,
                    showSwatch: nX
                  } = RX;
                  const AX = fX ? null === (CX = xX.c[XX].colourGroups) || void 0 === CX ? void 0 : CX[fX] : void 0,
                    oX = `${XX}_${TX}_${fX}`;
                  return (0, HX.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [nX && AX && (0, HX.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...AX.colours.map(((XX, RX) => ({
                        color: XX,
                        index: RX
                      })))].sort(((XX, RX) => XX.color.order - RX.color.order)).map((RX => {
                        var CX;
                        let {
                          color: aX,
                          index: nX
                        } = RX;
                        return (0, HX.jsx)("div", {
                          className: cX()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (CX = DX[oX]) && void 0 !== CX ? CX : (0, xX.i)(AX.colours)) === nX
                          }),
                          style: {
                            backgroundColor: `rgb(${aX.rbg.join(",")})`
                          },
                          onClick: () => {
                            var RX;
                            IX((XX => ({
                              ...XX,
                              [oX]: nX
                            })));
                            const CX = MX[TX],
                              aX = CX ? (0, NX.j)(TX, CX) : null,
                              AX = (null === aX || void 0 === aX ? void 0 : aX.cosmeticPack) === XX,
                              iX = AX ? CX : iR.current[TX],
                              LX = AX ? aX : (0, NX.j)(TX, iX);
                            if ((null === LX || void 0 === LX ? void 0 : LX.cosmeticPack) !== XX) return;
                            if ((null !== (RX = null === LX || void 0 === LX ? void 0 : LX.colourGroup) && void 0 !== RX ? RX : null) !== fX) return;
                            const cX = (0, NX.h)(iX);
                            if (cX) {
                              const XX = `${TX}_${cX[0]}_${nX}`;
                              XR(TX, XX, SR) || cR(zR, TX, XX) ? kX((RX => ({
                                ...RX,
                                [TX]: XX
                              }))) : (AX && uR(TX), TR(TX, XX, !0))
                            }
                          }
                        }, aX.rbg.join())
                      }))
                    }), aX.map((XX => {
                      const RX = XX === iR.current[TX],
                        CX = MX[TX] === XX,
                        fX = XR(TX, XX, SR),
                        aX = !fX && cR(zR, TX, XX),
                        nX = fX || aX,
                        AX = nX || RX ? [] : function(XX, RX, CX) {
                          if ("cape" === XX) {
                            const {
                              needsSuperRankPerks: XX,
                              rank: fX
                            } = hX.i[RX];
                            return [...XX && !(0, PX.e)(CX) ? [PX.r.rank] : [], ...void 0 === fX || CX.includes(fX) ? [] : [fX]]
                          }
                          return "nameColour" !== XX || (0, OX.we)(CX, RX) ? [] : [PX.r.rank]
                        }(TX, XX, ZR),
                        oX = 0 === AX.length;
                      return (0, HX.jsx)(dR, {
                        locked: aX,
                        children: (0, HX.jsxs)("div", {
                          "data-pad-focusable": !0,
                          className: cX()("CharCustomPartWrapper", {
                            SelectedCharCustomPartWrapper: RX && !CX,
                            TryingOnCharCustomPartWrapper: CX,
                            DisabledCharCustomPartWrapper: !oX,
                            CharCustomPartWrapperProfileEffect: "profileEffect" === TX
                          }),
                          onClick: () => {
                            if (!oX) return RX = {
                              Aa: TX,
                              oa: XX,
                              missingRanks: AX,
                              playerRanks: ZR,
                              canBuy: WR
                            }, void wX.NotificationProvider.showCustomPopup({
                              body: XX => (0, HX.jsx)(tX, {
                                ...RX,
                                closePopup: XX
                              }),
                              disableExitButton: !0
                            });
                            var RX;
                            if (nX) kX((RX => {
                              if (RX[TX] === XX) {
                                const XX = {
                                  ...RX
                                };
                                return delete XX[TX], XX
                              }
                              return {
                                ...RX,
                                [TX]: XX
                              }
                            }));
                            else {
                              var CX;
                              if (MX[TX] && uR(TX), XX === iR.current[TX]) return;
                              null !== (CX = hR.current) && void 0 !== CX && CX.isReady() && TR(TX, XX, !0)
                            }
                          },
                          children: ["profileEffect" === TX ? (0, HX.jsx)(mX.c, {
                            profileEffect: XX,
                            name: JX.getPlayerName(),
                            cosmetics: JX.getPlayerCosmetics()
                          }) : (0, HX.jsx)(YX.c, {
                            Aa: TX,
                            oa: XX
                          }), nX && (0, HX.jsx)(KX.c, {
                            name: "lock",
                            className: "LockedCosmeticIcon"
                          })]
                        })
                      }, XX)
                    }))]
                  }, null !== fX && void 0 !== fX ? fX : "ungrouped")
                }))
              }, XX)
            }))]
          }), (0, HX.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, HX.jsx)(FX.CharacterPreview, {
              ref: hR,
              forcedCosmetics: MX,
              Qo: nR.id,
              emotePlaySeq: nR.seq,
              nametag: BR,
              onReady: () => {
                for (const XX of dX.w) TR(XX, iR.current[XX], !1)
              },
              onDrawn: XX => {
                var RX, CX;
                const fX = null === (RX = hR.current) || void 0 === RX || null === (CX = RX.getDevTools()) || void 0 === CX ? void 0 : CX.canvas(),
                  aX = (XX, RX) => 0 === Object.keys(lX.current).length && JSON.stringify(JX.getPlayerCosmetics()) === XX && NR.current.seq === RX.seq && null === NR.current.id,
                  oX = JSON.stringify(JX.getPlayerCosmetics()),
                  iX = NR.current;
                if (!nX.p || !XX || void 0 === fX || !aX(oX, iX)) return;
                const LX = (0, AX.d)(JX),
                  cX = hR.current;
                cX.setNametagShown(!1), (0, AX.b)(fX, LX, (() => aX(oX, iX))).catch((XX => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", XX)
                })).finally((() => {
                  cX.setNametagShown(!0)
                }))
              }
            }), lR && (0, HX.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [qR.length > 0 && (0, HX.jsx)(oR, {
                gets: qR
              }), gX && (0, HX.jsxs)(SX.d, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === gX.kind ? jR(gX.outfit, {
                    undoable: !1
                  }) : (UX.save(gX.slot, gX.outfit), fR(null))
                },
                children: [(0, HX.jsx)(KX.c, {
                  name: "rotate-left"
                }), zX("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  45487: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      CharacterPreview: () => PX
    });
    var fX = CX(58),
      aX = CX(3886),
      nX = CX(1329),
      AX = CX(3643),
      oX = CX(35535),
      iX = CX(4841),
      LX = CX(1373);
    let cX = null;
    const dX = [],
      hX = .6 * Math.PI,
      PX = (0, fX.memo)((0, fX.forwardRef)((function(XX, RX) {
        let {
          onReady: CX,
          onDrawn: PX,
          onSetupFailed: GX,
          owner: NX = "other",
          framing: eX = "player",
          forcedCosmetics: bX,
          Qo: QX,
          emotePlaySeq: TX,
          turntableFromYaw: uX = null,
          nametag: jX
        } = XX;
        const SX = (0, fX.useRef)(null),
          {
            width: zX,
            height: WX
          } = (0, aX.c)(SX),
          ZX = (0, fX.useRef)({
            width: zX,
            height: WX
          });
        ZX.current = {
          width: zX,
          height: WX
        };
        const JX = (0, fX.useRef)(null),
          pX = (0, fX.useRef)({}),
          BX = (0, fX.useRef)({}),
          [VX, MX] = (0, fX.useState)(!1),
          UX = (0, fX.useRef)(CX);
        UX.current = CX;
        const FX = (0, fX.useRef)(PX);
        FX.current = PX;
        const xX = (0, fX.useRef)(GX);
        xX.current = GX;
        const yX = (0, fX.useRef)(null),
          kX = (0, fX.useRef)(!1),
          mX = (0, fX.useRef)(jX);
        mX.current = jX;
        const vX = (0, fX.useRef)(!0),
          KX = (0, fX.useRef)(!1),
          qX = (0, fX.useCallback)((() => {
            const XX = JX.current;
            if (!XX || !FX.current || kX.current || !KX.current) return;
            const RX = {};
            yX.current = RX, queueMicrotask((() => {
              if (yX.current !== RX) return;
              const CX = Promise.all(nX.w.map((RX => XX.untilDrawn(RX)))).then((() => !0), (XX => (console.error("Failed to draw the character preview", XX), !1))),
                fX = new Promise((XX => {
                  setTimeout((() => {
                    XX(!1)
                  }), 1e4)
                }));
              Promise.race([CX, fX]).then((CX => {
                const fX = FX.current;
                JX.current === XX && yX.current === RX && !kX.current && fX && (kX.current = !0, fX(CX))
              }))
            }))
          }), []);
        return (0, fX.useImperativeHandle)(RX, (() => {
          const XX = (XX, RX) => {
            var CX;
            (pX.current[XX] = RX, null !== bX && void 0 !== bX && bX[XX]) || (null === (CX = JX.current) || void 0 === CX || CX.setCosmetic(XX, RX), qX())
          };
          return {
            updateCosmetic: XX,
            setAllCosmetics(RX) {
              for (const fX of nX.w) {
                var CX;
                XX(fX, null !== (CX = RX[fX]) && void 0 !== CX ? CX : (0, AX.d)(fX))
              }
            },
            isReady() {
              var XX, RX;
              return null !== (XX = null === (RX = JX.current) || void 0 === RX ? void 0 : RX.isReady()) && void 0 !== XX && XX
            },
            resetCamera() {
              var XX;
              null === (XX = JX.current) || void 0 === XX || XX.resetCamera()
            },
            setOrbit(XX) {
              var RX;
              null === (RX = JX.current) || void 0 === RX || RX.setOrbit(XX)
            },
            turnCamera(XX) {
              var RX;
              const CX = oX.b[eX];
              null === (RX = JX.current) || void 0 === RX || RX.setOrbit({
                ...CX,
                yaw: CX.yaw + XX
              })
            },
            async ensureReadyForCapture(XX) {
              var RX;
              await (null === (RX = JX.current) || void 0 === RX ? void 0 : RX.untilDrawn(XX))
            },
            getDevTools() {
              var XX;
              return null !== (XX = JX.current) && void 0 !== XX && XX.isReady() ? JX.current.dev : null
            },
            setNametagShown(XX) {
              var RX, CX;
              vX.current = XX, null === (RX = JX.current) || void 0 === RX || RX.setNametag(XX && null !== (CX = mX.current) && void 0 !== CX ? CX : null)
            }
          }
        }), [bX, eX, qX]), (0, fX.useEffect)((() => {
          const XX = iX.d.register(NX);
          let RX = !0;
          const CX = XX => {
            const CX = JX.current,
              fX = oX.g.openCharacter(SX.current, eX);
            if (JX.current = fX, cX = fX, CX) {
              CX.close();
              const {
                width: XX,
                height: RX
              } = ZX.current;
              XX > 0 && RX > 0 && fX.resize(XX, RX)
            }
            BX.current = {}, MX(!1), fX.ready.then((() => {
              if (RX && JX.current === fX)
                if (MX(!0), XX) {
                  fX.resetCamera();
                  for (const XX of nX.w) {
                    var CX;
                    fX.setCosmetic(XX, null !== (CX = pX.current[XX]) && void 0 !== CX ? CX : (0, AX.d)(XX))
                  }
                } else UX.current()
            })).catch((XX => {
              var CX;
              (console.error("Failed to set up the character preview", XX), RX && JX.current === fX) && (null === (CX = xX.current) || void 0 === CX || CX.call(xX))
            }))
          };
          CX(!1);
          const fX = {
            reopen: () => {
              CX(!0)
            }
          };
          return dX.push(fX), () => {
            RX = !1, XX();
            const CX = JX.current;
            cX === CX && (CX.resetCamera(), cX = null), CX.close(), JX.current = null;
            const aX = dX.indexOf(fX);
            if (dX.splice(aX, 1), aX === dX.length && aX > 0) {
              const XX = dX[aX - 1];
              queueMicrotask((() => {
                dX.at(-1) === XX && null === cX && oX.g.sharesCharacter() && XX.reopen()
              }))
            }
          }
        }), []), (0, fX.useEffect)((() => {
          zX <= 0 || WX <= 0 || JX.current.resize(zX, WX)
        }), [zX, WX]), (0, fX.useEffect)((() => {
          if (!VX) return;
          const XX = BX.current;
          for (const RX of nX.w) {
            const CX = null === bX || void 0 === bX ? void 0 : bX[RX],
              fX = XX[RX];
            CX && CX !== fX ? JX.current.setCosmetic(RX, CX) : !CX && fX && pX.current[RX] && JX.current.setCosmetic(RX, pX.current[RX])
          }
          BX.current = {
            ...bX
          }, KX.current = !0, qX()
        }), [bX, VX, qX]), (0, fX.useEffect)((() => {
          VX && JX.current.playEmote(null !== QX && void 0 !== QX ? QX : null)
        }), [QX, TX, VX]), (0, fX.useEffect)((() => {
          VX && vX.current && JX.current.setNametag(null !== jX && void 0 !== jX ? jX : null)
        }), [jX, VX]), (0, fX.useEffect)((() => {
          if (!VX || null === uX) return;
          const XX = JX.current,
            {
              pitch: RX,
              radius: CX
            } = oX.b[eX];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return XX.setOrbit({
            yaw: uX + hX,
            pitch: RX,
            radius: CX
          }), () => {
            cX === XX && XX.resetCamera()
          };
          const fX = performance.now();
          let aX = 0;
          const nX = AX => {
            JX.current === XX && (XX.setOrbit({
              yaw: uX + (AX - fX) / 6e3 * 2 * Math.PI,
              pitch: RX,
              radius: CX
            }), aX = requestAnimationFrame(nX))
          };
          return aX = requestAnimationFrame(nX), () => {
            cancelAnimationFrame(aX), cX === XX && XX.resetCamera()
          }
        }), [VX, uX]), (0, LX.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: SX
        })
      })))
  },
  37816: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(2140),
      aX = CX(1649);
    const nX = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(XX, RX) {
        XX !== this.userContext && this.sendHeld(), this.userContext = XX;
        for (const [fX, aX] of RX) this.pending.set(fX, aX);
        if (null !== this.timer) return;
        const CX = this.lastSentAt + 1100 - Date.now();
        CX <= 0 ? this.send(XX) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), CX), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(XX) {
        const RX = Array.from(this.pending, (XX => {
          let [RX, CX] = XX;
          return {
            Aa: RX,
            oa: CX
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), aX.b.updateCosmetics(XX, RX).catch((XX => {
          console.error("Failed to update cosmetics", XX)
        }))
      }
    };

    function AX(XX, RX) {
      for (const [CX, fX] of RX) XX.setPlayerCosmetics(CX, fX);
      if (null === fX.gameBridge.latest("connectedGame").websocketUrl) nX.save(XX, RX);
      else
        for (const [CX, aX] of RX) fX.gameBridge.send("updateMyCosmetic", {
          Aa: CX,
          oa: aX
        })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);