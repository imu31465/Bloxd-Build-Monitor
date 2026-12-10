export const id = 263;
export const ids = [263, 658];
export const modules = {
  56991: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      CharacterCustomisationUI: () => lw
    });
    var us = Gs(67),
      ns = Gs(3624),
      cs = Gs(5836),
      Es = Gs(5802),
      Ks = Gs(1311),
      bs = Gs(1315),
      os = Gs(1294),
      Zs = Gs.n(os),
      Us = Gs(743),
      Ps = Gs(674),
      xs = Gs(669),
      qs = Gs(405),
      ks = Gs(1389),
      Qs = Gs(2930),
      Ms = Gs(1860),
      ls = Gs(4176),
      Cs = Gs(6509),
      ms = Gs(4474),
      gs = Gs(2365),
      rs = Gs(1733),
      Ds = Gs(3804),
      ys = Gs(22),
      Fs = Gs(56997),
      zs = Gs(1852),
      Os = Gs(2921),
      Is = Gs(4431),
      es = Gs(2850),
      Bs = Gs(1656);
    Gs(37408), Gs(37396), Gs(4477);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Gs(4635);
    var Hs = Gs(2399),
      Ts = Gs(4502),
      hs = Gs(3841),
      Ss = Gs(4233),
      ts = Gs(1798),
      Rs = Gs(1945);
    class Ws {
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
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ss.map(((ss, Gs) => {
          var us, ns;
          return null !== (us = null !== (ns = this.slots.get(Gs)) && void 0 !== ns ? ns : ws.get(Gs)) && void 0 !== us ? us : ss
        }))
      }
    }
    class Vs extends Ss.c {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Ws;
        super("saved outfits", (async ws => {
          const Gs = ss.isFor(ws.whamm),
            us = new Map(ss.slots),
            ns = await ts.e.getSavedOutfits(ws);
          return Gs ? ss.overlay(ns, us) : ns
        })), this.unsaved = ss, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ss, ws) {
        var Gs, us;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ss)) || this.unsaved.before.set(ss, null !== (Gs = null === (us = this.getState().data) || void 0 === us ? void 0 : us[ss]) && void 0 !== Gs ? Gs : {});
        this.unsaved.slots.set(ss, ws), this.update((Gs => Gs.map(((Gs, us) => us === ss ? ws : Gs)))), this.sending || this.sendUnsaved()
      }
      clear(ss) {
        this.save(ss, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ss = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Gs = new Map(this.unsaved.slots);
          let us = this.getState().accountId;
          try {
            const ss = await bs.userContextManager.getCurrentUserContext();
            if (us = ss.whamm, this.unsaved.moveTo(ss.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: ws,
              data: ns
            } = this.getState();
            let cs = ns;
            ws === ss.whamm && null !== cs || (cs = this.unsaved.overlay(await ts.e.getSavedOutfits(ss)), this.refresh()), await ts.e.setSavedOutfits(ss, cs), this.unsaved.isFor(ss.whamm) && cs.forEach(((ss, ws) => {
              const us = this.unsaved.slots.get(ws);
              void 0 === us || us === Gs.get(ws) ? this.unsaved.before.delete(ws) : this.unsaved.before.set(ws, ss)
            }))
          } catch (ws) {
            if (console.error("Failed to save outfits", ws), this.getState().accountId === us && [...this.unsaved.slots].every((ss => {
                let [ws, us] = ss;
                return Gs.get(ws) === us
              }))) {
              const ws = [...Gs.values()].every(Cs.j);
              Rs.g.showMessage({
                translationKey: ws ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const us = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ss => ss.map(((ss, ws) => {
                var Gs;
                return null !== (Gs = us.get(ws)) && void 0 !== Gs ? Gs : ss
              })))), ss = !0
            }
          }
          for (const [ss, ws] of Gs) this.unsaved.slots.get(ss) === ws && this.unsaved.slots.delete(ss)
        }
        this.sending = !1, ss && this.refresh()
      }
    }
    const Ls = new Vs;
    var ps = Gs(1618),
      vs = Gs(1481);

    function Ys(ss) {
      let {
        wornOutfit: ws,
        onApply: Gs
      } = ss;
      const {
        t: ns
      } = (0, ks.B)(), {
        accountId: cs,
        data: Es
      } = (0, Ss.g)(Ls, !1), {
        userContext: bs
      } = (0, Ks.d)();

      function os(ss) {
        var Gs;
        (0, Cs.b)(null !== (Gs = Ls.getState().data) && void 0 !== Gs ? Gs : [], ws, ss) ? Rs.g.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): Ls.save(ss, ws)
      }
      return (0, us.useEffect)((() => {
        Ls.ensureLoaded()
      }), []), null === Es || cs !== bs.whamm ? null : (0, vs.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, vs.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: ns("homePage:myOutfits")
        }), (0, vs.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Es.map(((ss, us) => {
            const Es = (0, Cs.j)(ss);
            return (0, vs.jsxs)("div", {
              className: Zs()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Es
              }),
              children: [(0, vs.jsxs)("div", {
                ...(0, rs.lb)(),
                role: Es ? "button" : "link",
                "data-pad-focusable": !0,
                className: Zs()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Es,
                  CharacterPresetCardActive: !Es && (0, Cs.e)(ss, ws)
                }),
                onClick: () => {
                  Es ? os(us) : Gs(ss)
                },
                children: [Es && (0, vs.jsxs)(vs.Fragment, {
                  children: [(0, vs.jsx)(Bs.e, {
                    name: "plus"
                  }), ns("homePage:saveOutfit")]
                }), !Es && (0, vs.jsxs)(vs.Fragment, {
                  children: [(0, vs.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, vs.jsx)(hs.e, {
                      cosmetics: ss
                    })
                  }), (0, vs.jsx)(rs.cb, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, Cs.e)(ws, ss) || os(us)
                    },
                    children: ns("general:save")
                  })]
                })]
              }), !Es && (0, vs.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": ns("general:delete"),
                title: ns("general:delete"),
                onClick: () => {
                  !async function(ss, ws) {
                    const Gs = await ps.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: us,
                        data: ns
                      } = Ls.getState();
                    !0 === Gs && us === cs && null !== ns && (0, Cs.i)(ns[ss], ws) && Ls.clear(ss)
                  }(us, ss)
                },
                children: (0, vs.jsx)(Bs.e, {
                  name: "trash-can"
                })
              })]
            }, us)
          }))
        })]
      })
    }
    var as = Gs(418),
      fs = Gs(1622),
      Ns = Gs(2847);

    function Xs() {
      (0, Ns.n)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function As(ss) {
      let {
        au: ws,
        fu: Gs,
        missingRanks: us,
        playerRanks: ns,
        canBuy: cs,
        closePopup: Es
      } = ss;
      const {
        t: Ks
      } = (0, ks.B)(), bs = (0, Ds.l)(Date.now()), os = xs.n.find((ss => ns.includes(ss.rank))), Zs = Ks((void 0 === os ? bs : (0, Ds.j)(os.id)).nameKey), {
        title: Us,
        subtitle: qs,
        textOpts: Qs,
        soldRankUnlocks: Ms
      } = function(ss, ws, Gs, us) {
        const ns = ss.find((ss => !(0, xs.i)(xs.n, ss)));
        if (void 0 === ns) return {
          title: Gs.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === ns) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: us
            }
          },
          soldRankUnlocks: !1
        };
        const cs = {
          rank: Ps.i[ns].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: ws.some(Ps.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: cs,
            subtitle: {
              ...cs,
              tierRank: us
            }
          },
          soldRankUnlocks: !1
        }
      }(us, ns, bs, Zs), ls = cs && Ms;
      return (0, vs.jsx)(fs.g, {
        className: "RankLockedCosmeticPopup",
        title: Us,
        subtitle: qs,
        textOpts: Qs,
        confirm: ls ? {
          text: "general:getItNow",
          onClick: () => {
            Es(), Xs()
          }
        } : {
          text: "general:ok",
          onClick: Es
        },
        cancel: ls ? {
          text: "general:cancel",
          onClick: Es
        } : void 0,
        children: (0, vs.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, vs.jsx)(Ts.c, {
            au: ws,
            fu: Gs
          })
        })
      })
    }
    var ds = Gs(37444),
      is = Gs(4151);

    function sw(ss, ws) {
      const Gs = (0, Qs.n)(ss, ws);
      return void 0 === (null === Gs || void 0 === Gs ? void 0 : Gs.colourGroup) ? null : `${Gs.cosmeticPack}_${ss}_${Gs.colourGroup}`
    }

    function ww(ss, ws) {
      const Gs = new Set,
        us = new Set;
      for (const ns of Object.keys(Qs.h[ss])) {
        const cs = sw(ss, ns);
        null !== cs && ((0, is.x)(ss, ns, ws) ? us : Gs).add(cs)
      }
      return new Set([...Gs].filter((ss => us.has(ss))))
    }

    function Gw(ss, ws, Gs) {
      var us;
      const ns = (0, Qs.n)(ss, ws);
      if (void 0 === (null === ns || void 0 === ns ? void 0 : ns.colourGroup)) return null;
      const cs = null === (us = zs.d[ns.cosmeticPack].colourGroups) || void 0 === us ? void 0 : us[ns.colourGroup];
      return !0 !== (null === cs || void 0 === cs ? void 0 : cs.showSwatchSelector) || Gs.has(sw(ss, ws)) ? null : cs
    }

    function uw(ss, ws, Gs, us) {
      const ns = (0, Qs.q)(ss, ws),
        cs = (0, Os.J)(ss, ws, Gs);
      return !(ns.purchasable && !cs && !us) && (ns.clientSelectable || cs)
    }

    function nw(ss, ws, Gs, us) {
      const ns = ww(ss, ws),
        cs = [],
        Es = Object.keys(Qs.h[ss]).sort(((ws, Gs) => {
          var us, ns, cs, Es;
          return (null !== (us = null === (ns = (0, Qs.n)(ss, ws)) || void 0 === ns ? void 0 : ns.clientIdx) && void 0 !== us ? us : 0) - (null !== (cs = null === (Es = (0, Qs.n)(ss, Gs)) || void 0 === Es ? void 0 : Es.clientIdx) && void 0 !== cs ? cs : 0)
        }));
      for (const bs of Es) {
        var Ks;
        if (!uw(ss, bs, ws, Gs)) continue;
        const Es = Gw(ss, bs, ns),
          os = (0, Qs.k)(bs);
        if (null === Es || !os) {
          cs.push({
            fu: bs,
            hasColours: !1
          });
          continue
        }
        const Zs = (0, zs.f)(Es.colours),
          Us = null !== (Ks = us[sw(ss, bs)]) && void 0 !== Ks ? Ks : Zs;
        (null === (0, Qs.n)(ss, `${ss}_${os[0]}_${Us}`) ? Zs : Us).toString() === os[1].toString() && cs.push({
          fu: bs,
          hasColours: !0
        })
      }
      return cs
    }
    const Ew = CSS.supports("content-visibility", "auto");

    function Jw(ss, ws, Gs) {
      const ns = (0, us.useRef)(null),
        cs = (0, us.useRef)(new Map),
        Es = (0, us.useRef)(null),
        Ks = (0, us.useRef)(null),
        [bs, os] = (0, us.useState)(new Set);

      function Zs() {
        null !== Ks.current && (cancelAnimationFrame(Ks.current), Ks.current = null)
      }

      function Us(ss, ws, Gs) {
        if (0 === Gs) return void(Ks.current = null);
        const us = ns.current,
          cs = us.scrollTop;
        us.scrollTop += ss.getBoundingClientRect().top - us.getBoundingClientRect().top;
        const Es = us.scrollTop === cs ? ws + 1 : 0;
        Ks.current = Es > 2 ? null : requestAnimationFrame((() => {
          Us(ss, Es, Gs - 1)
        }))
      }
      return (0, us.useEffect)((() => {
        if (Ew) return;
        const ss = new Map;
        for (const [Gs, us] of cs.current) ss.set(us, Gs);
        const ws = new IntersectionObserver((ws => {
          const Gs = ws.filter((ss => ss.isIntersecting));
          Gs.length > 0 && os((ws => {
            const us = new Set(ws);
            for (const ns of Gs) us.add(ss.get(ns.target));
            return us
          }))
        }), {
          root: ns.current,
          rootMargin: "100% 0px"
        });
        for (const Gs of ss.keys()) ws.observe(Gs);
        return () => {
          ws.disconnect()
        }
      }), [ss]), (0, us.useLayoutEffect)((() => {
        var us;
        const ns = 0 === ws.seq ? ss[0] : ss.includes(ws.tab) ? ws.tab : null !== (us = Es.current) && void 0 !== us ? us : ss[0];
        Es.current = ns, Gs(ns);
        const Ks = cs.current.get(ws.tab);
        return 0 !== ws.seq && Ks && Us(Ks, 0, 30), Zs
      }), [ws]), {
        listRef: ns,
        listProps: {
          onScroll: function() {
            if (null !== Ks.current) return;
            const ws = ns.current,
              us = ws.getBoundingClientRect().top,
              bs = ws.scrollTop + ws.clientHeight >= ws.scrollHeight - 2;
            let os = ss[0];
            for (const Gs of ss) {
              const ss = cs.current.get(Gs);
              ss && (bs || ss.getBoundingClientRect().top <= us + 48) && (os = Gs)
            }
            os !== Es.current && (Es.current = os, Gs(os))
          },
          onWheel: Zs,
          onTouchStart: Zs,
          onPointerDown: Zs,
          onKeyDown: Zs
        },
        isSectionDrawn: ss => Ew || bs.has(ss),
        sectionRef: ss => ws => {
          ws ? cs.current.set(ss, ws) : cs.current.delete(ss)
        }
      }
    }
    var Kw = Gs(2936),
      jw = Gs(4495),
      bw = Gs(1629);

    function ow(ss) {
      let {
        emotes: ws,
        equippedEmoteIds: Gs,
        ownedPacks: us,
        onUpdateLoadout: ns,
        onEmoteSelected: cs,
        onEquipPreviewSkin: Es
      } = ss;
      const {
        t: Ks
      } = (0, ks.B)(), bs = new Set(Gs), os = Gs.length >= Us.l;
      return (0, vs.jsxs)(vs.Fragment, {
        children: [!1, (0, vs.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, vs.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Ks("emotes:equippedCount", {
              count: Gs.length,
              max: Us.l
            })
          }), (0, vs.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Ks("emotes:loadoutHint")
          })]
        }), (0, vs.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: ws.map((ss => {
            var ws, Es;
            let {
              fu: Us
            } = ss;
            const Ps = Us,
              xs = Gs.indexOf(Ps),
              qs = -1 !== xs,
              ks = (0, is.x)("emote", Ps, us),
              Qs = ks || !qs && os;
            return (0, vs.jsxs)("div", {
              className: Zs()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: qs
              }),
              onClick: () => {
                cs(Ps)
              },
              children: [(0, vs.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, vs.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,jw.g)("emote",Ps)})`
                  },
                  "aria-hidden": !0
                }), (0, vs.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (ws = null === (Es = (0, Kw.k)(Ps)) || void 0 === Es ? void 0 : Es.displayName) && void 0 !== ws ? ws : Ps
                })]
              }), (0, vs.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [qs && (0, vs.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: xs + 1
                }), ks && (0, vs.jsx)(Bs.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, vs.jsx)(bw.e, {
                  tooltipInner: (0, vs.jsx)(vs.Fragment, {
                    children: Ks(qs ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, vs.jsx)("div", {
                    className: Zs()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Qs,
                      EmoteCustomPartToggleEquipped: qs
                    }),
                    onClick: ss => {
                      ss.stopPropagation(), Qs || function(ss) {
                        bs.has(ss) ? ns(Gs.filter((ws => ws !== ss))) : os || ns([...Gs, ss])
                      }(Ps)
                    },
                    children: (0, vs.jsx)(Bs.e, {
                      name: qs ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, Ps)
          }))
        })]
      })
    }

    function Zw(ss) {
      var ws;
      let {
        au: Gs,
        fu: us,
        colourGroup: ns,
        onPickColour: cs
      } = ss;
      const Es = null === (ws = (0, Qs.k)(us)) || void 0 === ws ? void 0 : ws[1].toString(),
        Ks = ns.colours.map(((ss, ws) => ({
          colour: ss,
          index: ws
        }))).sort(((ss, ws) => ss.colour.order - ws.colour.order));
      return (0, vs.jsxs)("div", {
        className: "CharCustomisationPiecePanel",
        children: [(0, vs.jsx)(Bs.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: qs.O[Gs]
        }), (0, vs.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: Ks.map((ss => {
            let {
              colour: ws,
              index: Gs
            } = ss;
            return (0, vs.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Gs+1}`,
              className: Zs()("CosmeticColorOption", {
                CosmeticColorOptionSelected: Es === Gs.toString()
              }),
              style: {
                backgroundColor: `rgb(${ws.rbg.join(",")})`
              },
              onClick: () => {
                cs(Gs)
              }
            }, ws.rbg.join())
          }))
        })]
      })
    }
    var Uw = Gs(4390),
      Pw = Gs(3674);
    const xw = {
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

    function qw(ss) {
      let {
        get: {
          kind: ws,
          pack: Gs
        }
      } = ss;
      const {
        t: us
      } = (0, ks.B)();
      return (0, vs.jsxs)(rs.T, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, Uw.g)(Gs, "triedOnGet")
        },
        children: [(0, vs.jsx)(Bs.e, {
          name: "store"
        }), "characters" === ws ? us("homePage:getPack", {
          name: (0, Pw.j)(Gs)
        }) : us(xw[ws])]
      })
    }
    var kw = Gs(4159);

    function Qw(ss) {
      let {
        locked: ws,
        children: Gs
      } = ss;
      return ws ? (0, vs.jsx)(Mw, {
        children: Gs
      }) : Gs
    }

    function Mw(ss) {
      var ws;
      let {
        children: Gs
      } = ss;
      const {
        t: us
      } = (0, ks.B)(), {
        userContext: ns
      } = (0, Ks.d)(), cs = null !== (ws = ns.dailyDrop) && void 0 !== ws && ws.hidden ? us("dailyDrop:lockedFromHidden") : us("dailyDrop:lockedFrom");
      return (0, vs.jsx)(bw.e, {
        tooltipInner: (0, vs.jsx)(vs.Fragment, {
          children: cs
        }),
        children: Gs
      })
    }
    const lw = (0, us.memo)((function(ss) {
      var ws, Gs;
      let {
        sections: os,
        jump: Ss,
        onSectionShown: ts
      } = ss;
      const {
        t: Rs
      } = (0, ks.B)(), {
        userContext: Ws,
        isUserContextUpdating: Vs
      } = (0, Ks.d)(), Ls = (0, ns.d)(), {
        gameState: fs
      } = (0, ys.t)(["gameState"]), [Ns, uw] = (0, us.useState)({}), Ew = (0, us.useRef)(Ns);
      Ew.current = Ns;
      const [Kw, jw] = (0, us.useState)({}), [bw, Uw] = (0, us.useState)(null), {
        previewEmote: Pw,
        triggerEmote: xw
      } = (0, ms.e)(), Mw = (0, us.useRef)(Us.r.reduce(((ss, ws) => (ss[ws] = (0, ls.c)(ws), ss)), {})), lw = (0, us.useRef)(!1), Cw = (0, us.useRef)(null), {
        listRef: mw,
        listProps: gw,
        isSectionDrawn: rw,
        sectionRef: Dw
      } = Jw(os, Ss, ts), [yw, Fw] = (0, us.useState)(!1), zw = (0, us.useRef)(Pw);
      zw.current = Pw;
      const Ow = (0, us.useRef)(null),
        Iw = (0, us.useRef)(null);

      function ew() {
        null !== Ow.current && (clearTimeout(Ow.current), Ow.current = null);
        const ss = Iw.current;
        null !== ss && (Iw.current = null, (0, ds.d)(Ws, [
          ["emote", ss]
        ]))
      }

      function Bw(ss, ws, Gs) {
        var us;
        Mw.current = {
          ...Mw.current,
          [ss]: ws
        }, Ls(), Gs && (0, ds.d)(Ws, [
          [ss, ws]
        ]);
        const ns = (0, Qs.k)(ws),
          cs = sw(ss, ws);
        ns && null !== cs && jw((ss => ({
          ...ss,
          [cs]: parseInt(ns[1])
        }))), null !== (us = Cw.current) && void 0 !== us && us.isReady() && Cw.current.updateCosmetic(ss, ws)
      }

      function Hw(ss) {
        uw((ws => {
          const Gs = {
            ...ws
          };
          return delete Gs[ss], Gs
        }))
      }

      function Tw(ss) {
        Object.keys(Ns).length > 0 && uw({});
        const ws = (0, is.p)(ss, Mw.current, hw, tw);
        for (const [Gs, us] of ws) Bw(Gs, us, !1);
        ws.length > 0 && (0, ds.d)(Ws, ws)
      }(0, gs.b)("cosmeticsUpdated", (ss => {
        let ws = !1;
        for (const {
            local: Gs,
            au: us,
            fu: ns
          }
          of ss) {
          if (!Gs) return;
          ws = !0, lw.current || Bw(us, ns, !1), Ls()
        }
        ws && (lw.current = !0)
      })), (0, us.useEffect)((() => {
        if (!Vs) {
          for (const [ss, ws] of Object.entries(Ws.getPlayerCosmetics())) Bw(ss, ws, !1);
          Ls()
        }
      }), [Vs]), (0, us.useEffect)((() => () => {
        ew()
      }), []);
      const hw = Ws.getOwnedCosmeticPacks(),
        Sw = (0, kw.d)(Ws.dailyDrop, hw),
        tw = (ss, ws) => (0, kw.h)(Sw, ss, ws),
        Rw = (0, Hs.usePurchasesAllowed)(),
        Ww = (0, us.useMemo)((() => {
          const ss = new Map;
          for (const ws of os) "characters" !== ws && ss.set(ws, nw(ws, hw, Rw, Kw));
          return ss
        }), [os, hw, Rw, Kw]),
        Vw = Ws.getPlayerRanks(),
        Lw = Ws === bs.NULL_USER_CONTEXT ? "" : Ws.getPlayerName(),
        pw = null !== (ws = null !== (Gs = Ns.nameColour) && void 0 !== Gs ? Gs : Ws.getPlayerCosmetics().nameColour) && void 0 !== ws ? ws : Ps.b,
        vw = (0, us.useMemo)((() => ({
          name: Lw,
          ranks: Vw,
          nameColour: pw
        })), [Lw, Vw, pw]),
        Yw = Object.entries(Ms.d).filter((ss => {
          let [ws, Gs] = ss;
          const us = zs.d[Gs.cosmeticPack],
            ns = (0, Os.I)(Gs.cosmetics, hw) || (0, is.D)(Gs.cosmetics, hw),
            cs = void 0 !== (0, is.h)(ws);
          return !!(us.clientSelectable || cs || ns) && !((us.purchasable || cs) && !ns && !Rw)
        })),
        aw = "piece" === (null === bw || void 0 === bw ? void 0 : bw.kind) ? bw : null,
        fw = null !== aw && Ns[aw.au] === aw.fu,
        Nw = null !== aw && !fw && Mw.current[aw.au] === aw.fu,
        Xw = null === aw ? null : function(ss, ws, Gs) {
          return Gw(ss, ws, ww(ss, Gs))
        }(aw.au, aw.fu, hw),
        Aw = (fw || Nw) && null !== Xw ? aw : null,
        dw = Rw && null !== bw ? (0, is.l)(bw, hw) : null;

      function iw(ss, ws) {
        let {
          au: Gs,
          fu: us
        } = ss;
        const ns = `${Gs}_${(0,Qs.k)(us)[0]}_${ws}`;
        jw((ss => ({
          ...ss,
          [sw(Gs, us)]: ws
        }))), Uw({
          kind: "piece",
          au: Gs,
          fu: ns
        }), ((ss, ws) => (0, is.x)(ss, ws, hw) || tw(ss, ws))(Gs, ns) ? uw((ss => ({
          ...ss,
          [Gs]: ns
        }))) : (Ns[Gs] && Hw(Gs), Bw(Gs, ns, !0))
      }

      function sG(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = ws === Mw.current[ss],
          ns = Ns[ss] === ws,
          cs = (0, is.x)(ss, ws, hw),
          Es = !cs && (0, kw.h)(Sw, ss, ws),
          Ks = cs || Es,
          bs = Ks || us ? [] : function(ss, ws, Gs) {
            if ("cape" === ss) {
              const {
                needsSuperRankPerks: ss,
                rank: us
              } = Ps.g[ws];
              return [...ss && !(0, xs.b)(Gs) ? [xs.p.rank] : [], ...void 0 === us || Gs.includes(us) ? [] : [us]]
            }
            return "nameColour" !== ss || (0, as.he)(Gs, ws) ? [] : [xs.p.rank]
          }(ss, ws, Vw),
          os = 0 === bs.length;
        return (0, vs.jsx)(Qw, {
          locked: Es,
          children: (0, vs.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Zs()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: us && !ns,
              TryingOnCharCustomPartWrapper: ns,
              DisabledCharCustomPartWrapper: !os,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ss
            }),
            onClick: () => {
              if (!os) return Gs = {
                au: ss,
                fu: ws,
                missingRanks: bs,
                playerRanks: Vw,
                canBuy: Rw
              }, void ps.NotificationProvider.showCustomPopup({
                body: ss => (0, vs.jsx)(As, {
                  ...Gs,
                  closePopup: ss
                }),
                disableExitButton: !0
              });
              var Gs;
              if (Uw({
                  kind: "piece",
                  au: ss,
                  fu: ws
                }), Ks) uw((Gs => {
                if (Gs[ss] === ws) {
                  const ws = {
                    ...Gs
                  };
                  return delete ws[ss], ws
                }
                return {
                  ...Gs,
                  [ss]: ws
                }
              }));
              else {
                var us;
                if (Ns[ss] && Hw(ss), ws === Mw.current[ss]) return;
                (yw || null !== (us = Cw.current) && void 0 !== us && us.isReady()) && Bw(ss, ws, !0)
              }
            },
            children: ["profileEffect" === ss && (0, vs.jsx)(Is.d, {
              profileEffect: ws,
              name: Ws.getPlayerName(),
              cosmetics: Ws.getPlayerCosmetics()
            }), "profileEffect" !== ss && (0, vs.jsx)(Ts.c, {
              au: ss,
              fu: ws
            }), Ks && (0, vs.jsx)(Bs.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Gs && (0, vs.jsx)(Bs.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, ws)
      }

      function wG() {
        return (0, vs.jsxs)(vs.Fragment, {
          children: [!1, (0, vs.jsx)(Ys, {
            wornOutfit: (0, Cs.l)(Mw.current),
            onApply: ss => {
              Tw(ss)
            }
          }), (0, vs.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: Yw.map((ss => {
              let [ws, Gs] = ss;
              const {
                cosmetics: us
              } = Gs, ns = (0, Ms.f)(Gs), cs = (0, is.z)(us, hw), Es = !cs && function(ss, ws) {
                return Object.entries(ws).some((ws => {
                  let [Gs, us] = ws;
                  return (0, kw.h)(ss, Gs, us)
                }))
              }(Sw, us), Ks = cs || Es, bs = (0, Cs.e)(ns, Ns), os = !bs && (0, Cs.e)(us, Mw.current);
              return (0, vs.jsx)(Qw, {
                locked: Es,
                children: (0, vs.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Zs()("CharacterPresetCard", {
                    CharacterPresetCardActive: os,
                    CharacterPresetCardTryingOn: bs
                  }),
                  onClick: () => {
                    Uw({
                      kind: "characters",
                      setName: ws
                    }), Ks && !(0, is.D)(us, hw) ? function(ss) {
                      (0, Cs.e)(ss, Ns) ? uw({}): uw({
                        ...ss
                      })
                    }(ns) : Tw(ns)
                  },
                  children: [(0, vs.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,es.i)(ws)})`
                    }
                  }), Ks && (0, vs.jsx)(Bs.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, ws)
            }))
          }), Yw.map((ss => {
            let [ws, {
              cosmetics: Gs
            }] = ss;
            return (0, is.D)(Gs, hw) && (0, vs.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, is.d)(Gs).map((ss => {
                let [ws, Gs] = ss;
                return sG(ws, Gs)
              }))
            }, ws)
          }))]
        })
      }

      function GG(ss) {
        return (0, vs.jsxs)(vs.Fragment, {
          children: [("cape" === ss || "nameColour" === ss) && !(0, xs.b)(Vw) && (0, vs.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, vs.jsx)(Ds.f, {}), Rs((0, Ds.l)(Date.now()).unlockWithKey), Rw && (0, vs.jsx)(rs.q, {
              onClick: () => {
                Xs()
              },
              children: Rs("general:getItNow")
            })]
          }), "characters" === ss && wG(), "emote" === ss && (0, vs.jsx)(ow, {
            emotes: Ww.get("emote"),
            equippedEmoteIds: (0, is.s)(Mw.current.emote, hw, tw),
            ownedPacks: hw,
            onUpdateLoadout: ss => {
              const ws = (0, ls.k)(ss);
              var Gs;
              Mw.current = {
                ...Mw.current,
                emote: ws
              }, Ws.setPlayerCosmetics("emote", ws), Ls(), Gs = ws, Iw.current = Gs, null !== Ow.current && clearTimeout(Ow.current), Ow.current = setTimeout(ew, 350)
            },
            onEmoteSelected: ss => {
              xw(ss), Uw({
                kind: "piece",
                au: "emote",
                fu: ss
              })
            },
            onEquipPreviewSkin: () => {
              ! function(ss, ws) {
                for (const Gs of Us.r)(0, Ms.j)(Gs) && ss(Gs, "skin" === Gs ? "skin_preview" : `${Gs}_none`, !1);
                ws()
              }(Bw, Ls)
            }
          }), "characters" !== ss && "emote" !== ss && (ws = ss, (0, vs.jsxs)(vs.Fragment, {
            children: [!1, (0, vs.jsx)("div", {
              className: Zs()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === ws
              }),
              children: Ww.get(ws).map((ss => {
                let {
                  fu: Gs,
                  hasColours: us
                } = ss;
                return sG(ws, Gs, us)
              }))
            })]
          }))]
        });
        var ws
      }
      return (0, vs.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, vs.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, vs.jsx)("div", {
            ref: mw,
            className: "CharCustomisPartSelectorWrapper",
            ...gw,
            children: os.map((ss => (0, vs.jsxs)("section", {
              ref: Dw(ss),
              className: Zs()("CharCustomisationSection", {
                CharCustomisationSectionPending: !rw(ss)
              }),
              children: [(0, vs.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, vs.jsx)(Bs.e, {
                  name: qs.O[ss]
                }), Rs(qs.R[ss])]
              }), rw(ss) && GG(ss)]
            }, ss)))
          }), (0, vs.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [yw && (0, vs.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, vs.jsx)(hs.e, {
                cosmetics: {
                  ...Mw.current,
                  ...Ns
                }
              })
            }), !yw && (0, vs.jsx)(Fs.CharacterPreview, {
              ref: Cw,
              forcedCosmetics: Ns,
              Ab: Pw.id,
              emotePlaySeq: Pw.seq,
              nametag: vw,
              onReady: () => {
                for (const ss of Us.r) Bw(ss, Mw.current[ss], !1)
              },
              onDrawn: ss => {
                var ws, Gs;
                const us = null === (ws = Cw.current) || void 0 === ws || null === (Gs = ws.getDevTools()) || void 0 === Gs ? void 0 : Gs.canvas(),
                  ns = (ss, ws) => 0 === Object.keys(Ew.current).length && JSON.stringify(Ws.getPlayerCosmetics()) === ss && zw.current.seq === ws.seq && null === zw.current.id,
                  Ks = JSON.stringify(Ws.getPlayerCosmetics()),
                  bs = zw.current;
                if (!cs.k || !ss || void 0 === us || !ns(Ks, bs)) return;
                const os = (0, Es.d)(Ws),
                  Zs = Cw.current.hideNametag();
                (0, Es.b)(us, os, (() => ns(Ks, bs))).catch((ss => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", ss)
                })).finally(Zs)
              },
              onSetupFailed: () => {
                Fw(!0)
              }
            }), null !== Aw && (0, vs.jsx)(Zw, {
              au: Aw.au,
              fu: Aw.fu,
              colourGroup: Xw,
              onPickColour: ss => {
                iw(Aw, ss)
              }
            }), null !== dw && (0, vs.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, vs.jsx)(qw, {
                get: dw
              })
            })]
          })]
        })
      })
    }))
  },
  56997: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      CharacterPreview: () => Ms
    });
    var us = Gs(67),
      ns = Gs(5103),
      cs = Gs(743),
      Es = Gs(4176),
      Ks = Gs(37408),
      bs = Gs(37396),
      os = Gs(5058),
      Zs = Gs(4507),
      Us = Gs(1510),
      Ps = Gs(1481);

    function xs(ss, ws, Gs) {
      let {
        framing: us,
        owner: ns
      } = Gs;
      try {
        (0, Us.logClientErrorFromEveryPage)(ws, {
          site: "characterPreview",
          step: ss,
          framing: us,
          owner: ns,
          client: bs.i.client()
        })
      } catch (cs) {
        console.warn("Failed to log the character preview's failure", cs)
      }
    }
    let qs = null;
    const ks = [],
      Qs = .6 * Math.PI,
      Ms = (0, us.memo)((0, us.forwardRef)((function(ss, ws) {
        let {
          onReady: Gs,
          onDrawn: Us,
          onSetupFailed: Ms,
          owner: ls = "other",
          framing: Cs = "player",
          forcedCosmetics: ms,
          Ab: gs,
          emotePlaySeq: rs,
          turntableFromYaw: Ds = null,
          nametag: ys
        } = ss;
        const Fs = (0, us.useRef)(null),
          {
            width: zs,
            height: Os
          } = (0, ns.e)(Fs),
          Is = (0, us.useRef)({
            width: zs,
            height: Os
          });
        Is.current = {
          width: zs,
          height: Os
        };
        const es = (0, us.useRef)(null),
          Bs = (0, us.useRef)({}),
          Hs = (0, us.useRef)({}),
          [Ts, hs] = (0, us.useState)(!1),
          Ss = (0, us.useRef)(Gs);
        Ss.current = Gs;
        const ts = (0, us.useRef)(Us);
        ts.current = Us;
        const Rs = (0, us.useRef)(Ms);
        Rs.current = Ms;
        const Ws = (0, us.useRef)(null),
          Vs = (0, us.useRef)(!1),
          Ls = (0, us.useRef)(ys);
        Ls.current = ys;
        const ps = (0, us.useRef)(0),
          vs = (0, us.useRef)(!1),
          Ys = (0, us.useRef)({
            framing: Cs,
            owner: ls
          }),
          as = (0, us.useCallback)((() => {
            const ss = es.current;
            if (!ss || !ts.current || Vs.current || !vs.current) return;
            const ws = {};
            Ws.current = ws, queueMicrotask((() => {
              if (Ws.current !== ws) return;
              const Gs = Promise.all(cs.r.map((ws => ss.untilDrawn(ws)))).then((() => !0), (ws => (console.error("Failed to draw the character preview", ws), es.current === ss && ss.isReady() && xs("draw", ws, Ys.current), !1))),
                us = new Promise((ss => {
                  setTimeout((() => {
                    ss(!1)
                  }), 1e4)
                }));
              Promise.race([Gs, us]).then((Gs => {
                const us = ts.current;
                es.current === ss && Ws.current === ws && !Vs.current && us && (Vs.current = !0, us(Gs))
              }))
            }))
          }), []);
        return (0, us.useImperativeHandle)(ws, (() => {
          const ss = (ss, ws) => {
            var Gs;
            (Bs.current[ss] = ws, null !== ms && void 0 !== ms && ms[ss]) || (null === (Gs = es.current) || void 0 === Gs || Gs.setCosmetic(ss, ws), as())
          };
          return {
            updateCosmetic: ss,
            setAllCosmetics(ws) {
              for (const us of cs.r) {
                var Gs;
                ss(us, null !== (Gs = ws[us]) && void 0 !== Gs ? Gs : (0, Es.c)(us))
              }
            },
            isReady() {
              var ss, ws;
              return null !== (ss = null === (ws = es.current) || void 0 === ws ? void 0 : ws.isReady()) && void 0 !== ss && ss
            },
            resetCamera() {
              var ss;
              null === (ss = es.current) || void 0 === ss || ss.resetCamera()
            },
            setOrbit(ss) {
              var ws;
              null === (ws = es.current) || void 0 === ws || ws.setOrbit(ss)
            },
            turnCamera(ss) {
              var ws;
              const Gs = Ks.e[Cs];
              null === (ws = es.current) || void 0 === ws || ws.setOrbit({
                ...Gs,
                yaw: Gs.yaw + ss
              })
            },
            async ensureReadyForCapture(ss) {
              var ws;
              await (null === (ws = es.current) || void 0 === ws ? void 0 : ws.untilDrawn(ss))
            },
            getDevTools() {
              var ss;
              return null !== (ss = es.current) && void 0 !== ss && ss.isReady() ? es.current.dev : null
            },
            hideNametag() {
              var ss;
              return ps.current++, null === (ss = es.current) || void 0 === ss || ss.setNametag(null), () => {
                var ss, ws;
                (ps.current--, 0 === ps.current) && (null === (ss = es.current) || void 0 === ss || ss.setNametag(null !== (ws = Ls.current) && void 0 !== ws ? ws : null))
              }
            }
          }
        }), [ms, Cs, as]), (0, us.useEffect)((() => {
          const ss = os.b.register(ls);
          let ws = !0;
          const Gs = ss => {
            const Gs = es.current,
              us = bs.i.openCharacter(Fs.current, Cs);
            if (es.current = us, qs = us, Gs) {
              Gs.close();
              const {
                width: ss,
                height: ws
              } = Is.current;
              ss > 0 && ws > 0 && us.resize(ss, ws)
            }
            Hs.current = {}, hs(!1), us.ready.then((() => {
              if (ws && es.current === us)
                if (hs(!0), ss) {
                  us.resetCamera();
                  for (const ss of cs.r) {
                    var Gs;
                    us.setCosmetic(ss, null !== (Gs = Bs.current[ss]) && void 0 !== Gs ? Gs : (0, Es.c)(ss))
                  }
                } else Ss.current()
            })).catch((ss => {
              var Gs;
              (console.error("Failed to set up the character preview", ss), ws && es.current === us) && (xs("setup", ss, Ys.current), null === (Gs = Rs.current) || void 0 === Gs || Gs.call(Rs))
            }))
          };
          Gs(!1);
          const us = {
            reopen: () => {
              Gs(!0)
            }
          };
          return ks.push(us), () => {
            ws = !1, ss();
            const Gs = es.current;
            qs === Gs && (Gs.resetCamera(), qs = null), Gs.close(), es.current = null;
            const ns = ks.indexOf(us);
            if (ks.splice(ns, 1), ns === ks.length && ns > 0) {
              const ss = ks[ns - 1];
              queueMicrotask((() => {
                ks.at(-1) === ss && null === qs && bs.i.sharesCharacter() && ss.reopen()
              }))
            }
          }
        }), []), (0, us.useEffect)((() => {
          zs <= 0 || Os <= 0 || es.current.resize(zs, Os)
        }), [zs, Os]), (0, us.useEffect)((() => {
          if (!Ts) return;
          const ss = Hs.current;
          for (const ws of cs.r) {
            const Gs = null === ms || void 0 === ms ? void 0 : ms[ws],
              us = ss[ws];
            Gs && Gs !== us ? es.current.setCosmetic(ws, Gs) : !Gs && us && Bs.current[ws] && es.current.setCosmetic(ws, Bs.current[ws])
          }
          Hs.current = {
            ...ms
          }, vs.current = !0, as()
        }), [ms, Ts, as]), (0, us.useEffect)((() => {
          Ts && es.current.playEmote(null !== gs && void 0 !== gs ? gs : null)
        }), [gs, rs, Ts]), (0, us.useEffect)((() => {
          Ts && 0 === ps.current && es.current.setNametag(null !== ys && void 0 !== ys ? ys : null)
        }), [ys, Ts]), (0, us.useEffect)((() => {
          if (!Ts || null === Ds) return;
          const ss = es.current,
            {
              pitch: ws,
              radius: Gs
            } = Ks.e[Cs];
          if ((0, Zs.b)()) return ss.setOrbit({
            yaw: Ds + Qs,
            pitch: ws,
            radius: Gs
          }), () => {
            qs === ss && ss.resetCamera()
          };
          const us = performance.now();
          let ns = 0;
          const cs = Es => {
            es.current === ss && (ss.setOrbit({
              yaw: Ds + (Es - us) / 6e3 * 2 * Math.PI,
              pitch: ws,
              radius: Gs
            }), ns = requestAnimationFrame(cs))
          };
          return ns = requestAnimationFrame(cs), () => {
            cancelAnimationFrame(ns), qs === ss && ss.resetCamera()
          }
        }), [Ts, Ds]), (0, Ps.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Fs
        })
      })))
  },
  37444: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es
    });
    var us = Gs(2309),
      ns = Gs(1798);
    const cs = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ss, ws) {
        ss !== this.userContext && this.sendHeld(), this.userContext = ss;
        for (const [us, ns] of ws) this.pending.set(us, ns);
        if (null !== this.timer) return;
        const Gs = this.lastSentAt + 1100 - Date.now();
        Gs <= 0 ? this.send(ss) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Gs), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ss) {
        const ws = Array.from(this.pending, (ss => {
          let [ws, Gs] = ss;
          return {
            au: ws,
            fu: Gs
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ns.e.updateCosmetics(ss, ws).catch((ss => {
          console.error("Failed to update cosmetics", ss)
        }))
      }
    };

    function Es(ss, ws) {
      for (const [Gs, us] of ws) ss.setPlayerCosmetics(Gs, us);
      if (null === us.gameBridge.latest("connectedGame").websocketUrl) cs.save(ss, ws);
      else
        for (const [Gs, ns] of ws) us.gameBridge.send("updateMyCosmetic", {
          au: Gs,
          fu: ns
        })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);