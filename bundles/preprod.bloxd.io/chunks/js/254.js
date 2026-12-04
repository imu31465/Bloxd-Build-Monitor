export const id = 254;
export const ids = [254, 645];
export const modules = {
  55998: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      CharacterCustomisationUI: () => Xj
    });
    var fs = xs(66),
      Bs = xs(3426),
      Gs = xs(5370),
      Ys = xs(5351),
      Xs = xs(1331),
      rs = xs(1339),
      Es = xs(1311),
      qs = xs.n(Es),
      Ns = xs(776),
      Ks = xs(721),
      ws = xs(705),
      Ls = xs(1418),
      Vs = xs(3499),
      Fs = xs(1890),
      is = xs(4029),
      Os = xs(36802),
      ps = xs(3505),
      us = xs(4960),
      gs = xs(2421),
      es = xs(1774),
      Rs = xs(3438),
      Ss = xs(3698),
      bs = xs(16),
      Ws = xs(4098),
      cs = xs(1831),
      Hs = xs(2268);
    class vs {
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ss.map(((ss, xs) => {
          var fs, Bs;
          return null !== (fs = null !== (Bs = this.slots.get(xs)) && void 0 !== Bs ? Bs : ds.get(xs)) && void 0 !== fs ? fs : ss
        }))
      }
    }
    class Us extends Ws.c {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new vs;
        super("saved outfits", (async ds => {
          const xs = ss.isFor(ds.whamm),
            fs = new Map(ss.slots),
            Bs = await cs.b.getSavedOutfits(ds);
          return xs ? ss.overlay(Bs, fs) : Bs
        })), this.unsaved = ss, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ss, ds) {
        var xs, fs;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ss)) || this.unsaved.before.set(ss, null !== (xs = null === (fs = this.getState().data) || void 0 === fs ? void 0 : fs[ss]) && void 0 !== xs ? xs : {});
        this.unsaved.slots.set(ss, ds), this.update((xs => xs.map(((xs, fs) => fs === ss ? ds : xs)))), this.sending || this.sendUnsaved()
      }
      clear(ss) {
        this.save(ss, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ss = !1;
        for (; this.unsaved.slots.size > 0;) {
          const xs = new Map(this.unsaved.slots);
          let fs = this.getState().accountId;
          try {
            const ss = await rs.userContextManager.getCurrentUserContext();
            if (fs = ss.whamm, this.unsaved.moveTo(ss.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: ds,
              data: Bs
            } = this.getState();
            let Gs = Bs;
            ds === ss.whamm && null !== Gs || (Gs = this.unsaved.overlay(await cs.b.getSavedOutfits(ss)), this.refresh()), await cs.b.setSavedOutfits(ss, Gs), this.unsaved.isFor(ss.whamm) && Gs.forEach(((ss, ds) => {
              const fs = this.unsaved.slots.get(ds);
              void 0 === fs || fs === xs.get(ds) ? this.unsaved.before.delete(ds) : this.unsaved.before.set(ds, ss)
            }))
          } catch (ds) {
            if (console.error("Failed to save outfits", ds), this.getState().accountId === fs && [...this.unsaved.slots].every((ss => {
                let [ds, fs] = ss;
                return xs.get(ds) === fs
              }))) {
              const ds = [...xs.values()].every(Os.m);
              Hs.g.showMessage({
                translationKey: ds ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const fs = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ss => ss.map(((ss, ds) => {
                var xs;
                return null !== (xs = fs.get(ds)) && void 0 !== xs ? xs : ss
              })))), ss = !0
            }
          }
          for (const [ss, ds] of xs) this.unsaved.slots.get(ss) === ds && this.unsaved.slots.delete(ss)
        }
        this.sending = !1, ss && this.refresh()
      }
    }
    const Ts = new Us;
    var ys = xs(56005),
      Zs = xs(1886),
      Cs = xs(3491),
      As = xs(4754),
      zs = xs(4952),
      as = xs(3441),
      ls = xs(1676);
    xs(36740), xs(4965);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    xs(5542);
    var os = xs(2452),
      ms = xs(4387),
      Is = xs(4977),
      Qs = xs(1646),
      ks = xs(3745),
      Ps = xs(1636),
      ns = xs(1518);

    function Ms(ss) {
      let {
        wornOutfit: ds,
        onApply: xs,
        onOverwrite: Bs,
        onDelete: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Ls.I)(), {
        accountId: rs,
        data: Es
      } = (0, Ws.j)(Ts, !1), {
        userContext: Ns
      } = (0, Xs.d)();

      function Ks(ss) {
        var xs;
        return (0, Os.d)(null !== (xs = Ts.getState().data) && void 0 !== xs ? xs : [], ds, ss) ? (Hs.g.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (Ts.save(ss, ds), !0)
      }
      return (0, fs.useEffect)((() => {
        Ts.ensureLoaded()
      }), []), null === Es || rs !== Ns.whamm ? null : (0, ns.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, ns.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, ns.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: Ys("homePage:myOutfits")
          })
        }), (0, ns.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Es.map(((ss, fs) => {
            const Xs = (0, Os.m)(ss);
            return (0, ns.jsxs)("div", {
              className: qs()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Xs
              }),
              children: [(0, ns.jsxs)("div", {
                ...(0, es.ib)(),
                role: Xs ? "button" : "link",
                "data-pad-focusable": !0,
                className: qs()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Xs,
                  CharacterPresetCardActive: !Xs && (0, Os.g)(ss, ds)
                }),
                onClick: () => {
                  Xs ? Ks(fs) : xs(ss)
                },
                children: [Xs && (0, ns.jsxs)(ns.Fragment, {
                  children: [(0, ns.jsx)(ls.e, {
                    name: "plus"
                  }), Ys("homePage:saveOutfit")]
                }), !Xs && (0, ns.jsxs)(ns.Fragment, {
                  children: [(0, ns.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, ns.jsx)(ks.e, {
                      cosmetics: ss
                    })
                  }), (0, ns.jsx)(es.Z, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, Os.g)(ds, ss) || Ks(fs) && Bs(fs, ss)
                    },
                    children: Ys("general:save")
                  })]
                })]
              }), !Xs && (0, ns.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Ys("general:delete"),
                title: Ys("general:delete"),
                onClick: () => {
                  !async function(ss, ds) {
                    const xs = await Ps.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: fs,
                        data: Bs
                      } = Ts.getState();
                    !0 === xs && fs === rs && null !== Bs && (0, Os.j)(Bs[ss], ds) && (Ts.clear(ss), Gs(ss))
                  }(fs, ss)
                },
                children: (0, ns.jsx)(ls.e, {
                  name: "trash-can"
                })
              })]
            }, fs)
          }))
        })]
      })
    }
    var ts = xs(456),
      hs = xs(1644);

    function Ds() {
      (0, Rs.q)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function sj(ss) {
      let {
        pj: ds,
        uj: xs,
        missingRanks: fs,
        playerRanks: Bs,
        canBuy: Gs,
        closePopup: Ys
      } = ss;
      const {
        t: Xs
      } = (0, Ls.I)(), rs = (0, Ss.p)(Date.now()), Es = ws.k.find((ss => Bs.includes(ss.rank))), qs = Xs((void 0 === Es ? rs : (0, Ss.k)(Es.id)).nameKey), {
        title: Ns,
        subtitle: Vs,
        textOpts: Fs,
        soldRankUnlocks: is
      } = function(ss, ds, xs, fs) {
        const Bs = ss.find((ss => !(0, ws.e)(ws.k, ss)));
        if (void 0 === Bs) return {
          title: xs.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Bs) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: fs
            }
          },
          soldRankUnlocks: !1
        };
        const Gs = {
          rank: Ks.m[Bs].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: ds.some(Ks.v) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Gs,
            subtitle: {
              ...Gs,
              tierRank: fs
            }
          },
          soldRankUnlocks: !1
        }
      }(fs, Bs, rs, qs), Os = Gs && is;
      return (0, ns.jsx)(hs.h, {
        className: "RankLockedCosmeticPopup",
        title: Ns,
        subtitle: Vs,
        textOpts: Fs,
        confirm: Os ? {
          text: "general:getItNow",
          onClick: () => {
            Ys(), Ds()
          }
        } : {
          text: "general:ok",
          onClick: Ys
        },
        cancel: Os ? {
          text: "general:cancel",
          onClick: Ys
        } : void 0,
        children: (0, ns.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, ns.jsx)(Is.b, {
            pj: ds,
            uj: xs
          })
        })
      })
    }
    var jj = xs(36785),
      dj = xs(36793),
      xj = xs(3577);
    const fj = {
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

    function Jj(ss) {
      let {
        gets: ds
      } = ss;
      const {
        t: xs
      } = (0, Ls.I)();
      return (0, ns.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: ds.map((ss => {
          let {
            kind: ds,
            pack: fs
          } = ss;
          return (0, ns.jsxs)(es.l, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, As.h)(fs, "triedOnGet")
            },
            children: [(0, ns.jsx)(ls.e, {
              name: "store"
            }), "characters" === ds ? xs("homePage:getPack", {
              name: (0, xj.g)(fs)
            }) : xs(fj[ds])]
          }, ds + fs)
        }))
      })
    }
    var Bj = xs(36808);

    function Gj(ss) {
      let {
        pack: ds,
        ownedPacks: xs,
        showStoreLink: fs = !1,
        children: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ls.I)(), Ys = Zs.b[ds].purchasable && !xs.includes(ds) && Zs.m.includes(ds), Xs = As.l[ds];
      return (0, ns.jsxs)("div", {
        className: qs()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: Ys
        }),
        children: [Xs && (0, ns.jsx)(Xs, {}), (0, ns.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, ns.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, xj.g)(ds)
          }), (Ys || fs) && (0, ns.jsxs)(es.J, {
            onClick: () => {
              Ys ? (0, As.h)(ds) : (0, Rs.q)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, ns.jsx)(ls.e, {
              name: "store"
            }), " ", Gs("general:viewInShop")]
          })]
        }), Ys && "bee" === ds && (0, ns.jsx)(As.d, {}), Bs]
      })
    }

    function Yj(ss) {
      let {
        equippedEmoteIds: ds,
        ownedPacks: xs,
        canBuy: fs,
        onUpdateLoadout: Bs,
        onEmoteSelected: Gs,
        onEquipPreviewSkin: Ys
      } = ss;
      const {
        t: Xs
      } = (0, Ls.I)(), rs = new Set(ds), Es = new Map, Ks = Object.keys(Vs.f.emote).sort(((ss, ds) => {
        var xs, fs, Bs, Gs;
        return (null !== (xs = null === (fs = (0, Vs.l)("emote", ss)) || void 0 === fs ? void 0 : fs.clientIdx) && void 0 !== xs ? xs : 0) - (null !== (Bs = null === (Gs = (0, Vs.l)("emote", ds)) || void 0 === Gs ? void 0 : Gs.clientIdx) && void 0 !== Bs ? Bs : 0)
      })).filter((ss => {
        const ds = (0, Vs.p)("emote", ss),
          Bs = (0, Cs.J)("emote", ss, xs);
        return !(ds.purchasable && !Bs && !fs) && (ds.clientSelectable || Bs)
      }));
      for (const qs of Ks) {
        const ss = (0, Vs.l)("emote", qs).cosmeticPack;
        Es.has(ss) || Es.set(ss, []), Es.get(ss).push(qs)
      }
      const ws = Array.from(Es.keys());
      return (0, ns.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, ns.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, ns.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Xs("emotes:equippedCount", {
              count: ds.length,
              max: Ns.m
            })
          }), (0, ns.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Xs("emotes:loadoutHint")
          })]
        }), ws.map((ss => {
          const fs = Es.get(ss);
          return (0, ns.jsx)(Gj, {
            pack: ss,
            ownedPacks: xs,
            children: (0, ns.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: fs.map((ss => {
                var fs;
                const Ys = ds.indexOf(ss),
                  Es = -1 !== Ys,
                  Ks = ds.length >= Ns.m,
                  ws = (0, dj.k)("emote", ss, xs),
                  Ls = ws || !Es && Ks,
                  Vs = (0, ps.l)(ss);
                return (0, ns.jsxs)("div", {
                  className: qs()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: Es
                  }),
                  onClick: () => {
                    Gs(ss)
                  },
                  children: [(0, ns.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, ns.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,ms.e)("emote",ss)})`
                      },
                      "aria-hidden": !0
                    }), (0, ns.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (fs = null === Vs || void 0 === Vs ? void 0 : Vs.displayName) && void 0 !== fs ? fs : ss
                    })]
                  }), (0, ns.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [Es && (0, ns.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: Ys + 1
                    }), ws && (0, ns.jsx)(ls.e, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, ns.jsx)(Qs.e, {
                      tooltipInner: (0, ns.jsx)(ns.Fragment, {
                        children: Xs(Es ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, ns.jsx)("div", {
                        className: qs()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: Ls,
                          EmoteCustomPartToggleEquipped: Es
                        }),
                        onClick: xs => {
                          xs.stopPropagation(), Ls || function(ss) {
                            rs.has(ss) ? Bs(ds.filter((ds => ds !== ss))) : ds.length >= Ns.m || Bs([...ds, ss])
                          }(ss)
                        },
                        children: (0, ns.jsx)(ls.e, {
                          name: Es ? "minus" : "plus",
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
    const Xj = (0, fs.memo)((function(ss) {
      var ds, xs;
      let {
        selectedTab: Es
      } = ss;
      const ps = "characters" === Es ? "skin" : Es,
        {
          t: Rs
        } = (0, Ls.I)(),
        {
          userContext: Ws,
          isUserContextUpdating: cs
        } = (0, Xs.d)(),
        Hs = (0, Bs.b)(),
        {
          gameState: vs
        } = (0, bs.o)(["gameState"]),
        [Us, As] = (0, fs.useState)({}),
        ms = (0, fs.useRef)(Us);
      ms.current = Us;
      const [Qs, ks] = (0, fs.useState)({}), [hs, xj] = (0, fs.useState)(null), {
        previewEmote: fj,
        triggerEmote: Xj
      } = (0, us.d)(), rj = (0, fs.useRef)(Ns.v.reduce(((ss, ds) => (ss[ds] = (0, is.b)(ds), ss)), {})), Ej = (0, fs.useRef)(!1), qj = (0, fs.useRef)(null), Nj = (0, fs.useRef)(fj);
      Nj.current = fj;
      const Kj = (0, fs.useRef)(null),
        wj = (0, fs.useRef)(null);

      function Lj() {
        null !== Kj.current && (clearTimeout(Kj.current), Kj.current = null);
        const ss = wj.current;
        null !== ss && (wj.current = null, (0, jj.b)(Ws, [
          ["emote", ss]
        ]))
      }

      function Vj(ss, ds, xs) {
        var fs, Bs, Gs;
        rj.current = {
          ...rj.current,
          [ss]: ds
        }, Hs(), xs && ((0, jj.b)(Ws, [
          [ss, ds]
        ]), xj(null));
        const Ys = (0, Vs.l)(ss, ds);
        if (null !== Ys && void 0 !== Ys && Ys.colourGroup && null !== (fs = Zs.b[Ys.cosmeticPack].colourGroups) && void 0 !== fs && null !== (Bs = fs[Ys.colourGroup]) && void 0 !== Bs && Bs.showSwatchSelector) {
          const xs = (0, Vs.h)(ds);
          xs && ks((ds => ({
            ...ds,
            [`${Ys.cosmeticPack}_${ss}_${Ys.colourGroup}`]: parseInt(xs[1])
          })))
        }
        null !== (Gs = qj.current) && void 0 !== Gs && Gs.isReady() && qj.current.updateCosmetic(ss, ds)
      }

      function Fj(ss) {
        As((ds => {
          const xs = {
            ...ds
          };
          return delete xs[ss], xs
        }))
      }

      function ij(ss, ds) {
        let {
          undoable: xs
        } = ds;
        Object.keys(Us).length > 0 && As({});
        const fs = (0, dj.h)(ss, rj.current, Oj, ((ss, ds) => (0, Bj.j)(pj, ss, ds)));
        xs ? fs.length > 0 && xj({
          kind: "worn",
          outfit: (0, Os.q)(rj.current)
        }) : xj(null);
        for (const [Bs, Gs] of fs) Vj(Bs, Gs, !1);
        fs.length > 0 && (0, jj.b)(Ws, fs)
      }(0, gs.d)("cosmeticsUpdated", (ss => {
        let ds = !1;
        for (const {
            local: xs,
            pj: fs,
            uj: Bs
          }
          of ss) {
          if (!xs) return;
          ds = !0, Ej.current || Vj(fs, Bs, !1), Hs()
        }
        ds && (Ej.current = !0)
      })), (0, fs.useEffect)((() => {
        if (!cs) {
          for (const [ss, ds] of Object.entries(Ws.getPlayerCosmetics())) Vj(ss, ds, !1);
          Hs()
        }
      }), [cs]), (0, fs.useEffect)((() => () => {
        Lj()
      }), []);
      const Oj = Ws.getOwnedCosmeticPacks(),
        pj = (0, Bj.f)(Ws.dailyDrop, Oj),
        uj = (0, os.usePurchasesAllowed)(),
        gj = Ws.getPlayerRanks(),
        ej = Ws === rs.NULL_USER_CONTEXT ? "" : Ws.getPlayerName(),
        Rj = null !== (ds = null !== (xs = Us.nameColour) && void 0 !== xs ? xs : Ws.getPlayerCosmetics().nameColour) && void 0 !== ds ? ds : Ks.d,
        Sj = (0, fs.useMemo)((() => ({
          name: ej,
          ranks: gj,
          nameColour: Rj
        })), [ej, gj, Rj]),
        bj = Object.keys(Vs.f[ps]).filter((ss => {
          const ds = (0, Vs.p)(ps, ss),
            xs = (0, Cs.J)(ps, ss, Oj);
          return !(ds.purchasable && !xs && !uj) && (ds.clientSelectable || xs)
        })).sort(((ss, ds) => {
          var xs, fs, Bs, Gs;
          return (null !== (xs = null === (fs = (0, Vs.l)(ps, ss)) || void 0 === fs ? void 0 : fs.clientIdx) && void 0 !== xs ? xs : 0) - (null !== (Bs = null === (Gs = (0, Vs.l)(ps, ds)) || void 0 === Gs ? void 0 : Gs.clientIdx) && void 0 !== Bs ? Bs : 0)
        })),
        Wj = new Map;
      for (const fs of bj) {
        var cj;
        const ss = null === (cj = (0, Vs.l)(ps, fs)) || void 0 === cj ? void 0 : cj.cosmeticPack;
        Wj.has(ss) || Wj.set(ss, []), Wj.get(ss).push(fs)
      }
      const Hj = function(ss, ds) {
          const xs = new Set,
            fs = new Set;
          for (const [Bs, Gs] of Object.entries(Vs.f[ss])) {
            if (void 0 === Gs.colourGroup) continue;
            const Ys = `${Gs.cosmeticPack}_${Gs.colourGroup}`;
            ((0, dj.k)(ss, Bs, ds) ? fs : xs).add(Ys)
          }
          return new Set([...xs].filter((ss => fs.has(ss))))
        }(ps, Oj),
        vj = new Map;
      for (const [fs, Bs] of Wj) {
        const ss = [],
          ds = new Map;
        for (const fs of Bs) {
          var Uj, Tj;
          const xs = null !== (Uj = null === (Tj = (0, Vs.l)(ps, fs)) || void 0 === Tj ? void 0 : Tj.colourGroup) && void 0 !== Uj ? Uj : null;
          ds.has(xs) || (ds.set(xs, []), ss.push(xs)), ds.get(xs).push(fs)
        }
        const xs = ss.map((ss => {
          var xs;
          const Bs = ds.get(ss),
            Gs = ss ? null === (xs = Zs.b[fs].colourGroups) || void 0 === xs ? void 0 : xs[ss] : void 0,
            Ys = !0 === (null === Gs || void 0 === Gs ? void 0 : Gs.showSwatchSelector) && !Hj.has(`${fs}_${ss}`);
          if (Ys && Gs) {
            var Xs;
            const ds = null !== (Xs = Qs[`${fs}_${ps}_${ss}`]) && void 0 !== Xs ? Xs : (0, Zs.e)(Gs.colours);
            return {
              groupName: ss,
              showSwatch: Ys,
              cosmetics: Bs.filter((ss => {
                const xs = (0, Vs.h)(ss);
                return !xs || ds.toString() === xs[1].toString()
              }))
            }
          }
          return {
            groupName: ss,
            cosmetics: Bs,
            showSwatch: Ys
          }
        }));
        vj.set(fs, xs)
      }
      const yj = Array.from(Wj.keys()),
        Zj = new Map;
      for (const [fs, Bs] of Object.entries(Fs.d)) {
        const ss = Zs.b[Bs.cosmeticPack],
          ds = (0, Cs.F)(Bs.cosmetics, Oj) || (0, dj.r)(Bs.cosmetics, Oj),
          xs = void 0 !== (0, dj.e)(fs);
        (ss.clientSelectable || xs || ds) && ((!ss.purchasable && !xs || ds || uj) && (Zj.has(Bs.cosmeticPack) || Zj.set(Bs.cosmeticPack, []), Zj.get(Bs.cosmeticPack).push([fs, Bs])))
      }
      const Cj = Array.from(Zj.keys()),
        Aj = uj ? (0, dj.j)(Es, Us, Oj) : [],
        [zj, aj] = (0, fs.useState)(!1);

      function lj(ss, ds) {
        const xs = ds === rj.current[ss],
          fs = Us[ss] === ds,
          Bs = (0, dj.k)(ss, ds, Oj),
          Gs = !Bs && (0, Bj.j)(pj, ss, ds),
          Ys = Bs || Gs,
          Xs = Ys || xs ? [] : function(ss, ds, xs) {
            if ("cape" === ss) {
              const {
                needsSuperRankPerks: ss,
                rank: fs
              } = Ks.j[ds];
              return [...ss && !(0, ws.b)(xs) ? [ws.o.rank] : [], ...void 0 === fs || xs.includes(fs) ? [] : [fs]]
            }
            return "nameColour" !== ss || (0, ts.je)(xs, ds) ? [] : [ws.o.rank]
          }(ss, ds, gj),
          rs = 0 === Xs.length;
        return (0, ns.jsx)(Bj.e, {
          locked: Gs,
          children: (0, ns.jsxs)("div", {
            "data-pad-focusable": !0,
            className: qs()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: xs && !fs,
              TryingOnCharCustomPartWrapper: fs,
              DisabledCharCustomPartWrapper: !rs,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ss
            }),
            onClick: () => {
              if (!rs) return xs = {
                pj: ss,
                uj: ds,
                missingRanks: Xs,
                playerRanks: gj,
                canBuy: uj
              }, void Ps.NotificationProvider.showCustomPopup({
                body: ss => (0, ns.jsx)(sj, {
                  ...xs,
                  closePopup: ss
                }),
                disableExitButton: !0
              });
              var xs;
              if (Ys) As((xs => {
                if (xs[ss] === ds) {
                  const ds = {
                    ...xs
                  };
                  return delete ds[ss], ds
                }
                return {
                  ...xs,
                  [ss]: ds
                }
              }));
              else {
                var fs;
                if (Us[ss] && Fj(ss), ds === rj.current[ss]) return;
                null !== (fs = qj.current) && void 0 !== fs && fs.isReady() && Vj(ss, ds, !0)
              }
            },
            children: ["profileEffect" === ss ? (0, ns.jsx)(zs.e, {
              profileEffect: ds,
              name: Ws.getPlayerName(),
              cosmetics: Ws.getPlayerCosmetics()
            }) : (0, ns.jsx)(Is.b, {
              pj: ss,
              uj: ds
            }), Ys && (0, ns.jsx)(ls.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, ds)
      }
      return !zj && (Aj.length > 0 || null !== hs) && aj(!0), (0, ns.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === ps || "nameColour" === ps) && !(0, ws.b)(gj) && (0, ns.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, ns.jsx)(Ss.i, {}), Rs((0, Ss.p)(Date.now()).unlockWithKey), uj && (0, ns.jsx)(es.l, {
            onClick: () => {
              Ds()
            },
            children: Rs("general:getItNow")
          })]
        }), (0, ns.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === Es && (0, ns.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, ns.jsx)(Ms, {
              wornOutfit: (0, Os.q)(rj.current),
              onApply: ss => {
                ij(ss, {
                  undoable: !0
                })
              },
              onOverwrite: (ss, ds) => {
                xj({
                  kind: "slot",
                  slot: ss,
                  outfit: ds
                })
              },
              onDelete: ss => {
                xj((ds => "slot" === (null === ds || void 0 === ds ? void 0 : ds.kind) && ds.slot === ss ? null : ds))
              }
            }), Cj.map((ss => {
              const ds = Zj.get(ss);
              return (0, ns.jsxs)(Gj, {
                pack: ss,
                ownedPacks: Oj,
                showStoreLink: !Zs.j.includes(ss) && ds.some((ss => {
                  let [ds, {
                    cosmetics: xs
                  }] = ss;
                  const fs = (0, dj.e)(ds);
                  return (0, dj.l)(xs, Oj) && void 0 !== fs && (0, dj.o)(fs, Oj)
                })),
                children: [(0, ns.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: ds.map((ss => {
                    let [ds, {
                      cosmetics: xs
                    }] = ss;
                    const fs = (0, dj.l)(xs, Oj),
                      Bs = !fs && (0, Bj.k)(pj, xs),
                      Gs = fs || Bs,
                      Ys = (0, Os.g)(xs, Us),
                      Xs = !Ys && (0, Os.g)(xs, rj.current);
                    return (0, ns.jsx)(Bj.e, {
                      locked: Bs,
                      children: (0, ns.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: qs()("CharacterPresetCard", {
                          CharacterPresetCardActive: Xs,
                          CharacterPresetCardTryingOn: Ys
                        }),
                        onClick: () => {
                          Gs && !(0, dj.r)(xs, Oj) ? function(ss) {
                            (0, Os.g)(ss, Us) ? As({}): As({
                              ...ss
                            })
                          }(xs) : ij(xs, {
                            undoable: !0
                          })
                        },
                        children: [(0, ns.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,as.h)(ds)})`
                          }
                        }), Gs && (0, ns.jsx)(ls.e, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, ds)
                  }))
                }), ds.map((ss => {
                  let [ds, {
                    cosmetics: xs
                  }] = ss;
                  return (0, dj.r)(xs, Oj) && (0, ns.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, dj.b)(xs).map((ss => {
                      let [ds, xs] = ss;
                      return lj(ds, xs)
                    }))
                  }, ds)
                }))]
              }, ss)
            }))]
          }), "emote" === Es && (0, ns.jsx)(Yj, {
            equippedEmoteIds: (0, is.e)(rj.current.emote),
            ownedPacks: Oj,
            canBuy: uj,
            onUpdateLoadout: ss => {
              const ds = (0, is.h)(ss);
              var xs;
              rj.current = {
                ...rj.current,
                emote: ds
              }, Ws.setPlayerCosmetics("emote", ds), Hs(), xs = ds, wj.current = xs, null !== Kj.current && clearTimeout(Kj.current), Kj.current = setTimeout(Lj, 350)
            },
            onEmoteSelected: Xj,
            onEquipPreviewSkin: () => {
              ! function(ss, ds) {
                for (const xs of Ns.v)(0, Fs.f)(xs) && ss(xs, "skin" === xs ? "skin_preview" : `${xs}_none`, !1);
                ds()
              }(Vj, Hs)
            }
          }), "characters" !== Es && "emote" !== Es && (0, ns.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, yj.map((ss => {
              const ds = vj.get(ss);
              return (0, ns.jsx)(Gj, {
                pack: ss,
                ownedPacks: Oj,
                children: ds.map((ds => {
                  var xs;
                  let {
                    groupName: fs,
                    cosmetics: Bs,
                    showSwatch: Gs
                  } = ds;
                  const Ys = fs ? null === (xs = Zs.b[ss].colourGroups) || void 0 === xs ? void 0 : xs[fs] : void 0,
                    Xs = `${ss}_${ps}_${fs}`;
                  return (0, ns.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [Gs && Ys && (0, ns.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...Ys.colours.map(((ss, ds) => ({
                        color: ss,
                        index: ds
                      })))].sort(((ss, ds) => ss.color.order - ds.color.order)).map((ds => {
                        var xs;
                        let {
                          color: Bs,
                          index: Gs
                        } = ds;
                        return (0, ns.jsx)("div", {
                          className: qs()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (xs = Qs[Xs]) && void 0 !== xs ? xs : (0, Zs.e)(Ys.colours)) === Gs
                          }),
                          style: {
                            backgroundColor: `rgb(${Bs.rbg.join(",")})`
                          },
                          onClick: () => {
                            var ds;
                            ks((ss => ({
                              ...ss,
                              [Xs]: Gs
                            })));
                            const xs = Us[ps],
                              Bs = xs ? (0, Vs.l)(ps, xs) : null,
                              Ys = (null === Bs || void 0 === Bs ? void 0 : Bs.cosmeticPack) === ss,
                              rs = Ys ? xs : rj.current[ps],
                              Es = Ys ? Bs : (0, Vs.l)(ps, rs);
                            if ((null === Es || void 0 === Es ? void 0 : Es.cosmeticPack) !== ss) return;
                            if ((null !== (ds = null === Es || void 0 === Es ? void 0 : Es.colourGroup) && void 0 !== ds ? ds : null) !== fs) return;
                            const qs = (0, Vs.h)(rs);
                            if (qs) {
                              const ss = `${ps}_${qs[0]}_${Gs}`;
                              (0, dj.k)(ps, ss, Oj) || (0, Bj.j)(pj, ps, ss) ? As((ds => ({
                                ...ds,
                                [ps]: ss
                              }))): (Ys && Fj(ps), Vj(ps, ss, !0))
                            }
                          }
                        }, Bs.rbg.join())
                      }))
                    }), Bs.map((ss => lj(ps, ss)))]
                  }, null !== fs && void 0 !== fs ? fs : "ungrouped")
                }))
              }, ss)
            }))]
          }), (0, ns.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, ns.jsx)(ys.CharacterPreview, {
              ref: qj,
              forcedCosmetics: Us,
              CY: fj.id,
              emotePlaySeq: fj.seq,
              nametag: Sj,
              onReady: () => {
                for (const ss of Ns.v) Vj(ss, rj.current[ss], !1)
              },
              onDrawn: ss => {
                var ds, xs;
                const fs = null === (ds = qj.current) || void 0 === ds || null === (xs = ds.getDevTools()) || void 0 === xs ? void 0 : xs.canvas(),
                  Bs = (ss, ds) => 0 === Object.keys(ms.current).length && JSON.stringify(Ws.getPlayerCosmetics()) === ss && Nj.current.seq === ds.seq && null === Nj.current.id,
                  Xs = JSON.stringify(Ws.getPlayerCosmetics()),
                  rs = Nj.current;
                if (!Gs.l || !ss || void 0 === fs || !Bs(Xs, rs)) return;
                const Es = (0, Ys.h)(Ws),
                  qs = qj.current;
                qs.setNametagShown(!1), (0, Ys.d)(fs, Es, (() => Bs(Xs, rs))).catch((ss => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", ss)
                })).finally((() => {
                  qs.setNametagShown(!0)
                }))
              }
            }), zj && (0, ns.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [Aj.length > 0 && (0, ns.jsx)(Jj, {
                gets: Aj
              }), hs && (0, ns.jsxs)(es.e, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === hs.kind ? ij(hs.outfit, {
                    undoable: !1
                  }) : (Ts.save(hs.slot, hs.outfit), xj(null))
                },
                children: [(0, ns.jsx)(ls.e, {
                  name: "rotate-left"
                }), Rs("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  56005: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      CharacterPreview: () => Fs
    });
    var fs = xs(66),
      Bs = xs(4454),
      Gs = xs(776),
      Ys = xs(4029),
      Xs = xs(36740),
      rs = xs(4359),
      Es = xs(4989),
      qs = xs(1538),
      Ns = xs(1518);

    function Ks(ss, ds, xs) {
      let {
        framing: fs,
        owner: Bs
      } = xs;
      try {
        (0, qs.logClientErrorFromEveryPage)(ds, {
          site: "characterPreview",
          step: ss,
          framing: fs,
          owner: Bs,
          client: Xs.j.client()
        })
      } catch (Gs) {
        console.warn("Failed to log the character preview's failure", Gs)
      }
    }
    let ws = null;
    const Ls = [],
      Vs = .6 * Math.PI,
      Fs = (0, fs.memo)((0, fs.forwardRef)((function(ss, ds) {
        let {
          onReady: xs,
          onDrawn: qs,
          onSetupFailed: Fs,
          owner: is = "other",
          framing: Os = "player",
          forcedCosmetics: ps,
          CY: us,
          emotePlaySeq: gs,
          turntableFromYaw: es = null,
          nametag: Rs
        } = ss;
        const Ss = (0, fs.useRef)(null),
          {
            width: bs,
            height: Ws
          } = (0, Bs.b)(Ss),
          cs = (0, fs.useRef)({
            width: bs,
            height: Ws
          });
        cs.current = {
          width: bs,
          height: Ws
        };
        const Hs = (0, fs.useRef)(null),
          vs = (0, fs.useRef)({}),
          Us = (0, fs.useRef)({}),
          [Ts, ys] = (0, fs.useState)(!1),
          Zs = (0, fs.useRef)(xs);
        Zs.current = xs;
        const Cs = (0, fs.useRef)(qs);
        Cs.current = qs;
        const As = (0, fs.useRef)(Fs);
        As.current = Fs;
        const zs = (0, fs.useRef)(null),
          as = (0, fs.useRef)(!1),
          ls = (0, fs.useRef)(Rs);
        ls.current = Rs;
        const os = (0, fs.useRef)(!0),
          ms = (0, fs.useRef)(!1),
          Is = (0, fs.useRef)({
            framing: Os,
            owner: is
          }),
          Qs = (0, fs.useCallback)((() => {
            const ss = Hs.current;
            if (!ss || !Cs.current || as.current || !ms.current) return;
            const ds = {};
            zs.current = ds, queueMicrotask((() => {
              if (zs.current !== ds) return;
              const xs = Promise.all(Gs.v.map((ds => ss.untilDrawn(ds)))).then((() => !0), (ds => (console.error("Failed to draw the character preview", ds), Hs.current === ss && ss.isReady() && Ks("draw", ds, Is.current), !1))),
                fs = new Promise((ss => {
                  setTimeout((() => {
                    ss(!1)
                  }), 1e4)
                }));
              Promise.race([xs, fs]).then((xs => {
                const fs = Cs.current;
                Hs.current === ss && zs.current === ds && !as.current && fs && (as.current = !0, fs(xs))
              }))
            }))
          }), []);
        return (0, fs.useImperativeHandle)(ds, (() => {
          const ss = (ss, ds) => {
            var xs;
            (vs.current[ss] = ds, null !== ps && void 0 !== ps && ps[ss]) || (null === (xs = Hs.current) || void 0 === xs || xs.setCosmetic(ss, ds), Qs())
          };
          return {
            updateCosmetic: ss,
            setAllCosmetics(ds) {
              for (const fs of Gs.v) {
                var xs;
                ss(fs, null !== (xs = ds[fs]) && void 0 !== xs ? xs : (0, Ys.b)(fs))
              }
            },
            isReady() {
              var ss, ds;
              return null !== (ss = null === (ds = Hs.current) || void 0 === ds ? void 0 : ds.isReady()) && void 0 !== ss && ss
            },
            resetCamera() {
              var ss;
              null === (ss = Hs.current) || void 0 === ss || ss.resetCamera()
            },
            setOrbit(ss) {
              var ds;
              null === (ds = Hs.current) || void 0 === ds || ds.setOrbit(ss)
            },
            turnCamera(ss) {
              var ds;
              const xs = Xs.b[Os];
              null === (ds = Hs.current) || void 0 === ds || ds.setOrbit({
                ...xs,
                yaw: xs.yaw + ss
              })
            },
            async ensureReadyForCapture(ss) {
              var ds;
              await (null === (ds = Hs.current) || void 0 === ds ? void 0 : ds.untilDrawn(ss))
            },
            getDevTools() {
              var ss;
              return null !== (ss = Hs.current) && void 0 !== ss && ss.isReady() ? Hs.current.dev : null
            },
            setNametagShown(ss) {
              var ds, xs;
              os.current = ss, null === (ds = Hs.current) || void 0 === ds || ds.setNametag(ss && null !== (xs = ls.current) && void 0 !== xs ? xs : null)
            }
          }
        }), [ps, Os, Qs]), (0, fs.useEffect)((() => {
          const ss = rs.e.register(is);
          let ds = !0;
          const xs = ss => {
            const xs = Hs.current,
              fs = Xs.j.openCharacter(Ss.current, Os);
            if (Hs.current = fs, ws = fs, xs) {
              xs.close();
              const {
                width: ss,
                height: ds
              } = cs.current;
              ss > 0 && ds > 0 && fs.resize(ss, ds)
            }
            Us.current = {}, ys(!1), fs.ready.then((() => {
              if (ds && Hs.current === fs)
                if (ys(!0), ss) {
                  fs.resetCamera();
                  for (const ss of Gs.v) {
                    var xs;
                    fs.setCosmetic(ss, null !== (xs = vs.current[ss]) && void 0 !== xs ? xs : (0, Ys.b)(ss))
                  }
                } else Zs.current()
            })).catch((ss => {
              var xs;
              (console.error("Failed to set up the character preview", ss), ds && Hs.current === fs) && (Ks("setup", ss, Is.current), null === (xs = As.current) || void 0 === xs || xs.call(As))
            }))
          };
          xs(!1);
          const fs = {
            reopen: () => {
              xs(!0)
            }
          };
          return Ls.push(fs), () => {
            ds = !1, ss();
            const xs = Hs.current;
            ws === xs && (xs.resetCamera(), ws = null), xs.close(), Hs.current = null;
            const Bs = Ls.indexOf(fs);
            if (Ls.splice(Bs, 1), Bs === Ls.length && Bs > 0) {
              const ss = Ls[Bs - 1];
              queueMicrotask((() => {
                Ls.at(-1) === ss && null === ws && Xs.j.sharesCharacter() && ss.reopen()
              }))
            }
          }
        }), []), (0, fs.useEffect)((() => {
          bs <= 0 || Ws <= 0 || Hs.current.resize(bs, Ws)
        }), [bs, Ws]), (0, fs.useEffect)((() => {
          if (!Ts) return;
          const ss = Us.current;
          for (const ds of Gs.v) {
            const xs = null === ps || void 0 === ps ? void 0 : ps[ds],
              fs = ss[ds];
            xs && xs !== fs ? Hs.current.setCosmetic(ds, xs) : !xs && fs && vs.current[ds] && Hs.current.setCosmetic(ds, vs.current[ds])
          }
          Us.current = {
            ...ps
          }, ms.current = !0, Qs()
        }), [ps, Ts, Qs]), (0, fs.useEffect)((() => {
          Ts && Hs.current.playEmote(null !== us && void 0 !== us ? us : null)
        }), [us, gs, Ts]), (0, fs.useEffect)((() => {
          Ts && os.current && Hs.current.setNametag(null !== Rs && void 0 !== Rs ? Rs : null)
        }), [Rs, Ts]), (0, fs.useEffect)((() => {
          if (!Ts || null === es) return;
          const ss = Hs.current,
            {
              pitch: ds,
              radius: xs
            } = Xs.b[Os];
          if ((0, Es.c)()) return ss.setOrbit({
            yaw: es + Vs,
            pitch: ds,
            radius: xs
          }), () => {
            ws === ss && ss.resetCamera()
          };
          const fs = performance.now();
          let Bs = 0;
          const Gs = Ys => {
            Hs.current === ss && (ss.setOrbit({
              yaw: es + (Ys - fs) / 6e3 * 2 * Math.PI,
              pitch: ds,
              radius: xs
            }), Bs = requestAnimationFrame(Gs))
          };
          return Bs = requestAnimationFrame(Gs), () => {
            cancelAnimationFrame(Bs), ws === ss && ss.resetCamera()
          }
        }), [Ts, es]), (0, Ns.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Ss
        })
      })))
  },
  36808: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      f: () => Es,
      j: () => qs,
      k: () => Ns
    });
    var fs = xs(4020),
      Bs = xs(4024),
      Gs = xs(1646),
      Ys = xs(1418),
      Xs = xs(1331),
      rs = xs(1518);

    function Es(ss, ds) {
      return null === ss ? null : {
        collected: new Set(ss.collected),
        ownedPacks: ds
      }
    }

    function qs(ss, ds, xs) {
      return null !== ss && !(0, fs.h)(Bs.d, ds, xs, ss.collected, ss.ownedPacks)
    }

    function Ns(ss, ds) {
      return Object.entries(ds).some((ds => {
        let [xs, fs] = ds;
        return qs(ss, xs, fs)
      }))
    }

    function Ks(ss) {
      let {
        locked: ds,
        children: xs
      } = ss;
      return ds ? (0, rs.jsx)(ws, {
        children: xs
      }) : xs
    }

    function ws(ss) {
      var ds;
      let {
        children: xs
      } = ss;
      const {
        t: fs
      } = (0, Ys.I)(), {
        userContext: Bs
      } = (0, Xs.d)(), Es = null !== (ds = Bs.dailyDrop) && void 0 !== ds && ds.hidden ? fs("dailyDrop:lockedFromHidden") : fs("dailyDrop:lockedFrom");
      return (0, rs.jsx)(Gs.e, {
        tooltipInner: (0, rs.jsx)(rs.Fragment, {
          children: Es
        }),
        children: xs
      })
    }
  },
  36785: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(2367),
      Bs = xs(1831);
    const Gs = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, ds) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [fs, Bs] of ds) this.pending.set(fs, Bs);
        if (null !== this.timer) return;
        const xs = this.lastSentAt + 1100 - Date.now();
        xs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), xs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const ds = Array.from(this.pending, (ss => {
          let [ds, xs] = ss;
          return {
            pj: ds,
            uj: xs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Bs.b.updateCosmetics(ss, ds).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Ys(ss, ds) {
      for (const [xs, fs] of ds) ss.setPlayerCosmetics(xs, fs);
      if (null === fs.gameBridge.latest("connectedGame").websocketUrl) Gs.save(ss, ds);
      else
        for (const [xs, Bs] of ds) fs.gameBridge.send("updateMyCosmetic", {
          pj: xs,
          uj: Bs
        })
    }
  },
  36793: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks,
      e: () => Ls,
      h: () => qs,
      j: () => is,
      k: () => Es,
      l: () => Ns,
      o: () => Vs,
      r: () => ws
    });
    var fs = xs(3491),
      Bs = xs(1886),
      Gs = xs(3499),
      Ys = xs(1890),
      Xs = xs(36802),
      rs = xs(776);

    function Es(ss, ds, xs) {
      return !(0, fs.w)(ss, ds) && !(0, fs.J)(ss, ds, xs)
    }

    function qs(ss, ds, xs, fs) {
      return Object.entries(ss).filter((ss => {
        let [Bs, Gs] = ss;
        return ds[Bs] !== Gs && !Es(Bs, Gs, xs) && !fs(Bs, Gs)
      }))
    }

    function Ns(ss, ds) {
      return !(0, fs.F)(ss, ds)
    }

    function Ks(ss) {
      return Object.entries(ss).filter((ss => {
        let [ds, xs] = ss;
        return !(0, fs.w)(ds, xs)
      }))
    }

    function ws(ss, ds) {
      return Ns(ss, ds) && Ks(ss).some((ss => {
        let [xs, Bs] = ss;
        return (0, fs.J)(xs, Bs, ds)
      }))
    }

    function Ls(ss) {
      return Bs.h.find((ds => (0, Bs.d)(ds) === ss))
    }

    function Vs(ss, ds) {
      return Bs.m.includes(ss) && null === (0, fs.n)(ss, ds)
    }

    function Fs(ss, ds, xs) {
      var Bs;
      if (!Es(ss, ds, xs)) return null;
      const Ys = (0, Gs.l)(ss, ds).cosmeticPack;
      return Vs(Ys, xs) ? Ys : null !== (Bs = (0, fs.f)(ss, ds).find((ss => Vs(ss, xs)))) && void 0 !== Bs ? Bs : null
    }

    function is(ss, ds, xs) {
      const Gs = function(ss, ds) {
          for (const [Bs, Gs] of Object.entries(Ys.d)) {
            var xs;
            if (!(0, Xs.g)(Gs.cosmetics, ss) || !Ns(Gs.cosmetics, ds)) continue;
            const Ys = null !== (xs = Ls(Bs)) && void 0 !== xs ? xs : Gs.cosmeticPack;
            if (Object.entries(Gs.cosmetics).every((ss => {
                let [xs, Bs] = ss;
                return !Es(xs, Bs, ds) || (0, fs.b)(Ys, xs, Bs)
              })) && Vs(Ys, ds)) return Ys
          }
          return null
        }(ds, xs),
        qs = null === Gs ? [] : [{
          kind: "characters",
          pack: Gs
        }],
        Ks = "characters" === ss ? rs.v : [ss, ...rs.v.filter((ds => ds !== ss))];
      for (const Ys of Ks) {
        const ss = ds[Ys];
        if (void 0 === ss || null !== Gs && (0, fs.b)(Gs, Ys, ss)) continue;
        const Xs = Fs(Ys, ss, xs);
        if (null === Xs) continue;
        const rs = void 0 === (0, Bs.d)(Xs) ? -1 : qs.findIndex((ss => ss.pack === Xs)); - 1 === rs ? qs.push({
          kind: Ys,
          pack: Xs
        }) : qs[rs] = {
          kind: "characters",
          pack: Xs
        }
      }
      return qs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);