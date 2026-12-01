export const id = 259;
export const ids = [259, 615];
export const modules = {
  54636: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      CharacterCustomisationUI: () => jH
    });
    var rx = Ox(64),
      Kx = Ox(3253),
      hx = Ox(5041),
      cx = Ox(5023),
      Jx = Ox(1289),
      tx = Ox(1294),
      Sx = Ox(1271),
      Dx = Ox.n(Sx),
      ox = Ox(1419),
      ix = Ox(716),
      Xx = Ox(701),
      Ix = Ox(1360),
      jx = Ox(3316),
      Nx = Ox(1898),
      Ax = Ox(3807),
      fx = Ox(39052),
      Tx = Ox(3319),
      ax = Ox(4570),
      Px = Ox(2355),
      zx = Ox(1778),
      Wx = Ox(3355),
      Yx = Ox(3269),
      Fx = Ox(17),
      ux = Ox(3880),
      dx = Ox(1824),
      Gx = Ox(2242);
    class bx {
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
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return xx.map(((xx, Ox) => {
          var rx, Kx;
          return null !== (rx = null !== (Kx = this.slots.get(Ox)) && void 0 !== Kx ? Kx : Hx.get(Ox)) && void 0 !== rx ? rx : xx
        }))
      }
    }
    class Mx extends ux.b {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new bx;
        super("saved outfits", (async Hx => {
          const Ox = xx.isFor(Hx.whamm),
            rx = new Map(xx.slots),
            Kx = await dx.b.getSavedOutfits(Hx);
          return Ox ? xx.overlay(Kx, rx) : Kx
        })), this.unsaved = xx, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(xx, Hx) {
        var Ox, rx;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(xx)) || this.unsaved.before.set(xx, null !== (Ox = null === (rx = this.getState().data) || void 0 === rx ? void 0 : rx[xx]) && void 0 !== Ox ? Ox : {});
        this.unsaved.slots.set(xx, Hx), this.update((Ox => Ox.map(((Ox, rx) => rx === xx ? Hx : Ox)))), this.sending || this.sendUnsaved()
      }
      clear(xx) {
        this.save(xx, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let xx = !1;
        for (; this.unsaved.slots.size > 0;) {
          const Ox = new Map(this.unsaved.slots);
          let rx = this.getState().accountId;
          try {
            const xx = await tx.userContextManager.getCurrentUserContext();
            if (rx = xx.whamm, this.unsaved.moveTo(xx.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Hx,
              data: Kx
            } = this.getState();
            let hx = Kx;
            Hx === xx.whamm && null !== hx || (hx = this.unsaved.overlay(await dx.b.getSavedOutfits(xx)), this.refresh()), await dx.b.setSavedOutfits(xx, hx), this.unsaved.isFor(xx.whamm) && hx.forEach(((xx, Hx) => {
              const rx = this.unsaved.slots.get(Hx);
              void 0 === rx || rx === Ox.get(Hx) ? this.unsaved.before.delete(Hx) : this.unsaved.before.set(Hx, xx)
            }))
          } catch (Hx) {
            if (console.error("Failed to save outfits", Hx), this.getState().accountId === rx && [...this.unsaved.slots].every((xx => {
                let [Hx, rx] = xx;
                return Ox.get(Hx) === rx
              }))) {
              const Hx = [...Ox.values()].every(fx.i);
              Gx.g.showMessage({
                translationKey: Hx ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const rx = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((xx => xx.map(((xx, Hx) => {
                var Ox;
                return null !== (Ox = rx.get(Hx)) && void 0 !== Ox ? Ox : xx
              })))), xx = !0
            }
          }
          for (const [xx, Hx] of Ox) this.unsaved.slots.get(xx) === Hx && this.unsaved.slots.delete(xx)
        }
        this.sending = !1, xx && this.refresh()
      }
    }
    const Qx = new Mx;
    var mx = Ox(54638),
      sx = Ox(1892),
      nx = Ox(3312),
      lx = Ox(4374),
      ex = Ox(4568),
      px = Ox(3273),
      Ex = Ox(1641);
    Ox(36041), Ox(4577);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    Ox(5292);
    var Rx = Ox(3260),
      Ux = Ox(4594),
      qx = Ox(4598),
      Lx = Ox(1672),
      Vx = Ox(3536),
      wx = Ox(1662),
      Bx = Ox(1484);

    function Zx(xx) {
      let {
        wornOutfit: Hx,
        onApply: Ox,
        onOverwrite: Kx,
        onDelete: hx
      } = xx;
      const {
        t: cx
      } = (0, Ix.D)(), {
        accountId: tx,
        data: Sx
      } = (0, ux.h)(Qx, !1), {
        userContext: ox
      } = (0, Jx.b)();

      function ix(xx) {
        var Ox;
        return (0, fx.b)(null !== (Ox = Qx.getState().data) && void 0 !== Ox ? Ox : [], Hx, xx) ? (Gx.g.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (Qx.save(xx, Hx), !0)
      }
      return (0, rx.useEffect)((() => {
        Qx.ensureLoaded()
      }), []), null === Sx || tx !== ox.whamm ? null : (0, Bx.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, Bx.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, Bx.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: cx("homePage:myOutfits")
          })
        }), (0, Bx.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Sx.map(((xx, rx) => {
            const Jx = (0, fx.i)(xx);
            return (0, Bx.jsxs)("div", {
              className: Dx()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Jx
              }),
              children: [(0, Bx.jsxs)("div", {
                ...(0, zx.U)(),
                role: Jx ? "button" : "link",
                "data-pad-focusable": !0,
                className: Dx()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Jx,
                  CharacterPresetCardActive: !Jx && (0, fx.d)(xx, Hx)
                }),
                onClick: () => {
                  Jx ? ix(rx) : Ox(xx)
                },
                children: [Jx && (0, Bx.jsxs)(Bx.Fragment, {
                  children: [(0, Bx.jsx)(Ex.e, {
                    name: "plus"
                  }), cx("homePage:saveOutfit")]
                }), !Jx && (0, Bx.jsxs)(Bx.Fragment, {
                  children: [(0, Bx.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Bx.jsx)(Vx.b, {
                      cosmetics: xx
                    })
                  }), (0, Bx.jsx)(zx.R, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, fx.d)(Hx, xx) || ix(rx) && Kx(rx, xx)
                    },
                    children: cx("general:save")
                  })]
                })]
              }), !Jx && (0, Bx.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": cx("general:delete"),
                title: cx("general:delete"),
                onClick: () => {
                  !async function(xx, Hx) {
                    const Ox = await wx.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: rx,
                        data: Kx
                      } = Qx.getState();
                    !0 === Ox && rx === tx && null !== Kx && (0, fx.g)(Kx[xx], Hx) && (Qx.clear(xx), hx(xx))
                  }(rx, xx)
                },
                children: (0, Bx.jsx)(Ex.e, {
                  name: "trash-can"
                })
              })]
            }, rx)
          }))
        })]
      })
    }
    var gx = Ox(409),
      Cx = Ox(1665);

    function kx() {
      (0, Wx.p)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function yx(xx) {
      let {
        sH: Hx,
        nH: Ox,
        missingRanks: rx,
        playerRanks: Kx,
        canBuy: hx,
        closePopup: cx
      } = xx;
      const {
        t: Jx
      } = (0, Ix.D)(), tx = (0, Yx.o)(Date.now()), Sx = Xx.o.find((xx => Kx.includes(xx.rank))), Dx = Jx((void 0 === Sx ? tx : (0, Yx.l)(Sx.id)).nameKey), {
        title: ox,
        subtitle: jx,
        textOpts: Nx,
        soldRankUnlocks: Ax
      } = function(xx, Hx, Ox, rx) {
        const Kx = xx.find((xx => !(0, Xx.h)(Xx.o, xx)));
        if (void 0 === Kx) return {
          title: Ox.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Kx) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: rx
            }
          },
          soldRankUnlocks: !1
        };
        const hx = {
          rank: ix.i[Kx].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Hx.some(ix.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: hx,
            subtitle: {
              ...hx,
              tierRank: rx
            }
          },
          soldRankUnlocks: !1
        }
      }(rx, Kx, tx, Dx), fx = hx && Ax;
      return (0, Bx.jsx)(Cx.e, {
        className: "RankLockedCosmeticPopup",
        title: ox,
        subtitle: jx,
        textOpts: Nx,
        confirm: fx ? {
          text: "general:getItNow",
          onClick: () => {
            cx(), kx()
          }
        } : {
          text: "general:ok",
          onClick: cx
        },
        cancel: fx ? {
          text: "general:cancel",
          onClick: cx
        } : void 0,
        children: (0, Bx.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Bx.jsx)(qx.d, {
            sH: Hx,
            nH: Ox
          })
        })
      })
    }
    var vx = Ox(38744);

    function xH(xx, Hx, Ox) {
      return !(0, nx.t)(xx, Hx) && !(0, nx.E)(xx, Hx, Ox)
    }

    function HH(xx, Hx) {
      return !(0, nx.B)(xx, Hx)
    }

    function OH(xx) {
      return sx.r.find((Hx => (0, sx.h)(Hx) === xx))
    }

    function rH(xx, Hx, Ox) {
      var rx;
      if (!xH(xx, Hx, Ox)) return null;
      const Kx = (0, jx.f)(xx, Hx).cosmeticPack;
      return sx.v.includes(Kx) ? Kx : null !== (rx = (0, nx.f)(xx, Hx).find((xx => sx.v.includes(xx)))) && void 0 !== rx ? rx : null
    }

    function KH(xx, Hx, Ox) {
      const rx = function(xx, Hx) {
          for (const [rx, Kx] of Object.entries(Nx.d)) {
            var Ox;
            if (!(0, fx.d)(Kx.cosmetics, xx) || !HH(Kx.cosmetics, Hx)) continue;
            const hx = null !== (Ox = OH(rx)) && void 0 !== Ox ? Ox : Kx.cosmeticPack;
            if (Object.entries(Kx.cosmetics).every((xx => {
                let [Ox, rx] = xx;
                return !xH(Ox, rx, Hx) || (0, nx.b)(hx, Ox, rx)
              })) && sx.v.includes(hx)) return hx
          }
          return null
        }(Hx, Ox),
        Kx = null === rx ? [] : [{
          kind: "characters",
          pack: rx
        }],
        hx = "characters" === xx ? ox.x : [xx, ...ox.x.filter((Hx => Hx !== xx))];
      for (const cx of hx) {
        const xx = Hx[cx];
        if (void 0 === xx || null !== rx && (0, nx.b)(rx, cx, xx)) continue;
        const hx = rH(cx, xx, Ox);
        if (null === hx) continue;
        const Jx = void 0 === (0, sx.h)(hx) ? -1 : Kx.findIndex((xx => xx.pack === hx)); - 1 === Jx ? Kx.push({
          kind: cx,
          pack: hx
        }) : Kx[Jx] = {
          kind: "characters",
          pack: hx
        }
      }
      return Kx
    }
    var hH = Ox(3407);
    const cH = {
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

    function JH(xx) {
      let {
        gets: Hx
      } = xx;
      const {
        t: Ox
      } = (0, Ix.D)();
      return (0, Bx.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: Hx.map((xx => {
          let {
            kind: Hx,
            pack: rx
          } = xx;
          return (0, Bx.jsxs)(zx.l, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, lx.h)(rx, "triedOnGet")
            },
            children: [(0, Bx.jsx)(Ex.e, {
              name: "store"
            }), "characters" === Hx ? Ox("homePage:getPack", {
              name: (0, hH.j)(rx)
            }) : Ox(cH[Hx])]
          }, Hx + rx)
        }))
      })
    }
    var tH = Ox(3800),
      SH = Ox(3804);

    function DH(xx, Hx, Ox) {
      return null !== xx && !(0, tH.g)(SH.b, Hx, Ox, xx.collected, xx.ownedPacks)
    }

    function oH(xx) {
      let {
        locked: Hx,
        children: Ox
      } = xx;
      return Hx ? (0, Bx.jsx)(iH, {
        children: Ox
      }) : Ox
    }

    function iH(xx) {
      var Hx;
      let {
        children: Ox
      } = xx;
      const {
        t: rx
      } = (0, Ix.D)(), {
        userContext: Kx
      } = (0, Jx.b)(), hx = null !== (Hx = Kx.dailyDrop) && void 0 !== Hx && Hx.hidden ? rx("dailyDrop:lockedFromHidden") : rx("dailyDrop:lockedFrom");
      return (0, Bx.jsx)(Lx.e, {
        tooltipInner: (0, Bx.jsx)(Bx.Fragment, {
          children: hx
        }),
        children: Ox
      })
    }

    function XH(xx) {
      let {
        pack: Hx,
        ownedPacks: Ox,
        showStoreLink: rx = !1,
        children: Kx
      } = xx;
      const {
        t: hx
      } = (0, Ix.D)(), cx = sx.d[Hx].purchasable && !Ox.includes(Hx) && sx.v.includes(Hx), Jx = lx.i[Hx];
      return (0, Bx.jsxs)("div", {
        className: Dx()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: cx
        }),
        children: [Jx && (0, Bx.jsx)(Jx, {}), (0, Bx.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, Bx.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, hH.j)(Hx)
          }), (cx || rx) && (0, Bx.jsxs)(zx.D, {
            onClick: () => {
              cx ? (0, lx.h)(Hx) : (0, Wx.p)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, Bx.jsx)(Ex.e, {
              name: "store"
            }), " ", hx("general:viewInShop")]
          })]
        }), cx && "bee" === Hx && (0, Bx.jsx)(lx.b, {}), Kx]
      })
    }

    function IH(xx) {
      let {
        equippedEmoteIds: Hx,
        ownedPacks: Ox,
        canBuy: rx,
        onUpdateLoadout: Kx,
        onEmoteSelected: hx,
        onEquipPreviewSkin: cx
      } = xx;
      const {
        t: Jx
      } = (0, Ix.D)(), tx = new Set(Hx), Sx = new Map, ix = Object.keys(jx.d.emote).sort(((xx, Hx) => {
        var Ox, rx, Kx, hx;
        return (null !== (Ox = null === (rx = (0, jx.f)("emote", xx)) || void 0 === rx ? void 0 : rx.clientIdx) && void 0 !== Ox ? Ox : 0) - (null !== (Kx = null === (hx = (0, jx.f)("emote", Hx)) || void 0 === hx ? void 0 : hx.clientIdx) && void 0 !== Kx ? Kx : 0)
      })).filter((xx => {
        const Hx = (0, jx.i)("emote", xx),
          Kx = (0, nx.E)("emote", xx, Ox);
        return !(Hx.purchasable && !Kx && !rx) && (Hx.clientSelectable || Kx)
      }));
      for (const Dx of ix) {
        const xx = (0, jx.f)("emote", Dx).cosmeticPack;
        Sx.has(xx) || Sx.set(xx, []), Sx.get(xx).push(Dx)
      }
      const Xx = Array.from(Sx.keys());
      return (0, Bx.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, Bx.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Bx.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Jx("emotes:equippedCount", {
              count: Hx.length,
              max: ox.n
            })
          }), (0, Bx.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Jx("emotes:loadoutHint")
          })]
        }), Xx.map((xx => {
          const rx = Sx.get(xx);
          return (0, Bx.jsx)(XH, {
            pack: xx,
            ownedPacks: Ox,
            children: (0, Bx.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: rx.map((xx => {
                var rx;
                const cx = Hx.indexOf(xx),
                  Sx = -1 !== cx,
                  ix = Hx.length >= ox.n,
                  Xx = xH("emote", xx, Ox),
                  Ix = Xx || !Sx && ix,
                  jx = (0, Tx.m)(xx);
                return (0, Bx.jsxs)("div", {
                  className: Dx()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: Sx
                  }),
                  onClick: () => {
                    hx(xx)
                  },
                  children: [(0, Bx.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, Bx.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,Ux.h)("emote",xx)})`
                      },
                      "aria-hidden": !0
                    }), (0, Bx.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (rx = null === jx || void 0 === jx ? void 0 : jx.displayName) && void 0 !== rx ? rx : xx
                    })]
                  }), (0, Bx.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [Sx && (0, Bx.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: cx + 1
                    }), Xx && (0, Bx.jsx)(Ex.e, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, Bx.jsx)(Lx.e, {
                      tooltipInner: (0, Bx.jsx)(Bx.Fragment, {
                        children: Jx(Sx ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, Bx.jsx)("div", {
                        className: Dx()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: Ix,
                          EmoteCustomPartToggleEquipped: Sx
                        }),
                        onClick: Ox => {
                          Ox.stopPropagation(), Ix || function(xx) {
                            tx.has(xx) ? Kx(Hx.filter((Hx => Hx !== xx))) : Hx.length >= ox.n || Kx([...Hx, xx])
                          }(xx)
                        },
                        children: (0, Bx.jsx)(Ex.e, {
                          name: Sx ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, xx)
              }))
            })
          }, xx)
        }))]
      })
    }
    const jH = (0, rx.memo)((function(xx) {
      var Hx, Ox;
      let {
        selectedTab: Sx
      } = xx;
      const Tx = "characters" === Sx ? "skin" : Sx,
        {
          t: Wx
        } = (0, Ix.D)(),
        {
          userContext: ux,
          isUserContextUpdating: dx
        } = (0, Jx.b)(),
        Gx = (0, Kx.c)(),
        {
          gameState: bx
        } = (0, Fx.k)(["gameState"]),
        [Mx, lx] = (0, rx.useState)({}),
        Ux = (0, rx.useRef)(Mx);
      Ux.current = Mx;
      const [Lx, Vx] = (0, rx.useState)({}), [Cx, rH] = (0, rx.useState)(null), {
        previewEmote: hH,
        triggerEmote: cH
      } = (0, ax.e)(), tH = (0, rx.useRef)(ox.x.reduce(((xx, Hx) => (xx[Hx] = (0, Ax.d)(Hx), xx)), {})), SH = (0, rx.useRef)(!1), iH = (0, rx.useRef)(null), jH = (0, rx.useRef)(hH);
      jH.current = hH;
      const NH = (0, rx.useRef)(null),
        AH = (0, rx.useRef)(null);

      function fH() {
        null !== NH.current && (clearTimeout(NH.current), NH.current = null);
        const xx = AH.current;
        null !== xx && (AH.current = null, (0, vx.d)(ux, [
          ["emote", xx]
        ]))
      }

      function TH(xx, Hx, Ox) {
        var rx, Kx, hx;
        tH.current = {
          ...tH.current,
          [xx]: Hx
        }, Gx(), Ox && ((0, vx.d)(ux, [
          [xx, Hx]
        ]), rH(null));
        const cx = (0, jx.f)(xx, Hx);
        if (null !== cx && void 0 !== cx && cx.colourGroup && null !== (rx = sx.d[cx.cosmeticPack].colourGroups) && void 0 !== rx && null !== (Kx = rx[cx.colourGroup]) && void 0 !== Kx && Kx.showSwatchSelector) {
          const Ox = (0, jx.e)(Hx);
          Ox && Vx((Hx => ({
            ...Hx,
            [`${cx.cosmeticPack}_${xx}_${cx.colourGroup}`]: parseInt(Ox[1])
          })))
        }
        null !== (hx = iH.current) && void 0 !== hx && hx.isReady() && iH.current.updateCosmetic(xx, Hx)
      }

      function aH(xx) {
        lx((Hx => {
          const Ox = {
            ...Hx
          };
          return delete Ox[xx], Ox
        }))
      }

      function PH(xx, Hx) {
        let {
          undoable: Ox
        } = Hx;
        Object.keys(Mx).length > 0 && lx({});
        const rx = function(xx, Hx, Ox, rx) {
          return Object.entries(xx).filter((xx => {
            let [Kx, hx] = xx;
            return Hx[Kx] !== hx && !xH(Kx, hx, Ox) && !rx(Kx, hx)
          }))
        }(xx, tH.current, zH, ((xx, Hx) => DH(WH, xx, Hx)));
        Ox ? rx.length > 0 && rH({
          kind: "worn",
          outfit: (0, fx.m)(tH.current)
        }) : rH(null);
        for (const [Kx, hx] of rx) TH(Kx, hx, !1);
        rx.length > 0 && (0, vx.d)(ux, rx)
      }(0, Px.d)("cosmeticsUpdated", (xx => {
        let Hx = !1;
        for (const {
            local: Ox,
            sH: rx,
            nH: Kx
          }
          of xx) {
          if (!Ox) return;
          Hx = !0, SH.current || TH(rx, Kx, !1), Gx()
        }
        Hx && (SH.current = !0)
      })), (0, rx.useEffect)((() => {
        if (!dx) {
          for (const [xx, Hx] of Object.entries(ux.getPlayerCosmetics())) TH(xx, Hx, !1);
          Gx()
        }
      }), [dx]), (0, rx.useEffect)((() => () => {
        fH()
      }), []);
      const zH = ux.getOwnedCosmeticPacks(),
        WH = function(xx, Hx) {
          return null === xx ? null : {
            collected: new Set(xx.collected),
            ownedPacks: Hx
          }
        }(ux.dailyDrop, zH),
        YH = (0, Rx.usePurchasesAllowed)(),
        FH = ux.getPlayerRanks(),
        uH = ux === tx.NULL_USER_CONTEXT ? "" : ux.getPlayerName(),
        dH = null !== (Hx = null !== (Ox = Mx.nameColour) && void 0 !== Ox ? Ox : ux.getPlayerCosmetics().nameColour) && void 0 !== Hx ? Hx : ix.b,
        GH = (0, rx.useMemo)((() => ({
          name: uH,
          ranks: FH,
          nameColour: dH
        })), [uH, FH, dH]),
        bH = Object.keys(jx.d[Tx]).filter((xx => {
          const Hx = (0, jx.i)(Tx, xx),
            Ox = (0, nx.E)(Tx, xx, zH);
          return !(Hx.purchasable && !Ox && !YH) && (Hx.clientSelectable || Ox)
        })).sort(((xx, Hx) => {
          var Ox, rx, Kx, hx;
          return (null !== (Ox = null === (rx = (0, jx.f)(Tx, xx)) || void 0 === rx ? void 0 : rx.clientIdx) && void 0 !== Ox ? Ox : 0) - (null !== (Kx = null === (hx = (0, jx.f)(Tx, Hx)) || void 0 === hx ? void 0 : hx.clientIdx) && void 0 !== Kx ? Kx : 0)
        })),
        MH = new Map;
      for (const rx of bH) {
        var QH;
        const xx = null === (QH = (0, jx.f)(Tx, rx)) || void 0 === QH ? void 0 : QH.cosmeticPack;
        MH.has(xx) || MH.set(xx, []), MH.get(xx).push(rx)
      }
      const mH = function(xx, Hx) {
          const Ox = new Set,
            rx = new Set;
          for (const [Kx, hx] of Object.entries(jx.d[xx])) {
            if (void 0 === hx.colourGroup) continue;
            const cx = `${hx.cosmeticPack}_${hx.colourGroup}`;
            (xH(xx, Kx, Hx) ? rx : Ox).add(cx)
          }
          return new Set([...Ox].filter((xx => rx.has(xx))))
        }(Tx, zH),
        sH = new Map;
      for (const [rx, Kx] of MH) {
        const xx = [],
          Hx = new Map;
        for (const rx of Kx) {
          var nH, lH;
          const Ox = null !== (nH = null === (lH = (0, jx.f)(Tx, rx)) || void 0 === lH ? void 0 : lH.colourGroup) && void 0 !== nH ? nH : null;
          Hx.has(Ox) || (Hx.set(Ox, []), xx.push(Ox)), Hx.get(Ox).push(rx)
        }
        const Ox = xx.map((xx => {
          var Ox;
          const Kx = Hx.get(xx),
            hx = xx ? null === (Ox = sx.d[rx].colourGroups) || void 0 === Ox ? void 0 : Ox[xx] : void 0,
            cx = !0 === (null === hx || void 0 === hx ? void 0 : hx.showSwatchSelector) && !mH.has(`${rx}_${xx}`);
          if (cx && hx) {
            var Jx;
            const Hx = null !== (Jx = Lx[`${rx}_${Tx}_${xx}`]) && void 0 !== Jx ? Jx : (0, sx.k)(hx.colours);
            return {
              groupName: xx,
              showSwatch: cx,
              cosmetics: Kx.filter((xx => {
                const Ox = (0, jx.e)(xx);
                return !Ox || Hx.toString() === Ox[1].toString()
              }))
            }
          }
          return {
            groupName: xx,
            cosmetics: Kx,
            showSwatch: cx
          }
        }));
        sH.set(rx, Ox)
      }
      const eH = Array.from(MH.keys()),
        pH = new Map;
      for (const [rx, Kx] of Object.entries(Nx.d)) {
        const xx = sx.d[Kx.cosmeticPack],
          Hx = (0, nx.B)(Kx.cosmetics, zH),
          Ox = void 0 !== OH(rx);
        (xx.clientSelectable || Ox || Hx) && ((!xx.purchasable || Hx || YH) && (pH.has(Kx.cosmeticPack) || pH.set(Kx.cosmeticPack, []), pH.get(Kx.cosmeticPack).push([rx, Kx])))
      }
      const EH = Array.from(pH.keys()),
        RH = YH ? KH(Sx, Mx, zH) : [],
        [UH, qH] = (0, rx.useState)(!1);
      return !UH && (RH.length > 0 || null !== Cx) && qH(!0), (0, Bx.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === Tx || "nameColour" === Tx) && !(0, Xx.b)(FH) && (0, Bx.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, Bx.jsx)(Ex.e, {
            name: "bolt"
          }), Wx((0, Yx.o)(Date.now()).unlockWithKey), YH && (0, Bx.jsx)(zx.l, {
            onClick: () => {
              kx()
            },
            children: Wx("general:getItNow")
          })]
        }), (0, Bx.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === Sx && (0, Bx.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, Bx.jsx)(Zx, {
              wornOutfit: (0, fx.m)(tH.current),
              onApply: xx => {
                PH(xx, {
                  undoable: !0
                })
              },
              onOverwrite: (xx, Hx) => {
                rH({
                  kind: "slot",
                  slot: xx,
                  outfit: Hx
                })
              },
              onDelete: xx => {
                rH((Hx => "slot" === (null === Hx || void 0 === Hx ? void 0 : Hx.kind) && Hx.slot === xx ? null : Hx))
              }
            }), EH.map((xx => {
              const Hx = pH.get(xx);
              return (0, Bx.jsx)(XH, {
                pack: xx,
                ownedPacks: zH,
                showStoreLink: !sx.s.includes(xx) && Hx.some((xx => {
                  let [, {
                    cosmetics: Hx
                  }] = xx;
                  return HH(Hx, zH)
                })),
                children: (0, Bx.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: Hx.map((xx => {
                    let [Hx, {
                      cosmetics: Ox
                    }] = xx;
                    const rx = HH(Ox, zH),
                      Kx = !rx && function(xx, Hx) {
                        return Object.entries(Hx).some((Hx => {
                          let [Ox, rx] = Hx;
                          return DH(xx, Ox, rx)
                        }))
                      }(WH, Ox),
                      hx = rx || Kx,
                      cx = (0, fx.d)(Ox, Mx),
                      Jx = !cx && (0, fx.d)(Ox, tH.current);
                    return (0, Bx.jsx)(oH, {
                      locked: Kx,
                      children: (0, Bx.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: Dx()("CharacterPresetCard", {
                          CharacterPresetCardActive: Jx,
                          CharacterPresetCardTryingOn: cx
                        }),
                        onClick: () => {
                          hx ? function(xx) {
                            (0, fx.d)(xx, Mx) ? lx({}): lx({
                              ...xx
                            })
                          }(Ox) : PH(Ox, {
                            undoable: !0
                          })
                        },
                        children: [(0, Bx.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,px.g)(Hx)})`
                          }
                        }), hx && (0, Bx.jsx)(Ex.e, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, Hx)
                  }))
                })
              }, xx)
            }))]
          }), "emote" === Sx && (0, Bx.jsx)(IH, {
            equippedEmoteIds: (0, Ax.h)(tH.current.emote),
            ownedPacks: zH,
            canBuy: YH,
            onUpdateLoadout: xx => {
              const Hx = (0, Ax.l)(xx);
              var Ox;
              tH.current = {
                ...tH.current,
                emote: Hx
              }, ux.setPlayerCosmetics("emote", Hx), Gx(), Ox = Hx, AH.current = Ox, null !== NH.current && clearTimeout(NH.current), NH.current = setTimeout(fH, 350)
            },
            onEmoteSelected: cH,
            onEquipPreviewSkin: () => {
              ! function(xx, Hx) {
                for (const Ox of ox.x)(0, Nx.e)(Ox) && xx(Ox, "skin" === Ox ? "skin_preview" : `${Ox}_none`, !1);
                Hx()
              }(TH, Gx)
            }
          }), "characters" !== Sx && "emote" !== Sx && (0, Bx.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, eH.map((xx => {
              const Hx = sH.get(xx);
              return (0, Bx.jsx)(XH, {
                pack: xx,
                ownedPacks: zH,
                children: Hx.map((Hx => {
                  var Ox;
                  let {
                    groupName: rx,
                    cosmetics: Kx,
                    showSwatch: hx
                  } = Hx;
                  const cx = rx ? null === (Ox = sx.d[xx].colourGroups) || void 0 === Ox ? void 0 : Ox[rx] : void 0,
                    Jx = `${xx}_${Tx}_${rx}`;
                  return (0, Bx.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [hx && cx && (0, Bx.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...cx.colours.map(((xx, Hx) => ({
                        color: xx,
                        index: Hx
                      })))].sort(((xx, Hx) => xx.color.order - Hx.color.order)).map((Hx => {
                        var Ox;
                        let {
                          color: Kx,
                          index: hx
                        } = Hx;
                        return (0, Bx.jsx)("div", {
                          className: Dx()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (Ox = Lx[Jx]) && void 0 !== Ox ? Ox : (0, sx.k)(cx.colours)) === hx
                          }),
                          style: {
                            backgroundColor: `rgb(${Kx.rbg.join(",")})`
                          },
                          onClick: () => {
                            var Hx;
                            Vx((xx => ({
                              ...xx,
                              [Jx]: hx
                            })));
                            const Ox = Mx[Tx],
                              Kx = Ox ? (0, jx.f)(Tx, Ox) : null,
                              cx = (null === Kx || void 0 === Kx ? void 0 : Kx.cosmeticPack) === xx,
                              tx = cx ? Ox : tH.current[Tx],
                              Sx = cx ? Kx : (0, jx.f)(Tx, tx);
                            if ((null === Sx || void 0 === Sx ? void 0 : Sx.cosmeticPack) !== xx) return;
                            if ((null !== (Hx = null === Sx || void 0 === Sx ? void 0 : Sx.colourGroup) && void 0 !== Hx ? Hx : null) !== rx) return;
                            const Dx = (0, jx.e)(tx);
                            if (Dx) {
                              const xx = `${Tx}_${Dx[0]}_${hx}`;
                              xH(Tx, xx, zH) || DH(WH, Tx, xx) ? lx((Hx => ({
                                ...Hx,
                                [Tx]: xx
                              }))) : (cx && aH(Tx), TH(Tx, xx, !0))
                            }
                          }
                        }, Kx.rbg.join())
                      }))
                    }), Kx.map((xx => {
                      const Hx = xx === tH.current[Tx],
                        Ox = Mx[Tx] === xx,
                        rx = xH(Tx, xx, zH),
                        Kx = !rx && DH(WH, Tx, xx),
                        hx = rx || Kx,
                        cx = hx || Hx ? [] : function(xx, Hx, Ox) {
                          if ("cape" === xx) {
                            const {
                              needsSuperRankPerks: xx,
                              rank: rx
                            } = ix.h[Hx];
                            return [...xx && !(0, Xx.b)(Ox) ? [Xx.s.rank] : [], ...void 0 === rx || Ox.includes(rx) ? [] : [rx]]
                          }
                          return "nameColour" !== xx || (0, gx.Md)(Ox, Hx) ? [] : [Xx.s.rank]
                        }(Tx, xx, FH),
                        Jx = 0 === cx.length;
                      return (0, Bx.jsx)(oH, {
                        locked: Kx,
                        children: (0, Bx.jsxs)("div", {
                          "data-pad-focusable": !0,
                          className: Dx()("CharCustomPartWrapper", {
                            SelectedCharCustomPartWrapper: Hx && !Ox,
                            TryingOnCharCustomPartWrapper: Ox,
                            DisabledCharCustomPartWrapper: !Jx,
                            CharCustomPartWrapperProfileEffect: "profileEffect" === Tx
                          }),
                          onClick: () => {
                            if (!Jx) return Hx = {
                              sH: Tx,
                              nH: xx,
                              missingRanks: cx,
                              playerRanks: FH,
                              canBuy: YH
                            }, void wx.NotificationProvider.showCustomPopup({
                              body: xx => (0, Bx.jsx)(yx, {
                                ...Hx,
                                closePopup: xx
                              }),
                              disableExitButton: !0
                            });
                            var Hx;
                            if (hx) lx((Hx => {
                              if (Hx[Tx] === xx) {
                                const xx = {
                                  ...Hx
                                };
                                return delete xx[Tx], xx
                              }
                              return {
                                ...Hx,
                                [Tx]: xx
                              }
                            }));
                            else {
                              var Ox;
                              if (Mx[Tx] && aH(Tx), xx === tH.current[Tx]) return;
                              null !== (Ox = iH.current) && void 0 !== Ox && Ox.isReady() && TH(Tx, xx, !0)
                            }
                          },
                          children: ["profileEffect" === Tx ? (0, Bx.jsx)(ex.c, {
                            profileEffect: xx,
                            name: ux.getPlayerName(),
                            cosmetics: ux.getPlayerCosmetics()
                          }) : (0, Bx.jsx)(qx.d, {
                            sH: Tx,
                            nH: xx
                          }), hx && (0, Bx.jsx)(Ex.e, {
                            name: "lock",
                            className: "LockedCosmeticIcon"
                          })]
                        })
                      }, xx)
                    }))]
                  }, null !== rx && void 0 !== rx ? rx : "ungrouped")
                }))
              }, xx)
            }))]
          }), (0, Bx.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, Bx.jsx)(mx.CharacterPreview, {
              ref: iH,
              forcedCosmetics: Mx,
              Ic: hH.id,
              emotePlaySeq: hH.seq,
              nametag: GH,
              onReady: () => {
                for (const xx of ox.x) TH(xx, tH.current[xx], !1)
              },
              onDrawn: xx => {
                var Hx, Ox;
                const rx = null === (Hx = iH.current) || void 0 === Hx || null === (Ox = Hx.getDevTools()) || void 0 === Ox ? void 0 : Ox.canvas(),
                  Kx = (xx, Hx) => 0 === Object.keys(Ux.current).length && JSON.stringify(ux.getPlayerCosmetics()) === xx && jH.current.seq === Hx.seq && null === jH.current.id,
                  Jx = JSON.stringify(ux.getPlayerCosmetics()),
                  tx = jH.current;
                if (!hx.r || !xx || void 0 === rx || !Kx(Jx, tx)) return;
                const Sx = (0, cx.e)(ux),
                  Dx = iH.current;
                Dx.setNametagShown(!1), (0, cx.b)(rx, Sx, (() => Kx(Jx, tx))).catch((xx => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", xx)
                })).finally((() => {
                  Dx.setNametagShown(!0)
                }))
              }
            }), UH && (0, Bx.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [RH.length > 0 && (0, Bx.jsx)(JH, {
                gets: RH
              }), Cx && (0, Bx.jsxs)(zx.g, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === Cx.kind ? PH(Cx.outfit, {
                    undoable: !1
                  }) : (Qx.save(Cx.slot, Cx.outfit), rH(null))
                },
                children: [(0, Bx.jsx)(Ex.e, {
                  name: "rotate-left"
                }), Wx("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  54638: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      CharacterPreview: () => Xx
    });
    var rx = Ox(64),
      Kx = Ox(4104),
      hx = Ox(1419),
      cx = Ox(3807),
      Jx = Ox(36041),
      tx = Ox(5200),
      Sx = Ox(1484);
    let Dx = null;
    const ox = [],
      ix = .6 * Math.PI,
      Xx = (0, rx.memo)((0, rx.forwardRef)((function(xx, Hx) {
        let {
          onReady: Ox,
          onDrawn: Xx,
          onSetupFailed: Ix,
          owner: jx = "other",
          framing: Nx = "player",
          forcedCosmetics: Ax,
          Ic: fx,
          emotePlaySeq: Tx,
          turntableFromYaw: ax = null,
          nametag: Px
        } = xx;
        const zx = (0, rx.useRef)(null),
          {
            width: Wx,
            height: Yx
          } = (0, Kx.c)(zx),
          Fx = (0, rx.useRef)({
            width: Wx,
            height: Yx
          });
        Fx.current = {
          width: Wx,
          height: Yx
        };
        const ux = (0, rx.useRef)(null),
          dx = (0, rx.useRef)({}),
          Gx = (0, rx.useRef)({}),
          [bx, Mx] = (0, rx.useState)(!1),
          Qx = (0, rx.useRef)(Ox);
        Qx.current = Ox;
        const mx = (0, rx.useRef)(Xx);
        mx.current = Xx;
        const sx = (0, rx.useRef)(Ix);
        sx.current = Ix;
        const nx = (0, rx.useRef)(null),
          lx = (0, rx.useRef)(!1),
          ex = (0, rx.useRef)(Px);
        ex.current = Px;
        const px = (0, rx.useRef)(!0),
          Ex = (0, rx.useRef)(!1),
          Rx = (0, rx.useCallback)((() => {
            const xx = ux.current;
            if (!xx || !mx.current || lx.current || !Ex.current) return;
            const Hx = {};
            nx.current = Hx, queueMicrotask((() => {
              if (nx.current !== Hx) return;
              const Ox = Promise.all(hx.x.map((Hx => xx.untilDrawn(Hx)))).then((() => !0), (xx => (console.error("Failed to draw the character preview", xx), !1))),
                rx = new Promise((xx => {
                  setTimeout((() => {
                    xx(!1)
                  }), 1e4)
                }));
              Promise.race([Ox, rx]).then((Ox => {
                const rx = mx.current;
                ux.current === xx && nx.current === Hx && !lx.current && rx && (lx.current = !0, rx(Ox))
              }))
            }))
          }), []);
        return (0, rx.useImperativeHandle)(Hx, (() => {
          const xx = (xx, Hx) => {
            var Ox;
            (dx.current[xx] = Hx, null !== Ax && void 0 !== Ax && Ax[xx]) || (null === (Ox = ux.current) || void 0 === Ox || Ox.setCosmetic(xx, Hx), Rx())
          };
          return {
            updateCosmetic: xx,
            setAllCosmetics(Hx) {
              for (const rx of hx.x) {
                var Ox;
                xx(rx, null !== (Ox = Hx[rx]) && void 0 !== Ox ? Ox : (0, cx.d)(rx))
              }
            },
            isReady() {
              var xx, Hx;
              return null !== (xx = null === (Hx = ux.current) || void 0 === Hx ? void 0 : Hx.isReady()) && void 0 !== xx && xx
            },
            resetCamera() {
              var xx;
              null === (xx = ux.current) || void 0 === xx || xx.resetCamera()
            },
            setOrbit(xx) {
              var Hx;
              null === (Hx = ux.current) || void 0 === Hx || Hx.setOrbit(xx)
            },
            turnCamera(xx) {
              var Hx;
              const Ox = Jx.b[Nx];
              null === (Hx = ux.current) || void 0 === Hx || Hx.setOrbit({
                ...Ox,
                yaw: Ox.yaw + xx
              })
            },
            async ensureReadyForCapture(xx) {
              var Hx;
              await (null === (Hx = ux.current) || void 0 === Hx ? void 0 : Hx.untilDrawn(xx))
            },
            getDevTools() {
              var xx;
              return null !== (xx = ux.current) && void 0 !== xx && xx.isReady() ? ux.current.dev : null
            },
            setNametagShown(xx) {
              var Hx, Ox;
              px.current = xx, null === (Hx = ux.current) || void 0 === Hx || Hx.setNametag(xx && null !== (Ox = ex.current) && void 0 !== Ox ? Ox : null)
            }
          }
        }), [Ax, Nx, Rx]), (0, rx.useEffect)((() => {
          const xx = tx.b.register(jx);
          let Hx = !0;
          const Ox = xx => {
            const Ox = ux.current,
              rx = Jx.h.openCharacter(zx.current, Nx);
            if (ux.current = rx, Dx = rx, Ox) {
              Ox.close();
              const {
                width: xx,
                height: Hx
              } = Fx.current;
              xx > 0 && Hx > 0 && rx.resize(xx, Hx)
            }
            Gx.current = {}, Mx(!1), rx.ready.then((() => {
              if (Hx && ux.current === rx)
                if (Mx(!0), xx) {
                  rx.resetCamera();
                  for (const xx of hx.x) {
                    var Ox;
                    rx.setCosmetic(xx, null !== (Ox = dx.current[xx]) && void 0 !== Ox ? Ox : (0, cx.d)(xx))
                  }
                } else Qx.current()
            })).catch((xx => {
              var Ox;
              (console.error("Failed to set up the character preview", xx), Hx && ux.current === rx) && (null === (Ox = sx.current) || void 0 === Ox || Ox.call(sx))
            }))
          };
          Ox(!1);
          const rx = {
            reopen: () => {
              Ox(!0)
            }
          };
          return ox.push(rx), () => {
            Hx = !1, xx();
            const Ox = ux.current;
            Dx === Ox && (Ox.resetCamera(), Dx = null), Ox.close(), ux.current = null;
            const Kx = ox.indexOf(rx);
            if (ox.splice(Kx, 1), Kx === ox.length && Kx > 0) {
              const xx = ox[Kx - 1];
              queueMicrotask((() => {
                ox.at(-1) === xx && null === Dx && Jx.h.sharesCharacter() && xx.reopen()
              }))
            }
          }
        }), []), (0, rx.useEffect)((() => {
          Wx <= 0 || Yx <= 0 || ux.current.resize(Wx, Yx)
        }), [Wx, Yx]), (0, rx.useEffect)((() => {
          if (!bx) return;
          const xx = Gx.current;
          for (const Hx of hx.x) {
            const Ox = null === Ax || void 0 === Ax ? void 0 : Ax[Hx],
              rx = xx[Hx];
            Ox && Ox !== rx ? ux.current.setCosmetic(Hx, Ox) : !Ox && rx && dx.current[Hx] && ux.current.setCosmetic(Hx, dx.current[Hx])
          }
          Gx.current = {
            ...Ax
          }, Ex.current = !0, Rx()
        }), [Ax, bx, Rx]), (0, rx.useEffect)((() => {
          bx && ux.current.playEmote(null !== fx && void 0 !== fx ? fx : null)
        }), [fx, Tx, bx]), (0, rx.useEffect)((() => {
          bx && px.current && ux.current.setNametag(null !== Px && void 0 !== Px ? Px : null)
        }), [Px, bx]), (0, rx.useEffect)((() => {
          if (!bx || null === ax) return;
          const xx = ux.current,
            {
              pitch: Hx,
              radius: Ox
            } = Jx.b[Nx];
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return xx.setOrbit({
            yaw: ax + ix,
            pitch: Hx,
            radius: Ox
          }), () => {
            Dx === xx && xx.resetCamera()
          };
          const rx = performance.now();
          let Kx = 0;
          const hx = cx => {
            ux.current === xx && (xx.setOrbit({
              yaw: ax + (cx - rx) / 6e3 * 2 * Math.PI,
              pitch: Hx,
              radius: Ox
            }), Kx = requestAnimationFrame(hx))
          };
          return Kx = requestAnimationFrame(hx), () => {
            cancelAnimationFrame(Kx), Dx === xx && xx.resetCamera()
          }
        }), [bx, ax]), (0, Sx.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: zx
        })
      })))
  },
  38744: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(2318),
      Kx = Ox(1824);
    const hx = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(xx, Hx) {
        xx !== this.userContext && this.sendHeld(), this.userContext = xx;
        for (const [rx, Kx] of Hx) this.pending.set(rx, Kx);
        if (null !== this.timer) return;
        const Ox = this.lastSentAt + 1100 - Date.now();
        Ox <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), Ox), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(xx) {
        const Hx = Array.from(this.pending, (xx => {
          let [Hx, Ox] = xx;
          return {
            sH: Hx,
            nH: Ox
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Kx.b.updateCosmetics(xx, Hx).catch((xx => {
          console.error("Failed to update cosmetics", xx)
        }))
      }
    };

    function cx(xx, Hx) {
      for (const [Ox, rx] of Hx) xx.setPlayerCosmetics(Ox, rx);
      if (null === rx.gameBridge.latest("connectedGame").websocketUrl) hx.save(xx, Hx);
      else
        for (const [Ox, Kx] of Hx) rx.gameBridge.send("updateMyCosmetic", {
          sH: Ox,
          nH: Kx
        })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);