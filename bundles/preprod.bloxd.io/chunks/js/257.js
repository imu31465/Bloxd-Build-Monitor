export const id = 257;
export const ids = [257, 652];
export const modules = {
  56722: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      CharacterCustomisationUI: () => mL
    });
    var Yb = Qb(73),
      Vb = Qb(3552),
      Hb = Qb(5562),
      Sb = Qb(5532),
      rb = Qb(1400),
      fb = Qb(1403),
      mb = Qb(1385),
      Ab = Qb.n(mb),
      Fb = Qb(773),
      wb = Qb(717),
      Xb = Qb(705),
      Gb = Qb(1477),
      Tb = Qb(2891),
      kb = Qb(1933),
      ib = Qb(4084),
      ab = Qb(4089),
      lb = Qb(2896),
      Nb = Qb(4372),
      sb = Qb(2476),
      xb = Qb(1811),
      zb = Qb(2823),
      Pb = Qb(3738),
      gb = Qb(23),
      Jb = Qb(4161),
      eb = Qb(1868),
      Kb = Qb(2033);
    class pb {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(bb) {
        null !== bb && bb !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = bb)
      }
      isFor(bb) {
        return null === this.accountId || this.accountId === bb
      }
      overlay(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return bb.map(((bb, Qb) => {
          var Yb, Vb;
          return null !== (Yb = null !== (Vb = this.slots.get(Qb)) && void 0 !== Vb ? Vb : Lb.get(Qb)) && void 0 !== Yb ? Yb : bb
        }))
      }
    }
    class Mb extends Jb.e {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new pb;
        super("saved outfits", (async Lb => {
          const Qb = bb.isFor(Lb.whamm),
            Yb = new Map(bb.slots),
            Vb = await eb.c.getSavedOutfits(Lb);
          return Qb ? bb.overlay(Vb, Yb) : Vb
        })), this.unsaved = bb, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(bb, Lb) {
        var Qb, Yb;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(bb)) || this.unsaved.before.set(bb, null !== (Qb = null === (Yb = this.getState().data) || void 0 === Yb ? void 0 : Yb[bb]) && void 0 !== Qb ? Qb : {});
        this.unsaved.slots.set(bb, Lb), this.update((Qb => Qb.map(((Qb, Yb) => Yb === bb ? Lb : Qb)))), this.sending || this.sendUnsaved()
      }
      clear(bb) {
        this.save(bb, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let bb = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Qb = new Map(this.unsaved.slots);
          let Yb = this.getState().accountId;
          try {
            const bb = await fb.userContextManager.getCurrentUserContext();
            if (Yb = bb.whamm, this.unsaved.moveTo(bb.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Lb,
              data: Vb
            } = this.getState();
            let Hb = Vb;
            Lb === bb.whamm && null !== Hb || (Hb = this.unsaved.overlay(await eb.c.getSavedOutfits(bb)), this.refresh()), await eb.c.setSavedOutfits(bb, Hb), this.unsaved.isFor(bb.whamm) && Hb.forEach(((bb, Lb) => {
              const Yb = this.unsaved.slots.get(Lb);
              void 0 === Yb || Yb === Qb.get(Lb) ? this.unsaved.before.delete(Lb) : this.unsaved.before.set(Lb, bb)
            }))
          } catch (Lb) {
            if (console.error("Failed to save outfits", Lb), this.getState().accountId === Yb && [...this.unsaved.slots].every((bb => {
                let [Lb, Yb] = bb;
                return Qb.get(Lb) === Yb
              }))) {
              const Lb = [...Qb.values()].every(ab.k);
              Kb.h.showMessage({
                translationKey: Lb ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Yb = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((bb => bb.map(((bb, Lb) => {
                var Qb;
                return null !== (Qb = Yb.get(Lb)) && void 0 !== Qb ? Qb : bb
              })))), bb = !0
            }
          }
          for (const [bb, Lb] of Qb) this.unsaved.slots.get(bb) === Lb && this.unsaved.slots.delete(bb)
        }
        this.sending = !1, bb && this.refresh()
      }
    }
    const ob = new Mb;
    var jb = Qb(56731),
      Ib = Qb(1927),
      Eb = Qb(2887),
      Ob = Qb(4300),
      Bb = Qb(4339),
      hb = Qb(2828),
      tb = Qb(1729);
    Qb(36893), Qb(36881), Qb(4377);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Qb(4553);
    var Cb = Qb(2508),
      qb = Qb(4397),
      ub = Qb(4404),
      cb = Qb(1710),
      yb = Qb(3772),
      Wb = Qb(1694),
      Db = Qb(1569);

    function Ub(bb) {
      let {
        wornOutfit: Lb,
        onApply: Qb,
        onOverwrite: Vb,
        onDelete: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Gb.F)(), {
        accountId: fb,
        data: mb
      } = (0, Jb.h)(ob, !1), {
        userContext: Fb
      } = (0, rb.e)();

      function wb(bb) {
        var Qb;
        return (0, ab.d)(null !== (Qb = ob.getState().data) && void 0 !== Qb ? Qb : [], Lb, bb) ? (Kb.h.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (ob.save(bb, Lb), !0)
      }
      return (0, Yb.useEffect)((() => {
        ob.ensureLoaded()
      }), []), null === mb || fb !== Fb.whamm ? null : (0, Db.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, Db.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, Db.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: Sb("homePage:myOutfits")
          })
        }), (0, Db.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: mb.map(((bb, Yb) => {
            const rb = (0, ab.k)(bb);
            return (0, Db.jsxs)("div", {
              className: Ab()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !rb
              }),
              children: [(0, Db.jsxs)("div", {
                ...(0, xb.lb)(),
                role: rb ? "button" : "link",
                "data-pad-focusable": !0,
                className: Ab()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: rb,
                  CharacterPresetCardActive: !rb && (0, ab.f)(bb, Lb)
                }),
                onClick: () => {
                  rb ? wb(Yb) : Qb(bb)
                },
                children: [rb && (0, Db.jsxs)(Db.Fragment, {
                  children: [(0, Db.jsx)(tb.b, {
                    name: "plus"
                  }), Sb("homePage:saveOutfit")]
                }), !rb && (0, Db.jsxs)(Db.Fragment, {
                  children: [(0, Db.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Db.jsx)(yb.c, {
                      cosmetics: bb
                    })
                  }), (0, Db.jsx)(xb.ab, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, ab.f)(Lb, bb) || wb(Yb) && Vb(Yb, bb)
                    },
                    children: Sb("general:save")
                  })]
                })]
              }), !rb && (0, Db.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Sb("general:delete"),
                title: Sb("general:delete"),
                onClick: () => {
                  !async function(bb, Lb) {
                    const Qb = await Wb.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: Yb,
                        data: Vb
                      } = ob.getState();
                    !0 === Qb && Yb === fb && null !== Vb && (0, ab.j)(Vb[bb], Lb) && (ob.clear(bb), Hb(bb))
                  }(Yb, bb)
                },
                children: (0, Db.jsx)(tb.b, {
                  name: "trash-can"
                })
              })]
            }, Yb)
          }))
        })]
      })
    }
    var Zb = Qb(445),
      nb = Qb(1702);

    function vb() {
      (0, zb.n)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function Rb(bb) {
      let {
        qV: Lb,
        uV: Qb,
        missingRanks: Yb,
        playerRanks: Vb,
        canBuy: Hb,
        closePopup: Sb
      } = bb;
      const {
        t: rb
      } = (0, Gb.F)(), fb = (0, Pb.u)(Date.now()), mb = Xb.n.find((bb => Vb.includes(bb.rank))), Ab = rb((void 0 === mb ? fb : (0, Pb.o)(mb.id)).nameKey), {
        title: Fb,
        subtitle: Tb,
        textOpts: kb,
        soldRankUnlocks: ib
      } = function(bb, Lb, Qb, Yb) {
        const Vb = bb.find((bb => !(0, Xb.f)(Xb.n, bb)));
        if (void 0 === Vb) return {
          title: Qb.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Vb) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Yb
            }
          },
          soldRankUnlocks: !1
        };
        const Hb = {
          rank: wb.i[Vb].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Lb.some(wb.o) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Hb,
            subtitle: {
              ...Hb,
              tierRank: Yb
            }
          },
          soldRankUnlocks: !1
        }
      }(Yb, Vb, fb, Ab), ab = Hb && ib;
      return (0, Db.jsx)(nb.g, {
        className: "RankLockedCosmeticPopup",
        title: Fb,
        subtitle: Tb,
        textOpts: kb,
        confirm: ab ? {
          text: "general:getItNow",
          onClick: () => {
            Sb(), vb()
          }
        } : {
          text: "general:ok",
          onClick: Sb
        },
        cancel: ab ? {
          text: "general:cancel",
          onClick: Sb
        } : void 0,
        children: (0, Db.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Db.jsx)(ub.c, {
            qV: Lb,
            uV: Qb
          })
        })
      })
    }
    var db = Qb(36936),
      bL = Qb(4055),
      LL = Qb(3612);
    const QL = {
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

    function YL(bb) {
      let {
        gets: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Gb.F)();
      return (0, Db.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: Lb.map((bb => {
          let {
            kind: Lb,
            pack: Yb
          } = bb;
          return (0, Db.jsxs)(xb.m, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, Ob.f)(Yb, "triedOnGet")
            },
            children: [(0, Db.jsx)(tb.b, {
              name: "store"
            }), "characters" === Lb ? Qb("homePage:getPack", {
              name: (0, LL.e)(Yb)
            }) : Qb(QL[Lb])]
          }, Lb + Yb)
        }))
      })
    }
    var VL = Qb(4063);

    function HL(bb) {
      let {
        locked: Lb,
        children: Qb
      } = bb;
      return Lb ? (0, Db.jsx)(SL, {
        children: Qb
      }) : Qb
    }

    function SL(bb) {
      var Lb;
      let {
        children: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Gb.F)(), {
        userContext: Vb
      } = (0, rb.e)(), Hb = null !== (Lb = Vb.dailyDrop) && void 0 !== Lb && Lb.hidden ? Yb("dailyDrop:lockedFromHidden") : Yb("dailyDrop:lockedFrom");
      return (0, Db.jsx)(cb.d, {
        tooltipInner: (0, Db.jsx)(Db.Fragment, {
          children: Hb
        }),
        children: Qb
      })
    }

    function rL(bb) {
      let {
        pack: Lb,
        ownedPacks: Qb,
        showStoreLink: Yb = !1,
        children: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Gb.F)(), Sb = Ib.b[Lb].purchasable && !Qb.includes(Lb) && Ib.u.includes(Lb), rb = Ob.g[Lb];
      return (0, Db.jsxs)("div", {
        className: Ab()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: Sb
        }),
        children: [rb && (0, Db.jsx)(rb, {}), (0, Db.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, Db.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, LL.e)(Lb)
          }), (Sb || Yb) && (0, Db.jsxs)(xb.J, {
            onClick: () => {
              Sb ? (0, Ob.f)(Lb) : (0, zb.n)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, Db.jsx)(tb.b, {
              name: "store"
            }), " ", Hb("general:viewInShop")]
          })]
        }), Sb && "bee" === Lb && (0, Db.jsx)(Ob.c, {}), Vb]
      })
    }

    function fL(bb) {
      let {
        equippedEmoteIds: Lb,
        ownedPacks: Qb,
        canBuy: Yb,
        onUpdateLoadout: Vb,
        onEmoteSelected: Hb,
        onEquipPreviewSkin: Sb
      } = bb;
      const {
        t: rb
      } = (0, Gb.F)(), fb = new Set(Lb), mb = new Map, wb = Object.keys(Tb.e.emote).sort(((bb, Lb) => {
        var Qb, Yb, Vb, Hb;
        return (null !== (Qb = null === (Yb = (0, Tb.k)("emote", bb)) || void 0 === Yb ? void 0 : Yb.clientIdx) && void 0 !== Qb ? Qb : 0) - (null !== (Vb = null === (Hb = (0, Tb.k)("emote", Lb)) || void 0 === Hb ? void 0 : Hb.clientIdx) && void 0 !== Vb ? Vb : 0)
      })).filter((bb => {
        const Lb = (0, Tb.n)("emote", bb),
          Vb = (0, Eb.H)("emote", bb, Qb);
        return !(Lb.purchasable && !Vb && !Yb) && (Lb.clientSelectable || Vb)
      }));
      for (const Ab of wb) {
        const bb = (0, Tb.k)("emote", Ab).cosmeticPack;
        mb.has(bb) || mb.set(bb, []), mb.get(bb).push(Ab)
      }
      const Xb = Array.from(mb.keys());
      return (0, Db.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, Db.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Db.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: rb("emotes:equippedCount", {
              count: Lb.length,
              max: Fb.m
            })
          }), (0, Db.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: rb("emotes:loadoutHint")
          })]
        }), Xb.map((bb => {
          const Yb = mb.get(bb);
          return (0, Db.jsx)(rL, {
            pack: bb,
            ownedPacks: Qb,
            children: (0, Db.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: Yb.map((bb => {
                var Yb;
                const Sb = Lb.indexOf(bb),
                  mb = -1 !== Sb,
                  wb = Lb.length >= Fb.m,
                  Xb = (0, bL.r)("emote", bb, Qb),
                  Gb = Xb || !mb && wb,
                  Tb = (0, lb.e)(bb);
                return (0, Db.jsxs)("div", {
                  className: Ab()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: mb
                  }),
                  onClick: () => {
                    Hb(bb)
                  },
                  children: [(0, Db.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, Db.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,qb.f)("emote",bb)})`
                      },
                      "aria-hidden": !0
                    }), (0, Db.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (Yb = null === Tb || void 0 === Tb ? void 0 : Tb.displayName) && void 0 !== Yb ? Yb : bb
                    })]
                  }), (0, Db.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [mb && (0, Db.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: Sb + 1
                    }), Xb && (0, Db.jsx)(tb.b, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, Db.jsx)(cb.d, {
                      tooltipInner: (0, Db.jsx)(Db.Fragment, {
                        children: rb(mb ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, Db.jsx)("div", {
                        className: Ab()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: Gb,
                          EmoteCustomPartToggleEquipped: mb
                        }),
                        onClick: Qb => {
                          Qb.stopPropagation(), Gb || function(bb) {
                            fb.has(bb) ? Vb(Lb.filter((Lb => Lb !== bb))) : Lb.length >= Fb.m || Vb([...Lb, bb])
                          }(bb)
                        },
                        children: (0, Db.jsx)(tb.b, {
                          name: mb ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, bb)
              }))
            })
          }, bb)
        }))]
      })
    }
    const mL = (0, Yb.memo)((function(bb) {
      var Lb, Qb;
      let {
        selectedTab: mb
      } = bb;
      const lb = "characters" === mb ? "skin" : mb,
        {
          t: zb
        } = (0, Gb.F)(),
        {
          userContext: Jb,
          isUserContextUpdating: eb
        } = (0, rb.e)(),
        Kb = (0, Vb.d)(),
        {
          gameState: pb
        } = (0, gb.m)(["gameState"]),
        [Mb, Ob] = (0, Yb.useState)({}),
        qb = (0, Yb.useRef)(Mb);
      qb.current = Mb;
      const [cb, nb] = (0, Yb.useState)({}), [LL, QL] = (0, Yb.useState)(null), {
        previewEmote: SL,
        triggerEmote: mL
      } = (0, Nb.c)(), AL = (0, Yb.useRef)(Fb.x.reduce(((bb, Lb) => (bb[Lb] = (0, ib.d)(Lb), bb)), {})), FL = (0, Yb.useRef)(!1), wL = (0, Yb.useRef)(null), [XL, GL] = (0, Yb.useState)(!1), TL = (0, Yb.useRef)(SL);
      TL.current = SL;
      const kL = (0, Yb.useRef)(null),
        iL = (0, Yb.useRef)(null);

      function aL() {
        null !== kL.current && (clearTimeout(kL.current), kL.current = null);
        const bb = iL.current;
        null !== bb && (iL.current = null, (0, db.e)(Jb, [
          ["emote", bb]
        ]))
      }

      function lL(bb, Lb, Qb) {
        var Yb, Vb, Hb;
        AL.current = {
          ...AL.current,
          [bb]: Lb
        }, Kb(), Qb && ((0, db.e)(Jb, [
          [bb, Lb]
        ]), QL(null));
        const Sb = (0, Tb.k)(bb, Lb);
        if (null !== Sb && void 0 !== Sb && Sb.colourGroup && null !== (Yb = Ib.b[Sb.cosmeticPack].colourGroups) && void 0 !== Yb && null !== (Vb = Yb[Sb.colourGroup]) && void 0 !== Vb && Vb.showSwatchSelector) {
          const Qb = (0, Tb.h)(Lb);
          Qb && nb((Lb => ({
            ...Lb,
            [`${Sb.cosmeticPack}_${bb}_${Sb.colourGroup}`]: parseInt(Qb[1])
          })))
        }
        null !== (Hb = wL.current) && void 0 !== Hb && Hb.isReady() && wL.current.updateCosmetic(bb, Lb)
      }

      function NL(bb) {
        Ob((Lb => {
          const Qb = {
            ...Lb
          };
          return delete Qb[bb], Qb
        }))
      }

      function sL(bb, Lb) {
        let {
          undoable: Qb
        } = Lb;
        Object.keys(Mb).length > 0 && Ob({});
        const Yb = (0, bL.j)(bb, AL.current, xL, PL);
        if (Qb) {
          if (Yb.length > 0) {
            const Lb = AL.current;
            QL({
              kind: "worn",
              outfit: void 0 === bb.walk ? (0, ab.m)(Lb) : {
                ...(0, ab.m)(Lb),
                walk: Lb.walk
              }
            })
          }
        } else QL(null);
        for (const [Vb, Hb] of Yb) lL(Vb, Hb, !1);
        Yb.length > 0 && (0, db.e)(Jb, Yb)
      }(0, sb.c)("cosmeticsUpdated", (bb => {
        let Lb = !1;
        for (const {
            local: Qb,
            qV: Yb,
            uV: Vb
          }
          of bb) {
          if (!Qb) return;
          Lb = !0, FL.current || lL(Yb, Vb, !1), Kb()
        }
        Lb && (FL.current = !0)
      })), (0, Yb.useEffect)((() => {
        if (!eb) {
          for (const [bb, Lb] of Object.entries(Jb.getPlayerCosmetics())) lL(bb, Lb, !1);
          Kb()
        }
      }), [eb]), (0, Yb.useEffect)((() => () => {
        aL()
      }), []);
      const xL = Jb.getOwnedCosmeticPacks(),
        zL = (0, VL.d)(Jb.dailyDrop, xL),
        PL = (bb, Lb) => (0, VL.e)(zL, bb, Lb),
        gL = (0, Cb.usePurchasesAllowed)(),
        JL = Jb.getPlayerRanks(),
        eL = Jb === fb.NULL_USER_CONTEXT ? "" : Jb.getPlayerName(),
        KL = null !== (Lb = null !== (Qb = Mb.nameColour) && void 0 !== Qb ? Qb : Jb.getPlayerCosmetics().nameColour) && void 0 !== Lb ? Lb : wb.d,
        pL = (0, Yb.useMemo)((() => ({
          name: eL,
          ranks: JL,
          nameColour: KL
        })), [eL, JL, KL]),
        ML = Object.keys(Tb.e[lb]).filter((bb => {
          const Lb = (0, Tb.n)(lb, bb),
            Qb = (0, Eb.H)(lb, bb, xL);
          return !(Lb.purchasable && !Qb && !gL) && (Lb.clientSelectable || Qb)
        })).sort(((bb, Lb) => {
          var Qb, Yb, Vb, Hb;
          return (null !== (Qb = null === (Yb = (0, Tb.k)(lb, bb)) || void 0 === Yb ? void 0 : Yb.clientIdx) && void 0 !== Qb ? Qb : 0) - (null !== (Vb = null === (Hb = (0, Tb.k)(lb, Lb)) || void 0 === Hb ? void 0 : Hb.clientIdx) && void 0 !== Vb ? Vb : 0)
        })),
        oL = new Map;
      for (const Yb of ML) {
        var jL;
        const bb = null === (jL = (0, Tb.k)(lb, Yb)) || void 0 === jL ? void 0 : jL.cosmeticPack;
        oL.has(bb) || oL.set(bb, []), oL.get(bb).push(Yb)
      }
      const IL = function(bb, Lb) {
          const Qb = new Set,
            Yb = new Set;
          for (const [Vb, Hb] of Object.entries(Tb.e[bb])) {
            if (void 0 === Hb.colourGroup) continue;
            const Sb = `${Hb.cosmeticPack}_${Hb.colourGroup}`;
            ((0, bL.r)(bb, Vb, Lb) ? Yb : Qb).add(Sb)
          }
          return new Set([...Qb].filter((bb => Yb.has(bb))))
        }(lb, xL),
        EL = new Map;
      for (const [Yb, Vb] of oL) {
        const bb = [],
          Lb = new Map;
        for (const Yb of Vb) {
          var OL, BL;
          const Qb = null !== (OL = null === (BL = (0, Tb.k)(lb, Yb)) || void 0 === BL ? void 0 : BL.colourGroup) && void 0 !== OL ? OL : null;
          Lb.has(Qb) || (Lb.set(Qb, []), bb.push(Qb)), Lb.get(Qb).push(Yb)
        }
        const Qb = bb.map((bb => {
          var Qb;
          const Vb = Lb.get(bb),
            Hb = bb ? null === (Qb = Ib.b[Yb].colourGroups) || void 0 === Qb ? void 0 : Qb[bb] : void 0,
            Sb = !0 === (null === Hb || void 0 === Hb ? void 0 : Hb.showSwatchSelector) && !IL.has(`${Yb}_${bb}`);
          if (Sb && Hb) {
            var rb;
            const Lb = null !== (rb = cb[`${Yb}_${lb}_${bb}`]) && void 0 !== rb ? rb : (0, Ib.i)(Hb.colours);
            return {
              groupName: bb,
              showSwatch: Sb,
              cosmetics: Vb.filter((bb => {
                const Qb = (0, Tb.h)(bb);
                return !Qb || Lb.toString() === Qb[1].toString()
              }))
            }
          }
          return {
            groupName: bb,
            cosmetics: Vb,
            showSwatch: Sb
          }
        }));
        EL.set(Yb, Qb)
      }
      const hL = Array.from(oL.keys()),
        tL = new Map;
      for (const [Yb, Vb] of Object.entries(kb.d)) {
        const bb = Ib.b[Vb.cosmeticPack],
          Lb = (0, Eb.F)(Vb.cosmetics, xL) || (0, bL.y)(Vb.cosmetics, xL),
          Qb = void 0 !== (0, bL.h)(Yb);
        (bb.clientSelectable || Qb || Lb) && ((!bb.purchasable && !Qb || Lb || gL) && (tL.has(Vb.cosmeticPack) || tL.set(Vb.cosmeticPack, []), tL.get(Vb.cosmeticPack).push([Yb, Vb])))
      }
      const CL = Array.from(tL.keys()),
        qL = gL ? (0, bL.o)(mb, Mb, xL) : [],
        [uL, cL] = (0, Yb.useState)(!1);

      function yL(bb, Lb) {
        const Qb = Lb === AL.current[bb],
          Yb = Mb[bb] === Lb,
          Vb = (0, bL.r)(bb, Lb, xL),
          Hb = !Vb && (0, VL.e)(zL, bb, Lb),
          Sb = Vb || Hb,
          rb = Sb || Qb ? [] : function(bb, Lb, Qb) {
            if ("cape" === bb) {
              const {
                needsSuperRankPerks: bb,
                rank: Yb
              } = wb.g[Lb];
              return [...bb && !(0, Xb.d)(Qb) ? [Xb.r.rank] : [], ...void 0 === Yb || Qb.includes(Yb) ? [] : [Yb]]
            }
            return "nameColour" !== bb || (0, Zb.Nd)(Qb, Lb) ? [] : [Xb.r.rank]
          }(bb, Lb, JL),
          fb = 0 === rb.length;
        return (0, Db.jsx)(HL, {
          locked: Hb,
          children: (0, Db.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Ab()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: Qb && !Yb,
              TryingOnCharCustomPartWrapper: Yb,
              DisabledCharCustomPartWrapper: !fb,
              CharCustomPartWrapperProfileEffect: "profileEffect" === bb
            }),
            onClick: () => {
              if (!fb) return Qb = {
                qV: bb,
                uV: Lb,
                missingRanks: rb,
                playerRanks: JL,
                canBuy: gL
              }, void Wb.NotificationProvider.showCustomPopup({
                body: bb => (0, Db.jsx)(Rb, {
                  ...Qb,
                  closePopup: bb
                }),
                disableExitButton: !0
              });
              var Qb;
              if (Sb) Ob((Qb => {
                if (Qb[bb] === Lb) {
                  const Lb = {
                    ...Qb
                  };
                  return delete Lb[bb], Lb
                }
                return {
                  ...Qb,
                  [bb]: Lb
                }
              }));
              else {
                var Yb;
                if (Mb[bb] && NL(bb), Lb === AL.current[bb]) return;
                (XL || null !== (Yb = wL.current) && void 0 !== Yb && Yb.isReady()) && lL(bb, Lb, !0)
              }
            },
            children: ["profileEffect" === bb ? (0, Db.jsx)(Bb.e, {
              profileEffect: Lb,
              name: Jb.getPlayerName(),
              cosmetics: Jb.getPlayerCosmetics()
            }) : (0, Db.jsx)(ub.c, {
              qV: bb,
              uV: Lb
            }), Sb && (0, Db.jsx)(tb.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, Lb)
      }
      return !uL && (qL.length > 0 || null !== LL) && cL(!0), (0, Db.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === lb || "nameColour" === lb) && !(0, Xb.d)(JL) && (0, Db.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, Db.jsx)(Pb.j, {}), zb((0, Pb.u)(Date.now()).unlockWithKey), gL && (0, Db.jsx)(xb.m, {
            onClick: () => {
              vb()
            },
            children: zb("general:getItNow")
          })]
        }), (0, Db.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === mb && (0, Db.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, Db.jsx)(Ub, {
              wornOutfit: (0, ab.m)(AL.current),
              onApply: bb => {
                sL(bb, {
                  undoable: !0
                })
              },
              onOverwrite: (bb, Lb) => {
                QL({
                  kind: "slot",
                  slot: bb,
                  outfit: Lb
                })
              },
              onDelete: bb => {
                QL((Lb => "slot" === (null === Lb || void 0 === Lb ? void 0 : Lb.kind) && Lb.slot === bb ? null : Lb))
              }
            }), CL.map((bb => {
              const Lb = tL.get(bb);
              return (0, Db.jsxs)(rL, {
                pack: bb,
                ownedPacks: xL,
                showStoreLink: !Ib.q.includes(bb) && Lb.some((bb => {
                  let [Lb, {
                    cosmetics: Qb
                  }] = bb;
                  const Yb = (0, bL.h)(Lb);
                  return (0, bL.v)(Qb, xL) && void 0 !== Yb && (0, bL.w)(Yb, xL)
                })),
                children: [(0, Db.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: Lb.map((bb => {
                    let [Lb, Qb] = bb;
                    const {
                      cosmetics: Yb
                    } = Qb, Vb = (0, kb.f)(Qb), Hb = (0, bL.v)(Yb, xL), Sb = !Hb && function(bb, Lb) {
                      return Object.entries(Lb).some((Lb => {
                        let [Qb, Yb] = Lb;
                        return (0, VL.e)(bb, Qb, Yb)
                      }))
                    }(zL, Yb), rb = Hb || Sb, fb = (0, ab.f)(Vb, Mb), mb = !fb && (0, ab.f)(Yb, AL.current);
                    return (0, Db.jsx)(HL, {
                      locked: Sb,
                      children: (0, Db.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: Ab()("CharacterPresetCard", {
                          CharacterPresetCardActive: mb,
                          CharacterPresetCardTryingOn: fb
                        }),
                        onClick: () => {
                          rb && !(0, bL.y)(Yb, xL) ? function(bb) {
                            (0, ab.f)(bb, Mb) ? Ob({}): Ob({
                              ...bb
                            })
                          }(Vb) : sL(Vb, {
                            undoable: !0
                          })
                        },
                        children: [(0, Db.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,hb.l)(Lb)})`
                          }
                        }), rb && (0, Db.jsx)(tb.b, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, Lb)
                  }))
                }), Lb.map((bb => {
                  let [Lb, {
                    cosmetics: Qb
                  }] = bb;
                  return (0, bL.y)(Qb, xL) && (0, Db.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, bL.d)(Qb).map((bb => {
                      let [Lb, Qb] = bb;
                      return yL(Lb, Qb)
                    }))
                  }, Lb)
                }))]
              }, bb)
            }))]
          }), "emote" === mb && (0, Db.jsx)(fL, {
            equippedEmoteIds: (0, bL.l)(AL.current.emote, xL, PL),
            ownedPacks: xL,
            canBuy: gL,
            onUpdateLoadout: bb => {
              const Lb = (0, ib.j)(bb);
              var Qb;
              AL.current = {
                ...AL.current,
                emote: Lb
              }, Jb.setPlayerCosmetics("emote", Lb), Kb(), Qb = Lb, iL.current = Qb, null !== kL.current && clearTimeout(kL.current), kL.current = setTimeout(aL, 350)
            },
            onEmoteSelected: mL,
            onEquipPreviewSkin: () => {
              ! function(bb, Lb) {
                for (const Qb of Fb.x)(0, kb.i)(Qb) && bb(Qb, "skin" === Qb ? "skin_preview" : `${Qb}_none`, !1);
                Lb()
              }(lL, Kb)
            }
          }), "characters" !== mb && "emote" !== mb && (0, Db.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, hL.map((bb => {
              const Lb = EL.get(bb);
              return (0, Db.jsx)(rL, {
                pack: bb,
                ownedPacks: xL,
                children: Lb.map((Lb => {
                  var Qb;
                  let {
                    groupName: Yb,
                    cosmetics: Vb,
                    showSwatch: Hb
                  } = Lb;
                  const Sb = Yb ? null === (Qb = Ib.b[bb].colourGroups) || void 0 === Qb ? void 0 : Qb[Yb] : void 0,
                    rb = `${bb}_${lb}_${Yb}`;
                  return (0, Db.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [Hb && Sb && (0, Db.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...Sb.colours.map(((bb, Lb) => ({
                        color: bb,
                        index: Lb
                      })))].sort(((bb, Lb) => bb.color.order - Lb.color.order)).map((Lb => {
                        var Qb;
                        let {
                          color: Vb,
                          index: Hb
                        } = Lb;
                        return (0, Db.jsx)("div", {
                          className: Ab()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (Qb = cb[rb]) && void 0 !== Qb ? Qb : (0, Ib.i)(Sb.colours)) === Hb
                          }),
                          style: {
                            backgroundColor: `rgb(${Vb.rbg.join(",")})`
                          },
                          onClick: () => {
                            var Lb;
                            nb((bb => ({
                              ...bb,
                              [rb]: Hb
                            })));
                            const Qb = Mb[lb],
                              Vb = Qb ? (0, Tb.k)(lb, Qb) : null,
                              Sb = (null === Vb || void 0 === Vb ? void 0 : Vb.cosmeticPack) === bb,
                              fb = Sb ? Qb : AL.current[lb],
                              mb = Sb ? Vb : (0, Tb.k)(lb, fb);
                            if ((null === mb || void 0 === mb ? void 0 : mb.cosmeticPack) !== bb) return;
                            if ((null !== (Lb = null === mb || void 0 === mb ? void 0 : mb.colourGroup) && void 0 !== Lb ? Lb : null) !== Yb) return;
                            const Ab = (0, Tb.h)(fb);
                            if (Ab) {
                              const bb = `${lb}_${Ab[0]}_${Hb}`;
                              (0, bL.r)(lb, bb, xL) || (0, VL.e)(zL, lb, bb) ? Ob((Lb => ({
                                ...Lb,
                                [lb]: bb
                              }))): (Sb && NL(lb), lL(lb, bb, !0))
                            }
                          }
                        }, Vb.rbg.join())
                      }))
                    }), Vb.map((bb => yL(lb, bb)))]
                  }, null !== Yb && void 0 !== Yb ? Yb : "ungrouped")
                }))
              }, bb)
            }))]
          }), (0, Db.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [XL ? (0, Db.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, Db.jsx)(yb.c, {
                cosmetics: {
                  ...AL.current,
                  ...Mb
                }
              })
            }) : (0, Db.jsx)(jb.CharacterPreview, {
              ref: wL,
              forcedCosmetics: Mb,
              PA: SL.id,
              emotePlaySeq: SL.seq,
              nametag: pL,
              onReady: () => {
                for (const bb of Fb.x) lL(bb, AL.current[bb], !1)
              },
              onDrawn: bb => {
                var Lb, Qb;
                const Yb = null === (Lb = wL.current) || void 0 === Lb || null === (Qb = Lb.getDevTools()) || void 0 === Qb ? void 0 : Qb.canvas(),
                  Vb = (bb, Lb) => 0 === Object.keys(qb.current).length && JSON.stringify(Jb.getPlayerCosmetics()) === bb && TL.current.seq === Lb.seq && null === TL.current.id,
                  rb = JSON.stringify(Jb.getPlayerCosmetics()),
                  fb = TL.current;
                if (!Hb.l || !bb || void 0 === Yb || !Vb(rb, fb)) return;
                const mb = (0, Sb.e)(Jb),
                  Ab = wL.current.hideNametag();
                (0, Sb.d)(Yb, mb, (() => Vb(rb, fb))).catch((bb => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", bb)
                })).finally(Ab)
              },
              onSetupFailed: () => {
                GL(!0)
              }
            }), uL && (0, Db.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [qL.length > 0 && (0, Db.jsx)(YL, {
                gets: qL
              }), LL && (0, Db.jsxs)(xb.e, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === LL.kind ? sL(LL.outfit, {
                    undoable: !1
                  }) : (ob.save(LL.slot, LL.outfit), QL(null))
                },
                children: [(0, Db.jsx)(tb.b, {
                  name: "rotate-left"
                }), zb("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  56731: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      CharacterPreview: () => ib
    });
    var Yb = Qb(73),
      Vb = Qb(4805),
      Hb = Qb(773),
      Sb = Qb(4084),
      rb = Qb(36893),
      fb = Qb(36881),
      mb = Qb(4777),
      Ab = Qb(4423),
      Fb = Qb(1594),
      wb = Qb(1569);

    function Xb(bb, Lb, Qb) {
      let {
        framing: Yb,
        owner: Vb
      } = Qb;
      try {
        (0, Fb.logClientErrorFromEveryPage)(Lb, {
          site: "characterPreview",
          step: bb,
          framing: Yb,
          owner: Vb,
          client: fb.e.client()
        })
      } catch (Hb) {
        console.warn("Failed to log the character preview's failure", Hb)
      }
    }
    let Gb = null;
    const Tb = [],
      kb = .6 * Math.PI,
      ib = (0, Yb.memo)((0, Yb.forwardRef)((function(bb, Lb) {
        let {
          onReady: Qb,
          onDrawn: Fb,
          onSetupFailed: ib,
          owner: ab = "other",
          framing: lb = "player",
          forcedCosmetics: Nb,
          PA: sb,
          emotePlaySeq: xb,
          turntableFromYaw: zb = null,
          nametag: Pb
        } = bb;
        const gb = (0, Yb.useRef)(null),
          {
            width: Jb,
            height: eb
          } = (0, Vb.c)(gb),
          Kb = (0, Yb.useRef)({
            width: Jb,
            height: eb
          });
        Kb.current = {
          width: Jb,
          height: eb
        };
        const pb = (0, Yb.useRef)(null),
          Mb = (0, Yb.useRef)({}),
          ob = (0, Yb.useRef)({}),
          [jb, Ib] = (0, Yb.useState)(!1),
          Eb = (0, Yb.useRef)(Qb);
        Eb.current = Qb;
        const Ob = (0, Yb.useRef)(Fb);
        Ob.current = Fb;
        const Bb = (0, Yb.useRef)(ib);
        Bb.current = ib;
        const hb = (0, Yb.useRef)(null),
          tb = (0, Yb.useRef)(!1),
          Cb = (0, Yb.useRef)(Pb);
        Cb.current = Pb;
        const qb = (0, Yb.useRef)(0),
          ub = (0, Yb.useRef)(!1),
          cb = (0, Yb.useRef)({
            framing: lb,
            owner: ab
          }),
          yb = (0, Yb.useCallback)((() => {
            const bb = pb.current;
            if (!bb || !Ob.current || tb.current || !ub.current) return;
            const Lb = {};
            hb.current = Lb, queueMicrotask((() => {
              if (hb.current !== Lb) return;
              const Qb = Promise.all(Hb.x.map((Lb => bb.untilDrawn(Lb)))).then((() => !0), (Lb => (console.error("Failed to draw the character preview", Lb), pb.current === bb && bb.isReady() && Xb("draw", Lb, cb.current), !1))),
                Yb = new Promise((bb => {
                  setTimeout((() => {
                    bb(!1)
                  }), 1e4)
                }));
              Promise.race([Qb, Yb]).then((Qb => {
                const Yb = Ob.current;
                pb.current === bb && hb.current === Lb && !tb.current && Yb && (tb.current = !0, Yb(Qb))
              }))
            }))
          }), []);
        return (0, Yb.useImperativeHandle)(Lb, (() => {
          const bb = (bb, Lb) => {
            var Qb;
            (Mb.current[bb] = Lb, null !== Nb && void 0 !== Nb && Nb[bb]) || (null === (Qb = pb.current) || void 0 === Qb || Qb.setCosmetic(bb, Lb), yb())
          };
          return {
            updateCosmetic: bb,
            setAllCosmetics(Lb) {
              for (const Yb of Hb.x) {
                var Qb;
                bb(Yb, null !== (Qb = Lb[Yb]) && void 0 !== Qb ? Qb : (0, Sb.d)(Yb))
              }
            },
            isReady() {
              var bb, Lb;
              return null !== (bb = null === (Lb = pb.current) || void 0 === Lb ? void 0 : Lb.isReady()) && void 0 !== bb && bb
            },
            resetCamera() {
              var bb;
              null === (bb = pb.current) || void 0 === bb || bb.resetCamera()
            },
            setOrbit(bb) {
              var Lb;
              null === (Lb = pb.current) || void 0 === Lb || Lb.setOrbit(bb)
            },
            turnCamera(bb) {
              var Lb;
              const Qb = rb.c[lb];
              null === (Lb = pb.current) || void 0 === Lb || Lb.setOrbit({
                ...Qb,
                yaw: Qb.yaw + bb
              })
            },
            async ensureReadyForCapture(bb) {
              var Lb;
              await (null === (Lb = pb.current) || void 0 === Lb ? void 0 : Lb.untilDrawn(bb))
            },
            getDevTools() {
              var bb;
              return null !== (bb = pb.current) && void 0 !== bb && bb.isReady() ? pb.current.dev : null
            },
            hideNametag() {
              var bb;
              return qb.current++, null === (bb = pb.current) || void 0 === bb || bb.setNametag(null), () => {
                var bb, Lb;
                (qb.current--, 0 === qb.current) && (null === (bb = pb.current) || void 0 === bb || bb.setNametag(null !== (Lb = Cb.current) && void 0 !== Lb ? Lb : null))
              }
            }
          }
        }), [Nb, lb, yb]), (0, Yb.useEffect)((() => {
          const bb = mb.c.register(ab);
          let Lb = !0;
          const Qb = bb => {
            const Qb = pb.current,
              Yb = fb.e.openCharacter(gb.current, lb);
            if (pb.current = Yb, Gb = Yb, Qb) {
              Qb.close();
              const {
                width: bb,
                height: Lb
              } = Kb.current;
              bb > 0 && Lb > 0 && Yb.resize(bb, Lb)
            }
            ob.current = {}, Ib(!1), Yb.ready.then((() => {
              if (Lb && pb.current === Yb)
                if (Ib(!0), bb) {
                  Yb.resetCamera();
                  for (const bb of Hb.x) {
                    var Qb;
                    Yb.setCosmetic(bb, null !== (Qb = Mb.current[bb]) && void 0 !== Qb ? Qb : (0, Sb.d)(bb))
                  }
                } else Eb.current()
            })).catch((bb => {
              var Qb;
              (console.error("Failed to set up the character preview", bb), Lb && pb.current === Yb) && (Xb("setup", bb, cb.current), null === (Qb = Bb.current) || void 0 === Qb || Qb.call(Bb))
            }))
          };
          Qb(!1);
          const Yb = {
            reopen: () => {
              Qb(!0)
            }
          };
          return Tb.push(Yb), () => {
            Lb = !1, bb();
            const Qb = pb.current;
            Gb === Qb && (Qb.resetCamera(), Gb = null), Qb.close(), pb.current = null;
            const Vb = Tb.indexOf(Yb);
            if (Tb.splice(Vb, 1), Vb === Tb.length && Vb > 0) {
              const bb = Tb[Vb - 1];
              queueMicrotask((() => {
                Tb.at(-1) === bb && null === Gb && fb.e.sharesCharacter() && bb.reopen()
              }))
            }
          }
        }), []), (0, Yb.useEffect)((() => {
          Jb <= 0 || eb <= 0 || pb.current.resize(Jb, eb)
        }), [Jb, eb]), (0, Yb.useEffect)((() => {
          if (!jb) return;
          const bb = ob.current;
          for (const Lb of Hb.x) {
            const Qb = null === Nb || void 0 === Nb ? void 0 : Nb[Lb],
              Yb = bb[Lb];
            Qb && Qb !== Yb ? pb.current.setCosmetic(Lb, Qb) : !Qb && Yb && Mb.current[Lb] && pb.current.setCosmetic(Lb, Mb.current[Lb])
          }
          ob.current = {
            ...Nb
          }, ub.current = !0, yb()
        }), [Nb, jb, yb]), (0, Yb.useEffect)((() => {
          jb && pb.current.playEmote(null !== sb && void 0 !== sb ? sb : null)
        }), [sb, xb, jb]), (0, Yb.useEffect)((() => {
          jb && 0 === qb.current && pb.current.setNametag(null !== Pb && void 0 !== Pb ? Pb : null)
        }), [Pb, jb]), (0, Yb.useEffect)((() => {
          if (!jb || null === zb) return;
          const bb = pb.current,
            {
              pitch: Lb,
              radius: Qb
            } = rb.c[lb];
          if ((0, Ab.d)()) return bb.setOrbit({
            yaw: zb + kb,
            pitch: Lb,
            radius: Qb
          }), () => {
            Gb === bb && bb.resetCamera()
          };
          const Yb = performance.now();
          let Vb = 0;
          const Hb = Sb => {
            pb.current === bb && (bb.setOrbit({
              yaw: zb + (Sb - Yb) / 6e3 * 2 * Math.PI,
              pitch: Lb,
              radius: Qb
            }), Vb = requestAnimationFrame(Hb))
          };
          return Vb = requestAnimationFrame(Hb), () => {
            cancelAnimationFrame(Vb), Gb === bb && bb.resetCamera()
          }
        }), [jb, zb]), (0, wb.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: gb
        })
      })))
  },
  36936: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(2415),
      Vb = Qb(1868);
    const Hb = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(bb, Lb) {
        bb !== this.userContext && this.sendHeld(), this.userContext = bb;
        for (const [Yb, Vb] of Lb) this.pending.set(Yb, Vb);
        if (null !== this.timer) return;
        const Qb = this.lastSentAt + 1100 - Date.now();
        Qb <= 0 ? this.send(bb) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Qb), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(bb) {
        const Lb = Array.from(this.pending, (bb => {
          let [Lb, Qb] = bb;
          return {
            qV: Lb,
            uV: Qb
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Vb.c.updateCosmetics(bb, Lb).catch((bb => {
          console.error("Failed to update cosmetics", bb)
        }))
      }
    };

    function Sb(bb, Lb) {
      for (const [Qb, Yb] of Lb) bb.setPlayerCosmetics(Qb, Yb);
      if (null === Yb.gameBridge.latest("connectedGame").websocketUrl) Hb.save(bb, Lb);
      else
        for (const [Qb, Vb] of Lb) Yb.gameBridge.send("updateMyCosmetic", {
          qV: Qb,
          uV: Vb
        })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);