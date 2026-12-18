export const id = 298;
export const ids = [298];
export const modules = {
  55007: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      CharacterCustomisationUI: () => FP
    });
    var Me = Ne(64),
      qe = Ne(3982),
      ye = Ne(6526),
      Ye = Ne(6483),
      te = Ne(1458),
      le = Ne(1464),
      se = Ne(1373),
      Qe = Ne.n(se),
      xe = Ne(792),
      Re = Ne(738),
      Le = Ne(722),
      me = Ne(449),
      he = Ne(1535),
      ue = Ne(3302),
      He = Ne(2080),
      Xe = Ne(4578),
      de = Ne(7263),
      Ve = Ne(4964),
      Fe = Ne(2705),
      Se = Ne(1974),
      Ze = Ne(4155),
      je = Ne(23),
      Ke = Ne(55012),
      ze = Ne(2077),
      We = Ne(3300),
      ke = Ne(4924),
      De = Ne(3237),
      Je = Ne(1874);
    Ne(4885), Ne(38992), Ne(4971);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Ne(5188);
    var ve = Ne(2742),
      pe = Ne(4999),
      Ae = Ne(4205),
      ne = Ne(4628),
      Ue = Ne(2006),
      we = Ne(2225);
    class Ee {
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
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ee.map(((ee, Ne) => {
          var Me, qe;
          return null !== (Me = null !== (qe = this.slots.get(Ne)) && void 0 !== qe ? qe : Pe.get(Ne)) && void 0 !== Me ? Me : ee
        }))
      }
    }
    class Te extends ne.c {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Ee;
        super("saved outfits", (async Pe => {
          const Ne = ee.isFor(Pe.whamm),
            Me = new Map(ee.slots),
            qe = await Ue.c.getSavedOutfits(Pe);
          return Ne ? ee.overlay(qe, Me) : qe
        })), this.unsaved = ee, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ee, Pe) {
        var Ne, Me;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ee)) || this.unsaved.before.set(ee, null !== (Ne = null === (Me = this.getState().data) || void 0 === Me ? void 0 : Me[ee]) && void 0 !== Ne ? Ne : {});
        this.unsaved.slots.set(ee, Pe), this.update((Ne => Ne.map(((Ne, Me) => Me === ee ? Pe : Ne)))), this.sending || this.sendUnsaved()
      }
      clear(ee) {
        this.save(ee, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ee = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Ne = new Map(this.unsaved.slots);
          let Me = this.getState().accountId;
          try {
            const ee = await le.userContextManager.getCurrentUserContext();
            if (Me = ee.whamm, this.unsaved.moveTo(ee.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Pe,
              data: qe
            } = this.getState();
            let ye = qe;
            Pe === ee.whamm && null !== ye || (ye = this.unsaved.overlay(await Ue.c.getSavedOutfits(ee)), this.refresh()), await Ue.c.setSavedOutfits(ee, ye), this.unsaved.isFor(ee.whamm) && ye.forEach(((ee, Pe) => {
              const Me = this.unsaved.slots.get(Pe);
              void 0 === Me || Me === Ne.get(Pe) ? this.unsaved.before.delete(Pe) : this.unsaved.before.set(Pe, ee)
            }))
          } catch (Pe) {
            if (console.error("Failed to save outfits", Pe), this.getState().accountId === Me && [...this.unsaved.slots].every((ee => {
                let [Pe, Me] = ee;
                return Ne.get(Pe) === Me
              }))) {
              const Pe = [...Ne.values()].every(de.n);
              we.g.showMessage({
                translationKey: Pe ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Me = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ee => ee.map(((ee, Pe) => {
                var Ne;
                return null !== (Ne = Me.get(Pe)) && void 0 !== Ne ? Ne : ee
              })))), ee = !0
            }
          }
          for (const [ee, Pe] of Ne) this.unsaved.slots.get(ee) === Pe && this.unsaved.slots.delete(ee)
        }
        this.sending = !1, ee && this.refresh()
      }
    }
    const oe = new Te;
    var ge = Ne(1834),
      Ge = Ne(1411);

    function re(ee) {
      let {
        wornOutfit: Pe,
        onApply: Ne
      } = ee;
      const {
        t: qe
      } = (0, he.D)(), {
        accountId: ye,
        data: Ye
      } = (0, ne.i)(oe, !1), {
        userContext: le
      } = (0, te.d)();

      function se(ee) {
        var Ne;
        (0, de.e)(null !== (Ne = oe.getState().data) && void 0 !== Ne ? Ne : [], Pe, ee) ? we.g.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): oe.save(ee, Pe)
      }
      return (0, Me.useEffect)((() => {
        oe.ensureLoaded()
      }), []), null === Ye || ye !== le.whamm ? null : (0, Ge.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, Ge.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: qe("homePage:myOutfits")
        }), (0, Ge.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Ye.map(((ee, Me) => {
            const Ye = (0, de.n)(ee);
            return (0, Ge.jsxs)("div", {
              className: Qe()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Ye
              }),
              children: [(0, Ge.jsxs)("div", {
                ...(0, Se.jb)(),
                role: Ye ? "button" : "link",
                "data-pad-focusable": !0,
                className: Qe()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Ye,
                  CharacterPresetCardActive: !Ye && (0, de.g)(ee, Pe)
                }),
                onClick: () => {
                  Ye ? se(Me) : Ne(ee)
                },
                children: [Ye && (0, Ge.jsxs)(Ge.Fragment, {
                  children: [(0, Ge.jsx)(Je.b, {
                    name: "plus"
                  }), qe("homePage:saveOutfit")]
                }), !Ye && (0, Ge.jsxs)(Ge.Fragment, {
                  children: [(0, Ge.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Ge.jsx)(Ae.e, {
                      cosmetics: ee
                    })
                  }), (0, Ge.jsx)(Se.Z, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, de.g)(Pe, ee) || se(Me)
                    },
                    children: qe("general:save")
                  })]
                })]
              }), !Ye && (0, Ge.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": qe("general:delete"),
                title: qe("general:delete"),
                onClick: () => {
                  !async function(ee, Pe) {
                    const Ne = await ge.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: Me,
                        data: qe
                      } = oe.getState();
                    !0 === Ne && Me === ye && null !== qe && (0, de.j)(qe[ee], Pe) && oe.clear(ee)
                  }(Me, ee)
                },
                children: (0, Ge.jsx)(Je.b, {
                  name: "trash-can"
                })
              })]
            }, Me)
          }))
        })]
      })
    }
    var Be = Ne(459),
      Ce = Ne(1838),
      fe = Ne(3235);

    function Ie() {
      (0, fe.o)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function ie(ee) {
      let {
        KN: Pe,
        zN: Ne,
        missingRanks: Me,
        playerRanks: qe,
        canBuy: ye,
        closePopup: Ye
      } = ee;
      const {
        t: te
      } = (0, he.D)(), le = (0, Ze.z)(Date.now()), se = Le.n.find((ee => qe.includes(ee.rank))), Qe = te((void 0 === se ? le : (0, Ze.s)(se.id)).nameKey), {
        title: xe,
        subtitle: me,
        textOpts: ue,
        soldRankUnlocks: He
      } = function(ee, Pe, Ne, Me) {
        const qe = ee.find((ee => !(0, Le.j)(Le.n, ee)));
        if (void 0 === qe) return {
          title: Ne.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === qe) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Me
            }
          },
          soldRankUnlocks: !1
        };
        const ye = {
          rank: Re.g[qe].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Pe.some(Re.n) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: ye,
            subtitle: {
              ...ye,
              tierRank: Me
            }
          },
          soldRankUnlocks: !1
        }
      }(Me, qe, le, Qe), Xe = ye && He;
      return (0, Ge.jsx)(Ce.m, {
        className: "RankLockedCosmeticPopup",
        title: xe,
        subtitle: me,
        textOpts: ue,
        confirm: Xe ? {
          text: "general:getItNow",
          onClick: () => {
            Ye(), Ie()
          }
        } : {
          text: "general:ok",
          onClick: Ye
        },
        cancel: Xe ? {
          text: "general:cancel",
          onClick: Ye
        } : void 0,
        children: (0, Ge.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Ge.jsx)(pe.b, {
            KN: Pe,
            zN: Ne
          })
        })
      })
    }
    var Oe = Ne(39067),
      ce = Ne(4552);

    function ae(ee, Pe) {
      const Ne = (0, ue.j)(ee, Pe);
      return void 0 === (null === Ne || void 0 === Ne ? void 0 : Ne.colourGroup) ? null : `${Ne.cosmeticPack}_${ee}_${Ne.colourGroup}`
    }

    function be(ee, Pe) {
      const Ne = new Set,
        Me = new Set,
        qe = new Set;
      for (const ye of Object.keys(ue.f[ee])) {
        const Ye = ae(ee, ye);
        null !== Ye && ((0, ce.u)(ee, ye, Pe) ? (Me.add(Ye), (0, ce.w)((0, ue.j)(ee, ye).cosmeticPack, Pe) || qe.add(Ye)) : Ne.add(Ye))
      }
      for (const ye of Ne) Me.has(ye) && qe.add(ye);
      return qe
    }

    function eP(ee, Pe, Ne) {
      var Me;
      const qe = (0, ue.j)(ee, Pe);
      if (void 0 === (null === qe || void 0 === qe ? void 0 : qe.colourGroup)) return null;
      const ye = null === (Me = ze.d[qe.cosmeticPack].colourGroups) || void 0 === Me ? void 0 : Me[qe.colourGroup];
      return !0 !== (null === ye || void 0 === ye ? void 0 : ye.showSwatchSelector) || Ne.has(ae(ee, Pe)) ? null : ye
    }

    function PP(ee, Pe, Ne, Me) {
      return !(0, ce.u)(ee, Pe, Ne) || Me && null !== (0, ce.n)(ee, Pe, Ne)
    }

    function NP(ee, Pe, Ne, Me) {
      const qe = be(ee, Pe),
        ye = [],
        Ye = Object.keys(ue.f[ee]).sort(((Pe, Ne) => {
          var Me, qe, ye, Ye;
          return (null !== (Me = null === (qe = (0, ue.j)(ee, Pe)) || void 0 === qe ? void 0 : qe.clientIdx) && void 0 !== Me ? Me : 0) - (null !== (ye = null === (Ye = (0, ue.j)(ee, Ne)) || void 0 === Ye ? void 0 : Ye.clientIdx) && void 0 !== ye ? ye : 0)
        }));
      for (const le of Ye) {
        var te;
        if (!PP(ee, le, Pe, Ne)) continue;
        const Ye = eP(ee, le, qe),
          se = (0, ue.h)(le);
        if (null === Ye || !se) {
          ye.push({
            zN: le,
            hasColours: !1
          });
          continue
        }
        const Qe = (0, ze.f)(Ye.colours),
          xe = null !== (te = Me[ae(ee, le)]) && void 0 !== te ? te : Qe;
        (null === (0, ue.j)(ee, `${ee}_${se[0]}_${xe}`) ? Qe : xe).toString() === se[1].toString() && ye.push({
          zN: le,
          hasColours: !0
        })
      }
      return ye
    }
    const MP = CSS.supports("content-visibility", "auto");

    function qP(ee, Pe, Ne) {
      const qe = (0, Me.useRef)(null),
        ye = (0, Me.useRef)(new Map),
        Ye = (0, Me.useRef)(null),
        te = (0, Me.useRef)(null),
        [le, se] = (0, Me.useState)(new Set);

      function Qe() {
        null !== te.current && (cancelAnimationFrame(te.current), te.current = null)
      }

      function xe(ee, Pe, Ne) {
        if (0 === Ne) return void(te.current = null);
        const Me = qe.current,
          ye = Me.scrollTop;
        Me.scrollTop += ee.getBoundingClientRect().top - Me.getBoundingClientRect().top;
        const Ye = Me.scrollTop === ye ? Pe + 1 : 0;
        te.current = Ye > 2 ? null : requestAnimationFrame((() => {
          xe(ee, Ye, Ne - 1)
        }))
      }
      return (0, Me.useEffect)((() => {
        if (MP) return;
        const ee = new Map;
        for (const [Ne, Me] of ye.current) ee.set(Me, Ne);
        const Pe = new IntersectionObserver((Pe => {
          const Ne = Pe.filter((ee => ee.isIntersecting));
          Ne.length > 0 && se((Pe => {
            const Me = new Set(Pe);
            for (const qe of Ne) Me.add(ee.get(qe.target));
            return Me
          }))
        }), {
          root: qe.current,
          rootMargin: "100% 0px"
        });
        for (const Ne of ee.keys()) Pe.observe(Ne);
        return () => {
          Pe.disconnect()
        }
      }), [ee]), (0, Me.useLayoutEffect)((() => {
        var Me;
        const qe = 0 === Pe.seq ? ee[0] : ee.includes(Pe.tab) ? Pe.tab : null !== (Me = Ye.current) && void 0 !== Me ? Me : ee[0];
        Ye.current = qe, Ne(qe);
        const te = ye.current.get(Pe.tab);
        return 0 !== Pe.seq && te && xe(te, 0, 30), Qe
      }), [Pe]), {
        listRef: qe,
        listProps: {
          onScroll: function() {
            if (null !== te.current) return;
            const Pe = qe.current,
              Me = Pe.getBoundingClientRect().top,
              le = Pe.scrollTop + Pe.clientHeight >= Pe.scrollHeight - 2;
            let se = ee[0];
            for (const Ne of ee) {
              const ee = ye.current.get(Ne);
              ee && (le || ee.getBoundingClientRect().top <= Me + 48) && (se = Ne)
            }
            se !== Ye.current && (Ye.current = se, Ne(se))
          },
          onWheel: Qe,
          onTouchStart: Qe,
          onPointerDown: Qe,
          onKeyDown: Qe
        },
        isSectionDrawn: ee => MP || le.has(ee),
        sectionRef: ee => Pe => {
          Pe ? ye.current.set(ee, Pe) : ye.current.delete(ee)
        }
      }
    }
    var yP = Ne(3309),
      YP = Ne(4996),
      tP = Ne(1847);

    function lP(ee) {
      let {
        emotes: Pe,
        equippedEmoteIds: Ne,
        ownedPacks: Me,
        onUpdateLoadout: qe,
        onEmoteSelected: ye,
        onEquipPreviewSkin: Ye
      } = ee;
      const {
        t: te
      } = (0, he.D)(), le = new Set(Ne), se = Ne.length >= xe.j;
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [!1, (0, Ge.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Ge.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: te("emotes:equippedCount", {
              count: Ne.length,
              max: xe.j
            })
          }), (0, Ge.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: te("emotes:loadoutHint")
          })]
        }), (0, Ge.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: Pe.map((ee => {
            var Pe, Ye;
            let {
              zN: xe
            } = ee;
            const Re = xe,
              Le = Ne.indexOf(Re),
              me = -1 !== Le,
              he = (0, ce.u)("emote", Re, Me),
              ue = he || !me && se;
            return (0, Ge.jsxs)("div", {
              className: Qe()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: me
              }),
              onClick: () => {
                ye(Re)
              },
              children: [(0, Ge.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, Ge.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,YP.g)("emote",Re)})`
                  },
                  "aria-hidden": !0
                }), (0, Ge.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (Pe = null === (Ye = (0, yP.e)(Re)) || void 0 === Ye ? void 0 : Ye.displayName) && void 0 !== Pe ? Pe : Re
                })]
              }), (0, Ge.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [me && (0, Ge.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Le + 1
                }), he && (0, Ge.jsx)(Je.b, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, Ge.jsx)(tP.i, {
                  tooltipInner: (0, Ge.jsx)(Ge.Fragment, {
                    children: te(me ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, Ge.jsx)("div", {
                    className: Qe()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: ue,
                      EmoteCustomPartToggleEquipped: me
                    }),
                    onClick: ee => {
                      ee.stopPropagation(), ue || function(ee) {
                        le.has(ee) ? qe(Ne.filter((Pe => Pe !== ee))) : se || qe([...Ne, ee])
                      }(Re)
                    },
                    children: (0, Ge.jsx)(Je.b, {
                      name: me ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, Re)
          }))
        })]
      })
    }
    var sP = Ne(1623);

    function QP(ee) {
      var Pe;
      let {
        KN: Ne,
        zN: Me,
        colourGroup: qe,
        onPickColour: ye
      } = ee;
      const Ye = null === (Pe = (0, ue.h)(Me)) || void 0 === Pe ? void 0 : Pe[1].toString(),
        te = qe.colours.map(((ee, Pe) => ({
          colour: ee,
          index: Pe
        }))).sort(((ee, Pe) => ee.colour.order - Pe.colour.order));
      return (0, Ge.jsxs)(sP.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, Ge.jsx)(Je.b, {
          className: "CharCustomisationPiecePanelIcon",
          name: me.B[Ne]
        }), (0, Ge.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: te.map((ee => {
            let {
              colour: Pe,
              index: Ne
            } = ee;
            return (0, Ge.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Ne+1}`,
              className: Qe()("CosmeticColorOption", {
                CosmeticColorOptionSelected: Ye === Ne.toString()
              }),
              style: {
                backgroundColor: `rgb(${Pe.rbg.join(",")})`
              },
              onClick: () => {
                ye(Ne)
              }
            }, Pe.rbg.join())
          }))
        })]
      })
    }
    var xP = Ne(46236),
      RP = Ne(6840);

    function LP(ee) {
      let {
        name: Pe
      } = ee;
      const {
        t: Ne
      } = (0, he.D)(), {
        clientEscMenuOptions: Me
      } = (0, je.m)(["clientEscMenuOptions"]), qe = Me.ownCosmeticsInFirstPerson;
      return (0, Ge.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [Ne("general:showInFirstPerson"), (0, Ge.jsx)(RP.e, {
          checked: (0, xP.e)(qe, Pe),
          onChange: ee => {
            je.d.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...qe,
                [Pe]: ee.target.checked
              }
            })
          }
        })]
      })
    }
    var mP = Ne(4848),
      hP = Ne(4036);
    const uP = {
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

    function HP(ee) {
      let {
        get: {
          kind: Pe,
          pack: Ne
        }
      } = ee;
      const {
        t: Me
      } = (0, he.D)();
      return (0, Ge.jsxs)(Se.Q, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, mP.f)(Ne, "triedOnGet")
        },
        children: [(0, Ge.jsx)(Je.b, {
          name: "store"
        }), "characters" === Pe ? Me("homePage:getPack", {
          name: (0, hP.j)(Ne)
        }) : Me(uP[Pe])]
      })
    }
    var XP = Ne(4558);

    function dP(ee) {
      let {
        locked: Pe,
        children: Ne
      } = ee;
      return Pe ? (0, Ge.jsx)(VP, {
        children: Ne
      }) : Ne
    }

    function VP(ee) {
      var Pe;
      let {
        children: Ne
      } = ee;
      const {
        t: Me
      } = (0, he.D)(), {
        userContext: qe
      } = (0, te.d)(), ye = null !== (Pe = qe.dailyDrop) && void 0 !== Pe && Pe.hidden ? Me("dailyDrop:lockedFromHidden") : Me("dailyDrop:lockedFrom");
      return (0, Ge.jsx)(tP.i, {
        tooltipInner: (0, Ge.jsx)(Ge.Fragment, {
          children: ye
        }),
        children: Ne
      })
    }
    const FP = (0, Me.memo)((function(ee) {
      var Pe, Ne;
      let {
        sections: se,
        jump: ne,
        onSectionShown: Ue
      } = ee;
      const {
        t: we
      } = (0, he.D)(), {
        userContext: Ee,
        isUserContextUpdating: Te
      } = (0, te.d)(), oe = (0, qe.d)(), {
        gameState: Ce
      } = (0, je.m)(["gameState"]), [fe, PP] = (0, Me.useState)({}), MP = (0, Me.useRef)(fe);
      MP.current = fe;
      const [yP, YP] = (0, Me.useState)({}), [tP, sP] = (0, Me.useState)(null), {
        previewEmote: RP,
        triggerEmote: mP
      } = (0, Ve.i)(), hP = (0, Me.useRef)(xe.p.reduce(((ee, Pe) => (ee[Pe] = (0, Xe.b)(Pe), ee)), {})), uP = (0, Me.useRef)(!1), VP = (0, Me.useRef)(null), {
        listRef: FP,
        listProps: SP,
        isSectionDrawn: ZP,
        sectionRef: jP
      } = qP(se, ne, Ue), [KP, zP] = (0, Me.useState)(!1), WP = (0, Me.useRef)(RP);
      WP.current = RP;
      const kP = (0, Me.useRef)(null),
        DP = (0, Me.useRef)(null);

      function JP() {
        null !== kP.current && (clearTimeout(kP.current), kP.current = null);
        const ee = DP.current;
        null !== ee && (DP.current = null, (0, Oe.c)(Ee, [
          ["emote", ee]
        ]))
      }

      function vP(ee, Pe, Ne) {
        var Me;
        hP.current = {
          ...hP.current,
          [ee]: Pe
        }, oe(), Ne && (0, Oe.c)(Ee, [
          [ee, Pe]
        ]);
        const qe = (0, ue.h)(Pe),
          ye = ae(ee, Pe);
        qe && null !== ye && YP((ee => ({
          ...ee,
          [ye]: parseInt(qe[1])
        }))), null !== (Me = VP.current) && void 0 !== Me && Me.isReady() && VP.current.updateCosmetic(ee, Pe)
      }

      function pP(ee) {
        PP((Pe => {
          const Ne = {
            ...Pe
          };
          return delete Ne[ee], Ne
        }))
      }

      function AP(ee) {
        Object.keys(fe).length > 0 && PP({});
        const Pe = (0, ce.m)(ee, hP.current, nP, wP);
        for (const [Ne, Me] of Pe) vP(Ne, Me, !1);
        Pe.length > 0 && (0, Oe.c)(Ee, Pe)
      }(0, Fe.d)("cosmeticsUpdated", (ee => {
        let Pe = !1;
        for (const {
            local: Ne,
            KN: Me,
            zN: qe
          }
          of ee) {
          if (!Ne) return;
          Pe = !0, uP.current || vP(Me, qe, !1), oe()
        }
        Pe && (uP.current = !0)
      })), (0, Me.useEffect)((() => {
        if (!Te) {
          for (const [ee, Pe] of Object.entries(Ee.getPlayerCosmetics())) vP(ee, Pe, !1);
          oe()
        }
      }), [Te]), (0, Me.useEffect)((() => () => {
        JP()
      }), []);
      const nP = Ee.getOwnedCosmeticPacks(),
        UP = (0, XP.d)(Ee.dailyDrop, nP),
        wP = (ee, Pe) => (0, XP.e)(UP, ee, Pe),
        EP = (0, ve.usePurchasesAllowed)(),
        TP = (0, Me.useMemo)((() => {
          const ee = new Map;
          for (const Pe of se) "characters" !== Pe && ee.set(Pe, NP(Pe, nP, EP, yP));
          return ee
        }), [se, nP, EP, yP]),
        oP = Ee.getPlayerRanks(),
        gP = Ee === le.NULL_USER_CONTEXT ? "" : Ee.getPlayerName(),
        GP = null !== (Pe = null !== (Ne = fe.nameColour) && void 0 !== Ne ? Ne : Ee.getPlayerCosmetics().nameColour) && void 0 !== Pe ? Pe : Re.c,
        rP = (0, Me.useMemo)((() => ({
          name: gP,
          ranks: oP,
          nameColour: GP
        })), [gP, oP, GP]),
        BP = Object.entries(He.e).filter((ee => {
          let [Pe, Ne] = ee;
          const Me = ze.d[Ne.cosmeticPack],
            qe = (0, We.B)(Ne.cosmetics, nP) || (0, ce.z)(Ne.cosmetics, nP),
            ye = void 0 !== (0, ce.d)(Pe);
          return !!(Me.clientSelectable || ye || qe) && !((Me.purchasable || ye) && !qe && !EP)
        })),
        CP = "piece" === (null === tP || void 0 === tP ? void 0 : tP.kind) ? tP : null,
        fP = null !== CP && fe[CP.KN] === CP.zN,
        IP = null !== CP && !fP && hP.current[CP.KN] === CP.zN,
        iP = null === CP ? null : function(ee, Pe, Ne) {
          return eP(ee, Pe, be(ee, Ne))
        }(CP.KN, CP.zN, nP),
        OP = (fP || IP) && null !== iP ? CP : null,
        cP = EP && null !== tP ? (0, ce.h)(tP, nP) : null;

      function aP(ee, Pe) {
        let {
          KN: Ne,
          zN: Me
        } = ee;
        const qe = `${Ne}_${(0,ue.h)(Me)[0]}_${Pe}`;
        YP((ee => ({
          ...ee,
          [ae(Ne, Me)]: Pe
        }))), sP({
          kind: "piece",
          KN: Ne,
          zN: qe
        }), ((ee, Pe) => (0, ce.u)(ee, Pe, nP) || wP(ee, Pe))(Ne, qe) ? PP((ee => ({
          ...ee,
          [Ne]: qe
        }))) : (fe[Ne] && pP(Ne), vP(Ne, qe, !0))
      }

      function bP(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Me = Pe === hP.current[ee],
          qe = fe[ee] === Pe,
          ye = (0, ce.u)(ee, Pe, nP),
          Ye = !ye && (0, XP.e)(UP, ee, Pe),
          te = ye || Ye,
          le = te || Me ? [] : function(ee, Pe, Ne) {
            if ("cape" === ee) {
              const {
                needsSuperRankPerks: ee,
                rank: Me
              } = Re.e[Pe];
              return [...ee && !(0, Le.d)(Ne) ? [Le.q.rank] : [], ...void 0 === Me || Ne.includes(Me) ? [] : [Me]]
            }
            return "nameColour" !== ee || (0, Be.Wc)(Ne, Pe) ? [] : [Le.q.rank]
          }(ee, Pe, oP),
          se = 0 === le.length;
        return (0, Ge.jsx)(dP, {
          locked: Ye,
          children: (0, Ge.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Qe()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: Me && !qe,
              TryingOnCharCustomPartWrapper: qe,
              DisabledCharCustomPartWrapper: !se,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ee
            }),
            onClick: () => {
              if (!se) return Ne = {
                KN: ee,
                zN: Pe,
                missingRanks: le,
                playerRanks: oP,
                canBuy: EP
              }, void ge.NotificationProvider.showCustomPopup({
                body: ee => (0, Ge.jsx)(ie, {
                  ...Ne,
                  closePopup: ee
                }),
                disableExitButton: !0
              });
              var Ne;
              if (sP({
                  kind: "piece",
                  KN: ee,
                  zN: Pe
                }), te) PP((Ne => {
                if (Ne[ee] === Pe) {
                  const Pe = {
                    ...Ne
                  };
                  return delete Pe[ee], Pe
                }
                return {
                  ...Ne,
                  [ee]: Pe
                }
              }));
              else {
                var Me;
                if (fe[ee] && pP(ee), Pe === hP.current[ee]) return;
                (KP || null !== (Me = VP.current) && void 0 !== Me && Me.isReady()) && vP(ee, Pe, !0)
              }
            },
            children: ["profileEffect" === ee && (0, Ge.jsx)(ke.d, {
              profileEffect: Pe,
              name: Ee.getPlayerName(),
              cosmetics: Ee.getPlayerCosmetics()
            }), "profileEffect" !== ee && (0, Ge.jsx)(pe.b, {
              KN: ee,
              zN: Pe
            }), te && (0, Ge.jsx)(Je.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Ne && (0, Ge.jsx)(Je.b, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, Pe)
      }

      function eN() {
        return (0, Ge.jsxs)(Ge.Fragment, {
          children: [!1, (0, Ge.jsx)(re, {
            wornOutfit: (0, de.p)(hP.current),
            onApply: ee => {
              AP(ee)
            }
          }), (0, Ge.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: BP.map((ee => {
              let [Pe, Ne] = ee;
              const {
                cosmetics: Me
              } = Ne, qe = (0, He.i)(Ne), ye = (0, ce.v)(Me, nP), Ye = !ye && function(ee, Pe) {
                return Object.entries(Pe).some((Pe => {
                  let [Ne, Me] = Pe;
                  return (0, XP.e)(ee, Ne, Me)
                }))
              }(UP, Me), te = ye || Ye, le = (0, de.g)(qe, fe), se = !le && (0, de.g)(Me, hP.current);
              return (0, Ge.jsx)(dP, {
                locked: Ye,
                children: (0, Ge.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Qe()("CharacterPresetCard", {
                    CharacterPresetCardActive: se,
                    CharacterPresetCardTryingOn: le
                  }),
                  onClick: () => {
                    sP({
                      kind: "characters",
                      setName: Pe
                    }), te && !(0, ce.z)(Me, nP) ? function(ee) {
                      (0, de.g)(ee, fe) ? PP({}): PP({
                        ...ee
                      })
                    }(qe) : AP(qe)
                  },
                  children: [(0, Ge.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,De.h)(Pe)})`
                    }
                  }), te && (0, Ge.jsx)(Je.b, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, Pe)
            }))
          }), BP.map((ee => {
            let [Pe, {
              cosmetics: Ne
            }] = ee;
            return (0, ce.z)(Ne, nP) && (0, Ge.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, ce.b)(Ne).map((ee => {
                let [Pe, Ne] = ee;
                return bP(Pe, Ne)
              }))
            }, Pe)
          }))]
        })
      }

      function PN(ee) {
        return (0, Ge.jsxs)(Ge.Fragment, {
          children: [("cape" === ee || "nameColour" === ee) && !(0, Le.d)(oP) && (0, Ge.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, Ge.jsx)(Ze.l, {}), we((0, Ze.z)(Date.now()).unlockWithKey), EP && (0, Ge.jsx)(Se.m, {
              onClick: () => {
                Ie()
              },
              children: we("general:getItNow")
            })]
          }), "characters" === ee && eN(), "emote" === ee && (0, Ge.jsx)(lP, {
            emotes: TP.get("emote"),
            equippedEmoteIds: (0, ce.p)(hP.current.emote, nP, wP),
            ownedPacks: nP,
            onUpdateLoadout: ee => {
              const Pe = (0, Xe.h)(ee);
              var Ne;
              hP.current = {
                ...hP.current,
                emote: Pe
              }, Ee.setPlayerCosmetics("emote", Pe), oe(), Ne = Pe, DP.current = Ne, null !== kP.current && clearTimeout(kP.current), kP.current = setTimeout(JP, 350)
            },
            onEmoteSelected: ee => {
              mP(ee), sP({
                kind: "piece",
                KN: "emote",
                zN: ee
              })
            },
            onEquipPreviewSkin: () => {
              ! function(ee, Pe) {
                for (const Ne of xe.p)(0, He.k)(Ne) && ee(Ne, "skin" === Ne ? "skin_preview" : `${Ne}_none`, !1);
                Pe()
              }(vP, oe)
            }
          }), "characters" !== ee && "emote" !== ee && (Pe = ee, (0, Ge.jsxs)(Ge.Fragment, {
            children: [!1, (0, Ge.jsx)("div", {
              className: Qe()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === Pe
              }),
              children: TP.get(Pe).map((ee => {
                let {
                  zN: Ne,
                  hasColours: Me
                } = ee;
                return bP(Pe, Ne, Me)
              }))
            })]
          }))]
        });
        var Pe
      }
      return (0, Ge.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, Ge.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, Ge.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [KP && (0, Ge.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, Ge.jsx)(Ae.e, {
                cosmetics: {
                  ...hP.current,
                  ...fe
                }
              })
            }), !KP && (0, Ge.jsx)(Ke.CharacterPreview, {
              ref: VP,
              forcedCosmetics: fe,
              zx: RP.id,
              emotePlaySeq: RP.seq,
              nametag: rP,
              AN: !0,
              loadingOutfit: Ee.getPlayerCosmetics(),
              onReady: () => {
                for (const ee of xe.p) vP(ee, hP.current[ee], !1)
              },
              onDrawn: ee => {
                var Pe, Ne;
                const Me = null === (Pe = VP.current) || void 0 === Pe || null === (Ne = Pe.getDevTools()) || void 0 === Ne ? void 0 : Ne.canvas(),
                  qe = (ee, Pe) => 0 === Object.keys(MP.current).length && JSON.stringify(Ee.getPlayerCosmetics()) === ee && WP.current.seq === Pe.seq && null === WP.current.id,
                  te = JSON.stringify(Ee.getPlayerCosmetics()),
                  le = WP.current;
                if (!ye.j || !ee || void 0 === Me || !qe(te, le)) return;
                const se = (0, Ye.g)(Ee),
                  Qe = VP.current.hideNametag();
                (0, Ye.e)(Me, se, (() => qe(te, le))).catch((ee => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", ee)
                })).finally(Qe)
              },
              onSetupFailed: () => {
                zP(!0)
              }
            }), null !== OP && (0, Ge.jsx)(QP, {
              KN: OP.KN,
              zN: OP.zN,
              colourGroup: iP,
              onPickColour: ee => {
                aP(OP, ee)
              }
            }), null !== cP && (0, Ge.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, Ge.jsx)(HP, {
                get: cP
              })
            })]
          }), (0, Ge.jsx)("div", {
            ref: FP,
            className: "CharCustomisPartSelectorWrapper",
            ...SP,
            children: se.map((ee => {
              const Pe = (0, xP.d)(ee, hP.current);
              return (0, Ge.jsxs)("section", {
                ref: jP(ee),
                className: Qe()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !ZP(ee)
                }),
                children: [(0, Ge.jsxs)("h3", {
                  className: Qe()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== Pe
                  }),
                  children: [(0, Ge.jsx)(Je.b, {
                    name: me.B[ee]
                  }), we(me.F[ee]), null !== Pe && (0, Ge.jsx)(LP, {
                    name: Pe
                  })]
                }), ZP(ee) && PN(ee)]
              }, ee)
            }))
          })]
        })
      })
    }))
  },
  39067: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      f: () => Ye
    });
    var Me = Ne(2640),
      qe = Ne(2006);
    const ye = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(ee, Pe) {
        ee !== this.userContext && this.sendHeld(), this.userContext = ee;
        for (const [Me, qe] of Pe) this.pending.set(Me, qe);
        if (null !== this.timer) return;
        const Ne = this.lastSentAt + 1100 - Date.now();
        Ne <= 0 ? this.send(ee) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ne), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ee) {
        const Pe = Array.from(this.pending, (ee => {
          let [Pe, Ne] = ee;
          return {
            KN: Pe,
            zN: Ne
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Ne = this.heldWaiters;
        this.heldWaiters = [];
        const Me = qe.c.updateCosmetics(ee, Pe).then((() => !0), (ee => (console.error("Failed to update cosmetics", ee), !1))),
          ye = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([ye, Me]).then((ee => {
          let [Pe, Ne] = ee;
          return this.sendsInFlight--, Pe && Ne
        })), this.inFlight.then((ee => {
          for (const Pe of Ne) Pe(ee)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ee => {
          this.heldWaiters.push(ee)
        }))
      }
    };

    function Ye() {
      return ye.whenSaved()
    }

    function te(ee, Pe) {
      for (const [Ne, Me] of Pe) ee.setPlayerCosmetics(Ne, Me);
      if (null === Me.gameBridge.latest("connectedGame").websocketUrl) ye.save(ee, Pe);
      else
        for (const [Ne, qe] of Pe) Me.gameBridge.send("updateMyCosmetic", {
          KN: Ne,
          zN: qe
        })
    }
  },
  38968: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se,
      d: () => le,
      g: () => te
    });
    var Me = Ne(141);
    const qe = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let ye = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Ye = qe;
    new Map, new Map, new Map;

    function te(ee) {
      var Pe;
      return null !== (Pe = (0, Me.e)(ye, ee)) && void 0 !== Pe ? Pe : null
    }

    function le(ee) {
      var Pe;
      return null !== (Pe = (0, Me.e)(Ye, ee)) && void 0 !== Pe ? Pe : null
    }

    function se(ee, Pe) {
      const Ne = ee[Pe];
      return void 0 === Ne || null === ("pet" === Pe ? te(Ne) : le(Ne)) ? null : Ne
    }
  },
  46236: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      e: () => Ye
    });
    var Me = Ne(141),
      qe = Ne(38968);

    function ye(ee, Pe) {
      return "pet" === ee || "aura" === ee ? (0, qe.b)(Pe, ee) : null
    }

    function Ye(ee, Pe) {
      var Ne, ye, Ye;
      return null !== (Ne = null !== (ye = (0, Me.e)(ee, Pe)) && void 0 !== ye ? ye : null === (Ye = (0, qe.d)(Pe)) || void 0 === Ye ? void 0 : Ye.ownInFirstPerson) && void 0 !== Ne && Ne
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);