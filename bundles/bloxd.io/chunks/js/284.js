export const id = 284;
export const ids = [284];
export const modules = {
  54746: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      CharacterCustomisationUI: () => eQ
    });
    var lY = bY(64),
      HY = bY(3865),
      vY = bY(6157),
      qY = bY(6129),
      BY = bY(1440),
      VY = bY(1447),
      yY = bY(1391),
      pY = bY.n(yY),
      ZY = bY(769),
      fY = bY(717),
      CY = bY(700),
      oY = bY(438),
      FY = bY(1517),
      xY = bY(3148),
      KY = bY(2004),
      eY = bY(4447),
      DY = bY(6898),
      GY = bY(4779),
      AY = bY(2596),
      LY = bY(1900),
      mY = bY(4079),
      PY = bY(16),
      rY = bY(54748),
      jY = bY(2001),
      cY = bY(3140),
      hY = bY(4729),
      wY = bY(3067),
      dY = bY(1813);
    bY(38525), bY(38514), bY(4781);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    bY(4974);
    var gY = bY(2623),
      zY = bY(4807),
      iY = bY(4110),
      uY = bY(4497),
      OY = bY(1956),
      WY = bY(2116);
    class tY {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(YY) {
        null !== YY && YY !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = YY)
      }
      isFor(YY) {
        return null === this.accountId || this.accountId === YY
      }
      overlay(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return YY.map(((YY, bY) => {
          var lY, HY;
          return null !== (lY = null !== (HY = this.slots.get(bY)) && void 0 !== HY ? HY : QY.get(bY)) && void 0 !== lY ? lY : YY
        }))
      }
    }
    class EY extends uY.e {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new tY;
        super("saved outfits", (async QY => {
          const bY = YY.isFor(QY.whamm),
            lY = new Map(YY.slots),
            HY = await OY.c.getSavedOutfits(QY);
          return bY ? YY.overlay(HY, lY) : HY
        })), this.unsaved = YY, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(YY, QY) {
        var bY, lY;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(YY)) || this.unsaved.before.set(YY, null !== (bY = null === (lY = this.getState().data) || void 0 === lY ? void 0 : lY[YY]) && void 0 !== bY ? bY : {});
        this.unsaved.slots.set(YY, QY), this.update((bY => bY.map(((bY, lY) => lY === YY ? QY : bY)))), this.sending || this.sendUnsaved()
      }
      clear(YY) {
        this.save(YY, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let YY = !1;
        for (; this.unsaved.slots.size > 0;) {
          const bY = new Map(this.unsaved.slots);
          let lY = this.getState().accountId;
          try {
            const YY = await VY.userContextManager.getCurrentUserContext();
            if (lY = YY.whamm, this.unsaved.moveTo(YY.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: QY,
              data: HY
            } = this.getState();
            let vY = HY;
            QY === YY.whamm && null !== vY || (vY = this.unsaved.overlay(await OY.c.getSavedOutfits(YY)), this.refresh()), await OY.c.setSavedOutfits(YY, vY), this.unsaved.isFor(YY.whamm) && vY.forEach(((YY, QY) => {
              const lY = this.unsaved.slots.get(QY);
              void 0 === lY || lY === bY.get(QY) ? this.unsaved.before.delete(QY) : this.unsaved.before.set(QY, YY)
            }))
          } catch (QY) {
            if (console.error("Failed to save outfits", QY), this.getState().accountId === lY && [...this.unsaved.slots].every((YY => {
                let [QY, lY] = YY;
                return bY.get(QY) === lY
              }))) {
              const QY = [...bY.values()].every(DY.f);
              WY.j.showMessage({
                translationKey: QY ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const lY = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((YY => YY.map(((YY, QY) => {
                var bY;
                return null !== (bY = lY.get(QY)) && void 0 !== bY ? bY : YY
              })))), YY = !0
            }
          }
          for (const [YY, QY] of bY) this.unsaved.slots.get(YY) === QY && this.unsaved.slots.delete(YY)
        }
        this.sending = !1, YY && this.refresh()
      }
    }
    const UY = new EY;
    var NY = bY(1776),
      IY = bY(1418);

    function sY(YY) {
      let {
        wornOutfit: QY,
        onApply: bY
      } = YY;
      const {
        t: HY
      } = (0, FY.B)(), {
        accountId: vY,
        data: qY
      } = (0, uY.j)(UY, !1), {
        userContext: VY
      } = (0, BY.c)();

      function yY(YY) {
        var bY;
        (0, DY.b)(null !== (bY = UY.getState().data) && void 0 !== bY ? bY : [], QY, YY) ? WY.j.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): UY.save(YY, QY)
      }
      return (0, lY.useEffect)((() => {
        UY.ensureLoaded()
      }), []), null === qY || vY !== VY.whamm ? null : (0, IY.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, IY.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: HY("homePage:myOutfits")
        }), (0, IY.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: qY.map(((YY, lY) => {
            const qY = (0, DY.f)(YY);
            return (0, IY.jsxs)("div", {
              className: pY()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !qY
              }),
              children: [(0, IY.jsxs)("div", {
                ...(0, LY.fb)(),
                role: qY ? "button" : "link",
                "data-pad-focusable": !0,
                className: pY()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: qY,
                  CharacterPresetCardActive: !qY && (0, DY.d)(YY, QY)
                }),
                onClick: () => {
                  qY ? yY(lY) : bY(YY)
                },
                children: [qY && (0, IY.jsxs)(IY.Fragment, {
                  children: [(0, IY.jsx)(dY.e, {
                    name: "plus"
                  }), HY("homePage:saveOutfit")]
                }), !qY && (0, IY.jsxs)(IY.Fragment, {
                  children: [(0, IY.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, IY.jsx)(iY.e, {
                      cosmetics: YY
                    })
                  }), (0, IY.jsx)(LY.Y, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, DY.d)(QY, YY) || yY(lY)
                    },
                    children: HY("general:save")
                  })]
                })]
              }), !qY && (0, IY.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": HY("general:delete"),
                title: HY("general:delete"),
                onClick: () => {
                  !async function(YY, QY) {
                    const bY = await NY.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: lY,
                        data: HY
                      } = UY.getState();
                    !0 === bY && lY === vY && null !== HY && (0, DY.e)(HY[YY], QY) && UY.clear(YY)
                  }(lY, YY)
                },
                children: (0, IY.jsx)(dY.e, {
                  name: "trash-can"
                })
              })]
            }, lY)
          }))
        })]
      })
    }
    var nY = bY(446),
      MY = bY(1785),
      aY = bY(3059);

    function XY() {
      (0, aY.o)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function TY(YY) {
      let {
        Yl: QY,
        Ql: bY,
        missingRanks: lY,
        playerRanks: HY,
        canBuy: vY,
        closePopup: qY
      } = YY;
      const {
        t: BY
      } = (0, FY.B)(), VY = (0, mY.u)(Date.now()), yY = CY.o.find((YY => HY.includes(YY.rank))), pY = BY((void 0 === yY ? VY : (0, mY.n)(yY.id)).nameKey), {
        title: ZY,
        subtitle: oY,
        textOpts: xY,
        soldRankUnlocks: KY
      } = function(YY, QY, bY, lY) {
        const HY = YY.find((YY => !(0, CY.h)(CY.o, YY)));
        if (void 0 === HY) return {
          title: bY.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === HY) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: lY
            }
          },
          soldRankUnlocks: !1
        };
        const vY = {
          rank: fY.m[HY].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: QY.some(fY.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: vY,
            subtitle: {
              ...vY,
              tierRank: lY
            }
          },
          soldRankUnlocks: !1
        }
      }(lY, HY, VY, pY), eY = vY && KY;
      return (0, IY.jsx)(MY.h, {
        className: "RankLockedCosmeticPopup",
        title: ZY,
        subtitle: oY,
        textOpts: xY,
        confirm: eY ? {
          text: "general:getItNow",
          onClick: () => {
            qY(), XY()
          }
        } : {
          text: "general:ok",
          onClick: qY
        },
        cancel: eY ? {
          text: "general:cancel",
          onClick: qY
        } : void 0,
        children: (0, IY.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, IY.jsx)(zY.c, {
            Yl: QY,
            Ql: bY
          })
        })
      })
    }
    var RY = bY(38605),
      SY = bY(4419);

    function JY(YY, QY) {
      const bY = (0, xY.k)(YY, QY);
      return void 0 === (null === bY || void 0 === bY ? void 0 : bY.colourGroup) ? null : `${bY.cosmeticPack}_${YY}_${bY.colourGroup}`
    }

    function kY(YY, QY) {
      const bY = new Set,
        lY = new Set,
        HY = new Set;
      for (const vY of Object.keys(xY.f[YY])) {
        const qY = JY(YY, vY);
        null !== qY && ((0, SY.C)(YY, vY, QY) ? (lY.add(qY), (0, SY.G)((0, xY.k)(YY, vY).cosmeticPack, QY) || HY.add(qY)) : bY.add(qY))
      }
      for (const vY of bY) lY.has(vY) && HY.add(vY);
      return HY
    }

    function YQ(YY, QY, bY) {
      var lY;
      const HY = (0, xY.k)(YY, QY);
      if (void 0 === (null === HY || void 0 === HY ? void 0 : HY.colourGroup)) return null;
      const vY = null === (lY = jY.c[HY.cosmeticPack].colourGroups) || void 0 === lY ? void 0 : lY[HY.colourGroup];
      return !0 !== (null === vY || void 0 === vY ? void 0 : vY.showSwatchSelector) || bY.has(JY(YY, QY)) ? null : vY
    }

    function QQ(YY, QY, bY, lY) {
      return !(0, SY.C)(YY, QY, bY) || lY && null !== (0, SY.r)(YY, QY, bY)
    }

    function bQ(YY, QY, bY, lY) {
      const HY = kY(YY, QY),
        vY = [],
        qY = Object.keys(xY.f[YY]).sort(((QY, bY) => {
          var lY, HY, vY, qY;
          return (null !== (lY = null === (HY = (0, xY.k)(YY, QY)) || void 0 === HY ? void 0 : HY.clientIdx) && void 0 !== lY ? lY : 0) - (null !== (vY = null === (qY = (0, xY.k)(YY, bY)) || void 0 === qY ? void 0 : qY.clientIdx) && void 0 !== vY ? vY : 0)
        }));
      for (const VY of qY) {
        var BY;
        if (!QQ(YY, VY, QY, bY)) continue;
        const qY = YQ(YY, VY, HY),
          yY = (0, xY.h)(VY);
        if (null === qY || !yY) {
          vY.push({
            Ql: VY,
            hasColours: !1
          });
          continue
        }
        const pY = (0, jY.g)(qY.colours),
          ZY = null !== (BY = lY[JY(YY, VY)]) && void 0 !== BY ? BY : pY;
        (null === (0, xY.k)(YY, `${YY}_${yY[0]}_${ZY}`) ? pY : ZY).toString() === yY[1].toString() && vY.push({
          Ql: VY,
          hasColours: !0
        })
      }
      return vY
    }
    const lQ = CSS.supports("content-visibility", "auto");

    function HQ(YY, QY, bY) {
      const HY = (0, lY.useRef)(null),
        vY = (0, lY.useRef)(new Map),
        qY = (0, lY.useRef)(null),
        BY = (0, lY.useRef)(null),
        [VY, yY] = (0, lY.useState)(new Set);

      function pY() {
        null !== BY.current && (cancelAnimationFrame(BY.current), BY.current = null)
      }

      function ZY(YY, QY, bY) {
        if (0 === bY) return void(BY.current = null);
        const lY = HY.current,
          vY = lY.scrollTop;
        lY.scrollTop += YY.getBoundingClientRect().top - lY.getBoundingClientRect().top;
        const qY = lY.scrollTop === vY ? QY + 1 : 0;
        BY.current = qY > 2 ? null : requestAnimationFrame((() => {
          ZY(YY, qY, bY - 1)
        }))
      }
      return (0, lY.useEffect)((() => {
        if (lQ) return;
        const YY = new Map;
        for (const [bY, lY] of vY.current) YY.set(lY, bY);
        const QY = new IntersectionObserver((QY => {
          const bY = QY.filter((YY => YY.isIntersecting));
          bY.length > 0 && yY((QY => {
            const lY = new Set(QY);
            for (const HY of bY) lY.add(YY.get(HY.target));
            return lY
          }))
        }), {
          root: HY.current,
          rootMargin: "100% 0px"
        });
        for (const bY of YY.keys()) QY.observe(bY);
        return () => {
          QY.disconnect()
        }
      }), [YY]), (0, lY.useLayoutEffect)((() => {
        var lY;
        const HY = 0 === QY.seq ? YY[0] : YY.includes(QY.tab) ? QY.tab : null !== (lY = qY.current) && void 0 !== lY ? lY : YY[0];
        qY.current = HY, bY(HY);
        const BY = vY.current.get(QY.tab);
        return 0 !== QY.seq && BY && ZY(BY, 0, 30), pY
      }), [QY]), {
        listRef: HY,
        listProps: {
          onScroll: function() {
            if (null !== BY.current) return;
            const QY = HY.current,
              lY = QY.getBoundingClientRect().top,
              VY = QY.scrollTop + QY.clientHeight >= QY.scrollHeight - 2;
            let yY = YY[0];
            for (const bY of YY) {
              const YY = vY.current.get(bY);
              YY && (VY || YY.getBoundingClientRect().top <= lY + 48) && (yY = bY)
            }
            yY !== qY.current && (qY.current = yY, bY(yY))
          },
          onWheel: pY,
          onTouchStart: pY,
          onPointerDown: pY,
          onKeyDown: pY
        },
        isSectionDrawn: YY => lQ || VY.has(YY),
        sectionRef: YY => QY => {
          QY ? vY.current.set(YY, QY) : vY.current.delete(YY)
        }
      }
    }
    var vQ = bY(3152),
      qQ = bY(4801),
      BQ = bY(1792);

    function VQ(YY) {
      let {
        emotes: QY,
        equippedEmoteIds: bY,
        ownedPacks: lY,
        onUpdateLoadout: HY,
        onEmoteSelected: vY,
        onEquipPreviewSkin: qY
      } = YY;
      const {
        t: BY
      } = (0, FY.B)(), VY = new Set(bY), yY = bY.length >= ZY.l;
      return (0, IY.jsxs)(IY.Fragment, {
        children: [!1, (0, IY.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, IY.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: BY("emotes:equippedCount", {
              count: bY.length,
              max: ZY.l
            })
          }), (0, IY.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: BY("emotes:loadoutHint")
          })]
        }), (0, IY.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: QY.map((YY => {
            var QY, qY;
            let {
              Ql: ZY
            } = YY;
            const fY = ZY,
              CY = bY.indexOf(fY),
              oY = -1 !== CY,
              FY = (0, SY.C)("emote", fY, lY),
              xY = FY || !oY && yY;
            return (0, IY.jsxs)("div", {
              className: pY()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: oY
              }),
              onClick: () => {
                vY(fY)
              },
              children: [(0, IY.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, IY.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,qQ.d)("emote",fY)})`
                  },
                  "aria-hidden": !0
                }), (0, IY.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (QY = null === (qY = (0, vQ.g)(fY)) || void 0 === qY ? void 0 : qY.displayName) && void 0 !== QY ? QY : fY
                })]
              }), (0, IY.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [oY && (0, IY.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: CY + 1
                }), FY && (0, IY.jsx)(dY.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, IY.jsx)(BQ.g, {
                  tooltipInner: (0, IY.jsx)(IY.Fragment, {
                    children: BY(oY ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, IY.jsx)("div", {
                    className: pY()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: xY,
                      EmoteCustomPartToggleEquipped: oY
                    }),
                    onClick: YY => {
                      YY.stopPropagation(), xY || function(YY) {
                        VY.has(YY) ? HY(bY.filter((QY => QY !== YY))) : yY || HY([...bY, YY])
                      }(fY)
                    },
                    children: (0, IY.jsx)(dY.e, {
                      name: oY ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, fY)
          }))
        })]
      })
    }
    var yQ = bY(1587);

    function pQ(YY) {
      var QY;
      let {
        Yl: bY,
        Ql: lY,
        colourGroup: HY,
        onPickColour: vY
      } = YY;
      const qY = null === (QY = (0, xY.h)(lY)) || void 0 === QY ? void 0 : QY[1].toString(),
        BY = HY.colours.map(((YY, QY) => ({
          colour: YY,
          index: QY
        }))).sort(((YY, QY) => YY.colour.order - QY.colour.order));
      return (0, IY.jsxs)(yQ.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, IY.jsx)(dY.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: oY.G[bY]
        }), (0, IY.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: BY.map((YY => {
            let {
              colour: QY,
              index: bY
            } = YY;
            return (0, IY.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${bY+1}`,
              className: pY()("CosmeticColorOption", {
                CosmeticColorOptionSelected: qY === bY.toString()
              }),
              style: {
                backgroundColor: `rgb(${QY.rbg.join(",")})`
              },
              onClick: () => {
                vY(bY)
              }
            }, QY.rbg.join())
          }))
        })]
      })
    }
    var ZQ = bY(4688),
      fQ = bY(3928);
    const CQ = {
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

    function oQ(YY) {
      let {
        get: {
          kind: QY,
          pack: bY
        }
      } = YY;
      const {
        t: lY
      } = (0, FY.B)();
      return (0, IY.jsxs)(LY.P, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, ZQ.e)(bY, "triedOnGet")
        },
        children: [(0, IY.jsx)(dY.e, {
          name: "store"
        }), "characters" === QY ? lY("homePage:getPack", {
          name: (0, fQ.h)(bY)
        }) : lY(CQ[QY])]
      })
    }
    var FQ = bY(4428);

    function xQ(YY) {
      let {
        locked: QY,
        children: bY
      } = YY;
      return QY ? (0, IY.jsx)(KQ, {
        children: bY
      }) : bY
    }

    function KQ(YY) {
      var QY;
      let {
        children: bY
      } = YY;
      const {
        t: lY
      } = (0, FY.B)(), {
        userContext: HY
      } = (0, BY.c)(), vY = null !== (QY = HY.dailyDrop) && void 0 !== QY && QY.hidden ? lY("dailyDrop:lockedFromHidden") : lY("dailyDrop:lockedFrom");
      return (0, IY.jsx)(BQ.g, {
        tooltipInner: (0, IY.jsx)(IY.Fragment, {
          children: vY
        }),
        children: bY
      })
    }
    const eQ = (0, lY.memo)((function(YY) {
      var QY, bY;
      let {
        sections: yY,
        jump: uY,
        onSectionShown: OY
      } = YY;
      const {
        t: WY
      } = (0, FY.B)(), {
        userContext: tY,
        isUserContextUpdating: EY
      } = (0, BY.c)(), UY = (0, HY.c)(), {
        gameState: MY
      } = (0, PY.o)(["gameState"]), [aY, QQ] = (0, lY.useState)({}), lQ = (0, lY.useRef)(aY);
      lQ.current = aY;
      const [vQ, qQ] = (0, lY.useState)({}), [BQ, yQ] = (0, lY.useState)(null), {
        previewEmote: ZQ,
        triggerEmote: fQ
      } = (0, GY.f)(), CQ = (0, lY.useRef)(ZY.q.reduce(((YY, QY) => (YY[QY] = (0, eY.e)(QY), YY)), {})), KQ = (0, lY.useRef)(!1), eQ = (0, lY.useRef)(null), {
        listRef: DQ,
        listProps: GQ,
        isSectionDrawn: AQ,
        sectionRef: LQ
      } = HQ(yY, uY, OY), [mQ, PQ] = (0, lY.useState)(!1), rQ = (0, lY.useRef)(ZQ);
      rQ.current = ZQ;
      const jQ = (0, lY.useRef)(null),
        cQ = (0, lY.useRef)(null);

      function hQ() {
        null !== jQ.current && (clearTimeout(jQ.current), jQ.current = null);
        const YY = cQ.current;
        null !== YY && (cQ.current = null, (0, RY.b)(tY, [
          ["emote", YY]
        ]))
      }

      function wQ(YY, QY, bY) {
        var lY;
        CQ.current = {
          ...CQ.current,
          [YY]: QY
        }, UY(), bY && (0, RY.b)(tY, [
          [YY, QY]
        ]);
        const HY = (0, xY.h)(QY),
          vY = JY(YY, QY);
        HY && null !== vY && qQ((YY => ({
          ...YY,
          [vY]: parseInt(HY[1])
        }))), null !== (lY = eQ.current) && void 0 !== lY && lY.isReady() && eQ.current.updateCosmetic(YY, QY)
      }

      function dQ(YY) {
        QQ((QY => {
          const bY = {
            ...QY
          };
          return delete bY[YY], bY
        }))
      }

      function gQ(YY) {
        Object.keys(aY).length > 0 && QQ({});
        const QY = (0, SY.p)(YY, CQ.current, zQ, uQ);
        for (const [bY, lY] of QY) wQ(bY, lY, !1);
        QY.length > 0 && (0, RY.b)(tY, QY)
      }(0, AY.c)("cosmeticsUpdated", (YY => {
        let QY = !1;
        for (const {
            local: bY,
            Yl: lY,
            Ql: HY
          }
          of YY) {
          if (!bY) return;
          QY = !0, KQ.current || wQ(lY, HY, !1), UY()
        }
        QY && (KQ.current = !0)
      })), (0, lY.useEffect)((() => {
        if (!EY) {
          for (const [YY, QY] of Object.entries(tY.getPlayerCosmetics())) wQ(YY, QY, !1);
          UY()
        }
      }), [EY]), (0, lY.useEffect)((() => () => {
        hQ()
      }), []);
      const zQ = tY.getOwnedCosmeticPacks(),
        iQ = (0, FQ.d)(tY.dailyDrop, zQ),
        uQ = (YY, QY) => (0, FQ.f)(iQ, YY, QY),
        OQ = (0, gY.usePurchasesAllowed)(),
        WQ = (0, lY.useMemo)((() => {
          const YY = new Map;
          for (const QY of yY) "characters" !== QY && YY.set(QY, bQ(QY, zQ, OQ, vQ));
          return YY
        }), [yY, zQ, OQ, vQ]),
        tQ = tY.getPlayerRanks(),
        EQ = tY === VY.NULL_USER_CONTEXT ? "" : tY.getPlayerName(),
        UQ = null !== (QY = null !== (bY = aY.nameColour) && void 0 !== bY ? bY : tY.getPlayerCosmetics().nameColour) && void 0 !== QY ? QY : fY.e,
        NQ = (0, lY.useMemo)((() => ({
          name: EQ,
          ranks: tQ,
          nameColour: UQ
        })), [EQ, tQ, UQ]),
        IQ = Object.entries(KY.e).filter((YY => {
          let [QY, bY] = YY;
          const lY = jY.c[bY.cosmeticPack],
            HY = (0, cY.C)(bY.cosmetics, zQ) || (0, SY.J)(bY.cosmetics, zQ),
            vY = void 0 !== (0, SY.f)(QY);
          return !!(lY.clientSelectable || vY || HY) && !((lY.purchasable || vY) && !HY && !OQ)
        })),
        sQ = "piece" === (null === BQ || void 0 === BQ ? void 0 : BQ.kind) ? BQ : null,
        nQ = null !== sQ && aY[sQ.Yl] === sQ.Ql,
        MQ = null !== sQ && !nQ && CQ.current[sQ.Yl] === sQ.Ql,
        aQ = null === sQ ? null : function(YY, QY, bY) {
          return YQ(YY, QY, kY(YY, bY))
        }(sQ.Yl, sQ.Ql, zQ),
        XQ = (nQ || MQ) && null !== aQ ? sQ : null,
        TQ = OQ && null !== BQ ? (0, SY.j)(BQ, zQ) : null;

      function RQ(YY, QY) {
        let {
          Yl: bY,
          Ql: lY
        } = YY;
        const HY = `${bY}_${(0,xY.h)(lY)[0]}_${QY}`;
        qQ((YY => ({
          ...YY,
          [JY(bY, lY)]: QY
        }))), yQ({
          kind: "piece",
          Yl: bY,
          Ql: HY
        }), ((YY, QY) => (0, SY.C)(YY, QY, zQ) || uQ(YY, QY))(bY, HY) ? QQ((YY => ({
          ...YY,
          [bY]: HY
        }))) : (aY[bY] && dQ(bY), wQ(bY, HY, !0))
      }

      function SQ(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const lY = QY === CQ.current[YY],
          HY = aY[YY] === QY,
          vY = (0, SY.C)(YY, QY, zQ),
          qY = !vY && (0, FQ.f)(iQ, YY, QY),
          BY = vY || qY,
          VY = BY || lY ? [] : function(YY, QY, bY) {
            if ("cape" === YY) {
              const {
                needsSuperRankPerks: YY,
                rank: lY
              } = fY.k[QY];
              return [...YY && !(0, CY.e)(bY) ? [CY.r.rank] : [], ...void 0 === lY || bY.includes(lY) ? [] : [lY]]
            }
            return "nameColour" !== YY || (0, nY.td)(bY, QY) ? [] : [CY.r.rank]
          }(YY, QY, tQ),
          yY = 0 === VY.length;
        return (0, IY.jsx)(xQ, {
          locked: qY,
          children: (0, IY.jsxs)("div", {
            "data-pad-focusable": !0,
            className: pY()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: lY && !HY,
              TryingOnCharCustomPartWrapper: HY,
              DisabledCharCustomPartWrapper: !yY,
              CharCustomPartWrapperProfileEffect: "profileEffect" === YY
            }),
            onClick: () => {
              if (!yY) return bY = {
                Yl: YY,
                Ql: QY,
                missingRanks: VY,
                playerRanks: tQ,
                canBuy: OQ
              }, void NY.NotificationProvider.showCustomPopup({
                body: YY => (0, IY.jsx)(TY, {
                  ...bY,
                  closePopup: YY
                }),
                disableExitButton: !0
              });
              var bY;
              if (yQ({
                  kind: "piece",
                  Yl: YY,
                  Ql: QY
                }), BY) QQ((bY => {
                if (bY[YY] === QY) {
                  const QY = {
                    ...bY
                  };
                  return delete QY[YY], QY
                }
                return {
                  ...bY,
                  [YY]: QY
                }
              }));
              else {
                var lY;
                if (aY[YY] && dQ(YY), QY === CQ.current[YY]) return;
                (mQ || null !== (lY = eQ.current) && void 0 !== lY && lY.isReady()) && wQ(YY, QY, !0)
              }
            },
            children: ["profileEffect" === YY && (0, IY.jsx)(hY.d, {
              profileEffect: QY,
              name: tY.getPlayerName(),
              cosmetics: tY.getPlayerCosmetics()
            }), "profileEffect" !== YY && (0, IY.jsx)(zY.c, {
              Yl: YY,
              Ql: QY
            }), BY && (0, IY.jsx)(dY.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), bY && (0, IY.jsx)(dY.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, QY)
      }

      function JQ() {
        return (0, IY.jsxs)(IY.Fragment, {
          children: [!1, (0, IY.jsx)(sY, {
            wornOutfit: (0, DY.i)(CQ.current),
            onApply: YY => {
              gQ(YY)
            }
          }), (0, IY.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: IQ.map((YY => {
              let [QY, bY] = YY;
              const {
                cosmetics: lY
              } = bY, HY = (0, KY.g)(bY), vY = (0, SY.F)(lY, zQ), qY = !vY && function(YY, QY) {
                return Object.entries(QY).some((QY => {
                  let [bY, lY] = QY;
                  return (0, FQ.f)(YY, bY, lY)
                }))
              }(iQ, lY), BY = vY || qY, VY = (0, DY.d)(HY, aY), yY = !VY && (0, DY.d)(lY, CQ.current);
              return (0, IY.jsx)(xQ, {
                locked: qY,
                children: (0, IY.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: pY()("CharacterPresetCard", {
                    CharacterPresetCardActive: yY,
                    CharacterPresetCardTryingOn: VY
                  }),
                  onClick: () => {
                    yQ({
                      kind: "characters",
                      setName: QY
                    }), BY && !(0, SY.J)(lY, zQ) ? function(YY) {
                      (0, DY.d)(YY, aY) ? QQ({}): QQ({
                        ...YY
                      })
                    }(HY) : gQ(HY)
                  },
                  children: [(0, IY.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,wY.j)(QY)})`
                    }
                  }), BY && (0, IY.jsx)(dY.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, QY)
            }))
          }), IQ.map((YY => {
            let [QY, {
              cosmetics: bY
            }] = YY;
            return (0, SY.J)(bY, zQ) && (0, IY.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, SY.c)(bY).map((YY => {
                let [QY, bY] = YY;
                return SQ(QY, bY)
              }))
            }, QY)
          }))]
        })
      }

      function kQ(YY) {
        return (0, IY.jsxs)(IY.Fragment, {
          children: [("cape" === YY || "nameColour" === YY) && !(0, CY.e)(tQ) && (0, IY.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, IY.jsx)(mY.k, {}), WY((0, mY.u)(Date.now()).unlockWithKey), OQ && (0, IY.jsx)(LY.n, {
              onClick: () => {
                XY()
              },
              children: WY("general:getItNow")
            })]
          }), "characters" === YY && JQ(), "emote" === YY && (0, IY.jsx)(VQ, {
            emotes: WQ.get("emote"),
            equippedEmoteIds: (0, SY.v)(CQ.current.emote, zQ, uQ),
            ownedPacks: zQ,
            onUpdateLoadout: YY => {
              const QY = (0, eY.j)(YY);
              var bY;
              CQ.current = {
                ...CQ.current,
                emote: QY
              }, tY.setPlayerCosmetics("emote", QY), UY(), bY = QY, cQ.current = bY, null !== jQ.current && clearTimeout(jQ.current), jQ.current = setTimeout(hQ, 350)
            },
            onEmoteSelected: YY => {
              fQ(YY), yQ({
                kind: "piece",
                Yl: "emote",
                Ql: YY
              })
            },
            onEquipPreviewSkin: () => {
              ! function(YY, QY) {
                for (const bY of ZY.q)(0, KY.i)(bY) && YY(bY, "skin" === bY ? "skin_preview" : `${bY}_none`, !1);
                QY()
              }(wQ, UY)
            }
          }), "characters" !== YY && "emote" !== YY && (QY = YY, (0, IY.jsxs)(IY.Fragment, {
            children: [!1, (0, IY.jsx)("div", {
              className: pY()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === QY
              }),
              children: WQ.get(QY).map((YY => {
                let {
                  Ql: bY,
                  hasColours: lY
                } = YY;
                return SQ(QY, bY, lY)
              }))
            })]
          }))]
        });
        var QY
      }
      return (0, IY.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, IY.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, IY.jsx)("div", {
            ref: DQ,
            className: "CharCustomisPartSelectorWrapper",
            ...GQ,
            children: yY.map((YY => (0, IY.jsxs)("section", {
              ref: LQ(YY),
              className: pY()("CharCustomisationSection", {
                CharCustomisationSectionPending: !AQ(YY)
              }),
              children: [(0, IY.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, IY.jsx)(dY.e, {
                  name: oY.G[YY]
                }), WY(oY.K[YY])]
              }), AQ(YY) && kQ(YY)]
            }, YY)))
          }), (0, IY.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [mQ && (0, IY.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, IY.jsx)(iY.e, {
                cosmetics: {
                  ...CQ.current,
                  ...aY
                }
              })
            }), !mQ && (0, IY.jsx)(rY.CharacterPreview, {
              ref: eQ,
              forcedCosmetics: aY,
              BB: ZQ.id,
              emotePlaySeq: ZQ.seq,
              nametag: NQ,
              onReady: () => {
                for (const YY of ZY.q) wQ(YY, CQ.current[YY], !1)
              },
              onDrawn: YY => {
                var QY, bY;
                const lY = null === (QY = eQ.current) || void 0 === QY || null === (bY = QY.getDevTools()) || void 0 === bY ? void 0 : bY.canvas(),
                  HY = (YY, QY) => 0 === Object.keys(lQ.current).length && JSON.stringify(tY.getPlayerCosmetics()) === YY && rQ.current.seq === QY.seq && null === rQ.current.id,
                  BY = JSON.stringify(tY.getPlayerCosmetics()),
                  VY = rQ.current;
                if (!vY.k || !YY || void 0 === lY || !HY(BY, VY)) return;
                const yY = (0, qY.f)(tY),
                  pY = eQ.current.hideNametag();
                (0, qY.d)(lY, yY, (() => HY(BY, VY))).catch((YY => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", YY)
                })).finally(pY)
              },
              onSetupFailed: () => {
                PQ(!0)
              }
            }), null !== XQ && (0, IY.jsx)(pQ, {
              Yl: XQ.Yl,
              Ql: XQ.Ql,
              colourGroup: aQ,
              onPickColour: YY => {
                RQ(XQ, YY)
              }
            }), null !== TQ && (0, IY.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, IY.jsx)(oQ, {
                get: TQ
              })
            })]
          })]
        })
      })
    }))
  },
  38605: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(2547),
      HY = bY(1956);
    const vY = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(YY, QY) {
        YY !== this.userContext && this.sendHeld(), this.userContext = YY;
        for (const [lY, HY] of QY) this.pending.set(lY, HY);
        if (null !== this.timer) return;
        const bY = this.lastSentAt + 1100 - Date.now();
        bY <= 0 ? this.send(YY) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), bY), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(YY) {
        const QY = Array.from(this.pending, (YY => {
          let [QY, bY] = YY;
          return {
            Yl: QY,
            Ql: bY
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), HY.c.updateCosmetics(YY, QY).catch((YY => {
          console.error("Failed to update cosmetics", YY)
        }))
      }
    };

    function qY(YY, QY) {
      for (const [bY, lY] of QY) YY.setPlayerCosmetics(bY, lY);
      if (null === lY.gameBridge.latest("connectedGame").websocketUrl) vY.save(YY, QY);
      else
        for (const [bY, HY] of QY) lY.gameBridge.send("updateMyCosmetic", {
          Yl: bY,
          Ql: HY
        })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);