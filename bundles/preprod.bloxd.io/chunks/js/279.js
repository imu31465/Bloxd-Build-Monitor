export const id = 279;
export const ids = [279];
export const modules = {
  55270: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      CharacterCustomisationUI: () => Ae
    });
    var Xk = Ck(62),
      Sk = Ck(4181),
      Tk = Ck(1414),
      wk = Ck(1420),
      ik = Ck(1363),
      Gk = Ck.n(ik),
      Vk = Ck(758),
      Yk = Ck(413),
      dk = Ck(396),
      uk = Ck(447),
      Kk = Ck(1510),
      Qk = Ck(3502),
      Jk = Ck(2116),
      Pk = Ck(5199),
      xk = Ck(7893),
      ck = Ck(5584),
      Ak = Ck(2816),
      yk = Ck(2007),
      Uk = Ck(4630),
      Rk = Ck(21),
      lk = Ck(55272),
      pk = Ck(2114),
      nk = Ck(3495),
      fk = Ck(5527),
      Zk = Ck(3402),
      ak = Ck(1917);
    Ck(5027), Ck(40190), Ck(5588);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Ck(5818);
    var qk = Ck(2856),
      bk = Ck(5614),
      rk = Ck(4689),
      Mk = Ck(5248),
      jk = Ck(2058),
      Lk = Ck(2278);
    class zk {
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
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return kk.map(((kk, Ck) => {
          var Xk, Sk;
          return null !== (Xk = null !== (Sk = this.slots.get(Ck)) && void 0 !== Sk ? Sk : ek.get(Ck)) && void 0 !== Xk ? Xk : kk
        }))
      }
    }
    class hk extends Mk.e {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new zk;
        super("saved outfits", (async ek => {
          const Ck = kk.isFor(ek.whamm),
            Xk = new Map(kk.slots),
            Sk = await jk.c.getSavedOutfits(ek);
          return Ck ? kk.overlay(Sk, Xk) : Sk
        })), this.unsaved = kk, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(kk, ek) {
        var Ck, Xk;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(kk)) || this.unsaved.before.set(kk, null !== (Ck = null === (Xk = this.getState().data) || void 0 === Xk ? void 0 : Xk[kk]) && void 0 !== Ck ? Ck : {});
        this.unsaved.slots.set(kk, ek), this.update((Ck => Ck.map(((Ck, Xk) => Xk === kk ? ek : Ck)))), this.sending || this.sendUnsaved()
      }
      clear(kk) {
        this.save(kk, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let kk = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Ck = new Map(this.unsaved.slots);
          let Xk = this.getState().accountId;
          try {
            const kk = await wk.userContextManager.getCurrentUserContext();
            if (Xk = kk.whamm, this.unsaved.moveTo(kk.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: ek,
              data: Sk
            } = this.getState();
            let Tk = Sk;
            ek === kk.whamm && null !== Tk || (Tk = this.unsaved.overlay(await jk.c.getSavedOutfits(kk)), this.refresh()), await jk.c.setSavedOutfits(kk, Tk), this.unsaved.isFor(kk.whamm) && Tk.forEach(((kk, ek) => {
              const Xk = this.unsaved.slots.get(ek);
              void 0 === Xk || Xk === Ck.get(ek) ? this.unsaved.before.delete(ek) : this.unsaved.before.set(ek, kk)
            }))
          } catch (ek) {
            if (console.error("Failed to save outfits", ek), this.getState().accountId === Xk && [...this.unsaved.slots].every((kk => {
                let [ek, Xk] = kk;
                return Ck.get(ek) === Xk
              }))) {
              const ek = [...Ck.values()].every(xk.i);
              Lk.i.showMessage({
                translationKey: ek ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Xk = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((kk => kk.map(((kk, ek) => {
                var Ck;
                return null !== (Ck = Xk.get(ek)) && void 0 !== Ck ? Ck : kk
              })))), kk = !0
            }
          }
          for (const [kk, ek] of Ck) this.unsaved.slots.get(kk) === ek && this.unsaved.slots.delete(kk)
        }
        this.sending = !1, kk && this.refresh()
      }
    }
    const Dk = new hk;
    var Ek = Ck(1874),
      sk = Ck(1402);

    function Ik(kk) {
      let {
        wornOutfit: ek,
        onApply: Ck
      } = kk;
      const {
        t: Sk
      } = (0, Kk.D)(), {
        accountId: wk,
        data: ik
      } = (0, Mk.j)(Dk, !1), {
        userContext: Vk
      } = (0, Tk.b)();

      function Yk(kk) {
        var Ck;
        (0, xk.b)(null !== (Ck = Dk.getState().data) && void 0 !== Ck ? Ck : [], ek, kk) ? Lk.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): Dk.save(kk, ek)
      }
      return (0, Xk.useEffect)((() => {
        Dk.ensureLoaded()
      }), []), null === ik || wk !== Vk.whamm ? null : (0, sk.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, sk.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: Sk("homePage:myOutfits")
        }), (0, sk.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: ik.map(((kk, Xk) => {
            const Tk = (0, xk.i)(kk);
            return (0, sk.jsxs)("div", {
              className: Gk()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Tk
              }),
              children: [(0, sk.jsxs)("div", {
                ...(0, yk.gb)(),
                role: Tk ? "button" : "link",
                "data-pad-focusable": !0,
                className: Gk()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Tk,
                  CharacterPresetCardActive: !Tk && (0, xk.c)(kk, ek)
                }),
                onClick: () => {
                  Tk ? Yk(Xk) : Ck(kk)
                },
                children: [Tk && (0, sk.jsxs)(sk.Fragment, {
                  children: [(0, sk.jsx)(ak.c, {
                    name: "plus"
                  }), Sk("homePage:saveOutfit")]
                }), !Tk && (0, sk.jsxs)(sk.Fragment, {
                  children: [(0, sk.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, sk.jsx)(rk.e, {
                      cosmetics: kk
                    })
                  }), (0, sk.jsx)(yk._, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, xk.c)(ek, kk) || Yk(Xk)
                    },
                    children: Sk("general:save")
                  })]
                })]
              }), !Tk && (0, sk.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Sk("general:delete"),
                title: Sk("general:delete"),
                onClick: () => {
                  !async function(kk, ek) {
                    const Ck = await Ek.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        tone: "destructive"
                      }).getResult(),
                      {
                        accountId: Xk,
                        data: Sk
                      } = Dk.getState();
                    !0 === Ck && Xk === wk && null !== Sk && (0, xk.f)(Sk[kk], ek) && Dk.clear(kk)
                  }(Xk, kk)
                },
                children: (0, sk.jsx)(ak.c, {
                  name: "trash-can"
                })
              })]
            }, Xk)
          }))
        })]
      })
    }
    var tk = Ck(156),
      Wk = Ck(1876),
      Hk = Ck(3398);

    function vk() {
      (0, Hk.t)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function mk(kk) {
      let {
        CS: ek,
        XS: Ck,
        missingRanks: Xk,
        playerRanks: Sk,
        canBuy: Tk,
        closePopup: wk
      } = kk;
      const {
        t: ik
      } = (0, Kk.D)(), Gk = (0, Uk.p)(Date.now()), Vk = dk.r.find((kk => Sk.includes(kk.rank))), uk = ik((void 0 === Vk ? Gk : (0, Uk.j)(Vk.id)).nameKey), {
        title: Qk,
        subtitle: Jk,
        textOpts: Pk,
        soldRankUnlocks: xk
      } = function(kk, ek, Ck, Xk) {
        const Sk = kk.find((kk => !(0, dk.i)(dk.r, kk)));
        if (void 0 === Sk) return {
          title: Ck.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Sk) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Xk
            }
          },
          soldRankUnlocks: !1
        };
        const Tk = {
          rank: Yk.k[Sk].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: ek.some(Yk.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Tk,
            subtitle: {
              ...Tk,
              tierRank: Xk
            }
          },
          soldRankUnlocks: !1
        }
      }(Xk, Sk, Gk, uk), ck = Tk && xk;
      return (0, sk.jsx)(Wk.n, {
        className: "RankLockedCosmeticPopup",
        title: Qk,
        subtitle: Jk,
        textOpts: Pk,
        confirm: ck ? {
          text: "general:getItNow",
          onClick: () => {
            wk(), vk()
          }
        } : {
          text: "general:ok",
          onClick: wk
        },
        cancel: ck ? {
          text: "general:cancel",
          onClick: wk
        } : void 0,
        children: (0, sk.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, sk.jsx)(bk.c, {
            CS: ek,
            XS: Ck
          })
        })
      })
    }
    var Ok = Ck(39810),
      gk = Ck(5171);

    function Nk(kk, ek) {
      const Ck = (0, Qk.g)(kk, ek);
      return void 0 === (null === Ck || void 0 === Ck ? void 0 : Ck.colourGroup) ? null : `${Ck.cosmeticPack}_${kk}_${Ck.colourGroup}`
    }

    function Bk(kk, ek) {
      const Ck = new Set,
        Xk = new Set,
        Sk = new Set;
      for (const Tk of Object.keys(Qk.b[kk])) {
        const wk = Nk(kk, Tk);
        null !== wk && ((0, gk.D)(kk, Tk, ek) ? (Xk.add(wk), (0, gk.H)((0, Qk.g)(kk, Tk).cosmeticPack, ek) || Sk.add(wk)) : Ck.add(wk))
      }
      for (const Tk of Ck) Xk.has(Tk) && Sk.add(Tk);
      return Sk
    }

    function Fk(kk, ek, Ck) {
      var Xk;
      const Sk = (0, Qk.g)(kk, ek);
      if (void 0 === (null === Sk || void 0 === Sk ? void 0 : Sk.colourGroup)) return null;
      const Tk = null === (Xk = pk.c[Sk.cosmeticPack].colourGroups) || void 0 === Xk ? void 0 : Xk[Sk.colourGroup];
      return !0 !== (null === Tk || void 0 === Tk ? void 0 : Tk.showSwatchSelector) || Ck.has(Nk(kk, ek)) ? null : Tk
    }

    function ke(kk, ek, Ck, Xk) {
      return !(0, gk.D)(kk, ek, Ck) || Xk && null !== (0, gk.s)(kk, ek, Ck)
    }

    function ee(kk, ek, Ck, Xk) {
      const Sk = Bk(kk, ek),
        Tk = [],
        wk = Object.keys(Qk.b[kk]).sort(((ek, Ck) => {
          var Xk, Sk, Tk, wk;
          return (null !== (Xk = null === (Sk = (0, Qk.g)(kk, ek)) || void 0 === Sk ? void 0 : Sk.clientIdx) && void 0 !== Xk ? Xk : 0) - (null !== (Tk = null === (wk = (0, Qk.g)(kk, Ck)) || void 0 === wk ? void 0 : wk.clientIdx) && void 0 !== Tk ? Tk : 0)
        }));
      for (const Gk of wk) {
        var ik;
        if (!ke(kk, Gk, ek, Ck)) continue;
        const wk = Fk(kk, Gk, Sk),
          Vk = (0, Qk.f)(Gk);
        if (null === wk || !Vk) {
          Tk.push({
            XS: Gk,
            hasColours: !1
          });
          continue
        }
        const Yk = (0, pk.f)(wk.colours),
          dk = null !== (ik = Xk[Nk(kk, Gk)]) && void 0 !== ik ? ik : Yk;
        (null === (0, Qk.g)(kk, `${kk}_${Vk[0]}_${dk}`) ? Yk : dk).toString() === Vk[1].toString() && Tk.push({
          XS: Gk,
          hasColours: !0
        })
      }
      return Tk
    }
    const Ce = CSS.supports("content-visibility", "auto");
    var Xe = Ck(3508),
      Se = Ck(5607),
      oe = Ck(1884);

    function Te(kk) {
      let {
        emotes: ek,
        equippedEmoteIds: Ck,
        ownedPacks: Xk,
        onUpdateLoadout: Sk,
        onEmoteSelected: Tk,
        onEquipPreviewSkin: wk
      } = kk;
      const {
        t: ik
      } = (0, Kk.D)(), Yk = new Set(Ck), dk = Ck.length >= Vk.j;
      return (0, sk.jsxs)(sk.Fragment, {
        children: [!1, (0, sk.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, sk.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: ik("emotes:equippedCount", {
              count: Ck.length,
              max: Vk.j
            })
          }), (0, sk.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: ik("emotes:loadoutHint")
          })]
        }), (0, sk.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: ek.map((kk => {
            var ek, wk;
            let {
              XS: Vk
            } = kk;
            const uk = Vk,
              Kk = Ck.indexOf(uk),
              Qk = -1 !== Kk,
              Jk = (0, gk.D)("emote", uk, Xk),
              Pk = Jk || !Qk && dk;
            return (0, sk.jsxs)("div", {
              className: Gk()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: Qk
              }),
              "data-click-sound": "on",
              onClick: () => {
                Tk(uk)
              },
              children: [(0, sk.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, sk.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,Se.h)("emote",uk)})`
                  },
                  "aria-hidden": !0
                }), (0, sk.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (ek = null === (wk = (0, Xe.f)(uk)) || void 0 === wk ? void 0 : wk.displayName) && void 0 !== ek ? ek : uk
                })]
              }), (0, sk.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [Qk && (0, sk.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Kk + 1
                }), Jk && (0, sk.jsx)(ak.c, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, sk.jsx)(oe.g, {
                  tooltipInner: (0, sk.jsx)(sk.Fragment, {
                    children: ik(Qk ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, sk.jsx)("div", {
                    className: Gk()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Pk,
                      EmoteCustomPartToggleEquipped: Qk
                    }),
                    "data-click-sound": Pk ? "off" : "on",
                    onClick: kk => {
                      kk.stopPropagation(), Pk || function(kk) {
                        Yk.has(kk) ? Sk(Ck.filter((ek => ek !== kk))) : dk || Sk([...Ck, kk])
                      }(uk)
                    },
                    children: (0, sk.jsx)(ak.c, {
                      name: Qk ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, uk)
          }))
        })]
      })
    }
    var we = Ck(1579);

    function ie(kk) {
      var ek;
      let {
        CS: Ck,
        XS: Xk,
        colourGroup: Sk,
        onPickColour: Tk
      } = kk;
      const wk = null === (ek = (0, Qk.f)(Xk)) || void 0 === ek ? void 0 : ek[1].toString(),
        ik = Sk.colours.map(((kk, ek) => ({
          colour: kk,
          index: ek
        }))).sort(((kk, ek) => kk.colour.order - ek.colour.order));
      return (0, sk.jsxs)(we.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, sk.jsx)(ak.c, {
          className: "CharCustomisationPiecePanelIcon",
          name: uk.T[Ck]
        }), (0, sk.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: ik.map((kk => {
            let {
              colour: ek,
              index: Ck
            } = kk;
            return (0, sk.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Ck+1}`,
              className: Gk()("CosmeticColorOption", {
                CosmeticColorOptionSelected: wk === Ck.toString()
              }),
              style: {
                backgroundColor: `rgb(${ek.rbg.join(",")})`
              },
              onClick: () => {
                Tk(Ck)
              }
            }, ek.rbg.join())
          }))
        })]
      })
    }
    var Ge = Ck(46034),
      Ve = Ck(7495);

    function Ye(kk) {
      let {
        name: ek
      } = kk;
      const {
        t: Ck
      } = (0, Kk.D)(), {
        clientEscMenuOptions: Xk
      } = (0, Rk.r)(["clientEscMenuOptions"]), Sk = Xk.ownCosmeticsInFirstPerson;
      return (0, sk.jsxs)("label", {
        className: "CharCustomisationFirstPersonToggle",
        children: [Ck("general:showInFirstPerson"), (0, sk.jsx)(Ve.b, {
          checked: (0, Ge.c)(Sk, ek),
          onChange: kk => {
            Rk.b.setClientEscMenuOptions({
              ownCosmeticsInFirstPerson: {
                ...Sk,
                [ek]: kk.target.checked
              }
            })
          }
        })]
      })
    }
    var de = Ck(5492),
      ue = Ck(4274);
    const Ke = {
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

    function Qe(kk) {
      let {
        get: {
          kind: ek,
          pack: Ck
        }
      } = kk;
      const {
        t: Xk
      } = (0, Kk.D)();
      return (0, sk.jsxs)(yk.R, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, de.e)(Ck, "triedOnGet")
        },
        children: [(0, sk.jsx)(ak.c, {
          name: "store"
        }), "characters" === ek ? Xk("homePage:getPack", {
          name: (0, ue.j)(Ck)
        }) : Xk(Ke[ek])]
      })
    }
    var Je = Ck(5180);

    function Pe(kk) {
      let {
        locked: ek,
        children: Ck
      } = kk;
      return ek ? (0, sk.jsx)(xe, {
        children: Ck
      }) : Ck
    }

    function xe(kk) {
      var ek;
      let {
        children: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Kk.D)(), {
        userContext: Sk
      } = (0, Tk.b)(), wk = null !== (ek = Sk.dailyDrop) && void 0 !== ek && ek.hidden ? Xk("dailyDrop:lockedFromHidden") : Xk("dailyDrop:lockedFrom");
      return (0, sk.jsx)(oe.g, {
        tooltipInner: (0, sk.jsx)(sk.Fragment, {
          children: wk
        }),
        children: Ck
      })
    }
    var ce = Ck(40085);
    const Ae = (0, Xk.memo)((function(kk) {
      var ek, Ck, ik, Mk, jk, Lk;
      let {
        sections: zk,
        jump: hk,
        onSectionShown: Dk
      } = kk;
      const {
        t: Wk
      } = (0, Kk.D)(), {
        userContext: Hk,
        isUserContextUpdating: ke
      } = (0, Tk.b)(), Xe = (0, Sk.e)(), {
        gameState: Se
      } = (0, Rk.r)(["gameState"]), oe = (0, ce.h)(Hk), [we, Ve] = (0, Xk.useState)(null !== (ek = null === oe || void 0 === oe ? void 0 : oe.triedOn) && void 0 !== ek ? ek : {}), [de, ue] = (0, Xk.useState)(null !== (Ck = null === oe || void 0 === oe ? void 0 : oe.colourIdx) && void 0 !== Ck ? Ck : {}), [Ke, xe] = (0, Xk.useState)(null !== (ik = null === oe || void 0 === oe ? void 0 : oe.clicked) && void 0 !== ik ? ik : null), {
        previewEmote: Ae,
        triggerEmote: ye
      } = (0, ck.f)(), Ue = (0, Xk.useRef)(Vk.s.reduce(((kk, ek) => (kk[ek] = (0, Pk.d)(ek), kk)), {})), Re = (0, Xk.useRef)(!1), le = (0, Xk.useRef)(null), {
        listRef: pe,
        listProps: ne,
        isSectionDrawn: fe,
        sectionRef: Ze,
        scrollTop: ae
      } = function(kk, ek, Ck) {
        let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Tk = (0, Xk.useRef)(null),
          wk = (0, Xk.useRef)(null !== Sk && void 0 !== Sk ? Sk : 0),
          ik = (0, Xk.useRef)(Sk),
          Gk = (0, Xk.useRef)(new Map),
          Vk = (0, Xk.useRef)(null),
          Yk = (0, Xk.useRef)(null),
          [dk, uk] = (0, Xk.useState)(new Set);

        function Kk() {
          null !== Yk.current && (cancelAnimationFrame(Yk.current), Yk.current = null)
        }

        function Qk(kk, ek, Ck) {
          let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
            Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
          const ik = Tk.current,
            Gk = ik.scrollTop,
            Vk = kk();
          ik.scrollTop = Vk, wk.current = ek ? Vk : ik.scrollTop;
          const dk = ik.scrollTop === Gk ? Xk + 1 : 0;
          if (Sk <= 1 || dk > 2 && (!ek || Math.abs(ik.scrollTop - Vk) < 1)) return Yk.current = null, void Ck();
          Yk.current = requestAnimationFrame((() => {
            Qk(kk, ek, Ck, dk, Sk - 1)
          }))
        }

        function Jk() {
          if (null !== Yk.current) return;
          const ek = Tk.current;
          wk.current = ek.scrollTop;
          const Xk = ek.getBoundingClientRect().top,
            Sk = ek.scrollTop + ek.clientHeight >= ek.scrollHeight - 2;
          let ik = kk[0];
          for (const Ck of kk) {
            const kk = Gk.current.get(Ck);
            kk && (Sk || kk.getBoundingClientRect().top <= Xk + 48) && (ik = Ck)
          }
          ik !== Vk.current && (Vk.current = ik, Ck(ik))
        }
        return (0, Xk.useEffect)((() => {
          if (Ce) return;
          const kk = new Map;
          for (const [Ck, Xk] of Gk.current) kk.set(Xk, Ck);
          const ek = new IntersectionObserver((ek => {
            const Ck = ek.filter((kk => kk.isIntersecting));
            Ck.length > 0 && uk((ek => {
              const Xk = new Set(ek);
              for (const Sk of Ck) Xk.add(kk.get(Sk.target));
              return Xk
            }))
          }), {
            root: Tk.current,
            rootMargin: "100% 0px"
          });
          for (const Ck of kk.keys()) ek.observe(Ck);
          return () => {
            ek.disconnect()
          }
        }), [kk]), (0, Xk.useLayoutEffect)((() => {
          var Xk;
          const Sk = ik.current;
          if (ik.current = null, null !== Sk) return Qk((() => Sk), !0, Jk), Kk;
          const wk = 0 === ek.seq ? kk[0] : kk.includes(ek.tab) ? ek.tab : null !== (Xk = Vk.current) && void 0 !== Xk ? Xk : kk[0];
          Vk.current = wk, Ck(wk);
          const Yk = Gk.current.get(ek.tab);
          if (0 !== ek.seq && Yk) {
            const kk = Tk.current;
            Qk((() => kk.scrollTop + Yk.getBoundingClientRect().top - kk.getBoundingClientRect().top), !1, (() => {}))
          }
          return Kk
        }), [ek]), {
          listRef: Tk,
          scrollTop: () => wk.current,
          listProps: {
            onScroll: Jk,
            onWheel: Kk,
            onTouchStart: Kk,
            onPointerDown: Kk,
            onKeyDown: Kk
          },
          isSectionDrawn: kk => Ce || dk.has(kk),
          sectionRef: kk => ek => {
            ek ? Gk.current.set(kk, ek) : Gk.current.delete(kk)
          }
        }
      }(zk, hk, Dk, null !== (Mk = null === oe || void 0 === oe ? void 0 : oe.scrollTop) && void 0 !== Mk ? Mk : null);
      (0, ce.j)(Hk, {
        triedOn: we,
        clicked: Ke,
        colourIdx: de
      }, ae);
      const [qe, be] = (0, Xk.useState)(!1), re = (0, Xk.useRef)(null), Me = (0, Xk.useRef)(null);

      function je() {
        null !== re.current && (clearTimeout(re.current), re.current = null);
        const kk = Me.current;
        null !== kk && (Me.current = null, (0, Ok.c)(Hk, [
          ["emote", kk]
        ]))
      }

      function Le(kk, ek, Ck) {
        var Xk;
        Ue.current = {
          ...Ue.current,
          [kk]: ek
        }, Xe(), Ck && (0, Ok.c)(Hk, [
          [kk, ek]
        ]);
        const Sk = (0, Qk.f)(ek),
          Tk = Nk(kk, ek);
        Sk && null !== Tk && ue((kk => ({
          ...kk,
          [Tk]: parseInt(Sk[1])
        }))), null !== (Xk = le.current) && void 0 !== Xk && Xk.isReady() && le.current.updateCosmetic(kk, ek)
      }

      function ze(kk) {
        Ve((ek => {
          const Ck = {
            ...ek
          };
          return delete Ck[kk], Ck
        }))
      }

      function he(kk) {
        Object.keys(we).length > 0 && Ve({});
        const ek = (0, gk.p)(kk, Ue.current, De, se);
        for (const [Ck, Xk] of ek) Le(Ck, Xk, !1);
        ek.length > 0 && (0, Ok.c)(Hk, ek)
      }(0, Ak.c)("cosmeticsUpdated", (kk => {
        let ek = !1;
        for (const {
            local: Ck,
            CS: Xk,
            XS: Sk
          }
          of kk) {
          if (!Ck) return;
          ek = !0, Re.current || Le(Xk, Sk, !1), Xe()
        }
        ek && (Re.current = !0)
      })), (0, Xk.useEffect)((() => {
        if (!ke) {
          for (const [kk, ek] of Object.entries(Hk.getPlayerCosmetics())) Le(kk, ek, !1);
          Xe()
        }
      }), [ke]), (0, Xk.useEffect)((() => () => {
        je()
      }), []);
      const De = Hk.getOwnedCosmeticPacks(),
        Ee = (0, Je.e)(Hk.dailyDrop, De),
        se = (kk, ek) => (0, Je.h)(Ee, kk, ek),
        Ie = (0, qk.usePurchasesAllowed)(),
        te = (0, Xk.useMemo)((() => {
          const kk = new Map;
          for (const ek of zk) "characters" !== ek && kk.set(ek, ee(ek, De, Ie, de));
          return kk
        }), [zk, De, Ie, de]),
        We = Hk.getPlayerRanks(),
        He = Hk === wk.NULL_USER_CONTEXT ? "" : Hk.getPlayerName(),
        ve = null !== (jk = null !== (Lk = we.nameColour) && void 0 !== Lk ? Lk : Hk.getPlayerCosmetics().nameColour) && void 0 !== jk ? jk : Yk.d,
        me = (0, Xk.useMemo)((() => ({
          name: He,
          ranks: We,
          nameColour: ve
        })), [He, We, ve]),
        Oe = Object.entries(Jk.b).filter((kk => {
          let [ek, Ck] = kk;
          const Xk = pk.c[Ck.cosmeticPack],
            Sk = (0, nk.F)(Ck.cosmetics, De) || (0, gk.J)(Ck.cosmetics, De),
            Tk = void 0 !== (0, gk.f)(ek);
          return !!(Xk.clientSelectable || Tk || Sk) && !((Xk.purchasable || Tk) && !Sk && !Ie)
        })),
        ge = "piece" === (null === Ke || void 0 === Ke ? void 0 : Ke.kind) ? Ke : null,
        Ne = null !== ge && we[ge.CS] === ge.XS,
        Be = null !== ge && !Ne && Ue.current[ge.CS] === ge.XS,
        Fe = null === ge ? null : function(kk, ek, Ck) {
          return Fk(kk, ek, Bk(kk, Ck))
        }(ge.CS, ge.XS, De),
        kC = (Ne || Be) && null !== Fe ? ge : null,
        eC = Ie && null !== Ke ? (0, gk.h)(Ke, De) : null;

      function CC(kk, ek) {
        let {
          CS: Ck,
          XS: Xk
        } = kk;
        const Sk = `${Ck}_${(0,Qk.f)(Xk)[0]}_${ek}`;
        ue((kk => ({
          ...kk,
          [Nk(Ck, Xk)]: ek
        }))), xe({
          kind: "piece",
          CS: Ck,
          XS: Sk
        }), ((kk, ek) => (0, gk.D)(kk, ek, De) || se(kk, ek))(Ck, Sk) ? Ve((kk => ({
          ...kk,
          [Ck]: Sk
        }))) : (we[Ck] && ze(Ck), Le(Ck, Sk, !0))
      }

      function XC(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Xk = ek === Ue.current[kk],
          Sk = we[kk] === ek,
          Tk = (0, gk.D)(kk, ek, De),
          wk = !Tk && (0, Je.h)(Ee, kk, ek),
          ik = Tk || wk,
          Vk = ik || Xk ? [] : function(kk, ek, Ck) {
            if ("cape" === kk) {
              const {
                needsSuperRankPerks: kk,
                rank: Xk
              } = Yk.j[ek];
              return [...kk && !(0, dk.c)(Ck) ? [dk.v.rank] : [], ...void 0 === Xk || Ck.includes(Xk) ? [] : [Xk]]
            }
            return "nameColour" !== kk || (0, tk.Zc)(Ck, ek) ? [] : [dk.v.rank]
          }(kk, ek, We),
          uk = 0 === Vk.length;
        return (0, sk.jsx)(Pe, {
          locked: wk,
          children: (0, sk.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Gk()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: Xk && !Sk,
              TryingOnCharCustomPartWrapper: Sk,
              DisabledCharCustomPartWrapper: !uk,
              CharCustomPartWrapperProfileEffect: "profileEffect" === kk
            }),
            onClick: () => {
              if (!uk) return Ck = {
                CS: kk,
                XS: ek,
                missingRanks: Vk,
                playerRanks: We,
                canBuy: Ie
              }, void Ek.NotificationProvider.showCustomPopup({
                body: kk => (0, sk.jsx)(mk, {
                  ...Ck,
                  closePopup: kk
                }),
                disableExitButton: !0
              });
              var Ck;
              if (xe({
                  kind: "piece",
                  CS: kk,
                  XS: ek
                }), ik) Ve((Ck => {
                if (Ck[kk] === ek) {
                  const ek = {
                    ...Ck
                  };
                  return delete ek[kk], ek
                }
                return {
                  ...Ck,
                  [kk]: ek
                }
              }));
              else {
                var Xk;
                if (we[kk] && ze(kk), ek === Ue.current[kk]) return;
                (qe || null !== (Xk = le.current) && void 0 !== Xk && Xk.isReady()) && Le(kk, ek, !0)
              }
            },
            children: ["profileEffect" === kk && (0, sk.jsx)(fk.b, {
              profileEffect: ek,
              name: Hk.getPlayerName(),
              cosmetics: Hk.getPlayerCosmetics()
            }), "profileEffect" !== kk && (0, sk.jsx)(bk.c, {
              CS: kk,
              XS: ek
            }), ik && (0, sk.jsx)(ak.c, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Ck && (0, sk.jsx)(ak.c, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, ek)
      }

      function SC() {
        return (0, sk.jsxs)(sk.Fragment, {
          children: [!1, (0, sk.jsx)(Ik, {
            wornOutfit: (0, xk.k)(Ue.current),
            onApply: kk => {
              he(kk)
            }
          }), (0, sk.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: Oe.map((kk => {
              let [ek, Ck] = kk;
              const {
                cosmetics: Xk
              } = Ck, Sk = (0, Jk.c)(Ck), Tk = (0, gk.G)(Xk, De), wk = !Tk && function(kk, ek) {
                return Object.entries(ek).some((ek => {
                  let [Ck, Xk] = ek;
                  return (0, Je.h)(kk, Ck, Xk)
                }))
              }(Ee, Xk), ik = Tk || wk, Vk = (0, xk.c)(Sk, we), Yk = !Vk && (0, xk.c)(Xk, Ue.current);
              return (0, sk.jsx)(Pe, {
                locked: wk,
                children: (0, sk.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Gk()("CharacterPresetCard", {
                    CharacterPresetCardActive: Yk,
                    CharacterPresetCardTryingOn: Vk
                  }),
                  onClick: () => {
                    xe({
                      kind: "characters",
                      setName: ek
                    }), ik && !(0, gk.J)(Xk, De) ? function(kk) {
                      (0, xk.c)(kk, we) ? Ve({}): Ve({
                        ...kk
                      })
                    }(Sk) : he(Sk)
                  },
                  children: [(0, sk.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,Zk.h)(ek)})`
                    }
                  }), ik && (0, sk.jsx)(ak.c, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, ek)
            }))
          }), Oe.map((kk => {
            let [ek, {
              cosmetics: Ck
            }] = kk;
            return (0, gk.J)(Ck, De) && (0, sk.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, gk.b)(Ck).map((kk => {
                let [ek, Ck] = kk;
                return XC(ek, Ck)
              }))
            }, ek)
          }))]
        })
      }

      function oC(kk) {
        return (0, sk.jsxs)(sk.Fragment, {
          children: [("cape" === kk || "nameColour" === kk) && !(0, dk.c)(We) && (0, sk.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, sk.jsx)(Uk.d, {}), Wk((0, Uk.p)(Date.now()).unlockWithKey), Ie && (0, sk.jsx)(yk.i, {
              onClick: () => {
                vk()
              },
              children: Wk("general:getItNow")
            })]
          }), "characters" === kk && SC(), "emote" === kk && (0, sk.jsx)(Te, {
            emotes: te.get("emote"),
            equippedEmoteIds: (0, gk.w)(Ue.current.emote, De, se),
            ownedPacks: De,
            onUpdateLoadout: kk => {
              const ek = (0, Pk.l)(kk);
              var Ck;
              Ue.current = {
                ...Ue.current,
                emote: ek
              }, Hk.setPlayerCosmetics("emote", ek), Xe(), Ck = ek, Me.current = Ck, null !== re.current && clearTimeout(re.current), re.current = setTimeout(je, 350)
            },
            onEmoteSelected: kk => {
              ye(kk), xe({
                kind: "piece",
                CS: "emote",
                XS: kk
              })
            },
            onEquipPreviewSkin: () => {
              ! function(kk, ek) {
                for (const Ck of Vk.s)(0, Jk.g)(Ck) && kk(Ck, "skin" === Ck ? "skin_preview" : `${Ck}_none`, !1);
                ek()
              }(Le, Xe)
            }
          }), "characters" !== kk && "emote" !== kk && (ek = kk, (0, sk.jsxs)(sk.Fragment, {
            children: [!1, (0, sk.jsx)("div", {
              className: Gk()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === ek
              }),
              children: te.get(ek).map((kk => {
                let {
                  XS: Ck,
                  hasColours: Xk
                } = kk;
                return XC(ek, Ck, Xk)
              }))
            })]
          }))]
        });
        var ek
      }
      return (0, sk.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, sk.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, sk.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [qe && (0, sk.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, sk.jsx)(rk.e, {
                cosmetics: {
                  ...Ue.current,
                  ...we
                }
              })
            }), !qe && (0, sk.jsx)(lk.CharacterPreview, {
              ref: le,
              forcedCosmetics: we,
              QG: Ae.id,
              emotePlaySeq: Ae.seq,
              nametag: me,
              AS: !0,
              loadingOutfit: Hk.getPlayerCosmetics(),
              onReady: () => {
                for (const kk of Vk.s) Le(kk, Ue.current[kk], !1)
              },
              onDrawn: () => {},
              onSetupFailed: () => {
                be(!0)
              }
            }), null !== kC && (0, sk.jsx)(ie, {
              CS: kC.CS,
              XS: kC.XS,
              colourGroup: Fe,
              onPickColour: kk => {
                CC(kC, kk)
              }
            }), null !== eC && (0, sk.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, sk.jsx)(Qe, {
                get: eC
              })
            })]
          }), (0, sk.jsx)("div", {
            ref: pe,
            className: "CharCustomisPartSelectorWrapper",
            ...ne,
            children: zk.map((kk => {
              const ek = (0, Ge.b)(kk, Ue.current);
              return (0, sk.jsxs)("section", {
                ref: Ze(kk),
                className: Gk()("CharCustomisationSection", {
                  CharCustomisationSectionPending: !fe(kk)
                }),
                children: [(0, sk.jsxs)("h3", {
                  className: Gk()("CharCustomisationSectionHeading SmallTextBold", {
                    CharCustomisationSectionHeadingSwitch: null !== ek
                  }),
                  children: [(0, sk.jsx)(ak.c, {
                    name: uk.T[kk]
                  }), Wk(uk.V[kk]), null !== ek && (0, sk.jsx)(Ye, {
                    name: ek
                  })]
                }), fe(kk) && oC(kk)]
              }, kk)
            }))
          })]
        })
      })
    }))
  },
  39810: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      g: () => wk
    });
    var Xk = Ck(2756),
      Sk = Ck(2058);
    const Tk = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Map
      }
      save(kk, ek) {
        kk !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = kk;
        for (const [Xk, Sk] of ek) this.pending.set(Xk, Sk);
        if (null !== this.timer) return;
        const Ck = this.lastSentAt + 1100 - Date.now();
        Ck <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ck), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(kk) {
        const ek = Array.from(this.pending, (kk => {
          let [ek, Ck] = kk;
          return {
            CS: ek,
            XS: Ck
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now();
        const Ck = ++this.sends;
        for (const {
            CS: Sk
          }
          of ek) this.latestSend.set(Sk, Ck);
        const Xk = kk => {
            for (const {
                CS: Xk
              }
              of ek) this.latestSend.get(Xk) === Ck && (kk ? this.unsaved.delete(Xk) : this.unsaved.set(Xk, Ck))
          },
          Tk = this.heldWaiters;
        this.heldWaiters = [];
        const wk = Sk.c.updateCosmetics(kk, ek).then((() => (Xk(!0), !0)), (kk => (console.error("Failed to update cosmetics", kk), Xk(!1), !1))),
          ik = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
        this.sendsInFlight++, this.inFlight = Promise.all([ik, wk]).then((kk => {
          let [ek, Ck] = kk;
          return this.sendsInFlight--, ek && Ck
        })), this.inFlight.then((kk => {
          for (const ek of Tk) ek(kk)
        }))
      }
      get sendCount() {
        return this.sends
      }
      failedSince(kk) {
        return [...this.unsaved.values()].some((ek => ek > kk))
      }
      whenSaved() {
        return null === this.timer ? this.inFlight : new Promise((kk => {
          this.heldWaiters.push(kk)
        }))
      }
    };

    function wk() {
      const kk = Tk.sendCount;
      return {
        whenSaved: async () => {
          const ek = await Tk.whenSaved();
          return Tk.failedSince(kk) ? "failed" : ek ? "saved" : "unsaved"
        }
      }
    }

    function ik(kk, ek) {
      for (const [Ck, Xk] of ek) kk.setPlayerCosmetics(Ck, Xk);
      if (null === Xk.gameBridge.latest("connectedGame").websocketUrl) Tk.save(kk, ek);
      else
        for (const [Ck, Sk] of ek) Xk.gameBridge.send("updateMyCosmetic", {
          CS: Ck,
          XS: Sk
        })
    }
  },
  40085: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk,
      h: () => Jk,
      j: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(447),
      Tk = Ck(21),
      wk = Ck(1386),
      ik = Ck(5171),
      Gk = Ck(5180),
      Vk = Ck(26);
    let Yk = null;

    function dk() {
      Yk = null
    }

    function uk(kk) {
      const ek = kk.getOwnedCosmeticPacks(),
        Ck = (0, Gk.e)(kk.dailyDrop, ek);
      return (kk, Xk) => (0, ik.D)(kk, Xk, ek) || (0, Gk.h)(Ck, kk, Xk)
    }

    function Kk(kk, ek) {
      const Ck = {};
      for (const Xk of Object.keys(kk)) {
        const Sk = kk[Xk];
        void 0 !== Sk && ek(Xk, Sk) && (Ck[Xk] = Sk)
      }
      return Ck
    }

    function Qk(kk, ek) {
      return null === Yk || (0, wk.A)(kk) !== Sk.q.CUSTOMISATION || Yk.account !== ek ? null : Yk
    }

    function Jk(kk) {
      (0, Xk.useEffect)((() => {
        dk()
      }), []);
      const [ek] = (0, Xk.useState)((() => {
        const ek = Qk(Tk.b.get("menuStack"), kk.whamm);
        if (null === ek) return null;
        const Ck = function(kk, ek, Ck, Xk, Sk) {
          const Tk = {},
            wk = {};
          let ik = !1,
            Gk = !1;
          for (const Yk of Object.keys(kk)) {
            const Vk = kk[Yk];
            if (void 0 === Vk || Ck[Yk] !== Xk[Yk]) continue;
            const dk = Sk(Yk, Vk);
            ek[Yk] !== Vk || dk ? (Tk[Yk] = Vk, wk[Yk] = dk, ik ||= dk) : Gk = !0
          }
          if (!ik) return {};
          if (!Gk) return Tk;
          const Vk = {};
          for (const Yk of Object.keys(Tk)) wk[Yk] && (Vk[Yk] = Tk[Yk]);
          return Vk
        }(ek.triedOn, ek.lockedThen, ek.worn, kk.getPlayerCosmetics(), uk(kk));
        return {
          ...ek,
          triedOn: Ck
        }
      }));
      return ek
    }

    function Pk(kk, ek, Ck) {
      const ik = (0, Xk.useRef)({
        userContext: kk,
        state: ek,
        scrollTop: Ck
      });
      ik.current = {
        userContext: kk,
        state: ek,
        scrollTop: Ck
      }, (0, Xk.useEffect)((() => () => {
        const kk = ik.current;
        ! function(kk, ek) {
          const Ck = (0, wk.k)(kk, Sk.q.CUSTOMISATION) && (0, wk.A)(kk) !== Sk.q.CUSTOMISATION;
          Yk = Ck ? ek : null
        }(Tk.b.get("menuStack"), function(kk, ek, Ck, Xk) {
          return {
            ...ek,
            account: kk.whamm,
            scrollTop: Ck,
            worn: {
              ...kk.getPlayerCosmetics()
            },
            lockedThen: Kk(ek.triedOn, Xk)
          }
        }(kk.userContext, kk.state, kk.scrollTop(), uk(kk.userContext)))
      }), [])
    }
    Vk.k.subscribe("appManagerUpdated|menuStack", (kk => {
      ! function(kk) {
        null === Yk || (0, wk.k)(kk, Sk.q.CUSTOMISATION) || (Yk = null)
      }(kk)
    }))
  },
  40164: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      h: () => Gk,
      i: () => ik
    });
    var Xk = Ck(145);
    const Sk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Tk = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      wk = Sk;
    new Map, new Map, new Map;

    function ik(kk) {
      var ek;
      return null !== (ek = (0, Xk.e)(Tk, kk)) && void 0 !== ek ? ek : null
    }

    function Gk(kk) {
      var ek;
      return null !== (ek = (0, Xk.e)(wk, kk)) && void 0 !== ek ? ek : null
    }

    function Vk(kk, ek) {
      const Ck = kk[ek];
      return void 0 === Ck || null === ("pet" === ek ? ik(Ck) : Gk(Ck)) ? null : Ck
    }
  },
  46034: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      c: () => wk
    });
    var Xk = Ck(145),
      Sk = Ck(40164);

    function Tk(kk, ek) {
      return "pet" === kk || "aura" === kk ? (0, Sk.d)(ek, kk) : null
    }

    function wk(kk, ek) {
      var Ck, Tk, wk;
      return null !== (Ck = null !== (Tk = (0, Xk.e)(kk, ek)) && void 0 !== Tk ? Tk : null === (wk = (0, Sk.h)(ek)) || void 0 === wk ? void 0 : wk.ownInFirstPerson) && void 0 !== Ck && Ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);