export const id = 254;
export const ids = [254, 644];
export const modules = {
  55964: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      CharacterCustomisationUI: () => hC
    });
    var ks = ts(49),
      os = ts(3423),
      Es = ts(5418),
      Ps = ts(5400),
      Os = ts(1343),
      zs = ts(1350),
      hs = ts(1325),
      ps = ts.n(hs),
      xs = ts(727),
      Ds = ts(685),
      qs = ts(676),
      fs = ts(1428),
      Hs = ts(3507),
      Ts = ts(1902),
      Ms = ts(4059),
      ws = ts(36646),
      Xs = ts(3516),
      As = ts(5008),
      Ss = ts(2418),
      us = ts(1766),
      ns = ts(3432),
      vs = ts(3702),
      ls = ts(12),
      Vs = ts(4124),
      Gs = ts(1824),
      as = ts(2249);
    class Fs {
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ss.map(((ss, ts) => {
          var ks, os;
          return null !== (ks = null !== (os = this.slots.get(ts)) && void 0 !== os ? os : Cs.get(ts)) && void 0 !== ks ? ks : ss
        }))
      }
    }
    class Bs extends Vs.e {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Fs;
        super("saved outfits", (async Cs => {
          const ts = ss.isFor(Cs.whamm),
            ks = new Map(ss.slots),
            os = await Gs.e.getSavedOutfits(Cs);
          return ts ? ss.overlay(os, ks) : os
        })), this.unsaved = ss, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ss, Cs) {
        var ts, ks;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ss)) || this.unsaved.before.set(ss, null !== (ts = null === (ks = this.getState().data) || void 0 === ks ? void 0 : ks[ss]) && void 0 !== ts ? ts : {});
        this.unsaved.slots.set(ss, Cs), this.update((ts => ts.map(((ts, ks) => ks === ss ? Cs : ts)))), this.sending || this.sendUnsaved()
      }
      clear(ss) {
        this.save(ss, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ss = !1;
        for (; this.unsaved.slots.size > 0;) {
          const ts = new Map(this.unsaved.slots);
          let ks = this.getState().accountId;
          try {
            const ss = await zs.userContextManager.getCurrentUserContext();
            if (ks = ss.whamm, this.unsaved.moveTo(ss.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Cs,
              data: os
            } = this.getState();
            let Es = os;
            Cs === ss.whamm && null !== Es || (Es = this.unsaved.overlay(await Gs.e.getSavedOutfits(ss)), this.refresh()), await Gs.e.setSavedOutfits(ss, Es), this.unsaved.isFor(ss.whamm) && Es.forEach(((ss, Cs) => {
              const ks = this.unsaved.slots.get(Cs);
              void 0 === ks || ks === ts.get(Cs) ? this.unsaved.before.delete(Cs) : this.unsaved.before.set(Cs, ss)
            }))
          } catch (Cs) {
            if (console.error("Failed to save outfits", Cs), this.getState().accountId === ks && [...this.unsaved.slots].every((ss => {
                let [Cs, ks] = ss;
                return ts.get(Cs) === ks
              }))) {
              const Cs = [...ts.values()].every(ws.o);
              as.j.showMessage({
                translationKey: Cs ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const ks = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ss => ss.map(((ss, Cs) => {
                var ts;
                return null !== (ts = ks.get(Cs)) && void 0 !== ts ? ts : ss
              })))), ss = !0
            }
          }
          for (const [ss, Cs] of ts) this.unsaved.slots.get(ss) === Cs && this.unsaved.slots.delete(ss)
        }
        this.sending = !1, ss && this.refresh()
      }
    }
    const bs = new Bs;
    var cs = ts(55973),
      Ks = ts(1893),
      Rs = ts(3505),
      Ls = ts(4808),
      gs = ts(5005),
      Us = ts(3435),
      ys = ts(1679);
    ts(36597), ts(5017);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    ts(5593);
    var Ws = ts(2445),
      is = ts(4434),
      rs = ts(5032),
      Zs = ts(1649),
      Qs = ts(3733),
      Is = ts(1636),
      Ys = ts(1516);

    function ds(ss) {
      let {
        wornOutfit: Cs,
        onApply: ts,
        onOverwrite: os,
        onDelete: Es
      } = ss;
      const {
        t: Ps
      } = (0, fs.F)(), {
        accountId: zs,
        data: hs
      } = (0, Vs.h)(bs, !1), {
        userContext: xs
      } = (0, Os.b)();

      function Ds(ss) {
        var ts;
        return (0, ws.e)(null !== (ts = bs.getState().data) && void 0 !== ts ? ts : [], Cs, ss) ? (as.j.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (bs.save(ss, Cs), !0)
      }
      return (0, ks.useEffect)((() => {
        bs.ensureLoaded()
      }), []), null === hs || zs !== xs.whamm ? null : (0, Ys.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, Ys.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, Ys.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: Ps("homePage:myOutfits")
          })
        }), (0, Ys.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: hs.map(((ss, ks) => {
            const Os = (0, ws.o)(ss);
            return (0, Ys.jsxs)("div", {
              className: ps()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Os
              }),
              children: [(0, Ys.jsxs)("div", {
                ...(0, us.X)(),
                role: Os ? "button" : "link",
                "data-pad-focusable": !0,
                className: ps()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Os,
                  CharacterPresetCardActive: !Os && (0, ws.h)(ss, Cs)
                }),
                onClick: () => {
                  Os ? Ds(ks) : ts(ss)
                },
                children: [Os && (0, Ys.jsxs)(Ys.Fragment, {
                  children: [(0, Ys.jsx)(ys.c, {
                    name: "plus"
                  }), Ps("homePage:saveOutfit")]
                }), !Os && (0, Ys.jsxs)(Ys.Fragment, {
                  children: [(0, Ys.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Ys.jsx)(Qs.b, {
                      cosmetics: ss
                    })
                  }), (0, Ys.jsx)(us.P, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, ws.h)(Cs, ss) || Ds(ks) && os(ks, ss)
                    },
                    children: Ps("general:save")
                  })]
                })]
              }), !Os && (0, Ys.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Ps("general:delete"),
                title: Ps("general:delete"),
                onClick: () => {
                  !async function(ss, Cs) {
                    const ts = await Is.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: ks,
                        data: os
                      } = bs.getState();
                    !0 === ts && ks === zs && null !== os && (0, ws.l)(os[ss], Cs) && (bs.clear(ss), Es(ss))
                  }(ks, ss)
                },
                children: (0, Ys.jsx)(ys.c, {
                  name: "trash-can"
                })
              })]
            }, ks)
          }))
        })]
      })
    }
    var es = ts(404),
      Ns = ts(1645);

    function ms() {
      (0, ns.m)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function sC(ss) {
      let {
        sk: Cs,
        Ck: ts,
        missingRanks: ks,
        playerRanks: os,
        canBuy: Es,
        closePopup: Ps
      } = ss;
      const {
        t: Os
      } = (0, fs.F)(), zs = (0, vs.t)(Date.now()), hs = qs.r.find((ss => os.includes(ss.rank))), ps = Os((void 0 === hs ? zs : (0, vs.m)(hs.id)).nameKey), {
        title: xs,
        subtitle: Hs,
        textOpts: Ts,
        soldRankUnlocks: Ms
      } = function(ss, Cs, ts, ks) {
        const os = ss.find((ss => !(0, qs.i)(qs.r, ss)));
        if (void 0 === os) return {
          title: ts.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === os) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: ks
            }
          },
          soldRankUnlocks: !1
        };
        const Es = {
          rank: Ds.k[os].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Cs.some(Ds.v) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Es,
            subtitle: {
              ...Es,
              tierRank: ks
            }
          },
          soldRankUnlocks: !1
        }
      }(ks, os, zs, ps), ws = Es && Ms;
      return (0, Ys.jsx)(Ns.g, {
        className: "RankLockedCosmeticPopup",
        title: xs,
        subtitle: Hs,
        textOpts: Ts,
        confirm: ws ? {
          text: "general:getItNow",
          onClick: () => {
            Ps(), ms()
          }
        } : {
          text: "general:ok",
          onClick: Ps
        },
        cancel: ws ? {
          text: "general:cancel",
          onClick: Ps
        } : void 0,
        children: (0, Ys.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Ys.jsx)(rs.c, {
            sk: Cs,
            Ck: ts
          })
        })
      })
    }
    var CC = ts(36636),
      tC = ts(36643),
      kC = ts(3571);
    const oC = {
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

    function EC(ss) {
      let {
        gets: Cs
      } = ss;
      const {
        t: ts
      } = (0, fs.F)();
      return (0, Ys.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: Cs.map((ss => {
          let {
            kind: Cs,
            pack: ks
          } = ss;
          return (0, Ys.jsxs)(us.h, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, Ls.h)(ks, "triedOnGet")
            },
            children: [(0, Ys.jsx)(ys.c, {
              name: "store"
            }), "characters" === Cs ? ts("homePage:getPack", {
              name: (0, kC.h)(ks)
            }) : ts(oC[Cs])]
          }, Cs + ks)
        }))
      })
    }
    var PC = ts(36652);

    function OC(ss) {
      let {
        pack: Cs,
        ownedPacks: ts,
        showStoreLink: ks = !1,
        children: os
      } = ss;
      const {
        t: Es
      } = (0, fs.F)(), Ps = Ks.c[Cs].purchasable && !ts.includes(Cs) && Ks.u.includes(Cs), Os = Ls.j[Cs];
      return (0, Ys.jsxs)("div", {
        className: ps()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: Ps
        }),
        children: [Os && (0, Ys.jsx)(Os, {}), (0, Ys.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, Ys.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, kC.h)(Cs)
          }), (Ps || ks) && (0, Ys.jsxs)(us.C, {
            onClick: () => {
              Ps ? (0, Ls.h)(Cs) : (0, ns.m)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, Ys.jsx)(ys.c, {
              name: "store"
            }), " ", Es("general:viewInShop")]
          })]
        }), Ps && "bee" === Cs && (0, Ys.jsx)(Ls.e, {}), os]
      })
    }

    function zC(ss) {
      let {
        equippedEmoteIds: Cs,
        ownedPacks: ts,
        canBuy: ks,
        onUpdateLoadout: os,
        onEmoteSelected: Es,
        onEquipPreviewSkin: Ps
      } = ss;
      const {
        t: Os
      } = (0, fs.F)(), zs = new Set(Cs), hs = new Map, Ds = Object.keys(Hs.e.emote).sort(((ss, Cs) => {
        var ts, ks, os, Es;
        return (null !== (ts = null === (ks = (0, Hs.j)("emote", ss)) || void 0 === ks ? void 0 : ks.clientIdx) && void 0 !== ts ? ts : 0) - (null !== (os = null === (Es = (0, Hs.j)("emote", Cs)) || void 0 === Es ? void 0 : Es.clientIdx) && void 0 !== os ? os : 0)
      })).filter((ss => {
        const Cs = (0, Hs.m)("emote", ss),
          os = (0, Rs.K)("emote", ss, ts);
        return !(Cs.purchasable && !os && !ks) && (Cs.clientSelectable || os)
      }));
      for (const ps of Ds) {
        const ss = (0, Hs.j)("emote", ps).cosmeticPack;
        hs.has(ss) || hs.set(ss, []), hs.get(ss).push(ps)
      }
      const qs = Array.from(hs.keys());
      return (0, Ys.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, Ys.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Ys.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Os("emotes:equippedCount", {
              count: Cs.length,
              max: xs.p
            })
          }), (0, Ys.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Os("emotes:loadoutHint")
          })]
        }), qs.map((ss => {
          const ks = hs.get(ss);
          return (0, Ys.jsx)(OC, {
            pack: ss,
            ownedPacks: ts,
            children: (0, Ys.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: ks.map((ss => {
                var ks;
                const Ps = Cs.indexOf(ss),
                  hs = -1 !== Ps,
                  Ds = Cs.length >= xs.p,
                  qs = (0, tC.l)("emote", ss, ts),
                  fs = qs || !hs && Ds,
                  Hs = (0, Xs.j)(ss);
                return (0, Ys.jsxs)("div", {
                  className: ps()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: hs
                  }),
                  onClick: () => {
                    Es(ss)
                  },
                  children: [(0, Ys.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, Ys.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,is.h)("emote",ss)})`
                      },
                      "aria-hidden": !0
                    }), (0, Ys.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (ks = null === Hs || void 0 === Hs ? void 0 : Hs.displayName) && void 0 !== ks ? ks : ss
                    })]
                  }), (0, Ys.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [hs && (0, Ys.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: Ps + 1
                    }), qs && (0, Ys.jsx)(ys.c, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, Ys.jsx)(Zs.g, {
                      tooltipInner: (0, Ys.jsx)(Ys.Fragment, {
                        children: Os(hs ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, Ys.jsx)("div", {
                        className: ps()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: fs,
                          EmoteCustomPartToggleEquipped: hs
                        }),
                        onClick: ts => {
                          ts.stopPropagation(), fs || function(ss) {
                            zs.has(ss) ? os(Cs.filter((Cs => Cs !== ss))) : Cs.length >= xs.p || os([...Cs, ss])
                          }(ss)
                        },
                        children: (0, Ys.jsx)(ys.c, {
                          name: hs ? "minus" : "plus",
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
    const hC = (0, ks.memo)((function(ss) {
      var Cs, ts;
      let {
        selectedTab: hs
      } = ss;
      const Xs = "characters" === hs ? "skin" : hs,
        {
          t: ns
        } = (0, fs.F)(),
        {
          userContext: Vs,
          isUserContextUpdating: Gs
        } = (0, Os.b)(),
        as = (0, os.e)(),
        {
          gameState: Fs
        } = (0, ls.j)(["gameState"]),
        [Bs, Ls] = (0, ks.useState)({}),
        is = (0, ks.useRef)(Bs);
      is.current = Bs;
      const [Zs, Qs] = (0, ks.useState)({}), [Ns, kC] = (0, ks.useState)(null), {
        previewEmote: oC,
        triggerEmote: hC
      } = (0, As.b)(), pC = (0, ks.useRef)(xs.z.reduce(((ss, Cs) => (ss[Cs] = (0, Ms.e)(Cs), ss)), {})), xC = (0, ks.useRef)(!1), DC = (0, ks.useRef)(null), qC = (0, ks.useRef)(oC);
      qC.current = oC;
      const fC = (0, ks.useRef)(null),
        HC = (0, ks.useRef)(null);

      function TC() {
        null !== fC.current && (clearTimeout(fC.current), fC.current = null);
        const ss = HC.current;
        null !== ss && (HC.current = null, (0, CC.e)(Vs, [
          ["emote", ss]
        ]))
      }

      function MC(ss, Cs, ts) {
        var ks, os, Es;
        pC.current = {
          ...pC.current,
          [ss]: Cs
        }, as(), ts && ((0, CC.e)(Vs, [
          [ss, Cs]
        ]), kC(null));
        const Ps = (0, Hs.j)(ss, Cs);
        if (null !== Ps && void 0 !== Ps && Ps.colourGroup && null !== (ks = Ks.c[Ps.cosmeticPack].colourGroups) && void 0 !== ks && null !== (os = ks[Ps.colourGroup]) && void 0 !== os && os.showSwatchSelector) {
          const ts = (0, Hs.f)(Cs);
          ts && Qs((Cs => ({
            ...Cs,
            [`${Ps.cosmeticPack}_${ss}_${Ps.colourGroup}`]: parseInt(ts[1])
          })))
        }
        null !== (Es = DC.current) && void 0 !== Es && Es.isReady() && DC.current.updateCosmetic(ss, Cs)
      }

      function wC(ss) {
        Ls((Cs => {
          const ts = {
            ...Cs
          };
          return delete ts[ss], ts
        }))
      }

      function XC(ss, Cs) {
        let {
          undoable: ts
        } = Cs;
        Object.keys(Bs).length > 0 && Ls({});
        const ks = (0, tC.g)(ss, pC.current, AC, ((ss, Cs) => (0, PC.i)(SC, ss, Cs)));
        ts ? ks.length > 0 && kC({
          kind: "worn",
          outfit: (0, ws.q)(pC.current)
        }) : kC(null);
        for (const [os, Es] of ks) MC(os, Es, !1);
        ks.length > 0 && (0, CC.e)(Vs, ks)
      }(0, Ss.c)("cosmeticsUpdated", (ss => {
        let Cs = !1;
        for (const {
            local: ts,
            sk: ks,
            Ck: os
          }
          of ss) {
          if (!ts) return;
          Cs = !0, xC.current || MC(ks, os, !1), as()
        }
        Cs && (xC.current = !0)
      })), (0, ks.useEffect)((() => {
        if (!Gs) {
          for (const [ss, Cs] of Object.entries(Vs.getPlayerCosmetics())) MC(ss, Cs, !1);
          as()
        }
      }), [Gs]), (0, ks.useEffect)((() => () => {
        TC()
      }), []);
      const AC = Vs.getOwnedCosmeticPacks(),
        SC = (0, PC.e)(Vs.dailyDrop, AC),
        uC = (0, Ws.usePurchasesAllowed)(),
        nC = Vs.getPlayerRanks(),
        vC = Vs === zs.NULL_USER_CONTEXT ? "" : Vs.getPlayerName(),
        lC = null !== (Cs = null !== (ts = Bs.nameColour) && void 0 !== ts ? ts : Vs.getPlayerCosmetics().nameColour) && void 0 !== Cs ? Cs : Ds.b,
        VC = (0, ks.useMemo)((() => ({
          name: vC,
          ranks: nC,
          nameColour: lC
        })), [vC, nC, lC]),
        GC = Object.keys(Hs.e[Xs]).filter((ss => {
          const Cs = (0, Hs.m)(Xs, ss),
            ts = (0, Rs.K)(Xs, ss, AC);
          return !(Cs.purchasable && !ts && !uC) && (Cs.clientSelectable || ts)
        })).sort(((ss, Cs) => {
          var ts, ks, os, Es;
          return (null !== (ts = null === (ks = (0, Hs.j)(Xs, ss)) || void 0 === ks ? void 0 : ks.clientIdx) && void 0 !== ts ? ts : 0) - (null !== (os = null === (Es = (0, Hs.j)(Xs, Cs)) || void 0 === Es ? void 0 : Es.clientIdx) && void 0 !== os ? os : 0)
        })),
        aC = new Map;
      for (const ks of GC) {
        var FC;
        const ss = null === (FC = (0, Hs.j)(Xs, ks)) || void 0 === FC ? void 0 : FC.cosmeticPack;
        aC.has(ss) || aC.set(ss, []), aC.get(ss).push(ks)
      }
      const BC = function(ss, Cs) {
          const ts = new Set,
            ks = new Set;
          for (const [os, Es] of Object.entries(Hs.e[ss])) {
            if (void 0 === Es.colourGroup) continue;
            const Ps = `${Es.cosmeticPack}_${Es.colourGroup}`;
            ((0, tC.l)(ss, os, Cs) ? ks : ts).add(Ps)
          }
          return new Set([...ts].filter((ss => ks.has(ss))))
        }(Xs, AC),
        bC = new Map;
      for (const [ks, os] of aC) {
        const ss = [],
          Cs = new Map;
        for (const ks of os) {
          var cC, KC;
          const ts = null !== (cC = null === (KC = (0, Hs.j)(Xs, ks)) || void 0 === KC ? void 0 : KC.colourGroup) && void 0 !== cC ? cC : null;
          Cs.has(ts) || (Cs.set(ts, []), ss.push(ts)), Cs.get(ts).push(ks)
        }
        const ts = ss.map((ss => {
          var ts;
          const os = Cs.get(ss),
            Es = ss ? null === (ts = Ks.c[ks].colourGroups) || void 0 === ts ? void 0 : ts[ss] : void 0,
            Ps = !0 === (null === Es || void 0 === Es ? void 0 : Es.showSwatchSelector) && !BC.has(`${ks}_${ss}`);
          if (Ps && Es) {
            var Os;
            const Cs = null !== (Os = Zs[`${ks}_${Xs}_${ss}`]) && void 0 !== Os ? Os : (0, Ks.i)(Es.colours);
            return {
              groupName: ss,
              showSwatch: Ps,
              cosmetics: os.filter((ss => {
                const ts = (0, Hs.f)(ss);
                return !ts || Cs.toString() === ts[1].toString()
              }))
            }
          }
          return {
            groupName: ss,
            cosmetics: os,
            showSwatch: Ps
          }
        }));
        bC.set(ks, ts)
      }
      const RC = Array.from(aC.keys()),
        LC = new Map;
      for (const [ks, os] of Object.entries(Ts.d)) {
        const ss = Ks.c[os.cosmeticPack],
          Cs = (0, Rs.I)(os.cosmetics, AC) || (0, tC.v)(os.cosmetics, AC),
          ts = void 0 !== (0, tC.e)(ks);
        (ss.clientSelectable || ts || Cs) && ((!ss.purchasable && !ts || Cs || uC) && (LC.has(os.cosmeticPack) || LC.set(os.cosmeticPack, []), LC.get(os.cosmeticPack).push([ks, os])))
      }
      const gC = Array.from(LC.keys()),
        UC = uC ? (0, tC.h)(hs, Bs, AC) : [],
        [yC, WC] = (0, ks.useState)(!1);

      function iC(ss, Cs) {
        const ts = Cs === pC.current[ss],
          ks = Bs[ss] === Cs,
          os = (0, tC.l)(ss, Cs, AC),
          Es = !os && (0, PC.i)(SC, ss, Cs),
          Ps = os || Es,
          Os = Ps || ts ? [] : function(ss, Cs, ts) {
            if ("cape" === ss) {
              const {
                needsSuperRankPerks: ss,
                rank: ks
              } = Ds.i[Cs];
              return [...ss && !(0, qs.e)(ts) ? [qs.v.rank] : [], ...void 0 === ks || ts.includes(ks) ? [] : [ks]]
            }
            return "nameColour" !== ss || (0, es.le)(ts, Cs) ? [] : [qs.v.rank]
          }(ss, Cs, nC),
          zs = 0 === Os.length;
        return (0, Ys.jsx)(PC.b, {
          locked: Es,
          children: (0, Ys.jsxs)("div", {
            "data-pad-focusable": !0,
            className: ps()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: ts && !ks,
              TryingOnCharCustomPartWrapper: ks,
              DisabledCharCustomPartWrapper: !zs,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ss
            }),
            onClick: () => {
              if (!zs) return ts = {
                sk: ss,
                Ck: Cs,
                missingRanks: Os,
                playerRanks: nC,
                canBuy: uC
              }, void Is.NotificationProvider.showCustomPopup({
                body: ss => (0, Ys.jsx)(sC, {
                  ...ts,
                  closePopup: ss
                }),
                disableExitButton: !0
              });
              var ts;
              if (Ps) Ls((ts => {
                if (ts[ss] === Cs) {
                  const Cs = {
                    ...ts
                  };
                  return delete Cs[ss], Cs
                }
                return {
                  ...ts,
                  [ss]: Cs
                }
              }));
              else {
                var ks;
                if (Bs[ss] && wC(ss), Cs === pC.current[ss]) return;
                null !== (ks = DC.current) && void 0 !== ks && ks.isReady() && MC(ss, Cs, !0)
              }
            },
            children: ["profileEffect" === ss ? (0, Ys.jsx)(gs.d, {
              profileEffect: Cs,
              name: Vs.getPlayerName(),
              cosmetics: Vs.getPlayerCosmetics()
            }) : (0, Ys.jsx)(rs.c, {
              sk: ss,
              Ck: Cs
            }), Ps && (0, Ys.jsx)(ys.c, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, Cs)
      }
      return !yC && (UC.length > 0 || null !== Ns) && WC(!0), (0, Ys.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === Xs || "nameColour" === Xs) && !(0, qs.e)(nC) && (0, Ys.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, Ys.jsx)(vs.k, {}), ns((0, vs.t)(Date.now()).unlockWithKey), uC && (0, Ys.jsx)(us.h, {
            onClick: () => {
              ms()
            },
            children: ns("general:getItNow")
          })]
        }), (0, Ys.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === hs && (0, Ys.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, Ys.jsx)(ds, {
              wornOutfit: (0, ws.q)(pC.current),
              onApply: ss => {
                XC(ss, {
                  undoable: !0
                })
              },
              onOverwrite: (ss, Cs) => {
                kC({
                  kind: "slot",
                  slot: ss,
                  outfit: Cs
                })
              },
              onDelete: ss => {
                kC((Cs => "slot" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && Cs.slot === ss ? null : Cs))
              }
            }), gC.map((ss => {
              const Cs = LC.get(ss);
              return (0, Ys.jsxs)(OC, {
                pack: ss,
                ownedPacks: AC,
                showStoreLink: !Ks.r.includes(ss) && Cs.some((ss => {
                  let [Cs, {
                    cosmetics: ts
                  }] = ss;
                  const ks = (0, tC.e)(Cs);
                  return (0, tC.n)(ts, AC) && void 0 !== ks && (0, tC.r)(ks, AC)
                })),
                children: [(0, Ys.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: Cs.map((ss => {
                    let [Cs, {
                      cosmetics: ts
                    }] = ss;
                    const ks = (0, tC.n)(ts, AC),
                      os = !ks && (0, PC.j)(SC, ts),
                      Es = ks || os,
                      Ps = (0, ws.h)(ts, Bs),
                      Os = !Ps && (0, ws.h)(ts, pC.current);
                    return (0, Ys.jsx)(PC.b, {
                      locked: os,
                      children: (0, Ys.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: ps()("CharacterPresetCard", {
                          CharacterPresetCardActive: Os,
                          CharacterPresetCardTryingOn: Ps
                        }),
                        onClick: () => {
                          Es && !(0, tC.v)(ts, AC) ? function(ss) {
                            (0, ws.h)(ss, Bs) ? Ls({}): Ls({
                              ...ss
                            })
                          }(ts) : XC(ts, {
                            undoable: !0
                          })
                        },
                        children: [(0, Ys.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,Us.j)(Cs)})`
                          }
                        }), Es && (0, Ys.jsx)(ys.c, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, Cs)
                  }))
                }), Cs.map((ss => {
                  let [Cs, {
                    cosmetics: ts
                  }] = ss;
                  return (0, tC.v)(ts, AC) && (0, Ys.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, tC.b)(ts).map((ss => {
                      let [Cs, ts] = ss;
                      return iC(Cs, ts)
                    }))
                  }, Cs)
                }))]
              }, ss)
            }))]
          }), "emote" === hs && (0, Ys.jsx)(zC, {
            equippedEmoteIds: (0, Ms.m)(pC.current.emote),
            ownedPacks: AC,
            canBuy: uC,
            onUpdateLoadout: ss => {
              const Cs = (0, Ms.q)(ss);
              var ts;
              pC.current = {
                ...pC.current,
                emote: Cs
              }, Vs.setPlayerCosmetics("emote", Cs), as(), ts = Cs, HC.current = ts, null !== fC.current && clearTimeout(fC.current), fC.current = setTimeout(TC, 350)
            },
            onEmoteSelected: hC,
            onEquipPreviewSkin: () => {
              ! function(ss, Cs) {
                for (const ts of xs.z)(0, Ts.h)(ts) && ss(ts, "skin" === ts ? "skin_preview" : `${ts}_none`, !1);
                Cs()
              }(MC, as)
            }
          }), "characters" !== hs && "emote" !== hs && (0, Ys.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, RC.map((ss => {
              const Cs = bC.get(ss);
              return (0, Ys.jsx)(OC, {
                pack: ss,
                ownedPacks: AC,
                children: Cs.map((Cs => {
                  var ts;
                  let {
                    groupName: ks,
                    cosmetics: os,
                    showSwatch: Es
                  } = Cs;
                  const Ps = ks ? null === (ts = Ks.c[ss].colourGroups) || void 0 === ts ? void 0 : ts[ks] : void 0,
                    Os = `${ss}_${Xs}_${ks}`;
                  return (0, Ys.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [Es && Ps && (0, Ys.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...Ps.colours.map(((ss, Cs) => ({
                        color: ss,
                        index: Cs
                      })))].sort(((ss, Cs) => ss.color.order - Cs.color.order)).map((Cs => {
                        var ts;
                        let {
                          color: os,
                          index: Es
                        } = Cs;
                        return (0, Ys.jsx)("div", {
                          className: ps()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (ts = Zs[Os]) && void 0 !== ts ? ts : (0, Ks.i)(Ps.colours)) === Es
                          }),
                          style: {
                            backgroundColor: `rgb(${os.rbg.join(",")})`
                          },
                          onClick: () => {
                            var Cs;
                            Qs((ss => ({
                              ...ss,
                              [Os]: Es
                            })));
                            const ts = Bs[Xs],
                              os = ts ? (0, Hs.j)(Xs, ts) : null,
                              Ps = (null === os || void 0 === os ? void 0 : os.cosmeticPack) === ss,
                              zs = Ps ? ts : pC.current[Xs],
                              hs = Ps ? os : (0, Hs.j)(Xs, zs);
                            if ((null === hs || void 0 === hs ? void 0 : hs.cosmeticPack) !== ss) return;
                            if ((null !== (Cs = null === hs || void 0 === hs ? void 0 : hs.colourGroup) && void 0 !== Cs ? Cs : null) !== ks) return;
                            const ps = (0, Hs.f)(zs);
                            if (ps) {
                              const ss = `${Xs}_${ps[0]}_${Es}`;
                              (0, tC.l)(Xs, ss, AC) || (0, PC.i)(SC, Xs, ss) ? Ls((Cs => ({
                                ...Cs,
                                [Xs]: ss
                              }))): (Ps && wC(Xs), MC(Xs, ss, !0))
                            }
                          }
                        }, os.rbg.join())
                      }))
                    }), os.map((ss => iC(Xs, ss)))]
                  }, null !== ks && void 0 !== ks ? ks : "ungrouped")
                }))
              }, ss)
            }))]
          }), (0, Ys.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, Ys.jsx)(cs.CharacterPreview, {
              ref: DC,
              forcedCosmetics: Bs,
              iO: oC.id,
              emotePlaySeq: oC.seq,
              nametag: VC,
              onReady: () => {
                for (const ss of xs.z) MC(ss, pC.current[ss], !1)
              },
              onDrawn: ss => {
                var Cs, ts;
                const ks = null === (Cs = DC.current) || void 0 === Cs || null === (ts = Cs.getDevTools()) || void 0 === ts ? void 0 : ts.canvas(),
                  os = (ss, Cs) => 0 === Object.keys(is.current).length && JSON.stringify(Vs.getPlayerCosmetics()) === ss && qC.current.seq === Cs.seq && null === qC.current.id,
                  Os = JSON.stringify(Vs.getPlayerCosmetics()),
                  zs = qC.current;
                if (!Es.m || !ss || void 0 === ks || !os(Os, zs)) return;
                const hs = (0, Ps.g)(Vs),
                  ps = DC.current;
                ps.setNametagShown(!1), (0, Ps.c)(ks, hs, (() => os(Os, zs))).catch((ss => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", ss)
                })).finally((() => {
                  ps.setNametagShown(!0)
                }))
              }
            }), yC && (0, Ys.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [UC.length > 0 && (0, Ys.jsx)(EC, {
                gets: UC
              }), Ns && (0, Ys.jsxs)(us.c, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === Ns.kind ? XC(Ns.outfit, {
                    undoable: !1
                  }) : (bs.save(Ns.slot, Ns.outfit), kC(null))
                },
                children: [(0, Ys.jsx)(ys.c, {
                  name: "rotate-left"
                }), ns("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  55973: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      CharacterPreview: () => Ts
    });
    var ks = ts(49),
      os = ts(4499),
      Es = ts(727),
      Ps = ts(4059),
      Os = ts(36597),
      zs = ts(4408),
      hs = ts(5040),
      ps = ts(1544),
      xs = ts(1516);

    function Ds(ss, Cs, ts) {
      let {
        framing: ks,
        owner: os
      } = ts;
      try {
        (0, ps.logClientErrorFromEveryPage)(Cs, {
          site: "characterPreview",
          step: ss,
          framing: ks,
          owner: os,
          client: Os.g.client()
        })
      } catch (Es) {
        console.warn("Failed to log the character preview's failure", Es)
      }
    }
    let qs = null;
    const fs = [],
      Hs = .6 * Math.PI,
      Ts = (0, ks.memo)((0, ks.forwardRef)((function(ss, Cs) {
        let {
          onReady: ts,
          onDrawn: ps,
          onSetupFailed: Ts,
          owner: Ms = "other",
          framing: ws = "player",
          forcedCosmetics: Xs,
          iO: As,
          emotePlaySeq: Ss,
          turntableFromYaw: us = null,
          nametag: ns
        } = ss;
        const vs = (0, ks.useRef)(null),
          {
            width: ls,
            height: Vs
          } = (0, os.e)(vs),
          Gs = (0, ks.useRef)({
            width: ls,
            height: Vs
          });
        Gs.current = {
          width: ls,
          height: Vs
        };
        const as = (0, ks.useRef)(null),
          Fs = (0, ks.useRef)({}),
          Bs = (0, ks.useRef)({}),
          [bs, cs] = (0, ks.useState)(!1),
          Ks = (0, ks.useRef)(ts);
        Ks.current = ts;
        const Rs = (0, ks.useRef)(ps);
        Rs.current = ps;
        const Ls = (0, ks.useRef)(Ts);
        Ls.current = Ts;
        const gs = (0, ks.useRef)(null),
          Us = (0, ks.useRef)(!1),
          ys = (0, ks.useRef)(ns);
        ys.current = ns;
        const Ws = (0, ks.useRef)(!0),
          is = (0, ks.useRef)(!1),
          rs = (0, ks.useRef)({
            framing: ws,
            owner: Ms
          }),
          Zs = (0, ks.useCallback)((() => {
            const ss = as.current;
            if (!ss || !Rs.current || Us.current || !is.current) return;
            const Cs = {};
            gs.current = Cs, queueMicrotask((() => {
              if (gs.current !== Cs) return;
              const ts = Promise.all(Es.z.map((Cs => ss.untilDrawn(Cs)))).then((() => !0), (Cs => (console.error("Failed to draw the character preview", Cs), as.current === ss && ss.isReady() && Ds("draw", Cs, rs.current), !1))),
                ks = new Promise((ss => {
                  setTimeout((() => {
                    ss(!1)
                  }), 1e4)
                }));
              Promise.race([ts, ks]).then((ts => {
                const ks = Rs.current;
                as.current === ss && gs.current === Cs && !Us.current && ks && (Us.current = !0, ks(ts))
              }))
            }))
          }), []);
        return (0, ks.useImperativeHandle)(Cs, (() => {
          const ss = (ss, Cs) => {
            var ts;
            (Fs.current[ss] = Cs, null !== Xs && void 0 !== Xs && Xs[ss]) || (null === (ts = as.current) || void 0 === ts || ts.setCosmetic(ss, Cs), Zs())
          };
          return {
            updateCosmetic: ss,
            setAllCosmetics(Cs) {
              for (const ks of Es.z) {
                var ts;
                ss(ks, null !== (ts = Cs[ks]) && void 0 !== ts ? ts : (0, Ps.e)(ks))
              }
            },
            isReady() {
              var ss, Cs;
              return null !== (ss = null === (Cs = as.current) || void 0 === Cs ? void 0 : Cs.isReady()) && void 0 !== ss && ss
            },
            resetCamera() {
              var ss;
              null === (ss = as.current) || void 0 === ss || ss.resetCamera()
            },
            setOrbit(ss) {
              var Cs;
              null === (Cs = as.current) || void 0 === Cs || Cs.setOrbit(ss)
            },
            turnCamera(ss) {
              var Cs;
              const ts = Os.d[ws];
              null === (Cs = as.current) || void 0 === Cs || Cs.setOrbit({
                ...ts,
                yaw: ts.yaw + ss
              })
            },
            async ensureReadyForCapture(ss) {
              var Cs;
              await (null === (Cs = as.current) || void 0 === Cs ? void 0 : Cs.untilDrawn(ss))
            },
            getDevTools() {
              var ss;
              return null !== (ss = as.current) && void 0 !== ss && ss.isReady() ? as.current.dev : null
            },
            setNametagShown(ss) {
              var Cs, ts;
              Ws.current = ss, null === (Cs = as.current) || void 0 === Cs || Cs.setNametag(ss && null !== (ts = ys.current) && void 0 !== ts ? ts : null)
            }
          }
        }), [Xs, ws, Zs]), (0, ks.useEffect)((() => {
          const ss = zs.d.register(Ms);
          let Cs = !0;
          const ts = ss => {
            const ts = as.current,
              ks = Os.g.openCharacter(vs.current, ws);
            if (as.current = ks, qs = ks, ts) {
              ts.close();
              const {
                width: ss,
                height: Cs
              } = Gs.current;
              ss > 0 && Cs > 0 && ks.resize(ss, Cs)
            }
            Bs.current = {}, cs(!1), ks.ready.then((() => {
              if (Cs && as.current === ks)
                if (cs(!0), ss) {
                  ks.resetCamera();
                  for (const ss of Es.z) {
                    var ts;
                    ks.setCosmetic(ss, null !== (ts = Fs.current[ss]) && void 0 !== ts ? ts : (0, Ps.e)(ss))
                  }
                } else Ks.current()
            })).catch((ss => {
              var ts;
              (console.error("Failed to set up the character preview", ss), Cs && as.current === ks) && (Ds("setup", ss, rs.current), null === (ts = Ls.current) || void 0 === ts || ts.call(Ls))
            }))
          };
          ts(!1);
          const ks = {
            reopen: () => {
              ts(!0)
            }
          };
          return fs.push(ks), () => {
            Cs = !1, ss();
            const ts = as.current;
            qs === ts && (ts.resetCamera(), qs = null), ts.close(), as.current = null;
            const os = fs.indexOf(ks);
            if (fs.splice(os, 1), os === fs.length && os > 0) {
              const ss = fs[os - 1];
              queueMicrotask((() => {
                fs.at(-1) === ss && null === qs && Os.g.sharesCharacter() && ss.reopen()
              }))
            }
          }
        }), []), (0, ks.useEffect)((() => {
          ls <= 0 || Vs <= 0 || as.current.resize(ls, Vs)
        }), [ls, Vs]), (0, ks.useEffect)((() => {
          if (!bs) return;
          const ss = Bs.current;
          for (const Cs of Es.z) {
            const ts = null === Xs || void 0 === Xs ? void 0 : Xs[Cs],
              ks = ss[Cs];
            ts && ts !== ks ? as.current.setCosmetic(Cs, ts) : !ts && ks && Fs.current[Cs] && as.current.setCosmetic(Cs, Fs.current[Cs])
          }
          Bs.current = {
            ...Xs
          }, is.current = !0, Zs()
        }), [Xs, bs, Zs]), (0, ks.useEffect)((() => {
          bs && as.current.playEmote(null !== As && void 0 !== As ? As : null)
        }), [As, Ss, bs]), (0, ks.useEffect)((() => {
          bs && Ws.current && as.current.setNametag(null !== ns && void 0 !== ns ? ns : null)
        }), [ns, bs]), (0, ks.useEffect)((() => {
          if (!bs || null === us) return;
          const ss = as.current,
            {
              pitch: Cs,
              radius: ts
            } = Os.d[ws];
          if ((0, hs.b)()) return ss.setOrbit({
            yaw: us + Hs,
            pitch: Cs,
            radius: ts
          }), () => {
            qs === ss && ss.resetCamera()
          };
          const ks = performance.now();
          let os = 0;
          const Es = Ps => {
            as.current === ss && (ss.setOrbit({
              yaw: us + (Ps - ks) / 6e3 * 2 * Math.PI,
              pitch: Cs,
              radius: ts
            }), os = requestAnimationFrame(Es))
          };
          return os = requestAnimationFrame(Es), () => {
            cancelAnimationFrame(os), qs === ss && ss.resetCamera()
          }
        }), [bs, us]), (0, xs.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: vs
        })
      })))
  },
  36652: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds,
      e: () => hs,
      i: () => ps,
      j: () => xs
    });
    var ks = ts(4049),
      os = ts(4056),
      Es = ts(1649),
      Ps = ts(1428),
      Os = ts(1343),
      zs = ts(1516);

    function hs(ss, Cs) {
      return null === ss ? null : {
        collected: new Set(ss.collected),
        ownedPacks: Cs
      }
    }

    function ps(ss, Cs, ts) {
      return null !== ss && !(0, ks.g)(os.d, Cs, ts, ss.collected, ss.ownedPacks)
    }

    function xs(ss, Cs) {
      return Object.entries(Cs).some((Cs => {
        let [ts, ks] = Cs;
        return ps(ss, ts, ks)
      }))
    }

    function Ds(ss) {
      let {
        locked: Cs,
        children: ts
      } = ss;
      return Cs ? (0, zs.jsx)(qs, {
        children: ts
      }) : ts
    }

    function qs(ss) {
      var Cs;
      let {
        children: ts
      } = ss;
      const {
        t: ks
      } = (0, Ps.F)(), {
        userContext: os
      } = (0, Os.b)(), hs = null !== (Cs = os.dailyDrop) && void 0 !== Cs && Cs.hidden ? ks("dailyDrop:lockedFromHidden") : ks("dailyDrop:lockedFrom");
      return (0, zs.jsx)(Es.g, {
        tooltipInner: (0, zs.jsx)(zs.Fragment, {
          children: hs
        }),
        children: ts
      })
    }
  },
  36636: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(2347),
      os = ts(1824);
    const Es = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, Cs) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [ks, os] of Cs) this.pending.set(ks, os);
        if (null !== this.timer) return;
        const ts = this.lastSentAt + 1100 - Date.now();
        ts <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), ts), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const Cs = Array.from(this.pending, (ss => {
          let [Cs, ts] = ss;
          return {
            sk: Cs,
            Ck: ts
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), os.e.updateCosmetics(ss, Cs).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Ps(ss, Cs) {
      for (const [ts, ks] of Cs) ss.setPlayerCosmetics(ts, ks);
      if (null === ks.gameBridge.latest("connectedGame").websocketUrl) Es.save(ss, Cs);
      else
        for (const [ts, os] of Cs) ks.gameBridge.send("updateMyCosmetic", {
          sk: ts,
          Ck: os
        })
    }
  },
  36643: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ds,
      e: () => fs,
      g: () => ps,
      h: () => Ms,
      l: () => hs,
      n: () => xs,
      r: () => Hs,
      v: () => qs
    });
    var ks = ts(3505),
      os = ts(1893),
      Es = ts(3507),
      Ps = ts(1902),
      Os = ts(36646),
      zs = ts(727);

    function hs(ss, Cs, ts) {
      return !(0, ks.z)(ss, Cs) && !(0, ks.K)(ss, Cs, ts)
    }

    function ps(ss, Cs, ts, ks) {
      return Object.entries(ss).filter((ss => {
        let [os, Es] = ss;
        return Cs[os] !== Es && !hs(os, Es, ts) && !ks(os, Es)
      }))
    }

    function xs(ss, Cs) {
      return !(0, ks.I)(ss, Cs)
    }

    function Ds(ss) {
      return Object.entries(ss).filter((ss => {
        let [Cs, ts] = ss;
        return !(0, ks.z)(Cs, ts)
      }))
    }

    function qs(ss, Cs) {
      return xs(ss, Cs) && Ds(ss).some((ss => {
        let [ts, os] = ss;
        return (0, ks.K)(ts, os, Cs)
      }))
    }

    function fs(ss) {
      return os.o.find((Cs => (0, os.e)(Cs) === ss))
    }

    function Hs(ss, Cs) {
      return os.u.includes(ss) && null === (0, ks.q)(ss, Cs)
    }

    function Ts(ss, Cs, ts) {
      var os;
      if (!hs(ss, Cs, ts)) return null;
      const Ps = (0, Es.j)(ss, Cs).cosmeticPack;
      return Hs(Ps, ts) ? Ps : null !== (os = (0, ks.f)(ss, Cs).find((ss => Hs(ss, ts)))) && void 0 !== os ? os : null
    }

    function Ms(ss, Cs, ts) {
      const Es = function(ss, Cs) {
          for (const [os, Es] of Object.entries(Ps.d)) {
            var ts;
            if (!(0, Os.h)(Es.cosmetics, ss) || !xs(Es.cosmetics, Cs)) continue;
            const Ps = null !== (ts = fs(os)) && void 0 !== ts ? ts : Es.cosmeticPack;
            if (Object.entries(Es.cosmetics).every((ss => {
                let [ts, os] = ss;
                return !hs(ts, os, Cs) || (0, ks.b)(Ps, ts, os)
              })) && Hs(Ps, Cs)) return Ps
          }
          return null
        }(Cs, ts),
        ps = null === Es ? [] : [{
          kind: "characters",
          pack: Es
        }],
        Ds = "characters" === ss ? zs.z : [ss, ...zs.z.filter((Cs => Cs !== ss))];
      for (const Ps of Ds) {
        const ss = Cs[Ps];
        if (void 0 === ss || null !== Es && (0, ks.b)(Es, Ps, ss)) continue;
        const Os = Ts(Ps, ss, ts);
        if (null === Os) continue;
        const zs = void 0 === (0, os.e)(Os) ? -1 : ps.findIndex((ss => ss.pack === Os)); - 1 === zs ? ps.push({
          kind: Ps,
          pack: Os
        }) : ps[zs] = {
          kind: "characters",
          pack: Os
        }
      }
      return ps
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);