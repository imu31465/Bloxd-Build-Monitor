export const id = 252;
export const ids = [252, 611];
export const modules = {
  45264: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      CharacterCustomisationUI: () => nj
    });
    var dt = bt(44),
      qt = bt(2968),
      Kt = bt(4736),
      Wt = bt(4722),
      Dt = bt(1136),
      Qt = bt(1145),
      Ct = bt(1116),
      Jt = bt.n(Ct),
      Vt = bt(1261),
      pt = bt(628),
      It = bt(616),
      Tt = bt(1204),
      nt = bt(3099),
      ot = bt(1653),
      rt = bt(3611),
      it = bt(38138),
      Rt = bt(3108),
      zt = bt(4303),
      lt = bt(2098),
      Bt = bt(1545),
      Yt = bt(3144),
      Nt = bt(3223),
      vt = bt(16),
      Ot = bt(3775),
      St = bt(1590),
      Mt = bt(2001);
    class Ht {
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return tt.map(((tt, bt) => {
          var dt, qt;
          return null !== (dt = null !== (qt = this.slots.get(bt)) && void 0 !== qt ? qt : jt.get(bt)) && void 0 !== dt ? dt : tt
        }))
      }
    }
    class ct extends Ot.d {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Ht;
        super("saved outfits", (async jt => {
          const bt = tt.isFor(jt.whamm),
            dt = new Map(tt.slots),
            qt = await St.c.getSavedOutfits(jt);
          return bt ? tt.overlay(qt, dt) : qt
        })), this.unsaved = tt, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(tt, jt) {
        var bt, dt;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(tt)) || this.unsaved.before.set(tt, null !== (bt = null === (dt = this.getState().data) || void 0 === dt ? void 0 : dt[tt]) && void 0 !== bt ? bt : {});
        this.unsaved.slots.set(tt, jt), this.update((bt => bt.map(((bt, dt) => dt === tt ? jt : bt)))), this.sending || this.sendUnsaved()
      }
      clear(tt) {
        this.save(tt, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let tt = !1;
        for (; this.unsaved.slots.size > 0;) {
          const bt = new Map(this.unsaved.slots);
          let dt = this.getState().accountId;
          try {
            const tt = await Qt.userContextManager.getCurrentUserContext();
            if (dt = tt.whamm, this.unsaved.moveTo(tt.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: jt,
              data: qt
            } = this.getState();
            let Kt = qt;
            jt === tt.whamm && null !== Kt || (Kt = this.unsaved.overlay(await St.c.getSavedOutfits(tt)), this.refresh()), await St.c.setSavedOutfits(tt, Kt), this.unsaved.isFor(tt.whamm) && Kt.forEach(((tt, jt) => {
              const dt = this.unsaved.slots.get(jt);
              void 0 === dt || dt === bt.get(jt) ? this.unsaved.before.delete(jt) : this.unsaved.before.set(jt, tt)
            }))
          } catch (jt) {
            if (console.error("Failed to save outfits", jt), this.getState().accountId === dt && [...this.unsaved.slots].every((tt => {
                let [jt, dt] = tt;
                return bt.get(jt) === dt
              }))) {
              const jt = [...bt.values()].every(it.f);
              Mt.l.showMessage({
                translationKey: jt ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const dt = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((tt => tt.map(((tt, jt) => {
                var bt;
                return null !== (bt = dt.get(jt)) && void 0 !== bt ? bt : tt
              })))), tt = !0
            }
          }
          for (const [tt, jt] of bt) this.unsaved.slots.get(tt) === jt && this.unsaved.slots.delete(tt)
        }
        this.sending = !1, tt && this.refresh()
      }
    }
    const st = new ct;
    var mt = bt(45266),
      et = bt(1649),
      Ut = bt(3199),
      Gt = bt(4115),
      xt = bt(4295),
      ht = bt(3163),
      Zt = bt(1434);
    bt(35503), bt(4312);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    var Pt = bt(3147),
      ut = bt(4324),
      gt = bt(4326),
      Xt = bt(1473),
      Et = bt(3256),
      Ft = bt(1461),
      yt = bt(1317);

    function Lt(tt) {
      let {
        wornOutfit: jt,
        onApply: bt,
        onOverwrite: qt,
        onDelete: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Tt.J)(), {
        accountId: Qt,
        data: Ct
      } = (0, Ot.g)(st, !1), {
        userContext: Vt
      } = (0, Dt.d)();
      async function pt(tt, jt) {
        const bt = await Ft.NotificationProvider.showPromptPopup({
            title: "homePage:deleteOutfitConfirm",
            confirmText: "general:delete",
            cancelText: "general:cancel",
            destructive: !0
          }).getResult(),
          {
            accountId: dt,
            data: qt
          } = st.getState();
        var Wt, Dt;
        !0 === bt && dt === Qt && null !== qt && (Wt = qt[tt], Dt = jt, (0, it.c)(Wt, Dt) && (0, it.c)(Dt, Wt)) && (st.clear(tt), Kt(tt))
      }
      return (0, dt.useEffect)((() => {
        st.ensureLoaded()
      }), []), null === Ct || Qt !== Vt.whamm ? null : (0, yt.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, yt.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, yt.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: Wt("homePage:myOutfits")
          })
        }), (0, yt.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Ct.map(((tt, dt) => {
            const Kt = (0, it.f)(tt);
            return (0, yt.jsxs)("div", {
              className: Jt()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Kt
              }),
              children: [(0, yt.jsxs)("div", {
                ...(0, Bt.V)(),
                role: Kt ? "button" : "link",
                "data-pad-focusable": !0,
                className: Jt()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Kt,
                  CharacterPresetCardActive: !Kt && (0, it.c)(tt, jt)
                }),
                onClick: () => {
                  Kt ? st.save(dt, jt) : bt(tt)
                },
                children: [Kt && (0, yt.jsxs)(yt.Fragment, {
                  children: [(0, yt.jsx)(Zt.d, {
                    name: "plus"
                  }), Wt("homePage:saveOutfit")]
                }), !Kt && (0, yt.jsxs)(yt.Fragment, {
                  children: [(0, yt.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, yt.jsx)(Et.c, {
                      cosmetics: tt
                    })
                  }), (0, yt.jsx)(Bt.P, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, it.c)(jt, tt) || (st.save(dt, jt), qt(dt, tt))
                    },
                    children: Wt("general:save")
                  })]
                })]
              }), !Kt && (0, yt.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Wt("general:delete"),
                title: Wt("general:delete"),
                onClick: () => {
                  pt(dt, tt)
                },
                children: (0, yt.jsx)(Zt.d, {
                  name: "trash-can"
                })
              })]
            }, dt)
          }))
        })]
      })
    }
    var kt = bt(348),
      ft = bt(1466);

    function wt() {
      (0, Yt.k)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function At(tt) {
      let {
        aq: jt,
        Qq: bt,
        missingRanks: dt,
        playerRanks: qt,
        canBuy: Kt,
        closePopup: Wt
      } = tt;
      const {
        t: Dt
      } = (0, Tt.J)(), Qt = (0, Nt.p)(Date.now()), Ct = It.p.find((tt => qt.includes(tt.rank))), Jt = Dt((void 0 === Ct ? Qt : (0, Nt.m)(Ct.id)).nameKey), {
        title: Vt,
        subtitle: nt,
        textOpts: ot,
        soldRankUnlocks: rt
      } = function(tt, jt, bt, dt) {
        const qt = tt.find((tt => !(0, It.f)(It.p, tt)));
        if (void 0 === qt) return {
          title: bt.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === qt) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: dt
            }
          },
          soldRankUnlocks: !1
        };
        const Kt = {
          rank: pt.k[qt].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: jt.some(pt.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Kt,
            subtitle: {
              ...Kt,
              tierRank: dt
            }
          },
          soldRankUnlocks: !1
        }
      }(dt, qt, Qt, Jt), it = Kt && rt;
      return (0, yt.jsx)(ft.j, {
        className: "RankLockedCosmeticPopup",
        title: Vt,
        subtitle: nt,
        textOpts: ot,
        confirm: it ? {
          text: "general:getItNow",
          onClick: () => {
            Wt(), wt()
          }
        } : {
          text: "general:ok",
          onClick: Wt
        },
        cancel: it ? {
          text: "general:cancel",
          onClick: Wt
        } : void 0,
        children: (0, yt.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, yt.jsx)(gt.c, {
            aq: jt,
            Qq: bt
          })
        })
      })
    }
    var tj = bt(37795);

    function jj(tt, jt, bt) {
      return !(0, Ut.y)(tt, jt) && !(0, Ut.K)(tt, jt, bt)
    }

    function bj(tt, jt) {
      return !(0, Ut.G)(tt, jt)
    }

    function dj(tt) {
      return et.m.find((jt => (0, et.g)(jt) === tt))
    }

    function qj(tt, jt, bt) {
      var dt;
      if (!jj(tt, jt, bt)) return null;
      const qt = (0, nt.n)(tt, jt).cosmeticPack;
      return et.t.includes(qt) ? qt : null !== (dt = (0, Ut.i)(tt, jt).find((tt => et.t.includes(tt)))) && void 0 !== dt ? dt : null
    }

    function Kj(tt, jt, bt) {
      const dt = function(tt, jt) {
          for (const [dt, qt] of Object.entries(ot.c)) {
            var bt;
            if (!(0, it.c)(qt.cosmetics, tt) || !bj(qt.cosmetics, jt)) continue;
            const Kt = null !== (bt = dj(dt)) && void 0 !== bt ? bt : qt.cosmeticPack;
            if (Object.entries(qt.cosmetics).every((tt => {
                let [bt, dt] = tt;
                return !jj(bt, dt, jt) || (0, Ut.e)(Kt, bt, dt)
              })) && et.t.includes(Kt)) return Kt
          }
          return null
        }(jt, bt),
        qt = null === dt ? [] : [{
          kind: "characters",
          pack: dt
        }],
        Kt = "characters" === tt ? Vt.t : [tt, ...Vt.t.filter((jt => jt !== tt))];
      for (const Wt of Kt) {
        const tt = jt[Wt];
        if (void 0 === tt || null !== dt && (0, Ut.e)(dt, Wt, tt)) continue;
        const Kt = qj(Wt, tt, bt);
        if (null === Kt) continue;
        const Dt = void 0 === (0, et.g)(Kt) ? -1 : qt.findIndex((tt => tt.pack === Kt)); - 1 === Dt ? qt.push({
          kind: Wt,
          pack: Kt
        }) : qt[Dt] = {
          kind: "characters",
          pack: Kt
        }
      }
      return qt
    }
    var Wj = bt(3001);
    const Dj = {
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

    function aj(tt) {
      let {
        gets: jt
      } = tt;
      const {
        t: bt
      } = (0, Tt.J)();
      return (0, yt.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: jt.map((tt => {
          let {
            kind: jt,
            pack: dt
          } = tt;
          return (0, yt.jsxs)(Bt.q, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, Gt.h)(dt, "triedOnGet")
            },
            children: [(0, yt.jsx)(Zt.d, {
              name: "store"
            }), "characters" === jt ? bt("homePage:getPack", {
              name: (0, Wj.k)(dt)
            }) : bt(Dj[jt])]
          }, jt + dt)
        }))
      })
    }
    var Qj = bt(3594),
      Cj = bt(3602);

    function Jj(tt, jt, bt) {
      return null !== tt && !(0, Qj.e)(Cj.c, jt, bt, tt.collected, tt.ownedPacks)
    }

    function Vj(tt) {
      let {
        locked: jt,
        children: bt
      } = tt;
      return jt ? (0, yt.jsx)(pj, {
        children: bt
      }) : bt
    }

    function pj(tt) {
      var jt;
      let {
        children: bt
      } = tt;
      const {
        t: dt
      } = (0, Tt.J)(), {
        userContext: qt
      } = (0, Dt.d)(), Kt = null !== (jt = qt.dailyDrop) && void 0 !== jt && jt.hidden ? dt("dailyDrop:lockedFromHidden") : dt("dailyDrop:lockedFrom");
      return (0, yt.jsx)(Xt.f, {
        tooltipInner: (0, yt.jsx)(yt.Fragment, {
          children: Kt
        }),
        children: bt
      })
    }

    function Ij(tt) {
      let {
        pack: jt,
        ownedPacks: bt,
        showStoreLink: dt = !1,
        children: qt
      } = tt;
      const {
        t: Kt
      } = (0, Tt.J)(), Wt = et.d[jt].purchasable && !bt.includes(jt) && et.t.includes(jt), Dt = Gt.i[jt];
      return (0, yt.jsxs)("div", {
        className: Jt()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: Wt
        }),
        children: [Dt && (0, yt.jsx)(Dt, {}), (0, yt.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, yt.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, Wj.k)(jt)
          }), (Wt || dt) && (0, yt.jsxs)(Bt.A, {
            onClick: () => {
              Wt ? (0, Gt.h)(jt) : (0, Yt.k)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, yt.jsx)(Zt.d, {
              name: "store"
            }), " ", Kt("general:viewInShop")]
          })]
        }), Wt && "bee" === jt && (0, yt.jsx)(Gt.c, {}), qt]
      })
    }

    function Tj(tt) {
      let {
        equippedEmoteIds: jt,
        ownedPacks: bt,
        canBuy: dt,
        onUpdateLoadout: qt,
        onEmoteSelected: Kt,
        onEquipPreviewSkin: Wt
      } = tt;
      const {
        t: Dt
      } = (0, Tt.J)(), Qt = new Set(jt), Ct = new Map, pt = Object.keys(nt.h.emote).sort(((tt, jt) => {
        var bt, dt, qt, Kt;
        return (null !== (bt = null === (dt = (0, nt.n)("emote", tt)) || void 0 === dt ? void 0 : dt.clientIdx) && void 0 !== bt ? bt : 0) - (null !== (qt = null === (Kt = (0, nt.n)("emote", jt)) || void 0 === Kt ? void 0 : Kt.clientIdx) && void 0 !== qt ? qt : 0)
      })).filter((tt => {
        const jt = (0, nt.o)("emote", tt),
          qt = (0, Ut.K)("emote", tt, bt);
        return !(jt.purchasable && !qt && !dt) && (jt.clientSelectable || qt)
      }));
      for (const Jt of pt) {
        const tt = (0, nt.n)("emote", Jt).cosmeticPack;
        Ct.has(tt) || Ct.set(tt, []), Ct.get(tt).push(Jt)
      }
      const It = Array.from(Ct.keys());
      return (0, yt.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, yt.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, yt.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Dt("emotes:equippedCount", {
              count: jt.length,
              max: Vt.l
            })
          }), (0, yt.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Dt("emotes:loadoutHint")
          })]
        }), It.map((tt => {
          const dt = Ct.get(tt);
          return (0, yt.jsx)(Ij, {
            pack: tt,
            ownedPacks: bt,
            children: (0, yt.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: dt.map((tt => {
                var dt;
                const Wt = jt.indexOf(tt),
                  Ct = -1 !== Wt,
                  pt = jt.length >= Vt.l,
                  It = jj("emote", tt, bt),
                  Tt = It || !Ct && pt,
                  nt = (0, Rt.h)(tt);
                return (0, yt.jsxs)("div", {
                  className: Jt()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: Ct
                  }),
                  onClick: () => {
                    Kt(tt)
                  },
                  children: [(0, yt.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, yt.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,ut.c)("emote",tt)})`
                      },
                      "aria-hidden": !0
                    }), (0, yt.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (dt = null === nt || void 0 === nt ? void 0 : nt.displayName) && void 0 !== dt ? dt : tt
                    })]
                  }), (0, yt.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [Ct && (0, yt.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: Wt + 1
                    }), It && (0, yt.jsx)(Zt.d, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, yt.jsx)(Xt.f, {
                      tooltipInner: (0, yt.jsx)(yt.Fragment, {
                        children: Dt(Ct ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, yt.jsx)("div", {
                        className: Jt()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: Tt,
                          EmoteCustomPartToggleEquipped: Ct
                        }),
                        onClick: bt => {
                          bt.stopPropagation(), Tt || function(tt) {
                            Qt.has(tt) ? qt(jt.filter((jt => jt !== tt))) : jt.length >= Vt.l || qt([...jt, tt])
                          }(tt)
                        },
                        children: (0, yt.jsx)(Zt.d, {
                          name: Ct ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, tt)
              }))
            })
          }, tt)
        }))]
      })
    }
    const nj = (0, dt.memo)((function(tt) {
      var jt, bt;
      let {
        selectedTab: Ct
      } = tt;
      const Rt = "characters" === Ct ? "skin" : Ct,
        {
          t: Yt
        } = (0, Tt.J)(),
        {
          userContext: Ot,
          isUserContextUpdating: St
        } = (0, Dt.d)(),
        Mt = (0, qt.c)(),
        {
          gameState: Ht
        } = (0, vt.m)(["gameState"]),
        [ct, Gt] = (0, dt.useState)({}),
        ut = (0, dt.useRef)(ct);
      ut.current = ct;
      const [Xt, Et] = (0, dt.useState)({}), [ft, qj] = (0, dt.useState)(null), {
        previewEmote: Wj,
        triggerEmote: Dj
      } = (0, zt.d)(), Qj = (0, dt.useRef)(Vt.t.reduce(((tt, jt) => (tt[jt] = (0, rt.e)(jt), tt)), {})), Cj = (0, dt.useRef)(!1), pj = (0, dt.useRef)(null), nj = (0, dt.useRef)(Wj);
      nj.current = Wj;
      const oj = (0, dt.useRef)(null),
        rj = (0, dt.useRef)(null);

      function ij() {
        null !== oj.current && (clearTimeout(oj.current), oj.current = null);
        const tt = rj.current;
        null !== tt && (rj.current = null, (0, tj.b)(Ot, [
          ["emote", tt]
        ]))
      }

      function Rj(tt, jt, bt) {
        var dt, qt, Kt;
        Qj.current = {
          ...Qj.current,
          [tt]: jt
        }, Mt(), bt && ((0, tj.b)(Ot, [
          [tt, jt]
        ]), qj(null));
        const Wt = (0, nt.n)(tt, jt);
        if (null !== Wt && void 0 !== Wt && Wt.colourGroup && null !== (dt = et.d[Wt.cosmeticPack].colourGroups) && void 0 !== dt && null !== (qt = dt[Wt.colourGroup]) && void 0 !== qt && qt.showSwatchSelector) {
          const bt = (0, nt.k)(jt);
          bt && Et((jt => ({
            ...jt,
            [`${Wt.cosmeticPack}_${tt}_${Wt.colourGroup}`]: parseInt(bt[1])
          })))
        }
        null !== (Kt = pj.current) && void 0 !== Kt && Kt.isReady() && pj.current.updateCosmetic(tt, jt)
      }

      function zj(tt) {
        Gt((jt => {
          const bt = {
            ...jt
          };
          return delete bt[tt], bt
        }))
      }

      function lj(tt, jt) {
        let {
          undoable: bt
        } = jt;
        Object.keys(ct).length > 0 && Gt({});
        const dt = function(tt, jt, bt, dt) {
          return Object.entries(tt).filter((tt => {
            let [qt, Kt] = tt;
            return jt[qt] !== Kt && !jj(qt, Kt, bt) && !dt(qt, Kt)
          }))
        }(tt, Qj.current, Bj, ((tt, jt) => Jj(Yj, tt, jt)));
        bt ? dt.length > 0 && qj({
          kind: "worn",
          outfit: (0, it.h)(Qj.current)
        }) : qj(null);
        for (const [qt, Kt] of dt) Rj(qt, Kt, !1);
        dt.length > 0 && (0, tj.b)(Ot, dt)
      }(0, lt.d)("cosmeticsUpdated", (tt => {
        let jt = !1;
        for (const {
            local: bt,
            aq: dt,
            Qq: qt
          }
          of tt) {
          if (!bt) return;
          jt = !0, Cj.current || Rj(dt, qt, !1), Mt()
        }
        jt && (Cj.current = !0)
      })), (0, dt.useEffect)((() => {
        if (!St) {
          for (const [tt, jt] of Object.entries(Ot.getPlayerCosmetics())) Rj(tt, jt, !1);
          Mt()
        }
      }), [St]), (0, dt.useEffect)((() => () => {
        ij()
      }), []);
      const Bj = Ot.getOwnedCosmeticPacks(),
        Yj = function(tt, jt) {
          return null === tt ? null : {
            collected: new Set(tt.collected),
            ownedPacks: jt
          }
        }(Ot.dailyDrop, Bj),
        Nj = (0, Pt.usePurchasesAllowed)(),
        vj = Ot.getPlayerRanks(),
        Oj = Ot === Qt.NULL_USER_CONTEXT ? "" : Ot.getPlayerName(),
        Sj = null !== (jt = null !== (bt = ct.nameColour) && void 0 !== bt ? bt : Ot.getPlayerCosmetics().nameColour) && void 0 !== jt ? jt : pt.e,
        Mj = (0, dt.useMemo)((() => ({
          name: Oj,
          ranks: vj,
          nameColour: Sj
        })), [Oj, vj, Sj]),
        Hj = Object.keys(nt.h[Rt]).filter((tt => {
          const jt = (0, nt.o)(Rt, tt),
            bt = (0, Ut.K)(Rt, tt, Bj);
          return !(jt.purchasable && !bt && !Nj) && (jt.clientSelectable || bt)
        })).sort(((tt, jt) => {
          var bt, dt, qt, Kt;
          return (null !== (bt = null === (dt = (0, nt.n)(Rt, tt)) || void 0 === dt ? void 0 : dt.clientIdx) && void 0 !== bt ? bt : 0) - (null !== (qt = null === (Kt = (0, nt.n)(Rt, jt)) || void 0 === Kt ? void 0 : Kt.clientIdx) && void 0 !== qt ? qt : 0)
        })),
        cj = new Map;
      for (const dt of Hj) {
        var sj;
        const tt = null === (sj = (0, nt.n)(Rt, dt)) || void 0 === sj ? void 0 : sj.cosmeticPack;
        cj.has(tt) || cj.set(tt, []), cj.get(tt).push(dt)
      }
      const mj = function(tt, jt) {
          const bt = new Set,
            dt = new Set;
          for (const [qt, Kt] of Object.entries(nt.h[tt])) {
            if (void 0 === Kt.colourGroup) continue;
            const Wt = `${Kt.cosmeticPack}_${Kt.colourGroup}`;
            (jj(tt, qt, jt) ? dt : bt).add(Wt)
          }
          return new Set([...bt].filter((tt => dt.has(tt))))
        }(Rt, Bj),
        ej = new Map;
      for (const [dt, qt] of cj) {
        const tt = [],
          jt = new Map;
        for (const dt of qt) {
          var Uj, Gj;
          const bt = null !== (Uj = null === (Gj = (0, nt.n)(Rt, dt)) || void 0 === Gj ? void 0 : Gj.colourGroup) && void 0 !== Uj ? Uj : null;
          jt.has(bt) || (jt.set(bt, []), tt.push(bt)), jt.get(bt).push(dt)
        }
        const bt = tt.map((tt => {
          var bt;
          const qt = jt.get(tt),
            Kt = tt ? null === (bt = et.d[dt].colourGroups) || void 0 === bt ? void 0 : bt[tt] : void 0,
            Wt = !0 === (null === Kt || void 0 === Kt ? void 0 : Kt.showSwatchSelector) && !mj.has(`${dt}_${tt}`);
          if (Wt && Kt) {
            var Dt;
            const jt = null !== (Dt = Xt[`${dt}_${Rt}_${tt}`]) && void 0 !== Dt ? Dt : (0, et.h)(Kt.colours);
            return {
              groupName: tt,
              showSwatch: Wt,
              cosmetics: qt.filter((tt => {
                const bt = (0, nt.k)(tt);
                return !bt || jt.toString() === bt[1].toString()
              }))
            }
          }
          return {
            groupName: tt,
            cosmetics: qt,
            showSwatch: Wt
          }
        }));
        ej.set(dt, bt)
      }
      const xj = Array.from(cj.keys()),
        hj = new Map;
      for (const [dt, qt] of Object.entries(ot.c)) {
        const tt = et.d[qt.cosmeticPack],
          jt = (0, Ut.G)(qt.cosmetics, Bj),
          bt = void 0 !== dj(dt);
        (tt.clientSelectable || bt || jt) && ((!tt.purchasable || jt || Nj) && (hj.has(qt.cosmeticPack) || hj.set(qt.cosmeticPack, []), hj.get(qt.cosmeticPack).push([dt, qt])))
      }
      const Zj = Array.from(hj.keys()),
        Pj = Nj ? Kj(Ct, ct, Bj) : [],
        [uj, gj] = (0, dt.useState)(!1);
      return !uj && (Pj.length > 0 || null !== ft) && gj(!0), (0, yt.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === Rt || "nameColour" === Rt) && !(0, It.b)(vj) && (0, yt.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, yt.jsx)(Zt.d, {
            name: "bolt"
          }), Yt((0, Nt.p)(Date.now()).unlockWithKey), Nj && (0, yt.jsx)(Bt.q, {
            onClick: () => {
              wt()
            },
            children: Yt("general:getItNow")
          })]
        }), (0, yt.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === Ct && (0, yt.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, yt.jsx)(Lt, {
              wornOutfit: (0, it.h)(Qj.current),
              onApply: tt => {
                lj(tt, {
                  undoable: !0
                })
              },
              onOverwrite: (tt, jt) => {
                qj({
                  kind: "slot",
                  slot: tt,
                  outfit: jt
                })
              },
              onDelete: tt => {
                qj((jt => "slot" === (null === jt || void 0 === jt ? void 0 : jt.kind) && jt.slot === tt ? null : jt))
              }
            }), Zj.map((tt => {
              const jt = hj.get(tt);
              return (0, yt.jsx)(Ij, {
                pack: tt,
                ownedPacks: Bj,
                showStoreLink: !et.p.includes(tt) && jt.some((tt => {
                  let [, {
                    cosmetics: jt
                  }] = tt;
                  return bj(jt, Bj)
                })),
                children: (0, yt.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: jt.map((tt => {
                    let [jt, {
                      cosmetics: bt
                    }] = tt;
                    const dt = bj(bt, Bj),
                      qt = !dt && function(tt, jt) {
                        return Object.entries(jt).some((jt => {
                          let [bt, dt] = jt;
                          return Jj(tt, bt, dt)
                        }))
                      }(Yj, bt),
                      Kt = dt || qt,
                      Wt = (0, it.c)(bt, ct),
                      Dt = !Wt && (0, it.c)(bt, Qj.current);
                    return (0, yt.jsx)(Vj, {
                      locked: qt,
                      children: (0, yt.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: Jt()("CharacterPresetCard", {
                          CharacterPresetCardActive: Dt,
                          CharacterPresetCardTryingOn: Wt
                        }),
                        onClick: () => {
                          Kt ? function(tt) {
                            (0, it.c)(tt, ct) ? Gt({}): Gt({
                              ...tt
                            })
                          }(bt) : lj(bt, {
                            undoable: !0
                          })
                        },
                        children: [(0, yt.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,ht.j)(jt)})`
                          }
                        }), Kt && (0, yt.jsx)(Zt.d, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, jt)
                  }))
                })
              }, tt)
            }))]
          }), "emote" === Ct && (0, yt.jsx)(Tj, {
            equippedEmoteIds: (0, rt.h)(Qj.current.emote),
            ownedPacks: Bj,
            canBuy: Nj,
            onUpdateLoadout: tt => {
              const jt = (0, rt.j)(tt);
              var bt;
              Qj.current = {
                ...Qj.current,
                emote: jt
              }, Ot.setPlayerCosmetics("emote", jt), Mt(), bt = jt, rj.current = bt, null !== oj.current && clearTimeout(oj.current), oj.current = setTimeout(ij, 350)
            },
            onEmoteSelected: Dj,
            onEquipPreviewSkin: () => {
              ! function(tt, jt) {
                for (const bt of Vt.t)(0, ot.f)(bt) && tt(bt, "skin" === bt ? "skin_preview" : `${bt}_none`, !1);
                jt()
              }(Rj, Mt)
            }
          }), "characters" !== Ct && "emote" !== Ct && (0, yt.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, xj.map((tt => {
              const jt = ej.get(tt);
              return (0, yt.jsx)(Ij, {
                pack: tt,
                ownedPacks: Bj,
                children: jt.map((jt => {
                  var bt;
                  let {
                    groupName: dt,
                    cosmetics: qt,
                    showSwatch: Kt
                  } = jt;
                  const Wt = dt ? null === (bt = et.d[tt].colourGroups) || void 0 === bt ? void 0 : bt[dt] : void 0,
                    Dt = `${tt}_${Rt}_${dt}`;
                  return (0, yt.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [Kt && Wt && (0, yt.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...Wt.colours.map(((tt, jt) => ({
                        color: tt,
                        index: jt
                      })))].sort(((tt, jt) => tt.color.order - jt.color.order)).map((jt => {
                        var bt;
                        let {
                          color: qt,
                          index: Kt
                        } = jt;
                        return (0, yt.jsx)("div", {
                          className: Jt()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (bt = Xt[Dt]) && void 0 !== bt ? bt : (0, et.h)(Wt.colours)) === Kt
                          }),
                          style: {
                            backgroundColor: `rgb(${qt.rbg.join(",")})`
                          },
                          onClick: () => {
                            var jt;
                            Et((tt => ({
                              ...tt,
                              [Dt]: Kt
                            })));
                            const bt = ct[Rt],
                              qt = bt ? (0, nt.n)(Rt, bt) : null,
                              Wt = (null === qt || void 0 === qt ? void 0 : qt.cosmeticPack) === tt,
                              Qt = Wt ? bt : Qj.current[Rt],
                              Ct = Wt ? qt : (0, nt.n)(Rt, Qt);
                            if ((null === Ct || void 0 === Ct ? void 0 : Ct.cosmeticPack) !== tt) return;
                            if ((null !== (jt = null === Ct || void 0 === Ct ? void 0 : Ct.colourGroup) && void 0 !== jt ? jt : null) !== dt) return;
                            const Jt = (0, nt.k)(Qt);
                            if (Jt) {
                              const tt = `${Rt}_${Jt[0]}_${Kt}`;
                              jj(Rt, tt, Bj) || Jj(Yj, Rt, tt) ? Gt((jt => ({
                                ...jt,
                                [Rt]: tt
                              }))) : (Wt && zj(Rt), Rj(Rt, tt, !0))
                            }
                          }
                        }, qt.rbg.join())
                      }))
                    }), qt.map((tt => {
                      const jt = tt === Qj.current[Rt],
                        bt = ct[Rt] === tt,
                        dt = jj(Rt, tt, Bj),
                        qt = !dt && Jj(Yj, Rt, tt),
                        Kt = dt || qt,
                        Wt = Kt || jt ? [] : function(tt, jt, bt) {
                          if ("cape" === tt) {
                            const {
                              needsSuperRankPerks: tt,
                              rank: dt
                            } = pt.g[jt];
                            return [...tt && !(0, It.b)(bt) ? [It.t.rank] : [], ...void 0 === dt || bt.includes(dt) ? [] : [dt]]
                          }
                          return "nameColour" !== tt || (0, kt.Qd)(bt, jt) ? [] : [It.t.rank]
                        }(Rt, tt, vj),
                        Dt = 0 === Wt.length;
                      return (0, yt.jsx)(Vj, {
                        locked: qt,
                        children: (0, yt.jsxs)("div", {
                          "data-pad-focusable": !0,
                          className: Jt()("CharCustomPartWrapper", {
                            SelectedCharCustomPartWrapper: jt && !bt,
                            TryingOnCharCustomPartWrapper: bt,
                            DisabledCharCustomPartWrapper: !Dt,
                            CharCustomPartWrapperProfileEffect: "profileEffect" === Rt
                          }),
                          onClick: () => {
                            if (!Dt) return jt = {
                              aq: Rt,
                              Qq: tt,
                              missingRanks: Wt,
                              playerRanks: vj,
                              canBuy: Nj
                            }, void Ft.NotificationProvider.showCustomPopup({
                              body: tt => (0, yt.jsx)(At, {
                                ...jt,
                                closePopup: tt
                              }),
                              disableExitButton: !0
                            });
                            var jt;
                            if (Kt) Gt((jt => {
                              if (jt[Rt] === tt) {
                                const tt = {
                                  ...jt
                                };
                                return delete tt[Rt], tt
                              }
                              return {
                                ...jt,
                                [Rt]: tt
                              }
                            }));
                            else {
                              var bt;
                              if (ct[Rt] && zj(Rt), tt === Qj.current[Rt]) return;
                              null !== (bt = pj.current) && void 0 !== bt && bt.isReady() && Rj(Rt, tt, !0)
                            }
                          },
                          children: ["profileEffect" === Rt ? (0, yt.jsx)(xt.d, {
                            profileEffect: tt,
                            name: Ot.getPlayerName(),
                            cosmetics: Ot.getPlayerCosmetics()
                          }) : (0, yt.jsx)(gt.c, {
                            aq: Rt,
                            Qq: tt
                          }), Kt && (0, yt.jsx)(Zt.d, {
                            name: "lock",
                            className: "LockedCosmeticIcon"
                          })]
                        })
                      }, tt)
                    }))]
                  }, null !== dt && void 0 !== dt ? dt : "ungrouped")
                }))
              }, tt)
            }))]
          }), (0, yt.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, yt.jsx)(mt.CharacterPreview, {
              ref: pj,
              forcedCosmetics: ct,
              aD: Wj.id,
              emotePlaySeq: Wj.seq,
              nametag: Mj,
              onReady: () => {
                for (const tt of Vt.t) Rj(tt, Qj.current[tt], !1)
              },
              onDrawn: tt => {
                var jt, bt;
                const dt = null === (jt = pj.current) || void 0 === jt || null === (bt = jt.getDevTools()) || void 0 === bt ? void 0 : bt.canvas(),
                  qt = (tt, jt) => 0 === Object.keys(ut.current).length && JSON.stringify(Ot.getPlayerCosmetics()) === tt && nj.current.seq === jt.seq && null === nj.current.id,
                  Dt = JSON.stringify(Ot.getPlayerCosmetics()),
                  Qt = nj.current;
                if (!Kt.l || !tt || void 0 === dt || !qt(Dt, Qt)) return;
                const Ct = (0, Wt.d)(Ot),
                  Jt = pj.current;
                Jt.setNametagShown(!1), (0, Wt.c)(dt, Ct, (() => qt(Dt, Qt))).catch((tt => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", tt)
                })).finally((() => {
                  Jt.setNametagShown(!0)
                }))
              }
            }), uj && (0, yt.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [Pj.length > 0 && (0, yt.jsx)(aj, {
                gets: Pj
              }), ft && (0, yt.jsxs)(Bt.f, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === ft.kind ? lj(ft.outfit, {
                    undoable: !1
                  }) : (st.save(ft.slot, ft.outfit), qj(null))
                },
                children: [(0, yt.jsx)(Zt.d, {
                  name: "rotate-left"
                }), Yt("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  45266: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      CharacterPreview: () => It
    });
    var dt = bt(44),
      qt = bt(3886),
      Kt = bt(1261),
      Wt = bt(3611),
      Dt = bt(35503),
      Qt = bt(4876),
      Ct = bt(1317);
    let Jt = null;
    const Vt = [],
      pt = .6 * Math.PI,
      It = (0, dt.memo)((0, dt.forwardRef)((function(tt, jt) {
        let {
          onReady: bt,
          onDrawn: It,
          onSetupFailed: Tt,
          owner: nt = "other",
          framing: ot = "player",
          forcedCosmetics: rt,
          aD: it,
          emotePlaySeq: Rt,
          turntableFromYaw: zt = null,
          nametag: lt
        } = tt;
        const Bt = (0, dt.useRef)(null),
          {
            width: Yt,
            height: Nt
          } = (0, qt.c)(Bt),
          vt = (0, dt.useRef)({
            width: Yt,
            height: Nt
          });
        vt.current = {
          width: Yt,
          height: Nt
        };
        const Ot = (0, dt.useRef)(null),
          St = (0, dt.useRef)({}),
          Mt = (0, dt.useRef)({}),
          [Ht, ct] = (0, dt.useState)(!1),
          st = (0, dt.useRef)(bt);
        st.current = bt;
        const mt = (0, dt.useRef)(It);
        mt.current = It;
        const et = (0, dt.useRef)(Tt);
        et.current = Tt;
        const Ut = (0, dt.useRef)(null),
          Gt = (0, dt.useRef)(!1),
          xt = (0, dt.useRef)(lt);
        xt.current = lt;
        const ht = (0, dt.useRef)(!0),
          Zt = (0, dt.useRef)(!1),
          Pt = (0, dt.useCallback)((() => {
            const tt = Ot.current;
            if (!tt || !mt.current || Gt.current || !Zt.current) return;
            const jt = {};
            Ut.current = jt, queueMicrotask((() => {
              if (Ut.current !== jt) return;
              const bt = Promise.all(Kt.t.map((jt => tt.untilDrawn(jt)))).then((() => !0), (tt => (console.error("Failed to draw the character preview", tt), !1))),
                dt = new Promise((tt => {
                  setTimeout((() => {
                    tt(!1)
                  }), 1e4)
                }));
              Promise.race([bt, dt]).then((bt => {
                const dt = mt.current;
                Ot.current === tt && Ut.current === jt && !Gt.current && dt && (Gt.current = !0, dt(bt))
              }))
            }))
          }), []);
        return (0, dt.useImperativeHandle)(jt, (() => {
          const tt = (tt, jt) => {
            var bt;
            (St.current[tt] = jt, null !== rt && void 0 !== rt && rt[tt]) || (null === (bt = Ot.current) || void 0 === bt || bt.setCosmetic(tt, jt), Pt())
          };
          return {
            updateCosmetic: tt,
            setAllCosmetics(jt) {
              for (const dt of Kt.t) {
                var bt;
                tt(dt, null !== (bt = jt[dt]) && void 0 !== bt ? bt : (0, Wt.e)(dt))
              }
            },
            isReady() {
              var tt, jt;
              return null !== (tt = null === (jt = Ot.current) || void 0 === jt ? void 0 : jt.isReady()) && void 0 !== tt && tt
            },
            resetCamera() {
              var tt;
              null === (tt = Ot.current) || void 0 === tt || tt.resetCamera()
            },
            setOrbit(tt) {
              var jt;
              null === (jt = Ot.current) || void 0 === jt || jt.setOrbit(tt)
            },
            turnCamera(tt) {
              var jt;
              const bt = Dt.b[ot];
              null === (jt = Ot.current) || void 0 === jt || jt.setOrbit({
                ...bt,
                yaw: bt.yaw + tt
              })
            },
            async ensureReadyForCapture(tt) {
              var jt;
              await (null === (jt = Ot.current) || void 0 === jt ? void 0 : jt.untilDrawn(tt))
            },
            getDevTools() {
              var tt;
              return null !== (tt = Ot.current) && void 0 !== tt && tt.isReady() ? Ot.current.dev : null
            },
            setNametagShown(tt) {
              var jt, bt;
              ht.current = tt, null === (jt = Ot.current) || void 0 === jt || jt.setNametag(tt && null !== (bt = xt.current) && void 0 !== bt ? bt : null)
            }
          }
        }), [rt, ot, Pt]), (0, dt.useEffect)((() => {
          const tt = Qt.d.register(nt);
          let jt = !0;
          const bt = tt => {
            const bt = Ot.current,
              dt = Dt.g.openCharacter(Bt.current, ot);
            if (Ot.current = dt, Jt = dt, bt) {
              bt.close();
              const {
                width: tt,
                height: jt
              } = vt.current;
              tt > 0 && jt > 0 && dt.resize(tt, jt)
            }
            Mt.current = {}, ct(!1), dt.ready.then((() => {
              if (jt && Ot.current === dt)
                if (ct(!0), tt) {
                  dt.resetCamera();
                  for (const tt of Kt.t) {
                    var bt;
                    dt.setCosmetic(tt, null !== (bt = St.current[tt]) && void 0 !== bt ? bt : (0, Wt.e)(tt))
                  }
                } else st.current()
            })).catch((tt => {
              var bt;
              (console.error("Failed to set up the character preview", tt), jt && Ot.current === dt) && (null === (bt = et.current) || void 0 === bt || bt.call(et))
            }))
          };
          bt(!1);
          const dt = {
            reopen: () => {
              bt(!0)
            }
          };
          return Vt.push(dt), () => {
            jt = !1, tt();
            const bt = Ot.current;
            Jt === bt && (bt.resetCamera(), Jt = null), bt.close(), Ot.current = null;
            const qt = Vt.indexOf(dt);
            if (Vt.splice(qt, 1), qt === Vt.length && qt > 0) {
              const tt = Vt[qt - 1];
              queueMicrotask((() => {
                Vt.at(-1) === tt && null === Jt && Dt.g.sharesCharacter() && tt.reopen()
              }))
            }
          }
        }), []), (0, dt.useEffect)((() => {
          Yt <= 0 || Nt <= 0 || Ot.current.resize(Yt, Nt)
        }), [Yt, Nt]), (0, dt.useEffect)((() => {
          if (!Ht) return;
          const tt = Mt.current;
          for (const jt of Kt.t) {
            const bt = null === rt || void 0 === rt ? void 0 : rt[jt],
              dt = tt[jt];
            bt && bt !== dt ? Ot.current.setCosmetic(jt, bt) : !bt && dt && St.current[jt] && Ot.current.setCosmetic(jt, St.current[jt])
          }
          Mt.current = {
            ...rt
          }, Zt.current = !0, Pt()
        }), [rt, Ht, Pt]), (0, dt.useEffect)((() => {
          Ht && Ot.current.playEmote(null !== it && void 0 !== it ? it : null)
        }), [it, Rt, Ht]), (0, dt.useEffect)((() => {
          Ht && ht.current && Ot.current.setNametag(null !== lt && void 0 !== lt ? lt : null)
        }), [lt, Ht]), (0, dt.useEffect)((() => {
          if (!Ht || null === zt) return;
          const tt = Ot.current,
            {
              pitch: jt,
              radius: bt
            } = Dt.b[ot];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return tt.setOrbit({
            yaw: zt + pt,
            pitch: jt,
            radius: bt
          }), () => {
            Jt === tt && tt.resetCamera()
          };
          const dt = performance.now();
          let qt = 0;
          const Kt = Wt => {
            Ot.current === tt && (tt.setOrbit({
              yaw: zt + (Wt - dt) / 6e3 * 2 * Math.PI,
              pitch: jt,
              radius: bt
            }), qt = requestAnimationFrame(Kt))
          };
          return qt = requestAnimationFrame(Kt), () => {
            cancelAnimationFrame(qt), Jt === tt && tt.resetCamera()
          }
        }), [Ht, zt]), (0, Ct.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Bt
        })
      })))
  },
  37795: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt
    });
    var dt = bt(2063),
      qt = bt(1590);
    const Kt = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(tt, jt) {
        tt !== this.userContext && this.sendHeld(), this.userContext = tt;
        for (const [dt, qt] of jt) this.pending.set(dt, qt);
        if (null !== this.timer) return;
        const bt = this.lastSentAt + 1100 - Date.now();
        bt <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), bt), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(tt) {
        const jt = Array.from(this.pending, (tt => {
          let [jt, bt] = tt;
          return {
            aq: jt,
            Qq: bt
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), qt.c.updateCosmetics(tt, jt).catch((tt => {
          console.error("Failed to update cosmetics", tt)
        }))
      }
    };

    function Wt(tt, jt) {
      for (const [bt, dt] of jt) tt.setPlayerCosmetics(bt, dt);
      if (null === dt.gameBridge.latest("connectedGame").websocketUrl) Kt.save(tt, jt);
      else
        for (const [bt, qt] of jt) dt.gameBridge.send("updateMyCosmetic", {
          aq: bt,
          Qq: qt
        })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);