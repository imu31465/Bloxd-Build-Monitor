export const id = 259;
export const ids = [259, 615];
export const modules = {
  54079: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      CharacterCustomisationUI: () => yQ
    });
    var Ts = fs(53),
      ws = fs(3081),
      Ds = fs(4999),
      Ks = fs(4974),
      ls = fs(1183),
      Fs = fs(1192),
      vs = fs(1165),
      Us = fs.n(vs),
      Hs = fs(1319),
      as = fs(629),
      Bs = fs(622),
      Os = fs(1260),
      As = fs(3174),
      Ms = fs(1721),
      ys = fs(3734),
      es = fs(38685),
      ns = fs(3178),
      Ns = fs(4503),
      cs = fs(2192),
      Gs = fs(1602),
      Cs = fs(3211),
      ks = fs(3108),
      hs = fs(20),
      Zs = fs(3788),
      Ls = fs(1653),
      ds = fs(2075);
    class ts {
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ss.map(((ss, fs) => {
          var Ts, ws;
          return null !== (Ts = null !== (ws = this.slots.get(fs)) && void 0 !== ws ? ws : Qs.get(fs)) && void 0 !== Ts ? Ts : ss
        }))
      }
    }
    class rs extends Zs.e {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ts;
        super("saved outfits", (async Qs => {
          const fs = ss.isFor(Qs.whamm),
            Ts = new Map(ss.slots),
            ws = await Ls.c.getSavedOutfits(Qs);
          return fs ? ss.overlay(ws, Ts) : ws
        })), this.unsaved = ss, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ss, Qs) {
        var fs, Ts;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ss)) || this.unsaved.before.set(ss, null !== (fs = null === (Ts = this.getState().data) || void 0 === Ts ? void 0 : Ts[ss]) && void 0 !== fs ? fs : {});
        this.unsaved.slots.set(ss, Qs), this.update((fs => fs.map(((fs, Ts) => Ts === ss ? Qs : fs)))), this.sending || this.sendUnsaved()
      }
      clear(ss) {
        this.save(ss, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ss = !1;
        for (; this.unsaved.slots.size > 0;) {
          const fs = new Map(this.unsaved.slots);
          let Ts = this.getState().accountId;
          try {
            const ss = await Fs.userContextManager.getCurrentUserContext();
            if (Ts = ss.whamm, this.unsaved.moveTo(ss.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Qs,
              data: ws
            } = this.getState();
            let Ds = ws;
            Qs === ss.whamm && null !== Ds || (Ds = this.unsaved.overlay(await Ls.c.getSavedOutfits(ss)), this.refresh()), await Ls.c.setSavedOutfits(ss, Ds), this.unsaved.isFor(ss.whamm) && Ds.forEach(((ss, Qs) => {
              const Ts = this.unsaved.slots.get(Qs);
              void 0 === Ts || Ts === fs.get(Qs) ? this.unsaved.before.delete(Qs) : this.unsaved.before.set(Qs, ss)
            }))
          } catch (Qs) {
            if (console.error("Failed to save outfits", Qs), this.getState().accountId === Ts && [...this.unsaved.slots].every((ss => {
                let [Qs, Ts] = ss;
                return fs.get(Qs) === Ts
              }))) {
              const Qs = [...fs.values()].every(es.k);
              ds.g.showMessage({
                translationKey: Qs ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Ts = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ss => ss.map(((ss, Qs) => {
                var fs;
                return null !== (fs = Ts.get(Qs)) && void 0 !== fs ? fs : ss
              })))), ss = !0
            }
          }
          for (const [ss, Qs] of fs) this.unsaved.slots.get(ss) === Qs && this.unsaved.slots.delete(ss)
        }
        this.sending = !1, ss && this.refresh()
      }
    }
    const us = new rs;
    var Is = fs(54087),
      ps = fs(1713),
      xs = fs(3165),
      qs = fs(4296),
      ms = fs(4498),
      is = fs(3115),
      Vs = fs(1500);
    fs(35793), fs(4511);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    fs(5237);
    var Es = fs(3089),
      zs = fs(4522),
      Ys = fs(4524),
      gs = fs(1531),
      bs = fs(3405),
      Ws = fs(1521),
      Xs = fs(1357);

    function Rs(ss) {
      let {
        wornOutfit: Qs,
        onApply: fs,
        onOverwrite: ws,
        onDelete: Ds
      } = ss;
      const {
        t: Ks
      } = (0, Os.D)(), {
        accountId: Fs,
        data: vs
      } = (0, Zs.j)(us, !1), {
        userContext: Hs
      } = (0, ls.e)();

      function as(ss) {
        var fs;
        return (0, es.e)(null !== (fs = us.getState().data) && void 0 !== fs ? fs : [], Qs, ss) ? (ds.g.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (us.save(ss, Qs), !0)
      }
      return (0, Ts.useEffect)((() => {
        us.ensureLoaded()
      }), []), null === vs || Fs !== Hs.whamm ? null : (0, Xs.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, Xs.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, Xs.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: Ks("homePage:myOutfits")
          })
        }), (0, Xs.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: vs.map(((ss, Ts) => {
            const ls = (0, es.k)(ss);
            return (0, Xs.jsxs)("div", {
              className: Us()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !ls
              }),
              children: [(0, Xs.jsxs)("div", {
                ...(0, Gs.X)(),
                role: ls ? "button" : "link",
                "data-pad-focusable": !0,
                className: Us()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: ls,
                  CharacterPresetCardActive: !ls && (0, es.i)(ss, Qs)
                }),
                onClick: () => {
                  ls ? as(Ts) : fs(ss)
                },
                children: [ls && (0, Xs.jsxs)(Xs.Fragment, {
                  children: [(0, Xs.jsx)(Vs.e, {
                    name: "plus"
                  }), Ks("homePage:saveOutfit")]
                }), !ls && (0, Xs.jsxs)(Xs.Fragment, {
                  children: [(0, Xs.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Xs.jsx)(bs.c, {
                      cosmetics: ss
                    })
                  }), (0, Xs.jsx)(Gs.P, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, es.i)(Qs, ss) || as(Ts) && ws(Ts, ss)
                    },
                    children: Ks("general:save")
                  })]
                })]
              }), !ls && (0, Xs.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Ks("general:delete"),
                title: Ks("general:delete"),
                onClick: () => {
                  !async function(ss, Qs) {
                    const fs = await Ws.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: Ts,
                        data: ws
                      } = us.getState();
                    !0 === fs && Ts === Fs && null !== ws && (0, es.j)(ws[ss], Qs) && (us.clear(ss), Ds(ss))
                  }(Ts, ss)
                },
                children: (0, Xs.jsx)(Vs.e, {
                  name: "trash-can"
                })
              })]
            }, Ts)
          }))
        })]
      })
    }
    var Ps = fs(351),
      os = fs(1524);

    function Ss() {
      (0, Cs.k)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function sQ(ss) {
      let {
        IQ: Qs,
        pQ: fs,
        missingRanks: Ts,
        playerRanks: ws,
        canBuy: Ds,
        closePopup: Ks
      } = ss;
      const {
        t: ls
      } = (0, Os.D)(), Fs = (0, ks.v)(Date.now()), vs = Bs.p.find((ss => ws.includes(ss.rank))), Us = ls((void 0 === vs ? Fs : (0, ks.q)(vs.id)).nameKey), {
        title: Hs,
        subtitle: As,
        textOpts: Ms,
        soldRankUnlocks: ys
      } = function(ss, Qs, fs, Ts) {
        const ws = ss.find((ss => !(0, Bs.h)(Bs.p, ss)));
        if (void 0 === ws) return {
          title: fs.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === ws) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Ts
            }
          },
          soldRankUnlocks: !1
        };
        const Ds = {
          rank: as.g[ws].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Qs.some(as.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Ds,
            subtitle: {
              ...Ds,
              tierRank: Ts
            }
          },
          soldRankUnlocks: !1
        }
      }(Ts, ws, Fs, Us), es = Ds && ys;
      return (0, Xs.jsx)(os.h, {
        className: "RankLockedCosmeticPopup",
        title: Hs,
        subtitle: As,
        textOpts: Ms,
        confirm: es ? {
          text: "general:getItNow",
          onClick: () => {
            Ks(), Ss()
          }
        } : {
          text: "general:ok",
          onClick: Ks
        },
        cancel: es ? {
          text: "general:cancel",
          onClick: Ks
        } : void 0,
        children: (0, Xs.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Xs.jsx)(Ys.b, {
            IQ: Qs,
            pQ: fs
          })
        })
      })
    }
    var QQ = fs(38410);

    function fQ(ss, Qs, fs) {
      return !(0, xs.q)(ss, Qs) && !(0, xs.C)(ss, Qs, fs)
    }

    function TQ(ss, Qs) {
      return !(0, xs.y)(ss, Qs)
    }

    function wQ(ss) {
      return ps.n.find((Qs => (0, ps.f)(Qs) === ss))
    }

    function DQ(ss, Qs, fs) {
      var Ts;
      if (!fQ(ss, Qs, fs)) return null;
      const ws = (0, As.p)(ss, Qs).cosmeticPack;
      return ps.v.includes(ws) ? ws : null !== (Ts = (0, xs.e)(ss, Qs).find((ss => ps.v.includes(ss)))) && void 0 !== Ts ? Ts : null
    }

    function KQ(ss, Qs, fs) {
      const Ts = function(ss, Qs) {
          for (const [Ts, ws] of Object.entries(Ms.e)) {
            var fs;
            if (!(0, es.i)(ws.cosmetics, ss) || !TQ(ws.cosmetics, Qs)) continue;
            const Ds = null !== (fs = wQ(Ts)) && void 0 !== fs ? fs : ws.cosmeticPack;
            if (Object.entries(ws.cosmetics).every((ss => {
                let [fs, Ts] = ss;
                return !fQ(fs, Ts, Qs) || (0, xs.d)(Ds, fs, Ts)
              })) && ps.v.includes(Ds)) return Ds
          }
          return null
        }(Qs, fs),
        ws = null === Ts ? [] : [{
          kind: "characters",
          pack: Ts
        }],
        Ds = "characters" === ss ? Hs.u : [ss, ...Hs.u.filter((Qs => Qs !== ss))];
      for (const Ks of Ds) {
        const ss = Qs[Ks];
        if (void 0 === ss || null !== Ts && (0, xs.d)(Ts, Ks, ss)) continue;
        const Ds = DQ(Ks, ss, fs);
        if (null === Ds) continue;
        const ls = void 0 === (0, ps.f)(Ds) ? -1 : ws.findIndex((ss => ss.pack === Ds)); - 1 === ls ? ws.push({
          kind: Ks,
          pack: Ds
        }) : ws[ls] = {
          kind: "characters",
          pack: Ds
        }
      }
      return ws
    }
    var lQ = fs(3276);
    const FQ = {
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

    function vQ(ss) {
      let {
        gets: Qs
      } = ss;
      const {
        t: fs
      } = (0, Os.D)();
      return (0, Xs.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: Qs.map((ss => {
          let {
            kind: Qs,
            pack: Ts
          } = ss;
          return (0, Xs.jsxs)(Gs.o, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, qs.i)(Ts, "triedOnGet")
            },
            children: [(0, Xs.jsx)(Vs.e, {
              name: "store"
            }), "characters" === Qs ? fs("homePage:getPack", {
              name: (0, lQ.h)(Ts)
            }) : fs(FQ[Qs])]
          }, Qs + Ts)
        }))
      })
    }
    var UQ = fs(3720),
      HQ = fs(3728);

    function aQ(ss, Qs, fs) {
      return null !== ss && !(0, UQ.g)(HQ.d, Qs, fs, ss.collected, ss.ownedPacks)
    }

    function BQ(ss) {
      let {
        locked: Qs,
        children: fs
      } = ss;
      return Qs ? (0, Xs.jsx)(OQ, {
        children: fs
      }) : fs
    }

    function OQ(ss) {
      var Qs;
      let {
        children: fs
      } = ss;
      const {
        t: Ts
      } = (0, Os.D)(), {
        userContext: ws
      } = (0, ls.e)(), Ds = null !== (Qs = ws.dailyDrop) && void 0 !== Qs && Qs.hidden ? Ts("dailyDrop:lockedFromHidden") : Ts("dailyDrop:lockedFrom");
      return (0, Xs.jsx)(gs.h, {
        tooltipInner: (0, Xs.jsx)(Xs.Fragment, {
          children: Ds
        }),
        children: fs
      })
    }

    function AQ(ss) {
      let {
        pack: Qs,
        ownedPacks: fs,
        showStoreLink: Ts = !1,
        children: ws
      } = ss;
      const {
        t: Ds
      } = (0, Os.D)(), Ks = ps.b[Qs].purchasable && !fs.includes(Qs) && ps.v.includes(Qs), ls = qs.l[Qs];
      return (0, Xs.jsxs)("div", {
        className: Us()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: Ks
        }),
        children: [ls && (0, Xs.jsx)(ls, {}), (0, Xs.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, Xs.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, lQ.h)(Qs)
          }), (Ks || Ts) && (0, Xs.jsxs)(Gs.E, {
            onClick: () => {
              Ks ? (0, qs.i)(Qs) : (0, Cs.k)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, Xs.jsx)(Vs.e, {
              name: "store"
            }), " ", Ds("general:viewInShop")]
          })]
        }), Ks && "bee" === Qs && (0, Xs.jsx)(qs.d, {}), ws]
      })
    }

    function MQ(ss) {
      let {
        equippedEmoteIds: Qs,
        ownedPacks: fs,
        canBuy: Ts,
        onUpdateLoadout: ws,
        onEmoteSelected: Ds,
        onEquipPreviewSkin: Ks
      } = ss;
      const {
        t: ls
      } = (0, Os.D)(), Fs = new Set(Qs), vs = new Map, as = Object.keys(As.i.emote).sort(((ss, Qs) => {
        var fs, Ts, ws, Ds;
        return (null !== (fs = null === (Ts = (0, As.p)("emote", ss)) || void 0 === Ts ? void 0 : Ts.clientIdx) && void 0 !== fs ? fs : 0) - (null !== (ws = null === (Ds = (0, As.p)("emote", Qs)) || void 0 === Ds ? void 0 : Ds.clientIdx) && void 0 !== ws ? ws : 0)
      })).filter((ss => {
        const Qs = (0, As.s)("emote", ss),
          ws = (0, xs.C)("emote", ss, fs);
        return !(Qs.purchasable && !ws && !Ts) && (Qs.clientSelectable || ws)
      }));
      for (const Us of as) {
        const ss = (0, As.p)("emote", Us).cosmeticPack;
        vs.has(ss) || vs.set(ss, []), vs.get(ss).push(Us)
      }
      const Bs = Array.from(vs.keys());
      return (0, Xs.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, Xs.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Xs.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: ls("emotes:equippedCount", {
              count: Qs.length,
              max: Hs.n
            })
          }), (0, Xs.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: ls("emotes:loadoutHint")
          })]
        }), Bs.map((ss => {
          const Ts = vs.get(ss);
          return (0, Xs.jsx)(AQ, {
            pack: ss,
            ownedPacks: fs,
            children: (0, Xs.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: Ts.map((ss => {
                var Ts;
                const Ks = Qs.indexOf(ss),
                  vs = -1 !== Ks,
                  as = Qs.length >= Hs.n,
                  Bs = fQ("emote", ss, fs),
                  Os = Bs || !vs && as,
                  As = (0, ns.g)(ss);
                return (0, Xs.jsxs)("div", {
                  className: Us()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: vs
                  }),
                  onClick: () => {
                    Ds(ss)
                  },
                  children: [(0, Xs.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, Xs.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,zs.g)("emote",ss)})`
                      },
                      "aria-hidden": !0
                    }), (0, Xs.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (Ts = null === As || void 0 === As ? void 0 : As.displayName) && void 0 !== Ts ? Ts : ss
                    })]
                  }), (0, Xs.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [vs && (0, Xs.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: Ks + 1
                    }), Bs && (0, Xs.jsx)(Vs.e, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, Xs.jsx)(gs.h, {
                      tooltipInner: (0, Xs.jsx)(Xs.Fragment, {
                        children: ls(vs ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, Xs.jsx)("div", {
                        className: Us()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: Os,
                          EmoteCustomPartToggleEquipped: vs
                        }),
                        onClick: fs => {
                          fs.stopPropagation(), Os || function(ss) {
                            Fs.has(ss) ? ws(Qs.filter((Qs => Qs !== ss))) : Qs.length >= Hs.n || ws([...Qs, ss])
                          }(ss)
                        },
                        children: (0, Xs.jsx)(Vs.e, {
                          name: vs ? "minus" : "plus",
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
    const yQ = (0, Ts.memo)((function(ss) {
      var Qs, fs;
      let {
        selectedTab: vs
      } = ss;
      const ns = "characters" === vs ? "skin" : vs,
        {
          t: Cs
        } = (0, Os.D)(),
        {
          userContext: Zs,
          isUserContextUpdating: Ls
        } = (0, ls.e)(),
        ds = (0, ws.b)(),
        {
          gameState: ts
        } = (0, hs.o)(["gameState"]),
        [rs, qs] = (0, Ts.useState)({}),
        zs = (0, Ts.useRef)(rs);
      zs.current = rs;
      const [gs, bs] = (0, Ts.useState)({}), [os, DQ] = (0, Ts.useState)(null), {
        previewEmote: lQ,
        triggerEmote: FQ
      } = (0, Ns.d)(), UQ = (0, Ts.useRef)(Hs.u.reduce(((ss, Qs) => (ss[Qs] = (0, ys.e)(Qs), ss)), {})), HQ = (0, Ts.useRef)(!1), OQ = (0, Ts.useRef)(null), yQ = (0, Ts.useRef)(lQ);
      yQ.current = lQ;
      const eQ = (0, Ts.useRef)(null),
        nQ = (0, Ts.useRef)(null);

      function NQ() {
        null !== eQ.current && (clearTimeout(eQ.current), eQ.current = null);
        const ss = nQ.current;
        null !== ss && (nQ.current = null, (0, QQ.e)(Zs, [
          ["emote", ss]
        ]))
      }

      function cQ(ss, Qs, fs) {
        var Ts, ws, Ds;
        UQ.current = {
          ...UQ.current,
          [ss]: Qs
        }, ds(), fs && ((0, QQ.e)(Zs, [
          [ss, Qs]
        ]), DQ(null));
        const Ks = (0, As.p)(ss, Qs);
        if (null !== Ks && void 0 !== Ks && Ks.colourGroup && null !== (Ts = ps.b[Ks.cosmeticPack].colourGroups) && void 0 !== Ts && null !== (ws = Ts[Ks.colourGroup]) && void 0 !== ws && ws.showSwatchSelector) {
          const fs = (0, As.m)(Qs);
          fs && bs((Qs => ({
            ...Qs,
            [`${Ks.cosmeticPack}_${ss}_${Ks.colourGroup}`]: parseInt(fs[1])
          })))
        }
        null !== (Ds = OQ.current) && void 0 !== Ds && Ds.isReady() && OQ.current.updateCosmetic(ss, Qs)
      }

      function GQ(ss) {
        qs((Qs => {
          const fs = {
            ...Qs
          };
          return delete fs[ss], fs
        }))
      }

      function jQ(ss, Qs) {
        let {
          undoable: fs
        } = Qs;
        Object.keys(rs).length > 0 && qs({});
        const Ts = function(ss, Qs, fs, Ts) {
          return Object.entries(ss).filter((ss => {
            let [ws, Ds] = ss;
            return Qs[ws] !== Ds && !fQ(ws, Ds, fs) && !Ts(ws, Ds)
          }))
        }(ss, UQ.current, CQ, ((ss, Qs) => aQ(kQ, ss, Qs)));
        fs ? Ts.length > 0 && DQ({
          kind: "worn",
          outfit: (0, es.n)(UQ.current)
        }) : DQ(null);
        for (const [ws, Ds] of Ts) cQ(ws, Ds, !1);
        Ts.length > 0 && (0, QQ.e)(Zs, Ts)
      }(0, cs.b)("cosmeticsUpdated", (ss => {
        let Qs = !1;
        for (const {
            local: fs,
            IQ: Ts,
            pQ: ws
          }
          of ss) {
          if (!fs) return;
          Qs = !0, HQ.current || cQ(Ts, ws, !1), ds()
        }
        Qs && (HQ.current = !0)
      })), (0, Ts.useEffect)((() => {
        if (!Ls) {
          for (const [ss, Qs] of Object.entries(Zs.getPlayerCosmetics())) cQ(ss, Qs, !1);
          ds()
        }
      }), [Ls]), (0, Ts.useEffect)((() => () => {
        NQ()
      }), []);
      const CQ = Zs.getOwnedCosmeticPacks(),
        kQ = function(ss, Qs) {
          return null === ss ? null : {
            collected: new Set(ss.collected),
            ownedPacks: Qs
          }
        }(Zs.dailyDrop, CQ),
        hQ = (0, Es.usePurchasesAllowed)(),
        ZQ = Zs.getPlayerRanks(),
        LQ = Zs === Fs.NULL_USER_CONTEXT ? "" : Zs.getPlayerName(),
        dQ = null !== (Qs = null !== (fs = rs.nameColour) && void 0 !== fs ? fs : Zs.getPlayerCosmetics().nameColour) && void 0 !== Qs ? Qs : as.b,
        tQ = (0, Ts.useMemo)((() => ({
          name: LQ,
          ranks: ZQ,
          nameColour: dQ
        })), [LQ, ZQ, dQ]),
        JQ = Object.keys(As.i[ns]).filter((ss => {
          const Qs = (0, As.s)(ns, ss),
            fs = (0, xs.C)(ns, ss, CQ);
          return !(Qs.purchasable && !fs && !hQ) && (Qs.clientSelectable || fs)
        })).sort(((ss, Qs) => {
          var fs, Ts, ws, Ds;
          return (null !== (fs = null === (Ts = (0, As.p)(ns, ss)) || void 0 === Ts ? void 0 : Ts.clientIdx) && void 0 !== fs ? fs : 0) - (null !== (ws = null === (Ds = (0, As.p)(ns, Qs)) || void 0 === Ds ? void 0 : Ds.clientIdx) && void 0 !== ws ? ws : 0)
        })),
        rQ = new Map;
      for (const Ts of JQ) {
        var uQ;
        const ss = null === (uQ = (0, As.p)(ns, Ts)) || void 0 === uQ ? void 0 : uQ.cosmeticPack;
        rQ.has(ss) || rQ.set(ss, []), rQ.get(ss).push(Ts)
      }
      const IQ = function(ss, Qs) {
          const fs = new Set,
            Ts = new Set;
          for (const [ws, Ds] of Object.entries(As.i[ss])) {
            if (void 0 === Ds.colourGroup) continue;
            const Ks = `${Ds.cosmeticPack}_${Ds.colourGroup}`;
            (fQ(ss, ws, Qs) ? Ts : fs).add(Ks)
          }
          return new Set([...fs].filter((ss => Ts.has(ss))))
        }(ns, CQ),
        pQ = new Map;
      for (const [Ts, ws] of rQ) {
        const ss = [],
          Qs = new Map;
        for (const Ts of ws) {
          var xQ, qQ;
          const fs = null !== (xQ = null === (qQ = (0, As.p)(ns, Ts)) || void 0 === qQ ? void 0 : qQ.colourGroup) && void 0 !== xQ ? xQ : null;
          Qs.has(fs) || (Qs.set(fs, []), ss.push(fs)), Qs.get(fs).push(Ts)
        }
        const fs = ss.map((ss => {
          var fs;
          const ws = Qs.get(ss),
            Ds = ss ? null === (fs = ps.b[Ts].colourGroups) || void 0 === fs ? void 0 : fs[ss] : void 0,
            Ks = !0 === (null === Ds || void 0 === Ds ? void 0 : Ds.showSwatchSelector) && !IQ.has(`${Ts}_${ss}`);
          if (Ks && Ds) {
            var ls;
            const Qs = null !== (ls = gs[`${Ts}_${ns}_${ss}`]) && void 0 !== ls ? ls : (0, ps.i)(Ds.colours);
            return {
              groupName: ss,
              showSwatch: Ks,
              cosmetics: ws.filter((ss => {
                const fs = (0, As.m)(ss);
                return !fs || Qs.toString() === fs[1].toString()
              }))
            }
          }
          return {
            groupName: ss,
            cosmetics: ws,
            showSwatch: Ks
          }
        }));
        pQ.set(Ts, fs)
      }
      const mQ = Array.from(rQ.keys()),
        iQ = new Map;
      for (const [Ts, ws] of Object.entries(Ms.e)) {
        const ss = ps.b[ws.cosmeticPack],
          Qs = (0, xs.y)(ws.cosmetics, CQ),
          fs = void 0 !== wQ(Ts);
        (ss.clientSelectable || fs || Qs) && ((!ss.purchasable || Qs || hQ) && (iQ.has(ws.cosmeticPack) || iQ.set(ws.cosmeticPack, []), iQ.get(ws.cosmeticPack).push([Ts, ws])))
      }
      const VQ = Array.from(iQ.keys()),
        EQ = hQ ? KQ(vs, rs, CQ) : [],
        [zQ, YQ] = (0, Ts.useState)(!1);
      return !zQ && (EQ.length > 0 || null !== os) && YQ(!0), (0, Xs.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === ns || "nameColour" === ns) && !(0, Bs.b)(ZQ) && (0, Xs.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, Xs.jsx)(Vs.e, {
            name: "bolt"
          }), Cs((0, ks.v)(Date.now()).unlockWithKey), hQ && (0, Xs.jsx)(Gs.o, {
            onClick: () => {
              Ss()
            },
            children: Cs("general:getItNow")
          })]
        }), (0, Xs.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === vs && (0, Xs.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, Xs.jsx)(Rs, {
              wornOutfit: (0, es.n)(UQ.current),
              onApply: ss => {
                jQ(ss, {
                  undoable: !0
                })
              },
              onOverwrite: (ss, Qs) => {
                DQ({
                  kind: "slot",
                  slot: ss,
                  outfit: Qs
                })
              },
              onDelete: ss => {
                DQ((Qs => "slot" === (null === Qs || void 0 === Qs ? void 0 : Qs.kind) && Qs.slot === ss ? null : Qs))
              }
            }), VQ.map((ss => {
              const Qs = iQ.get(ss);
              return (0, Xs.jsx)(AQ, {
                pack: ss,
                ownedPacks: CQ,
                showStoreLink: !ps.r.includes(ss) && Qs.some((ss => {
                  let [, {
                    cosmetics: Qs
                  }] = ss;
                  return TQ(Qs, CQ)
                })),
                children: (0, Xs.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: Qs.map((ss => {
                    let [Qs, {
                      cosmetics: fs
                    }] = ss;
                    const Ts = TQ(fs, CQ),
                      ws = !Ts && function(ss, Qs) {
                        return Object.entries(Qs).some((Qs => {
                          let [fs, Ts] = Qs;
                          return aQ(ss, fs, Ts)
                        }))
                      }(kQ, fs),
                      Ds = Ts || ws,
                      Ks = (0, es.i)(fs, rs),
                      ls = !Ks && (0, es.i)(fs, UQ.current);
                    return (0, Xs.jsx)(BQ, {
                      locked: ws,
                      children: (0, Xs.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: Us()("CharacterPresetCard", {
                          CharacterPresetCardActive: ls,
                          CharacterPresetCardTryingOn: Ks
                        }),
                        onClick: () => {
                          Ds ? function(ss) {
                            (0, es.i)(ss, rs) ? qs({}): qs({
                              ...ss
                            })
                          }(fs) : jQ(fs, {
                            undoable: !0
                          })
                        },
                        children: [(0, Xs.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,is.g)(Qs)})`
                          }
                        }), Ds && (0, Xs.jsx)(Vs.e, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, Qs)
                  }))
                })
              }, ss)
            }))]
          }), "emote" === vs && (0, Xs.jsx)(MQ, {
            equippedEmoteIds: (0, ys.j)(UQ.current.emote),
            ownedPacks: CQ,
            canBuy: hQ,
            onUpdateLoadout: ss => {
              const Qs = (0, ys.m)(ss);
              var fs;
              UQ.current = {
                ...UQ.current,
                emote: Qs
              }, Zs.setPlayerCosmetics("emote", Qs), ds(), fs = Qs, nQ.current = fs, null !== eQ.current && clearTimeout(eQ.current), eQ.current = setTimeout(NQ, 350)
            },
            onEmoteSelected: FQ,
            onEquipPreviewSkin: () => {
              ! function(ss, Qs) {
                for (const fs of Hs.u)(0, Ms.h)(fs) && ss(fs, "skin" === fs ? "skin_preview" : `${fs}_none`, !1);
                Qs()
              }(cQ, ds)
            }
          }), "characters" !== vs && "emote" !== vs && (0, Xs.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, mQ.map((ss => {
              const Qs = pQ.get(ss);
              return (0, Xs.jsx)(AQ, {
                pack: ss,
                ownedPacks: CQ,
                children: Qs.map((Qs => {
                  var fs;
                  let {
                    groupName: Ts,
                    cosmetics: ws,
                    showSwatch: Ds
                  } = Qs;
                  const Ks = Ts ? null === (fs = ps.b[ss].colourGroups) || void 0 === fs ? void 0 : fs[Ts] : void 0,
                    ls = `${ss}_${ns}_${Ts}`;
                  return (0, Xs.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [Ds && Ks && (0, Xs.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...Ks.colours.map(((ss, Qs) => ({
                        color: ss,
                        index: Qs
                      })))].sort(((ss, Qs) => ss.color.order - Qs.color.order)).map((Qs => {
                        var fs;
                        let {
                          color: ws,
                          index: Ds
                        } = Qs;
                        return (0, Xs.jsx)("div", {
                          className: Us()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (fs = gs[ls]) && void 0 !== fs ? fs : (0, ps.i)(Ks.colours)) === Ds
                          }),
                          style: {
                            backgroundColor: `rgb(${ws.rbg.join(",")})`
                          },
                          onClick: () => {
                            var Qs;
                            bs((ss => ({
                              ...ss,
                              [ls]: Ds
                            })));
                            const fs = rs[ns],
                              ws = fs ? (0, As.p)(ns, fs) : null,
                              Ks = (null === ws || void 0 === ws ? void 0 : ws.cosmeticPack) === ss,
                              Fs = Ks ? fs : UQ.current[ns],
                              vs = Ks ? ws : (0, As.p)(ns, Fs);
                            if ((null === vs || void 0 === vs ? void 0 : vs.cosmeticPack) !== ss) return;
                            if ((null !== (Qs = null === vs || void 0 === vs ? void 0 : vs.colourGroup) && void 0 !== Qs ? Qs : null) !== Ts) return;
                            const Us = (0, As.m)(Fs);
                            if (Us) {
                              const ss = `${ns}_${Us[0]}_${Ds}`;
                              fQ(ns, ss, CQ) || aQ(kQ, ns, ss) ? qs((Qs => ({
                                ...Qs,
                                [ns]: ss
                              }))) : (Ks && GQ(ns), cQ(ns, ss, !0))
                            }
                          }
                        }, ws.rbg.join())
                      }))
                    }), ws.map((ss => {
                      const Qs = ss === UQ.current[ns],
                        fs = rs[ns] === ss,
                        Ts = fQ(ns, ss, CQ),
                        ws = !Ts && aQ(kQ, ns, ss),
                        Ds = Ts || ws,
                        Ks = Ds || Qs ? [] : function(ss, Qs, fs) {
                          if ("cape" === ss) {
                            const {
                              needsSuperRankPerks: ss,
                              rank: Ts
                            } = as.f[Qs];
                            return [...ss && !(0, Bs.b)(fs) ? [Bs.q.rank] : [], ...void 0 === Ts || fs.includes(Ts) ? [] : [Ts]]
                          }
                          return "nameColour" !== ss || (0, Ps.$d)(fs, Qs) ? [] : [Bs.q.rank]
                        }(ns, ss, ZQ),
                        ls = 0 === Ks.length;
                      return (0, Xs.jsx)(BQ, {
                        locked: ws,
                        children: (0, Xs.jsxs)("div", {
                          "data-pad-focusable": !0,
                          className: Us()("CharCustomPartWrapper", {
                            SelectedCharCustomPartWrapper: Qs && !fs,
                            TryingOnCharCustomPartWrapper: fs,
                            DisabledCharCustomPartWrapper: !ls,
                            CharCustomPartWrapperProfileEffect: "profileEffect" === ns
                          }),
                          onClick: () => {
                            if (!ls) return Qs = {
                              IQ: ns,
                              pQ: ss,
                              missingRanks: Ks,
                              playerRanks: ZQ,
                              canBuy: hQ
                            }, void Ws.NotificationProvider.showCustomPopup({
                              body: ss => (0, Xs.jsx)(sQ, {
                                ...Qs,
                                closePopup: ss
                              }),
                              disableExitButton: !0
                            });
                            var Qs;
                            if (Ds) qs((Qs => {
                              if (Qs[ns] === ss) {
                                const ss = {
                                  ...Qs
                                };
                                return delete ss[ns], ss
                              }
                              return {
                                ...Qs,
                                [ns]: ss
                              }
                            }));
                            else {
                              var fs;
                              if (rs[ns] && GQ(ns), ss === UQ.current[ns]) return;
                              null !== (fs = OQ.current) && void 0 !== fs && fs.isReady() && cQ(ns, ss, !0)
                            }
                          },
                          children: ["profileEffect" === ns ? (0, Xs.jsx)(ms.c, {
                            profileEffect: ss,
                            name: Zs.getPlayerName(),
                            cosmetics: Zs.getPlayerCosmetics()
                          }) : (0, Xs.jsx)(Ys.b, {
                            IQ: ns,
                            pQ: ss
                          }), Ds && (0, Xs.jsx)(Vs.e, {
                            name: "lock",
                            className: "LockedCosmeticIcon"
                          })]
                        })
                      }, ss)
                    }))]
                  }, null !== Ts && void 0 !== Ts ? Ts : "ungrouped")
                }))
              }, ss)
            }))]
          }), (0, Xs.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, Xs.jsx)(Is.CharacterPreview, {
              ref: OQ,
              forcedCosmetics: rs,
              MK: lQ.id,
              emotePlaySeq: lQ.seq,
              nametag: tQ,
              onReady: () => {
                for (const ss of Hs.u) cQ(ss, UQ.current[ss], !1)
              },
              onDrawn: ss => {
                var Qs, fs;
                const Ts = null === (Qs = OQ.current) || void 0 === Qs || null === (fs = Qs.getDevTools()) || void 0 === fs ? void 0 : fs.canvas(),
                  ws = (ss, Qs) => 0 === Object.keys(zs.current).length && JSON.stringify(Zs.getPlayerCosmetics()) === ss && yQ.current.seq === Qs.seq && null === yQ.current.id,
                  ls = JSON.stringify(Zs.getPlayerCosmetics()),
                  Fs = yQ.current;
                if (!Ds.m || !ss || void 0 === Ts || !ws(ls, Fs)) return;
                const vs = (0, Ks.g)(Zs),
                  Us = OQ.current;
                Us.setNametagShown(!1), (0, Ks.c)(Ts, vs, (() => ws(ls, Fs))).catch((ss => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", ss)
                })).finally((() => {
                  Us.setNametagShown(!0)
                }))
              }
            }), zQ && (0, Xs.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [EQ.length > 0 && (0, Xs.jsx)(vQ, {
                gets: EQ
              }), os && (0, Xs.jsxs)(Gs.h, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === os.kind ? jQ(os.outfit, {
                    undoable: !1
                  }) : (us.save(os.slot, os.outfit), DQ(null))
                },
                children: [(0, Xs.jsx)(Vs.e, {
                  name: "rotate-left"
                }), Cs("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  54087: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      CharacterPreview: () => Bs
    });
    var Ts = fs(53),
      ws = fs(4012),
      Ds = fs(1319),
      Ks = fs(3734),
      ls = fs(35793),
      Fs = fs(5152),
      vs = fs(1357);
    let Us = null;
    const Hs = [],
      as = .6 * Math.PI,
      Bs = (0, Ts.memo)((0, Ts.forwardRef)((function(ss, Qs) {
        let {
          onReady: fs,
          onDrawn: Bs,
          onSetupFailed: Os,
          owner: As = "other",
          framing: Ms = "player",
          forcedCosmetics: ys,
          MK: es,
          emotePlaySeq: ns,
          turntableFromYaw: Ns = null,
          nametag: cs
        } = ss;
        const Gs = (0, Ts.useRef)(null),
          {
            width: Cs,
            height: ks
          } = (0, ws.d)(Gs),
          hs = (0, Ts.useRef)({
            width: Cs,
            height: ks
          });
        hs.current = {
          width: Cs,
          height: ks
        };
        const Zs = (0, Ts.useRef)(null),
          Ls = (0, Ts.useRef)({}),
          ds = (0, Ts.useRef)({}),
          [ts, rs] = (0, Ts.useState)(!1),
          us = (0, Ts.useRef)(fs);
        us.current = fs;
        const Is = (0, Ts.useRef)(Bs);
        Is.current = Bs;
        const ps = (0, Ts.useRef)(Os);
        ps.current = Os;
        const xs = (0, Ts.useRef)(null),
          qs = (0, Ts.useRef)(!1),
          ms = (0, Ts.useRef)(cs);
        ms.current = cs;
        const is = (0, Ts.useRef)(!0),
          Vs = (0, Ts.useRef)(!1),
          Es = (0, Ts.useCallback)((() => {
            const ss = Zs.current;
            if (!ss || !Is.current || qs.current || !Vs.current) return;
            const Qs = {};
            xs.current = Qs, queueMicrotask((() => {
              if (xs.current !== Qs) return;
              const fs = Promise.all(Ds.u.map((Qs => ss.untilDrawn(Qs)))).then((() => !0), (ss => (console.error("Failed to draw the character preview", ss), !1))),
                Ts = new Promise((ss => {
                  setTimeout((() => {
                    ss(!1)
                  }), 1e4)
                }));
              Promise.race([fs, Ts]).then((fs => {
                const Ts = Is.current;
                Zs.current === ss && xs.current === Qs && !qs.current && Ts && (qs.current = !0, Ts(fs))
              }))
            }))
          }), []);
        return (0, Ts.useImperativeHandle)(Qs, (() => {
          const ss = (ss, Qs) => {
            var fs;
            (Ls.current[ss] = Qs, null !== ys && void 0 !== ys && ys[ss]) || (null === (fs = Zs.current) || void 0 === fs || fs.setCosmetic(ss, Qs), Es())
          };
          return {
            updateCosmetic: ss,
            setAllCosmetics(Qs) {
              for (const Ts of Ds.u) {
                var fs;
                ss(Ts, null !== (fs = Qs[Ts]) && void 0 !== fs ? fs : (0, Ks.e)(Ts))
              }
            },
            isReady() {
              var ss, Qs;
              return null !== (ss = null === (Qs = Zs.current) || void 0 === Qs ? void 0 : Qs.isReady()) && void 0 !== ss && ss
            },
            resetCamera() {
              var ss;
              null === (ss = Zs.current) || void 0 === ss || ss.resetCamera()
            },
            setOrbit(ss) {
              var Qs;
              null === (Qs = Zs.current) || void 0 === Qs || Qs.setOrbit(ss)
            },
            turnCamera(ss) {
              var Qs;
              const fs = ls.b[Ms];
              null === (Qs = Zs.current) || void 0 === Qs || Qs.setOrbit({
                ...fs,
                yaw: fs.yaw + ss
              })
            },
            async ensureReadyForCapture(ss) {
              var Qs;
              await (null === (Qs = Zs.current) || void 0 === Qs ? void 0 : Qs.untilDrawn(ss))
            },
            getDevTools() {
              var ss;
              return null !== (ss = Zs.current) && void 0 !== ss && ss.isReady() ? Zs.current.dev : null
            },
            setNametagShown(ss) {
              var Qs, fs;
              is.current = ss, null === (Qs = Zs.current) || void 0 === Qs || Qs.setNametag(ss && null !== (fs = ms.current) && void 0 !== fs ? fs : null)
            }
          }
        }), [ys, Ms, Es]), (0, Ts.useEffect)((() => {
          const ss = Fs.c.register(As);
          let Qs = !0;
          const fs = ss => {
            const fs = Zs.current,
              Ts = ls.f.openCharacter(Gs.current, Ms);
            if (Zs.current = Ts, Us = Ts, fs) {
              fs.close();
              const {
                width: ss,
                height: Qs
              } = hs.current;
              ss > 0 && Qs > 0 && Ts.resize(ss, Qs)
            }
            ds.current = {}, rs(!1), Ts.ready.then((() => {
              if (Qs && Zs.current === Ts)
                if (rs(!0), ss) {
                  Ts.resetCamera();
                  for (const ss of Ds.u) {
                    var fs;
                    Ts.setCosmetic(ss, null !== (fs = Ls.current[ss]) && void 0 !== fs ? fs : (0, Ks.e)(ss))
                  }
                } else us.current()
            })).catch((ss => {
              var fs;
              (console.error("Failed to set up the character preview", ss), Qs && Zs.current === Ts) && (null === (fs = ps.current) || void 0 === fs || fs.call(ps))
            }))
          };
          fs(!1);
          const Ts = {
            reopen: () => {
              fs(!0)
            }
          };
          return Hs.push(Ts), () => {
            Qs = !1, ss();
            const fs = Zs.current;
            Us === fs && (fs.resetCamera(), Us = null), fs.close(), Zs.current = null;
            const ws = Hs.indexOf(Ts);
            if (Hs.splice(ws, 1), ws === Hs.length && ws > 0) {
              const ss = Hs[ws - 1];
              queueMicrotask((() => {
                Hs.at(-1) === ss && null === Us && ls.f.sharesCharacter() && ss.reopen()
              }))
            }
          }
        }), []), (0, Ts.useEffect)((() => {
          Cs <= 0 || ks <= 0 || Zs.current.resize(Cs, ks)
        }), [Cs, ks]), (0, Ts.useEffect)((() => {
          if (!ts) return;
          const ss = ds.current;
          for (const Qs of Ds.u) {
            const fs = null === ys || void 0 === ys ? void 0 : ys[Qs],
              Ts = ss[Qs];
            fs && fs !== Ts ? Zs.current.setCosmetic(Qs, fs) : !fs && Ts && Ls.current[Qs] && Zs.current.setCosmetic(Qs, Ls.current[Qs])
          }
          ds.current = {
            ...ys
          }, Vs.current = !0, Es()
        }), [ys, ts, Es]), (0, Ts.useEffect)((() => {
          ts && Zs.current.playEmote(null !== es && void 0 !== es ? es : null)
        }), [es, ns, ts]), (0, Ts.useEffect)((() => {
          ts && is.current && Zs.current.setNametag(null !== cs && void 0 !== cs ? cs : null)
        }), [cs, ts]), (0, Ts.useEffect)((() => {
          if (!ts || null === Ns) return;
          const ss = Zs.current,
            {
              pitch: Qs,
              radius: fs
            } = ls.b[Ms];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return ss.setOrbit({
            yaw: Ns + as,
            pitch: Qs,
            radius: fs
          }), () => {
            Us === ss && ss.resetCamera()
          };
          const Ts = performance.now();
          let ws = 0;
          const Ds = Ks => {
            Zs.current === ss && (ss.setOrbit({
              yaw: Ns + (Ks - Ts) / 6e3 * 2 * Math.PI,
              pitch: Qs,
              radius: fs
            }), ws = requestAnimationFrame(Ds))
          };
          return ws = requestAnimationFrame(Ds), () => {
            cancelAnimationFrame(ws), Us === ss && ss.resetCamera()
          }
        }), [ts, Ns]), (0, vs.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Gs
        })
      })))
  },
  38410: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(2147),
      ws = fs(1653);
    const Ds = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, Qs) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [Ts, ws] of Qs) this.pending.set(Ts, ws);
        if (null !== this.timer) return;
        const fs = this.lastSentAt + 1100 - Date.now();
        fs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), fs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const Qs = Array.from(this.pending, (ss => {
          let [Qs, fs] = ss;
          return {
            IQ: Qs,
            pQ: fs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ws.c.updateCosmetics(ss, Qs).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Ks(ss, Qs) {
      for (const [fs, Ts] of Qs) ss.setPlayerCosmetics(fs, Ts);
      if (null === Ts.gameBridge.latest("connectedGame").websocketUrl) Ds.save(ss, Qs);
      else
        for (const [fs, ws] of Qs) Ts.gameBridge.send("updateMyCosmetic", {
          IQ: fs,
          pQ: ws
        })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);