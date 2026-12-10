export const id = 264;
export const ids = [264];
export const modules = {
  53206: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      CharacterCustomisationUI: () => Jt
    });
    var bf = If(77),
      ef = If(3678),
      Lf = If(5810),
      nf = If(5791),
      Ef = If(1299),
      af = If(1303),
      df = If(1293),
      sf = If.n(df),
      Df = If(755),
      zf = If(716),
      uf = If(709),
      Xf = If(440),
      of = If(1379),
      Cf = If(3019),
      wf = If(1903),
      Uf = If(4240),
      Jf = If(6439),
      rf = If(4503),
      Tf = If(2455),
      Of = If(1768),
      kf = If(3887),
      Kf = If(22),
      lf = If(53212),
      Bf = If(1894),
      Qf = If(3013),
      Yf = If(4468),
      Af = If(2945),
      Sf = If(1686);
    If(37471), If(37459), If(4506);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    If(4688);
    var Vf = If(2485),
      jf = If(4525),
      Rf = If(3914),
      Pf = If(4300),
      yf = If(1827),
      mf = If(1990);
    class hf {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(ff) {
        null !== ff && ff !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = ff)
      }
      isFor(ff) {
        return null === this.accountId || this.accountId === ff
      }
      overlay(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ff.map(((ff, If) => {
          var bf, ef;
          return null !== (bf = null !== (ef = this.slots.get(If)) && void 0 !== ef ? ef : tf.get(If)) && void 0 !== bf ? bf : ff
        }))
      }
    }
    class vf extends Pf.c {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new hf;
        super("saved outfits", (async tf => {
          const If = ff.isFor(tf.whamm),
            bf = new Map(ff.slots),
            ef = await yf.d.getSavedOutfits(tf);
          return If ? ff.overlay(ef, bf) : ef
        })), this.unsaved = ff, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ff, tf) {
        var If, bf;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ff)) || this.unsaved.before.set(ff, null !== (If = null === (bf = this.getState().data) || void 0 === bf ? void 0 : bf[ff]) && void 0 !== If ? If : {});
        this.unsaved.slots.set(ff, tf), this.update((If => If.map(((If, bf) => bf === ff ? tf : If)))), this.sending || this.sendUnsaved()
      }
      clear(ff) {
        this.save(ff, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ff = !1;
        for (; this.unsaved.slots.size > 0;) {
          const If = new Map(this.unsaved.slots);
          let bf = this.getState().accountId;
          try {
            const ff = await af.userContextManager.getCurrentUserContext();
            if (bf = ff.whamm, this.unsaved.moveTo(ff.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: tf,
              data: ef
            } = this.getState();
            let Lf = ef;
            tf === ff.whamm && null !== Lf || (Lf = this.unsaved.overlay(await yf.d.getSavedOutfits(ff)), this.refresh()), await yf.d.setSavedOutfits(ff, Lf), this.unsaved.isFor(ff.whamm) && Lf.forEach(((ff, tf) => {
              const bf = this.unsaved.slots.get(tf);
              void 0 === bf || bf === If.get(tf) ? this.unsaved.before.delete(tf) : this.unsaved.before.set(tf, ff)
            }))
          } catch (tf) {
            if (console.error("Failed to save outfits", tf), this.getState().accountId === bf && [...this.unsaved.slots].every((ff => {
                let [tf, bf] = ff;
                return If.get(tf) === bf
              }))) {
              const tf = [...If.values()].every(Jf.i);
              mf.j.showMessage({
                translationKey: tf ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const bf = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ff => ff.map(((ff, tf) => {
                var If;
                return null !== (If = bf.get(tf)) && void 0 !== If ? If : ff
              })))), ff = !0
            }
          }
          for (const [ff, tf] of If) this.unsaved.slots.get(ff) === tf && this.unsaved.slots.delete(ff)
        }
        this.sending = !1, ff && this.refresh()
      }
    }
    const Nf = new vf;
    var Gf = If(1641),
      Zf = If(1474);

    function xf(ff) {
      let {
        wornOutfit: tf,
        onApply: If
      } = ff;
      const {
        t: ef
      } = (0, of.B)(), {
        accountId: Lf,
        data: nf
      } = (0, Pf.h)(Nf, !1), {
        userContext: af
      } = (0, Ef.c)();

      function df(ff) {
        var If;
        (0, Jf.c)(null !== (If = Nf.getState().data) && void 0 !== If ? If : [], tf, ff) ? mf.j.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): Nf.save(ff, tf)
      }
      return (0, bf.useEffect)((() => {
        Nf.ensureLoaded()
      }), []), null === nf || Lf !== af.whamm ? null : (0, Zf.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, Zf.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: ef("homePage:myOutfits")
        }), (0, Zf.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: nf.map(((ff, bf) => {
            const nf = (0, Jf.i)(ff);
            return (0, Zf.jsxs)("div", {
              className: sf()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !nf
              }),
              children: [(0, Zf.jsxs)("div", {
                ...(0, Of.mb)(),
                role: nf ? "button" : "link",
                "data-pad-focusable": !0,
                className: sf()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: nf,
                  CharacterPresetCardActive: !nf && (0, Jf.f)(ff, tf)
                }),
                onClick: () => {
                  nf ? df(bf) : If(ff)
                },
                children: [nf && (0, Zf.jsxs)(Zf.Fragment, {
                  children: [(0, Zf.jsx)(Sf.b, {
                    name: "plus"
                  }), ef("homePage:saveOutfit")]
                }), !nf && (0, Zf.jsxs)(Zf.Fragment, {
                  children: [(0, Zf.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Zf.jsx)(Rf.b, {
                      cosmetics: ff
                    })
                  }), (0, Zf.jsx)(Of.db, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, Jf.f)(tf, ff) || df(bf)
                    },
                    children: ef("general:save")
                  })]
                })]
              }), !nf && (0, Zf.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": ef("general:delete"),
                title: ef("general:delete"),
                onClick: () => {
                  !async function(ff, tf) {
                    const If = await Gf.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: bf,
                        data: ef
                      } = Nf.getState();
                    !0 === If && bf === Lf && null !== ef && (0, Jf.h)(ef[ff], tf) && Nf.clear(ff)
                  }(bf, ff)
                },
                children: (0, Zf.jsx)(Sf.b, {
                  name: "trash-can"
                })
              })]
            }, bf)
          }))
        })]
      })
    }
    var Mf = If(452),
      Wf = If(1645),
      qf = If(2939);

    function gf() {
      (0, qf.k)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function pf(ff) {
      let {
        JL: tf,
        rL: If,
        missingRanks: bf,
        playerRanks: ef,
        canBuy: Lf,
        closePopup: nf
      } = ff;
      const {
        t: Ef
      } = (0, of.B)(), af = (0, kf.v)(Date.now()), df = uf.l.find((ff => ef.includes(ff.rank))), sf = Ef((void 0 === df ? af : (0, kf.r)(df.id)).nameKey), {
        title: Df,
        subtitle: Xf,
        textOpts: Cf,
        soldRankUnlocks: wf
      } = function(ff, tf, If, bf) {
        const ef = ff.find((ff => !(0, uf.g)(uf.l, ff)));
        if (void 0 === ef) return {
          title: If.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === ef) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: bf
            }
          },
          soldRankUnlocks: !1
        };
        const Lf = {
          rank: zf.l[ef].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: tf.some(zf.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Lf,
            subtitle: {
              ...Lf,
              tierRank: bf
            }
          },
          soldRankUnlocks: !1
        }
      }(bf, ef, af, sf), Uf = Lf && wf;
      return (0, Zf.jsx)(Wf.j, {
        className: "RankLockedCosmeticPopup",
        title: Df,
        subtitle: Xf,
        textOpts: Cf,
        confirm: Uf ? {
          text: "general:getItNow",
          onClick: () => {
            nf(), gf()
          }
        } : {
          text: "general:ok",
          onClick: nf
        },
        cancel: Uf ? {
          text: "general:cancel",
          onClick: nf
        } : void 0,
        children: (0, Zf.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Zf.jsx)(jf.e, {
            JL: tf,
            rL: If
          })
        })
      })
    }
    var Ff = If(37501),
      Hf = If(4217);

    function ft(ff, tf) {
      const If = (0, Cf.i)(ff, tf);
      return void 0 === (null === If || void 0 === If ? void 0 : If.colourGroup) ? null : `${If.cosmeticPack}_${ff}_${If.colourGroup}`
    }

    function tt(ff, tf) {
      const If = new Set,
        bf = new Set;
      for (const ef of Object.keys(Cf.e[ff])) {
        const Lf = ft(ff, ef);
        null !== Lf && ((0, Hf.p)(ff, ef, tf) ? bf : If).add(Lf)
      }
      return new Set([...If].filter((ff => bf.has(ff))))
    }

    function It(ff, tf, If) {
      var bf;
      const ef = (0, Cf.i)(ff, tf);
      if (void 0 === (null === ef || void 0 === ef ? void 0 : ef.colourGroup)) return null;
      const Lf = null === (bf = Bf.c[ef.cosmeticPack].colourGroups) || void 0 === bf ? void 0 : bf[ef.colourGroup];
      return !0 !== (null === Lf || void 0 === Lf ? void 0 : Lf.showSwatchSelector) || If.has(ft(ff, tf)) ? null : Lf
    }

    function bt(ff, tf, If, bf) {
      const ef = (0, Cf.l)(ff, tf),
        Lf = (0, Qf.M)(ff, tf, If);
      return !(ef.purchasable && !Lf && !bf) && (ef.clientSelectable || Lf)
    }

    function et(ff, tf, If, bf) {
      const ef = tt(ff, tf),
        Lf = [],
        nf = Object.keys(Cf.e[ff]).sort(((tf, If) => {
          var bf, ef, Lf, nf;
          return (null !== (bf = null === (ef = (0, Cf.i)(ff, tf)) || void 0 === ef ? void 0 : ef.clientIdx) && void 0 !== bf ? bf : 0) - (null !== (Lf = null === (nf = (0, Cf.i)(ff, If)) || void 0 === nf ? void 0 : nf.clientIdx) && void 0 !== Lf ? Lf : 0)
        }));
      for (const af of nf) {
        var Ef;
        if (!bt(ff, af, tf, If)) continue;
        const nf = It(ff, af, ef),
          df = (0, Cf.h)(af);
        if (null === nf || !df) {
          Lf.push({
            rL: af,
            hasColours: !1
          });
          continue
        }
        const sf = (0, Bf.h)(nf.colours),
          Df = null !== (Ef = bf[ft(ff, af)]) && void 0 !== Ef ? Ef : sf;
        (null === (0, Cf.i)(ff, `${ff}_${df[0]}_${Df}`) ? sf : Df).toString() === df[1].toString() && Lf.push({
          rL: af,
          hasColours: !0
        })
      }
      return Lf
    }
    const Lt = CSS.supports("content-visibility", "auto");

    function nt(ff, tf, If) {
      const ef = (0, bf.useRef)(null),
        Lf = (0, bf.useRef)(new Map),
        nf = (0, bf.useRef)(null),
        Ef = (0, bf.useRef)(null),
        [af, df] = (0, bf.useState)(new Set);

      function sf() {
        null !== Ef.current && (cancelAnimationFrame(Ef.current), Ef.current = null)
      }

      function Df(ff, tf, If) {
        if (0 === If) return void(Ef.current = null);
        const bf = ef.current,
          Lf = bf.scrollTop;
        bf.scrollTop += ff.getBoundingClientRect().top - bf.getBoundingClientRect().top;
        const nf = bf.scrollTop === Lf ? tf + 1 : 0;
        Ef.current = nf > 2 ? null : requestAnimationFrame((() => {
          Df(ff, nf, If - 1)
        }))
      }
      return (0, bf.useEffect)((() => {
        if (Lt) return;
        const ff = new Map;
        for (const [If, bf] of Lf.current) ff.set(bf, If);
        const tf = new IntersectionObserver((tf => {
          const If = tf.filter((ff => ff.isIntersecting));
          If.length > 0 && df((tf => {
            const bf = new Set(tf);
            for (const ef of If) bf.add(ff.get(ef.target));
            return bf
          }))
        }), {
          root: ef.current,
          rootMargin: "100% 0px"
        });
        for (const If of ff.keys()) tf.observe(If);
        return () => {
          tf.disconnect()
        }
      }), [ff]), (0, bf.useLayoutEffect)((() => {
        var bf;
        const ef = 0 === tf.seq ? ff[0] : ff.includes(tf.tab) ? tf.tab : null !== (bf = nf.current) && void 0 !== bf ? bf : ff[0];
        nf.current = ef, If(ef);
        const Ef = Lf.current.get(tf.tab);
        return 0 !== tf.seq && Ef && Df(Ef, 0, 30), sf
      }), [tf]), {
        listRef: ef,
        listProps: {
          onScroll: function() {
            if (null !== Ef.current) return;
            const tf = ef.current,
              bf = tf.getBoundingClientRect().top,
              af = tf.scrollTop + tf.clientHeight >= tf.scrollHeight - 2;
            let df = ff[0];
            for (const If of ff) {
              const ff = Lf.current.get(If);
              ff && (af || ff.getBoundingClientRect().top <= bf + 48) && (df = If)
            }
            df !== nf.current && (nf.current = df, If(df))
          },
          onWheel: sf,
          onTouchStart: sf,
          onPointerDown: sf,
          onKeyDown: sf
        },
        isSectionDrawn: ff => Lt || af.has(ff),
        sectionRef: ff => tf => {
          tf ? Lf.current.set(ff, tf) : Lf.current.delete(ff)
        }
      }
    }
    var Et = If(3025),
      dt = If(4520),
      ct = If(1651);

    function st(ff) {
      let {
        emotes: tf,
        equippedEmoteIds: If,
        ownedPacks: bf,
        onUpdateLoadout: ef,
        onEmoteSelected: Lf,
        onEquipPreviewSkin: nf
      } = ff;
      const {
        t: Ef
      } = (0, of.B)(), af = new Set(If), df = If.length >= Df.l;
      return (0, Zf.jsxs)(Zf.Fragment, {
        children: [!1, (0, Zf.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Zf.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Ef("emotes:equippedCount", {
              count: If.length,
              max: Df.l
            })
          }), (0, Zf.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Ef("emotes:loadoutHint")
          })]
        }), (0, Zf.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: tf.map((ff => {
            var tf, nf;
            let {
              rL: Df
            } = ff;
            const zf = Df,
              uf = If.indexOf(zf),
              Xf = -1 !== uf,
              of = (0, Hf.p)("emote", zf, bf),
              Cf = of || !Xf && df;
            return (0, Zf.jsxs)("div", {
              className: sf()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: Xf
              }),
              onClick: () => {
                Lf(zf)
              },
              children: [(0, Zf.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, Zf.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,dt.g)("emote",zf)})`
                  },
                  "aria-hidden": !0
                }), (0, Zf.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (tf = null === (nf = (0, Et.g)(zf)) || void 0 === nf ? void 0 : nf.displayName) && void 0 !== tf ? tf : zf
                })]
              }), (0, Zf.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [Xf && (0, Zf.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: uf + 1
                }), of && (0, Zf.jsx)(Sf.b, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, Zf.jsx)(ct.c, {
                  tooltipInner: (0, Zf.jsx)(Zf.Fragment, {
                    children: Ef(Xf ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, Zf.jsx)("div", {
                    className: sf()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Cf,
                      EmoteCustomPartToggleEquipped: Xf
                    }),
                    onClick: ff => {
                      ff.stopPropagation(), Cf || function(ff) {
                        af.has(ff) ? ef(If.filter((tf => tf !== ff))) : df || ef([...If, ff])
                      }(zf)
                    },
                    children: (0, Zf.jsx)(Sf.b, {
                      name: Xf ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, zf)
          }))
        })]
      })
    }

    function Dt(ff) {
      var tf;
      let {
        JL: If,
        rL: bf,
        colourGroup: ef,
        onPickColour: Lf
      } = ff;
      const nf = null === (tf = (0, Cf.h)(bf)) || void 0 === tf ? void 0 : tf[1].toString(),
        Ef = ef.colours.map(((ff, tf) => ({
          colour: ff,
          index: tf
        }))).sort(((ff, tf) => ff.colour.order - tf.colour.order));
      return (0, Zf.jsxs)("div", {
        className: "CharCustomisationPiecePanel",
        children: [(0, Zf.jsx)(Sf.b, {
          className: "CharCustomisationPiecePanelIcon",
          name: Xf.K[If]
        }), (0, Zf.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: Ef.map((ff => {
            let {
              colour: tf,
              index: If
            } = ff;
            return (0, Zf.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${If+1}`,
              className: sf()("CosmeticColorOption", {
                CosmeticColorOptionSelected: nf === If.toString()
              }),
              style: {
                backgroundColor: `rgb(${tf.rbg.join(",")})`
              },
              onClick: () => {
                Lf(If)
              }
            }, tf.rbg.join())
          }))
        })]
      })
    }
    var zt = If(4429),
      ut = If(3737);
    const Xt = {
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

    function ot(ff) {
      let {
        get: {
          kind: tf,
          pack: If
        }
      } = ff;
      const {
        t: bf
      } = (0, of.B)();
      return (0, Zf.jsxs)(Of.T, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, zt.f)(If, "triedOnGet")
        },
        children: [(0, Zf.jsx)(Sf.b, {
          name: "store"
        }), "characters" === tf ? bf("homePage:getPack", {
          name: (0, ut.j)(If)
        }) : bf(Xt[tf])]
      })
    }
    var Ct = If(4225);

    function wt(ff) {
      let {
        locked: tf,
        children: If
      } = ff;
      return tf ? (0, Zf.jsx)(Ut, {
        children: If
      }) : If
    }

    function Ut(ff) {
      var tf;
      let {
        children: If
      } = ff;
      const {
        t: bf
      } = (0, of.B)(), {
        userContext: ef
      } = (0, Ef.c)(), Lf = null !== (tf = ef.dailyDrop) && void 0 !== tf && tf.hidden ? bf("dailyDrop:lockedFromHidden") : bf("dailyDrop:lockedFrom");
      return (0, Zf.jsx)(ct.c, {
        tooltipInner: (0, Zf.jsx)(Zf.Fragment, {
          children: Lf
        }),
        children: If
      })
    }
    const Jt = (0, bf.memo)((function(ff) {
      var tf, If;
      let {
        sections: df,
        jump: Pf,
        onSectionShown: yf
      } = ff;
      const {
        t: mf
      } = (0, of.B)(), {
        userContext: hf,
        isUserContextUpdating: vf
      } = (0, Ef.c)(), Nf = (0, ef.e)(), {
        gameState: Wf
      } = (0, Kf.m)(["gameState"]), [qf, bt] = (0, bf.useState)({}), Lt = (0, bf.useRef)(qf);
      Lt.current = qf;
      const [Et, dt] = (0, bf.useState)({}), [ct, zt] = (0, bf.useState)(null), {
        previewEmote: ut,
        triggerEmote: Xt
      } = (0, rf.e)(), Ut = (0, bf.useRef)(Df.t.reduce(((ff, tf) => (ff[tf] = (0, Uf.c)(tf), ff)), {})), Jt = (0, bf.useRef)(!1), rt = (0, bf.useRef)(null), {
        listRef: Tt,
        listProps: Ot,
        isSectionDrawn: kt,
        sectionRef: Kt
      } = nt(df, Pf, yf), [lt, Bt] = (0, bf.useState)(!1), Qt = (0, bf.useRef)(ut);
      Qt.current = ut;
      const Yt = (0, bf.useRef)(null),
        At = (0, bf.useRef)(null);

      function St() {
        null !== Yt.current && (clearTimeout(Yt.current), Yt.current = null);
        const ff = At.current;
        null !== ff && (At.current = null, (0, Ff.d)(hf, [
          ["emote", ff]
        ]))
      }

      function Vt(ff, tf, If) {
        var bf;
        Ut.current = {
          ...Ut.current,
          [ff]: tf
        }, Nf(), If && (0, Ff.d)(hf, [
          [ff, tf]
        ]);
        const ef = (0, Cf.h)(tf),
          Lf = ft(ff, tf);
        ef && null !== Lf && dt((ff => ({
          ...ff,
          [Lf]: parseInt(ef[1])
        }))), null !== (bf = rt.current) && void 0 !== bf && bf.isReady() && rt.current.updateCosmetic(ff, tf)
      }

      function jt(ff) {
        bt((tf => {
          const If = {
            ...tf
          };
          return delete If[ff], If
        }))
      }

      function Rt(ff) {
        Object.keys(qf).length > 0 && bt({});
        const tf = (0, Hf.i)(ff, Ut.current, Pt, mt);
        for (const [If, bf] of tf) Vt(If, bf, !1);
        tf.length > 0 && (0, Ff.d)(hf, tf)
      }(0, Tf.c)("cosmeticsUpdated", (ff => {
        let tf = !1;
        for (const {
            local: If,
            JL: bf,
            rL: ef
          }
          of ff) {
          if (!If) return;
          tf = !0, Jt.current || Vt(bf, ef, !1), Nf()
        }
        tf && (Jt.current = !0)
      })), (0, bf.useEffect)((() => {
        if (!vf) {
          for (const [ff, tf] of Object.entries(hf.getPlayerCosmetics())) Vt(ff, tf, !1);
          Nf()
        }
      }), [vf]), (0, bf.useEffect)((() => () => {
        St()
      }), []);
      const Pt = hf.getOwnedCosmeticPacks(),
        yt = (0, Ct.d)(hf.dailyDrop, Pt),
        mt = (ff, tf) => (0, Ct.h)(yt, ff, tf),
        ht = (0, Vf.usePurchasesAllowed)(),
        vt = (0, bf.useMemo)((() => {
          const ff = new Map;
          for (const tf of df) "characters" !== tf && ff.set(tf, et(tf, Pt, ht, Et));
          return ff
        }), [df, Pt, ht, Et]),
        Nt = hf.getPlayerRanks(),
        Gt = hf === af.NULL_USER_CONTEXT ? "" : hf.getPlayerName(),
        Zt = null !== (tf = null !== (If = qf.nameColour) && void 0 !== If ? If : hf.getPlayerCosmetics().nameColour) && void 0 !== tf ? tf : zf.d,
        xt = (0, bf.useMemo)((() => ({
          name: Gt,
          ranks: Nt,
          nameColour: Zt
        })), [Gt, Nt, Zt]),
        it = Object.entries(wf.b).filter((ff => {
          let [tf, If] = ff;
          const bf = Bf.c[If.cosmeticPack],
            ef = (0, Qf.I)(If.cosmetics, Pt) || (0, Hf.u)(If.cosmetics, Pt),
            Lf = void 0 !== (0, Hf.c)(tf);
          return !!(bf.clientSelectable || Lf || ef) && !((bf.purchasable || Lf) && !ef && !ht)
        })),
        Mt = "piece" === (null === ct || void 0 === ct ? void 0 : ct.kind) ? ct : null,
        Wt = null !== Mt && qf[Mt.JL] === Mt.rL,
        qt = null !== Mt && !Wt && Ut.current[Mt.JL] === Mt.rL,
        gt = null === Mt ? null : function(ff, tf, If) {
          return It(ff, tf, tt(ff, If))
        }(Mt.JL, Mt.rL, Pt),
        pt = (Wt || qt) && null !== gt ? Mt : null,
        Ft = ht && null !== ct ? (0, Hf.d)(ct, Pt) : null;

      function Ht(ff, tf) {
        let {
          JL: If,
          rL: bf
        } = ff;
        const ef = `${If}_${(0,Cf.h)(bf)[0]}_${tf}`;
        dt((ff => ({
          ...ff,
          [ft(If, bf)]: tf
        }))), zt({
          kind: "piece",
          JL: If,
          rL: ef
        }), ((ff, tf) => (0, Hf.p)(ff, tf, Pt) || mt(ff, tf))(If, ef) ? bt((ff => ({
          ...ff,
          [If]: ef
        }))) : (qf[If] && jt(If), Vt(If, ef, !0))
      }

      function fI(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const bf = tf === Ut.current[ff],
          ef = qf[ff] === tf,
          Lf = (0, Hf.p)(ff, tf, Pt),
          nf = !Lf && (0, Ct.h)(yt, ff, tf),
          Ef = Lf || nf,
          af = Ef || bf ? [] : function(ff, tf, If) {
            if ("cape" === ff) {
              const {
                needsSuperRankPerks: ff,
                rank: bf
              } = zf.k[tf];
              return [...ff && !(0, uf.c)(If) ? [uf.p.rank] : [], ...void 0 === bf || If.includes(bf) ? [] : [bf]]
            }
            return "nameColour" !== ff || (0, Mf.pd)(If, tf) ? [] : [uf.p.rank]
          }(ff, tf, Nt),
          df = 0 === af.length;
        return (0, Zf.jsx)(wt, {
          locked: nf,
          children: (0, Zf.jsxs)("div", {
            "data-pad-focusable": !0,
            className: sf()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: bf && !ef,
              TryingOnCharCustomPartWrapper: ef,
              DisabledCharCustomPartWrapper: !df,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ff
            }),
            onClick: () => {
              if (!df) return If = {
                JL: ff,
                rL: tf,
                missingRanks: af,
                playerRanks: Nt,
                canBuy: ht
              }, void Gf.NotificationProvider.showCustomPopup({
                body: ff => (0, Zf.jsx)(pf, {
                  ...If,
                  closePopup: ff
                }),
                disableExitButton: !0
              });
              var If;
              if (zt({
                  kind: "piece",
                  JL: ff,
                  rL: tf
                }), Ef) bt((If => {
                if (If[ff] === tf) {
                  const tf = {
                    ...If
                  };
                  return delete tf[ff], tf
                }
                return {
                  ...If,
                  [ff]: tf
                }
              }));
              else {
                var bf;
                if (qf[ff] && jt(ff), tf === Ut.current[ff]) return;
                (lt || null !== (bf = rt.current) && void 0 !== bf && bf.isReady()) && Vt(ff, tf, !0)
              }
            },
            children: ["profileEffect" === ff && (0, Zf.jsx)(Yf.d, {
              profileEffect: tf,
              name: hf.getPlayerName(),
              cosmetics: hf.getPlayerCosmetics()
            }), "profileEffect" !== ff && (0, Zf.jsx)(jf.e, {
              JL: ff,
              rL: tf
            }), Ef && (0, Zf.jsx)(Sf.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), If && (0, Zf.jsx)(Sf.b, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, tf)
      }

      function tI() {
        return (0, Zf.jsxs)(Zf.Fragment, {
          children: [!1, (0, Zf.jsx)(xf, {
            wornOutfit: (0, Jf.l)(Ut.current),
            onApply: ff => {
              Rt(ff)
            }
          }), (0, Zf.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: it.map((ff => {
              let [tf, If] = ff;
              const {
                cosmetics: bf
              } = If, ef = (0, wf.f)(If), Lf = (0, Hf.q)(bf, Pt), nf = !Lf && function(ff, tf) {
                return Object.entries(tf).some((tf => {
                  let [If, bf] = tf;
                  return (0, Ct.h)(ff, If, bf)
                }))
              }(yt, bf), Ef = Lf || nf, af = (0, Jf.f)(ef, qf), df = !af && (0, Jf.f)(bf, Ut.current);
              return (0, Zf.jsx)(wt, {
                locked: nf,
                children: (0, Zf.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: sf()("CharacterPresetCard", {
                    CharacterPresetCardActive: df,
                    CharacterPresetCardTryingOn: af
                  }),
                  onClick: () => {
                    zt({
                      kind: "characters",
                      setName: tf
                    }), Ef && !(0, Hf.u)(bf, Pt) ? function(ff) {
                      (0, Jf.f)(ff, qf) ? bt({}): bt({
                        ...ff
                      })
                    }(ef) : Rt(ef)
                  },
                  children: [(0, Zf.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,Af.j)(tf)})`
                    }
                  }), Ef && (0, Zf.jsx)(Sf.b, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, tf)
            }))
          }), it.map((ff => {
            let [tf, {
              cosmetics: If
            }] = ff;
            return (0, Hf.u)(If, Pt) && (0, Zf.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Hf.b)(If).map((ff => {
                let [tf, If] = ff;
                return fI(tf, If)
              }))
            }, tf)
          }))]
        })
      }

      function II(ff) {
        return (0, Zf.jsxs)(Zf.Fragment, {
          children: [("cape" === ff || "nameColour" === ff) && !(0, uf.c)(Nt) && (0, Zf.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, Zf.jsx)(kf.k, {}), mf((0, kf.v)(Date.now()).unlockWithKey), ht && (0, Zf.jsx)(Of.q, {
              onClick: () => {
                gf()
              },
              children: mf("general:getItNow")
            })]
          }), "characters" === ff && tI(), "emote" === ff && (0, Zf.jsx)(st, {
            emotes: vt.get("emote"),
            equippedEmoteIds: (0, Hf.m)(Ut.current.emote, Pt, mt),
            ownedPacks: Pt,
            onUpdateLoadout: ff => {
              const tf = (0, Uf.n)(ff);
              var If;
              Ut.current = {
                ...Ut.current,
                emote: tf
              }, hf.setPlayerCosmetics("emote", tf), Nf(), If = tf, At.current = If, null !== Yt.current && clearTimeout(Yt.current), Yt.current = setTimeout(St, 350)
            },
            onEmoteSelected: ff => {
              Xt(ff), zt({
                kind: "piece",
                JL: "emote",
                rL: ff
              })
            },
            onEquipPreviewSkin: () => {
              ! function(ff, tf) {
                for (const If of Df.t)(0, wf.h)(If) && ff(If, "skin" === If ? "skin_preview" : `${If}_none`, !1);
                tf()
              }(Vt, Nf)
            }
          }), "characters" !== ff && "emote" !== ff && (tf = ff, (0, Zf.jsxs)(Zf.Fragment, {
            children: [!1, (0, Zf.jsx)("div", {
              className: sf()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === tf
              }),
              children: vt.get(tf).map((ff => {
                let {
                  rL: If,
                  hasColours: bf
                } = ff;
                return fI(tf, If, bf)
              }))
            })]
          }))]
        });
        var tf
      }
      return (0, Zf.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, Zf.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, Zf.jsx)("div", {
            ref: Tt,
            className: "CharCustomisPartSelectorWrapper",
            ...Ot,
            children: df.map((ff => (0, Zf.jsxs)("section", {
              ref: Kt(ff),
              className: sf()("CharCustomisationSection", {
                CharCustomisationSectionPending: !kt(ff)
              }),
              children: [(0, Zf.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, Zf.jsx)(Sf.b, {
                  name: Xf.K[ff]
                }), mf(Xf.M[ff])]
              }), kt(ff) && II(ff)]
            }, ff)))
          }), (0, Zf.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [lt && (0, Zf.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, Zf.jsx)(Rf.b, {
                cosmetics: {
                  ...Ut.current,
                  ...qf
                }
              })
            }), !lt && (0, Zf.jsx)(lf.CharacterPreview, {
              ref: rt,
              forcedCosmetics: qf,
              uc: ut.id,
              emotePlaySeq: ut.seq,
              nametag: xt,
              onReady: () => {
                for (const ff of Df.t) Vt(ff, Ut.current[ff], !1)
              },
              onDrawn: ff => {
                var tf, If;
                const bf = null === (tf = rt.current) || void 0 === tf || null === (If = tf.getDevTools()) || void 0 === If ? void 0 : If.canvas(),
                  ef = (ff, tf) => 0 === Object.keys(Lt.current).length && JSON.stringify(hf.getPlayerCosmetics()) === ff && Qt.current.seq === tf.seq && null === Qt.current.id,
                  Ef = JSON.stringify(hf.getPlayerCosmetics()),
                  af = Qt.current;
                if (!Lf.m || !ff || void 0 === bf || !ef(Ef, af)) return;
                const df = (0, nf.e)(hf),
                  sf = rt.current.hideNametag();
                (0, nf.b)(bf, df, (() => ef(Ef, af))).catch((ff => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", ff)
                })).finally(sf)
              },
              onSetupFailed: () => {
                Bt(!0)
              }
            }), null !== pt && (0, Zf.jsx)(Dt, {
              JL: pt.JL,
              rL: pt.rL,
              colourGroup: gt,
              onPickColour: ff => {
                Ht(pt, ff)
              }
            }), null !== Ft && (0, Zf.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, Zf.jsx)(ot, {
                get: Ft
              })
            })]
          })]
        })
      })
    }))
  },
  37501: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf
    });
    var bf = If(2412),
      ef = If(1827);
    const Lf = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ff, tf) {
        ff !== this.userContext && this.sendHeld(), this.userContext = ff;
        for (const [bf, ef] of tf) this.pending.set(bf, ef);
        if (null !== this.timer) return;
        const If = this.lastSentAt + 1100 - Date.now();
        If <= 0 ? this.send(ff) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), If), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ff) {
        const tf = Array.from(this.pending, (ff => {
          let [tf, If] = ff;
          return {
            JL: tf,
            rL: If
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), ef.d.updateCosmetics(ff, tf).catch((ff => {
          console.error("Failed to update cosmetics", ff)
        }))
      }
    };

    function nf(ff, tf) {
      for (const [If, bf] of tf) ff.setPlayerCosmetics(If, bf);
      if (null === bf.gameBridge.latest("connectedGame").websocketUrl) Lf.save(ff, tf);
      else
        for (const [If, ef] of tf) bf.gameBridge.send("updateMyCosmetic", {
          JL: If,
          rL: ef
        })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);