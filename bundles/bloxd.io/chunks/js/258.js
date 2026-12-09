export const id = 258;
export const ids = [258, 654];
export const modules = {
  56890: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CharacterCustomisationUI: () => PQ
    });
    var le = je(69),
      Me = je(3622),
      ae = je(5629),
      Re = je(5614),
      ne = je(1333),
      Ye = je(1336),
      re = je(1315),
      oe = je.n(re),
      Ke = je(767),
      ie = je(706),
      Ae = je(693),
      we = je(439),
      fe = je(1412),
      Ne = je(2913),
      Pe = je(1902),
      me = je(4140),
      pe = je(40455),
      ce = je(4416),
      ve = je(2434),
      Se = je(1768),
      he = je(3793),
      Ge = je(20),
      Fe = je(56896),
      ge = je(1893),
      te = je(2906),
      Be = je(4393),
      ze = je(2848),
      Le = je(1676);
    je(37185), je(37179), je(4423);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    je(4632);
    var Te = je(2474),
      Ue = je(4442),
      qe = je(3830),
      Je = je(4210),
      We = je(1837),
      Ce = je(1987);
    class ye {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(ee) {
        null !== ee && ee !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = ee)
      }
      isFor(ee) {
        return null === this.accountId || this.accountId === ee
      }
      overlay(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ee.map(((ee, je) => {
          var le, Me;
          return null !== (le = null !== (Me = this.slots.get(je)) && void 0 !== Me ? Me : Qe.get(je)) && void 0 !== le ? le : ee
        }))
      }
    }
    class Ie extends Je.b {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new ye;
        super("saved outfits", (async Qe => {
          const je = ee.isFor(Qe.whamm),
            le = new Map(ee.slots),
            Me = await We.b.getSavedOutfits(Qe);
          return je ? ee.overlay(Me, le) : Me
        })), this.unsaved = ee, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ee, Qe) {
        var je, le;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ee)) || this.unsaved.before.set(ee, null !== (je = null === (le = this.getState().data) || void 0 === le ? void 0 : le[ee]) && void 0 !== je ? je : {});
        this.unsaved.slots.set(ee, Qe), this.update((je => je.map(((je, le) => le === ee ? Qe : je)))), this.sending || this.sendUnsaved()
      }
      clear(ee) {
        this.save(ee, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ee = !1;
        for (; this.unsaved.slots.size > 0;) {
          const je = new Map(this.unsaved.slots);
          let le = this.getState().accountId;
          try {
            const ee = await Ye.userContextManager.getCurrentUserContext();
            if (le = ee.whamm, this.unsaved.moveTo(ee.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Qe,
              data: Me
            } = this.getState();
            let ae = Me;
            Qe === ee.whamm && null !== ae || (ae = this.unsaved.overlay(await We.b.getSavedOutfits(ee)), this.refresh()), await We.b.setSavedOutfits(ee, ae), this.unsaved.isFor(ee.whamm) && ae.forEach(((ee, Qe) => {
              const le = this.unsaved.slots.get(Qe);
              void 0 === le || le === je.get(Qe) ? this.unsaved.before.delete(Qe) : this.unsaved.before.set(Qe, ee)
            }))
          } catch (Qe) {
            if (console.error("Failed to save outfits", Qe), this.getState().accountId === le && [...this.unsaved.slots].every((ee => {
                let [Qe, le] = ee;
                return je.get(Qe) === le
              }))) {
              const Qe = [...je.values()].every(pe.h);
              Ce.h.showMessage({
                translationKey: Qe ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const le = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ee => ee.map(((ee, Qe) => {
                var je;
                return null !== (je = le.get(Qe)) && void 0 !== je ? je : ee
              })))), ee = !0
            }
          }
          for (const [ee, Qe] of je) this.unsaved.slots.get(ee) === Qe && this.unsaved.slots.delete(ee)
        }
        this.sending = !1, ee && this.refresh()
      }
    }
    const He = new Ie;
    var se = je(1638),
      be = je(1515);

    function de(ee) {
      let {
        wornOutfit: Qe,
        onApply: je
      } = ee;
      const {
        t: Me
      } = (0, fe.F)(), {
        accountId: ae,
        data: Re
      } = (0, Je.h)(He, !1), {
        userContext: Ye
      } = (0, ne.c)();

      function re(ee) {
        var je;
        (0, pe.b)(null !== (je = He.getState().data) && void 0 !== je ? je : [], Qe, ee) ? Ce.h.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): He.save(ee, Qe)
      }
      return (0, le.useEffect)((() => {
        He.ensureLoaded()
      }), []), null === Re || ae !== Ye.whamm ? null : (0, be.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, be.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: Me("homePage:myOutfits")
        }), (0, be.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Re.map(((ee, le) => {
            const Re = (0, pe.h)(ee);
            return (0, be.jsxs)("div", {
              className: oe()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Re
              }),
              children: [(0, be.jsxs)("div", {
                ...(0, Se.gb)(),
                role: Re ? "button" : "link",
                "data-pad-focusable": !0,
                className: oe()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Re,
                  CharacterPresetCardActive: !Re && (0, pe.f)(ee, Qe)
                }),
                onClick: () => {
                  Re ? re(le) : je(ee)
                },
                children: [Re && (0, be.jsxs)(be.Fragment, {
                  children: [(0, be.jsx)(Le.e, {
                    name: "plus"
                  }), Me("homePage:saveOutfit")]
                }), !Re && (0, be.jsxs)(be.Fragment, {
                  children: [(0, be.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, be.jsx)(qe.d, {
                      cosmetics: ee
                    })
                  }), (0, be.jsx)(Se.$, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, pe.f)(Qe, ee) || re(le)
                    },
                    children: Me("general:save")
                  })]
                })]
              }), !Re && (0, be.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Me("general:delete"),
                title: Me("general:delete"),
                onClick: () => {
                  !async function(ee, Qe) {
                    const je = await se.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: le,
                        data: Me
                      } = He.getState();
                    !0 === je && le === ae && null !== Me && (0, pe.g)(Me[ee], Qe) && He.clear(ee)
                  }(le, ee)
                },
                children: (0, be.jsx)(Le.e, {
                  name: "trash-can"
                })
              })]
            }, le)
          }))
        })]
      })
    }
    var ke = je(450),
      Oe = je(1645),
      Xe = je(2839);

    function xe() {
      (0, Xe.q)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function Ee(ee) {
      let {
        Ul: Qe,
        ql: je,
        missingRanks: le,
        playerRanks: Me,
        canBuy: ae,
        closePopup: Re
      } = ee;
      const {
        t: ne
      } = (0, fe.F)(), Ye = (0, he.n)(Date.now()), re = Ae.i.find((ee => Me.includes(ee.rank))), oe = ne((void 0 === re ? Ye : (0, he.i)(re.id)).nameKey), {
        title: Ke,
        subtitle: we,
        textOpts: Ne,
        soldRankUnlocks: Pe
      } = function(ee, Qe, je, le) {
        const Me = ee.find((ee => !(0, Ae.e)(Ae.i, ee)));
        if (void 0 === Me) return {
          title: je.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Me) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: le
            }
          },
          soldRankUnlocks: !1
        };
        const ae = {
          rank: ie.h[Me].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Qe.some(ie.n) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: ae,
            subtitle: {
              ...ae,
              tierRank: le
            }
          },
          soldRankUnlocks: !1
        }
      }(le, Me, Ye, oe), me = ae && Pe;
      return (0, be.jsx)(Oe.i, {
        className: "RankLockedCosmeticPopup",
        title: Ke,
        subtitle: we,
        textOpts: Ne,
        confirm: me ? {
          text: "general:getItNow",
          onClick: () => {
            Re(), xe()
          }
        } : {
          text: "general:ok",
          onClick: Re
        },
        cancel: me ? {
          text: "general:cancel",
          onClick: Re
        } : void 0,
        children: (0, be.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, be.jsx)(Ue.d, {
            Ul: Qe,
            ql: je
          })
        })
      })
    }
    var Ve = je(37220),
      ue = je(4119);

    function Ze(ee, Qe) {
      const je = (0, Ne.m)(ee, Qe);
      return void 0 === (null === je || void 0 === je ? void 0 : je.colourGroup) ? null : `${je.cosmeticPack}_${ee}_${je.colourGroup}`
    }

    function De(ee, Qe) {
      const je = new Set,
        le = new Set;
      for (const Me of Object.keys(Ne.g[ee])) {
        const ae = Ze(ee, Me);
        null !== ae && ((0, ue.r)(ee, Me, Qe) ? le : je).add(ae)
      }
      return new Set([...je].filter((ee => le.has(ee))))
    }

    function eQ(ee, Qe, je) {
      var le;
      const Me = (0, Ne.m)(ee, Qe);
      if (void 0 === (null === Me || void 0 === Me ? void 0 : Me.colourGroup)) return null;
      const ae = null === (le = ge.d[Me.cosmeticPack].colourGroups) || void 0 === le ? void 0 : le[Me.colourGroup];
      return !0 !== (null === ae || void 0 === ae ? void 0 : ae.showSwatchSelector) || je.has(Ze(ee, Qe)) ? null : ae
    }

    function QQ(ee, Qe, je, le) {
      const Me = (0, Ne.p)(ee, Qe),
        ae = (0, te.G)(ee, Qe, je);
      return !(Me.purchasable && !ae && !le) && (Me.clientSelectable || ae)
    }

    function jQ(ee, Qe, je, le) {
      const Me = De(ee, Qe),
        ae = [],
        Re = Object.keys(Ne.g[ee]).sort(((Qe, je) => {
          var le, Me, ae, Re;
          return (null !== (le = null === (Me = (0, Ne.m)(ee, Qe)) || void 0 === Me ? void 0 : Me.clientIdx) && void 0 !== le ? le : 0) - (null !== (ae = null === (Re = (0, Ne.m)(ee, je)) || void 0 === Re ? void 0 : Re.clientIdx) && void 0 !== ae ? ae : 0)
        }));
      for (const Ye of Re) {
        var ne;
        if (!QQ(ee, Ye, Qe, je)) continue;
        const Re = eQ(ee, Ye, Me),
          re = (0, Ne.k)(Ye);
        if (null === Re || !re) {
          ae.push({
            ql: Ye,
            hasColours: !1
          });
          continue
        }
        const oe = (0, ge.g)(Re.colours),
          Ke = null !== (ne = le[Ze(ee, Ye)]) && void 0 !== ne ? ne : oe;
        (null === (0, Ne.m)(ee, `${ee}_${re[0]}_${Ke}`) ? oe : Ke).toString() === re[1].toString() && ae.push({
          ql: Ye,
          hasColours: !0
        })
      }
      return ae
    }
    const lQ = CSS.supports("content-visibility", "auto");

    function MQ(ee, Qe, je) {
      const Me = (0, le.useRef)(null),
        ae = (0, le.useRef)(new Map),
        Re = (0, le.useRef)(null),
        ne = (0, le.useRef)(null),
        [Ye, re] = (0, le.useState)(new Set);

      function oe() {
        null !== ne.current && (cancelAnimationFrame(ne.current), ne.current = null)
      }

      function Ke(ee, Qe, je) {
        if (0 === je) return void(ne.current = null);
        const le = Me.current,
          ae = le.scrollTop;
        le.scrollTop += ee.getBoundingClientRect().top - le.getBoundingClientRect().top;
        const Re = le.scrollTop === ae ? Qe + 1 : 0;
        ne.current = Re > 2 ? null : requestAnimationFrame((() => {
          Ke(ee, Re, je - 1)
        }))
      }
      return (0, le.useEffect)((() => {
        if (lQ) return;
        const ee = new Map;
        for (const [je, le] of ae.current) ee.set(le, je);
        const Qe = new IntersectionObserver((Qe => {
          const je = Qe.filter((ee => ee.isIntersecting));
          je.length > 0 && re((Qe => {
            const le = new Set(Qe);
            for (const Me of je) le.add(ee.get(Me.target));
            return le
          }))
        }), {
          root: Me.current,
          rootMargin: "100% 0px"
        });
        for (const je of ee.keys()) Qe.observe(je);
        return () => {
          Qe.disconnect()
        }
      }), [ee]), (0, le.useLayoutEffect)((() => {
        var le;
        const Me = 0 === Qe.seq ? ee[0] : ee.includes(Qe.tab) ? Qe.tab : null !== (le = Re.current) && void 0 !== le ? le : ee[0];
        Re.current = Me, je(Me);
        const ne = ae.current.get(Qe.tab);
        return 0 !== Qe.seq && ne && Ke(ne, 0, 30), oe
      }), [Qe]), {
        listRef: Me,
        listProps: {
          onScroll: function() {
            if (null !== ne.current) return;
            const Qe = Me.current,
              le = Qe.getBoundingClientRect().top,
              Ye = Qe.scrollTop + Qe.clientHeight >= Qe.scrollHeight - 2;
            let re = ee[0];
            for (const je of ee) {
              const ee = ae.current.get(je);
              ee && (Ye || ee.getBoundingClientRect().top <= le + 48) && (re = je)
            }
            re !== Re.current && (Re.current = re, je(re))
          },
          onWheel: oe,
          onTouchStart: oe,
          onPointerDown: oe,
          onKeyDown: oe
        },
        isSectionDrawn: ee => lQ || Ye.has(ee),
        sectionRef: ee => Qe => {
          Qe ? ae.current.set(ee, Qe) : ae.current.delete(ee)
        }
      }
    }
    var aQ = je(2915),
      RQ = je(4438),
      nQ = je(1652);

    function YQ(ee) {
      let {
        emotes: Qe,
        equippedEmoteIds: je,
        ownedPacks: le,
        onUpdateLoadout: Me,
        onEmoteSelected: ae,
        onEquipPreviewSkin: Re
      } = ee;
      const {
        t: ne
      } = (0, fe.F)(), Ye = new Set(je), re = je.length >= Ke.l;
      return (0, be.jsxs)(be.Fragment, {
        children: [!1, (0, be.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, be.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: ne("emotes:equippedCount", {
              count: je.length,
              max: Ke.l
            })
          }), (0, be.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: ne("emotes:loadoutHint")
          })]
        }), (0, be.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: Qe.map((ee => {
            var Qe, Re;
            let {
              ql: Ke
            } = ee;
            const ie = Ke,
              Ae = je.indexOf(ie),
              we = -1 !== Ae,
              fe = (0, ue.r)("emote", ie, le),
              Ne = fe || !we && re;
            return (0, be.jsxs)("div", {
              className: oe()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: we
              }),
              onClick: () => {
                ae(ie)
              },
              children: [(0, be.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, be.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,RQ.g)("emote",ie)})`
                  },
                  "aria-hidden": !0
                }), (0, be.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (Qe = null === (Re = (0, aQ.g)(ie)) || void 0 === Re ? void 0 : Re.displayName) && void 0 !== Qe ? Qe : ie
                })]
              }), (0, be.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [we && (0, be.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Ae + 1
                }), fe && (0, be.jsx)(Le.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, be.jsx)(nQ.g, {
                  tooltipInner: (0, be.jsx)(be.Fragment, {
                    children: ne(we ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, be.jsx)("div", {
                    className: oe()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Ne,
                      EmoteCustomPartToggleEquipped: we
                    }),
                    onClick: ee => {
                      ee.stopPropagation(), Ne || function(ee) {
                        Ye.has(ee) ? Me(je.filter((Qe => Qe !== ee))) : re || Me([...je, ee])
                      }(ie)
                    },
                    children: (0, be.jsx)(Le.e, {
                      name: we ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, ie)
          }))
        })]
      })
    }

    function rQ(ee) {
      var Qe;
      let {
        Ul: je,
        ql: le,
        colourGroup: Me,
        onPickColour: ae
      } = ee;
      const Re = null === (Qe = (0, Ne.k)(le)) || void 0 === Qe ? void 0 : Qe[1].toString(),
        ne = Me.colours.map(((ee, Qe) => ({
          colour: ee,
          index: Qe
        }))).sort(((ee, Qe) => ee.colour.order - Qe.colour.order));
      return (0, be.jsxs)("div", {
        className: "CharCustomisationPiecePanel",
        children: [(0, be.jsx)(Le.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: we.L[je]
        }), (0, be.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: ne.map((ee => {
            let {
              colour: Qe,
              index: je
            } = ee;
            return (0, be.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${je+1}`,
              className: oe()("CosmeticColorOption", {
                CosmeticColorOptionSelected: Re === je.toString()
              }),
              style: {
                backgroundColor: `rgb(${Qe.rbg.join(",")})`
              },
              onClick: () => {
                ae(je)
              }
            }, Qe.rbg.join())
          }))
        })]
      })
    }
    var oQ = je(4354),
      KQ = je(3681);
    const iQ = {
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

    function AQ(ee) {
      let {
        get: {
          kind: Qe,
          pack: je
        }
      } = ee;
      const {
        t: le
      } = (0, fe.F)();
      return (0, be.jsxs)(Se.P, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, oQ.i)(je, "triedOnGet")
        },
        children: [(0, be.jsx)(Le.e, {
          name: "store"
        }), "characters" === Qe ? le("homePage:getPack", {
          name: (0, KQ.i)(je)
        }) : le(iQ[Qe])]
      })
    }
    var wQ = je(4127);

    function fQ(ee) {
      let {
        locked: Qe,
        children: je
      } = ee;
      return Qe ? (0, be.jsx)(NQ, {
        children: je
      }) : je
    }

    function NQ(ee) {
      var Qe;
      let {
        children: je
      } = ee;
      const {
        t: le
      } = (0, fe.F)(), {
        userContext: Me
      } = (0, ne.c)(), ae = null !== (Qe = Me.dailyDrop) && void 0 !== Qe && Qe.hidden ? le("dailyDrop:lockedFromHidden") : le("dailyDrop:lockedFrom");
      return (0, be.jsx)(nQ.g, {
        tooltipInner: (0, be.jsx)(be.Fragment, {
          children: ae
        }),
        children: je
      })
    }
    const PQ = (0, le.memo)((function(ee) {
      var Qe, je;
      let {
        sections: re,
        jump: Je,
        onSectionShown: We
      } = ee;
      const {
        t: Ce
      } = (0, fe.F)(), {
        userContext: ye,
        isUserContextUpdating: Ie
      } = (0, ne.c)(), He = (0, Me.d)(), {
        gameState: Oe
      } = (0, Ge.n)(["gameState"]), [Xe, QQ] = (0, le.useState)({}), lQ = (0, le.useRef)(Xe);
      lQ.current = Xe;
      const [aQ, RQ] = (0, le.useState)({}), [nQ, oQ] = (0, le.useState)(null), {
        previewEmote: KQ,
        triggerEmote: iQ
      } = (0, ce.b)(), NQ = (0, le.useRef)(Ke.v.reduce(((ee, Qe) => (ee[Qe] = (0, me.d)(Qe), ee)), {})), PQ = (0, le.useRef)(!1), mQ = (0, le.useRef)(null), {
        listRef: pQ,
        listProps: cQ,
        isSectionDrawn: vQ,
        sectionRef: SQ
      } = MQ(re, Je, We), [hQ, GQ] = (0, le.useState)(!1), FQ = (0, le.useRef)(KQ);
      FQ.current = KQ;
      const gQ = (0, le.useRef)(null),
        tQ = (0, le.useRef)(null);

      function BQ() {
        null !== gQ.current && (clearTimeout(gQ.current), gQ.current = null);
        const ee = tQ.current;
        null !== ee && (tQ.current = null, (0, Ve.c)(ye, [
          ["emote", ee]
        ]))
      }

      function zQ(ee, Qe, je) {
        var le;
        NQ.current = {
          ...NQ.current,
          [ee]: Qe
        }, He(), je && (0, Ve.c)(ye, [
          [ee, Qe]
        ]);
        const Me = (0, Ne.k)(Qe),
          ae = Ze(ee, Qe);
        Me && null !== ae && RQ((ee => ({
          ...ee,
          [ae]: parseInt(Me[1])
        }))), null !== (le = mQ.current) && void 0 !== le && le.isReady() && mQ.current.updateCosmetic(ee, Qe)
      }

      function LQ(ee) {
        QQ((Qe => {
          const je = {
            ...Qe
          };
          return delete je[ee], je
        }))
      }

      function TQ(ee) {
        Object.keys(Xe).length > 0 && QQ({});
        const Qe = (0, ue.j)(ee, NQ.current, UQ, JQ);
        for (const [je, le] of Qe) zQ(je, le, !1);
        Qe.length > 0 && (0, Ve.c)(ye, Qe)
      }(0, ve.d)("cosmeticsUpdated", (ee => {
        let Qe = !1;
        for (const {
            local: je,
            Ul: le,
            ql: Me
          }
          of ee) {
          if (!je) return;
          Qe = !0, PQ.current || zQ(le, Me, !1), He()
        }
        Qe && (PQ.current = !0)
      })), (0, le.useEffect)((() => {
        if (!Ie) {
          for (const [ee, Qe] of Object.entries(ye.getPlayerCosmetics())) zQ(ee, Qe, !1);
          He()
        }
      }), [Ie]), (0, le.useEffect)((() => () => {
        BQ()
      }), []);
      const UQ = ye.getOwnedCosmeticPacks(),
        qQ = (0, wQ.b)(ye.dailyDrop, UQ),
        JQ = (ee, Qe) => (0, wQ.c)(qQ, ee, Qe),
        WQ = (0, Te.usePurchasesAllowed)(),
        CQ = (0, le.useMemo)((() => {
          const ee = new Map;
          for (const Qe of re) "characters" !== Qe && ee.set(Qe, jQ(Qe, UQ, WQ, aQ));
          return ee
        }), [re, UQ, WQ, aQ]),
        yQ = ye.getPlayerRanks(),
        IQ = ye === Ye.NULL_USER_CONTEXT ? "" : ye.getPlayerName(),
        HQ = null !== (Qe = null !== (je = Xe.nameColour) && void 0 !== je ? je : ye.getPlayerCosmetics().nameColour) && void 0 !== Qe ? Qe : ie.b,
        sQ = (0, le.useMemo)((() => ({
          name: IQ,
          ranks: yQ,
          nameColour: HQ
        })), [IQ, yQ, HQ]),
        bQ = Object.entries(Pe.d).filter((ee => {
          let [Qe, je] = ee;
          const le = ge.d[je.cosmeticPack],
            Me = (0, te.E)(je.cosmetics, UQ) || (0, ue.v)(je.cosmetics, UQ),
            ae = void 0 !== (0, ue.g)(Qe);
          return !!(le.clientSelectable || ae || Me) && !((le.purchasable || ae) && !Me && !WQ)
        })),
        dQ = "piece" === (null === nQ || void 0 === nQ ? void 0 : nQ.kind) ? nQ : null,
        kQ = null !== dQ && Xe[dQ.Ul] === dQ.ql,
        OQ = null !== dQ && !kQ && NQ.current[dQ.Ul] === dQ.ql,
        XQ = null === dQ ? null : function(ee, Qe, je) {
          return eQ(ee, Qe, De(ee, je))
        }(dQ.Ul, dQ.ql, UQ),
        xQ = (kQ || OQ) && null !== XQ ? dQ : null,
        EQ = WQ && null !== nQ ? (0, ue.h)(nQ, UQ) : null;

      function VQ(ee, Qe) {
        let {
          Ul: je,
          ql: le
        } = ee;
        const Me = `${je}_${(0,Ne.k)(le)[0]}_${Qe}`;
        RQ((ee => ({
          ...ee,
          [Ze(je, le)]: Qe
        }))), oQ({
          kind: "piece",
          Ul: je,
          ql: Me
        }), ((ee, Qe) => (0, ue.r)(ee, Qe, UQ) || JQ(ee, Qe))(je, Me) ? QQ((ee => ({
          ...ee,
          [je]: Me
        }))) : (Xe[je] && LQ(je), zQ(je, Me, !0))
      }

      function uQ(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = Qe === NQ.current[ee],
          Me = Xe[ee] === Qe,
          ae = (0, ue.r)(ee, Qe, UQ),
          Re = !ae && (0, wQ.c)(qQ, ee, Qe),
          ne = ae || Re,
          Ye = ne || le ? [] : function(ee, Qe, je) {
            if ("cape" === ee) {
              const {
                needsSuperRankPerks: ee,
                rank: le
              } = ie.e[Qe];
              return [...ee && !(0, Ae.c)(je) ? [Ae.k.rank] : [], ...void 0 === le || je.includes(le) ? [] : [le]]
            }
            return "nameColour" !== ee || (0, ke.be)(je, Qe) ? [] : [Ae.k.rank]
          }(ee, Qe, yQ),
          re = 0 === Ye.length;
        return (0, be.jsx)(fQ, {
          locked: Re,
          children: (0, be.jsxs)("div", {
            "data-pad-focusable": !0,
            className: oe()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: le && !Me,
              TryingOnCharCustomPartWrapper: Me,
              DisabledCharCustomPartWrapper: !re,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ee
            }),
            onClick: () => {
              if (!re) return je = {
                Ul: ee,
                ql: Qe,
                missingRanks: Ye,
                playerRanks: yQ,
                canBuy: WQ
              }, void se.NotificationProvider.showCustomPopup({
                body: ee => (0, be.jsx)(Ee, {
                  ...je,
                  closePopup: ee
                }),
                disableExitButton: !0
              });
              var je;
              if (oQ({
                  kind: "piece",
                  Ul: ee,
                  ql: Qe
                }), ne) QQ((je => {
                if (je[ee] === Qe) {
                  const Qe = {
                    ...je
                  };
                  return delete Qe[ee], Qe
                }
                return {
                  ...je,
                  [ee]: Qe
                }
              }));
              else {
                var le;
                if (Xe[ee] && LQ(ee), Qe === NQ.current[ee]) return;
                (hQ || null !== (le = mQ.current) && void 0 !== le && le.isReady()) && zQ(ee, Qe, !0)
              }
            },
            children: ["profileEffect" === ee && (0, be.jsx)(Be.c, {
              profileEffect: Qe,
              name: ye.getPlayerName(),
              cosmetics: ye.getPlayerCosmetics()
            }), "profileEffect" !== ee && (0, be.jsx)(Ue.d, {
              Ul: ee,
              ql: Qe
            }), ne && (0, be.jsx)(Le.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), je && (0, be.jsx)(Le.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, Qe)
      }

      function ZQ() {
        return (0, be.jsxs)(be.Fragment, {
          children: [!1, (0, be.jsx)(de, {
            wornOutfit: (0, pe.l)(NQ.current),
            onApply: ee => {
              TQ(ee)
            }
          }), (0, be.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: bQ.map((ee => {
              let [Qe, je] = ee;
              const {
                cosmetics: le
              } = je, Me = (0, Pe.g)(je), ae = (0, ue.s)(le, UQ), Re = !ae && function(ee, Qe) {
                return Object.entries(Qe).some((Qe => {
                  let [je, le] = Qe;
                  return (0, wQ.c)(ee, je, le)
                }))
              }(qQ, le), ne = ae || Re, Ye = (0, pe.f)(Me, Xe), re = !Ye && (0, pe.f)(le, NQ.current);
              return (0, be.jsx)(fQ, {
                locked: Re,
                children: (0, be.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: oe()("CharacterPresetCard", {
                    CharacterPresetCardActive: re,
                    CharacterPresetCardTryingOn: Ye
                  }),
                  onClick: () => {
                    oQ({
                      kind: "characters",
                      setName: Qe
                    }), ne && !(0, ue.v)(le, UQ) ? function(ee) {
                      (0, pe.f)(ee, Xe) ? QQ({}): QQ({
                        ...ee
                      })
                    }(Me) : TQ(Me)
                  },
                  children: [(0, be.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,ze.i)(Qe)})`
                    }
                  }), ne && (0, be.jsx)(Le.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, Qe)
            }))
          }), bQ.map((ee => {
            let [Qe, {
              cosmetics: je
            }] = ee;
            return (0, ue.v)(je, UQ) && (0, be.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, ue.e)(je).map((ee => {
                let [Qe, je] = ee;
                return uQ(Qe, je)
              }))
            }, Qe)
          }))]
        })
      }

      function DQ(ee) {
        return (0, be.jsxs)(be.Fragment, {
          children: [("cape" === ee || "nameColour" === ee) && !(0, Ae.c)(yQ) && (0, be.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, be.jsx)(he.e, {}), Ce((0, he.n)(Date.now()).unlockWithKey), WQ && (0, be.jsx)(Se.t, {
              onClick: () => {
                xe()
              },
              children: Ce("general:getItNow")
            })]
          }), "characters" === ee && ZQ(), "emote" === ee && (0, be.jsx)(YQ, {
            emotes: CQ.get("emote"),
            equippedEmoteIds: (0, ue.m)(NQ.current.emote, UQ, JQ),
            ownedPacks: UQ,
            onUpdateLoadout: ee => {
              const Qe = (0, me.l)(ee);
              var je;
              NQ.current = {
                ...NQ.current,
                emote: Qe
              }, ye.setPlayerCosmetics("emote", Qe), He(), je = Qe, tQ.current = je, null !== gQ.current && clearTimeout(gQ.current), gQ.current = setTimeout(BQ, 350)
            },
            onEmoteSelected: ee => {
              iQ(ee), oQ({
                kind: "piece",
                Ul: "emote",
                ql: ee
              })
            },
            onEquipPreviewSkin: () => {
              ! function(ee, Qe) {
                for (const je of Ke.v)(0, Pe.i)(je) && ee(je, "skin" === je ? "skin_preview" : `${je}_none`, !1);
                Qe()
              }(zQ, He)
            }
          }), "characters" !== ee && "emote" !== ee && (Qe = ee, (0, be.jsxs)(be.Fragment, {
            children: [!1, (0, be.jsx)("div", {
              className: oe()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === Qe
              }),
              children: CQ.get(Qe).map((ee => {
                let {
                  ql: je,
                  hasColours: le
                } = ee;
                return uQ(Qe, je, le)
              }))
            })]
          }))]
        });
        var Qe
      }
      return (0, be.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, be.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, be.jsx)("div", {
            ref: pQ,
            className: "CharCustomisPartSelectorWrapper",
            ...cQ,
            children: re.map((ee => (0, be.jsxs)("section", {
              ref: SQ(ee),
              className: oe()("CharCustomisationSection", {
                CharCustomisationSectionPending: !vQ(ee)
              }),
              children: [(0, be.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, be.jsx)(Le.e, {
                  name: we.L[ee]
                }), Ce(we.M[ee])]
              }), vQ(ee) && DQ(ee)]
            }, ee)))
          }), (0, be.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [hQ && (0, be.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, be.jsx)(qe.d, {
                cosmetics: {
                  ...NQ.current,
                  ...Xe
                }
              })
            }), !hQ && (0, be.jsx)(Fe.CharacterPreview, {
              ref: mQ,
              forcedCosmetics: Xe,
              sR: KQ.id,
              emotePlaySeq: KQ.seq,
              nametag: sQ,
              onReady: () => {
                for (const ee of Ke.v) zQ(ee, NQ.current[ee], !1)
              },
              onDrawn: ee => {
                var Qe, je;
                const le = null === (Qe = mQ.current) || void 0 === Qe || null === (je = Qe.getDevTools()) || void 0 === je ? void 0 : je.canvas(),
                  Me = (ee, Qe) => 0 === Object.keys(lQ.current).length && JSON.stringify(ye.getPlayerCosmetics()) === ee && FQ.current.seq === Qe.seq && null === FQ.current.id,
                  ne = JSON.stringify(ye.getPlayerCosmetics()),
                  Ye = FQ.current;
                if (!ae.m || !ee || void 0 === le || !Me(ne, Ye)) return;
                const re = (0, Re.f)(ye),
                  oe = mQ.current.hideNametag();
                (0, Re.c)(le, re, (() => Me(ne, Ye))).catch((ee => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", ee)
                })).finally(oe)
              },
              onSetupFailed: () => {
                GQ(!0)
              }
            }), null !== xQ && (0, be.jsx)(rQ, {
              Ul: xQ.Ul,
              ql: xQ.ql,
              colourGroup: XQ,
              onPickColour: ee => {
                VQ(xQ, ee)
              }
            }), null !== EQ && (0, be.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, be.jsx)(AQ, {
                get: EQ
              })
            })]
          })]
        })
      })
    }))
  },
  56896: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CharacterPreview: () => Pe
    });
    var le = je(69),
      Me = je(4941),
      ae = je(767),
      Re = je(4140),
      ne = je(37185),
      Ye = je(37179),
      re = je(4917),
      oe = je(4476),
      Ke = je(1539),
      ie = je(1515);

    function Ae(ee, Qe, je) {
      let {
        framing: le,
        owner: Me
      } = je;
      try {
        (0, Ke.logClientErrorFromEveryPage)(Qe, {
          site: "characterPreview",
          step: ee,
          framing: le,
          owner: Me,
          client: Ye.f.client()
        })
      } catch (ae) {
        console.warn("Failed to log the character preview's failure", ae)
      }
    }
    let we = null;
    const fe = [],
      Ne = .6 * Math.PI,
      Pe = (0, le.memo)((0, le.forwardRef)((function(ee, Qe) {
        let {
          onReady: je,
          onDrawn: Ke,
          onSetupFailed: Pe,
          owner: me = "other",
          framing: pe = "player",
          forcedCosmetics: ce,
          sR: ve,
          emotePlaySeq: Se,
          turntableFromYaw: he = null,
          nametag: Ge
        } = ee;
        const Fe = (0, le.useRef)(null),
          {
            width: ge,
            height: te
          } = (0, Me.e)(Fe),
          Be = (0, le.useRef)({
            width: ge,
            height: te
          });
        Be.current = {
          width: ge,
          height: te
        };
        const ze = (0, le.useRef)(null),
          Le = (0, le.useRef)({}),
          Te = (0, le.useRef)({}),
          [Ue, qe] = (0, le.useState)(!1),
          Je = (0, le.useRef)(je);
        Je.current = je;
        const We = (0, le.useRef)(Ke);
        We.current = Ke;
        const Ce = (0, le.useRef)(Pe);
        Ce.current = Pe;
        const ye = (0, le.useRef)(null),
          Ie = (0, le.useRef)(!1),
          He = (0, le.useRef)(Ge);
        He.current = Ge;
        const se = (0, le.useRef)(0),
          be = (0, le.useRef)(!1),
          de = (0, le.useRef)({
            framing: pe,
            owner: me
          }),
          ke = (0, le.useCallback)((() => {
            const ee = ze.current;
            if (!ee || !We.current || Ie.current || !be.current) return;
            const Qe = {};
            ye.current = Qe, queueMicrotask((() => {
              if (ye.current !== Qe) return;
              const je = Promise.all(ae.v.map((Qe => ee.untilDrawn(Qe)))).then((() => !0), (Qe => (console.error("Failed to draw the character preview", Qe), ze.current === ee && ee.isReady() && Ae("draw", Qe, de.current), !1))),
                le = new Promise((ee => {
                  setTimeout((() => {
                    ee(!1)
                  }), 1e4)
                }));
              Promise.race([je, le]).then((je => {
                const le = We.current;
                ze.current === ee && ye.current === Qe && !Ie.current && le && (Ie.current = !0, le(je))
              }))
            }))
          }), []);
        return (0, le.useImperativeHandle)(Qe, (() => {
          const ee = (ee, Qe) => {
            var je;
            (Le.current[ee] = Qe, null !== ce && void 0 !== ce && ce[ee]) || (null === (je = ze.current) || void 0 === je || je.setCosmetic(ee, Qe), ke())
          };
          return {
            updateCosmetic: ee,
            setAllCosmetics(Qe) {
              for (const le of ae.v) {
                var je;
                ee(le, null !== (je = Qe[le]) && void 0 !== je ? je : (0, Re.d)(le))
              }
            },
            isReady() {
              var ee, Qe;
              return null !== (ee = null === (Qe = ze.current) || void 0 === Qe ? void 0 : Qe.isReady()) && void 0 !== ee && ee
            },
            resetCamera() {
              var ee;
              null === (ee = ze.current) || void 0 === ee || ee.resetCamera()
            },
            setOrbit(ee) {
              var Qe;
              null === (Qe = ze.current) || void 0 === Qe || Qe.setOrbit(ee)
            },
            turnCamera(ee) {
              var Qe;
              const je = ne.d[pe];
              null === (Qe = ze.current) || void 0 === Qe || Qe.setOrbit({
                ...je,
                yaw: je.yaw + ee
              })
            },
            async ensureReadyForCapture(ee) {
              var Qe;
              await (null === (Qe = ze.current) || void 0 === Qe ? void 0 : Qe.untilDrawn(ee))
            },
            getDevTools() {
              var ee;
              return null !== (ee = ze.current) && void 0 !== ee && ee.isReady() ? ze.current.dev : null
            },
            hideNametag() {
              var ee;
              return se.current++, null === (ee = ze.current) || void 0 === ee || ee.setNametag(null), () => {
                var ee, Qe;
                (se.current--, 0 === se.current) && (null === (ee = ze.current) || void 0 === ee || ee.setNametag(null !== (Qe = He.current) && void 0 !== Qe ? Qe : null))
              }
            }
          }
        }), [ce, pe, ke]), (0, le.useEffect)((() => {
          const ee = re.b.register(me);
          let Qe = !0;
          const je = ee => {
            const je = ze.current,
              le = Ye.f.openCharacter(Fe.current, pe);
            if (ze.current = le, we = le, je) {
              je.close();
              const {
                width: ee,
                height: Qe
              } = Be.current;
              ee > 0 && Qe > 0 && le.resize(ee, Qe)
            }
            Te.current = {}, qe(!1), le.ready.then((() => {
              if (Qe && ze.current === le)
                if (qe(!0), ee) {
                  le.resetCamera();
                  for (const ee of ae.v) {
                    var je;
                    le.setCosmetic(ee, null !== (je = Le.current[ee]) && void 0 !== je ? je : (0, Re.d)(ee))
                  }
                } else Je.current()
            })).catch((ee => {
              var je;
              (console.error("Failed to set up the character preview", ee), Qe && ze.current === le) && (Ae("setup", ee, de.current), null === (je = Ce.current) || void 0 === je || je.call(Ce))
            }))
          };
          je(!1);
          const le = {
            reopen: () => {
              je(!0)
            }
          };
          return fe.push(le), () => {
            Qe = !1, ee();
            const je = ze.current;
            we === je && (je.resetCamera(), we = null), je.close(), ze.current = null;
            const Me = fe.indexOf(le);
            if (fe.splice(Me, 1), Me === fe.length && Me > 0) {
              const ee = fe[Me - 1];
              queueMicrotask((() => {
                fe.at(-1) === ee && null === we && Ye.f.sharesCharacter() && ee.reopen()
              }))
            }
          }
        }), []), (0, le.useEffect)((() => {
          ge <= 0 || te <= 0 || ze.current.resize(ge, te)
        }), [ge, te]), (0, le.useEffect)((() => {
          if (!Ue) return;
          const ee = Te.current;
          for (const Qe of ae.v) {
            const je = null === ce || void 0 === ce ? void 0 : ce[Qe],
              le = ee[Qe];
            je && je !== le ? ze.current.setCosmetic(Qe, je) : !je && le && Le.current[Qe] && ze.current.setCosmetic(Qe, Le.current[Qe])
          }
          Te.current = {
            ...ce
          }, be.current = !0, ke()
        }), [ce, Ue, ke]), (0, le.useEffect)((() => {
          Ue && ze.current.playEmote(null !== ve && void 0 !== ve ? ve : null)
        }), [ve, Se, Ue]), (0, le.useEffect)((() => {
          Ue && 0 === se.current && ze.current.setNametag(null !== Ge && void 0 !== Ge ? Ge : null)
        }), [Ge, Ue]), (0, le.useEffect)((() => {
          if (!Ue || null === he) return;
          const ee = ze.current,
            {
              pitch: Qe,
              radius: je
            } = ne.d[pe];
          if ((0, oe.b)()) return ee.setOrbit({
            yaw: he + Ne,
            pitch: Qe,
            radius: je
          }), () => {
            we === ee && ee.resetCamera()
          };
          const le = performance.now();
          let Me = 0;
          const ae = Re => {
            ze.current === ee && (ee.setOrbit({
              yaw: he + (Re - le) / 6e3 * 2 * Math.PI,
              pitch: Qe,
              radius: je
            }), Me = requestAnimationFrame(ae))
          };
          return Me = requestAnimationFrame(ae), () => {
            cancelAnimationFrame(Me), we === ee && ee.resetCamera()
          }
        }), [Ue, he]), (0, ie.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Fe
        })
      })))
  },
  37220: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(2379),
      Me = je(1837);
    const ae = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(ee, Qe) {
        ee !== this.userContext && this.sendHeld(), this.userContext = ee;
        for (const [le, Me] of Qe) this.pending.set(le, Me);
        if (null !== this.timer) return;
        const je = this.lastSentAt + 1100 - Date.now();
        je <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), je), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ee) {
        const Qe = Array.from(this.pending, (ee => {
          let [Qe, je] = ee;
          return {
            Ul: Qe,
            ql: je
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Me.b.updateCosmetics(ee, Qe).catch((ee => {
          console.error("Failed to update cosmetics", ee)
        }))
      }
    };

    function Re(ee, Qe) {
      for (const [je, le] of Qe) ee.setPlayerCosmetics(je, le);
      if (null === le.gameBridge.latest("connectedGame").websocketUrl) ae.save(ee, Qe);
      else
        for (const [je, Me] of Qe) le.gameBridge.send("updateMyCosmetic", {
          Ul: je,
          ql: Me
        })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);