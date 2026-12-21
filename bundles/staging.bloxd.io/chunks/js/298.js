export const id = 298;
export const ids = [298];
export const modules = {
  55234: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      CharacterCustomisationUI: () => SR
    });
    var rk = jk(76),
      Yk = jk(4009),
      Qk = jk(6521),
      wk = jk(6477),
      Tk = jk(1454),
      ck = jk(1463),
      yk = jk(1383),
      Uk = jk.n(yk),
      Ak = jk(791),
      Ck = jk(757),
      Ek = jk(745),
      Gk = jk(460),
      Lk = jk(1528),
      Dk = jk(3284),
      bk = jk(2082),
      Bk = jk(4602),
      Ik = jk(7228),
      dk = jk(4977),
      lk = jk(2663),
      Sk = jk(1970),
      qk = jk(4203),
      nk = jk(21),
      Kk = jk(55243),
      ak = jk(2080),
      pk = jk(3282),
      zk = jk(4937),
      Fk = jk(3228),
      Hk = jk(1867);
    jk(4904), jk(39173), jk(4983);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    jk(5166);
    var Zk = jk(2691),
      tk = jk(5008),
      Xk = jk(4260),
      xk = jk(4660),
      Jk = jk(2015),
      Nk = jk(2220);
    class vk {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(kk) {
        null !== kk && kk !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = kk)
      }
      isFor(kk) {
        return null === this.accountId || this.accountId === kk
      }
      overlay(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return kk.map(((kk, jk) => {
          var rk, Yk;
          return null !== (rk = null !== (Yk = this.slots.get(jk)) && void 0 !== Yk ? Yk : Rk.get(jk)) && void 0 !== rk ? rk : kk
        }))
      }
    }
    class fk extends xk.e {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new vk;
        super("saved outfits", (async Rk => {
          const jk = kk.isFor(Rk.whamm),
            rk = new Map(kk.slots),
            Yk = await Jk.d.getSavedOutfits(Rk);
          return jk ? kk.overlay(Yk, rk) : Yk
        })), this.unsaved = kk, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(kk, Rk) {
        var jk, rk;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(kk)) || this.unsaved.before.set(kk, null !== (jk = null === (rk = this.getState().data) || void 0 === rk ? void 0 : rk[kk]) && void 0 !== jk ? jk : {});
        this.unsaved.slots.set(kk, Rk), this.update((jk => jk.map(((jk, rk) => rk === kk ? Rk : jk)))), this.sending || this.sendUnsaved()
      }
      clear(kk) {
        this.save(kk, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let kk = !1;
        for (; this.unsaved.slots.size > 0;) {
          const jk = new Map(this.unsaved.slots);
          let rk = this.getState().accountId;
          try {
            const kk = await ck.userContextManager.getCurrentUserContext();
            if (rk = kk.whamm, this.unsaved.moveTo(kk.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Rk,
              data: Yk
            } = this.getState();
            let Qk = Yk;
            Rk === kk.whamm && null !== Qk || (Qk = this.unsaved.overlay(await Jk.d.getSavedOutfits(kk)), this.refresh()), await Jk.d.setSavedOutfits(kk, Qk), this.unsaved.isFor(kk.whamm) && Qk.forEach(((kk, Rk) => {
              const rk = this.unsaved.slots.get(Rk);
              void 0 === rk || rk === jk.get(Rk) ? this.unsaved.before.delete(Rk) : this.unsaved.before.set(Rk, kk)
            }))
          } catch (Rk) {
            if (console.error("Failed to save outfits", Rk), this.getState().accountId === rk && [...this.unsaved.slots].every((kk => {
                let [Rk, rk] = kk;
                return jk.get(Rk) === rk
              }))) {
              const Rk = [...jk.values()].every(Ik.i);
              Nk.e.showMessage({
                translationKey: Rk ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const rk = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((kk => kk.map(((kk, Rk) => {
                var jk;
                return null !== (jk = rk.get(Rk)) && void 0 !== jk ? jk : kk
              })))), kk = !0
            }
          }
          for (const [kk, Rk] of jk) this.unsaved.slots.get(kk) === Rk && this.unsaved.slots.delete(kk)
        }
        this.sending = !1, kk && this.refresh()
      }
    }
    const ik = new fk;
    var Vk = jk(1828),
      sk = jk(1413);

    function uk(kk) {
      let {
        wornOutfit: Rk,
        onApply: jk
      } = kk;
      const {
        t: Yk
      } = (0, Lk.D)(), {
        accountId: Qk,
        data: wk
      } = (0, xk.m)(ik, !1), {
        userContext: ck
      } = (0, Tk.d)();

      function yk(kk) {
        var jk;
        (0, Ik.b)(null !== (jk = ik.getState().data) && void 0 !== jk ? jk : [], Rk, kk) ? Nk.e.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): ik.save(kk, Rk)
      }
      return (0, rk.useEffect)((() => {
        ik.ensureLoaded()
      }), []), null === wk || Qk !== ck.whamm ? null : (0, sk.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, sk.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: Yk("homePage:myOutfits")
        }), (0, sk.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: wk.map(((kk, rk) => {
            const wk = (0, Ik.i)(kk);
            return (0, sk.jsxs)("div", {
              className: Uk()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !wk
              }),
              children: [(0, sk.jsxs)("div", {
                ...(0, Sk.hb)(),
                role: wk ? "button" : "link",
                "data-pad-focusable": !0,
                className: Uk()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: wk,
                  CharacterPresetCardActive: !wk && (0, Ik.e)(kk, Rk)
                }),
                onClick: () => {
                  wk ? yk(rk) : jk(kk)
                },
                children: [wk && (0, sk.jsxs)(sk.Fragment, {
                  children: [(0, sk.jsx)(Hk.e, {
                    name: "plus"
                  }), Yk("homePage:saveOutfit")]
                }), !wk && (0, sk.jsxs)(sk.Fragment, {
                  children: [(0, sk.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, sk.jsx)(Xk.d, {
                      cosmetics: kk
                    })
                  }), (0, sk.jsx)(Sk._, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, Ik.e)(Rk, kk) || yk(rk)
                    },
                    children: Yk("general:save")
                  })]
                })]
              }), !wk && (0, sk.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Yk("general:delete"),
                title: Yk("general:delete"),
                onClick: () => {
                  !async function(kk, Rk) {
                    const jk = await Vk.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: rk,
                        data: Yk
                      } = ik.getState();
                    !0 === jk && rk === Qk && null !== Yk && (0, Ik.g)(Yk[kk], Rk) && ik.clear(kk)
                  }(rk, kk)
                },
                children: (0, sk.jsx)(Hk.e, {
                  name: "trash-can"
                })
              })]
            }, rk)
          }))
        })]
      })
    }
    var Pk = jk(472),
      mk = jk(1833),
      hk = jk(3224);

    function gk() {
      (0, hk.u)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function ek(kk) {
      let {
        lj: Rk,
        Sj: jk,
        missingRanks: rk,
        playerRanks: Yk,
        canBuy: Qk,
        closePopup: wk
      } = kk;
      const {
        t: Tk
      } = (0, Lk.D)(), ck = (0, qk.t)(Date.now()), yk = Ek.p.find((kk => Yk.includes(kk.rank))), Uk = Tk((void 0 === yk ? ck : (0, qk.o)(yk.id)).nameKey), {
        title: Ak,
        subtitle: Gk,
        textOpts: Dk,
        soldRankUnlocks: bk
      } = function(kk, Rk, jk, rk) {
        const Yk = kk.find((kk => !(0, Ek.i)(Ek.p, kk)));
        if (void 0 === Yk) return {
          title: jk.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Yk) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: rk
            }
          },
          soldRankUnlocks: !1
        };
        const Qk = {
          rank: Ck.l[Yk].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Rk.some(Ck.p) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Qk,
            subtitle: {
              ...Qk,
              tierRank: rk
            }
          },
          soldRankUnlocks: !1
        }
      }(rk, Yk, ck, Uk), Bk = Qk && bk;
      return (0, sk.jsx)(mk.k, {
        className: "RankLockedCosmeticPopup",
        title: Ak,
        subtitle: Gk,
        textOpts: Dk,
        confirm: Bk ? {
          text: "general:getItNow",
          onClick: () => {
            wk(), gk()
          }
        } : {
          text: "general:ok",
          onClick: wk
        },
        cancel: Bk ? {
          text: "general:cancel",
          onClick: wk
        } : void 0,
        children: (0, sk.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, sk.jsx)(tk.e, {
            lj: Rk,
            Sj: jk
          })
        })
      })
    }
    var Wk = jk(39248),
      Ok = jk(4580);

    function Mk(kk, Rk) {
      const jk = (0, Dk.l)(kk, Rk);
      return void 0 === (null === jk || void 0 === jk ? void 0 : jk.colourGroup) ? null : `${jk.cosmeticPack}_${kk}_${jk.colourGroup}`
    }

    function kR(kk, Rk) {
      const jk = new Set,
        rk = new Set,
        Yk = new Set;
      for (const Qk of Object.keys(Dk.i[kk])) {
        const wk = Mk(kk, Qk);
        null !== wk && ((0, Ok.t)(kk, Qk, Rk) ? (rk.add(wk), (0, Ok.x)((0, Dk.l)(kk, Qk).cosmeticPack, Rk) || Yk.add(wk)) : jk.add(wk))
      }
      for (const Qk of jk) rk.has(Qk) && Yk.add(Qk);
      return Yk
    }

    function RR(kk, Rk, jk) {
      var rk;
      const Yk = (0, Dk.l)(kk, Rk);
      if (void 0 === (null === Yk || void 0 === Yk ? void 0 : Yk.colourGroup)) return null;
      const Qk = null === (rk = ak.c[Yk.cosmeticPack].colourGroups) || void 0 === rk ? void 0 : rk[Yk.colourGroup];
      return !0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.showSwatchSelector) || jk.has(Mk(kk, Rk)) ? null : Qk
    }

    function jR(kk, Rk, jk, rk) {
      return !(0, Ok.t)(kk, Rk, jk) || rk && null !== (0, Ok.k)(kk, Rk, jk)
    }

    function rR(kk, Rk, jk, rk) {
      const Yk = kR(kk, Rk),
        Qk = [],
        wk = Object.keys(Dk.i[kk]).sort(((Rk, jk) => {
          var rk, Yk, Qk, wk;
          return (null !== (rk = null === (Yk = (0, Dk.l)(kk, Rk)) || void 0 === Yk ? void 0 : Yk.clientIdx) && void 0 !== rk ? rk : 0) - (null !== (Qk = null === (wk = (0, Dk.l)(kk, jk)) || void 0 === wk ? void 0 : wk.clientIdx) && void 0 !== Qk ? Qk : 0)
        }));
      for (const ck of wk) {
        var Tk;
        if (!jR(kk, ck, Rk, jk)) continue;
        const wk = RR(kk, ck, Yk),
          yk = (0, Dk.j)(ck);
        if (null === wk || !yk) {
          Qk.push({
            Sj: ck,
            hasColours: !1
          });
          continue
        }
        const Uk = (0, ak.i)(wk.colours),
          Ak = null !== (Tk = rk[Mk(kk, ck)]) && void 0 !== Tk ? Tk : Uk;
        (null === (0, Dk.l)(kk, `${kk}_${yk[0]}_${Ak}`) ? Uk : Ak).toString() === yk[1].toString() && Qk.push({
          Sj: ck,
          hasColours: !0
        })
      }
      return Qk
    }
    const YR = CSS.supports("content-visibility", "auto");

    function QR(kk, Rk, jk) {
      const Yk = (0, rk.useRef)(null),
        Qk = (0, rk.useRef)(new Map),
        wk = (0, rk.useRef)(null),
        Tk = (0, rk.useRef)(null),
        [ck, yk] = (0, rk.useState)(new Set);

      function Uk() {
        null !== Tk.current && (cancelAnimationFrame(Tk.current), Tk.current = null)
      }

      function Ak(kk, Rk, jk) {
        if (0 === jk) return void(Tk.current = null);
        const rk = Yk.current,
          Qk = rk.scrollTop;
        rk.scrollTop += kk.getBoundingClientRect().top - rk.getBoundingClientRect().top;
        const wk = rk.scrollTop === Qk ? Rk + 1 : 0;
        Tk.current = wk > 2 ? null : requestAnimationFrame((() => {
          Ak(kk, wk, jk - 1)
        }))
      }
      return (0, rk.useEffect)((() => {
        if (YR) return;
        const kk = new Map;
        for (const [jk, rk] of Qk.current) kk.set(rk, jk);
        const Rk = new IntersectionObserver((Rk => {
          const jk = Rk.filter((kk => kk.isIntersecting));
          jk.length > 0 && yk((Rk => {
            const rk = new Set(Rk);
            for (const Yk of jk) rk.add(kk.get(Yk.target));
            return rk
          }))
        }), {
          root: Yk.current,
          rootMargin: "100% 0px"
        });
        for (const jk of kk.keys()) Rk.observe(jk);
        return () => {
          Rk.disconnect()
        }
      }), [kk]), (0, rk.useLayoutEffect)((() => {
        var rk;
        const Yk = 0 === Rk.seq ? kk[0] : kk.includes(Rk.tab) ? Rk.tab : null !== (rk = wk.current) && void 0 !== rk ? rk : kk[0];
        wk.current = Yk, jk(Yk);
        const Tk = Qk.current.get(Rk.tab);
        return 0 !== Rk.seq && Tk && Ak(Tk, 0, 30), Uk
      }), [Rk]), {
        listRef: Yk,
        listProps: {
          onScroll: function() {
            if (null !== Tk.current) return;
            const Rk = Yk.current,
              rk = Rk.getBoundingClientRect().top,
              ck = Rk.scrollTop + Rk.clientHeight >= Rk.scrollHeight - 2;
            let yk = kk[0];
            for (const jk of kk) {
              const kk = Qk.current.get(jk);
              kk && (ck || kk.getBoundingClientRect().top <= rk + 48) && (yk = jk)
            }
            yk !== wk.current && (wk.current = yk, jk(yk))
          },
          onWheel: Uk,
          onTouchStart: Uk,
          onPointerDown: Uk,
          onKeyDown: Uk
        },
        isSectionDrawn: kk => YR || ck.has(kk),
        sectionRef: kk => Rk => {
          Rk ? Qk.current.set(kk, Rk) : Qk.current.delete(kk)
        }
      }
    }
    var wR = jk(3287),
      TR = jk(5e3),
      cR = jk(1842);

    function yR(kk) {
      let {
        emotes: Rk,
        equippedEmoteIds: jk,
        ownedPacks: rk,
        onUpdateLoadout: Yk,
        onEmoteSelected: Qk,
        onEquipPreviewSkin: wk
      } = kk;
      const {
        t: Tk
      } = (0, Lk.D)(), ck = new Set(jk), yk = jk.length >= Ak.l;
      return (0, sk.jsxs)(sk.Fragment, {
        children: [!1, (0, sk.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, sk.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Tk("emotes:equippedCount", {
              count: jk.length,
              max: Ak.l
            })
          }), (0, sk.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Tk("emotes:loadoutHint")
          })]
        }), (0, sk.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: Rk.map((kk => {
            var Rk, wk;
            let {
              Sj: Ak
            } = kk;
            const Ck = Ak,
              Ek = jk.indexOf(Ck),
              Gk = -1 !== Ek,
              Lk = (0, Ok.t)("emote", Ck, rk),
              Dk = Lk || !Gk && yk;
            return (0, sk.jsxs)("div", {
              className: Uk()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: Gk
              }),
              onClick: () => {
                Qk(Ck)
              },
              children: [(0, sk.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, sk.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,TR.f)("emote",Ck)})`
                  },
                  "aria-hidden": !0
                }), (0, sk.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (Rk = null === (wk = (0, wR.j)(Ck)) || void 0 === wk ? void 0 : wk.displayName) && void 0 !== Rk ? Rk : Ck
                })]
              }), (0, sk.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [Gk && (0, sk.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Ek + 1
                }), Lk && (0, sk.jsx)(Hk.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, sk.jsx)(cR.c, {
                  tooltipInner: (0, sk.jsx)(sk.Fragment, {
                    children: Tk(Gk ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, sk.jsx)("div", {
                    className: Uk()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Dk,
                      EmoteCustomPartToggleEquipped: Gk
                    }),
                    onClick: kk => {
                      kk.stopPropagation(), Dk || function(kk) {
                        ck.has(kk) ? Yk(jk.filter((Rk => Rk !== kk))) : yk || Yk([...jk, kk])
                      }(Ck)
                    },
                    children: (0, sk.jsx)(Hk.e, {
                      name: Gk ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, Ck)
          }))
        })]
      })
    }
    var UR = jk(1606);

    function AR(kk) {
      var Rk;
      let {
        lj: jk,
        Sj: rk,
        colourGroup: Yk,
        onPickColour: Qk
      } = kk;
      const wk = null === (Rk = (0, Dk.j)(rk)) || void 0 === Rk ? void 0 : Rk[1].toString(),
        Tk = Yk.colours.map(((kk, Rk) => ({
          colour: kk,
          index: Rk
        }))).sort(((kk, Rk) => kk.colour.order - Rk.colour.order));
      return (0, sk.jsxs)(UR.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, sk.jsx)(Hk.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: Gk.S[jk]
        }), (0, sk.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: Tk.map((kk => {
            let {
              colour: Rk,
              index: jk
            } = kk;
            return (0, sk.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${jk+1}`,
              className: Uk()("CosmeticColorOption", {
                CosmeticColorOptionSelected: wk === jk.toString()
              }),
              style: {
                backgroundColor: `rgb(${Rk.rbg.join(",")})`
              },
              onClick: () => {
                Qk(jk)
              }
            }, Rk.rbg.join())
          }))
        })]
      })
    }
    var CR = jk(46392),
      ER = jk(6816);

    function GR(kk) {
      let {
        name: Rk
      } = kk;
      const {
        t: jk
      } = (0, Lk.D)(), {
        clientEscMenuOptions: rk
      } = (0, nk.p)(["clientEscMenuOptions"]), Yk = rk.ownCosmeticsInFirstPerson;
      return (0, sk.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [jk("general:showInFirstPerson"), (0, sk.jsx)(ER.c, {
          checked: (0, CR.f)(Yk, Rk),
          onChange: kk => {
            nk.c.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...Yk,
                [Rk]: kk.target.checked
              }
            })
          }
        })]
      })
    }
    var LR = jk(4860),
      DR = jk(4070);
    const bR = {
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

    function BR(kk) {
      let {
        get: {
          kind: Rk,
          pack: jk
        }
      } = kk;
      const {
        t: rk
      } = (0, Lk.D)();
      return (0, sk.jsxs)(Sk.P, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, LR.h)(jk, "triedOnGet")
        },
        children: [(0, sk.jsx)(Hk.e, {
          name: "store"
        }), "characters" === Rk ? rk("homePage:getPack", {
          name: (0, DR.e)(jk)
        }) : rk(bR[Rk])]
      })
    }
    var IR = jk(4587);

    function dR(kk) {
      let {
        locked: Rk,
        children: jk
      } = kk;
      return Rk ? (0, sk.jsx)(lR, {
        children: jk
      }) : jk
    }

    function lR(kk) {
      var Rk;
      let {
        children: jk
      } = kk;
      const {
        t: rk
      } = (0, Lk.D)(), {
        userContext: Yk
      } = (0, Tk.d)(), Qk = null !== (Rk = Yk.dailyDrop) && void 0 !== Rk && Rk.hidden ? rk("dailyDrop:lockedFromHidden") : rk("dailyDrop:lockedFrom");
      return (0, sk.jsx)(cR.c, {
        tooltipInner: (0, sk.jsx)(sk.Fragment, {
          children: Qk
        }),
        children: jk
      })
    }
    const SR = (0, rk.memo)((function(kk) {
      var Rk, jk;
      let {
        sections: yk,
        jump: xk,
        onSectionShown: Jk
      } = kk;
      const {
        t: Nk
      } = (0, Lk.D)(), {
        userContext: vk,
        isUserContextUpdating: fk
      } = (0, Tk.d)(), ik = (0, Yk.b)(), {
        gameState: mk
      } = (0, nk.p)(["gameState"]), [hk, jR] = (0, rk.useState)({}), YR = (0, rk.useRef)(hk);
      YR.current = hk;
      const [wR, TR] = (0, rk.useState)({}), [cR, UR] = (0, rk.useState)(null), {
        previewEmote: ER,
        triggerEmote: LR
      } = (0, dk.g)(), DR = (0, rk.useRef)(Ak.u.reduce(((kk, Rk) => (kk[Rk] = (0, Bk.c)(Rk), kk)), {})), bR = (0, rk.useRef)(!1), lR = (0, rk.useRef)(null), {
        listRef: SR,
        listProps: qR,
        isSectionDrawn: nR,
        sectionRef: KR
      } = QR(yk, xk, Jk), [aR, pR] = (0, rk.useState)(!1), zR = (0, rk.useRef)(ER);
      zR.current = ER;
      const FR = (0, rk.useRef)(null),
        HR = (0, rk.useRef)(null);

      function ZR() {
        null !== FR.current && (clearTimeout(FR.current), FR.current = null);
        const kk = HR.current;
        null !== kk && (HR.current = null, (0, Wk.c)(vk, [
          ["emote", kk]
        ]))
      }

      function oR(kk, Rk, jk) {
        var rk;
        DR.current = {
          ...DR.current,
          [kk]: Rk
        }, ik(), jk && (0, Wk.c)(vk, [
          [kk, Rk]
        ]);
        const Yk = (0, Dk.j)(Rk),
          Qk = Mk(kk, Rk);
        Yk && null !== Qk && TR((kk => ({
          ...kk,
          [Qk]: parseInt(Yk[1])
        }))), null !== (rk = lR.current) && void 0 !== rk && rk.isReady() && lR.current.updateCosmetic(kk, Rk)
      }

      function tR(kk) {
        jR((Rk => {
          const jk = {
            ...Rk
          };
          return delete jk[kk], jk
        }))
      }

      function XR(kk) {
        Object.keys(hk).length > 0 && jR({});
        const Rk = (0, Ok.j)(kk, DR.current, xR, NR);
        for (const [jk, rk] of Rk) oR(jk, rk, !1);
        Rk.length > 0 && (0, Wk.c)(vk, Rk)
      }(0, lk.d)("cosmeticsUpdated", (kk => {
        let Rk = !1;
        for (const {
            local: jk,
            lj: rk,
            Sj: Yk
          }
          of kk) {
          if (!jk) return;
          Rk = !0, bR.current || oR(rk, Yk, !1), ik()
        }
        Rk && (bR.current = !0)
      })), (0, rk.useEffect)((() => {
        if (!fk) {
          for (const [kk, Rk] of Object.entries(vk.getPlayerCosmetics())) oR(kk, Rk, !1);
          ik()
        }
      }), [fk]), (0, rk.useEffect)((() => () => {
        ZR()
      }), []);
      const xR = vk.getOwnedCosmeticPacks(),
        JR = (0, IR.d)(vk.dailyDrop, xR),
        NR = (kk, Rk) => (0, IR.g)(JR, kk, Rk),
        vR = (0, Zk.usePurchasesAllowed)(),
        fR = (0, rk.useMemo)((() => {
          const kk = new Map;
          for (const Rk of yk) "characters" !== Rk && kk.set(Rk, rR(Rk, xR, vR, wR));
          return kk
        }), [yk, xR, vR, wR]),
        iR = vk.getPlayerRanks(),
        VR = vk === ck.NULL_USER_CONTEXT ? "" : vk.getPlayerName(),
        sR = null !== (Rk = null !== (jk = hk.nameColour) && void 0 !== jk ? jk : vk.getPlayerCosmetics().nameColour) && void 0 !== Rk ? Rk : Ck.e,
        uR = (0, rk.useMemo)((() => ({
          name: VR,
          ranks: iR,
          nameColour: sR
        })), [VR, iR, sR]),
        PR = Object.entries(bk.d).filter((kk => {
          let [Rk, jk] = kk;
          const rk = ak.c[jk.cosmeticPack],
            Yk = (0, pk.B)(jk.cosmetics, xR) || (0, Ok.z)(jk.cosmetics, xR),
            Qk = void 0 !== (0, Ok.e)(Rk);
          return !!(rk.clientSelectable || Qk || Yk) && !((rk.purchasable || Qk) && !Yk && !vR)
        })),
        mR = "piece" === (null === cR || void 0 === cR ? void 0 : cR.kind) ? cR : null,
        hR = null !== mR && hk[mR.lj] === mR.Sj,
        gR = null !== mR && !hR && DR.current[mR.lj] === mR.Sj,
        eR = null === mR ? null : function(kk, Rk, jk) {
          return RR(kk, Rk, kR(kk, jk))
        }(mR.lj, mR.Sj, xR),
        WR = (hR || gR) && null !== eR ? mR : null,
        OR = vR && null !== cR ? (0, Ok.h)(cR, xR) : null;

      function MR(kk, Rk) {
        let {
          lj: jk,
          Sj: rk
        } = kk;
        const Yk = `${jk}_${(0,Dk.j)(rk)[0]}_${Rk}`;
        TR((kk => ({
          ...kk,
          [Mk(jk, rk)]: Rk
        }))), UR({
          kind: "piece",
          lj: jk,
          Sj: Yk
        }), ((kk, Rk) => (0, Ok.t)(kk, Rk, xR) || NR(kk, Rk))(jk, Yk) ? jR((kk => ({
          ...kk,
          [jk]: Yk
        }))) : (hk[jk] && tR(jk), oR(jk, Yk, !0))
      }

      function kj(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rk = Rk === DR.current[kk],
          Yk = hk[kk] === Rk,
          Qk = (0, Ok.t)(kk, Rk, xR),
          wk = !Qk && (0, IR.g)(JR, kk, Rk),
          Tk = Qk || wk,
          ck = Tk || rk ? [] : function(kk, Rk, jk) {
            if ("cape" === kk) {
              const {
                needsSuperRankPerks: kk,
                rank: rk
              } = Ck.j[Rk];
              return [...kk && !(0, Ek.d)(jk) ? [Ek.s.rank] : [], ...void 0 === rk || jk.includes(rk) ? [] : [rk]]
            }
            return "nameColour" !== kk || (0, Pk.wd)(jk, Rk) ? [] : [Ek.s.rank]
          }(kk, Rk, iR),
          yk = 0 === ck.length;
        return (0, sk.jsx)(dR, {
          locked: wk,
          children: (0, sk.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Uk()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: rk && !Yk,
              TryingOnCharCustomPartWrapper: Yk,
              DisabledCharCustomPartWrapper: !yk,
              CharCustomPartWrapperProfileEffect: "profileEffect" === kk
            }),
            onClick: () => {
              if (!yk) return jk = {
                lj: kk,
                Sj: Rk,
                missingRanks: ck,
                playerRanks: iR,
                canBuy: vR
              }, void Vk.NotificationProvider.showCustomPopup({
                body: kk => (0, sk.jsx)(ek, {
                  ...jk,
                  closePopup: kk
                }),
                disableExitButton: !0
              });
              var jk;
              if (UR({
                  kind: "piece",
                  lj: kk,
                  Sj: Rk
                }), Tk) jR((jk => {
                if (jk[kk] === Rk) {
                  const Rk = {
                    ...jk
                  };
                  return delete Rk[kk], Rk
                }
                return {
                  ...jk,
                  [kk]: Rk
                }
              }));
              else {
                var rk;
                if (hk[kk] && tR(kk), Rk === DR.current[kk]) return;
                (aR || null !== (rk = lR.current) && void 0 !== rk && rk.isReady()) && oR(kk, Rk, !0)
              }
            },
            children: ["profileEffect" === kk && (0, sk.jsx)(zk.b, {
              profileEffect: Rk,
              name: vk.getPlayerName(),
              cosmetics: vk.getPlayerCosmetics()
            }), "profileEffect" !== kk && (0, sk.jsx)(tk.e, {
              lj: kk,
              Sj: Rk
            }), Tk && (0, sk.jsx)(Hk.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), jk && (0, sk.jsx)(Hk.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, Rk)
      }

      function Rj() {
        return (0, sk.jsxs)(sk.Fragment, {
          children: [!1, (0, sk.jsx)(uk, {
            wornOutfit: (0, Ik.k)(DR.current),
            onApply: kk => {
              XR(kk)
            }
          }), (0, sk.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: PR.map((kk => {
              let [Rk, jk] = kk;
              const {
                cosmetics: rk
              } = jk, Yk = (0, bk.g)(jk), Qk = (0, Ok.w)(rk, xR), wk = !Qk && function(kk, Rk) {
                return Object.entries(Rk).some((Rk => {
                  let [jk, rk] = Rk;
                  return (0, IR.g)(kk, jk, rk)
                }))
              }(JR, rk), Tk = Qk || wk, ck = (0, Ik.e)(Yk, hk), yk = !ck && (0, Ik.e)(rk, DR.current);
              return (0, sk.jsx)(dR, {
                locked: wk,
                children: (0, sk.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Uk()("CharacterPresetCard", {
                    CharacterPresetCardActive: yk,
                    CharacterPresetCardTryingOn: ck
                  }),
                  onClick: () => {
                    UR({
                      kind: "characters",
                      setName: Rk
                    }), Tk && !(0, Ok.z)(rk, xR) ? function(kk) {
                      (0, Ik.e)(kk, hk) ? jR({}): jR({
                        ...kk
                      })
                    }(Yk) : XR(Yk)
                  },
                  children: [(0, sk.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,Fk.f)(Rk)})`
                    }
                  }), Tk && (0, sk.jsx)(Hk.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, Rk)
            }))
          }), PR.map((kk => {
            let [Rk, {
              cosmetics: jk
            }] = kk;
            return (0, Ok.z)(jk, xR) && (0, sk.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Ok.c)(jk).map((kk => {
                let [Rk, jk] = kk;
                return kj(Rk, jk)
              }))
            }, Rk)
          }))]
        })
      }

      function jj(kk) {
        return (0, sk.jsxs)(sk.Fragment, {
          children: [("cape" === kk || "nameColour" === kk) && !(0, Ek.d)(iR) && (0, sk.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, sk.jsx)(qk.i, {}), Nk((0, qk.t)(Date.now()).unlockWithKey), vR && (0, sk.jsx)(Sk.j, {
              onClick: () => {
                gk()
              },
              children: Nk("general:getItNow")
            })]
          }), "characters" === kk && Rj(), "emote" === kk && (0, sk.jsx)(yR, {
            emotes: fR.get("emote"),
            equippedEmoteIds: (0, Ok.m)(DR.current.emote, xR, NR),
            ownedPacks: xR,
            onUpdateLoadout: kk => {
              const Rk = (0, Bk.j)(kk);
              var jk;
              DR.current = {
                ...DR.current,
                emote: Rk
              }, vk.setPlayerCosmetics("emote", Rk), ik(), jk = Rk, HR.current = jk, null !== FR.current && clearTimeout(FR.current), FR.current = setTimeout(ZR, 350)
            },
            onEmoteSelected: kk => {
              LR(kk), UR({
                kind: "piece",
                lj: "emote",
                Sj: kk
              })
            },
            onEquipPreviewSkin: () => {
              ! function(kk, Rk) {
                for (const jk of Ak.u)(0, bk.i)(jk) && kk(jk, "skin" === jk ? "skin_preview" : `${jk}_none`, !1);
                Rk()
              }(oR, ik)
            }
          }), "characters" !== kk && "emote" !== kk && (Rk = kk, (0, sk.jsxs)(sk.Fragment, {
            children: [!1, (0, sk.jsx)("div", {
              className: Uk()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === Rk
              }),
              children: fR.get(Rk).map((kk => {
                let {
                  Sj: jk,
                  hasColours: rk
                } = kk;
                return kj(Rk, jk, rk)
              }))
            })]
          }))]
        });
        var Rk
      }
      return (0, sk.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, sk.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, sk.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [aR && (0, sk.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, sk.jsx)(Xk.d, {
                cosmetics: {
                  ...DR.current,
                  ...hk
                }
              })
            }), !aR && (0, sk.jsx)(Kk.CharacterPreview, {
              ref: lR,
              forcedCosmetics: hk,
              UA: ER.id,
              emotePlaySeq: ER.seq,
              nametag: uR,
              OR: !0,
              loadingOutfit: vk.getPlayerCosmetics(),
              onReady: () => {
                for (const kk of Ak.u) oR(kk, DR.current[kk], !1)
              },
              onDrawn: kk => {
                var Rk, jk;
                const rk = null === (Rk = lR.current) || void 0 === Rk || null === (jk = Rk.getDevTools()) || void 0 === jk ? void 0 : jk.canvas(),
                  Yk = (kk, Rk) => 0 === Object.keys(YR.current).length && JSON.stringify(vk.getPlayerCosmetics()) === kk && zR.current.seq === Rk.seq && null === zR.current.id,
                  Tk = JSON.stringify(vk.getPlayerCosmetics()),
                  ck = zR.current;
                if (!Qk.n || !kk || void 0 === rk || !Yk(Tk, ck)) return;
                const yk = (0, wk.g)(vk),
                  Uk = lR.current.hideNametag();
                (0, wk.e)(rk, yk, (() => Yk(Tk, ck))).catch((kk => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", kk)
                })).finally(Uk)
              },
              onSetupFailed: () => {
                pR(!0)
              }
            }), null !== WR && (0, sk.jsx)(AR, {
              lj: WR.lj,
              Sj: WR.Sj,
              colourGroup: eR,
              onPickColour: kk => {
                MR(WR, kk)
              }
            }), null !== OR && (0, sk.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, sk.jsx)(BR, {
                get: OR
              })
            })]
          }), (0, sk.jsx)("div", {
            ref: SR,
            className: "CharCustomisPartSelectorWrapper",
            ...qR,
            children: yk.map((kk => {
              const Rk = (0, CR.c)(kk, DR.current);
              return (0, sk.jsxs)("section", {
                ref: KR(kk),
                className: Uk()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !nR(kk)
                }),
                children: [(0, sk.jsxs)("h3", {
                  className: Uk()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== Rk
                  }),
                  children: [(0, sk.jsx)(Hk.e, {
                    name: Gk.S[kk]
                  }), Nk(Gk.T[kk]), null !== Rk && (0, sk.jsx)(GR, {
                    name: Rk
                  })]
                }), nR(kk) && jj(kk)]
              }, kk)
            }))
          })]
        })
      })
    }))
  },
  39248: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      f: () => wk
    });
    var rk = jk(2604),
      Yk = jk(2015);
    const Qk = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
      }
      save(kk, Rk) {
        kk !== this.userContext && this.sendHeld(), this.userContext = kk;
        for (const [rk, Yk] of Rk) this.pending.set(rk, Yk);
        if (null !== this.timer) return;
        const jk = this.lastSentAt + 1100 - Date.now();
        jk <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), jk), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(kk) {
        const Rk = Array.from(this.pending, (kk => {
          let [Rk, jk] = kk;
          return {
            lj: Rk,
            Sj: jk
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const jk = this.heldWaiters;
        this.heldWaiters = [];
        const rk = Yk.d.updateCosmetics(kk, Rk).then((() => !0), (kk => (console.error("Failed to update cosmetics", kk), !1))),
          Qk = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([Qk, rk]).then((kk => {
          let [Rk, jk] = kk;
          return this.sendsInFlight--, Rk && jk
        })), this.inFlight.then((kk => {
          for (const Rk of jk) Rk(kk)
        }))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((kk => {
          this.heldWaiters.push(kk)
        }))
      }
    };

    function wk() {
      return Qk.whenSaved()
    }

    function Tk(kk, Rk) {
      for (const [jk, rk] of Rk) kk.setPlayerCosmetics(jk, rk);
      if (null === rk.gameBridge.latest("connectedGame").websocketUrl) Qk.save(kk, Rk);
      else
        for (const [jk, Yk] of Rk) rk.gameBridge.send("updateMyCosmetic", {
          lj: jk,
          Sj: Yk
        })
    }
  },
  39153: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      e: () => ck,
      i: () => Tk
    });
    var rk = jk(163);
    const Yk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Qk = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      wk = Yk;
    new Map, new Map, new Map;

    function Tk(kk) {
      var Rk;
      return null !== (Rk = (0, rk.b)(Qk, kk)) && void 0 !== Rk ? Rk : null
    }

    function ck(kk) {
      var Rk;
      return null !== (Rk = (0, rk.b)(wk, kk)) && void 0 !== Rk ? Rk : null
    }

    function yk(kk, Rk) {
      const jk = kk[Rk];
      return void 0 === jk || null === ("pet" === Rk ? Tk(jk) : ck(jk)) ? null : jk
    }
  },
  46392: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      f: () => wk
    });
    var rk = jk(163),
      Yk = jk(39153);

    function Qk(kk, Rk) {
      return "pet" === kk || "aura" === kk ? (0, Yk.c)(Rk, kk) : null
    }

    function wk(kk, Rk) {
      var jk, Qk, wk;
      return null !== (jk = null !== (Qk = (0, rk.b)(kk, Rk)) && void 0 !== Qk ? Qk : null === (wk = (0, Yk.e)(Rk)) || void 0 === wk ? void 0 : wk.ownInFirstPerson) && void 0 !== jk && jk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);