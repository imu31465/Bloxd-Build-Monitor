export const id = 254;
export const ids = [254, 644];
export const modules = {
  56010: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CharacterCustomisationUI: () => FM
    });
    var Ps = qs(60),
      as = qs(3391),
      Ys = qs(5332),
      bs = qs(5302),
      gs = qs(1368),
      vs = qs(1377),
      Fs = qs(1345),
      zs = qs.n(Fs),
      Xs = qs(789),
      ds = qs(747),
      os = qs(740),
      Bs = qs(1467),
      Os = qs(3482),
      is = qs(1900),
      Ds = qs(4016),
      ts = qs(36550),
      Gs = qs(3485),
      Zs = qs(4902),
      Us = qs(2431),
      Qs = qs(1785),
      Ws = qs(3404),
      Es = qs(3684),
      cs = qs(25),
      Ss = qs(4075),
      ps = qs(1831),
      Hs = qs(2297);
    class Ks {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(ss) {
        null !== ss && ss !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = ss)
      }
      isFor(ss) {
        return null === this.accountId || this.accountId === ss
      }
      overlay(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ss.map(((ss, qs) => {
          var Ps, as;
          return null !== (Ps = null !== (as = this.slots.get(qs)) && void 0 !== as ? as : Ms.get(qs)) && void 0 !== Ps ? Ps : ss
        }))
      }
    }
    class ns extends Ss.d {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Ks;
        super("saved outfits", (async Ms => {
          const qs = ss.isFor(Ms.whamm),
            Ps = new Map(ss.slots),
            as = await ps.e.getSavedOutfits(Ms);
          return qs ? ss.overlay(as, Ps) : as
        })), this.unsaved = ss, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ss, Ms) {
        var qs, Ps;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ss)) || this.unsaved.before.set(ss, null !== (qs = null === (Ps = this.getState().data) || void 0 === Ps ? void 0 : Ps[ss]) && void 0 !== qs ? qs : {});
        this.unsaved.slots.set(ss, Ms), this.update((qs => qs.map(((qs, Ps) => Ps === ss ? Ms : qs)))), this.sending || this.sendUnsaved()
      }
      clear(ss) {
        this.save(ss, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ss = !1;
        for (; this.unsaved.slots.size > 0;) {
          const qs = new Map(this.unsaved.slots);
          let Ps = this.getState().accountId;
          try {
            const ss = await vs.userContextManager.getCurrentUserContext();
            if (Ps = ss.whamm, this.unsaved.moveTo(ss.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Ms,
              data: as
            } = this.getState();
            let Ys = as;
            Ms === ss.whamm && null !== Ys || (Ys = this.unsaved.overlay(await ps.e.getSavedOutfits(ss)), this.refresh()), await ps.e.setSavedOutfits(ss, Ys), this.unsaved.isFor(ss.whamm) && Ys.forEach(((ss, Ms) => {
              const Ps = this.unsaved.slots.get(Ms);
              void 0 === Ps || Ps === qs.get(Ms) ? this.unsaved.before.delete(Ms) : this.unsaved.before.set(Ms, ss)
            }))
          } catch (Ms) {
            if (console.error("Failed to save outfits", Ms), this.getState().accountId === Ps && [...this.unsaved.slots].every((ss => {
                let [Ms, Ps] = ss;
                return qs.get(Ms) === Ps
              }))) {
              const Ms = [...qs.values()].every(ts.g);
              Hs.i.showMessage({
                translationKey: Ms ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Ps = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ss => ss.map(((ss, Ms) => {
                var qs;
                return null !== (qs = Ps.get(Ms)) && void 0 !== qs ? qs : ss
              })))), ss = !0
            }
          }
          for (const [ss, Ms] of qs) this.unsaved.slots.get(ss) === Ms && this.unsaved.slots.delete(ss)
        }
        this.sending = !1, ss && this.refresh()
      }
    }
    const Is = new ns;
    var ks = qs(56019),
      xs = qs(1894),
      Ls = qs(3479),
      Ts = qs(4717),
      ls = qs(4897),
      As = qs(3408),
      fs = qs(1713);
    qs(36498), qs(4906);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    qs(5530);
    var Rs = qs(2461),
      ys = qs(4354),
      Cs = qs(4919),
      es = qs(1679),
      hs = qs(3729),
      Ns = qs(1666),
      us = qs(1552);

    function Vs(ss) {
      let {
        wornOutfit: Ms,
        onApply: qs,
        onOverwrite: as,
        onDelete: Ys
      } = ss;
      const {
        t: bs
      } = (0, Bs.H)(), {
        accountId: vs,
        data: Fs
      } = (0, Ss.h)(Is, !1), {
        userContext: Xs
      } = (0, gs.b)();

      function ds(ss) {
        var qs;
        return (0, ts.c)(null !== (qs = Is.getState().data) && void 0 !== qs ? qs : [], Ms, ss) ? (Hs.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (Is.save(ss, Ms), !0)
      }
      return (0, Ps.useEffect)((() => {
        Is.ensureLoaded()
      }), []), null === Fs || vs !== Xs.whamm ? null : (0, us.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, us.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, us.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: bs("homePage:myOutfits")
          })
        }), (0, us.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Fs.map(((ss, Ps) => {
            const gs = (0, ts.g)(ss);
            return (0, us.jsxs)("div", {
              className: zs()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !gs
              }),
              children: [(0, us.jsxs)("div", {
                ...(0, Qs.X)(),
                role: gs ? "button" : "link",
                "data-pad-focusable": !0,
                className: zs()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: gs,
                  CharacterPresetCardActive: !gs && (0, ts.d)(ss, Ms)
                }),
                onClick: () => {
                  gs ? ds(Ps) : qs(ss)
                },
                children: [gs && (0, us.jsxs)(us.Fragment, {
                  children: [(0, us.jsx)(fs.c, {
                    name: "plus"
                  }), bs("homePage:saveOutfit")]
                }), !gs && (0, us.jsxs)(us.Fragment, {
                  children: [(0, us.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, us.jsx)(hs.c, {
                      cosmetics: ss
                    })
                  }), (0, us.jsx)(Qs.P, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, ts.d)(Ms, ss) || ds(Ps) && as(Ps, ss)
                    },
                    children: bs("general:save")
                  })]
                })]
              }), !gs && (0, us.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": bs("general:delete"),
                title: bs("general:delete"),
                onClick: () => {
                  !async function(ss, Ms) {
                    const qs = await Ns.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: Ps,
                        data: as
                      } = Is.getState();
                    !0 === qs && Ps === vs && null !== as && (0, ts.e)(as[ss], Ms) && (Is.clear(ss), Ys(ss))
                  }(Ps, ss)
                },
                children: (0, us.jsx)(fs.c, {
                  name: "trash-can"
                })
              })]
            }, Ps)
          }))
        })]
      })
    }
    var ws = qs(450),
      rs = qs(1673);

    function ms() {
      (0, Ws.p)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function sM(ss) {
      let {
        Cq: Ms,
        eq: qs,
        missingRanks: Ps,
        playerRanks: as,
        canBuy: Ys,
        closePopup: bs
      } = ss;
      const {
        t: gs
      } = (0, Bs.H)(), vs = (0, Es.r)(Date.now()), Fs = os.o.find((ss => as.includes(ss.rank))), zs = gs((void 0 === Fs ? vs : (0, Es.o)(Fs.id)).nameKey), {
        title: Xs,
        subtitle: Os,
        textOpts: is,
        soldRankUnlocks: Ds
      } = function(ss, Ms, qs, Ps) {
        const as = ss.find((ss => !(0, os.f)(os.o, ss)));
        if (void 0 === as) return {
          title: qs.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === as) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Ps
            }
          },
          soldRankUnlocks: !1
        };
        const Ys = {
          rank: ds.m[as].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Ms.some(ds.t) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Ys,
            subtitle: {
              ...Ys,
              tierRank: Ps
            }
          },
          soldRankUnlocks: !1
        }
      }(Ps, as, vs, zs), ts = Ys && Ds;
      return (0, us.jsx)(rs.i, {
        className: "RankLockedCosmeticPopup",
        title: Xs,
        subtitle: Os,
        textOpts: is,
        confirm: ts ? {
          text: "general:getItNow",
          onClick: () => {
            bs(), ms()
          }
        } : {
          text: "general:ok",
          onClick: bs
        },
        cancel: ts ? {
          text: "general:cancel",
          onClick: bs
        } : void 0,
        children: (0, us.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, us.jsx)(Cs.e, {
            Cq: Ms,
            eq: qs
          })
        })
      })
    }
    var MM = qs(36535),
      qM = qs(36543),
      PM = qs(3543);
    const aM = {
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
      hands: "homePage:getTriedOnHands"
    };

    function YM(ss) {
      let {
        gets: Ms
      } = ss;
      const {
        t: qs
      } = (0, Bs.H)();
      return (0, us.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: Ms.map((ss => {
          let {
            kind: Ms,
            pack: Ps
          } = ss;
          return (0, us.jsxs)(Qs.j, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, Ts.e)(Ps, "triedOnGet")
            },
            children: [(0, us.jsx)(fs.c, {
              name: "store"
            }), "characters" === Ms ? qs("homePage:getPack", {
              name: (0, PM.g)(Ps)
            }) : qs(aM[Ms])]
          }, Ms + Ps)
        }))
      })
    }
    var bM = qs(36552);

    function gM(ss) {
      let {
        pack: Ms,
        ownedPacks: qs,
        showStoreLink: Ps = !1,
        children: as
      } = ss;
      const {
        t: Ys
      } = (0, Bs.H)(), bs = xs.e[Ms].purchasable && !qs.includes(Ms) && xs.t.includes(Ms), gs = Ts.f[Ms];
      return (0, us.jsxs)("div", {
        className: zs()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: bs
        }),
        children: [gs && (0, us.jsx)(gs, {}), (0, us.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, us.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, PM.g)(Ms)
          }), (bs || Ps) && (0, us.jsxs)(Qs.C, {
            onClick: () => {
              bs ? (0, Ts.e)(Ms) : (0, Ws.p)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, us.jsx)(fs.c, {
              name: "store"
            }), " ", Ys("general:viewInShop")]
          })]
        }), bs && "bee" === Ms && (0, us.jsx)(Ts.c, {}), as]
      })
    }

    function vM(ss) {
      let {
        equippedEmoteIds: Ms,
        ownedPacks: qs,
        canBuy: Ps,
        onUpdateLoadout: as,
        onEmoteSelected: Ys,
        onEquipPreviewSkin: bs
      } = ss;
      const {
        t: gs
      } = (0, Bs.H)(), vs = new Set(Ms), Fs = new Map, ds = Object.keys(Os.f.emote).sort(((ss, Ms) => {
        var qs, Ps, as, Ys;
        return (null !== (qs = null === (Ps = (0, Os.k)("emote", ss)) || void 0 === Ps ? void 0 : Ps.clientIdx) && void 0 !== qs ? qs : 0) - (null !== (as = null === (Ys = (0, Os.k)("emote", Ms)) || void 0 === Ys ? void 0 : Ys.clientIdx) && void 0 !== as ? as : 0)
      })).filter((ss => {
        const Ms = (0, Os.l)("emote", ss),
          as = (0, Ls.E)("emote", ss, qs);
        return !(Ms.purchasable && !as && !Ps) && (Ms.clientSelectable || as)
      }));
      for (const zs of ds) {
        const ss = (0, Os.k)("emote", zs).cosmeticPack;
        Fs.has(ss) || Fs.set(ss, []), Fs.get(ss).push(zs)
      }
      const os = Array.from(Fs.keys());
      return (0, us.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, us.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, us.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: gs("emotes:equippedCount", {
              count: Ms.length,
              max: Xs.m
            })
          }), (0, us.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: gs("emotes:loadoutHint")
          })]
        }), os.map((ss => {
          const Ps = Fs.get(ss);
          return (0, us.jsx)(gM, {
            pack: ss,
            ownedPacks: qs,
            children: (0, us.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: Ps.map((ss => {
                var Ps;
                const bs = Ms.indexOf(ss),
                  Fs = -1 !== bs,
                  ds = Ms.length >= Xs.m,
                  os = (0, qM.l)("emote", ss, qs),
                  Bs = os || !Fs && ds,
                  Os = (0, Gs.d)(ss);
                return (0, us.jsxs)("div", {
                  className: zs()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: Fs
                  }),
                  onClick: () => {
                    Ys(ss)
                  },
                  children: [(0, us.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, us.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,ys.g)("emote",ss)})`
                      },
                      "aria-hidden": !0
                    }), (0, us.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (Ps = null === Os || void 0 === Os ? void 0 : Os.displayName) && void 0 !== Ps ? Ps : ss
                    })]
                  }), (0, us.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [Fs && (0, us.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: bs + 1
                    }), os && (0, us.jsx)(fs.c, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, us.jsx)(es.f, {
                      tooltipInner: (0, us.jsx)(us.Fragment, {
                        children: gs(Fs ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, us.jsx)("div", {
                        className: zs()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: Bs,
                          EmoteCustomPartToggleEquipped: Fs
                        }),
                        onClick: qs => {
                          qs.stopPropagation(), Bs || function(ss) {
                            vs.has(ss) ? as(Ms.filter((Ms => Ms !== ss))) : Ms.length >= Xs.m || as([...Ms, ss])
                          }(ss)
                        },
                        children: (0, us.jsx)(fs.c, {
                          name: Fs ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, ss)
              }))
            })
          }, ss)
        }))]
      })
    }
    const FM = (0, Ps.memo)((function(ss) {
      var Ms, qs;
      let {
        selectedTab: Fs
      } = ss;
      const Gs = "characters" === Fs ? "skin" : Fs,
        {
          t: Ws
        } = (0, Bs.H)(),
        {
          userContext: Ss,
          isUserContextUpdating: ps
        } = (0, gs.b)(),
        Hs = (0, as.b)(),
        {
          gameState: Ks
        } = (0, cs.p)(["gameState"]),
        [ns, Ts] = (0, Ps.useState)({}),
        ys = (0, Ps.useRef)(ns);
      ys.current = ns;
      const [es, hs] = (0, Ps.useState)({}), [rs, PM] = (0, Ps.useState)(null), {
        previewEmote: aM,
        triggerEmote: FM
      } = (0, Zs.d)(), zM = (0, Ps.useRef)(Xs.t.reduce(((ss, Ms) => (ss[Ms] = (0, Ds.e)(Ms), ss)), {})), XM = (0, Ps.useRef)(!1), dM = (0, Ps.useRef)(null), oM = (0, Ps.useRef)(aM);
      oM.current = aM;
      const BM = (0, Ps.useRef)(null),
        OM = (0, Ps.useRef)(null);

      function JM() {
        null !== BM.current && (clearTimeout(BM.current), BM.current = null);
        const ss = OM.current;
        null !== ss && (OM.current = null, (0, MM.d)(Ss, [
          ["emote", ss]
        ]))
      }

      function iM(ss, Ms, qs) {
        var Ps, as, Ys;
        zM.current = {
          ...zM.current,
          [ss]: Ms
        }, Hs(), qs && ((0, MM.d)(Ss, [
          [ss, Ms]
        ]), PM(null));
        const bs = (0, Os.k)(ss, Ms);
        if (null !== bs && void 0 !== bs && bs.colourGroup && null !== (Ps = xs.e[bs.cosmeticPack].colourGroups) && void 0 !== Ps && null !== (as = Ps[bs.colourGroup]) && void 0 !== as && as.showSwatchSelector) {
          const qs = (0, Os.j)(Ms);
          qs && hs((Ms => ({
            ...Ms,
            [`${bs.cosmeticPack}_${ss}_${bs.colourGroup}`]: parseInt(qs[1])
          })))
        }
        null !== (Ys = dM.current) && void 0 !== Ys && Ys.isReady() && dM.current.updateCosmetic(ss, Ms)
      }

      function DM(ss) {
        Ts((Ms => {
          const qs = {
            ...Ms
          };
          return delete qs[ss], qs
        }))
      }

      function tM(ss, Ms) {
        let {
          undoable: qs
        } = Ms;
        Object.keys(ns).length > 0 && Ts({});
        const Ps = (0, qM.g)(ss, zM.current, GM, ((ss, Ms) => (0, bM.l)(ZM, ss, Ms)));
        qs ? Ps.length > 0 && PM({
          kind: "worn",
          outfit: (0, ts.j)(zM.current)
        }) : PM(null);
        for (const [as, Ys] of Ps) iM(as, Ys, !1);
        Ps.length > 0 && (0, MM.d)(Ss, Ps)
      }(0, Us.c)("cosmeticsUpdated", (ss => {
        let Ms = !1;
        for (const {
            local: qs,
            Cq: Ps,
            eq: as
          }
          of ss) {
          if (!qs) return;
          Ms = !0, XM.current || iM(Ps, as, !1), Hs()
        }
        Ms && (XM.current = !0)
      })), (0, Ps.useEffect)((() => {
        if (!ps) {
          for (const [ss, Ms] of Object.entries(Ss.getPlayerCosmetics())) iM(ss, Ms, !1);
          Hs()
        }
      }), [ps]), (0, Ps.useEffect)((() => () => {
        JM()
      }), []);
      const GM = Ss.getOwnedCosmeticPacks(),
        ZM = (0, bM.i)(Ss.dailyDrop, GM),
        UM = (0, Rs.usePurchasesAllowed)(),
        QM = Ss.getPlayerRanks(),
        WM = Ss === vs.NULL_USER_CONTEXT ? "" : Ss.getPlayerName(),
        EM = null !== (Ms = null !== (qs = ns.nameColour) && void 0 !== qs ? qs : Ss.getPlayerCosmetics().nameColour) && void 0 !== Ms ? Ms : ds.c,
        cM = (0, Ps.useMemo)((() => ({
          name: WM,
          ranks: QM,
          nameColour: EM
        })), [WM, QM, EM]),
        SM = Object.keys(Os.f[Gs]).filter((ss => {
          const Ms = (0, Os.l)(Gs, ss),
            qs = (0, Ls.E)(Gs, ss, GM);
          return !(Ms.purchasable && !qs && !UM) && (Ms.clientSelectable || qs)
        })).sort(((ss, Ms) => {
          var qs, Ps, as, Ys;
          return (null !== (qs = null === (Ps = (0, Os.k)(Gs, ss)) || void 0 === Ps ? void 0 : Ps.clientIdx) && void 0 !== qs ? qs : 0) - (null !== (as = null === (Ys = (0, Os.k)(Gs, Ms)) || void 0 === Ys ? void 0 : Ys.clientIdx) && void 0 !== as ? as : 0)
        })),
        pM = new Map;
      for (const Ps of SM) {
        var HM;
        const ss = null === (HM = (0, Os.k)(Gs, Ps)) || void 0 === HM ? void 0 : HM.cosmeticPack;
        pM.has(ss) || pM.set(ss, []), pM.get(ss).push(Ps)
      }
      const KM = function(ss, Ms) {
          const qs = new Set,
            Ps = new Set;
          for (const [as, Ys] of Object.entries(Os.f[ss])) {
            if (void 0 === Ys.colourGroup) continue;
            const bs = `${Ys.cosmeticPack}_${Ys.colourGroup}`;
            ((0, qM.l)(ss, as, Ms) ? Ps : qs).add(bs)
          }
          return new Set([...qs].filter((ss => Ps.has(ss))))
        }(Gs, GM),
        nM = new Map;
      for (const [Ps, as] of pM) {
        const ss = [],
          Ms = new Map;
        for (const Ps of as) {
          var IM, kM;
          const qs = null !== (IM = null === (kM = (0, Os.k)(Gs, Ps)) || void 0 === kM ? void 0 : kM.colourGroup) && void 0 !== IM ? IM : null;
          Ms.has(qs) || (Ms.set(qs, []), ss.push(qs)), Ms.get(qs).push(Ps)
        }
        const qs = ss.map((ss => {
          var qs;
          const as = Ms.get(ss),
            Ys = ss ? null === (qs = xs.e[Ps].colourGroups) || void 0 === qs ? void 0 : qs[ss] : void 0,
            bs = !0 === (null === Ys || void 0 === Ys ? void 0 : Ys.showSwatchSelector) && !KM.has(`${Ps}_${ss}`);
          if (bs && Ys) {
            var gs;
            const Ms = null !== (gs = es[`${Ps}_${Gs}_${ss}`]) && void 0 !== gs ? gs : (0, xs.l)(Ys.colours);
            return {
              groupName: ss,
              showSwatch: bs,
              cosmetics: as.filter((ss => {
                const qs = (0, Os.j)(ss);
                return !qs || Ms.toString() === qs[1].toString()
              }))
            }
          }
          return {
            groupName: ss,
            cosmetics: as,
            showSwatch: bs
          }
        }));
        nM.set(Ps, qs)
      }
      const xM = Array.from(pM.keys()),
        LM = new Map;
      for (const [Ps, as] of Object.entries(is.b)) {
        const ss = xs.e[as.cosmeticPack],
          Ms = (0, Ls.D)(as.cosmetics, GM) || (0, qM.t)(as.cosmetics, GM),
          qs = void 0 !== (0, qM.d)(Ps);
        (ss.clientSelectable || qs || Ms) && ((!ss.purchasable && !qs || Ms || UM) && (LM.has(as.cosmeticPack) || LM.set(as.cosmeticPack, []), LM.get(as.cosmeticPack).push([Ps, as])))
      }
      const TM = Array.from(LM.keys()),
        lM = UM ? (0, qM.h)(Fs, ns, GM) : [],
        [AM, fM] = (0, Ps.useState)(!1);

      function RM(ss, Ms) {
        const qs = Ms === zM.current[ss],
          Ps = ns[ss] === Ms,
          as = (0, qM.l)(ss, Ms, GM),
          Ys = !as && (0, bM.l)(ZM, ss, Ms),
          bs = as || Ys,
          gs = bs || qs ? [] : function(ss, Ms, qs) {
            if ("cape" === ss) {
              const {
                needsSuperRankPerks: ss,
                rank: Ps
              } = ds.j[Ms];
              return [...ss && !(0, os.d)(qs) ? [os.p.rank] : [], ...void 0 === Ps || qs.includes(Ps) ? [] : [Ps]]
            }
            return "nameColour" !== ss || (0, ws.ne)(qs, Ms) ? [] : [os.p.rank]
          }(ss, Ms, QM),
          vs = 0 === gs.length;
        return (0, us.jsx)(bM.e, {
          locked: Ys,
          children: (0, us.jsxs)("div", {
            "data-pad-focusable": !0,
            className: zs()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: qs && !Ps,
              TryingOnCharCustomPartWrapper: Ps,
              DisabledCharCustomPartWrapper: !vs,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ss
            }),
            onClick: () => {
              if (!vs) return qs = {
                Cq: ss,
                eq: Ms,
                missingRanks: gs,
                playerRanks: QM,
                canBuy: UM
              }, void Ns.NotificationProvider.showCustomPopup({
                body: ss => (0, us.jsx)(sM, {
                  ...qs,
                  closePopup: ss
                }),
                disableExitButton: !0
              });
              var qs;
              if (bs) Ts((qs => {
                if (qs[ss] === Ms) {
                  const Ms = {
                    ...qs
                  };
                  return delete Ms[ss], Ms
                }
                return {
                  ...qs,
                  [ss]: Ms
                }
              }));
              else {
                var Ps;
                if (ns[ss] && DM(ss), Ms === zM.current[ss]) return;
                null !== (Ps = dM.current) && void 0 !== Ps && Ps.isReady() && iM(ss, Ms, !0)
              }
            },
            children: ["profileEffect" === ss ? (0, us.jsx)(ls.b, {
              profileEffect: Ms,
              name: Ss.getPlayerName(),
              cosmetics: Ss.getPlayerCosmetics()
            }) : (0, us.jsx)(Cs.e, {
              Cq: ss,
              eq: Ms
            }), bs && (0, us.jsx)(fs.c, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, Ms)
      }
      return !AM && (lM.length > 0 || null !== rs) && fM(!0), (0, us.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === Gs || "nameColour" === Gs) && !(0, os.d)(QM) && (0, us.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, us.jsx)(Es.i, {}), Ws((0, Es.r)(Date.now()).unlockWithKey), UM && (0, us.jsx)(Qs.j, {
            onClick: () => {
              ms()
            },
            children: Ws("general:getItNow")
          })]
        }), (0, us.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === Fs && (0, us.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, us.jsx)(Vs, {
              wornOutfit: (0, ts.j)(zM.current),
              onApply: ss => {
                tM(ss, {
                  undoable: !0
                })
              },
              onOverwrite: (ss, Ms) => {
                PM({
                  kind: "slot",
                  slot: ss,
                  outfit: Ms
                })
              },
              onDelete: ss => {
                PM((Ms => "slot" === (null === Ms || void 0 === Ms ? void 0 : Ms.kind) && Ms.slot === ss ? null : Ms))
              }
            }), TM.map((ss => {
              const Ms = LM.get(ss);
              return (0, us.jsxs)(gM, {
                pack: ss,
                ownedPacks: GM,
                showStoreLink: !xs.q.includes(ss) && Ms.some((ss => {
                  let [Ms, {
                    cosmetics: qs
                  }] = ss;
                  const Ps = (0, qM.d)(Ms);
                  return (0, qM.n)(qs, GM) && void 0 !== Ps && (0, qM.r)(Ps, GM)
                })),
                children: [(0, us.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: Ms.map((ss => {
                    let [Ms, {
                      cosmetics: qs
                    }] = ss;
                    const Ps = (0, qM.n)(qs, GM),
                      as = !Ps && (0, bM.m)(ZM, qs),
                      Ys = Ps || as,
                      bs = (0, ts.d)(qs, ns),
                      gs = !bs && (0, ts.d)(qs, zM.current);
                    return (0, us.jsx)(bM.e, {
                      locked: as,
                      children: (0, us.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: zs()("CharacterPresetCard", {
                          CharacterPresetCardActive: gs,
                          CharacterPresetCardTryingOn: bs
                        }),
                        onClick: () => {
                          Ys && !(0, qM.t)(qs, GM) ? function(ss) {
                            (0, ts.d)(ss, ns) ? Ts({}): Ts({
                              ...ss
                            })
                          }(qs) : tM(qs, {
                            undoable: !0
                          })
                        },
                        children: [(0, us.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,As.l)(Ms)})`
                          }
                        }), Ys && (0, us.jsx)(fs.c, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, Ms)
                  }))
                }), Ms.map((ss => {
                  let [Ms, {
                    cosmetics: qs
                  }] = ss;
                  return (0, qM.t)(qs, GM) && (0, us.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, qM.c)(qs).map((ss => {
                      let [Ms, qs] = ss;
                      return RM(Ms, qs)
                    }))
                  }, Ms)
                }))]
              }, ss)
            }))]
          }), "emote" === Fs && (0, us.jsx)(vM, {
            equippedEmoteIds: (0, Ds.h)(zM.current.emote),
            ownedPacks: GM,
            canBuy: UM,
            onUpdateLoadout: ss => {
              const Ms = (0, Ds.i)(ss);
              var qs;
              zM.current = {
                ...zM.current,
                emote: Ms
              }, Ss.setPlayerCosmetics("emote", Ms), Hs(), qs = Ms, OM.current = qs, null !== BM.current && clearTimeout(BM.current), BM.current = setTimeout(JM, 350)
            },
            onEmoteSelected: FM,
            onEquipPreviewSkin: () => {
              ! function(ss, Ms) {
                for (const qs of Xs.t)(0, is.d)(qs) && ss(qs, "skin" === qs ? "skin_preview" : `${qs}_none`, !1);
                Ms()
              }(iM, Hs)
            }
          }), "characters" !== Fs && "emote" !== Fs && (0, us.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, xM.map((ss => {
              const Ms = nM.get(ss);
              return (0, us.jsx)(gM, {
                pack: ss,
                ownedPacks: GM,
                children: Ms.map((Ms => {
                  var qs;
                  let {
                    groupName: Ps,
                    cosmetics: as,
                    showSwatch: Ys
                  } = Ms;
                  const bs = Ps ? null === (qs = xs.e[ss].colourGroups) || void 0 === qs ? void 0 : qs[Ps] : void 0,
                    gs = `${ss}_${Gs}_${Ps}`;
                  return (0, us.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [Ys && bs && (0, us.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...bs.colours.map(((ss, Ms) => ({
                        color: ss,
                        index: Ms
                      })))].sort(((ss, Ms) => ss.color.order - Ms.color.order)).map((Ms => {
                        var qs;
                        let {
                          color: as,
                          index: Ys
                        } = Ms;
                        return (0, us.jsx)("div", {
                          className: zs()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (qs = es[gs]) && void 0 !== qs ? qs : (0, xs.l)(bs.colours)) === Ys
                          }),
                          style: {
                            backgroundColor: `rgb(${as.rbg.join(",")})`
                          },
                          onClick: () => {
                            var Ms;
                            hs((ss => ({
                              ...ss,
                              [gs]: Ys
                            })));
                            const qs = ns[Gs],
                              as = qs ? (0, Os.k)(Gs, qs) : null,
                              bs = (null === as || void 0 === as ? void 0 : as.cosmeticPack) === ss,
                              vs = bs ? qs : zM.current[Gs],
                              Fs = bs ? as : (0, Os.k)(Gs, vs);
                            if ((null === Fs || void 0 === Fs ? void 0 : Fs.cosmeticPack) !== ss) return;
                            if ((null !== (Ms = null === Fs || void 0 === Fs ? void 0 : Fs.colourGroup) && void 0 !== Ms ? Ms : null) !== Ps) return;
                            const zs = (0, Os.j)(vs);
                            if (zs) {
                              const ss = `${Gs}_${zs[0]}_${Ys}`;
                              (0, qM.l)(Gs, ss, GM) || (0, bM.l)(ZM, Gs, ss) ? Ts((Ms => ({
                                ...Ms,
                                [Gs]: ss
                              }))): (bs && DM(Gs), iM(Gs, ss, !0))
                            }
                          }
                        }, as.rbg.join())
                      }))
                    }), as.map((ss => RM(Gs, ss)))]
                  }, null !== Ps && void 0 !== Ps ? Ps : "ungrouped")
                }))
              }, ss)
            }))]
          }), (0, us.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, us.jsx)(ks.CharacterPreview, {
              ref: dM,
              forcedCosmetics: ns,
              ig: aM.id,
              emotePlaySeq: aM.seq,
              nametag: cM,
              onReady: () => {
                for (const ss of Xs.t) iM(ss, zM.current[ss], !1)
              },
              onDrawn: ss => {
                var Ms, qs;
                const Ps = null === (Ms = dM.current) || void 0 === Ms || null === (qs = Ms.getDevTools()) || void 0 === qs ? void 0 : qs.canvas(),
                  as = (ss, Ms) => 0 === Object.keys(ys.current).length && JSON.stringify(Ss.getPlayerCosmetics()) === ss && oM.current.seq === Ms.seq && null === oM.current.id,
                  gs = JSON.stringify(Ss.getPlayerCosmetics()),
                  vs = oM.current;
                if (!Ys.k || !ss || void 0 === Ps || !as(gs, vs)) return;
                const Fs = (0, bs.f)(Ss),
                  zs = dM.current;
                zs.setNametagShown(!1), (0, bs.c)(Ps, Fs, (() => as(gs, vs))).catch((ss => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", ss)
                })).finally((() => {
                  zs.setNametagShown(!0)
                }))
              }
            }), AM && (0, us.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [lM.length > 0 && (0, us.jsx)(YM, {
                gets: lM
              }), rs && (0, us.jsxs)(Qs.c, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === rs.kind ? tM(rs.outfit, {
                    undoable: !1
                  }) : (Is.save(rs.slot, rs.outfit), PM(null))
                },
                children: [(0, us.jsx)(fs.c, {
                  name: "rotate-left"
                }), Ws("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  56019: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CharacterPreview: () => is
    });
    var Ps = qs(60),
      as = qs(4409),
      Ys = qs(789),
      bs = qs(4016),
      gs = qs(36498),
      vs = qs(4332),
      Fs = qs(4925),
      zs = qs(1578),
      Xs = qs(1552);

    function ds(ss, Ms, qs) {
      let {
        framing: Ps,
        owner: as
      } = qs;
      try {
        (0, zs.logClientErrorFromEveryPage)(Ms, {
          site: "characterPreview",
          step: ss,
          framing: Ps,
          owner: as,
          client: gs.h.client()
        })
      } catch (Ys) {
        console.warn("Failed to log the character preview's failure", Ys)
      }
    }
    let os = null;
    const Bs = [],
      Os = .6 * Math.PI,
      is = (0, Ps.memo)((0, Ps.forwardRef)((function(ss, Ms) {
        let {
          onReady: qs,
          onDrawn: zs,
          onSetupFailed: is,
          owner: Ds = "other",
          framing: ts = "player",
          forcedCosmetics: Gs,
          ig: Zs,
          emotePlaySeq: Us,
          turntableFromYaw: Qs = null,
          nametag: Ws
        } = ss;
        const Es = (0, Ps.useRef)(null),
          {
            width: cs,
            height: Ss
          } = (0, as.d)(Es),
          ps = (0, Ps.useRef)({
            width: cs,
            height: Ss
          });
        ps.current = {
          width: cs,
          height: Ss
        };
        const Hs = (0, Ps.useRef)(null),
          Ks = (0, Ps.useRef)({}),
          ns = (0, Ps.useRef)({}),
          [Is, ks] = (0, Ps.useState)(!1),
          xs = (0, Ps.useRef)(qs);
        xs.current = qs;
        const Ls = (0, Ps.useRef)(zs);
        Ls.current = zs;
        const Ts = (0, Ps.useRef)(is);
        Ts.current = is;
        const ls = (0, Ps.useRef)(null),
          As = (0, Ps.useRef)(!1),
          fs = (0, Ps.useRef)(Ws);
        fs.current = Ws;
        const Rs = (0, Ps.useRef)(!0),
          ys = (0, Ps.useRef)(!1),
          Cs = (0, Ps.useRef)({
            framing: ts,
            owner: Ds
          }),
          es = (0, Ps.useCallback)((() => {
            const ss = Hs.current;
            if (!ss || !Ls.current || As.current || !ys.current) return;
            const Ms = {};
            ls.current = Ms, queueMicrotask((() => {
              if (ls.current !== Ms) return;
              const qs = Promise.all(Ys.t.map((Ms => ss.untilDrawn(Ms)))).then((() => !0), (Ms => (console.error("Failed to draw the character preview", Ms), Hs.current === ss && ss.isReady() && ds("draw", Ms, Cs.current), !1))),
                Ps = new Promise((ss => {
                  setTimeout((() => {
                    ss(!1)
                  }), 1e4)
                }));
              Promise.race([qs, Ps]).then((qs => {
                const Ps = Ls.current;
                Hs.current === ss && ls.current === Ms && !As.current && Ps && (As.current = !0, Ps(qs))
              }))
            }))
          }), []);
        return (0, Ps.useImperativeHandle)(Ms, (() => {
          const ss = (ss, Ms) => {
            var qs;
            (Ks.current[ss] = Ms, null !== Gs && void 0 !== Gs && Gs[ss]) || (null === (qs = Hs.current) || void 0 === qs || qs.setCosmetic(ss, Ms), es())
          };
          return {
            updateCosmetic: ss,
            setAllCosmetics(Ms) {
              for (const Ps of Ys.t) {
                var qs;
                ss(Ps, null !== (qs = Ms[Ps]) && void 0 !== qs ? qs : (0, bs.e)(Ps))
              }
            },
            isReady() {
              var ss, Ms;
              return null !== (ss = null === (Ms = Hs.current) || void 0 === Ms ? void 0 : Ms.isReady()) && void 0 !== ss && ss
            },
            resetCamera() {
              var ss;
              null === (ss = Hs.current) || void 0 === ss || ss.resetCamera()
            },
            setOrbit(ss) {
              var Ms;
              null === (Ms = Hs.current) || void 0 === Ms || Ms.setOrbit(ss)
            },
            turnCamera(ss) {
              var Ms;
              const qs = gs.c[ts];
              null === (Ms = Hs.current) || void 0 === Ms || Ms.setOrbit({
                ...qs,
                yaw: qs.yaw + ss
              })
            },
            async ensureReadyForCapture(ss) {
              var Ms;
              await (null === (Ms = Hs.current) || void 0 === Ms ? void 0 : Ms.untilDrawn(ss))
            },
            getDevTools() {
              var ss;
              return null !== (ss = Hs.current) && void 0 !== ss && ss.isReady() ? Hs.current.dev : null
            },
            setNametagShown(ss) {
              var Ms, qs;
              Rs.current = ss, null === (Ms = Hs.current) || void 0 === Ms || Ms.setNametag(ss && null !== (qs = fs.current) && void 0 !== qs ? qs : null)
            }
          }
        }), [Gs, ts, es]), (0, Ps.useEffect)((() => {
          const ss = vs.c.register(Ds);
          let Ms = !0;
          const qs = ss => {
            const qs = Hs.current,
              Ps = gs.h.openCharacter(Es.current, ts);
            if (Hs.current = Ps, os = Ps, qs) {
              qs.close();
              const {
                width: ss,
                height: Ms
              } = ps.current;
              ss > 0 && Ms > 0 && Ps.resize(ss, Ms)
            }
            ns.current = {}, ks(!1), Ps.ready.then((() => {
              if (Ms && Hs.current === Ps)
                if (ks(!0), ss) {
                  Ps.resetCamera();
                  for (const ss of Ys.t) {
                    var qs;
                    Ps.setCosmetic(ss, null !== (qs = Ks.current[ss]) && void 0 !== qs ? qs : (0, bs.e)(ss))
                  }
                } else xs.current()
            })).catch((ss => {
              var qs;
              (console.error("Failed to set up the character preview", ss), Ms && Hs.current === Ps) && (ds("setup", ss, Cs.current), null === (qs = Ts.current) || void 0 === qs || qs.call(Ts))
            }))
          };
          qs(!1);
          const Ps = {
            reopen: () => {
              qs(!0)
            }
          };
          return Bs.push(Ps), () => {
            Ms = !1, ss();
            const qs = Hs.current;
            os === qs && (qs.resetCamera(), os = null), qs.close(), Hs.current = null;
            const as = Bs.indexOf(Ps);
            if (Bs.splice(as, 1), as === Bs.length && as > 0) {
              const ss = Bs[as - 1];
              queueMicrotask((() => {
                Bs.at(-1) === ss && null === os && gs.h.sharesCharacter() && ss.reopen()
              }))
            }
          }
        }), []), (0, Ps.useEffect)((() => {
          cs <= 0 || Ss <= 0 || Hs.current.resize(cs, Ss)
        }), [cs, Ss]), (0, Ps.useEffect)((() => {
          if (!Is) return;
          const ss = ns.current;
          for (const Ms of Ys.t) {
            const qs = null === Gs || void 0 === Gs ? void 0 : Gs[Ms],
              Ps = ss[Ms];
            qs && qs !== Ps ? Hs.current.setCosmetic(Ms, qs) : !qs && Ps && Ks.current[Ms] && Hs.current.setCosmetic(Ms, Ks.current[Ms])
          }
          ns.current = {
            ...Gs
          }, ys.current = !0, es()
        }), [Gs, Is, es]), (0, Ps.useEffect)((() => {
          Is && Hs.current.playEmote(null !== Zs && void 0 !== Zs ? Zs : null)
        }), [Zs, Us, Is]), (0, Ps.useEffect)((() => {
          Is && Rs.current && Hs.current.setNametag(null !== Ws && void 0 !== Ws ? Ws : null)
        }), [Ws, Is]), (0, Ps.useEffect)((() => {
          if (!Is || null === Qs) return;
          const ss = Hs.current,
            {
              pitch: Ms,
              radius: qs
            } = gs.c[ts];
          if ((0, Fs.d)()) return ss.setOrbit({
            yaw: Qs + Os,
            pitch: Ms,
            radius: qs
          }), () => {
            os === ss && ss.resetCamera()
          };
          const Ps = performance.now();
          let as = 0;
          const Ys = bs => {
            Hs.current === ss && (ss.setOrbit({
              yaw: Qs + (bs - Ps) / 6e3 * 2 * Math.PI,
              pitch: Ms,
              radius: qs
            }), as = requestAnimationFrame(Ys))
          };
          return as = requestAnimationFrame(Ys), () => {
            cancelAnimationFrame(as), os === ss && ss.resetCamera()
          }
        }), [Is, Qs]), (0, Xs.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Es
        })
      })))
  },
  36552: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds,
      i: () => Fs,
      l: () => zs,
      m: () => Xs
    });
    var Ps = qs(4008),
      as = qs(4010),
      Ys = qs(1679),
      bs = qs(1467),
      gs = qs(1368),
      vs = qs(1552);

    function Fs(ss, Ms) {
      return null === ss ? null : {
        collected: new Set(ss.collected),
        ownedPacks: Ms
      }
    }

    function zs(ss, Ms, qs) {
      return null !== ss && !(0, Ps.g)(as.d, Ms, qs, ss.collected, ss.ownedPacks)
    }

    function Xs(ss, Ms) {
      return Object.entries(Ms).some((Ms => {
        let [qs, Ps] = Ms;
        return zs(ss, qs, Ps)
      }))
    }

    function ds(ss) {
      let {
        locked: Ms,
        children: qs
      } = ss;
      return Ms ? (0, vs.jsx)(os, {
        children: qs
      }) : qs
    }

    function os(ss) {
      var Ms;
      let {
        children: qs
      } = ss;
      const {
        t: Ps
      } = (0, bs.H)(), {
        userContext: as
      } = (0, gs.b)(), Fs = null !== (Ms = as.dailyDrop) && void 0 !== Ms && Ms.hidden ? Ps("dailyDrop:lockedFromHidden") : Ps("dailyDrop:lockedFrom");
      return (0, vs.jsx)(Ys.f, {
        tooltipInner: (0, vs.jsx)(vs.Fragment, {
          children: Fs
        }),
        children: qs
      })
    }
  },
  36535: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(2375),
      as = qs(1831);
    const Ys = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, Ms) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [Ps, as] of Ms) this.pending.set(Ps, as);
        if (null !== this.timer) return;
        const qs = this.lastSentAt + 1100 - Date.now();
        qs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), qs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const Ms = Array.from(this.pending, (ss => {
          let [Ms, qs] = ss;
          return {
            Cq: Ms,
            eq: qs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), as.e.updateCosmetics(ss, Ms).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function bs(ss, Ms) {
      for (const [qs, Ps] of Ms) ss.setPlayerCosmetics(qs, Ps);
      if (null === Ps.gameBridge.latest("connectedGame").websocketUrl) Ys.save(ss, Ms);
      else
        for (const [qs, as] of Ms) Ps.gameBridge.send("updateMyCosmetic", {
          Cq: qs,
          eq: as
        })
    }
  },
  36543: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => ds,
      d: () => Bs,
      g: () => zs,
      h: () => Ds,
      l: () => Fs,
      n: () => Xs,
      r: () => Os,
      t: () => os
    });
    var Ps = qs(3479),
      as = qs(1894),
      Ys = qs(3482),
      bs = qs(1900),
      gs = qs(36550),
      vs = qs(789);

    function Fs(ss, Ms, qs) {
      return !(0, Ps.w)(ss, Ms) && !(0, Ps.E)(ss, Ms, qs)
    }

    function zs(ss, Ms, qs, Ps) {
      return Object.entries(ss).filter((ss => {
        let [as, Ys] = ss;
        return Ms[as] !== Ys && !Fs(as, Ys, qs) && !Ps(as, Ys)
      }))
    }

    function Xs(ss, Ms) {
      return !(0, Ps.D)(ss, Ms)
    }

    function ds(ss) {
      return Object.entries(ss).filter((ss => {
        let [Ms, qs] = ss;
        return !(0, Ps.w)(Ms, qs)
      }))
    }

    function os(ss, Ms) {
      return Xs(ss, Ms) && ds(ss).some((ss => {
        let [qs, as] = ss;
        return (0, Ps.E)(qs, as, Ms)
      }))
    }

    function Bs(ss) {
      return as.n.find((Ms => (0, as.i)(Ms) === ss))
    }

    function Os(ss, Ms) {
      return as.t.includes(ss) && null === (0, Ps.p)(ss, Ms)
    }

    function is(ss, Ms, qs) {
      var as;
      if (!Fs(ss, Ms, qs)) return null;
      const bs = (0, Ys.k)(ss, Ms).cosmeticPack;
      return Os(bs, qs) ? bs : null !== (as = (0, Ps.f)(ss, Ms).find((ss => Os(ss, qs)))) && void 0 !== as ? as : null
    }

    function Ds(ss, Ms, qs) {
      const Ys = function(ss, Ms) {
          for (const [as, Ys] of Object.entries(bs.b)) {
            var qs;
            if (!(0, gs.d)(Ys.cosmetics, ss) || !Xs(Ys.cosmetics, Ms)) continue;
            const bs = null !== (qs = Bs(as)) && void 0 !== qs ? qs : Ys.cosmeticPack;
            if (Object.entries(Ys.cosmetics).every((ss => {
                let [qs, as] = ss;
                return !Fs(qs, as, Ms) || (0, Ps.b)(bs, qs, as)
              })) && Os(bs, Ms)) return bs
          }
          return null
        }(Ms, qs),
        zs = null === Ys ? [] : [{
          kind: "characters",
          pack: Ys
        }],
        ds = "characters" === ss ? vs.t : [ss, ...vs.t.filter((Ms => Ms !== ss))];
      for (const bs of ds) {
        const ss = Ms[bs];
        if (void 0 === ss || null !== Ys && (0, Ps.b)(Ys, bs, ss)) continue;
        const gs = is(bs, ss, qs);
        if (null === gs) continue;
        const vs = void 0 === (0, as.i)(gs) ? -1 : zs.findIndex((ss => ss.pack === gs)); - 1 === vs ? zs.push({
          kind: bs,
          pack: gs
        }) : zs[vs] = {
          kind: "characters",
          pack: gs
        }
      }
      return zs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);