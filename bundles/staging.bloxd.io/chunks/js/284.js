export const id = 284;
export const ids = [284];
export const modules = {
  54565: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      CharacterCustomisationUI: () => vo
    });
    var Zp = gp(64),
      Tp = gp(3970),
      zp = gp(6247),
      Op = gp(6223),
      Dp = gp(1437),
      ap = gp(1446),
      Bp = gp(1396),
      Ip = gp.n(Bp),
      lp = gp(812),
      bp = gp(756),
      jp = gp(738),
      qp = gp(432),
      Cp = gp(1521),
      ip = gp(3257),
      Up = gp(2073),
      rp = gp(4494),
      dp = gp(6860),
      Vp = gp(4825),
      vp = gp(2670),
      Sp = gp(1954),
      Rp = gp(4149),
      Fp = gp(18),
      Ap = gp(54572),
      yp = gp(2067),
      sp = gp(3254),
      Jp = gp(4777),
      Lp = gp(3176),
      kp = gp(1875);
    gp(38399), gp(38382), gp(4830);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    gp(5052);
    var Mp = gp(2707),
      np = gp(4866),
      Xp = gp(4191),
      mp = gp(4547),
      Wp = gp(2011),
      cp = gp(2167);
    class Gp {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(pp) {
        null !== pp && pp !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = pp)
      }
      isFor(pp) {
        return null === this.accountId || this.accountId === pp
      }
      overlay(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return pp.map(((pp, gp) => {
          var Zp, Tp;
          return null !== (Zp = null !== (Tp = this.slots.get(gp)) && void 0 !== Tp ? Tp : op.get(gp)) && void 0 !== Zp ? Zp : pp
        }))
      }
    }
    class wp extends mp.e {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Gp;
        super("saved outfits", (async op => {
          const gp = pp.isFor(op.whamm),
            Zp = new Map(pp.slots),
            Tp = await Wp.d.getSavedOutfits(op);
          return gp ? pp.overlay(Tp, Zp) : Tp
        })), this.unsaved = pp, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(pp, op) {
        var gp, Zp;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(pp)) || this.unsaved.before.set(pp, null !== (gp = null === (Zp = this.getState().data) || void 0 === Zp ? void 0 : Zp[pp]) && void 0 !== gp ? gp : {});
        this.unsaved.slots.set(pp, op), this.update((gp => gp.map(((gp, Zp) => Zp === pp ? op : gp)))), this.sending || this.sendUnsaved()
      }
      clear(pp) {
        this.save(pp, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let pp = !1;
        for (; this.unsaved.slots.size > 0;) {
          const gp = new Map(this.unsaved.slots);
          let Zp = this.getState().accountId;
          try {
            const pp = await ap.userContextManager.getCurrentUserContext();
            if (Zp = pp.whamm, this.unsaved.moveTo(pp.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: op,
              data: Tp
            } = this.getState();
            let zp = Tp;
            op === pp.whamm && null !== zp || (zp = this.unsaved.overlay(await Wp.d.getSavedOutfits(pp)), this.refresh()), await Wp.d.setSavedOutfits(pp, zp), this.unsaved.isFor(pp.whamm) && zp.forEach(((pp, op) => {
              const Zp = this.unsaved.slots.get(op);
              void 0 === Zp || Zp === gp.get(op) ? this.unsaved.before.delete(op) : this.unsaved.before.set(op, pp)
            }))
          } catch (op) {
            if (console.error("Failed to save outfits", op), this.getState().accountId === Zp && [...this.unsaved.slots].every((pp => {
                let [op, Zp] = pp;
                return gp.get(op) === Zp
              }))) {
              const op = [...gp.values()].every(dp.k);
              cp.i.showMessage({
                translationKey: op ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const Zp = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((pp => pp.map(((pp, op) => {
                var gp;
                return null !== (gp = Zp.get(op)) && void 0 !== gp ? gp : pp
              })))), pp = !0
            }
          }
          for (const [pp, op] of gp) this.unsaved.slots.get(pp) === op && this.unsaved.slots.delete(pp)
        }
        this.sending = !1, pp && this.refresh()
      }
    }
    const Pp = new wp;
    var Hp = gp(1840),
      Yp = gp(1620);

    function xp(pp) {
      let {
        wornOutfit: op,
        onApply: gp
      } = pp;
      const {
        t: Tp
      } = (0, Cp.D)(), {
        accountId: zp,
        data: Op
      } = (0, mp.l)(Pp, !1), {
        userContext: ap
      } = (0, Dp.d)();

      function Bp(pp) {
        var gp;
        (0, dp.c)(null !== (gp = Pp.getState().data) && void 0 !== gp ? gp : [], op, pp) ? cp.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): Pp.save(pp, op)
      }
      return (0, Zp.useEffect)((() => {
        Pp.ensureLoaded()
      }), []), null === Op || zp !== ap.whamm ? null : (0, Yp.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, Yp.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: Tp("homePage:myOutfits")
        }), (0, Yp.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Op.map(((pp, Zp) => {
            const Op = (0, dp.k)(pp);
            return (0, Yp.jsxs)("div", {
              className: Ip()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Op
              }),
              children: [(0, Yp.jsxs)("div", {
                ...(0, Sp.fb)(),
                role: Op ? "button" : "link",
                "data-pad-focusable": !0,
                className: Ip()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Op,
                  CharacterPresetCardActive: !Op && (0, dp.f)(pp, op)
                }),
                onClick: () => {
                  Op ? Bp(Zp) : gp(pp)
                },
                children: [Op && (0, Yp.jsxs)(Yp.Fragment, {
                  children: [(0, Yp.jsx)(kp.e, {
                    name: "plus"
                  }), Tp("homePage:saveOutfit")]
                }), !Op && (0, Yp.jsxs)(Yp.Fragment, {
                  children: [(0, Yp.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Yp.jsx)(Xp.d, {
                      cosmetics: pp
                    })
                  }), (0, Yp.jsx)(Sp.Y, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, dp.f)(op, pp) || Bp(Zp)
                    },
                    children: Tp("general:save")
                  })]
                })]
              }), !Op && (0, Yp.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Tp("general:delete"),
                title: Tp("general:delete"),
                onClick: () => {
                  !async function(pp, op) {
                    const gp = await Hp.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: Zp,
                        data: Tp
                      } = Pp.getState();
                    !0 === gp && Zp === zp && null !== Tp && (0, dp.j)(Tp[pp], op) && Pp.clear(pp)
                  }(Zp, pp)
                },
                children: (0, Yp.jsx)(kp.e, {
                  name: "trash-can"
                })
              })]
            }, Zp)
          }))
        })]
      })
    }
    var Qp = gp(441),
      Ep = gp(1844),
      hp = gp(3170);

    function tp() {
      (0, hp.l)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function ep(pp) {
      let {
        bZ: op,
        jZ: gp,
        missingRanks: Zp,
        playerRanks: Tp,
        canBuy: zp,
        closePopup: Op
      } = pp;
      const {
        t: Dp
      } = (0, Cp.D)(), ap = (0, Rp.t)(Date.now()), Bp = jp.r.find((pp => Tp.includes(pp.rank))), Ip = Dp((void 0 === Bp ? ap : (0, Rp.n)(Bp.id)).nameKey), {
        title: lp,
        subtitle: qp,
        textOpts: ip,
        soldRankUnlocks: Up
      } = function(pp, op, gp, Zp) {
        const Tp = pp.find((pp => !(0, jp.j)(jp.r, pp)));
        if (void 0 === Tp) return {
          title: gp.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === Tp) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: Zp
            }
          },
          soldRankUnlocks: !1
        };
        const zp = {
          rank: bp.j[Tp].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: op.some(bp.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: zp,
            subtitle: {
              ...zp,
              tierRank: Zp
            }
          },
          soldRankUnlocks: !1
        }
      }(Zp, Tp, ap, Ip), rp = zp && Up;
      return (0, Yp.jsx)(Ep.i, {
        className: "RankLockedCosmeticPopup",
        title: lp,
        subtitle: qp,
        textOpts: ip,
        confirm: rp ? {
          text: "general:getItNow",
          onClick: () => {
            Op(), tp()
          }
        } : {
          text: "general:ok",
          onClick: Op
        },
        cancel: rp ? {
          text: "general:cancel",
          onClick: Op
        } : void 0,
        children: (0, Yp.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Yp.jsx)(np.c, {
            bZ: op,
            jZ: gp
          })
        })
      })
    }
    var fp = gp(38470),
      Kp = gp(4471);

    function Np(pp, op) {
      const gp = (0, ip.j)(pp, op);
      return void 0 === (null === gp || void 0 === gp ? void 0 : gp.colourGroup) ? null : `${gp.cosmeticPack}_${pp}_${gp.colourGroup}`
    }

    function po(pp, op) {
      const gp = new Set,
        Zp = new Set,
        Tp = new Set;
      for (const zp of Object.keys(ip.d[pp])) {
        const Op = Np(pp, zp);
        null !== Op && ((0, Kp.y)(pp, zp, op) ? (Zp.add(Op), (0, Kp.C)((0, ip.j)(pp, zp).cosmeticPack, op) || Tp.add(Op)) : gp.add(Op))
      }
      for (const zp of gp) Zp.has(zp) && Tp.add(zp);
      return Tp
    }

    function oo(pp, op, gp) {
      var Zp;
      const Tp = (0, ip.j)(pp, op);
      if (void 0 === (null === Tp || void 0 === Tp ? void 0 : Tp.colourGroup)) return null;
      const zp = null === (Zp = yp.d[Tp.cosmeticPack].colourGroups) || void 0 === Zp ? void 0 : Zp[Tp.colourGroup];
      return !0 !== (null === zp || void 0 === zp ? void 0 : zp.showSwatchSelector) || gp.has(Np(pp, op)) ? null : zp
    }

    function go(pp, op, gp, Zp) {
      return !(0, Kp.y)(pp, op, gp) || Zp && null !== (0, Kp.p)(pp, op, gp)
    }

    function Zo(pp, op, gp, Zp) {
      const Tp = po(pp, op),
        zp = [],
        Op = Object.keys(ip.d[pp]).sort(((op, gp) => {
          var Zp, Tp, zp, Op;
          return (null !== (Zp = null === (Tp = (0, ip.j)(pp, op)) || void 0 === Tp ? void 0 : Tp.clientIdx) && void 0 !== Zp ? Zp : 0) - (null !== (zp = null === (Op = (0, ip.j)(pp, gp)) || void 0 === Op ? void 0 : Op.clientIdx) && void 0 !== zp ? zp : 0)
        }));
      for (const ap of Op) {
        var Dp;
        if (!go(pp, ap, op, gp)) continue;
        const Op = oo(pp, ap, Tp),
          Bp = (0, ip.g)(ap);
        if (null === Op || !Bp) {
          zp.push({
            jZ: ap,
            hasColours: !1
          });
          continue
        }
        const Ip = (0, yp.j)(Op.colours),
          lp = null !== (Dp = Zp[Np(pp, ap)]) && void 0 !== Dp ? Dp : Ip;
        (null === (0, ip.j)(pp, `${pp}_${Bp[0]}_${lp}`) ? Ip : lp).toString() === Bp[1].toString() && zp.push({
          jZ: ap,
          hasColours: !0
        })
      }
      return zp
    }
    const To = CSS.supports("content-visibility", "auto");

    function zo(pp, op, gp) {
      const Tp = (0, Zp.useRef)(null),
        zp = (0, Zp.useRef)(new Map),
        Op = (0, Zp.useRef)(null),
        Dp = (0, Zp.useRef)(null),
        [ap, Bp] = (0, Zp.useState)(new Set);

      function Ip() {
        null !== Dp.current && (cancelAnimationFrame(Dp.current), Dp.current = null)
      }

      function lp(pp, op, gp) {
        if (0 === gp) return void(Dp.current = null);
        const Zp = Tp.current,
          zp = Zp.scrollTop;
        Zp.scrollTop += pp.getBoundingClientRect().top - Zp.getBoundingClientRect().top;
        const Op = Zp.scrollTop === zp ? op + 1 : 0;
        Dp.current = Op > 2 ? null : requestAnimationFrame((() => {
          lp(pp, Op, gp - 1)
        }))
      }
      return (0, Zp.useEffect)((() => {
        if (To) return;
        const pp = new Map;
        for (const [gp, Zp] of zp.current) pp.set(Zp, gp);
        const op = new IntersectionObserver((op => {
          const gp = op.filter((pp => pp.isIntersecting));
          gp.length > 0 && Bp((op => {
            const Zp = new Set(op);
            for (const Tp of gp) Zp.add(pp.get(Tp.target));
            return Zp
          }))
        }), {
          root: Tp.current,
          rootMargin: "100% 0px"
        });
        for (const gp of pp.keys()) op.observe(gp);
        return () => {
          op.disconnect()
        }
      }), [pp]), (0, Zp.useLayoutEffect)((() => {
        var Zp;
        const Tp = 0 === op.seq ? pp[0] : pp.includes(op.tab) ? op.tab : null !== (Zp = Op.current) && void 0 !== Zp ? Zp : pp[0];
        Op.current = Tp, gp(Tp);
        const Dp = zp.current.get(op.tab);
        return 0 !== op.seq && Dp && lp(Dp, 0, 30), Ip
      }), [op]), {
        listRef: Tp,
        listProps: {
          onScroll: function() {
            if (null !== Dp.current) return;
            const op = Tp.current,
              Zp = op.getBoundingClientRect().top,
              ap = op.scrollTop + op.clientHeight >= op.scrollHeight - 2;
            let Bp = pp[0];
            for (const gp of pp) {
              const pp = zp.current.get(gp);
              pp && (ap || pp.getBoundingClientRect().top <= Zp + 48) && (Bp = gp)
            }
            Bp !== Op.current && (Op.current = Bp, gp(Bp))
          },
          onWheel: Ip,
          onTouchStart: Ip,
          onPointerDown: Ip,
          onKeyDown: Ip
        },
        isSectionDrawn: pp => To || ap.has(pp),
        sectionRef: pp => op => {
          op ? zp.current.set(pp, op) : zp.current.delete(pp)
        }
      }
    }
    var Oo = gp(3264),
      Do = gp(4861),
      ao = gp(1847);

    function Bo(pp) {
      let {
        emotes: op,
        equippedEmoteIds: gp,
        ownedPacks: Zp,
        onUpdateLoadout: Tp,
        onEmoteSelected: zp,
        onEquipPreviewSkin: Op
      } = pp;
      const {
        t: Dp
      } = (0, Cp.D)(), ap = new Set(gp), Bp = gp.length >= lp.k;
      return (0, Yp.jsxs)(Yp.Fragment, {
        children: [!1, (0, Yp.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Yp.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: Dp("emotes:equippedCount", {
              count: gp.length,
              max: lp.k
            })
          }), (0, Yp.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: Dp("emotes:loadoutHint")
          })]
        }), (0, Yp.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: op.map((pp => {
            var op, Op;
            let {
              jZ: lp
            } = pp;
            const bp = lp,
              jp = gp.indexOf(bp),
              qp = -1 !== jp,
              Cp = (0, Kp.y)("emote", bp, Zp),
              ip = Cp || !qp && Bp;
            return (0, Yp.jsxs)("div", {
              className: Ip()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: qp
              }),
              onClick: () => {
                zp(bp)
              },
              children: [(0, Yp.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, Yp.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,Do.f)("emote",bp)})`
                  },
                  "aria-hidden": !0
                }), (0, Yp.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (op = null === (Op = (0, Oo.l)(bp)) || void 0 === Op ? void 0 : Op.displayName) && void 0 !== op ? op : bp
                })]
              }), (0, Yp.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [qp && (0, Yp.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: jp + 1
                }), Cp && (0, Yp.jsx)(kp.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, Yp.jsx)(ao.d, {
                  tooltipInner: (0, Yp.jsx)(Yp.Fragment, {
                    children: Dp(qp ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, Yp.jsx)("div", {
                    className: Ip()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: ip,
                      EmoteCustomPartToggleEquipped: qp
                    }),
                    onClick: pp => {
                      pp.stopPropagation(), ip || function(pp) {
                        ap.has(pp) ? Tp(gp.filter((op => op !== pp))) : Bp || Tp([...gp, pp])
                      }(bp)
                    },
                    children: (0, Yp.jsx)(kp.e, {
                      name: qp ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, bp)
          }))
        })]
      })
    }
    var Io = gp(1607);

    function bo(pp) {
      var op;
      let {
        bZ: gp,
        jZ: Zp,
        colourGroup: Tp,
        onPickColour: zp
      } = pp;
      const Op = null === (op = (0, ip.g)(Zp)) || void 0 === op ? void 0 : op[1].toString(),
        Dp = Tp.colours.map(((pp, op) => ({
          colour: pp,
          index: op
        }))).sort(((pp, op) => pp.colour.order - op.colour.order));
      return (0, Yp.jsxs)(Io.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        className: "CharCustomisationPiecePanel",
        children: [(0, Yp.jsx)(kp.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: qp.L[gp]
        }), (0, Yp.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: Dp.map((pp => {
            let {
              colour: op,
              index: gp
            } = pp;
            return (0, Yp.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${gp+1}`,
              className: Ip()("CosmeticColorOption", {
                CosmeticColorOptionSelected: Op === gp.toString()
              }),
              style: {
                backgroundColor: `rgb(${op.rbg.join(",")})`
              },
              onClick: () => {
                zp(gp)
              }
            }, op.rbg.join())
          }))
        })]
      })
    }
    var jo = gp(4728),
      qo = gp(4031);
    const Co = {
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

    function io(pp) {
      let {
        get: {
          kind: op,
          pack: gp
        }
      } = pp;
      const {
        t: Zp
      } = (0, Cp.D)();
      return (0, Yp.jsxs)(Sp.R, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, jo.f)(gp, "triedOnGet")
        },
        children: [(0, Yp.jsx)(kp.e, {
          name: "store"
        }), "characters" === op ? Zp("homePage:getPack", {
          name: (0, qo.k)(gp)
        }) : Zp(Co[op])]
      })
    }
    var Uo = gp(4480);

    function ro(pp) {
      let {
        locked: op,
        children: gp
      } = pp;
      return op ? (0, Yp.jsx)(Vo, {
        children: gp
      }) : gp
    }

    function Vo(pp) {
      var op;
      let {
        children: gp
      } = pp;
      const {
        t: Zp
      } = (0, Cp.D)(), {
        userContext: Tp
      } = (0, Dp.d)(), zp = null !== (op = Tp.dailyDrop) && void 0 !== op && op.hidden ? Zp("dailyDrop:lockedFromHidden") : Zp("dailyDrop:lockedFrom");
      return (0, Yp.jsx)(ao.d, {
        tooltipInner: (0, Yp.jsx)(Yp.Fragment, {
          children: zp
        }),
        children: gp
      })
    }
    const vo = (0, Zp.memo)((function(pp) {
      var op, gp;
      let {
        sections: Bp,
        jump: mp,
        onSectionShown: Wp
      } = pp;
      const {
        t: cp
      } = (0, Cp.D)(), {
        userContext: Gp,
        isUserContextUpdating: wp
      } = (0, Dp.d)(), Pp = (0, Tp.d)(), {
        gameState: Ep
      } = (0, Fp.m)(["gameState"]), [hp, go] = (0, Zp.useState)({}), To = (0, Zp.useRef)(hp);
      To.current = hp;
      const [Oo, Do] = (0, Zp.useState)({}), [ao, Io] = (0, Zp.useState)(null), {
        previewEmote: jo,
        triggerEmote: qo
      } = (0, Vp.g)(), Co = (0, Zp.useRef)(lp.n.reduce(((pp, op) => (pp[op] = (0, rp.c)(op), pp)), {})), Vo = (0, Zp.useRef)(!1), vo = (0, Zp.useRef)(null), {
        listRef: So,
        listProps: Ro,
        isSectionDrawn: Fo,
        sectionRef: Ao
      } = zo(Bp, mp, Wp), [yo, so] = (0, Zp.useState)(!1), Jo = (0, Zp.useRef)(jo);
      Jo.current = jo;
      const Lo = (0, Zp.useRef)(null),
        ko = (0, Zp.useRef)(null);

      function Mo() {
        null !== Lo.current && (clearTimeout(Lo.current), Lo.current = null);
        const pp = ko.current;
        null !== pp && (ko.current = null, (0, fp.c)(Gp, [
          ["emote", pp]
        ]))
      }

      function no(pp, op, gp) {
        var Zp;
        Co.current = {
          ...Co.current,
          [pp]: op
        }, Pp(), gp && (0, fp.c)(Gp, [
          [pp, op]
        ]);
        const Tp = (0, ip.g)(op),
          zp = Np(pp, op);
        Tp && null !== zp && Do((pp => ({
          ...pp,
          [zp]: parseInt(Tp[1])
        }))), null !== (Zp = vo.current) && void 0 !== Zp && Zp.isReady() && vo.current.updateCosmetic(pp, op)
      }

      function Xo(pp) {
        go((op => {
          const gp = {
            ...op
          };
          return delete gp[pp], gp
        }))
      }

      function mo(pp) {
        Object.keys(hp).length > 0 && go({});
        const op = (0, Kp.l)(pp, Co.current, Wo, Go);
        for (const [gp, Zp] of op) no(gp, Zp, !1);
        op.length > 0 && (0, fp.c)(Gp, op)
      }(0, vp.d)("cosmeticsUpdated", (pp => {
        let op = !1;
        for (const {
            local: gp,
            bZ: Zp,
            jZ: Tp
          }
          of pp) {
          if (!gp) return;
          op = !0, Vo.current || no(Zp, Tp, !1), Pp()
        }
        op && (Vo.current = !0)
      })), (0, Zp.useEffect)((() => {
        if (!wp) {
          for (const [pp, op] of Object.entries(Gp.getPlayerCosmetics())) no(pp, op, !1);
          Pp()
        }
      }), [wp]), (0, Zp.useEffect)((() => () => {
        Mo()
      }), []);
      const Wo = Gp.getOwnedCosmeticPacks(),
        co = (0, Uo.e)(Gp.dailyDrop, Wo),
        Go = (pp, op) => (0, Uo.g)(co, pp, op),
        wo = (0, Mp.usePurchasesAllowed)(),
        Po = (0, Zp.useMemo)((() => {
          const pp = new Map;
          for (const op of Bp) "characters" !== op && pp.set(op, Zo(op, Wo, wo, Oo));
          return pp
        }), [Bp, Wo, wo, Oo]),
        Ho = Gp.getPlayerRanks(),
        uo = Gp === ap.NULL_USER_CONTEXT ? "" : Gp.getPlayerName(),
        Yo = null !== (op = null !== (gp = hp.nameColour) && void 0 !== gp ? gp : Gp.getPlayerCosmetics().nameColour) && void 0 !== op ? op : bp.c,
        xo = (0, Zp.useMemo)((() => ({
          name: uo,
          ranks: Ho,
          nameColour: Yo
        })), [uo, Ho, Yo]),
        Qo = Object.entries(Up.d).filter((pp => {
          let [op, gp] = pp;
          const Zp = yp.d[gp.cosmeticPack],
            Tp = (0, sp.I)(gp.cosmetics, Wo) || (0, Kp.E)(gp.cosmetics, Wo),
            zp = void 0 !== (0, Kp.g)(op);
          return !!(Zp.clientSelectable || zp || Tp) && !((Zp.purchasable || zp) && !Tp && !wo)
        })),
        Eo = "piece" === (null === ao || void 0 === ao ? void 0 : ao.kind) ? ao : null,
        ho = null !== Eo && hp[Eo.bZ] === Eo.jZ,
        to = null !== Eo && !ho && Co.current[Eo.bZ] === Eo.jZ,
        eo = null === Eo ? null : function(pp, op, gp) {
          return oo(pp, op, po(pp, gp))
        }(Eo.bZ, Eo.jZ, Wo),
        fo = (ho || to) && null !== eo ? Eo : null,
        Ko = wo && null !== ao ? (0, Kp.i)(ao, Wo) : null;

      function No(pp, op) {
        let {
          bZ: gp,
          jZ: Zp
        } = pp;
        const Tp = `${gp}_${(0,ip.g)(Zp)[0]}_${op}`;
        Do((pp => ({
          ...pp,
          [Np(gp, Zp)]: op
        }))), Io({
          kind: "piece",
          bZ: gp,
          jZ: Tp
        }), ((pp, op) => (0, Kp.y)(pp, op, Wo) || Go(pp, op))(gp, Tp) ? go((pp => ({
          ...pp,
          [gp]: Tp
        }))) : (hp[gp] && Xo(gp), no(gp, Tp, !0))
      }

      function pg(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zp = op === Co.current[pp],
          Tp = hp[pp] === op,
          zp = (0, Kp.y)(pp, op, Wo),
          Op = !zp && (0, Uo.g)(co, pp, op),
          Dp = zp || Op,
          ap = Dp || Zp ? [] : function(pp, op, gp) {
            if ("cape" === pp) {
              const {
                needsSuperRankPerks: pp,
                rank: Zp
              } = bp.h[op];
              return [...pp && !(0, jp.e)(gp) ? [jp.t.rank] : [], ...void 0 === Zp || gp.includes(Zp) ? [] : [Zp]]
            }
            return "nameColour" !== pp || (0, Qp.md)(gp, op) ? [] : [jp.t.rank]
          }(pp, op, Ho),
          Bp = 0 === ap.length;
        return (0, Yp.jsx)(ro, {
          locked: Op,
          children: (0, Yp.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Ip()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: Zp && !Tp,
              TryingOnCharCustomPartWrapper: Tp,
              DisabledCharCustomPartWrapper: !Bp,
              CharCustomPartWrapperProfileEffect: "profileEffect" === pp
            }),
            onClick: () => {
              if (!Bp) return gp = {
                bZ: pp,
                jZ: op,
                missingRanks: ap,
                playerRanks: Ho,
                canBuy: wo
              }, void Hp.NotificationProvider.showCustomPopup({
                body: pp => (0, Yp.jsx)(ep, {
                  ...gp,
                  closePopup: pp
                }),
                disableExitButton: !0
              });
              var gp;
              if (Io({
                  kind: "piece",
                  bZ: pp,
                  jZ: op
                }), Dp) go((gp => {
                if (gp[pp] === op) {
                  const op = {
                    ...gp
                  };
                  return delete op[pp], op
                }
                return {
                  ...gp,
                  [pp]: op
                }
              }));
              else {
                var Zp;
                if (hp[pp] && Xo(pp), op === Co.current[pp]) return;
                (yo || null !== (Zp = vo.current) && void 0 !== Zp && Zp.isReady()) && no(pp, op, !0)
              }
            },
            children: ["profileEffect" === pp && (0, Yp.jsx)(Jp.d, {
              profileEffect: op,
              name: Gp.getPlayerName(),
              cosmetics: Gp.getPlayerCosmetics()
            }), "profileEffect" !== pp && (0, Yp.jsx)(np.c, {
              bZ: pp,
              jZ: op
            }), Dp && (0, Yp.jsx)(kp.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), gp && (0, Yp.jsx)(kp.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, op)
      }

      function og() {
        return (0, Yp.jsxs)(Yp.Fragment, {
          children: [!1, (0, Yp.jsx)(xp, {
            wornOutfit: (0, dp.l)(Co.current),
            onApply: pp => {
              mo(pp)
            }
          }), (0, Yp.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: Qo.map((pp => {
              let [op, gp] = pp;
              const {
                cosmetics: Zp
              } = gp, Tp = (0, Up.g)(gp), zp = (0, Kp.z)(Zp, Wo), Op = !zp && function(pp, op) {
                return Object.entries(op).some((op => {
                  let [gp, Zp] = op;
                  return (0, Uo.g)(pp, gp, Zp)
                }))
              }(co, Zp), Dp = zp || Op, ap = (0, dp.f)(Tp, hp), Bp = !ap && (0, dp.f)(Zp, Co.current);
              return (0, Yp.jsx)(ro, {
                locked: Op,
                children: (0, Yp.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Ip()("CharacterPresetCard", {
                    CharacterPresetCardActive: Bp,
                    CharacterPresetCardTryingOn: ap
                  }),
                  onClick: () => {
                    Io({
                      kind: "characters",
                      setName: op
                    }), Dp && !(0, Kp.E)(Zp, Wo) ? function(pp) {
                      (0, dp.f)(pp, hp) ? go({}): go({
                        ...pp
                      })
                    }(Tp) : mo(Tp)
                  },
                  children: [(0, Yp.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,Lp.j)(op)})`
                    }
                  }), Dp && (0, Yp.jsx)(kp.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, op)
            }))
          }), Qo.map((pp => {
            let [op, {
              cosmetics: gp
            }] = pp;
            return (0, Kp.E)(gp, Wo) && (0, Yp.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, Kp.c)(gp).map((pp => {
                let [op, gp] = pp;
                return pg(op, gp)
              }))
            }, op)
          }))]
        })
      }

      function gg(pp) {
        return (0, Yp.jsxs)(Yp.Fragment, {
          children: [("cape" === pp || "nameColour" === pp) && !(0, jp.e)(Ho) && (0, Yp.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, Yp.jsx)(Rp.h, {}), cp((0, Rp.t)(Date.now()).unlockWithKey), wo && (0, Yp.jsx)(Sp.m, {
              onClick: () => {
                tp()
              },
              children: cp("general:getItNow")
            })]
          }), "characters" === pp && og(), "emote" === pp && (0, Yp.jsx)(Bo, {
            emotes: Po.get("emote"),
            equippedEmoteIds: (0, Kp.t)(Co.current.emote, Wo, Go),
            ownedPacks: Wo,
            onUpdateLoadout: pp => {
              const op = (0, rp.k)(pp);
              var gp;
              Co.current = {
                ...Co.current,
                emote: op
              }, Gp.setPlayerCosmetics("emote", op), Pp(), gp = op, ko.current = gp, null !== Lo.current && clearTimeout(Lo.current), Lo.current = setTimeout(Mo, 350)
            },
            onEmoteSelected: pp => {
              qo(pp), Io({
                kind: "piece",
                bZ: "emote",
                jZ: pp
              })
            },
            onEquipPreviewSkin: () => {
              ! function(pp, op) {
                for (const gp of lp.n)(0, Up.k)(gp) && pp(gp, "skin" === gp ? "skin_preview" : `${gp}_none`, !1);
                op()
              }(no, Pp)
            }
          }), "characters" !== pp && "emote" !== pp && (op = pp, (0, Yp.jsxs)(Yp.Fragment, {
            children: [!1, (0, Yp.jsx)("div", {
              className: Ip()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === op
              }),
              children: Po.get(op).map((pp => {
                let {
                  jZ: gp,
                  hasColours: Zp
                } = pp;
                return pg(op, gp, Zp)
              }))
            })]
          }))]
        });
        var op
      }
      return (0, Yp.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, Yp.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, Yp.jsx)("div", {
            ref: So,
            className: "CharCustomisPartSelectorWrapper",
            ...Ro,
            children: Bp.map((pp => (0, Yp.jsxs)("section", {
              ref: Ao(pp),
              className: Ip()("CharCustomisationSection", {
                CharCustomisationSectionPending: !Fo(pp)
              }),
              children: [(0, Yp.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, Yp.jsx)(kp.e, {
                  name: qp.L[pp]
                }), cp(qp.M[pp])]
              }), Fo(pp) && gg(pp)]
            }, pp)))
          }), (0, Yp.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [yo && (0, Yp.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, Yp.jsx)(Xp.d, {
                cosmetics: {
                  ...Co.current,
                  ...hp
                }
              })
            }), !yo && (0, Yp.jsx)(Ap.CharacterPreview, {
              ref: vo,
              forcedCosmetics: hp,
              vD: jo.id,
              emotePlaySeq: jo.seq,
              nametag: xo,
              onReady: () => {
                for (const pp of lp.n) no(pp, Co.current[pp], !1)
              },
              onDrawn: pp => {
                var op, gp;
                const Zp = null === (op = vo.current) || void 0 === op || null === (gp = op.getDevTools()) || void 0 === gp ? void 0 : gp.canvas(),
                  Tp = (pp, op) => 0 === Object.keys(To.current).length && JSON.stringify(Gp.getPlayerCosmetics()) === pp && Jo.current.seq === op.seq && null === Jo.current.id,
                  Dp = JSON.stringify(Gp.getPlayerCosmetics()),
                  ap = Jo.current;
                if (!zp.j || !pp || void 0 === Zp || !Tp(Dp, ap)) return;
                const Bp = (0, Op.e)(Gp),
                  Ip = vo.current.hideNametag();
                (0, Op.d)(Zp, Bp, (() => Tp(Dp, ap))).catch((pp => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", pp)
                })).finally(Ip)
              },
              onSetupFailed: () => {
                so(!0)
              }
            }), null !== fo && (0, Yp.jsx)(bo, {
              bZ: fo.bZ,
              jZ: fo.jZ,
              colourGroup: eo,
              onPickColour: pp => {
                No(fo, pp)
              }
            }), null !== Ko && (0, Yp.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, Yp.jsx)(io, {
                get: Ko
              })
            })]
          })]
        })
      })
    }))
  },
  38470: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(2611),
      Tp = gp(2011);
    const zp = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(pp, op) {
        pp !== this.userContext && this.sendHeld(), this.userContext = pp;
        for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
        if (null !== this.timer) return;
        const gp = this.lastSentAt + 1100 - Date.now();
        gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), gp), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(pp) {
        const op = Array.from(this.pending, (pp => {
          let [op, gp] = pp;
          return {
            bZ: op,
            jZ: gp
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), Tp.d.updateCosmetics(pp, op).catch((pp => {
          console.error("Failed to update cosmetics", pp)
        }))
      }
    };

    function Op(pp, op) {
      for (const [gp, Zp] of op) pp.setPlayerCosmetics(gp, Zp);
      if (null === Zp.gameBridge.latest("connectedGame").websocketUrl) zp.save(pp, op);
      else
        for (const [gp, Tp] of op) Zp.gameBridge.send("updateMyCosmetic", {
          bZ: gp,
          jZ: Tp
        })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);