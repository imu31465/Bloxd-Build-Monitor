export const id = 263;
export const ids = [263, 658];
export const modules = {
  57266: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CharacterCustomisationUI: () => qp
    });
    var Lt = ht(64),
      Rt = ht(3686),
      At = ht(5895),
      bt = ht(5866),
      Ut = ht(1345),
      Gt = ht(1348),
      et = ht(1330),
      kt = ht.n(et),
      mt = ht(752),
      Tt = ht(702),
      Ot = ht(696),
      rt = ht(424),
      ft = ht(1418),
      Kt = ht(2945),
      it = ht(1901),
      qt = ht(4218),
      ot = ht(6633),
      It = ht(4508),
      Qt = ht(2444),
      Yt = ht(1762),
      Bt = ht(3864),
      Dt = ht(22),
      Mt = ht(57269),
      Ct = ht(1894),
      jt = ht(2943),
      lt = ht(4464),
      Xt = ht(2879),
      st = ht(1679);
    ht(37510), ht(37499), ht(4511);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    ht(4690);
    var dt = ht(2477),
      Wt = ht(4544),
      ut = ht(3896),
      Pt = ht(4276),
      gt = ht(1823),
      Ft = ht(2002);
    class nt {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(tt) {
        null !== tt && tt !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = tt)
      }
      isFor(tt) {
        return null === this.accountId || this.accountId === tt
      }
      overlay(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return tt.map(((tt, ht) => {
          var Lt, Rt;
          return null !== (Lt = null !== (Rt = this.slots.get(ht)) && void 0 !== Rt ? Rt : pt.get(ht)) && void 0 !== Lt ? Lt : tt
        }))
      }
    }
    class vt extends Pt.b {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new nt;
        super("saved outfits", (async pt => {
          const ht = tt.isFor(pt.whamm),
            Lt = new Map(tt.slots),
            Rt = await gt.d.getSavedOutfits(pt);
          return ht ? tt.overlay(Rt, Lt) : Rt
        })), this.unsaved = tt, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(tt, pt) {
        var ht, Lt;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(tt)) || this.unsaved.before.set(tt, null !== (ht = null === (Lt = this.getState().data) || void 0 === Lt ? void 0 : Lt[tt]) && void 0 !== ht ? ht : {});
        this.unsaved.slots.set(tt, pt), this.update((ht => ht.map(((ht, Lt) => Lt === tt ? pt : ht)))), this.sending || this.sendUnsaved()
      }
      clear(tt) {
        this.save(tt, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let tt = !1;
        for (; this.unsaved.slots.size > 0;) {
          const ht = new Map(this.unsaved.slots);
          let Lt = this.getState().accountId;
          try {
            const tt = await Gt.userContextManager.getCurrentUserContext();
            if (Lt = tt.whamm, this.unsaved.moveTo(tt.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: pt,
              data: Rt
            } = this.getState();
            let At = Rt;
            pt === tt.whamm && null !== At || (At = this.unsaved.overlay(await gt.d.getSavedOutfits(tt)), this.refresh()), await gt.d.setSavedOutfits(tt, At), this.unsaved.isFor(tt.whamm) && At.forEach(((tt, pt) => {
              const Lt = this.unsaved.slots.get(pt);
              void 0 === Lt || Lt === ht.get(pt) ? this.unsaved.before.delete(pt) : this.unsaved.before.set(pt, tt)
            }))
          } catch (pt) {
            if (console.error("Failed to save outfits", pt), this.getState().accountId === Lt && [...this.unsaved.slots].every((tt => {
                let [pt, Lt] = tt;
                return ht.get(pt) === Lt
              }))) {
              const pt = [...ht.values()].every(ot.h);
              Ft.i.showMessage({
                translationKey: pt ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Lt = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((tt => tt.map(((tt, pt) => {
                var ht;
                return null !== (ht = Lt.get(pt)) && void 0 !== ht ? ht : tt
              })))), tt = !0
            }
          }
          for (const [tt, pt] of ht) this.unsaved.slots.get(tt) === pt && this.unsaved.slots.delete(tt)
        }
        this.sending = !1, tt && this.refresh()
      }
    }
    const Zt = new vt;
    var yt = ht(1631),
      Nt = ht(1504);

    function wt(tt) {
      let {
        wornOutfit: pt,
        onApply: ht
      } = tt;
      const {
        t: Rt
      } = (0, ft.A)(), {
        accountId: At,
        data: bt
      } = (0, Pt.f)(Zt, !1), {
        userContext: Gt
      } = (0, Ut.d)();

      function et(tt) {
        var ht;
        (0, ot.c)(null !== (ht = Zt.getState().data) && void 0 !== ht ? ht : [], pt, tt) ? Ft.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): Zt.save(tt, pt)
      }
      return (0, Lt.useEffect)((() => {
        Zt.ensureLoaded()
      }), []), null === bt || At !== Gt.whamm ? null : (0, Nt.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, Nt.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: Rt("homePage:myOutfits")
        }), (0, Nt.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: bt.map(((tt, Lt) => {
            const bt = (0, ot.h)(tt);
            return (0, Nt.jsxs)("div", {
              className: kt()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !bt
              }),
              children: [(0, Nt.jsxs)("div", {
                ...(0, Yt._)(),
                role: bt ? "button" : "link",
                "data-pad-focusable": !0,
                className: kt()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: bt,
                  CharacterPresetCardActive: !bt && (0, ot.e)(tt, pt)
                }),
                onClick: () => {
                  bt ? et(Lt) : ht(tt)
                },
                children: [bt && (0, Nt.jsxs)(Nt.Fragment, {
                  children: [(0, Nt.jsx)(st.e, {
                    name: "plus"
                  }), Rt("homePage:saveOutfit")]
                }), !bt && (0, Nt.jsxs)(Nt.Fragment, {
                  children: [(0, Nt.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Nt.jsx)(ut.d, {
                      cosmetics: tt
                    })
                  }), (0, Nt.jsx)(Yt.S, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, ot.e)(pt, tt) || et(Lt)
                    },
                    children: Rt("general:save")
                  })]
                })]
              }), !bt && (0, Nt.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Rt("general:delete"),
                title: Rt("general:delete"),
                onClick: () => {
                  !async function(tt, pt) {
                    const ht = await yt.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: Lt,
                        data: Rt
                      } = Zt.getState();
                    !0 === ht && Lt === At && null !== Rt && (0, ot.g)(Rt[tt], pt) && Zt.clear(tt)
                  }(Lt, tt)
                },
                children: (0, Nt.jsx)(st.e, {
                  name: "trash-can"
                })
              })]
            }, Lt)
          }))
        })]
      })
    }
    var xt = ht(432),
      Ht = ht(1640),
      Vt = ht(2876);

    function ct() {
      (0, Vt.s)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function zt(tt) {
      let {
        HL: pt,
        VL: ht,
        missingRanks: Lt,
        playerRanks: Rt,
        canBuy: At,
        closePopup: bt
      } = tt;
      const {
        t: Ut
      } = (0, ft.A)(), Gt = (0, Bt.s)(Date.now()), et = Ot.m.find((tt => Rt.includes(tt.rank))), kt = Ut((void 0 === et ? Gt : (0, Bt.l)(et.id)).nameKey), {
        title: mt,
        subtitle: rt,
        textOpts: Kt,
        soldRankUnlocks: it
      } = function(tt, pt, ht, Lt) {
        const Rt = tt.find((tt => !(0, Ot.h)(Ot.m, tt)));
        if (void 0 === Rt) return {
          title: ht.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Rt) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Lt
            }
          },
          soldRankUnlocks: !1
        };
        const At = {
          rank: Tt.j[Rt].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: pt.some(Tt.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: At,
            subtitle: {
              ...At,
              tierRank: Lt
            }
          },
          soldRankUnlocks: !1
        }
      }(Lt, Rt, Gt, kt), qt = At && it;
      return (0, Nt.jsx)(Ht.k, {
        className: "RankLockedCosmeticPopup",
        title: mt,
        subtitle: rt,
        textOpts: Kt,
        confirm: qt ? {
          text: "general:getItNow",
          onClick: () => {
            bt(), ct()
          }
        } : {
          text: "general:ok",
          onClick: bt
        },
        cancel: qt ? {
          text: "general:cancel",
          onClick: bt
        } : void 0,
        children: (0, Nt.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Nt.jsx)(Wt.b, {
            HL: pt,
            VL: ht
          })
        })
      })
    }
    var Et = ht(37536),
      St = ht(4198);

    function Jt(tt, pt) {
      const ht = (0, Kt.j)(tt, pt);
      return void 0 === (null === ht || void 0 === ht ? void 0 : ht.colourGroup) ? null : `${ht.cosmeticPack}_${tt}_${ht.colourGroup}`
    }

    function tp(tt, pt) {
      const ht = new Set,
        Lt = new Set;
      for (const Rt of Object.keys(Kt.d[tt])) {
        const At = Jt(tt, Rt);
        null !== At && ((0, St.s)(tt, Rt, pt) ? Lt : ht).add(At)
      }
      return new Set([...ht].filter((tt => Lt.has(tt))))
    }

    function pp(tt, pt, ht) {
      var Lt;
      const Rt = (0, Kt.j)(tt, pt);
      if (void 0 === (null === Rt || void 0 === Rt ? void 0 : Rt.colourGroup)) return null;
      const At = null === (Lt = Ct.c[Rt.cosmeticPack].colourGroups) || void 0 === Lt ? void 0 : Lt[Rt.colourGroup];
      return !0 !== (null === At || void 0 === At ? void 0 : At.showSwatchSelector) || ht.has(Jt(tt, pt)) ? null : At
    }

    function hp(tt, pt, ht, Lt) {
      const Rt = (0, Kt.n)(tt, pt),
        At = (0, jt.N)(tt, pt, ht);
      return !(Rt.purchasable && !At && !Lt) && (Rt.clientSelectable || At)
    }

    function Lp(tt, pt, ht, Lt) {
      const Rt = tp(tt, pt),
        At = [],
        bt = Object.keys(Kt.d[tt]).sort(((pt, ht) => {
          var Lt, Rt, At, bt;
          return (null !== (Lt = null === (Rt = (0, Kt.j)(tt, pt)) || void 0 === Rt ? void 0 : Rt.clientIdx) && void 0 !== Lt ? Lt : 0) - (null !== (At = null === (bt = (0, Kt.j)(tt, ht)) || void 0 === bt ? void 0 : bt.clientIdx) && void 0 !== At ? At : 0)
        }));
      for (const Gt of bt) {
        var Ut;
        if (!hp(tt, Gt, pt, ht)) continue;
        const bt = pp(tt, Gt, Rt),
          et = (0, Kt.f)(Gt);
        if (null === bt || !et) {
          At.push({
            VL: Gt,
            hasColours: !1
          });
          continue
        }
        const kt = (0, Ct.j)(bt.colours),
          mt = null !== (Ut = Lt[Jt(tt, Gt)]) && void 0 !== Ut ? Ut : kt;
        (null === (0, Kt.j)(tt, `${tt}_${et[0]}_${mt}`) ? kt : mt).toString() === et[1].toString() && At.push({
          VL: Gt,
          hasColours: !0
        })
      }
      return At
    }
    const Rp = CSS.supports("content-visibility", "auto");

    function Ap(tt, pt, ht) {
      const Rt = (0, Lt.useRef)(null),
        At = (0, Lt.useRef)(new Map),
        bt = (0, Lt.useRef)(null),
        Ut = (0, Lt.useRef)(null),
        [Gt, et] = (0, Lt.useState)(new Set);

      function kt() {
        null !== Ut.current && (cancelAnimationFrame(Ut.current), Ut.current = null)
      }

      function mt(tt, pt, ht) {
        if (0 === ht) return void(Ut.current = null);
        const Lt = Rt.current,
          At = Lt.scrollTop;
        Lt.scrollTop += tt.getBoundingClientRect().top - Lt.getBoundingClientRect().top;
        const bt = Lt.scrollTop === At ? pt + 1 : 0;
        Ut.current = bt > 2 ? null : requestAnimationFrame((() => {
          mt(tt, bt, ht - 1)
        }))
      }
      return (0, Lt.useEffect)((() => {
        if (Rp) return;
        const tt = new Map;
        for (const [ht, Lt] of At.current) tt.set(Lt, ht);
        const pt = new IntersectionObserver((pt => {
          const ht = pt.filter((tt => tt.isIntersecting));
          ht.length > 0 && et((pt => {
            const Lt = new Set(pt);
            for (const Rt of ht) Lt.add(tt.get(Rt.target));
            return Lt
          }))
        }), {
          root: Rt.current,
          rootMargin: "100% 0px"
        });
        for (const ht of tt.keys()) pt.observe(ht);
        return () => {
          pt.disconnect()
        }
      }), [tt]), (0, Lt.useLayoutEffect)((() => {
        var Lt;
        const Rt = 0 === pt.seq ? tt[0] : tt.includes(pt.tab) ? pt.tab : null !== (Lt = bt.current) && void 0 !== Lt ? Lt : tt[0];
        bt.current = Rt, ht(Rt);
        const Ut = At.current.get(pt.tab);
        return 0 !== pt.seq && Ut && mt(Ut, 0, 30), kt
      }), [pt]), {
        listRef: Rt,
        listProps: {
          onScroll: function() {
            if (null !== Ut.current) return;
            const pt = Rt.current,
              Lt = pt.getBoundingClientRect().top,
              Gt = pt.scrollTop + pt.clientHeight >= pt.scrollHeight - 2;
            let et = tt[0];
            for (const ht of tt) {
              const tt = At.current.get(ht);
              tt && (Gt || tt.getBoundingClientRect().top <= Lt + 48) && (et = ht)
            }
            et !== bt.current && (bt.current = et, ht(et))
          },
          onWheel: kt,
          onTouchStart: kt,
          onPointerDown: kt,
          onKeyDown: kt
        },
        isSectionDrawn: tt => Rp || Gt.has(tt),
        sectionRef: tt => pt => {
          pt ? At.current.set(tt, pt) : At.current.delete(tt)
        }
      }
    }
    var bp = ht(2951),
      Up = ht(4536),
      Gp = ht(1646);

    function ep(tt) {
      let {
        emotes: pt,
        equippedEmoteIds: ht,
        ownedPacks: Lt,
        onUpdateLoadout: Rt,
        onEmoteSelected: At,
        onEquipPreviewSkin: bt
      } = tt;
      const {
        t: Ut
      } = (0, ft.A)(), Gt = new Set(ht), et = ht.length >= mt.m;
      return (0, Nt.jsxs)(Nt.Fragment, {
        children: [!1, (0, Nt.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Nt.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Ut("emotes:equippedCount", {
              count: ht.length,
              max: mt.m
            })
          }), (0, Nt.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Ut("emotes:loadoutHint")
          })]
        }), (0, Nt.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: pt.map((tt => {
            var pt, bt;
            let {
              VL: mt
            } = tt;
            const Tt = mt,
              Ot = ht.indexOf(Tt),
              rt = -1 !== Ot,
              ft = (0, St.s)("emote", Tt, Lt),
              Kt = ft || !rt && et;
            return (0, Nt.jsxs)("div", {
              className: kt()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: rt
              }),
              onClick: () => {
                At(Tt)
              },
              children: [(0, Nt.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, Nt.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,Up.h)("emote",Tt)})`
                  },
                  "aria-hidden": !0
                }), (0, Nt.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (pt = null === (bt = (0, bp.f)(Tt)) || void 0 === bt ? void 0 : bt.displayName) && void 0 !== pt ? pt : Tt
                })]
              }), (0, Nt.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [rt && (0, Nt.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Ot + 1
                }), ft && (0, Nt.jsx)(st.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, Nt.jsx)(Gp.d, {
                  tooltipInner: (0, Nt.jsx)(Nt.Fragment, {
                    children: Ut(rt ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, Nt.jsx)("div", {
                    className: kt()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Kt,
                      EmoteCustomPartToggleEquipped: rt
                    }),
                    onClick: tt => {
                      tt.stopPropagation(), Kt || function(tt) {
                        Gt.has(tt) ? Rt(ht.filter((pt => pt !== tt))) : et || Rt([...ht, tt])
                      }(Tt)
                    },
                    children: (0, Nt.jsx)(st.e, {
                      name: rt ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, Tt)
          }))
        })]
      })
    }

    function kp(tt) {
      var pt;
      let {
        HL: ht,
        VL: Lt,
        colourGroup: Rt,
        onPickColour: At
      } = tt;
      const bt = null === (pt = (0, Kt.f)(Lt)) || void 0 === pt ? void 0 : pt[1].toString(),
        Ut = Rt.colours.map(((tt, pt) => ({
          colour: tt,
          index: pt
        }))).sort(((tt, pt) => tt.colour.order - pt.colour.order));
      return (0, Nt.jsxs)("div", {
        className: "CharCustomisationPiecePanel",
        children: [(0, Nt.jsx)(st.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: rt.L[ht]
        }), (0, Nt.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: Ut.map((tt => {
            let {
              colour: pt,
              index: ht
            } = tt;
            return (0, Nt.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${ht+1}`,
              className: kt()("CosmeticColorOption", {
                CosmeticColorOptionSelected: bt === ht.toString()
              }),
              style: {
                backgroundColor: `rgb(${pt.rbg.join(",")})`
              },
              onClick: () => {
                At(ht)
              }
            }, pt.rbg.join())
          }))
        })]
      })
    }
    var mp = ht(4418),
      Tp = ht(3743);
    const Op = {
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

    function rp(tt) {
      let {
        get: {
          kind: pt,
          pack: ht
        }
      } = tt;
      const {
        t: Lt
      } = (0, ft.A)();
      return (0, Nt.jsxs)(Yt.G, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, mp.c)(ht, "triedOnGet")
        },
        children: [(0, Nt.jsx)(st.e, {
          name: "store"
        }), "characters" === pt ? Lt("homePage:getPack", {
          name: (0, Tp.f)(ht)
        }) : Lt(Op[pt])]
      })
    }
    var fp = ht(4204);

    function Kp(tt) {
      let {
        locked: pt,
        children: ht
      } = tt;
      return pt ? (0, Nt.jsx)(ip, {
        children: ht
      }) : ht
    }

    function ip(tt) {
      var pt;
      let {
        children: ht
      } = tt;
      const {
        t: Lt
      } = (0, ft.A)(), {
        userContext: Rt
      } = (0, Ut.d)(), At = null !== (pt = Rt.dailyDrop) && void 0 !== pt && pt.hidden ? Lt("dailyDrop:lockedFromHidden") : Lt("dailyDrop:lockedFrom");
      return (0, Nt.jsx)(Gp.d, {
        tooltipInner: (0, Nt.jsx)(Nt.Fragment, {
          children: At
        }),
        children: ht
      })
    }
    const qp = (0, Lt.memo)((function(tt) {
      var pt, ht;
      let {
        sections: et,
        jump: Pt,
        onSectionShown: gt
      } = tt;
      const {
        t: Ft
      } = (0, ft.A)(), {
        userContext: nt,
        isUserContextUpdating: vt
      } = (0, Ut.d)(), Zt = (0, Rt.e)(), {
        gameState: Ht
      } = (0, Dt.l)(["gameState"]), [Vt, hp] = (0, Lt.useState)({}), Rp = (0, Lt.useRef)(Vt);
      Rp.current = Vt;
      const [bp, Up] = (0, Lt.useState)({}), [Gp, mp] = (0, Lt.useState)(null), {
        previewEmote: Tp,
        triggerEmote: Op
      } = (0, It.e)(), ip = (0, Lt.useRef)(mt.y.reduce(((tt, pt) => (tt[pt] = (0, qt.d)(pt), tt)), {})), qp = (0, Lt.useRef)(!1), op = (0, Lt.useRef)(null), {
        listRef: Ip,
        listProps: Qp,
        isSectionDrawn: Yp,
        sectionRef: Bp
      } = Ap(et, Pt, gt), [Dp, Mp] = (0, Lt.useState)(!1), Cp = (0, Lt.useRef)(Tp);
      Cp.current = Tp;
      const jp = (0, Lt.useRef)(null),
        lp = (0, Lt.useRef)(null);

      function Xp() {
        null !== jp.current && (clearTimeout(jp.current), jp.current = null);
        const tt = lp.current;
        null !== tt && (lp.current = null, (0, Et.c)(nt, [
          ["emote", tt]
        ]))
      }

      function sp(tt, pt, ht) {
        var Lt;
        ip.current = {
          ...ip.current,
          [tt]: pt
        }, Zt(), ht && (0, Et.c)(nt, [
          [tt, pt]
        ]);
        const Rt = (0, Kt.f)(pt),
          At = Jt(tt, pt);
        Rt && null !== At && Up((tt => ({
          ...tt,
          [At]: parseInt(Rt[1])
        }))), null !== (Lt = op.current) && void 0 !== Lt && Lt.isReady() && op.current.updateCosmetic(tt, pt)
      }

      function dp(tt) {
        hp((pt => {
          const ht = {
            ...pt
          };
          return delete ht[tt], ht
        }))
      }

      function Wp(tt) {
        Object.keys(Vt).length > 0 && hp({});
        const pt = (0, St.k)(tt, ip.current, Pp, Fp);
        for (const [ht, Lt] of pt) sp(ht, Lt, !1);
        pt.length > 0 && (0, Et.c)(nt, pt)
      }(0, Qt.b)("cosmeticsUpdated", (tt => {
        let pt = !1;
        for (const {
            local: ht,
            HL: Lt,
            VL: Rt
          }
          of tt) {
          if (!ht) return;
          pt = !0, qp.current || sp(Lt, Rt, !1), Zt()
        }
        pt && (qp.current = !0)
      })), (0, Lt.useEffect)((() => {
        if (!vt) {
          for (const [tt, pt] of Object.entries(nt.getPlayerCosmetics())) sp(tt, pt, !1);
          Zt()
        }
      }), [vt]), (0, Lt.useEffect)((() => () => {
        Xp()
      }), []);
      const Pp = nt.getOwnedCosmeticPacks(),
        gp = (0, fp.b)(nt.dailyDrop, Pp),
        Fp = (tt, pt) => (0, fp.c)(gp, tt, pt),
        np = (0, dt.usePurchasesAllowed)(),
        vp = (0, Lt.useMemo)((() => {
          const tt = new Map;
          for (const pt of et) "characters" !== pt && tt.set(pt, Lp(pt, Pp, np, bp));
          return tt
        }), [et, Pp, np, bp]),
        Zp = nt.getPlayerRanks(),
        yp = nt === Gt.NULL_USER_CONTEXT ? "" : nt.getPlayerName(),
        Np = null !== (pt = null !== (ht = Vt.nameColour) && void 0 !== ht ? ht : nt.getPlayerCosmetics().nameColour) && void 0 !== pt ? pt : Tt.e,
        wp = (0, Lt.useMemo)((() => ({
          name: yp,
          ranks: Zp,
          nameColour: Np
        })), [yp, Zp, Np]),
        xp = Object.entries(it.b).filter((tt => {
          let [pt, ht] = tt;
          const Lt = Ct.c[ht.cosmeticPack],
            Rt = (0, jt.L)(ht.cosmetics, Pp) || (0, St.w)(ht.cosmetics, Pp),
            At = void 0 !== (0, St.f)(pt);
          return !!(Lt.clientSelectable || At || Rt) && !((Lt.purchasable || At) && !Rt && !np)
        })),
        Hp = "piece" === (null === Gp || void 0 === Gp ? void 0 : Gp.kind) ? Gp : null,
        Vp = null !== Hp && Vt[Hp.HL] === Hp.VL,
        cp = null !== Hp && !Vp && ip.current[Hp.HL] === Hp.VL,
        zp = null === Hp ? null : function(tt, pt, ht) {
          return pp(tt, pt, tp(tt, ht))
        }(Hp.HL, Hp.VL, Pp),
        ap = (Vp || cp) && null !== zp ? Hp : null,
        Ep = np && null !== Gp ? (0, St.h)(Gp, Pp) : null;

      function Sp(tt, pt) {
        let {
          HL: ht,
          VL: Lt
        } = tt;
        const Rt = `${ht}_${(0,Kt.f)(Lt)[0]}_${pt}`;
        Up((tt => ({
          ...tt,
          [Jt(ht, Lt)]: pt
        }))), mp({
          kind: "piece",
          HL: ht,
          VL: Rt
        }), ((tt, pt) => (0, St.s)(tt, pt, Pp) || Fp(tt, pt))(ht, Rt) ? hp((tt => ({
          ...tt,
          [ht]: Rt
        }))) : (Vt[ht] && dp(ht), sp(ht, Rt, !0))
      }

      function Jp(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Lt = pt === ip.current[tt],
          Rt = Vt[tt] === pt,
          At = (0, St.s)(tt, pt, Pp),
          bt = !At && (0, fp.c)(gp, tt, pt),
          Ut = At || bt,
          Gt = Ut || Lt ? [] : function(tt, pt, ht) {
            if ("cape" === tt) {
              const {
                needsSuperRankPerks: tt,
                rank: Lt
              } = Tt.g[pt];
              return [...tt && !(0, Ot.c)(ht) ? [Ot.q.rank] : [], ...void 0 === Lt || ht.includes(Lt) ? [] : [Lt]]
            }
            return "nameColour" !== tt || (0, xt.ne)(ht, pt) ? [] : [Ot.q.rank]
          }(tt, pt, Zp),
          et = 0 === Gt.length;
        return (0, Nt.jsx)(Kp, {
          locked: bt,
          children: (0, Nt.jsxs)("div", {
            "data-pad-focusable": !0,
            className: kt()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: Lt && !Rt,
              TryingOnCharCustomPartWrapper: Rt,
              DisabledCharCustomPartWrapper: !et,
              CharCustomPartWrapperProfileEffect: "profileEffect" === tt
            }),
            onClick: () => {
              if (!et) return ht = {
                HL: tt,
                VL: pt,
                missingRanks: Gt,
                playerRanks: Zp,
                canBuy: np
              }, void yt.NotificationProvider.showCustomPopup({
                body: tt => (0, Nt.jsx)(zt, {
                  ...ht,
                  closePopup: tt
                }),
                disableExitButton: !0
              });
              var ht;
              if (mp({
                  kind: "piece",
                  HL: tt,
                  VL: pt
                }), Ut) hp((ht => {
                if (ht[tt] === pt) {
                  const pt = {
                    ...ht
                  };
                  return delete pt[tt], pt
                }
                return {
                  ...ht,
                  [tt]: pt
                }
              }));
              else {
                var Lt;
                if (Vt[tt] && dp(tt), pt === ip.current[tt]) return;
                (Dp || null !== (Lt = op.current) && void 0 !== Lt && Lt.isReady()) && sp(tt, pt, !0)
              }
            },
            children: ["profileEffect" === tt && (0, Nt.jsx)(lt.d, {
              profileEffect: pt,
              name: nt.getPlayerName(),
              cosmetics: nt.getPlayerCosmetics()
            }), "profileEffect" !== tt && (0, Nt.jsx)(Wt.b, {
              HL: tt,
              VL: pt
            }), Ut && (0, Nt.jsx)(st.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), ht && (0, Nt.jsx)(st.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, pt)
      }

      function th() {
        return (0, Nt.jsxs)(Nt.Fragment, {
          children: [!1, (0, Nt.jsx)(wt, {
            wornOutfit: (0, ot.j)(ip.current),
            onApply: tt => {
              Wp(tt)
            }
          }), (0, Nt.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: xp.map((tt => {
              let [pt, ht] = tt;
              const {
                cosmetics: Lt
              } = ht, Rt = (0, it.f)(ht), At = (0, St.t)(Lt, Pp), bt = !At && function(tt, pt) {
                return Object.entries(pt).some((pt => {
                  let [ht, Lt] = pt;
                  return (0, fp.c)(tt, ht, Lt)
                }))
              }(gp, Lt), Ut = At || bt, Gt = (0, ot.e)(Rt, Vt), et = !Gt && (0, ot.e)(Lt, ip.current);
              return (0, Nt.jsx)(Kp, {
                locked: bt,
                children: (0, Nt.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: kt()("CharacterPresetCard", {
                    CharacterPresetCardActive: et,
                    CharacterPresetCardTryingOn: Gt
                  }),
                  onClick: () => {
                    mp({
                      kind: "characters",
                      setName: pt
                    }), Ut && !(0, St.w)(Lt, Pp) ? function(tt) {
                      (0, ot.e)(tt, Vt) ? hp({}): hp({
                        ...tt
                      })
                    }(Rt) : Wp(Rt)
                  },
                  children: [(0, Nt.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,Xt.j)(pt)})`
                    }
                  }), Ut && (0, Nt.jsx)(st.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, pt)
            }))
          }), xp.map((tt => {
            let [pt, {
              cosmetics: ht
            }] = tt;
            return (0, St.w)(ht, Pp) && (0, Nt.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, St.e)(ht).map((tt => {
                let [pt, ht] = tt;
                return Jp(pt, ht)
              }))
            }, pt)
          }))]
        })
      }

      function ph(tt) {
        return (0, Nt.jsxs)(Nt.Fragment, {
          children: [("cape" === tt || "nameColour" === tt) && !(0, Ot.c)(Zp) && (0, Nt.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, Nt.jsx)(Bt.g, {}), Ft((0, Bt.s)(Date.now()).unlockWithKey), np && (0, Nt.jsx)(Yt.m, {
              onClick: () => {
                ct()
              },
              children: Ft("general:getItNow")
            })]
          }), "characters" === tt && th(), "emote" === tt && (0, Nt.jsx)(ep, {
            emotes: vp.get("emote"),
            equippedEmoteIds: (0, St.n)(ip.current.emote, Pp, Fp),
            ownedPacks: Pp,
            onUpdateLoadout: tt => {
              const pt = (0, qt.l)(tt);
              var ht;
              ip.current = {
                ...ip.current,
                emote: pt
              }, nt.setPlayerCosmetics("emote", pt), Zt(), ht = pt, lp.current = ht, null !== jp.current && clearTimeout(jp.current), jp.current = setTimeout(Xp, 350)
            },
            onEmoteSelected: tt => {
              Op(tt), mp({
                kind: "piece",
                HL: "emote",
                VL: tt
              })
            },
            onEquipPreviewSkin: () => {
              ! function(tt, pt) {
                for (const ht of mt.y)(0, it.j)(ht) && tt(ht, "skin" === ht ? "skin_preview" : `${ht}_none`, !1);
                pt()
              }(sp, Zt)
            }
          }), "characters" !== tt && "emote" !== tt && (pt = tt, (0, Nt.jsxs)(Nt.Fragment, {
            children: [!1, (0, Nt.jsx)("div", {
              className: kt()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === pt
              }),
              children: vp.get(pt).map((tt => {
                let {
                  VL: ht,
                  hasColours: Lt
                } = tt;
                return Jp(pt, ht, Lt)
              }))
            })]
          }))]
        });
        var pt
      }
      return (0, Nt.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, Nt.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, Nt.jsx)("div", {
            ref: Ip,
            className: "CharCustomisPartSelectorWrapper",
            ...Qp,
            children: et.map((tt => (0, Nt.jsxs)("section", {
              ref: Bp(tt),
              className: kt()("CharCustomisationSection", {
                CharCustomisationSectionPending: !Yp(tt)
              }),
              children: [(0, Nt.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, Nt.jsx)(st.e, {
                  name: rt.L[tt]
                }), Ft(rt.P[tt])]
              }), Yp(tt) && ph(tt)]
            }, tt)))
          }), (0, Nt.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [Dp && (0, Nt.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, Nt.jsx)(ut.d, {
                cosmetics: {
                  ...ip.current,
                  ...Vt
                }
              })
            }), !Dp && (0, Nt.jsx)(Mt.CharacterPreview, {
              ref: op,
              forcedCosmetics: Vt,
              ak: Tp.id,
              emotePlaySeq: Tp.seq,
              nametag: wp,
              onReady: () => {
                for (const tt of mt.y) sp(tt, ip.current[tt], !1)
              },
              onDrawn: tt => {
                var pt, ht;
                const Lt = null === (pt = op.current) || void 0 === pt || null === (ht = pt.getDevTools()) || void 0 === ht ? void 0 : ht.canvas(),
                  Rt = (tt, pt) => 0 === Object.keys(Rp.current).length && JSON.stringify(nt.getPlayerCosmetics()) === tt && Cp.current.seq === pt.seq && null === Cp.current.id,
                  Ut = JSON.stringify(nt.getPlayerCosmetics()),
                  Gt = Cp.current;
                if (!At.g || !tt || void 0 === Lt || !Rt(Ut, Gt)) return;
                const et = (0, bt.h)(nt),
                  kt = op.current.hideNametag();
                (0, bt.e)(Lt, et, (() => Rt(Ut, Gt))).catch((tt => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", tt)
                })).finally(kt)
              },
              onSetupFailed: () => {
                Mp(!0)
              }
            }), null !== ap && (0, Nt.jsx)(kp, {
              HL: ap.HL,
              VL: ap.VL,
              colourGroup: zp,
              onPickColour: tt => {
                Sp(ap, tt)
              }
            }), null !== Ep && (0, Nt.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, Nt.jsx)(rp, {
                get: Ep
              })
            })]
          })]
        })
      })
    }))
  },
  57269: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CharacterPreview: () => it
    });
    var Lt = ht(64),
      Rt = ht(5143),
      At = ht(752),
      bt = ht(4218),
      Ut = ht(37510),
      Gt = ht(37499),
      et = ht(5101),
      kt = ht(4554),
      mt = ht(1532),
      Tt = ht(1504);

    function Ot(tt, pt, ht) {
      let {
        framing: Lt,
        owner: Rt
      } = ht;
      try {
        (0, mt.logClientErrorFromEveryPage)(pt, {
          site: "characterPreview",
          step: tt,
          framing: Lt,
          owner: Rt,
          client: Gt.j.client()
        })
      } catch (At) {
        console.warn("Failed to log the character preview's failure", At)
      }
    }
    let rt = null;
    const ft = [],
      Kt = .6 * Math.PI,
      it = (0, Lt.memo)((0, Lt.forwardRef)((function(tt, pt) {
        let {
          onReady: ht,
          onDrawn: mt,
          onSetupFailed: it,
          owner: qt = "other",
          framing: ot = "player",
          forcedCosmetics: It,
          ak: Qt,
          emotePlaySeq: Yt,
          turntableFromYaw: Bt = null,
          nametag: Dt
        } = tt;
        const Mt = (0, Lt.useRef)(null),
          {
            width: Ct,
            height: jt
          } = (0, Rt.e)(Mt),
          lt = (0, Lt.useRef)({
            width: Ct,
            height: jt
          });
        lt.current = {
          width: Ct,
          height: jt
        };
        const Xt = (0, Lt.useRef)(null),
          st = (0, Lt.useRef)({}),
          dt = (0, Lt.useRef)({}),
          [Wt, ut] = (0, Lt.useState)(!1),
          Pt = (0, Lt.useRef)(ht);
        Pt.current = ht;
        const gt = (0, Lt.useRef)(mt);
        gt.current = mt;
        const Ft = (0, Lt.useRef)(it);
        Ft.current = it;
        const nt = (0, Lt.useRef)(null),
          vt = (0, Lt.useRef)(!1),
          Zt = (0, Lt.useRef)(Dt);
        Zt.current = Dt;
        const yt = (0, Lt.useRef)(0),
          Nt = (0, Lt.useRef)(!1),
          wt = (0, Lt.useRef)({
            framing: ot,
            owner: qt
          }),
          xt = (0, Lt.useCallback)((() => {
            const tt = Xt.current;
            if (!tt || !gt.current || vt.current || !Nt.current) return;
            const pt = {};
            nt.current = pt, queueMicrotask((() => {
              if (nt.current !== pt) return;
              const ht = Promise.all(At.y.map((pt => tt.untilDrawn(pt)))).then((() => !0), (pt => (console.error("Failed to draw the character preview", pt), Xt.current === tt && tt.isReady() && Ot("draw", pt, wt.current), !1))),
                Lt = new Promise((tt => {
                  setTimeout((() => {
                    tt(!1)
                  }), 1e4)
                }));
              Promise.race([ht, Lt]).then((ht => {
                const Lt = gt.current;
                Xt.current === tt && nt.current === pt && !vt.current && Lt && (vt.current = !0, Lt(ht))
              }))
            }))
          }), []);
        return (0, Lt.useImperativeHandle)(pt, (() => {
          const tt = (tt, pt) => {
            var ht;
            (st.current[tt] = pt, null !== It && void 0 !== It && It[tt]) || (null === (ht = Xt.current) || void 0 === ht || ht.setCosmetic(tt, pt), xt())
          };
          return {
            updateCosmetic: tt,
            setAllCosmetics(pt) {
              for (const Lt of At.y) {
                var ht;
                tt(Lt, null !== (ht = pt[Lt]) && void 0 !== ht ? ht : (0, bt.d)(Lt))
              }
            },
            isReady() {
              var tt, pt;
              return null !== (tt = null === (pt = Xt.current) || void 0 === pt ? void 0 : pt.isReady()) && void 0 !== tt && tt
            },
            resetCamera() {
              var tt;
              null === (tt = Xt.current) || void 0 === tt || tt.resetCamera()
            },
            setOrbit(tt) {
              var pt;
              null === (pt = Xt.current) || void 0 === pt || pt.setOrbit(tt)
            },
            turnCamera(tt) {
              var pt;
              const ht = Ut.e[ot];
              null === (pt = Xt.current) || void 0 === pt || pt.setOrbit({
                ...ht,
                yaw: ht.yaw + tt
              })
            },
            async ensureReadyForCapture(tt) {
              var pt;
              await (null === (pt = Xt.current) || void 0 === pt ? void 0 : pt.untilDrawn(tt))
            },
            getDevTools() {
              var tt;
              return null !== (tt = Xt.current) && void 0 !== tt && tt.isReady() ? Xt.current.dev : null
            },
            hideNametag() {
              var tt;
              return yt.current++, null === (tt = Xt.current) || void 0 === tt || tt.setNametag(null), () => {
                var tt, pt;
                (yt.current--, 0 === yt.current) && (null === (tt = Xt.current) || void 0 === tt || tt.setNametag(null !== (pt = Zt.current) && void 0 !== pt ? pt : null))
              }
            }
          }
        }), [It, ot, xt]), (0, Lt.useEffect)((() => {
          const tt = et.d.register(qt);
          let pt = !0;
          const ht = tt => {
            const ht = Xt.current,
              Lt = Gt.j.openCharacter(Mt.current, ot);
            if (Xt.current = Lt, rt = Lt, ht) {
              ht.close();
              const {
                width: tt,
                height: pt
              } = lt.current;
              tt > 0 && pt > 0 && Lt.resize(tt, pt)
            }
            dt.current = {}, ut(!1), Lt.ready.then((() => {
              if (pt && Xt.current === Lt)
                if (ut(!0), tt) {
                  Lt.resetCamera();
                  for (const tt of At.y) {
                    var ht;
                    Lt.setCosmetic(tt, null !== (ht = st.current[tt]) && void 0 !== ht ? ht : (0, bt.d)(tt))
                  }
                } else Pt.current()
            })).catch((tt => {
              var ht;
              (console.error("Failed to set up the character preview", tt), pt && Xt.current === Lt) && (Ot("setup", tt, wt.current), null === (ht = Ft.current) || void 0 === ht || ht.call(Ft))
            }))
          };
          ht(!1);
          const Lt = {
            reopen: () => {
              ht(!0)
            }
          };
          return ft.push(Lt), () => {
            pt = !1, tt();
            const ht = Xt.current;
            rt === ht && (ht.resetCamera(), rt = null), ht.close(), Xt.current = null;
            const Rt = ft.indexOf(Lt);
            if (ft.splice(Rt, 1), Rt === ft.length && Rt > 0) {
              const tt = ft[Rt - 1];
              queueMicrotask((() => {
                ft.at(-1) === tt && null === rt && Gt.j.sharesCharacter() && tt.reopen()
              }))
            }
          }
        }), []), (0, Lt.useEffect)((() => {
          Ct <= 0 || jt <= 0 || Xt.current.resize(Ct, jt)
        }), [Ct, jt]), (0, Lt.useEffect)((() => {
          if (!Wt) return;
          const tt = dt.current;
          for (const pt of At.y) {
            const ht = null === It || void 0 === It ? void 0 : It[pt],
              Lt = tt[pt];
            ht && ht !== Lt ? Xt.current.setCosmetic(pt, ht) : !ht && Lt && st.current[pt] && Xt.current.setCosmetic(pt, st.current[pt])
          }
          dt.current = {
            ...It
          }, Nt.current = !0, xt()
        }), [It, Wt, xt]), (0, Lt.useEffect)((() => {
          Wt && Xt.current.playEmote(null !== Qt && void 0 !== Qt ? Qt : null)
        }), [Qt, Yt, Wt]), (0, Lt.useEffect)((() => {
          Wt && 0 === yt.current && Xt.current.setNametag(null !== Dt && void 0 !== Dt ? Dt : null)
        }), [Dt, Wt]), (0, Lt.useEffect)((() => {
          if (!Wt || null === Bt) return;
          const tt = Xt.current,
            {
              pitch: pt,
              radius: ht
            } = Ut.e[ot];
          if ((0, kt.c)()) return tt.setOrbit({
            yaw: Bt + Kt,
            pitch: pt,
            radius: ht
          }), () => {
            rt === tt && tt.resetCamera()
          };
          const Lt = performance.now();
          let Rt = 0;
          const At = bt => {
            Xt.current === tt && (tt.setOrbit({
              yaw: Bt + (bt - Lt) / 6e3 * 2 * Math.PI,
              pitch: pt,
              radius: ht
            }), Rt = requestAnimationFrame(At))
          };
          return Rt = requestAnimationFrame(At), () => {
            cancelAnimationFrame(Rt), rt === tt && tt.resetCamera()
          }
        }), [Wt, Bt]), (0, Tt.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Mt
        })
      })))
  },
  37536: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(2391),
      Rt = ht(1823);
    const At = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(tt, pt) {
        tt !== this.userContext && this.sendHeld(), this.userContext = tt;
        for (const [Lt, Rt] of pt) this.pending.set(Lt, Rt);
        if (null !== this.timer) return;
        const ht = this.lastSentAt + 1100 - Date.now();
        ht <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), ht), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(tt) {
        const pt = Array.from(this.pending, (tt => {
          let [pt, ht] = tt;
          return {
            HL: pt,
            VL: ht
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Rt.d.updateCosmetics(tt, pt).catch((tt => {
          console.error("Failed to update cosmetics", tt)
        }))
      }
    };

    function bt(tt, pt) {
      for (const [ht, Lt] of pt) tt.setPlayerCosmetics(ht, Lt);
      if (null === Lt.gameBridge.latest("connectedGame").websocketUrl) At.save(tt, pt);
      else
        for (const [ht, Rt] of pt) Lt.gameBridge.send("updateMyCosmetic", {
          HL: ht,
          VL: Rt
        })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);