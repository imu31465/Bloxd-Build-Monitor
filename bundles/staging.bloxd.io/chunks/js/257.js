export const id = 257;
export const ids = [257, 652];
export const modules = {
  56532: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      CharacterCustomisationUI: () => zp
    });
    var Zx = gx(74),
      Px = gx(3618),
      Ux = gx(5566),
      bx = gx(5539),
      Fx = gx(1369),
      fx = gx(1376),
      zx = gx(1352),
      kx = gx.n(zx),
      sx = gx(792),
      ax = gx(734),
      wx = gx(730),
      Nx = gx(1429),
      lx = gx(2935),
      Ix = gx(1887),
      cx = gx(4117),
      vx = gx(4121),
      dx = gx(2942),
      Yx = gx(4415),
      qx = gx(2473),
      hx = gx(1770),
      nx = gx(2861),
      ox = gx(3795),
      Lx = gx(24),
      Tx = gx(4197),
      Cx = gx(1834),
      Hx = gx(1994);
    class Bx {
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
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return xx.map(((xx, gx) => {
          var Zx, Px;
          return null !== (Zx = null !== (Px = this.slots.get(gx)) && void 0 !== Px ? Px : px.get(gx)) && void 0 !== Zx ? Zx : xx
        }))
      }
    }
    class ex extends Tx.d {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Bx;
        super("saved outfits", (async px => {
          const gx = xx.isFor(px.whamm),
            Zx = new Map(xx.slots),
            Px = await Cx.e.getSavedOutfits(px);
          return gx ? xx.overlay(Px, Zx) : Px
        })), this.unsaved = xx, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(xx, px) {
        var gx, Zx;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(xx)) || this.unsaved.before.set(xx, null !== (gx = null === (Zx = this.getState().data) || void 0 === Zx ? void 0 : Zx[xx]) && void 0 !== gx ? gx : {});
        this.unsaved.slots.set(xx, px), this.update((gx => gx.map(((gx, Zx) => Zx === xx ? px : gx)))), this.sending || this.sendUnsaved()
      }
      clear(xx) {
        this.save(xx, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let xx = !1;
        for (; this.unsaved.slots.size > 0;) {
          const gx = new Map(this.unsaved.slots);
          let Zx = this.getState().accountId;
          try {
            const xx = await fx.userContextManager.getCurrentUserContext();
            if (Zx = xx.whamm, this.unsaved.moveTo(xx.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: px,
              data: Px
            } = this.getState();
            let Ux = Px;
            px === xx.whamm && null !== Ux || (Ux = this.unsaved.overlay(await Cx.e.getSavedOutfits(xx)), this.refresh()), await Cx.e.setSavedOutfits(xx, Ux), this.unsaved.isFor(xx.whamm) && Ux.forEach(((xx, px) => {
              const Zx = this.unsaved.slots.get(px);
              void 0 === Zx || Zx === gx.get(px) ? this.unsaved.before.delete(px) : this.unsaved.before.set(px, xx)
            }))
          } catch (px) {
            if (console.error("Failed to save outfits", px), this.getState().accountId === Zx && [...this.unsaved.slots].every((xx => {
                let [px, Zx] = xx;
                return gx.get(px) === Zx
              }))) {
              const px = [...gx.values()].every(vx.h);
              Hx.f.showMessage({
                translationKey: px ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Zx = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((xx => xx.map(((xx, px) => {
                var gx;
                return null !== (gx = Zx.get(px)) && void 0 !== gx ? gx : xx
              })))), xx = !0
            }
          }
          for (const [xx, px] of gx) this.unsaved.slots.get(xx) === px && this.unsaved.slots.delete(xx)
        }
        this.sending = !1, xx && this.refresh()
      }
    }
    const Xx = new ex;
    var yx = gx(56534),
      Dx = gx(1883),
      Jx = gx(2931),
      Qx = gx(4328),
      Kx = gx(4378),
      Wx = gx(2866),
      tx = gx(1693);
    gx(37019), gx(37004), gx(4421);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    gx(4602);
    var Ox = gx(2502),
      Vx = gx(4451),
      Mx = gx(4459),
      Gx = gx(1662),
      Sx = gx(3831),
      ux = gx(1648),
      ix = gx(1526);

    function rx(xx) {
      let {
        wornOutfit: px,
        onApply: gx,
        onOverwrite: Px,
        onDelete: Ux
      } = xx;
      const {
        t: bx
      } = (0, Nx.D)(), {
        accountId: fx,
        data: zx
      } = (0, Tx.g)(Xx, !1), {
        userContext: sx
      } = (0, Fx.c)();

      function ax(xx) {
        var gx;
        return (0, vx.b)(null !== (gx = Xx.getState().data) && void 0 !== gx ? gx : [], px, xx) ? (Hx.f.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (Xx.save(xx, px), !0)
      }
      return (0, Zx.useEffect)((() => {
        Xx.ensureLoaded()
      }), []), null === zx || fx !== sx.whamm ? null : (0, ix.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, ix.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, ix.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: bx("homePage:myOutfits")
          })
        }), (0, ix.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: zx.map(((xx, Zx) => {
            const Fx = (0, vx.h)(xx);
            return (0, ix.jsxs)("div", {
              className: kx()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Fx
              }),
              children: [(0, ix.jsxs)("div", {
                ...(0, hx.$)(),
                role: Fx ? "button" : "link",
                "data-pad-focusable": !0,
                className: kx()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Fx,
                  CharacterPresetCardActive: !Fx && (0, vx.c)(xx, px)
                }),
                onClick: () => {
                  Fx ? ax(Zx) : gx(xx)
                },
                children: [Fx && (0, ix.jsxs)(ix.Fragment, {
                  children: [(0, ix.jsx)(tx.b, {
                    name: "plus"
                  }), bx("homePage:saveOutfit")]
                }), !Fx && (0, ix.jsxs)(ix.Fragment, {
                  children: [(0, ix.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, ix.jsx)(Sx.c, {
                      cosmetics: xx
                    })
                  }), (0, ix.jsx)(hx.S, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, vx.c)(px, xx) || ax(Zx) && Px(Zx, xx)
                    },
                    children: bx("general:save")
                  })]
                })]
              }), !Fx && (0, ix.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": bx("general:delete"),
                title: bx("general:delete"),
                onClick: () => {
                  !async function(xx, px) {
                    const gx = await ux.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: Zx,
                        data: Px
                      } = Xx.getState();
                    !0 === gx && Zx === fx && null !== Px && (0, vx.e)(Px[xx], px) && (Xx.clear(xx), Ux(xx))
                  }(Zx, xx)
                },
                children: (0, ix.jsx)(tx.b, {
                  name: "trash-can"
                })
              })]
            }, Zx)
          }))
        })]
      })
    }
    var mx = gx(488),
      Ex = gx(1656);

    function jx() {
      (0, nx.p)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function Rx(xx) {
      let {
        RP: px,
        AP: gx,
        missingRanks: Zx,
        playerRanks: Px,
        canBuy: Ux,
        closePopup: bx
      } = xx;
      const {
        t: Fx
      } = (0, Nx.D)(), fx = (0, ox.u)(Date.now()), zx = wx.m.find((xx => Px.includes(xx.rank))), kx = Fx((void 0 === zx ? fx : (0, ox.n)(zx.id)).nameKey), {
        title: sx,
        subtitle: lx,
        textOpts: Ix,
        soldRankUnlocks: cx
      } = function(xx, px, gx, Zx) {
        const Px = xx.find((xx => !(0, wx.g)(wx.m, xx)));
        if (void 0 === Px) return {
          title: gx.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Px) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Zx
            }
          },
          soldRankUnlocks: !1
        };
        const Ux = {
          rank: ax.k[Px].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: px.some(ax.u) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Ux,
            subtitle: {
              ...Ux,
              tierRank: Zx
            }
          },
          soldRankUnlocks: !1
        }
      }(Zx, Px, fx, kx), vx = Ux && cx;
      return (0, ix.jsx)(Ex.h, {
        className: "RankLockedCosmeticPopup",
        title: sx,
        subtitle: lx,
        textOpts: Ix,
        confirm: vx ? {
          text: "general:getItNow",
          onClick: () => {
            bx(), jx()
          }
        } : {
          text: "general:ok",
          onClick: bx
        },
        cancel: vx ? {
          text: "general:cancel",
          onClick: bx
        } : void 0,
        children: (0, ix.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, ix.jsx)(Mx.c, {
            RP: px,
            AP: gx
          })
        })
      })
    }
    var Ax = gx(37055),
      xp = gx(4096),
      pp = gx(3673);
    const gp = {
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

    function Zp(xx) {
      let {
        gets: px
      } = xx;
      const {
        t: gx
      } = (0, Nx.D)();
      return (0, ix.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: px.map((xx => {
          let {
            kind: px,
            pack: Zx
          } = xx;
          return (0, ix.jsxs)(hx.p, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, Qx.j)(Zx, "triedOnGet")
            },
            children: [(0, ix.jsx)(tx.b, {
              name: "store"
            }), "characters" === px ? gx("homePage:getPack", {
              name: (0, pp.g)(Zx)
            }) : gx(gp[px])]
          }, px + Zx)
        }))
      })
    }
    var Pp = gx(4098);

    function Up(xx) {
      let {
        locked: px,
        children: gx
      } = xx;
      return px ? (0, ix.jsx)(bp, {
        children: gx
      }) : gx
    }

    function bp(xx) {
      var px;
      let {
        children: gx
      } = xx;
      const {
        t: Zx
      } = (0, Nx.D)(), {
        userContext: Px
      } = (0, Fx.c)(), Ux = null !== (px = Px.dailyDrop) && void 0 !== px && px.hidden ? Zx("dailyDrop:lockedFromHidden") : Zx("dailyDrop:lockedFrom");
      return (0, ix.jsx)(Gx.h, {
        tooltipInner: (0, ix.jsx)(ix.Fragment, {
          children: Ux
        }),
        children: gx
      })
    }

    function Fp(xx) {
      let {
        pack: px,
        ownedPacks: gx,
        showStoreLink: Zx = !1,
        children: Px
      } = xx;
      const {
        t: Ux
      } = (0, Nx.D)(), bx = Dx.c[px].purchasable && !gx.includes(px) && Dx.n.includes(px), Fx = Qx.l[px];
      return (0, ix.jsxs)("div", {
        className: kx()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: bx
        }),
        children: [Fx && (0, ix.jsx)(Fx, {}), (0, ix.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, ix.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, pp.g)(px)
          }), (bx || Zx) && (0, ix.jsxs)(hx.D, {
            onClick: () => {
              bx ? (0, Qx.j)(px) : (0, nx.p)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, ix.jsx)(tx.b, {
              name: "store"
            }), " ", Ux("general:viewInShop")]
          })]
        }), bx && "bee" === px && (0, ix.jsx)(Qx.e, {}), Px]
      })
    }

    function fp(xx) {
      let {
        equippedEmoteIds: px,
        ownedPacks: gx,
        canBuy: Zx,
        onUpdateLoadout: Px,
        onEmoteSelected: Ux,
        onEquipPreviewSkin: bx
      } = xx;
      const {
        t: Fx
      } = (0, Nx.D)(), fx = new Set(px), zx = new Map, ax = Object.keys(lx.i.emote).sort(((xx, px) => {
        var gx, Zx, Px, Ux;
        return (null !== (gx = null === (Zx = (0, lx.l)("emote", xx)) || void 0 === Zx ? void 0 : Zx.clientIdx) && void 0 !== gx ? gx : 0) - (null !== (Px = null === (Ux = (0, lx.l)("emote", px)) || void 0 === Ux ? void 0 : Ux.clientIdx) && void 0 !== Px ? Px : 0)
      })).filter((xx => {
        const px = (0, lx.n)("emote", xx),
          Px = (0, Jx.z)("emote", xx, gx);
        return !(px.purchasable && !Px && !Zx) && (px.clientSelectable || Px)
      }));
      for (const kx of ax) {
        const xx = (0, lx.l)("emote", kx).cosmeticPack;
        zx.has(xx) || zx.set(xx, []), zx.get(xx).push(kx)
      }
      const wx = Array.from(zx.keys());
      return (0, ix.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, ix.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, ix.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Fx("emotes:equippedCount", {
              count: px.length,
              max: sx.i
            })
          }), (0, ix.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Fx("emotes:loadoutHint")
          })]
        }), wx.map((xx => {
          const Zx = zx.get(xx);
          return (0, ix.jsx)(Fp, {
            pack: xx,
            ownedPacks: gx,
            children: (0, ix.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: Zx.map((xx => {
                var Zx;
                const bx = px.indexOf(xx),
                  zx = -1 !== bx,
                  ax = px.length >= sx.i,
                  wx = (0, xp.s)("emote", xx, gx),
                  Nx = wx || !zx && ax,
                  lx = (0, dx.h)(xx);
                return (0, ix.jsxs)("div", {
                  className: kx()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: zx
                  }),
                  onClick: () => {
                    Ux(xx)
                  },
                  children: [(0, ix.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, ix.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,Vx.e)("emote",xx)})`
                      },
                      "aria-hidden": !0
                    }), (0, ix.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (Zx = null === lx || void 0 === lx ? void 0 : lx.displayName) && void 0 !== Zx ? Zx : xx
                    })]
                  }), (0, ix.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [zx && (0, ix.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: bx + 1
                    }), wx && (0, ix.jsx)(tx.b, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, ix.jsx)(Gx.h, {
                      tooltipInner: (0, ix.jsx)(ix.Fragment, {
                        children: Fx(zx ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, ix.jsx)("div", {
                        className: kx()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: Nx,
                          EmoteCustomPartToggleEquipped: zx
                        }),
                        onClick: gx => {
                          gx.stopPropagation(), Nx || function(xx) {
                            fx.has(xx) ? Px(px.filter((px => px !== xx))) : px.length >= sx.i || Px([...px, xx])
                          }(xx)
                        },
                        children: (0, ix.jsx)(tx.b, {
                          name: zx ? "minus" : "plus",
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
    const zp = (0, Zx.memo)((function(xx) {
      var px, gx;
      let {
        selectedTab: zx
      } = xx;
      const dx = "characters" === zx ? "skin" : zx,
        {
          t: nx
        } = (0, Nx.D)(),
        {
          userContext: Tx,
          isUserContextUpdating: Cx
        } = (0, Fx.c)(),
        Hx = (0, Px.b)(),
        {
          gameState: Bx
        } = (0, Lx.p)(["gameState"]),
        [ex, Qx] = (0, Zx.useState)({}),
        Vx = (0, Zx.useRef)(ex);
      Vx.current = ex;
      const [Gx, Ex] = (0, Zx.useState)({}), [pp, gp] = (0, Zx.useState)(null), {
        previewEmote: bp,
        triggerEmote: zp
      } = (0, Yx.c)(), kp = (0, Zx.useRef)(sx.n.reduce(((xx, px) => (xx[px] = (0, cx.e)(px), xx)), {})), sp = (0, Zx.useRef)(!1), ap = (0, Zx.useRef)(null), [wp, Np] = (0, Zx.useState)(!1), lp = (0, Zx.useRef)(bp);
      lp.current = bp;
      const Ip = (0, Zx.useRef)(null),
        cp = (0, Zx.useRef)(null);

      function vp() {
        null !== Ip.current && (clearTimeout(Ip.current), Ip.current = null);
        const xx = cp.current;
        null !== xx && (cp.current = null, (0, Ax.c)(Tx, [
          ["emote", xx]
        ]))
      }

      function dp(xx, px, gx) {
        var Zx, Px, Ux;
        kp.current = {
          ...kp.current,
          [xx]: px
        }, Hx(), gx && ((0, Ax.c)(Tx, [
          [xx, px]
        ]), gp(null));
        const bx = (0, lx.l)(xx, px);
        if (null !== bx && void 0 !== bx && bx.colourGroup && null !== (Zx = Dx.c[bx.cosmeticPack].colourGroups) && void 0 !== Zx && null !== (Px = Zx[bx.colourGroup]) && void 0 !== Px && Px.showSwatchSelector) {
          const gx = (0, lx.k)(px);
          gx && Ex((px => ({
            ...px,
            [`${bx.cosmeticPack}_${xx}_${bx.colourGroup}`]: parseInt(gx[1])
          })))
        }
        null !== (Ux = ap.current) && void 0 !== Ux && Ux.isReady() && ap.current.updateCosmetic(xx, px)
      }

      function Yp(xx) {
        Qx((px => {
          const gx = {
            ...px
          };
          return delete gx[xx], gx
        }))
      }

      function qp(xx, px) {
        let {
          undoable: gx
        } = px;
        Object.keys(ex).length > 0 && Qx({});
        const Zx = (0, xp.i)(xx, kp.current, hp, op);
        if (gx) {
          if (Zx.length > 0) {
            const px = kp.current;
            gp({
              kind: "worn",
              outfit: void 0 === xx.walk ? (0, vx.j)(px) : {
                ...(0, vx.j)(px),
                walk: px.walk
              }
            })
          }
        } else gp(null);
        for (const [Px, Ux] of Zx) dp(Px, Ux, !1);
        Zx.length > 0 && (0, Ax.c)(Tx, Zx)
      }(0, qx.e)("cosmeticsUpdated", (xx => {
        let px = !1;
        for (const {
            local: gx,
            RP: Zx,
            AP: Px
          }
          of xx) {
          if (!gx) return;
          px = !0, sp.current || dp(Zx, Px, !1), Hx()
        }
        px && (sp.current = !0)
      })), (0, Zx.useEffect)((() => {
        if (!Cx) {
          for (const [xx, px] of Object.entries(Tx.getPlayerCosmetics())) dp(xx, px, !1);
          Hx()
        }
      }), [Cx]), (0, Zx.useEffect)((() => () => {
        vp()
      }), []);
      const hp = Tx.getOwnedCosmeticPacks(),
        np = (0, Pp.c)(Tx.dailyDrop, hp),
        op = (xx, px) => (0, Pp.d)(np, xx, px),
        Lp = (0, Ox.usePurchasesAllowed)(),
        Tp = Tx.getPlayerRanks(),
        Cp = Tx === fx.NULL_USER_CONTEXT ? "" : Tx.getPlayerName(),
        Hp = null !== (px = null !== (gx = ex.nameColour) && void 0 !== gx ? gx : Tx.getPlayerCosmetics().nameColour) && void 0 !== px ? px : ax.e,
        Bp = (0, Zx.useMemo)((() => ({
          name: Cp,
          ranks: Tp,
          nameColour: Hp
        })), [Cp, Tp, Hp]),
        ep = Object.keys(lx.i[dx]).filter((xx => {
          const px = (0, lx.n)(dx, xx),
            gx = (0, Jx.z)(dx, xx, hp);
          return !(px.purchasable && !gx && !Lp) && (px.clientSelectable || gx)
        })).sort(((xx, px) => {
          var gx, Zx, Px, Ux;
          return (null !== (gx = null === (Zx = (0, lx.l)(dx, xx)) || void 0 === Zx ? void 0 : Zx.clientIdx) && void 0 !== gx ? gx : 0) - (null !== (Px = null === (Ux = (0, lx.l)(dx, px)) || void 0 === Ux ? void 0 : Ux.clientIdx) && void 0 !== Px ? Px : 0)
        })),
        Xp = new Map;
      for (const Zx of ep) {
        var yp;
        const xx = null === (yp = (0, lx.l)(dx, Zx)) || void 0 === yp ? void 0 : yp.cosmeticPack;
        Xp.has(xx) || Xp.set(xx, []), Xp.get(xx).push(Zx)
      }
      const Dp = function(xx, px) {
          const gx = new Set,
            Zx = new Set;
          for (const [Px, Ux] of Object.entries(lx.i[xx])) {
            if (void 0 === Ux.colourGroup) continue;
            const bx = `${Ux.cosmeticPack}_${Ux.colourGroup}`;
            ((0, xp.s)(xx, Px, px) ? Zx : gx).add(bx)
          }
          return new Set([...gx].filter((xx => Zx.has(xx))))
        }(dx, hp),
        Jp = new Map;
      for (const [Zx, Px] of Xp) {
        const xx = [],
          px = new Map;
        for (const Zx of Px) {
          var Qp, Kp;
          const gx = null !== (Qp = null === (Kp = (0, lx.l)(dx, Zx)) || void 0 === Kp ? void 0 : Kp.colourGroup) && void 0 !== Qp ? Qp : null;
          px.has(gx) || (px.set(gx, []), xx.push(gx)), px.get(gx).push(Zx)
        }
        const gx = xx.map((xx => {
          var gx;
          const Px = px.get(xx),
            Ux = xx ? null === (gx = Dx.c[Zx].colourGroups) || void 0 === gx ? void 0 : gx[xx] : void 0,
            bx = !0 === (null === Ux || void 0 === Ux ? void 0 : Ux.showSwatchSelector) && !Dp.has(`${Zx}_${xx}`);
          if (bx && Ux) {
            var Fx;
            const px = null !== (Fx = Gx[`${Zx}_${dx}_${xx}`]) && void 0 !== Fx ? Fx : (0, Dx.i)(Ux.colours);
            return {
              groupName: xx,
              showSwatch: bx,
              cosmetics: Px.filter((xx => {
                const gx = (0, lx.k)(xx);
                return !gx || px.toString() === gx[1].toString()
              }))
            }
          }
          return {
            groupName: xx,
            cosmetics: Px,
            showSwatch: bx
          }
        }));
        Jp.set(Zx, gx)
      }
      const Wp = Array.from(Xp.keys()),
        tp = new Map;
      for (const [Zx, Px] of Object.entries(Ix.d)) {
        const xx = Dx.c[Px.cosmeticPack],
          px = (0, Jx.x)(Px.cosmetics, hp) || (0, xp.z)(Px.cosmetics, hp),
          gx = void 0 !== (0, xp.c)(Zx);
        (xx.clientSelectable || gx || px) && ((!xx.purchasable && !gx || px || Lp) && (tp.has(Px.cosmeticPack) || tp.set(Px.cosmeticPack, []), tp.get(Px.cosmeticPack).push([Zx, Px])))
      }
      const Op = Array.from(tp.keys()),
        Vp = Lp ? (0, xp.p)(zx, ex, hp) : [],
        [Mp, Gp] = (0, Zx.useState)(!1);

      function Sp(xx, px) {
        const gx = px === kp.current[xx],
          Zx = ex[xx] === px,
          Px = (0, xp.s)(xx, px, hp),
          Ux = !Px && (0, Pp.d)(np, xx, px),
          bx = Px || Ux,
          Fx = bx || gx ? [] : function(xx, px, gx) {
            if ("cape" === xx) {
              const {
                needsSuperRankPerks: xx,
                rank: Zx
              } = ax.j[px];
              return [...xx && !(0, wx.c)(gx) ? [wx.o.rank] : [], ...void 0 === Zx || gx.includes(Zx) ? [] : [Zx]]
            }
            return "nameColour" !== xx || (0, mx.ee)(gx, px) ? [] : [wx.o.rank]
          }(xx, px, Tp),
          fx = 0 === Fx.length;
        return (0, ix.jsx)(Up, {
          locked: Ux,
          children: (0, ix.jsxs)("div", {
            "data-pad-focusable": !0,
            className: kx()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: gx && !Zx,
              TryingOnCharCustomPartWrapper: Zx,
              DisabledCharCustomPartWrapper: !fx,
              CharCustomPartWrapperProfileEffect: "profileEffect" === xx
            }),
            onClick: () => {
              if (!fx) return gx = {
                RP: xx,
                AP: px,
                missingRanks: Fx,
                playerRanks: Tp,
                canBuy: Lp
              }, void ux.NotificationProvider.showCustomPopup({
                body: xx => (0, ix.jsx)(Rx, {
                  ...gx,
                  closePopup: xx
                }),
                disableExitButton: !0
              });
              var gx;
              if (bx) Qx((gx => {
                if (gx[xx] === px) {
                  const px = {
                    ...gx
                  };
                  return delete px[xx], px
                }
                return {
                  ...gx,
                  [xx]: px
                }
              }));
              else {
                var Zx;
                if (ex[xx] && Yp(xx), px === kp.current[xx]) return;
                (wp || null !== (Zx = ap.current) && void 0 !== Zx && Zx.isReady()) && dp(xx, px, !0)
              }
            },
            children: ["profileEffect" === xx ? (0, ix.jsx)(Kx.b, {
              profileEffect: px,
              name: Tx.getPlayerName(),
              cosmetics: Tx.getPlayerCosmetics()
            }) : (0, ix.jsx)(Mx.c, {
              RP: xx,
              AP: px
            }), bx && (0, ix.jsx)(tx.b, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, px)
      }
      return !Mp && (Vp.length > 0 || null !== pp) && Gp(!0), (0, ix.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === dx || "nameColour" === dx) && !(0, wx.c)(Tp) && (0, ix.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, ix.jsx)(ox.h, {}), nx((0, ox.u)(Date.now()).unlockWithKey), Lp && (0, ix.jsx)(hx.p, {
            onClick: () => {
              jx()
            },
            children: nx("general:getItNow")
          })]
        }), (0, ix.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === zx && (0, ix.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, ix.jsx)(rx, {
              wornOutfit: (0, vx.j)(kp.current),
              onApply: xx => {
                qp(xx, {
                  undoable: !0
                })
              },
              onOverwrite: (xx, px) => {
                gp({
                  kind: "slot",
                  slot: xx,
                  outfit: px
                })
              },
              onDelete: xx => {
                gp((px => "slot" === (null === px || void 0 === px ? void 0 : px.kind) && px.slot === xx ? null : px))
              }
            }), Op.map((xx => {
              const px = tp.get(xx);
              return (0, ix.jsxs)(Fp, {
                pack: xx,
                ownedPacks: hp,
                showStoreLink: !Dx.m.includes(xx) && px.some((xx => {
                  let [px, {
                    cosmetics: gx
                  }] = xx;
                  const Zx = (0, xp.c)(px);
                  return (0, xp.w)(gx, hp) && void 0 !== Zx && (0, xp.x)(Zx, hp)
                })),
                children: [(0, ix.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: px.map((xx => {
                    let [px, gx] = xx;
                    const {
                      cosmetics: Zx
                    } = gx, Px = (0, Ix.h)(gx), Ux = (0, xp.w)(Zx, hp), bx = !Ux && function(xx, px) {
                      return Object.entries(px).some((px => {
                        let [gx, Zx] = px;
                        return (0, Pp.d)(xx, gx, Zx)
                      }))
                    }(np, Zx), Fx = Ux || bx, fx = (0, vx.c)(Px, ex), zx = !fx && (0, vx.c)(Zx, kp.current);
                    return (0, ix.jsx)(Up, {
                      locked: bx,
                      children: (0, ix.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: kx()("CharacterPresetCard", {
                          CharacterPresetCardActive: zx,
                          CharacterPresetCardTryingOn: fx
                        }),
                        onClick: () => {
                          Fx && !(0, xp.z)(Zx, hp) ? function(xx) {
                            (0, vx.c)(xx, ex) ? Qx({}): Qx({
                              ...xx
                            })
                          }(Px) : qp(Px, {
                            undoable: !0
                          })
                        },
                        children: [(0, ix.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,Wx.h)(px)})`
                          }
                        }), Fx && (0, ix.jsx)(tx.b, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, px)
                  }))
                }), px.map((xx => {
                  let [px, {
                    cosmetics: gx
                  }] = xx;
                  return (0, xp.z)(gx, hp) && (0, ix.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, xp.b)(gx).map((xx => {
                      let [px, gx] = xx;
                      return Sp(px, gx)
                    }))
                  }, px)
                }))]
              }, xx)
            }))]
          }), "emote" === zx && (0, ix.jsx)(fp, {
            equippedEmoteIds: (0, xp.m)(kp.current.emote, hp, op),
            ownedPacks: hp,
            canBuy: Lp,
            onUpdateLoadout: xx => {
              const px = (0, cx.m)(xx);
              var gx;
              kp.current = {
                ...kp.current,
                emote: px
              }, Tx.setPlayerCosmetics("emote", px), Hx(), gx = px, cp.current = gx, null !== Ip.current && clearTimeout(Ip.current), Ip.current = setTimeout(vp, 350)
            },
            onEmoteSelected: zp,
            onEquipPreviewSkin: () => {
              ! function(xx, px) {
                for (const gx of sx.n)(0, Ix.i)(gx) && xx(gx, "skin" === gx ? "skin_preview" : `${gx}_none`, !1);
                px()
              }(dp, Hx)
            }
          }), "characters" !== zx && "emote" !== zx && (0, ix.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, Wp.map((xx => {
              const px = Jp.get(xx);
              return (0, ix.jsx)(Fp, {
                pack: xx,
                ownedPacks: hp,
                children: px.map((px => {
                  var gx;
                  let {
                    groupName: Zx,
                    cosmetics: Px,
                    showSwatch: Ux
                  } = px;
                  const bx = Zx ? null === (gx = Dx.c[xx].colourGroups) || void 0 === gx ? void 0 : gx[Zx] : void 0,
                    Fx = `${xx}_${dx}_${Zx}`;
                  return (0, ix.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [Ux && bx && (0, ix.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...bx.colours.map(((xx, px) => ({
                        color: xx,
                        index: px
                      })))].sort(((xx, px) => xx.color.order - px.color.order)).map((px => {
                        var gx;
                        let {
                          color: Px,
                          index: Ux
                        } = px;
                        return (0, ix.jsx)("div", {
                          className: kx()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (gx = Gx[Fx]) && void 0 !== gx ? gx : (0, Dx.i)(bx.colours)) === Ux
                          }),
                          style: {
                            backgroundColor: `rgb(${Px.rbg.join(",")})`
                          },
                          onClick: () => {
                            var px;
                            Ex((xx => ({
                              ...xx,
                              [Fx]: Ux
                            })));
                            const gx = ex[dx],
                              Px = gx ? (0, lx.l)(dx, gx) : null,
                              bx = (null === Px || void 0 === Px ? void 0 : Px.cosmeticPack) === xx,
                              fx = bx ? gx : kp.current[dx],
                              zx = bx ? Px : (0, lx.l)(dx, fx);
                            if ((null === zx || void 0 === zx ? void 0 : zx.cosmeticPack) !== xx) return;
                            if ((null !== (px = null === zx || void 0 === zx ? void 0 : zx.colourGroup) && void 0 !== px ? px : null) !== Zx) return;
                            const kx = (0, lx.k)(fx);
                            if (kx) {
                              const xx = `${dx}_${kx[0]}_${Ux}`;
                              (0, xp.s)(dx, xx, hp) || (0, Pp.d)(np, dx, xx) ? Qx((px => ({
                                ...px,
                                [dx]: xx
                              }))): (bx && Yp(dx), dp(dx, xx, !0))
                            }
                          }
                        }, Px.rbg.join())
                      }))
                    }), Px.map((xx => Sp(dx, xx)))]
                  }, null !== Zx && void 0 !== Zx ? Zx : "ungrouped")
                }))
              }, xx)
            }))]
          }), (0, ix.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [wp ? (0, ix.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, ix.jsx)(Sx.c, {
                cosmetics: {
                  ...kp.current,
                  ...ex
                }
              })
            }) : (0, ix.jsx)(yx.CharacterPreview, {
              ref: ap,
              forcedCosmetics: ex,
              dk: bp.id,
              emotePlaySeq: bp.seq,
              nametag: Bp,
              onReady: () => {
                for (const xx of sx.n) dp(xx, kp.current[xx], !1)
              },
              onDrawn: xx => {
                var px, gx;
                const Zx = null === (px = ap.current) || void 0 === px || null === (gx = px.getDevTools()) || void 0 === gx ? void 0 : gx.canvas(),
                  Px = (xx, px) => 0 === Object.keys(Vx.current).length && JSON.stringify(Tx.getPlayerCosmetics()) === xx && lp.current.seq === px.seq && null === lp.current.id,
                  Fx = JSON.stringify(Tx.getPlayerCosmetics()),
                  fx = lp.current;
                if (!Ux.o || !xx || void 0 === Zx || !Px(Fx, fx)) return;
                const zx = (0, bx.c)(Tx),
                  kx = ap.current.hideNametag();
                (0, bx.b)(Zx, zx, (() => Px(Fx, fx))).catch((xx => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", xx)
                })).finally(kx)
              },
              onSetupFailed: () => {
                Np(!0)
              }
            }), Mp && (0, ix.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [Vp.length > 0 && (0, ix.jsx)(Zp, {
                gets: Vp
              }), pp && (0, ix.jsxs)(hx.g, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === pp.kind ? qp(pp.outfit, {
                    undoable: !1
                  }) : (Xx.save(pp.slot, pp.outfit), gp(null))
                },
                children: [(0, ix.jsx)(tx.b, {
                  name: "rotate-left"
                }), nx("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  56534: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      CharacterPreview: () => cx
    });
    var Zx = gx(74),
      Px = gx(4833),
      Ux = gx(792),
      bx = gx(4117),
      Fx = gx(37019),
      fx = gx(37004),
      zx = gx(4811),
      kx = gx(4473),
      sx = gx(1551),
      ax = gx(1526);

    function wx(xx, px, gx) {
      let {
        framing: Zx,
        owner: Px
      } = gx;
      try {
        (0, sx.logClientErrorFromEveryPage)(px, {
          site: "characterPreview",
          step: xx,
          framing: Zx,
          owner: Px,
          client: fx.g.client()
        })
      } catch (Ux) {
        console.warn("Failed to log the character preview's failure", Ux)
      }
    }
    let Nx = null;
    const lx = [],
      Ix = .6 * Math.PI,
      cx = (0, Zx.memo)((0, Zx.forwardRef)((function(xx, px) {
        let {
          onReady: gx,
          onDrawn: sx,
          onSetupFailed: cx,
          owner: vx = "other",
          framing: dx = "player",
          forcedCosmetics: Yx,
          dk: qx,
          emotePlaySeq: hx,
          turntableFromYaw: nx = null,
          nametag: ox
        } = xx;
        const Lx = (0, Zx.useRef)(null),
          {
            width: Tx,
            height: Cx
          } = (0, Px.c)(Lx),
          Hx = (0, Zx.useRef)({
            width: Tx,
            height: Cx
          });
        Hx.current = {
          width: Tx,
          height: Cx
        };
        const Bx = (0, Zx.useRef)(null),
          ex = (0, Zx.useRef)({}),
          Xx = (0, Zx.useRef)({}),
          [yx, Dx] = (0, Zx.useState)(!1),
          Jx = (0, Zx.useRef)(gx);
        Jx.current = gx;
        const Qx = (0, Zx.useRef)(sx);
        Qx.current = sx;
        const Kx = (0, Zx.useRef)(cx);
        Kx.current = cx;
        const Wx = (0, Zx.useRef)(null),
          tx = (0, Zx.useRef)(!1),
          Ox = (0, Zx.useRef)(ox);
        Ox.current = ox;
        const Vx = (0, Zx.useRef)(0),
          Mx = (0, Zx.useRef)(!1),
          Gx = (0, Zx.useRef)({
            framing: dx,
            owner: vx
          }),
          Sx = (0, Zx.useCallback)((() => {
            const xx = Bx.current;
            if (!xx || !Qx.current || tx.current || !Mx.current) return;
            const px = {};
            Wx.current = px, queueMicrotask((() => {
              if (Wx.current !== px) return;
              const gx = Promise.all(Ux.n.map((px => xx.untilDrawn(px)))).then((() => !0), (px => (console.error("Failed to draw the character preview", px), Bx.current === xx && xx.isReady() && wx("draw", px, Gx.current), !1))),
                Zx = new Promise((xx => {
                  setTimeout((() => {
                    xx(!1)
                  }), 1e4)
                }));
              Promise.race([gx, Zx]).then((gx => {
                const Zx = Qx.current;
                Bx.current === xx && Wx.current === px && !tx.current && Zx && (tx.current = !0, Zx(gx))
              }))
            }))
          }), []);
        return (0, Zx.useImperativeHandle)(px, (() => {
          const xx = (xx, px) => {
            var gx;
            (ex.current[xx] = px, null !== Yx && void 0 !== Yx && Yx[xx]) || (null === (gx = Bx.current) || void 0 === gx || gx.setCosmetic(xx, px), Sx())
          };
          return {
            updateCosmetic: xx,
            setAllCosmetics(px) {
              for (const Zx of Ux.n) {
                var gx;
                xx(Zx, null !== (gx = px[Zx]) && void 0 !== gx ? gx : (0, bx.e)(Zx))
              }
            },
            isReady() {
              var xx, px;
              return null !== (xx = null === (px = Bx.current) || void 0 === px ? void 0 : px.isReady()) && void 0 !== xx && xx
            },
            resetCamera() {
              var xx;
              null === (xx = Bx.current) || void 0 === xx || xx.resetCamera()
            },
            setOrbit(xx) {
              var px;
              null === (px = Bx.current) || void 0 === px || px.setOrbit(xx)
            },
            turnCamera(xx) {
              var px;
              const gx = Fx.d[dx];
              null === (px = Bx.current) || void 0 === px || px.setOrbit({
                ...gx,
                yaw: gx.yaw + xx
              })
            },
            async ensureReadyForCapture(xx) {
              var px;
              await (null === (px = Bx.current) || void 0 === px ? void 0 : px.untilDrawn(xx))
            },
            getDevTools() {
              var xx;
              return null !== (xx = Bx.current) && void 0 !== xx && xx.isReady() ? Bx.current.dev : null
            },
            hideNametag() {
              var xx;
              return Vx.current++, null === (xx = Bx.current) || void 0 === xx || xx.setNametag(null), () => {
                var xx, px;
                (Vx.current--, 0 === Vx.current) && (null === (xx = Bx.current) || void 0 === xx || xx.setNametag(null !== (px = Ox.current) && void 0 !== px ? px : null))
              }
            }
          }
        }), [Yx, dx, Sx]), (0, Zx.useEffect)((() => {
          const xx = zx.e.register(vx);
          let px = !0;
          const gx = xx => {
            const gx = Bx.current,
              Zx = fx.g.openCharacter(Lx.current, dx);
            if (Bx.current = Zx, Nx = Zx, gx) {
              gx.close();
              const {
                width: xx,
                height: px
              } = Hx.current;
              xx > 0 && px > 0 && Zx.resize(xx, px)
            }
            Xx.current = {}, Dx(!1), Zx.ready.then((() => {
              if (px && Bx.current === Zx)
                if (Dx(!0), xx) {
                  Zx.resetCamera();
                  for (const xx of Ux.n) {
                    var gx;
                    Zx.setCosmetic(xx, null !== (gx = ex.current[xx]) && void 0 !== gx ? gx : (0, bx.e)(xx))
                  }
                } else Jx.current()
            })).catch((xx => {
              var gx;
              (console.error("Failed to set up the character preview", xx), px && Bx.current === Zx) && (wx("setup", xx, Gx.current), null === (gx = Kx.current) || void 0 === gx || gx.call(Kx))
            }))
          };
          gx(!1);
          const Zx = {
            reopen: () => {
              gx(!0)
            }
          };
          return lx.push(Zx), () => {
            px = !1, xx();
            const gx = Bx.current;
            Nx === gx && (gx.resetCamera(), Nx = null), gx.close(), Bx.current = null;
            const Px = lx.indexOf(Zx);
            if (lx.splice(Px, 1), Px === lx.length && Px > 0) {
              const xx = lx[Px - 1];
              queueMicrotask((() => {
                lx.at(-1) === xx && null === Nx && fx.g.sharesCharacter() && xx.reopen()
              }))
            }
          }
        }), []), (0, Zx.useEffect)((() => {
          Tx <= 0 || Cx <= 0 || Bx.current.resize(Tx, Cx)
        }), [Tx, Cx]), (0, Zx.useEffect)((() => {
          if (!yx) return;
          const xx = Xx.current;
          for (const px of Ux.n) {
            const gx = null === Yx || void 0 === Yx ? void 0 : Yx[px],
              Zx = xx[px];
            gx && gx !== Zx ? Bx.current.setCosmetic(px, gx) : !gx && Zx && ex.current[px] && Bx.current.setCosmetic(px, ex.current[px])
          }
          Xx.current = {
            ...Yx
          }, Mx.current = !0, Sx()
        }), [Yx, yx, Sx]), (0, Zx.useEffect)((() => {
          yx && Bx.current.playEmote(null !== qx && void 0 !== qx ? qx : null)
        }), [qx, hx, yx]), (0, Zx.useEffect)((() => {
          yx && 0 === Vx.current && Bx.current.setNametag(null !== ox && void 0 !== ox ? ox : null)
        }), [ox, yx]), (0, Zx.useEffect)((() => {
          if (!yx || null === nx) return;
          const xx = Bx.current,
            {
              pitch: px,
              radius: gx
            } = Fx.d[dx];
          if ((0, kx.e)()) return xx.setOrbit({
            yaw: nx + Ix,
            pitch: px,
            radius: gx
          }), () => {
            Nx === xx && xx.resetCamera()
          };
          const Zx = performance.now();
          let Px = 0;
          const Ux = bx => {
            Bx.current === xx && (xx.setOrbit({
              yaw: nx + (bx - Zx) / 6e3 * 2 * Math.PI,
              pitch: px,
              radius: gx
            }), Px = requestAnimationFrame(Ux))
          };
          return Px = requestAnimationFrame(Ux), () => {
            cancelAnimationFrame(Px), Nx === xx && xx.resetCamera()
          }
        }), [yx, nx]), (0, ax.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: Lx
        })
      })))
  },
  37055: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(2406),
      Px = gx(1834);
    const Ux = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(xx, px) {
        xx !== this.userContext && this.sendHeld(), this.userContext = xx;
        for (const [Zx, Px] of px) this.pending.set(Zx, Px);
        if (null !== this.timer) return;
        const gx = this.lastSentAt + 1100 - Date.now();
        gx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), gx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(xx) {
        const px = Array.from(this.pending, (xx => {
          let [px, gx] = xx;
          return {
            RP: px,
            AP: gx
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Px.e.updateCosmetics(xx, px).catch((xx => {
          console.error("Failed to update cosmetics", xx)
        }))
      }
    };

    function bx(xx, px) {
      for (const [gx, Zx] of px) xx.setPlayerCosmetics(gx, Zx);
      if (null === Zx.gameBridge.latest("connectedGame").websocketUrl) Ux.save(xx, px);
      else
        for (const [gx, Px] of px) Zx.gameBridge.send("updateMyCosmetic", {
          RP: gx,
          AP: Px
        })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);