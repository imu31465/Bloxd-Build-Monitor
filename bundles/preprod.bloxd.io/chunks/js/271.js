export const id = 271;
export const ids = [271];
export const modules = {
  53365: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      CharacterCustomisationUI: () => dE
    });
    var Kx = Hx(76),
      rx = Hx(3741),
      vx = Hx(5966),
      Bx = Hx(5945),
      ox = Hx(1326),
      fx = Hx(1331),
      cx = Hx(1311),
      Tx = Hx.n(cx),
      px = Hx(759),
      hx = Hx(720),
      Px = Hx(707),
      Zx = Hx(452),
      jx = Hx(1391),
      Yx = Hx(3058),
      Sx = Hx(1891),
      dx = Hx(4293),
      Gx = Hx(6599),
      ux = Hx(4596),
      ax = Hx(2487),
      Rx = Hx(1772),
      tx = Hx(3948),
      Ax = Hx(25),
      bx = Hx(53371),
      Qx = Hx(1884),
      nx = Hx(3052),
      wx = Hx(4550),
      Dx = Hx(2982),
      Fx = Hx(1700);
    Hx(37567), Hx(37555), Hx(4599);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Hx(4765);
    var Xx = Hx(2513),
      qx = Hx(4624),
      gx = Hx(3978),
      Vx = Hx(4355),
      Ix = Hx(1834),
      lx = Hx(2011);
    class yx {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(xx) {
        null !== xx && xx !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = xx)
      }
      isFor(xx) {
        return null === this.accountId || this.accountId === xx
      }
      overlay(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return xx.map(((xx, Hx) => {
          var Kx, rx;
          return null !== (Kx = null !== (rx = this.slots.get(Hx)) && void 0 !== rx ? rx : Ex.get(Hx)) && void 0 !== Kx ? Kx : xx
        }))
      }
    }
    class Ux extends Vx.c {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new yx;
        super("saved outfits", (async Ex => {
          const Hx = xx.isFor(Ex.whamm),
            Kx = new Map(xx.slots),
            rx = await Ix.d.getSavedOutfits(Ex);
          return Hx ? xx.overlay(rx, Kx) : rx
        })), this.unsaved = xx, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(xx, Ex) {
        var Hx, Kx;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(xx)) || this.unsaved.before.set(xx, null !== (Hx = null === (Kx = this.getState().data) || void 0 === Kx ? void 0 : Kx[xx]) && void 0 !== Hx ? Hx : {});
        this.unsaved.slots.set(xx, Ex), this.update((Hx => Hx.map(((Hx, Kx) => Kx === xx ? Ex : Hx)))), this.sending || this.sendUnsaved()
      }
      clear(xx) {
        this.save(xx, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let xx = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Hx = new Map(this.unsaved.slots);
          let Kx = this.getState().accountId;
          try {
            const xx = await fx.userContextManager.getCurrentUserContext();
            if (Kx = xx.whamm, this.unsaved.moveTo(xx.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Ex,
              data: rx
            } = this.getState();
            let vx = rx;
            Ex === xx.whamm && null !== vx || (vx = this.unsaved.overlay(await Ix.d.getSavedOutfits(xx)), this.refresh()), await Ix.d.setSavedOutfits(xx, vx), this.unsaved.isFor(xx.whamm) && vx.forEach(((xx, Ex) => {
              const Kx = this.unsaved.slots.get(Ex);
              void 0 === Kx || Kx === Hx.get(Ex) ? this.unsaved.before.delete(Ex) : this.unsaved.before.set(Ex, xx)
            }))
          } catch (Ex) {
            if (console.error("Failed to save outfits", Ex), this.getState().accountId === Kx && [...this.unsaved.slots].every((xx => {
                let [Ex, Kx] = xx;
                return Hx.get(Ex) === Kx
              }))) {
              const Ex = [...Hx.values()].every(Gx.k);
              lx.l.showMessage({
                translationKey: Ex ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Kx = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((xx => xx.map(((xx, Ex) => {
                var Hx;
                return null !== (Hx = Kx.get(Ex)) && void 0 !== Hx ? Hx : xx
              })))), xx = !0
            }
          }
          for (const [xx, Ex] of Hx) this.unsaved.slots.get(xx) === Ex && this.unsaved.slots.delete(xx)
        }
        this.sending = !1, xx && this.refresh()
      }
    }
    const kx = new Ux;
    var Mx = Hx(1662),
      Jx = Hx(1482);

    function ex(xx) {
      let {
        wornOutfit: Ex,
        onApply: Hx
      } = xx;
      const {
        t: rx
      } = (0, jx.J)(), {
        accountId: vx,
        data: Bx
      } = (0, Vx.j)(kx, !1), {
        userContext: fx
      } = (0, ox.c)();

      function cx(xx) {
        var Hx;
        (0, Gx.e)(null !== (Hx = kx.getState().data) && void 0 !== Hx ? Hx : [], Ex, xx) ? lx.l.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): kx.save(xx, Ex)
      }
      return (0, Kx.useEffect)((() => {
        kx.ensureLoaded()
      }), []), null === Bx || vx !== fx.whamm ? null : (0, Jx.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, Jx.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: rx("homePage:myOutfits")
        }), (0, Jx.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Bx.map(((xx, Kx) => {
            const Bx = (0, Gx.k)(xx);
            return (0, Jx.jsxs)("div", {
              className: Tx()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Bx
              }),
              children: [(0, Jx.jsxs)("div", {
                ...(0, Rx.hb)(),
                role: Bx ? "button" : "link",
                "data-pad-focusable": !0,
                className: Tx()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Bx,
                  CharacterPresetCardActive: !Bx && (0, Gx.h)(xx, Ex)
                }),
                onClick: () => {
                  Bx ? cx(Kx) : Hx(xx)
                },
                children: [Bx && (0, Jx.jsxs)(Jx.Fragment, {
                  children: [(0, Jx.jsx)(Fx.c, {
                    name: "plus"
                  }), rx("homePage:saveOutfit")]
                }), !Bx && (0, Jx.jsxs)(Jx.Fragment, {
                  children: [(0, Jx.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Jx.jsx)(gx.b, {
                      cosmetics: xx
                    })
                  }), (0, Jx.jsx)(Rx.ab, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, Gx.h)(Ex, xx) || cx(Kx)
                    },
                    children: rx("general:save")
                  })]
                })]
              }), !Bx && (0, Jx.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": rx("general:delete"),
                title: rx("general:delete"),
                onClick: () => {
                  !async function(xx, Ex) {
                    const Hx = await Mx.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: Kx,
                        data: rx
                      } = kx.getState();
                    !0 === Hx && Kx === vx && null !== rx && (0, Gx.j)(rx[xx], Ex) && kx.clear(xx)
                  }(Kx, xx)
                },
                children: (0, Jx.jsx)(Fx.c, {
                  name: "trash-can"
                })
              })]
            }, Kx)
          }))
        })]
      })
    }
    var mx = Hx(468),
      Lx = Hx(1667),
      Ox = Hx(2975);

    function Wx() {
      (0, Ox.t)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function ix(xx) {
      let {
        nH: Ex,
        wH: Hx,
        missingRanks: Kx,
        playerRanks: rx,
        canBuy: vx,
        closePopup: Bx
      } = xx;
      const {
        t: ox
      } = (0, jx.J)(), fx = (0, tx.r)(Date.now()), cx = Px.p.find((xx => rx.includes(xx.rank))), Tx = ox((void 0 === cx ? fx : (0, tx.l)(cx.id)).nameKey), {
        title: px,
        subtitle: Zx,
        textOpts: Yx,
        soldRankUnlocks: Sx
      } = function(xx, Ex, Hx, Kx) {
        const rx = xx.find((xx => !(0, Px.i)(Px.p, xx)));
        if (void 0 === rx) return {
          title: Hx.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === rx) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Kx
            }
          },
          soldRankUnlocks: !1
        };
        const vx = {
          rank: hx.h[rx].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Ex.some(hx.o) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: vx,
            subtitle: {
              ...vx,
              tierRank: Kx
            }
          },
          soldRankUnlocks: !1
        }
      }(Kx, rx, fx, Tx), dx = vx && Sx;
      return (0, Jx.jsx)(Lx.l, {
        className: "RankLockedCosmeticPopup",
        title: px,
        subtitle: Zx,
        textOpts: Yx,
        confirm: dx ? {
          text: "general:getItNow",
          onClick: () => {
            Bx(), Wx()
          }
        } : {
          text: "general:ok",
          onClick: Bx
        },
        cancel: dx ? {
          text: "general:cancel",
          onClick: Bx
        } : void 0,
        children: (0, Jx.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Jx.jsx)(qx.b, {
            nH: Ex,
            wH: Hx
          })
        })
      })
    }
    var zx = Hx(37602),
      Nx = Hx(4278);

    function Cx(xx, Ex) {
      const Hx = (0, Yx.m)(xx, Ex);
      return void 0 === (null === Hx || void 0 === Hx ? void 0 : Hx.colourGroup) ? null : `${Hx.cosmeticPack}_${xx}_${Hx.colourGroup}`
    }

    function sx(xx, Ex) {
      const Hx = new Set,
        Kx = new Set;
      for (const rx of Object.keys(Yx.e[xx])) {
        const vx = Cx(xx, rx);
        null !== vx && ((0, Nx.w)(xx, rx, Ex) ? Kx : Hx).add(vx)
      }
      return new Set([...Hx].filter((xx => Kx.has(xx))))
    }

    function xE(xx, Ex, Hx) {
      var Kx;
      const rx = (0, Yx.m)(xx, Ex);
      if (void 0 === (null === rx || void 0 === rx ? void 0 : rx.colourGroup)) return null;
      const vx = null === (Kx = Qx.c[rx.cosmeticPack].colourGroups) || void 0 === Kx ? void 0 : Kx[rx.colourGroup];
      return !0 !== (null === vx || void 0 === vx ? void 0 : vx.showSwatchSelector) || Hx.has(Cx(xx, Ex)) ? null : vx
    }

    function EE(xx, Ex, Hx, Kx) {
      const rx = (0, Yx.q)(xx, Ex),
        vx = (0, nx.A)(xx, Ex, Hx);
      return !(rx.purchasable && !vx && !Kx) && (rx.clientSelectable || vx)
    }

    function HE(xx, Ex, Hx, Kx) {
      const rx = sx(xx, Ex),
        vx = [],
        Bx = Object.keys(Yx.e[xx]).sort(((Ex, Hx) => {
          var Kx, rx, vx, Bx;
          return (null !== (Kx = null === (rx = (0, Yx.m)(xx, Ex)) || void 0 === rx ? void 0 : rx.clientIdx) && void 0 !== Kx ? Kx : 0) - (null !== (vx = null === (Bx = (0, Yx.m)(xx, Hx)) || void 0 === Bx ? void 0 : Bx.clientIdx) && void 0 !== vx ? vx : 0)
        }));
      for (const fx of Bx) {
        var ox;
        if (!EE(xx, fx, Ex, Hx)) continue;
        const Bx = xE(xx, fx, rx),
          cx = (0, Yx.i)(fx);
        if (null === Bx || !cx) {
          vx.push({
            wH: fx,
            hasColours: !1
          });
          continue
        }
        const Tx = (0, Qx.h)(Bx.colours),
          px = null !== (ox = Kx[Cx(xx, fx)]) && void 0 !== ox ? ox : Tx;
        (null === (0, Yx.m)(xx, `${xx}_${cx[0]}_${px}`) ? Tx : px).toString() === cx[1].toString() && vx.push({
          wH: fx,
          hasColours: !0
        })
      }
      return vx
    }
    const KE = CSS.supports("content-visibility", "auto");

    function rE(xx, Ex, Hx) {
      const rx = (0, Kx.useRef)(null),
        vx = (0, Kx.useRef)(new Map),
        Bx = (0, Kx.useRef)(null),
        ox = (0, Kx.useRef)(null),
        [fx, cx] = (0, Kx.useState)(new Set);

      function Tx() {
        null !== ox.current && (cancelAnimationFrame(ox.current), ox.current = null)
      }

      function px(xx, Ex, Hx) {
        if (0 === Hx) return void(ox.current = null);
        const Kx = rx.current,
          vx = Kx.scrollTop;
        Kx.scrollTop += xx.getBoundingClientRect().top - Kx.getBoundingClientRect().top;
        const Bx = Kx.scrollTop === vx ? Ex + 1 : 0;
        ox.current = Bx > 2 ? null : requestAnimationFrame((() => {
          px(xx, Bx, Hx - 1)
        }))
      }
      return (0, Kx.useEffect)((() => {
        if (KE) return;
        const xx = new Map;
        for (const [Hx, Kx] of vx.current) xx.set(Kx, Hx);
        const Ex = new IntersectionObserver((Ex => {
          const Hx = Ex.filter((xx => xx.isIntersecting));
          Hx.length > 0 && cx((Ex => {
            const Kx = new Set(Ex);
            for (const rx of Hx) Kx.add(xx.get(rx.target));
            return Kx
          }))
        }), {
          root: rx.current,
          rootMargin: "100% 0px"
        });
        for (const Hx of xx.keys()) Ex.observe(Hx);
        return () => {
          Ex.disconnect()
        }
      }), [xx]), (0, Kx.useLayoutEffect)((() => {
        var Kx;
        const rx = 0 === Ex.seq ? xx[0] : xx.includes(Ex.tab) ? Ex.tab : null !== (Kx = Bx.current) && void 0 !== Kx ? Kx : xx[0];
        Bx.current = rx, Hx(rx);
        const ox = vx.current.get(Ex.tab);
        return 0 !== Ex.seq && ox && px(ox, 0, 30), Tx
      }), [Ex]), {
        listRef: rx,
        listProps: {
          onScroll: function() {
            if (null !== ox.current) return;
            const Ex = rx.current,
              Kx = Ex.getBoundingClientRect().top,
              fx = Ex.scrollTop + Ex.clientHeight >= Ex.scrollHeight - 2;
            let cx = xx[0];
            for (const Hx of xx) {
              const xx = vx.current.get(Hx);
              xx && (fx || xx.getBoundingClientRect().top <= Kx + 48) && (cx = Hx)
            }
            cx !== Bx.current && (Bx.current = cx, Hx(cx))
          },
          onWheel: Tx,
          onTouchStart: Tx,
          onPointerDown: Tx,
          onKeyDown: Tx
        },
        isSectionDrawn: xx => KE || fx.has(xx),
        sectionRef: xx => Ex => {
          Ex ? vx.current.set(xx, Ex) : vx.current.delete(xx)
        }
      }
    }
    var vE = Hx(3066),
      BE = Hx(4617),
      oE = Hx(1670);

    function fE(xx) {
      let {
        emotes: Ex,
        equippedEmoteIds: Hx,
        ownedPacks: Kx,
        onUpdateLoadout: rx,
        onEmoteSelected: vx,
        onEquipPreviewSkin: Bx
      } = xx;
      const {
        t: ox
      } = (0, jx.J)(), fx = new Set(Hx), cx = Hx.length >= px.k;
      return (0, Jx.jsxs)(Jx.Fragment, {
        children: [!1, (0, Jx.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Jx.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: ox("emotes:equippedCount", {
              count: Hx.length,
              max: px.k
            })
          }), (0, Jx.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: ox("emotes:loadoutHint")
          })]
        }), (0, Jx.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: Ex.map((xx => {
            var Ex, Bx;
            let {
              wH: px
            } = xx;
            const hx = px,
              Px = Hx.indexOf(hx),
              Zx = -1 !== Px,
              jx = (0, Nx.w)("emote", hx, Kx),
              Yx = jx || !Zx && cx;
            return (0, Jx.jsxs)("div", {
              className: Tx()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: Zx
              }),
              onClick: () => {
                vx(hx)
              },
              children: [(0, Jx.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, Jx.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,BE.f)("emote",hx)})`
                  },
                  "aria-hidden": !0
                }), (0, Jx.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (Ex = null === (Bx = (0, vE.i)(hx)) || void 0 === Bx ? void 0 : Bx.displayName) && void 0 !== Ex ? Ex : hx
                })]
              }), (0, Jx.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [Zx && (0, Jx.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Px + 1
                }), jx && (0, Jx.jsx)(Fx.c, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, Jx.jsx)(oE.g, {
                  tooltipInner: (0, Jx.jsx)(Jx.Fragment, {
                    children: ox(Zx ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, Jx.jsx)("div", {
                    className: Tx()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Yx,
                      EmoteCustomPartToggleEquipped: Zx
                    }),
                    onClick: xx => {
                      xx.stopPropagation(), Yx || function(xx) {
                        fx.has(xx) ? rx(Hx.filter((Ex => Ex !== xx))) : cx || rx([...Hx, xx])
                      }(hx)
                    },
                    children: (0, Jx.jsx)(Fx.c, {
                      name: Zx ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, hx)
          }))
        })]
      })
    }
    var cE = Hx(1475);

    function TE(xx) {
      var Ex;
      let {
        nH: Hx,
        wH: Kx,
        colourGroup: rx,
        onPickColour: vx
      } = xx;
      const Bx = null === (Ex = (0, Yx.i)(Kx)) || void 0 === Ex ? void 0 : Ex[1].toString(),
        ox = rx.colours.map(((xx, Ex) => ({
          colour: xx,
          index: Ex
        }))).sort(((xx, Ex) => xx.colour.order - Ex.colour.order));
      return (0, Jx.jsxs)(cE.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, Jx.jsx)(Fx.c, {
          className: "CharCustomisationPiecePanelIcon",
          name: Zx.G[Hx]
        }), (0, Jx.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: ox.map((xx => {
            let {
              colour: Ex,
              index: Hx
            } = xx;
            return (0, Jx.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${Hx+1}`,
              className: Tx()("CosmeticColorOption", {
                CosmeticColorOptionSelected: Bx === Hx.toString()
              }),
              style: {
                backgroundColor: `rgb(${Ex.rbg.join(",")})`
              },
              onClick: () => {
                vx(Hx)
              }
            }, Ex.rbg.join())
          }))
        })]
      })
    }
    var pE = Hx(4508),
      hE = Hx(3801);
    const PE = {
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

    function ZE(xx) {
      let {
        get: {
          kind: Ex,
          pack: Hx
        }
      } = xx;
      const {
        t: Kx
      } = (0, jx.J)();
      return (0, Jx.jsxs)(Rx.T, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, pE.e)(Hx, "triedOnGet")
        },
        children: [(0, Jx.jsx)(Fx.c, {
          name: "store"
        }), "characters" === Ex ? Kx("homePage:getPack", {
          name: (0, hE.h)(Hx)
        }) : Kx(PE[Ex])]
      })
    }
    var jE = Hx(4280);

    function YE(xx) {
      let {
        locked: Ex,
        children: Hx
      } = xx;
      return Ex ? (0, Jx.jsx)(SE, {
        children: Hx
      }) : Hx
    }

    function SE(xx) {
      var Ex;
      let {
        children: Hx
      } = xx;
      const {
        t: Kx
      } = (0, jx.J)(), {
        userContext: rx
      } = (0, ox.c)(), vx = null !== (Ex = rx.dailyDrop) && void 0 !== Ex && Ex.hidden ? Kx("dailyDrop:lockedFromHidden") : Kx("dailyDrop:lockedFrom");
      return (0, Jx.jsx)(oE.g, {
        tooltipInner: (0, Jx.jsx)(Jx.Fragment, {
          children: vx
        }),
        children: Hx
      })
    }
    const dE = (0, Kx.memo)((function(xx) {
      var Ex, Hx;
      let {
        sections: cx,
        jump: Vx,
        onSectionShown: Ix
      } = xx;
      const {
        t: lx
      } = (0, jx.J)(), {
        userContext: yx,
        isUserContextUpdating: Ux
      } = (0, ox.c)(), kx = (0, rx.e)(), {
        gameState: Lx
      } = (0, Ax.j)(["gameState"]), [Ox, EE] = (0, Kx.useState)({}), KE = (0, Kx.useRef)(Ox);
      KE.current = Ox;
      const [vE, BE] = (0, Kx.useState)({}), [oE, cE] = (0, Kx.useState)(null), {
        previewEmote: pE,
        triggerEmote: hE
      } = (0, ux.e)(), PE = (0, Kx.useRef)(px.p.reduce(((xx, Ex) => (xx[Ex] = (0, dx.d)(Ex), xx)), {})), SE = (0, Kx.useRef)(!1), dE = (0, Kx.useRef)(null), {
        listRef: GE,
        listProps: uE,
        isSectionDrawn: aE,
        sectionRef: RE
      } = rE(cx, Vx, Ix), [tE, AE] = (0, Kx.useState)(!1), bE = (0, Kx.useRef)(pE);
      bE.current = pE;
      const QE = (0, Kx.useRef)(null),
        nE = (0, Kx.useRef)(null);

      function wE() {
        null !== QE.current && (clearTimeout(QE.current), QE.current = null);
        const xx = nE.current;
        null !== xx && (nE.current = null, (0, zx.d)(yx, [
          ["emote", xx]
        ]))
      }

      function DE(xx, Ex, Hx) {
        var Kx;
        PE.current = {
          ...PE.current,
          [xx]: Ex
        }, kx(), Hx && (0, zx.d)(yx, [
          [xx, Ex]
        ]);
        const rx = (0, Yx.i)(Ex),
          vx = Cx(xx, Ex);
        rx && null !== vx && BE((xx => ({
          ...xx,
          [vx]: parseInt(rx[1])
        }))), null !== (Kx = dE.current) && void 0 !== Kx && Kx.isReady() && dE.current.updateCosmetic(xx, Ex)
      }

      function FE(xx) {
        EE((Ex => {
          const Hx = {
            ...Ex
          };
          return delete Hx[xx], Hx
        }))
      }

      function XE(xx) {
        Object.keys(Ox).length > 0 && EE({});
        const Ex = (0, Nx.n)(xx, PE.current, qE, VE);
        for (const [Hx, Kx] of Ex) DE(Hx, Kx, !1);
        Ex.length > 0 && (0, zx.d)(yx, Ex)
      }(0, ax.d)("cosmeticsUpdated", (xx => {
        let Ex = !1;
        for (const {
            local: Hx,
            nH: Kx,
            wH: rx
          }
          of xx) {
          if (!Hx) return;
          Ex = !0, SE.current || DE(Kx, rx, !1), kx()
        }
        Ex && (SE.current = !0)
      })), (0, Kx.useEffect)((() => {
        if (!Ux) {
          for (const [xx, Ex] of Object.entries(yx.getPlayerCosmetics())) DE(xx, Ex, !1);
          kx()
        }
      }), [Ux]), (0, Kx.useEffect)((() => () => {
        wE()
      }), []);
      const qE = yx.getOwnedCosmeticPacks(),
        gE = (0, jE.d)(yx.dailyDrop, qE),
        VE = (xx, Ex) => (0, jE.h)(gE, xx, Ex),
        IE = (0, Xx.usePurchasesAllowed)(),
        lE = (0, Kx.useMemo)((() => {
          const xx = new Map;
          for (const Ex of cx) "characters" !== Ex && xx.set(Ex, HE(Ex, qE, IE, vE));
          return xx
        }), [cx, qE, IE, vE]),
        yE = yx.getPlayerRanks(),
        UE = yx === fx.NULL_USER_CONTEXT ? "" : yx.getPlayerName(),
        kE = null !== (Ex = null !== (Hx = Ox.nameColour) && void 0 !== Hx ? Hx : yx.getPlayerCosmetics().nameColour) && void 0 !== Ex ? Ex : hx.b,
        ME = (0, Kx.useMemo)((() => ({
          name: UE,
          ranks: yE,
          nameColour: kE
        })), [UE, yE, kE]),
        JE = Object.entries(Sx.b).filter((xx => {
          let [Ex, Hx] = xx;
          const Kx = Qx.c[Hx.cosmeticPack],
            rx = (0, nx.z)(Hx.cosmetics, qE) || (0, Nx.A)(Hx.cosmetics, qE),
            vx = void 0 !== (0, Nx.f)(Ex);
          return !!(Kx.clientSelectable || vx || rx) && !((Kx.purchasable || vx) && !rx && !IE)
        })),
        eE = "piece" === (null === oE || void 0 === oE ? void 0 : oE.kind) ? oE : null,
        mE = null !== eE && Ox[eE.nH] === eE.wH,
        LE = null !== eE && !mE && PE.current[eE.nH] === eE.wH,
        OE = null === eE ? null : function(xx, Ex, Hx) {
          return xE(xx, Ex, sx(xx, Hx))
        }(eE.nH, eE.wH, qE),
        WE = (mE || LE) && null !== OE ? eE : null,
        iE = IE && null !== oE ? (0, Nx.i)(oE, qE) : null;

      function zE(xx, Ex) {
        let {
          nH: Hx,
          wH: Kx
        } = xx;
        const rx = `${Hx}_${(0,Yx.i)(Kx)[0]}_${Ex}`;
        BE((xx => ({
          ...xx,
          [Cx(Hx, Kx)]: Ex
        }))), cE({
          kind: "piece",
          nH: Hx,
          wH: rx
        }), ((xx, Ex) => (0, Nx.w)(xx, Ex, qE) || VE(xx, Ex))(Hx, rx) ? EE((xx => ({
          ...xx,
          [Hx]: rx
        }))) : (Ox[Hx] && FE(Hx), DE(Hx, rx, !0))
      }

      function NE(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Kx = Ex === PE.current[xx],
          rx = Ox[xx] === Ex,
          vx = (0, Nx.w)(xx, Ex, qE),
          Bx = !vx && (0, jE.h)(gE, xx, Ex),
          ox = vx || Bx,
          fx = ox || Kx ? [] : function(xx, Ex, Hx) {
            if ("cape" === xx) {
              const {
                needsSuperRankPerks: xx,
                rank: Kx
              } = hx.g[Ex];
              return [...xx && !(0, Px.c)(Hx) ? [Px.r.rank] : [], ...void 0 === Kx || Hx.includes(Kx) ? [] : [Kx]]
            }
            return "nameColour" !== xx || (0, mx.Bd)(Hx, Ex) ? [] : [Px.r.rank]
          }(xx, Ex, yE),
          cx = 0 === fx.length;
        return (0, Jx.jsx)(YE, {
          locked: Bx,
          children: (0, Jx.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Tx()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: Kx && !rx,
              TryingOnCharCustomPartWrapper: rx,
              DisabledCharCustomPartWrapper: !cx,
              CharCustomPartWrapperProfileEffect: "profileEffect" === xx
            }),
            onClick: () => {
              if (!cx) return Hx = {
                nH: xx,
                wH: Ex,
                missingRanks: fx,
                playerRanks: yE,
                canBuy: IE
              }, void Mx.NotificationProvider.showCustomPopup({
                body: xx => (0, Jx.jsx)(ix, {
                  ...Hx,
                  closePopup: xx
                }),
                disableExitButton: !0
              });
              var Hx;
              if (cE({
                  kind: "piece",
                  nH: xx,
                  wH: Ex
                }), ox) EE((Hx => {
                if (Hx[xx] === Ex) {
                  const Ex = {
                    ...Hx
                  };
                  return delete Ex[xx], Ex
                }
                return {
                  ...Hx,
                  [xx]: Ex
                }
              }));
              else {
                var Kx;
                if (Ox[xx] && FE(xx), Ex === PE.current[xx]) return;
                (tE || null !== (Kx = dE.current) && void 0 !== Kx && Kx.isReady()) && DE(xx, Ex, !0)
              }
            },
            children: ["profileEffect" === xx && (0, Jx.jsx)(wx.e, {
              profileEffect: Ex,
              name: yx.getPlayerName(),
              cosmetics: yx.getPlayerCosmetics()
            }), "profileEffect" !== xx && (0, Jx.jsx)(qx.b, {
              nH: xx,
              wH: Ex
            }), ox && (0, Jx.jsx)(Fx.c, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), Hx && (0, Jx.jsx)(Fx.c, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, Ex)
      }

      function CE() {
        return (0, Jx.jsxs)(Jx.Fragment, {
          children: [!1, (0, Jx.jsx)(ex, {
            wornOutfit: (0, Gx.l)(PE.current),
            onApply: xx => {
              XE(xx)
            }
          }), (0, Jx.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: JE.map((xx => {
              let [Ex, Hx] = xx;
              const {
                cosmetics: Kx
              } = Hx, rx = (0, Sx.e)(Hx), vx = (0, Nx.z)(Kx, qE), Bx = !vx && function(xx, Ex) {
                return Object.entries(Ex).some((Ex => {
                  let [Hx, Kx] = Ex;
                  return (0, jE.h)(xx, Hx, Kx)
                }))
              }(gE, Kx), ox = vx || Bx, fx = (0, Gx.h)(rx, Ox), cx = !fx && (0, Gx.h)(Kx, PE.current);
              return (0, Jx.jsx)(YE, {
                locked: Bx,
                children: (0, Jx.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Tx()("CharacterPresetCard", {
                    CharacterPresetCardActive: cx,
                    CharacterPresetCardTryingOn: fx
                  }),
                  onClick: () => {
                    cE({
                      kind: "characters",
                      setName: Ex
                    }), ox && !(0, Nx.A)(Kx, qE) ? function(xx) {
                      (0, Gx.h)(xx, Ox) ? EE({}): EE({
                        ...xx
                      })
                    }(rx) : XE(rx)
                  },
                  children: [(0, Jx.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,Dx.f)(Ex)})`
                    }
                  }), ox && (0, Jx.jsx)(Fx.c, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, Ex)
            }))
          }), JE.map((xx => {
            let [Ex, {
              cosmetics: Hx
            }] = xx;
            return (0, Nx.A)(Hx, qE) && (0, Jx.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Nx.b)(Hx).map((xx => {
                let [Ex, Hx] = xx;
                return NE(Ex, Hx)
              }))
            }, Ex)
          }))]
        })
      }

      function sE(xx) {
        return (0, Jx.jsxs)(Jx.Fragment, {
          children: [("cape" === xx || "nameColour" === xx) && !(0, Px.c)(yE) && (0, Jx.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, Jx.jsx)(tx.h, {}), lx((0, tx.r)(Date.now()).unlockWithKey), IE && (0, Jx.jsx)(Rx.m, {
              onClick: () => {
                Wx()
              },
              children: lx("general:getItNow")
            })]
          }), "characters" === xx && CE(), "emote" === xx && (0, Jx.jsx)(fE, {
            emotes: lE.get("emote"),
            equippedEmoteIds: (0, Nx.r)(PE.current.emote, qE, VE),
            ownedPacks: qE,
            onUpdateLoadout: xx => {
              const Ex = (0, dx.m)(xx);
              var Hx;
              PE.current = {
                ...PE.current,
                emote: Ex
              }, yx.setPlayerCosmetics("emote", Ex), kx(), Hx = Ex, nE.current = Hx, null !== QE.current && clearTimeout(QE.current), QE.current = setTimeout(wE, 350)
            },
            onEmoteSelected: xx => {
              hE(xx), cE({
                kind: "piece",
                nH: "emote",
                wH: xx
              })
            },
            onEquipPreviewSkin: () => {
              ! function(xx, Ex) {
                for (const Hx of px.p)(0, Sx.i)(Hx) && xx(Hx, "skin" === Hx ? "skin_preview" : `${Hx}_none`, !1);
                Ex()
              }(DE, kx)
            }
          }), "characters" !== xx && "emote" !== xx && (Ex = xx, (0, Jx.jsxs)(Jx.Fragment, {
            children: [!1, (0, Jx.jsx)("div", {
              className: Tx()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === Ex
              }),
              children: lE.get(Ex).map((xx => {
                let {
                  wH: Hx,
                  hasColours: Kx
                } = xx;
                return NE(Ex, Hx, Kx)
              }))
            })]
          }))]
        });
        var Ex
      }
      return (0, Jx.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, Jx.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, Jx.jsx)("div", {
            ref: GE,
            className: "CharCustomisPartSelectorWrapper",
            ...uE,
            children: cx.map((xx => (0, Jx.jsxs)("section", {
              ref: RE(xx),
              className: Tx()("CharCustomisationSection", {
                CharCustomisationSectionPending: !aE(xx)
              }),
              children: [(0, Jx.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, Jx.jsx)(Fx.c, {
                  name: Zx.G[xx]
                }), lx(Zx.K[xx])]
              }), aE(xx) && sE(xx)]
            }, xx)))
          }), (0, Jx.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [tE && (0, Jx.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, Jx.jsx)(gx.b, {
                cosmetics: {
                  ...PE.current,
                  ...Ox
                }
              })
            }), !tE && (0, Jx.jsx)(bx.CharacterPreview, {
              ref: dE,
              forcedCosmetics: Ox,
              JB: pE.id,
              emotePlaySeq: pE.seq,
              nametag: ME,
              onReady: () => {
                for (const xx of px.p) DE(xx, PE.current[xx], !1)
              },
              onDrawn: xx => {
                var Ex, Hx;
                const Kx = null === (Ex = dE.current) || void 0 === Ex || null === (Hx = Ex.getDevTools()) || void 0 === Hx ? void 0 : Hx.canvas(),
                  rx = (xx, Ex) => 0 === Object.keys(KE.current).length && JSON.stringify(yx.getPlayerCosmetics()) === xx && bE.current.seq === Ex.seq && null === bE.current.id,
                  ox = JSON.stringify(yx.getPlayerCosmetics()),
                  fx = bE.current;
                if (!vx.k || !xx || void 0 === Kx || !rx(ox, fx)) return;
                const cx = (0, Bx.f)(yx),
                  Tx = dE.current.hideNametag();
                (0, Bx.b)(Kx, cx, (() => rx(ox, fx))).catch((xx => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", xx)
                })).finally(Tx)
              },
              onSetupFailed: () => {
                AE(!0)
              }
            }), null !== WE && (0, Jx.jsx)(TE, {
              nH: WE.nH,
              wH: WE.wH,
              colourGroup: OE,
              onPickColour: xx => {
                zE(WE, xx)
              }
            }), null !== iE && (0, Jx.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, Jx.jsx)(ZE, {
                get: iE
              })
            })]
          })]
        })
      })
    }))
  },
  37602: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx
    });
    var Kx = Hx(2437),
      rx = Hx(1834);
    const vx = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(xx, Ex) {
        xx !== this.userContext && this.sendHeld(), this.userContext = xx;
        for (const [Kx, rx] of Ex) this.pending.set(Kx, rx);
        if (null !== this.timer) return;
        const Hx = this.lastSentAt + 1100 - Date.now();
        Hx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Hx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(xx) {
        const Ex = Array.from(this.pending, (xx => {
          let [Ex, Hx] = xx;
          return {
            nH: Ex,
            wH: Hx
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), rx.d.updateCosmetics(xx, Ex).catch((xx => {
          console.error("Failed to update cosmetics", xx)
        }))
      }
    };

    function Bx(xx, Ex) {
      for (const [Hx, Kx] of Ex) xx.setPlayerCosmetics(Hx, Kx);
      if (null === Kx.gameBridge.latest("connectedGame").websocketUrl) vx.save(xx, Ex);
      else
        for (const [Hx, rx] of Ex) Kx.gameBridge.send("updateMyCosmetic", {
          nH: Hx,
          wH: rx
        })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);