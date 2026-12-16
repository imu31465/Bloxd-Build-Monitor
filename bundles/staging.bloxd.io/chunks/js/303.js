export const id = 303;
export const ids = [303];
export const modules = {
  55337: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      CharacterCustomisationUI: () => AP
    });
    var Fw = Uw(76),
      Dw = Uw(4044),
      uw = Uw(6418),
      jw = Uw(6380),
      pw = Uw(1455),
      ow = Uw(1462),
      Lw = Uw(1390),
      Kw = Uw.n(Lw),
      tw = Uw(824),
      ew = Uw(769),
      Qw = Uw(756),
      hw = Uw(459),
      Ew = Uw(1527),
      Zw = Uw(3313),
      gw = Uw(2069),
      Ww = Uw(4619),
      nw = Uw(7195),
      sw = Uw(4994),
      aw = Uw(2683),
      Aw = Uw(1943),
      lw = Uw(4232),
      dw = Uw(18),
      Hw = Uw(55341),
      qw = Uw(2067),
      Mw = Uw(3304),
      mw = Uw(4942),
      fw = Uw(3248),
      Bw = Uw(1853);
    Uw(4905), Uw(38831), Uw(5001);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Uw(5193);
    var zw = Uw(2725),
      Yw = Uw(5030),
      Sw = Uw(4290),
      iw = Uw(4672),
      kw = Uw(1998),
      xw = Uw(2191);
    class Gw {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(ww) {
        null !== ww && ww !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = ww)
      }
      isFor(ww) {
        return null === this.accountId || this.accountId === ww
      }
      overlay(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return ww.map(((ww, Uw) => {
          var Fw, Dw;
          return null !== (Fw = null !== (Dw = this.slots.get(Uw)) && void 0 !== Dw ? Dw : Pw.get(Uw)) && void 0 !== Fw ? Fw : ww
        }))
      }
    }
    class vw extends iw.b {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Gw;
        super("saved outfits", (async Pw => {
          const Uw = ww.isFor(Pw.whamm),
            Fw = new Map(ww.slots),
            Dw = await kw.e.getSavedOutfits(Pw);
          return Uw ? ww.overlay(Dw, Fw) : Dw
        })), this.unsaved = ww, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(ww, Pw) {
        var Uw, Fw;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(ww)) || this.unsaved.before.set(ww, null !== (Uw = null === (Fw = this.getState().data) || void 0 === Fw ? void 0 : Fw[ww]) && void 0 !== Uw ? Uw : {});
        this.unsaved.slots.set(ww, Pw), this.update((Uw => Uw.map(((Uw, Fw) => Fw === ww ? Pw : Uw)))), this.sending || this.sendUnsaved()
      }
      clear(ww) {
        this.save(ww, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let ww = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Uw = new Map(this.unsaved.slots);
          let Fw = this.getState().accountId;
          try {
            const ww = await ow.userContextManager.getCurrentUserContext();
            if (Fw = ww.whamm, this.unsaved.moveTo(ww.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Pw,
              data: Dw
            } = this.getState();
            let uw = Dw;
            Pw === ww.whamm && null !== uw || (uw = this.unsaved.overlay(await kw.e.getSavedOutfits(ww)), this.refresh()), await kw.e.setSavedOutfits(ww, uw), this.unsaved.isFor(ww.whamm) && uw.forEach(((ww, Pw) => {
              const Fw = this.unsaved.slots.get(Pw);
              void 0 === Fw || Fw === Uw.get(Pw) ? this.unsaved.before.delete(Pw) : this.unsaved.before.set(Pw, ww)
            }))
          } catch (Pw) {
            if (console.error("Failed to save outfits", Pw), this.getState().accountId === Fw && [...this.unsaved.slots].every((ww => {
                let [Pw, Fw] = ww;
                return Uw.get(Pw) === Fw
              }))) {
              const Pw = [...Uw.values()].every(nw.h);
              xw.d.showMessage({
                translationKey: Pw ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Fw = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((ww => ww.map(((ww, Pw) => {
                var Uw;
                return null !== (Uw = Fw.get(Pw)) && void 0 !== Uw ? Uw : ww
              })))), ww = !0
            }
          }
          for (const [ww, Pw] of Uw) this.unsaved.slots.get(ww) === Pw && this.unsaved.slots.delete(ww)
        }
        this.sending = !1, ww && this.refresh()
      }
    }
    const Cw = new vw;
    var yw = Uw(1813),
      Rw = Uw(1428);

    function Ow(ww) {
      let {
        wornOutfit: Pw,
        onApply: Uw
      } = ww;
      const {
        t: Dw
      } = (0, Ew.F)(), {
        accountId: uw,
        data: jw
      } = (0, iw.i)(Cw, !1), {
        userContext: ow
      } = (0, pw.b)();

      function Lw(ww) {
        var Uw;
        (0, nw.b)(null !== (Uw = Cw.getState().data) && void 0 !== Uw ? Uw : [], Pw, ww) ? xw.d.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): Cw.save(ww, Pw)
      }
      return (0, Fw.useEffect)((() => {
        Cw.ensureLoaded()
      }), []), null === jw || uw !== ow.whamm ? null : (0, Rw.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, Rw.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: Dw("homePage:myOutfits")
        }), (0, Rw.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: jw.map(((ww, Fw) => {
            const jw = (0, nw.h)(ww);
            return (0, Rw.jsxs)("div", {
              className: Kw()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !jw
              }),
              children: [(0, Rw.jsxs)("div", {
                ...(0, Aw.ib)(),
                role: jw ? "button" : "link",
                "data-pad-focusable": !0,
                className: Kw()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: jw,
                  CharacterPresetCardActive: !jw && (0, nw.f)(ww, Pw)
                }),
                onClick: () => {
                  jw ? Lw(Fw) : Uw(ww)
                },
                children: [jw && (0, Rw.jsxs)(Rw.Fragment, {
                  children: [(0, Rw.jsx)(Bw.b, {
                    name: "plus"
                  }), Dw("homePage:saveOutfit")]
                }), !jw && (0, Rw.jsxs)(Rw.Fragment, {
                  children: [(0, Rw.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Rw.jsx)(Sw.d, {
                      cosmetics: ww
                    })
                  }), (0, Rw.jsx)(Aw.W, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, nw.f)(Pw, ww) || Lw(Fw)
                    },
                    children: Dw("general:save")
                  })]
                })]
              }), !jw && (0, Rw.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Dw("general:delete"),
                title: Dw("general:delete"),
                onClick: () => {
                  !async function(ww, Pw) {
                    const Uw = await yw.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: Fw,
                        data: Dw
                      } = Cw.getState();
                    !0 === Uw && Fw === uw && null !== Dw && (0, nw.g)(Dw[ww], Pw) && Cw.clear(ww)
                  }(Fw, ww)
                },
                children: (0, Rw.jsx)(Bw.b, {
                  name: "trash-can"
                })
              })]
            }, Fw)
          }))
        })]
      })
    }
    var Tw = Uw(472),
      Jw = Uw(1817),
      Vw = Uw(3239);

    function rw() {
      (0, Vw.t)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function Iw(ww) {
      let {
        jw: Pw,
        pw: Uw,
        missingRanks: Fw,
        playerRanks: Dw,
        canBuy: uw,
        closePopup: jw
      } = ww;
      const {
        t: pw
      } = (0, Ew.F)(), ow = (0, lw.p)(Date.now()), Lw = Qw.l.find((ww => Dw.includes(ww.rank))), Kw = pw((void 0 === Lw ? ow : (0, lw.l)(Lw.id)).nameKey), {
        title: tw,
        subtitle: hw,
        textOpts: Zw,
        soldRankUnlocks: gw
      } = function(ww, Pw, Uw, Fw) {
        const Dw = ww.find((ww => !(0, Qw.h)(Qw.l, ww)));
        if (void 0 === Dw) return {
          title: Uw.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Dw) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Fw
            }
          },
          soldRankUnlocks: !1
        };
        const uw = {
          rank: ew.h[Dw].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Pw.some(ew.o) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: uw,
            subtitle: {
              ...uw,
              tierRank: Fw
            }
          },
          soldRankUnlocks: !1
        }
      }(Fw, Dw, ow, Kw), Ww = uw && gw;
      return (0, Rw.jsx)(Jw.g, {
        className: "RankLockedCosmeticPopup",
        title: tw,
        subtitle: hw,
        textOpts: Zw,
        confirm: Ww ? {
          text: "general:getItNow",
          onClick: () => {
            jw(), rw()
          }
        } : {
          text: "general:ok",
          onClick: jw
        },
        cancel: Ww ? {
          text: "general:cancel",
          onClick: jw
        } : void 0,
        children: (0, Rw.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Rw.jsx)(Yw.b, {
            jw: Pw,
            pw: Uw
          })
        })
      })
    }
    var Xw = Uw(38956),
      Nw = Uw(4589);

    function bw(ww, Pw) {
      const Uw = (0, Zw.n)(ww, Pw);
      return void 0 === (null === Uw || void 0 === Uw ? void 0 : Uw.colourGroup) ? null : `${Uw.cosmeticPack}_${ww}_${Uw.colourGroup}`
    }

    function wP(ww, Pw) {
      const Uw = new Set,
        Fw = new Set,
        Dw = new Set;
      for (const uw of Object.keys(Zw.i[ww])) {
        const jw = bw(ww, uw);
        null !== jw && ((0, Nw.t)(ww, uw, Pw) ? (Fw.add(jw), (0, Nw.w)((0, Zw.n)(ww, uw).cosmeticPack, Pw) || Dw.add(jw)) : Uw.add(jw))
      }
      for (const uw of Uw) Fw.has(uw) && Dw.add(uw);
      return Dw
    }

    function PP(ww, Pw, Uw) {
      var Fw;
      const Dw = (0, Zw.n)(ww, Pw);
      if (void 0 === (null === Dw || void 0 === Dw ? void 0 : Dw.colourGroup)) return null;
      const uw = null === (Fw = qw.c[Dw.cosmeticPack].colourGroups) || void 0 === Fw ? void 0 : Fw[Dw.colourGroup];
      return !0 !== (null === uw || void 0 === uw ? void 0 : uw.showSwatchSelector) || Uw.has(bw(ww, Pw)) ? null : uw
    }

    function UP(ww, Pw, Uw, Fw) {
      return !(0, Nw.t)(ww, Pw, Uw) || Fw && null !== (0, Nw.m)(ww, Pw, Uw)
    }

    function FP(ww, Pw, Uw, Fw) {
      const Dw = wP(ww, Pw),
        uw = [],
        jw = Object.keys(Zw.i[ww]).sort(((Pw, Uw) => {
          var Fw, Dw, uw, jw;
          return (null !== (Fw = null === (Dw = (0, Zw.n)(ww, Pw)) || void 0 === Dw ? void 0 : Dw.clientIdx) && void 0 !== Fw ? Fw : 0) - (null !== (uw = null === (jw = (0, Zw.n)(ww, Uw)) || void 0 === jw ? void 0 : jw.clientIdx) && void 0 !== uw ? uw : 0)
        }));
      for (const ow of jw) {
        var pw;
        if (!UP(ww, ow, Pw, Uw)) continue;
        const jw = PP(ww, ow, Dw),
          Lw = (0, Zw.j)(ow);
        if (null === jw || !Lw) {
          uw.push({
            pw: ow,
            hasColours: !1
          });
          continue
        }
        const Kw = (0, qw.i)(jw.colours),
          tw = null !== (pw = Fw[bw(ww, ow)]) && void 0 !== pw ? pw : Kw;
        (null === (0, Zw.n)(ww, `${ww}_${Lw[0]}_${tw}`) ? Kw : tw).toString() === Lw[1].toString() && uw.push({
          pw: ow,
          hasColours: !0
        })
      }
      return uw
    }
    const DP = CSS.supports("content-visibility", "auto");

    function uP(ww, Pw, Uw) {
      const Dw = (0, Fw.useRef)(null),
        uw = (0, Fw.useRef)(new Map),
        jw = (0, Fw.useRef)(null),
        pw = (0, Fw.useRef)(null),
        [ow, Lw] = (0, Fw.useState)(new Set);

      function Kw() {
        null !== pw.current && (cancelAnimationFrame(pw.current), pw.current = null)
      }

      function tw(ww, Pw, Uw) {
        if (0 === Uw) return void(pw.current = null);
        const Fw = Dw.current,
          uw = Fw.scrollTop;
        Fw.scrollTop += ww.getBoundingClientRect().top - Fw.getBoundingClientRect().top;
        const jw = Fw.scrollTop === uw ? Pw + 1 : 0;
        pw.current = jw > 2 ? null : requestAnimationFrame((() => {
          tw(ww, jw, Uw - 1)
        }))
      }
      return (0, Fw.useEffect)((() => {
        if (DP) return;
        const ww = new Map;
        for (const [Uw, Fw] of uw.current) ww.set(Fw, Uw);
        const Pw = new IntersectionObserver((Pw => {
          const Uw = Pw.filter((ww => ww.isIntersecting));
          Uw.length > 0 && Lw((Pw => {
            const Fw = new Set(Pw);
            for (const Dw of Uw) Fw.add(ww.get(Dw.target));
            return Fw
          }))
        }), {
          root: Dw.current,
          rootMargin: "100% 0px"
        });
        for (const Uw of ww.keys()) Pw.observe(Uw);
        return () => {
          Pw.disconnect()
        }
      }), [ww]), (0, Fw.useLayoutEffect)((() => {
        var Fw;
        const Dw = 0 === Pw.seq ? ww[0] : ww.includes(Pw.tab) ? Pw.tab : null !== (Fw = jw.current) && void 0 !== Fw ? Fw : ww[0];
        jw.current = Dw, Uw(Dw);
        const pw = uw.current.get(Pw.tab);
        return 0 !== Pw.seq && pw && tw(pw, 0, 30), Kw
      }), [Pw]), {
        listRef: Dw,
        listProps: {
          onScroll: function() {
            if (null !== pw.current) return;
            const Pw = Dw.current,
              Fw = Pw.getBoundingClientRect().top,
              ow = Pw.scrollTop + Pw.clientHeight >= Pw.scrollHeight - 2;
            let Lw = ww[0];
            for (const Uw of ww) {
              const ww = uw.current.get(Uw);
              ww && (ow || ww.getBoundingClientRect().top <= Fw + 48) && (Lw = Uw)
            }
            Lw !== jw.current && (jw.current = Lw, Uw(Lw))
          },
          onWheel: Kw,
          onTouchStart: Kw,
          onPointerDown: Kw,
          onKeyDown: Kw
        },
        isSectionDrawn: ww => DP || ow.has(ww),
        sectionRef: ww => Pw => {
          Pw ? uw.current.set(ww, Pw) : uw.current.delete(ww)
        }
      }
    }
    var jP = Uw(3322),
      pP = Uw(5028),
      oP = Uw(1825);

    function LP(ww) {
      let {
        emotes: Pw,
        equippedEmoteIds: Uw,
        ownedPacks: Fw,
        onUpdateLoadout: Dw,
        onEmoteSelected: uw,
        onEquipPreviewSkin: jw
      } = ww;
      const {
        t: pw
      } = (0, Ew.F)(), ow = new Set(Uw), Lw = Uw.length >= tw.m;
      return (0, Rw.jsxs)(Rw.Fragment, {
        children: [!1, (0, Rw.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Rw.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: pw("emotes:equippedCount", {
              count: Uw.length,
              max: tw.m
            })
          }), (0, Rw.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: pw("emotes:loadoutHint")
          })]
        }), (0, Rw.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: Pw.map((ww => {
            var Pw, jw;
            let {
              pw: tw
            } = ww;
            const ew = tw,
              Qw = Uw.indexOf(ew),
              hw = -1 !== Qw,
              Ew = (0, Nw.t)("emote", ew, Fw),
              Zw = Ew || !hw && Lw;
            return (0, Rw.jsxs)("div", {
              className: Kw()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: hw
              }),
              onClick: () => {
                uw(ew)
              },
              children: [(0, Rw.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, Rw.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,pP.f)("emote",ew)})`
                  },
                  "aria-hidden": !0
                }), (0, Rw.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (Pw = null === (jw = (0, jP.h)(ew)) || void 0 === jw ? void 0 : jw.displayName) && void 0 !== Pw ? Pw : ew
                })]
              }), (0, Rw.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [hw && (0, Rw.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Qw + 1
                }), Ew && (0, Rw.jsx)(Bw.b, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, Rw.jsx)(oP.f, {
                  tooltipInner: (0, Rw.jsx)(Rw.Fragment, {
                    children: pw(hw ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, Rw.jsx)("div", {
                    className: Kw()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Zw,
                      EmoteCustomPartToggleEquipped: hw
                    }),
                    onClick: ww => {
                      ww.stopPropagation(), Zw || function(ww) {
                        ow.has(ww) ? Dw(Uw.filter((Pw => Pw !== ww))) : Lw || Dw([...Uw, ww])
                      }(ew)
                    },
                    children: (0, Rw.jsx)(Bw.b, {
                      name: hw ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, ew)
          }))
        })]
      })
    }
    var KP = Uw(1597);

    function tP(ww) {
      var Pw;
      let {
        jw: Uw,
        pw: Fw,
        colourGroup: Dw,
        onPickColour: uw
      } = ww;
      const jw = null === (Pw = (0, Zw.j)(Fw)) || void 0 === Pw ? void 0 : Pw[1].toString(),
        pw = Dw.colours.map(((ww, Pw) => ({
          colour: ww,
          index: Pw
        }))).sort(((ww, Pw) => ww.colour.order - Pw.colour.order));
      return (0, Rw.jsxs)(KP.d, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, Rw.jsx)(Bw.b, {
          className: "CharCustomisationPiecePanelIcon",
          name: hw.M[Uw]
        }), (0, Rw.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: pw.map((ww => {
            let {
              colour: Pw,
              index: Uw
            } = ww;
            return (0, Rw.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Uw+1}`,
              className: Kw()("CosmeticColorOption", {
                CosmeticColorOptionSelected: jw === Uw.toString()
              }),
              style: {
                backgroundColor: `rgb(${Pw.rbg.join(",")})`
              },
              onClick: () => {
                uw(Uw)
              }
            }, Pw.rbg.join())
          }))
        })]
      })
    }
    var eP = Uw(46422),
      QP = Uw(6783);

    function hP(ww) {
      let {
        name: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Ew.F)(), {
        clientEscMenuOptions: Fw
      } = (0, dw.p)(["clientEscMenuOptions"]), Dw = Fw.ownCosmeticsInFirstPerson;
      return (0, Rw.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [Uw("general:showInFirstPerson"), (0, Rw.jsx)(QP.b, {
          checked: (0, eP.f)(Dw, Pw),
          onChange: ww => {
            dw.d.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...Dw,
                [Pw]: ww.target.checked
              }
            })
          }
        })]
      })
    }
    var EP = Uw(4864),
      ZP = Uw(4109);
    const gP = {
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

    function WP(ww) {
      let {
        get: {
          kind: Pw,
          pack: Uw
        }
      } = ww;
      const {
        t: Fw
      } = (0, Ew.F)();
      return (0, Rw.jsxs)(Aw.O, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, EP.f)(Uw, "triedOnGet")
        },
        children: [(0, Rw.jsx)(Bw.b, {
          name: "store"
        }), "characters" === Pw ? Fw("homePage:getPack", {
          name: (0, ZP.l)(Uw)
        }) : Fw(gP[Pw])]
      })
    }
    var nP = Uw(4594);

    function sP(ww) {
      let {
        locked: Pw,
        children: Uw
      } = ww;
      return Pw ? (0, Rw.jsx)(aP, {
        children: Uw
      }) : Uw
    }

    function aP(ww) {
      var Pw;
      let {
        children: Uw
      } = ww;
      const {
        t: Fw
      } = (0, Ew.F)(), {
        userContext: Dw
      } = (0, pw.b)(), uw = null !== (Pw = Dw.dailyDrop) && void 0 !== Pw && Pw.hidden ? Fw("dailyDrop:lockedFromHidden") : Fw("dailyDrop:lockedFrom");
      return (0, Rw.jsx)(oP.f, {
        tooltipInner: (0, Rw.jsx)(Rw.Fragment, {
          children: uw
        }),
        children: Uw
      })
    }
    const AP = (0, Fw.memo)((function(ww) {
      var Pw, Uw;
      let {
        sections: Lw,
        jump: iw,
        onSectionShown: kw
      } = ww;
      const {
        t: xw
      } = (0, Ew.F)(), {
        userContext: Gw,
        isUserContextUpdating: vw
      } = (0, pw.b)(), Cw = (0, Dw.e)(), {
        gameState: Jw
      } = (0, dw.p)(["gameState"]), [Vw, UP] = (0, Fw.useState)({}), DP = (0, Fw.useRef)(Vw);
      DP.current = Vw;
      const [jP, pP] = (0, Fw.useState)({}), [oP, KP] = (0, Fw.useState)(null), {
        previewEmote: QP,
        triggerEmote: EP
      } = (0, sw.g)(), ZP = (0, Fw.useRef)(tw.o.reduce(((ww, Pw) => (ww[Pw] = (0, Ww.e)(Pw), ww)), {})), gP = (0, Fw.useRef)(!1), aP = (0, Fw.useRef)(null), {
        listRef: AP,
        listProps: lP,
        isSectionDrawn: dP,
        sectionRef: HP
      } = uP(Lw, iw, kw), [qP, MP] = (0, Fw.useState)(!1), mP = (0, Fw.useRef)(QP);
      mP.current = QP;
      const fP = (0, Fw.useRef)(null),
        BP = (0, Fw.useRef)(null);

      function zP() {
        null !== fP.current && (clearTimeout(fP.current), fP.current = null);
        const ww = BP.current;
        null !== ww && (BP.current = null, (0, Xw.d)(Gw, [
          ["emote", ww]
        ]))
      }

      function YP(ww, Pw, Uw) {
        var Fw;
        ZP.current = {
          ...ZP.current,
          [ww]: Pw
        }, Cw(), Uw && (0, Xw.d)(Gw, [
          [ww, Pw]
        ]);
        const Dw = (0, Zw.j)(Pw),
          uw = bw(ww, Pw);
        Dw && null !== uw && pP((ww => ({
          ...ww,
          [uw]: parseInt(Dw[1])
        }))), null !== (Fw = aP.current) && void 0 !== Fw && Fw.isReady() && aP.current.updateCosmetic(ww, Pw)
      }

      function SP(ww) {
        UP((Pw => {
          const Uw = {
            ...Pw
          };
          return delete Uw[ww], Uw
        }))
      }

      function iP(ww) {
        Object.keys(Vw).length > 0 && UP({});
        const Pw = (0, Nw.j)(ww, ZP.current, kP, GP);
        for (const [Uw, Fw] of Pw) YP(Uw, Fw, !1);
        Pw.length > 0 && (0, Xw.d)(Gw, Pw)
      }(0, aw.c)("cosmeticsUpdated", (ww => {
        let Pw = !1;
        for (const {
            local: Uw,
            jw: Fw,
            pw: Dw
          }
          of ww) {
          if (!Uw) return;
          Pw = !0, gP.current || YP(Fw, Dw, !1), Cw()
        }
        Pw && (gP.current = !0)
      })), (0, Fw.useEffect)((() => {
        if (!vw) {
          for (const [ww, Pw] of Object.entries(Gw.getPlayerCosmetics())) YP(ww, Pw, !1);
          Cw()
        }
      }), [vw]), (0, Fw.useEffect)((() => () => {
        zP()
      }), []);
      const kP = Gw.getOwnedCosmeticPacks(),
        xP = (0, nP.d)(Gw.dailyDrop, kP),
        GP = (ww, Pw) => (0, nP.h)(xP, ww, Pw),
        vP = (0, zw.usePurchasesAllowed)(),
        CP = (0, Fw.useMemo)((() => {
          const ww = new Map;
          for (const Pw of Lw) "characters" !== Pw && ww.set(Pw, FP(Pw, kP, vP, jP));
          return ww
        }), [Lw, kP, vP, jP]),
        yP = Gw.getPlayerRanks(),
        RP = Gw === ow.NULL_USER_CONTEXT ? "" : Gw.getPlayerName(),
        OP = null !== (Pw = null !== (Uw = Vw.nameColour) && void 0 !== Uw ? Uw : Gw.getPlayerCosmetics().nameColour) && void 0 !== Pw ? Pw : ew.d,
        cP = (0, Fw.useMemo)((() => ({
          name: RP,
          ranks: yP,
          nameColour: OP
        })), [RP, yP, OP]),
        TP = Object.entries(gw.c).filter((ww => {
          let [Pw, Uw] = ww;
          const Fw = qw.c[Uw.cosmeticPack],
            Dw = (0, Mw.C)(Uw.cosmetics, kP) || (0, Nw.z)(Uw.cosmetics, kP),
            uw = void 0 !== (0, Nw.c)(Pw);
          return !!(Fw.clientSelectable || uw || Dw) && !((Fw.purchasable || uw) && !Dw && !vP)
        })),
        JP = "piece" === (null === oP || void 0 === oP ? void 0 : oP.kind) ? oP : null,
        VP = null !== JP && Vw[JP.jw] === JP.pw,
        rP = null !== JP && !VP && ZP.current[JP.jw] === JP.pw,
        IP = null === JP ? null : function(ww, Pw, Uw) {
          return PP(ww, Pw, wP(ww, Uw))
        }(JP.jw, JP.pw, kP),
        XP = (VP || rP) && null !== IP ? JP : null,
        NP = vP && null !== oP ? (0, Nw.d)(oP, kP) : null;

      function bP(ww, Pw) {
        let {
          jw: Uw,
          pw: Fw
        } = ww;
        const Dw = `${Uw}_${(0,Zw.j)(Fw)[0]}_${Pw}`;
        pP((ww => ({
          ...ww,
          [bw(Uw, Fw)]: Pw
        }))), KP({
          kind: "piece",
          jw: Uw,
          pw: Dw
        }), ((ww, Pw) => (0, Nw.t)(ww, Pw, kP) || GP(ww, Pw))(Uw, Dw) ? UP((ww => ({
          ...ww,
          [Uw]: Dw
        }))) : (Vw[Uw] && SP(Uw), YP(Uw, Dw, !0))
      }

      function wU(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Fw = Pw === ZP.current[ww],
          Dw = Vw[ww] === Pw,
          uw = (0, Nw.t)(ww, Pw, kP),
          jw = !uw && (0, nP.h)(xP, ww, Pw),
          pw = uw || jw,
          ow = pw || Fw ? [] : function(ww, Pw, Uw) {
            if ("cape" === ww) {
              const {
                needsSuperRankPerks: ww,
                rank: Fw
              } = ew.f[Pw];
              return [...ww && !(0, Qw.c)(Uw) ? [Qw.o.rank] : [], ...void 0 === Fw || Uw.includes(Fw) ? [] : [Fw]]
            }
            return "nameColour" !== ww || (0, Tw.kd)(Uw, Pw) ? [] : [Qw.o.rank]
          }(ww, Pw, yP),
          Lw = 0 === ow.length;
        return (0, Rw.jsx)(sP, {
          locked: jw,
          children: (0, Rw.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Kw()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: Fw && !Dw,
              TryingOnCharCustomPartWrapper: Dw,
              DisabledCharCustomPartWrapper: !Lw,
              CharCustomPartWrapperProfileEffect: "profileEffect" === ww
            }),
            onClick: () => {
              if (!Lw) return Uw = {
                jw: ww,
                pw: Pw,
                missingRanks: ow,
                playerRanks: yP,
                canBuy: vP
              }, void yw.NotificationProvider.showCustomPopup({
                body: ww => (0, Rw.jsx)(Iw, {
                  ...Uw,
                  closePopup: ww
                }),
                disableExitButton: !0
              });
              var Uw;
              if (KP({
                  kind: "piece",
                  jw: ww,
                  pw: Pw
                }), pw) UP((Uw => {
                if (Uw[ww] === Pw) {
                  const Pw = {
                    ...Uw
                  };
                  return delete Pw[ww], Pw
                }
                return {
                  ...Uw,
                  [ww]: Pw
                }
              }));
              else {
                var Fw;
                if (Vw[ww] && SP(ww), Pw === ZP.current[ww]) return;
                (qP || null !== (Fw = aP.current) && void 0 !== Fw && Fw.isReady()) && YP(ww, Pw, !0)
              }
            },
            children: ["profileEffect" === ww && (0, Rw.jsx)(mw.b, {
              profileEffect: Pw,
              name: Gw.getPlayerName(),
              cosmetics: Gw.getPlayerCosmetics()
            }), "profileEffect" !== ww && (0, Rw.jsx)(Yw.b, {
              jw: ww,
              pw: Pw
            }), pw && (0, Rw.jsx)(Bw.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Uw && (0, Rw.jsx)(Bw.b, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, Pw)
      }

      function PU() {
        return (0, Rw.jsxs)(Rw.Fragment, {
          children: [!1, (0, Rw.jsx)(Ow, {
            wornOutfit: (0, nw.i)(ZP.current),
            onApply: ww => {
              iP(ww)
            }
          }), (0, Rw.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: TP.map((ww => {
              let [Pw, Uw] = ww;
              const {
                cosmetics: Fw
              } = Uw, Dw = (0, gw.f)(Uw), uw = (0, Nw.v)(Fw, kP), jw = !uw && function(ww, Pw) {
                return Object.entries(Pw).some((Pw => {
                  let [Uw, Fw] = Pw;
                  return (0, nP.h)(ww, Uw, Fw)
                }))
              }(xP, Fw), pw = uw || jw, ow = (0, nw.f)(Dw, Vw), Lw = !ow && (0, nw.f)(Fw, ZP.current);
              return (0, Rw.jsx)(sP, {
                locked: jw,
                children: (0, Rw.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Kw()("CharacterPresetCard", {
                    CharacterPresetCardActive: Lw,
                    CharacterPresetCardTryingOn: ow
                  }),
                  onClick: () => {
                    KP({
                      kind: "characters",
                      setName: Pw
                    }), pw && !(0, Nw.z)(Fw, kP) ? function(ww) {
                      (0, nw.f)(ww, Vw) ? UP({}): UP({
                        ...ww
                      })
                    }(Dw) : iP(Dw)
                  },
                  children: [(0, Rw.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,fw.h)(Pw)})`
                    }
                  }), pw && (0, Rw.jsx)(Bw.b, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, Pw)
            }))
          }), TP.map((ww => {
            let [Pw, {
              cosmetics: Uw
            }] = ww;
            return (0, Nw.z)(Uw, kP) && (0, Rw.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Nw.b)(Uw).map((ww => {
                let [Pw, Uw] = ww;
                return wU(Pw, Uw)
              }))
            }, Pw)
          }))]
        })
      }

      function UU(ww) {
        return (0, Rw.jsxs)(Rw.Fragment, {
          children: [("cape" === ww || "nameColour" === ww) && !(0, Qw.c)(yP) && (0, Rw.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, Rw.jsx)(lw.h, {}), xw((0, lw.p)(Date.now()).unlockWithKey), vP && (0, Rw.jsx)(Aw.n, {
              onClick: () => {
                rw()
              },
              children: xw("general:getItNow")
            })]
          }), "characters" === ww && PU(), "emote" === ww && (0, Rw.jsx)(LP, {
            emotes: CP.get("emote"),
            equippedEmoteIds: (0, Nw.n)(ZP.current.emote, kP, GP),
            ownedPacks: kP,
            onUpdateLoadout: ww => {
              const Pw = (0, Ww.p)(ww);
              var Uw;
              ZP.current = {
                ...ZP.current,
                emote: Pw
              }, Gw.setPlayerCosmetics("emote", Pw), Cw(), Uw = Pw, BP.current = Uw, null !== fP.current && clearTimeout(fP.current), fP.current = setTimeout(zP, 350)
            },
            onEmoteSelected: ww => {
              EP(ww), KP({
                kind: "piece",
                jw: "emote",
                pw: ww
              })
            },
            onEquipPreviewSkin: () => {
              ! function(ww, Pw) {
                for (const Uw of tw.o)(0, gw.g)(Uw) && ww(Uw, "skin" === Uw ? "skin_preview" : `${Uw}_none`, !1);
                Pw()
              }(YP, Cw)
            }
          }), "characters" !== ww && "emote" !== ww && (Pw = ww, (0, Rw.jsxs)(Rw.Fragment, {
            children: [!1, (0, Rw.jsx)("div", {
              className: Kw()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === Pw
              }),
              children: CP.get(Pw).map((ww => {
                let {
                  pw: Uw,
                  hasColours: Fw
                } = ww;
                return wU(Pw, Uw, Fw)
              }))
            })]
          }))]
        });
        var Pw
      }
      return (0, Rw.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, Rw.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, Rw.jsx)("div", {
            ref: AP,
            className: "CharCustomisPartSelectorWrapper",
            ...lP,
            children: Lw.map((ww => {
              const Pw = (0, eP.b)(ww, ZP.current);
              return (0, Rw.jsxs)("section", {
                ref: HP(ww),
                className: Kw()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !dP(ww)
                }),
                children: [(0, Rw.jsxs)("h3", {
                  className: Kw()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== Pw
                  }),
                  children: [(0, Rw.jsx)(Bw.b, {
                    name: hw.M[ww]
                  }), xw(hw.N[ww]), null !== Pw && (0, Rw.jsx)(hP, {
                    name: Pw
                  })]
                }), dP(ww) && UU(ww)]
              }, ww)
            }))
          }), (0, Rw.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [qP && (0, Rw.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, Rw.jsx)(Sw.d, {
                cosmetics: {
                  ...ZP.current,
                  ...Vw
                }
              })
            }), !qP && (0, Rw.jsx)(Hw.CharacterPreview, {
              ref: aP,
              forcedCosmetics: Vw,
              Sp: QP.id,
              emotePlaySeq: QP.seq,
              nametag: cP,
              loadingOutfit: Gw.getPlayerCosmetics(),
              onReady: () => {
                for (const ww of tw.o) YP(ww, ZP.current[ww], !1)
              },
              onDrawn: ww => {
                var Pw, Uw;
                const Fw = null === (Pw = aP.current) || void 0 === Pw || null === (Uw = Pw.getDevTools()) || void 0 === Uw ? void 0 : Uw.canvas(),
                  Dw = (ww, Pw) => 0 === Object.keys(DP.current).length && JSON.stringify(Gw.getPlayerCosmetics()) === ww && mP.current.seq === Pw.seq && null === mP.current.id,
                  pw = JSON.stringify(Gw.getPlayerCosmetics()),
                  ow = mP.current;
                if (!uw.m || !ww || void 0 === Fw || !Dw(pw, ow)) return;
                const Lw = (0, jw.g)(Gw),
                  Kw = aP.current.hideNametag();
                (0, jw.c)(Fw, Lw, (() => Dw(pw, ow))).catch((ww => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", ww)
                })).finally(Kw)
              },
              onSetupFailed: () => {
                MP(!0)
              }
            }), null !== XP && (0, Rw.jsx)(tP, {
              jw: XP.jw,
              pw: XP.pw,
              colourGroup: IP,
              onPickColour: ww => {
                bP(XP, ww)
              }
            }), null !== NP && (0, Rw.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, Rw.jsx)(WP, {
                get: NP
              })
            })]
          })]
        })
      })
    }))
  },
  38956: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw,
      f: () => jw
    });
    var Fw = Uw(2629),
      Dw = Uw(1998);
    const uw = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(ww, Pw) {
        ww !== this.userContext && this.sendHeld(), this.userContext = ww;
        for (const [Fw, Dw] of Pw) this.pending.set(Fw, Dw);
        if (null !== this.timer) return;
        const Uw = this.lastSentAt + 1100 - Date.now();
        Uw <= 0 ? this.send(ww) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Uw), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(ww) {
        const Pw = Array.from(this.pending, (ww => {
          let [Pw, Uw] = ww;
          return {
            jw: Pw,
            pw: Uw
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Uw = this.heldWaiters;
        this.heldWaiters = [];
        const Fw = Dw.e.updateCosmetics(ww, Pw).then((() => !0), (ww => (console.error("Failed to update cosmetics", ww), !1))),
          uw = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([uw, Fw]).then((ww => {
          let [Pw, Uw] = ww;
          return this.sendsInFlight--, Pw && Uw
        })), this.inFlight.then((ww => {
          for (const Pw of Uw) Pw(ww)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((ww => {
          this.heldWaiters.push(ww)
        }))
      }
    };

    function jw() {
      return uw.whenSaved()
    }

    function pw(ww, Pw) {
      for (const [Uw, Fw] of Pw) ww.setPlayerCosmetics(Uw, Fw);
      if (null === Fw.gameBridge.latest("connectedGame").websocketUrl) uw.save(ww, Pw);
      else
        for (const [Uw, Dw] of Pw) Fw.gameBridge.send("updateMyCosmetic", {
          jw: Uw,
          pw: Dw
        })
    }
  },
  44838: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw,
      f: () => ow,
      i: () => pw
    });
    var Fw = Uw(166);
    const Dw = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let uw = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      jw = Dw;
    new Map, new Map, new Map;

    function pw(ww) {
      var Pw;
      return null !== (Pw = (0, Fw.e)(uw, ww)) && void 0 !== Pw ? Pw : null
    }

    function ow(ww) {
      var Pw;
      return null !== (Pw = (0, Fw.e)(jw, ww)) && void 0 !== Pw ? Pw : null
    }

    function Lw(ww, Pw) {
      const Uw = ww[Pw];
      return void 0 === Uw || null === ("pet" === Pw ? pw(Uw) : ow(Uw)) ? null : Uw
    }
  },
  46422: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => jw
    });
    var Fw = Uw(166),
      Dw = Uw(44838);

    function uw(ww, Pw) {
      return "pet" === ww || "aura" === ww ? (0, Dw.d)(Pw, ww) : null
    }

    function jw(ww, Pw) {
      var Uw, uw, jw;
      return null !== (Uw = null !== (uw = (0, Fw.e)(ww, Pw)) && void 0 !== uw ? uw : null === (jw = (0, Dw.f)(Pw)) || void 0 === jw ? void 0 : jw.ownInFirstPerson) && void 0 !== Uw && Uw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);