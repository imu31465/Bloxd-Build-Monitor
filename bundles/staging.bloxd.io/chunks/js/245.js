export const id = 245;
export const ids = [245, 626];
export const modules = {
  54573: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CharacterCustomisationUI: () => bL
    });
    var pr = tr(72),
      sr = tr(3212),
      Kr = tr(5052),
      Cr = tr(5032),
      br = tr(1239),
      kr = tr(1244),
      Sr = tr(1218),
      Rr = tr.n(Sr),
      Nr = tr(1378),
      yr = tr(655),
      qr = tr(646),
      Br = tr(1317),
      ar = tr(3299),
      er = tr(1781),
      Zr = tr(3846),
      vr = tr(36044),
      wr = tr(3304),
      xr = tr(4626),
      jr = tr(2282),
      gr = tr(1678),
      cr = tr(3232),
      lr = tr(3489),
      fr = tr(26),
      ur = tr(3915),
      Hr = tr(1716),
      Er = tr(2157);
    class Yr {
      constructor() {
        this.slots = new Map, this.before = new Map, this.accountId = null
      }
      moveTo(rr) {
        null !== rr && rr !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = rr)
      }
      isFor(rr) {
        return null === this.accountId || this.accountId === rr
      }
      overlay(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return rr.map(((rr, tr) => {
          var pr, sr;
          return null !== (pr = null !== (sr = this.slots.get(tr)) && void 0 !== sr ? sr : Lr.get(tr)) && void 0 !== pr ? pr : rr
        }))
      }
    }
    class Fr extends ur.b {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Yr;
        super("saved outfits", (async Lr => {
          const tr = rr.isFor(Lr.whamm),
            pr = new Map(rr.slots),
            sr = await Hr.c.getSavedOutfits(Lr);
          return tr ? rr.overlay(sr, pr) : sr
        })), this.unsaved = rr, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(rr, Lr) {
        var tr, pr;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(rr)) || this.unsaved.before.set(rr, null !== (tr = null === (pr = this.getState().data) || void 0 === pr ? void 0 : pr[rr]) && void 0 !== tr ? tr : {});
        this.unsaved.slots.set(rr, Lr), this.update((tr => tr.map(((tr, pr) => pr === rr ? Lr : tr)))), this.sending || this.sendUnsaved()
      }
      clear(rr) {
        this.save(rr, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let rr = !1;
        for (; this.unsaved.slots.size > 0;) {
          const tr = new Map(this.unsaved.slots);
          let pr = this.getState().accountId;
          try {
            const rr = await kr.userContextManager.getCurrentUserContext();
            if (pr = rr.whamm, this.unsaved.moveTo(rr.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Lr,
              data: sr
            } = this.getState();
            let Kr = sr;
            Lr === rr.whamm && null !== Kr || (Kr = this.unsaved.overlay(await Hr.c.getSavedOutfits(rr)), this.refresh()), await Hr.c.setSavedOutfits(rr, Kr), this.unsaved.isFor(rr.whamm) && Kr.forEach(((rr, Lr) => {
              const pr = this.unsaved.slots.get(Lr);
              void 0 === pr || pr === tr.get(Lr) ? this.unsaved.before.delete(Lr) : this.unsaved.before.set(Lr, rr)
            }))
          } catch (Lr) {
            if (console.error("Failed to save outfits", Lr), this.getState().accountId === pr && [...this.unsaved.slots].every((rr => {
                let [Lr, pr] = rr;
                return tr.get(Lr) === pr
              }))) {
              const Lr = [...tr.values()].every(vr.k);
              Er.g.showMessage({
                translationKey: Lr ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const pr = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((rr => rr.map(((rr, Lr) => {
                var tr;
                return null !== (tr = pr.get(Lr)) && void 0 !== tr ? tr : rr
              })))), rr = !0
            }
          }
          for (const [rr, Lr] of tr) this.unsaved.slots.get(rr) === Lr && this.unsaved.slots.delete(rr)
        }
        this.sending = !1, rr && this.refresh()
      }
    }
    const ir = new Fr;
    var nr = tr(54576),
      Dr = tr(1773),
      Tr = tr(3293),
      Jr = tr(4439),
      Wr = tr(4622),
      Pr = tr(3241),
      or = tr(1554);
    tr(36010), tr(4628);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    tr(5290);
    var Or = tr(3215),
      Ar = tr(4632),
      dr = tr(4635),
      Ir = tr(1595),
      Xr = tr(3534),
      Mr = tr(1583),
      hr = tr(1423);

    function mr(rr) {
      let {
        wornOutfit: Lr,
        onApply: tr,
        onOverwrite: sr,
        onDelete: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Br.z)(), {
        accountId: kr,
        data: Sr
      } = (0, ur.h)(ir, !1), {
        userContext: Nr
      } = (0, br.b)();

      function yr(rr) {
        var tr;
        return (0, vr.b)(null !== (tr = ir.getState().data) && void 0 !== tr ? tr : [], Lr, rr) ? (Er.g.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }), !1) : (ir.save(rr, Lr), !0)
      }
      return (0, pr.useEffect)((() => {
        ir.ensureLoaded()
      }), []), null === Sr || kr !== Nr.whamm ? null : (0, hr.jsxs)("div", {
        className: "CosmeticPackGroup SavedOutfits",
        children: [(0, hr.jsx)("div", {
          className: "CosmeticPackGroupLabel",
          children: (0, hr.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: Cr("homePage:myOutfits")
          })
        }), (0, hr.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Sr.map(((rr, pr) => {
            const br = (0, vr.k)(rr);
            return (0, hr.jsxs)("div", {
              className: Rr()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !br
              }),
              children: [(0, hr.jsxs)("div", {
                ...(0, gr.P)(),
                role: br ? "button" : "link",
                "data-pad-focusable": !0,
                className: Rr()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: br,
                  CharacterPresetCardActive: !br && (0, vr.e)(rr, Lr)
                }),
                onClick: () => {
                  br ? yr(pr) : tr(rr)
                },
                children: [br && (0, hr.jsxs)(hr.Fragment, {
                  children: [(0, hr.jsx)(or.d, {
                    name: "plus"
                  }), Cr("homePage:saveOutfit")]
                }), !br && (0, hr.jsxs)(hr.Fragment, {
                  children: [(0, hr.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, hr.jsx)(Xr.d, {
                      cosmetics: rr
                    })
                  }), (0, hr.jsx)(gr.I, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, vr.e)(Lr, rr) || yr(pr) && sr(pr, rr)
                    },
                    children: Cr("general:save")
                  })]
                })]
              }), !br && (0, hr.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": Cr("general:delete"),
                title: Cr("general:delete"),
                onClick: () => {
                  !async function(rr, Lr) {
                    const tr = await Mr.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: pr,
                        data: sr
                      } = ir.getState();
                    !0 === tr && pr === kr && null !== sr && (0, vr.i)(sr[rr], Lr) && (ir.clear(rr), Kr(rr))
                  }(pr, rr)
                },
                children: (0, hr.jsx)(or.d, {
                  name: "trash-can"
                })
              })]
            }, pr)
          }))
        })]
      })
    }
    var Gr = tr(388),
      Qr = tr(1589);

    function Vr() {
      (0, cr.o)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function zr(rr) {
      let {
        XK: Lr,
        MK: tr,
        missingRanks: pr,
        playerRanks: sr,
        canBuy: Kr,
        closePopup: Cr
      } = rr;
      const {
        t: br
      } = (0, Br.z)(), kr = (0, lr.t)(Date.now()), Sr = qr.p.find((rr => sr.includes(rr.rank))), Rr = br((void 0 === Sr ? kr : (0, lr.l)(Sr.id)).nameKey), {
        title: Nr,
        subtitle: ar,
        textOpts: er,
        soldRankUnlocks: Zr
      } = function(rr, Lr, tr, pr) {
        const sr = rr.find((rr => !(0, qr.h)(qr.p, rr)));
        if (void 0 === sr) return {
          title: tr.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === sr) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: pr
            }
          },
          soldRankUnlocks: !1
        };
        const Kr = {
          rank: yr.n[sr].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Lr.some(yr.w) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Kr,
            subtitle: {
              ...Kr,
              tierRank: pr
            }
          },
          soldRankUnlocks: !1
        }
      }(pr, sr, kr, Rr), vr = Kr && Zr;
      return (0, hr.jsx)(Qr.e, {
        className: "RankLockedCosmeticPopup",
        title: Nr,
        subtitle: ar,
        textOpts: er,
        confirm: vr ? {
          text: "general:getItNow",
          onClick: () => {
            Cr(), Vr()
          }
        } : {
          text: "general:ok",
          onClick: Cr
        },
        cancel: vr ? {
          text: "general:cancel",
          onClick: Cr
        } : void 0,
        children: (0, hr.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, hr.jsx)(dr.e, {
            XK: Lr,
            MK: tr
          })
        })
      })
    }
    var Ur = tr(36040),
      rL = tr(36042),
      LL = tr(3367);
    const tL = {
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
      hands: "homePage:getTriedOnHands"
    };

    function pL(rr) {
      let {
        gets: Lr
      } = rr;
      const {
        t: tr
      } = (0, Br.z)();
      return (0, hr.jsx)("div", {
        className: "CharCustomisationGetTriedOn",
        children: Lr.map((rr => {
          let {
            kind: Lr,
            pack: pr
          } = rr;
          return (0, hr.jsxs)(gr.j, {
            className: "CharCustomisationGetPiece",
            onClick: () => {
              (0, Jr.h)(pr, "triedOnGet")
            },
            children: [(0, hr.jsx)(or.d, {
              name: "store"
            }), "characters" === Lr ? tr("homePage:getPack", {
              name: (0, LL.g)(pr)
            }) : tr(tL[Lr])]
          }, Lr + pr)
        }))
      })
    }
    var sL = tr(36047);

    function KL(rr) {
      let {
        pack: Lr,
        ownedPacks: tr,
        showStoreLink: pr = !1,
        children: sr
      } = rr;
      const {
        t: Kr
      } = (0, Br.z)(), Cr = Dr.b[Lr].purchasable && !tr.includes(Lr) && Dr.o.includes(Lr), br = Jr.j[Lr];
      return (0, hr.jsxs)("div", {
        className: Rr()("CosmeticPackGroup", {
          CosmeticPackGroupLocked: Cr
        }),
        children: [br && (0, hr.jsx)(br, {}), (0, hr.jsxs)("div", {
          className: "CosmeticPackGroupLabel",
          children: [(0, hr.jsx)("span", {
            className: "CosmeticPackGroupLabelName",
            children: (0, LL.g)(Lr)
          }), (Cr || pr) && (0, hr.jsxs)(gr.A, {
            onClick: () => {
              Cr ? (0, Jr.h)(Lr) : (0, cr.o)({
                mode: "self",
                source: "characterCustomisation"
              })
            },
            children: [(0, hr.jsx)(or.d, {
              name: "store"
            }), " ", Kr("general:viewInShop")]
          })]
        }), Cr && "bee" === Lr && (0, hr.jsx)(Jr.d, {}), sr]
      })
    }

    function CL(rr) {
      let {
        equippedEmoteIds: Lr,
        ownedPacks: tr,
        canBuy: pr,
        onUpdateLoadout: sr,
        onEmoteSelected: Kr,
        onEquipPreviewSkin: Cr
      } = rr;
      const {
        t: br
      } = (0, Br.z)(), kr = new Set(Lr), Sr = new Map, yr = Object.keys(ar.e.emote).sort(((rr, Lr) => {
        var tr, pr, sr, Kr;
        return (null !== (tr = null === (pr = (0, ar.j)("emote", rr)) || void 0 === pr ? void 0 : pr.clientIdx) && void 0 !== tr ? tr : 0) - (null !== (sr = null === (Kr = (0, ar.j)("emote", Lr)) || void 0 === Kr ? void 0 : Kr.clientIdx) && void 0 !== sr ? sr : 0)
      })).filter((rr => {
        const Lr = (0, ar.n)("emote", rr),
          sr = (0, Tr.y)("emote", rr, tr);
        return !(Lr.purchasable && !sr && !pr) && (Lr.clientSelectable || sr)
      }));
      for (const Rr of yr) {
        const rr = (0, ar.j)("emote", Rr).cosmeticPack;
        Sr.has(rr) || Sr.set(rr, []), Sr.get(rr).push(Rr)
      }
      const qr = Array.from(Sr.keys());
      return (0, hr.jsxs)("div", {
        className: "CharCustomisPartSelectorWrapper",
        children: [!1, (0, hr.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, hr.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: br("emotes:equippedCount", {
              count: Lr.length,
              max: Nr.m
            })
          }), (0, hr.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: br("emotes:loadoutHint")
          })]
        }), qr.map((rr => {
          const pr = Sr.get(rr);
          return (0, hr.jsx)(KL, {
            pack: rr,
            ownedPacks: tr,
            children: (0, hr.jsx)("div", {
              className: "CosmeticPackGroupItems",
              children: pr.map((rr => {
                var pr;
                const Cr = Lr.indexOf(rr),
                  Sr = -1 !== Cr,
                  yr = Lr.length >= Nr.m,
                  qr = (0, rL.k)("emote", rr, tr),
                  Br = qr || !Sr && yr,
                  ar = (0, wr.i)(rr);
                return (0, hr.jsxs)("div", {
                  className: Rr()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                    SelectedCharCustomPartWrapper: Sr
                  }),
                  onClick: () => {
                    Kr(rr)
                  },
                  children: [(0, hr.jsxs)("div", {
                    className: "CharCustomPart EmoteCustomPart",
                    children: [(0, hr.jsx)("div", {
                      className: "EmoteCustomPartIcon",
                      style: {
                        backgroundImage: `url(${(0,Ar.g)("emote",rr)})`
                      },
                      "aria-hidden": !0
                    }), (0, hr.jsx)("span", {
                      className: "EmoteCustomPartLabel SmallTextBold",
                      children: null !== (pr = null === ar || void 0 === ar ? void 0 : ar.displayName) && void 0 !== pr ? pr : rr
                    })]
                  }), (0, hr.jsxs)("div", {
                    className: "EmoteCustomPartToggleContainer",
                    children: [Sr && (0, hr.jsx)("span", {
                      className: "EmoteCustomPartSlotBadge",
                      children: Cr + 1
                    }), qr && (0, hr.jsx)(or.d, {
                      name: "lock",
                      className: "LockedCosmeticIcon"
                    }), (0, hr.jsx)(Ir.i, {
                      tooltipInner: (0, hr.jsx)(hr.Fragment, {
                        children: br(Sr ? "general:remove" : "general:add")
                      }),
                      delayShow: 0,
                      delayHide: 0,
                      children: (0, hr.jsx)("div", {
                        className: Rr()("EmoteCustomPartToggle", {
                          EmoteCustomPartToggleDisabled: Br,
                          EmoteCustomPartToggleEquipped: Sr
                        }),
                        onClick: tr => {
                          tr.stopPropagation(), Br || function(rr) {
                            kr.has(rr) ? sr(Lr.filter((Lr => Lr !== rr))) : Lr.length >= Nr.m || sr([...Lr, rr])
                          }(rr)
                        },
                        children: (0, hr.jsx)(or.d, {
                          name: Sr ? "minus" : "plus",
                          "aria-hidden": !0
                        })
                      })
                    })]
                  })]
                }, rr)
              }))
            })
          }, rr)
        }))]
      })
    }
    const bL = (0, pr.memo)((function(rr) {
      var Lr, tr;
      let {
        selectedTab: Sr
      } = rr;
      const wr = "characters" === Sr ? "skin" : Sr,
        {
          t: cr
        } = (0, Br.z)(),
        {
          userContext: ur,
          isUserContextUpdating: Hr
        } = (0, br.b)(),
        Er = (0, sr.c)(),
        {
          gameState: Yr
        } = (0, fr.q)(["gameState"]),
        [Fr, Jr] = (0, pr.useState)({}),
        Ar = (0, pr.useRef)(Fr);
      Ar.current = Fr;
      const [Ir, Xr] = (0, pr.useState)({}), [Qr, LL] = (0, pr.useState)(null), {
        previewEmote: tL,
        triggerEmote: bL
      } = (0, xr.e)(), kL = (0, pr.useRef)(Nr.t.reduce(((rr, Lr) => (rr[Lr] = (0, Zr.b)(Lr), rr)), {})), SL = (0, pr.useRef)(!1), RL = (0, pr.useRef)(null), NL = (0, pr.useRef)(tL);
      NL.current = tL;
      const yL = (0, pr.useRef)(null),
        qL = (0, pr.useRef)(null);

      function BL() {
        null !== yL.current && (clearTimeout(yL.current), yL.current = null);
        const rr = qL.current;
        null !== rr && (qL.current = null, (0, Ur.e)(ur, [
          ["emote", rr]
        ]))
      }

      function aL(rr, Lr, tr) {
        var pr, sr, Kr;
        kL.current = {
          ...kL.current,
          [rr]: Lr
        }, Er(), tr && ((0, Ur.e)(ur, [
          [rr, Lr]
        ]), LL(null));
        const Cr = (0, ar.j)(rr, Lr);
        if (null !== Cr && void 0 !== Cr && Cr.colourGroup && null !== (pr = Dr.b[Cr.cosmeticPack].colourGroups) && void 0 !== pr && null !== (sr = pr[Cr.colourGroup]) && void 0 !== sr && sr.showSwatchSelector) {
          const tr = (0, ar.g)(Lr);
          tr && Xr((Lr => ({
            ...Lr,
            [`${Cr.cosmeticPack}_${rr}_${Cr.colourGroup}`]: parseInt(tr[1])
          })))
        }
        null !== (Kr = RL.current) && void 0 !== Kr && Kr.isReady() && RL.current.updateCosmetic(rr, Lr)
      }

      function eL(rr) {
        Jr((Lr => {
          const tr = {
            ...Lr
          };
          return delete tr[rr], tr
        }))
      }

      function ZL(rr, Lr) {
        let {
          undoable: tr
        } = Lr;
        Object.keys(Fr).length > 0 && Jr({});
        const pr = (0, rL.g)(rr, kL.current, vL, ((rr, Lr) => (0, sL.g)(wL, rr, Lr)));
        tr ? pr.length > 0 && LL({
          kind: "worn",
          outfit: (0, vr.o)(kL.current)
        }) : LL(null);
        for (const [sr, Kr] of pr) aL(sr, Kr, !1);
        pr.length > 0 && (0, Ur.e)(ur, pr)
      }(0, jr.c)("cosmeticsUpdated", (rr => {
        let Lr = !1;
        for (const {
            local: tr,
            XK: pr,
            MK: sr
          }
          of rr) {
          if (!tr) return;
          Lr = !0, SL.current || aL(pr, sr, !1), Er()
        }
        Lr && (SL.current = !0)
      })), (0, pr.useEffect)((() => {
        if (!Hr) {
          for (const [rr, Lr] of Object.entries(ur.getPlayerCosmetics())) aL(rr, Lr, !1);
          Er()
        }
      }), [Hr]), (0, pr.useEffect)((() => () => {
        BL()
      }), []);
      const vL = ur.getOwnedCosmeticPacks(),
        wL = (0, sL.f)(ur.dailyDrop, vL),
        xL = (0, Or.usePurchasesAllowed)(),
        jL = ur.getPlayerRanks(),
        gL = ur === kr.NULL_USER_CONTEXT ? "" : ur.getPlayerName(),
        cL = null !== (Lr = null !== (tr = Fr.nameColour) && void 0 !== tr ? tr : ur.getPlayerCosmetics().nameColour) && void 0 !== Lr ? Lr : yr.e,
        lL = (0, pr.useMemo)((() => ({
          name: gL,
          ranks: jL,
          nameColour: cL
        })), [gL, jL, cL]),
        fL = Object.keys(ar.e[wr]).filter((rr => {
          const Lr = (0, ar.n)(wr, rr),
            tr = (0, Tr.y)(wr, rr, vL);
          return !(Lr.purchasable && !tr && !xL) && (Lr.clientSelectable || tr)
        })).sort(((rr, Lr) => {
          var tr, pr, sr, Kr;
          return (null !== (tr = null === (pr = (0, ar.j)(wr, rr)) || void 0 === pr ? void 0 : pr.clientIdx) && void 0 !== tr ? tr : 0) - (null !== (sr = null === (Kr = (0, ar.j)(wr, Lr)) || void 0 === Kr ? void 0 : Kr.clientIdx) && void 0 !== sr ? sr : 0)
        })),
        uL = new Map;
      for (const pr of fL) {
        var HL;
        const rr = null === (HL = (0, ar.j)(wr, pr)) || void 0 === HL ? void 0 : HL.cosmeticPack;
        uL.has(rr) || uL.set(rr, []), uL.get(rr).push(pr)
      }
      const EL = function(rr, Lr) {
          const tr = new Set,
            pr = new Set;
          for (const [sr, Kr] of Object.entries(ar.e[rr])) {
            if (void 0 === Kr.colourGroup) continue;
            const Cr = `${Kr.cosmeticPack}_${Kr.colourGroup}`;
            ((0, rL.k)(rr, sr, Lr) ? pr : tr).add(Cr)
          }
          return new Set([...tr].filter((rr => pr.has(rr))))
        }(wr, vL),
        YL = new Map;
      for (const [pr, sr] of uL) {
        const rr = [],
          Lr = new Map;
        for (const pr of sr) {
          var FL, iL;
          const tr = null !== (FL = null === (iL = (0, ar.j)(wr, pr)) || void 0 === iL ? void 0 : iL.colourGroup) && void 0 !== FL ? FL : null;
          Lr.has(tr) || (Lr.set(tr, []), rr.push(tr)), Lr.get(tr).push(pr)
        }
        const tr = rr.map((rr => {
          var tr;
          const sr = Lr.get(rr),
            Kr = rr ? null === (tr = Dr.b[pr].colourGroups) || void 0 === tr ? void 0 : tr[rr] : void 0,
            Cr = !0 === (null === Kr || void 0 === Kr ? void 0 : Kr.showSwatchSelector) && !EL.has(`${pr}_${rr}`);
          if (Cr && Kr) {
            var br;
            const Lr = null !== (br = Ir[`${pr}_${wr}_${rr}`]) && void 0 !== br ? br : (0, Dr.f)(Kr.colours);
            return {
              groupName: rr,
              showSwatch: Cr,
              cosmetics: sr.filter((rr => {
                const tr = (0, ar.g)(rr);
                return !tr || Lr.toString() === tr[1].toString()
              }))
            }
          }
          return {
            groupName: rr,
            cosmetics: sr,
            showSwatch: Cr
          }
        }));
        YL.set(pr, tr)
      }
      const nL = Array.from(uL.keys()),
        DL = new Map;
      for (const [pr, sr] of Object.entries(er.b)) {
        const rr = Dr.b[sr.cosmeticPack],
          Lr = (0, Tr.v)(sr.cosmetics, vL) || (0, rL.r)(sr.cosmetics, vL),
          tr = void 0 !== (0, rL.c)(pr);
        (rr.clientSelectable || tr || Lr) && ((!rr.purchasable && !tr || Lr || xL) && (DL.has(sr.cosmeticPack) || DL.set(sr.cosmeticPack, []), DL.get(sr.cosmeticPack).push([pr, sr])))
      }
      const TL = Array.from(DL.keys()),
        JL = xL ? (0, rL.i)(Sr, Fr, vL) : [],
        [WL, PL] = (0, pr.useState)(!1);

      function oL(rr, Lr) {
        const tr = Lr === kL.current[rr],
          pr = Fr[rr] === Lr,
          sr = (0, rL.k)(rr, Lr, vL),
          Kr = !sr && (0, sL.g)(wL, rr, Lr),
          Cr = sr || Kr,
          br = Cr || tr ? [] : function(rr, Lr, tr) {
            if ("cape" === rr) {
              const {
                needsSuperRankPerks: rr,
                rank: pr
              } = yr.k[Lr];
              return [...rr && !(0, qr.b)(tr) ? [qr.r.rank] : [], ...void 0 === pr || tr.includes(pr) ? [] : [pr]]
            }
            return "nameColour" !== rr || (0, Gr.se)(tr, Lr) ? [] : [qr.r.rank]
          }(rr, Lr, jL),
          kr = 0 === br.length;
        return (0, hr.jsx)(sL.d, {
          locked: Kr,
          children: (0, hr.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Rr()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: tr && !pr,
              TryingOnCharCustomPartWrapper: pr,
              DisabledCharCustomPartWrapper: !kr,
              CharCustomPartWrapperProfileEffect: "profileEffect" === rr
            }),
            onClick: () => {
              if (!kr) return tr = {
                XK: rr,
                MK: Lr,
                missingRanks: br,
                playerRanks: jL,
                canBuy: xL
              }, void Mr.NotificationProvider.showCustomPopup({
                body: rr => (0, hr.jsx)(zr, {
                  ...tr,
                  closePopup: rr
                }),
                disableExitButton: !0
              });
              var tr;
              if (Cr) Jr((tr => {
                if (tr[rr] === Lr) {
                  const Lr = {
                    ...tr
                  };
                  return delete Lr[rr], Lr
                }
                return {
                  ...tr,
                  [rr]: Lr
                }
              }));
              else {
                var pr;
                if (Fr[rr] && eL(rr), Lr === kL.current[rr]) return;
                null !== (pr = RL.current) && void 0 !== pr && pr.isReady() && aL(rr, Lr, !0)
              }
            },
            children: ["profileEffect" === rr ? (0, hr.jsx)(Wr.e, {
              profileEffect: Lr,
              name: ur.getPlayerName(),
              cosmetics: ur.getPlayerCosmetics()
            }) : (0, hr.jsx)(dr.e, {
              XK: rr,
              MK: Lr
            }), Cr && (0, hr.jsx)(or.d, {
              name: "lock",
              className: "LockedCosmeticIcon"
            })]
          })
        }, Lr)
      }
      return !WL && (JL.length > 0 || null !== Qr) && PL(!0), (0, hr.jsxs)("div", {
        className: "CharCustomisationBody",
        children: [("cape" === wr || "nameColour" === wr) && !(0, qr.b)(jL) && (0, hr.jsxs)("div", {
          className: "CharCustomisationBodyHeader",
          children: [(0, hr.jsx)(lr.f, {}), cr((0, lr.t)(Date.now()).unlockWithKey), xL && (0, hr.jsx)(gr.j, {
            onClick: () => {
              Vr()
            },
            children: cr("general:getItNow")
          })]
        }), (0, hr.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: ["characters" === Sr && (0, hr.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, (0, hr.jsx)(mr, {
              wornOutfit: (0, vr.o)(kL.current),
              onApply: rr => {
                ZL(rr, {
                  undoable: !0
                })
              },
              onOverwrite: (rr, Lr) => {
                LL({
                  kind: "slot",
                  slot: rr,
                  outfit: Lr
                })
              },
              onDelete: rr => {
                LL((Lr => "slot" === (null === Lr || void 0 === Lr ? void 0 : Lr.kind) && Lr.slot === rr ? null : Lr))
              }
            }), TL.map((rr => {
              const Lr = DL.get(rr);
              return (0, hr.jsxs)(KL, {
                pack: rr,
                ownedPacks: vL,
                showStoreLink: !Dr.m.includes(rr) && Lr.some((rr => {
                  let [Lr, {
                    cosmetics: tr
                  }] = rr;
                  const pr = (0, rL.c)(Lr);
                  return (0, rL.m)(tr, vL) && void 0 !== pr && (0, rL.n)(pr, vL)
                })),
                children: [(0, hr.jsx)("div", {
                  className: "CharacterPresetsGrid",
                  children: Lr.map((rr => {
                    let [Lr, {
                      cosmetics: tr
                    }] = rr;
                    const pr = (0, rL.m)(tr, vL),
                      sr = !pr && (0, sL.i)(wL, tr),
                      Kr = pr || sr,
                      Cr = (0, vr.e)(tr, Fr),
                      br = !Cr && (0, vr.e)(tr, kL.current);
                    return (0, hr.jsx)(sL.d, {
                      locked: sr,
                      children: (0, hr.jsxs)("div", {
                        "data-pad-focusable": !0,
                        className: Rr()("CharacterPresetCard", {
                          CharacterPresetCardActive: br,
                          CharacterPresetCardTryingOn: Cr
                        }),
                        onClick: () => {
                          Kr && !(0, rL.r)(tr, vL) ? function(rr) {
                            (0, vr.e)(rr, Fr) ? Jr({}): Jr({
                              ...rr
                            })
                          }(tr) : ZL(tr, {
                            undoable: !0
                          })
                        },
                        children: [(0, hr.jsx)("div", {
                          className: "CharacterPresetCardPreview",
                          style: {
                            backgroundImage: `url(${(0,Pr.h)(Lr)})`
                          }
                        }), Kr && (0, hr.jsx)(or.d, {
                          name: "lock",
                          className: "LockedCosmeticIcon"
                        })]
                      })
                    }, Lr)
                  }))
                }), Lr.map((rr => {
                  let [Lr, {
                    cosmetics: tr
                  }] = rr;
                  return (0, rL.r)(tr, vL) && (0, hr.jsx)("div", {
                    className: "CosmeticPackGroupItems",
                    children: (0, rL.b)(tr).map((rr => {
                      let [Lr, tr] = rr;
                      return oL(Lr, tr)
                    }))
                  }, Lr)
                }))]
              }, rr)
            }))]
          }), "emote" === Sr && (0, hr.jsx)(CL, {
            equippedEmoteIds: (0, Zr.g)(kL.current.emote),
            ownedPacks: vL,
            canBuy: xL,
            onUpdateLoadout: rr => {
              const Lr = (0, Zr.i)(rr);
              var tr;
              kL.current = {
                ...kL.current,
                emote: Lr
              }, ur.setPlayerCosmetics("emote", Lr), Er(), tr = Lr, qL.current = tr, null !== yL.current && clearTimeout(yL.current), yL.current = setTimeout(BL, 350)
            },
            onEmoteSelected: bL,
            onEquipPreviewSkin: () => {
              ! function(rr, Lr) {
                for (const tr of Nr.t)(0, er.c)(tr) && rr(tr, "skin" === tr ? "skin_preview" : `${tr}_none`, !1);
                Lr()
              }(aL, Er)
            }
          }), "characters" !== Sr && "emote" !== Sr && (0, hr.jsxs)("div", {
            className: "CharCustomisPartSelectorWrapper",
            children: [!1, nL.map((rr => {
              const Lr = YL.get(rr);
              return (0, hr.jsx)(KL, {
                pack: rr,
                ownedPacks: vL,
                children: Lr.map((Lr => {
                  var tr;
                  let {
                    groupName: pr,
                    cosmetics: sr,
                    showSwatch: Kr
                  } = Lr;
                  const Cr = pr ? null === (tr = Dr.b[rr].colourGroups) || void 0 === tr ? void 0 : tr[pr] : void 0,
                    br = `${rr}_${wr}_${pr}`;
                  return (0, hr.jsxs)("div", {
                    className: "CosmeticPackGroupItems",
                    children: [Kr && Cr && (0, hr.jsx)("div", {
                      className: "CosmeticColorSwatchCell",
                      children: [...Cr.colours.map(((rr, Lr) => ({
                        color: rr,
                        index: Lr
                      })))].sort(((rr, Lr) => rr.color.order - Lr.color.order)).map((Lr => {
                        var tr;
                        let {
                          color: sr,
                          index: Kr
                        } = Lr;
                        return (0, hr.jsx)("div", {
                          className: Rr()("CosmeticColorOption", {
                            CosmeticColorOptionSelected: (null !== (tr = Ir[br]) && void 0 !== tr ? tr : (0, Dr.f)(Cr.colours)) === Kr
                          }),
                          style: {
                            backgroundColor: `rgb(${sr.rbg.join(",")})`
                          },
                          onClick: () => {
                            var Lr;
                            Xr((rr => ({
                              ...rr,
                              [br]: Kr
                            })));
                            const tr = Fr[wr],
                              sr = tr ? (0, ar.j)(wr, tr) : null,
                              Cr = (null === sr || void 0 === sr ? void 0 : sr.cosmeticPack) === rr,
                              kr = Cr ? tr : kL.current[wr],
                              Sr = Cr ? sr : (0, ar.j)(wr, kr);
                            if ((null === Sr || void 0 === Sr ? void 0 : Sr.cosmeticPack) !== rr) return;
                            if ((null !== (Lr = null === Sr || void 0 === Sr ? void 0 : Sr.colourGroup) && void 0 !== Lr ? Lr : null) !== pr) return;
                            const Rr = (0, ar.g)(kr);
                            if (Rr) {
                              const rr = `${wr}_${Rr[0]}_${Kr}`;
                              (0, rL.k)(wr, rr, vL) || (0, sL.g)(wL, wr, rr) ? Jr((Lr => ({
                                ...Lr,
                                [wr]: rr
                              }))): (Cr && eL(wr), aL(wr, rr, !0))
                            }
                          }
                        }, sr.rbg.join())
                      }))
                    }), sr.map((rr => oL(wr, rr)))]
                  }, null !== pr && void 0 !== pr ? pr : "ungrouped")
                }))
              }, rr)
            }))]
          }), (0, hr.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [(0, hr.jsx)(nr.CharacterPreview, {
              ref: RL,
              forcedCosmetics: Fr,
              zR: tL.id,
              emotePlaySeq: tL.seq,
              nametag: lL,
              onReady: () => {
                for (const rr of Nr.t) aL(rr, kL.current[rr], !1)
              },
              onDrawn: rr => {
                var Lr, tr;
                const pr = null === (Lr = RL.current) || void 0 === Lr || null === (tr = Lr.getDevTools()) || void 0 === tr ? void 0 : tr.canvas(),
                  sr = (rr, Lr) => 0 === Object.keys(Ar.current).length && JSON.stringify(ur.getPlayerCosmetics()) === rr && NL.current.seq === Lr.seq && null === NL.current.id,
                  br = JSON.stringify(ur.getPlayerCosmetics()),
                  kr = NL.current;
                if (!Kr.k || !rr || void 0 === pr || !sr(br, kr)) return;
                const Sr = (0, Cr.f)(ur),
                  Rr = RL.current;
                Rr.setNametagShown(!1), (0, Cr.c)(pr, Sr, (() => sr(br, kr))).catch((rr => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", rr)
                })).finally((() => {
                  Rr.setNametagShown(!0)
                }))
              }
            }), WL && (0, hr.jsxs)("div", {
              className: "CharCustomisationPreviewActions",
              children: [JL.length > 0 && (0, hr.jsx)(pL, {
                gets: JL
              }), Qr && (0, hr.jsxs)(gr.d, {
                className: "CharCustomisationUndo",
                onClick: () => {
                  "worn" === Qr.kind ? ZL(Qr.outfit, {
                    undoable: !1
                  }) : (ir.save(Qr.slot, Qr.outfit), LL(null))
                },
                children: [(0, hr.jsx)(or.d, {
                  name: "rotate-left"
                }), cr("general:undo")]
              })]
            })]
          })]
        })]
      })
    }))
  },
  54576: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CharacterPreview: () => Br
    });
    var pr = tr(72),
      sr = tr(4122),
      Kr = tr(1378),
      Cr = tr(3846),
      br = tr(36010),
      kr = tr(5192),
      Sr = tr(4648),
      Rr = tr(1423);
    let Nr = null;
    const yr = [],
      qr = .6 * Math.PI,
      Br = (0, pr.memo)((0, pr.forwardRef)((function(rr, Lr) {
        let {
          onReady: tr,
          onDrawn: Br,
          onSetupFailed: ar,
          owner: er = "other",
          framing: Zr = "player",
          forcedCosmetics: vr,
          zR: wr,
          emotePlaySeq: xr,
          turntableFromYaw: jr = null,
          nametag: gr
        } = rr;
        const cr = (0, pr.useRef)(null),
          {
            width: lr,
            height: fr
          } = (0, sr.c)(cr),
          ur = (0, pr.useRef)({
            width: lr,
            height: fr
          });
        ur.current = {
          width: lr,
          height: fr
        };
        const Hr = (0, pr.useRef)(null),
          Er = (0, pr.useRef)({}),
          Yr = (0, pr.useRef)({}),
          [Fr, ir] = (0, pr.useState)(!1),
          nr = (0, pr.useRef)(tr);
        nr.current = tr;
        const Dr = (0, pr.useRef)(Br);
        Dr.current = Br;
        const Tr = (0, pr.useRef)(ar);
        Tr.current = ar;
        const Jr = (0, pr.useRef)(null),
          Wr = (0, pr.useRef)(!1),
          Pr = (0, pr.useRef)(gr);
        Pr.current = gr;
        const or = (0, pr.useRef)(!0),
          Or = (0, pr.useRef)(!1),
          Ar = (0, pr.useCallback)((() => {
            const rr = Hr.current;
            if (!rr || !Dr.current || Wr.current || !Or.current) return;
            const Lr = {};
            Jr.current = Lr, queueMicrotask((() => {
              if (Jr.current !== Lr) return;
              const tr = Promise.all(Kr.t.map((Lr => rr.untilDrawn(Lr)))).then((() => !0), (rr => (console.error("Failed to draw the character preview", rr), !1))),
                pr = new Promise((rr => {
                  setTimeout((() => {
                    rr(!1)
                  }), 1e4)
                }));
              Promise.race([tr, pr]).then((tr => {
                const pr = Dr.current;
                Hr.current === rr && Jr.current === Lr && !Wr.current && pr && (Wr.current = !0, pr(tr))
              }))
            }))
          }), []);
        return (0, pr.useImperativeHandle)(Lr, (() => {
          const rr = (rr, Lr) => {
            var tr;
            (Er.current[rr] = Lr, null !== vr && void 0 !== vr && vr[rr]) || (null === (tr = Hr.current) || void 0 === tr || tr.setCosmetic(rr, Lr), Ar())
          };
          return {
            updateCosmetic: rr,
            setAllCosmetics(Lr) {
              for (const pr of Kr.t) {
                var tr;
                rr(pr, null !== (tr = Lr[pr]) && void 0 !== tr ? tr : (0, Cr.b)(pr))
              }
            },
            isReady() {
              var rr, Lr;
              return null !== (rr = null === (Lr = Hr.current) || void 0 === Lr ? void 0 : Lr.isReady()) && void 0 !== rr && rr
            },
            resetCamera() {
              var rr;
              null === (rr = Hr.current) || void 0 === rr || rr.resetCamera()
            },
            setOrbit(rr) {
              var Lr;
              null === (Lr = Hr.current) || void 0 === Lr || Lr.setOrbit(rr)
            },
            turnCamera(rr) {
              var Lr;
              const tr = br.e[Zr];
              null === (Lr = Hr.current) || void 0 === Lr || Lr.setOrbit({
                ...tr,
                yaw: tr.yaw + rr
              })
            },
            async ensureReadyForCapture(rr) {
              var Lr;
              await (null === (Lr = Hr.current) || void 0 === Lr ? void 0 : Lr.untilDrawn(rr))
            },
            getDevTools() {
              var rr;
              return null !== (rr = Hr.current) && void 0 !== rr && rr.isReady() ? Hr.current.dev : null
            },
            setNametagShown(rr) {
              var Lr, tr;
              or.current = rr, null === (Lr = Hr.current) || void 0 === Lr || Lr.setNametag(rr && null !== (tr = Pr.current) && void 0 !== tr ? tr : null)
            }
          }
        }), [vr, Zr, Ar]), (0, pr.useEffect)((() => {
          const rr = kr.d.register(er);
          let Lr = !0;
          const tr = rr => {
            const tr = Hr.current,
              pr = br.i.openCharacter(cr.current, Zr);
            if (Hr.current = pr, Nr = pr, tr) {
              tr.close();
              const {
                width: rr,
                height: Lr
              } = ur.current;
              rr > 0 && Lr > 0 && pr.resize(rr, Lr)
            }
            Yr.current = {}, ir(!1), pr.ready.then((() => {
              if (Lr && Hr.current === pr)
                if (ir(!0), rr) {
                  pr.resetCamera();
                  for (const rr of Kr.t) {
                    var tr;
                    pr.setCosmetic(rr, null !== (tr = Er.current[rr]) && void 0 !== tr ? tr : (0, Cr.b)(rr))
                  }
                } else nr.current()
            })).catch((rr => {
              var tr;
              (console.error("Failed to set up the character preview", rr), Lr && Hr.current === pr) && (null === (tr = Tr.current) || void 0 === tr || tr.call(Tr))
            }))
          };
          tr(!1);
          const pr = {
            reopen: () => {
              tr(!0)
            }
          };
          return yr.push(pr), () => {
            Lr = !1, rr();
            const tr = Hr.current;
            Nr === tr && (tr.resetCamera(), Nr = null), tr.close(), Hr.current = null;
            const sr = yr.indexOf(pr);
            if (yr.splice(sr, 1), sr === yr.length && sr > 0) {
              const rr = yr[sr - 1];
              queueMicrotask((() => {
                yr.at(-1) === rr && null === Nr && br.i.sharesCharacter() && rr.reopen()
              }))
            }
          }
        }), []), (0, pr.useEffect)((() => {
          lr <= 0 || fr <= 0 || Hr.current.resize(lr, fr)
        }), [lr, fr]), (0, pr.useEffect)((() => {
          if (!Fr) return;
          const rr = Yr.current;
          for (const Lr of Kr.t) {
            const tr = null === vr || void 0 === vr ? void 0 : vr[Lr],
              pr = rr[Lr];
            tr && tr !== pr ? Hr.current.setCosmetic(Lr, tr) : !tr && pr && Er.current[Lr] && Hr.current.setCosmetic(Lr, Er.current[Lr])
          }
          Yr.current = {
            ...vr
          }, Or.current = !0, Ar()
        }), [vr, Fr, Ar]), (0, pr.useEffect)((() => {
          Fr && Hr.current.playEmote(null !== wr && void 0 !== wr ? wr : null)
        }), [wr, xr, Fr]), (0, pr.useEffect)((() => {
          Fr && or.current && Hr.current.setNametag(null !== gr && void 0 !== gr ? gr : null)
        }), [gr, Fr]), (0, pr.useEffect)((() => {
          if (!Fr || null === jr) return;
          const rr = Hr.current,
            {
              pitch: Lr,
              radius: tr
            } = br.e[Zr];
          if ((0, Sr.e)()) return rr.setOrbit({
            yaw: jr + qr,
            pitch: Lr,
            radius: tr
          }), () => {
            Nr === rr && rr.resetCamera()
          };
          const pr = performance.now();
          let sr = 0;
          const Kr = Cr => {
            Hr.current === rr && (rr.setOrbit({
              yaw: jr + (Cr - pr) / 6e3 * 2 * Math.PI,
              pitch: Lr,
              radius: tr
            }), sr = requestAnimationFrame(Kr))
          };
          return sr = requestAnimationFrame(Kr), () => {
            cancelAnimationFrame(sr), Nr === rr && rr.resetCamera()
          }
        }), [Fr, jr]), (0, Rr.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: cr
        })
      })))
  },
  36047: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => yr,
      f: () => Sr,
      g: () => Rr,
      i: () => Nr
    });
    var pr = tr(3834),
      sr = tr(3837),
      Kr = tr(1595),
      Cr = tr(1317),
      br = tr(1239),
      kr = tr(1423);

    function Sr(rr, Lr) {
      return null === rr ? null : {
        collected: new Set(rr.collected),
        ownedPacks: Lr
      }
    }

    function Rr(rr, Lr, tr) {
      return null !== rr && !(0, pr.f)(sr.e, Lr, tr, rr.collected, rr.ownedPacks)
    }

    function Nr(rr, Lr) {
      return Object.entries(Lr).some((Lr => {
        let [tr, pr] = Lr;
        return Rr(rr, tr, pr)
      }))
    }

    function yr(rr) {
      let {
        locked: Lr,
        children: tr
      } = rr;
      return Lr ? (0, kr.jsx)(qr, {
        children: tr
      }) : tr
    }

    function qr(rr) {
      var Lr;
      let {
        children: tr
      } = rr;
      const {
        t: pr
      } = (0, Cr.z)(), {
        userContext: sr
      } = (0, br.b)(), Sr = null !== (Lr = sr.dailyDrop) && void 0 !== Lr && Lr.hidden ? pr("dailyDrop:lockedFromHidden") : pr("dailyDrop:lockedFrom");
      return (0, kr.jsx)(Kr.i, {
        tooltipInner: (0, kr.jsx)(kr.Fragment, {
          children: Sr
        }),
        children: tr
      })
    }
  },
  36040: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(2237),
      sr = tr(1716);
    const Kr = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(rr, Lr) {
        rr !== this.userContext && this.sendHeld(), this.userContext = rr;
        for (const [pr, sr] of Lr) this.pending.set(pr, sr);
        if (null !== this.timer) return;
        const tr = this.lastSentAt + 1100 - Date.now();
        tr <= 0 ? this.send(rr) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), tr), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(rr) {
        const Lr = Array.from(this.pending, (rr => {
          let [Lr, tr] = rr;
          return {
            XK: Lr,
            MK: tr
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), sr.c.updateCosmetics(rr, Lr).catch((rr => {
          console.error("Failed to update cosmetics", rr)
        }))
      }
    };

    function Cr(rr, Lr) {
      for (const [tr, pr] of Lr) rr.setPlayerCosmetics(tr, pr);
      if (null === pr.gameBridge.latest("connectedGame").websocketUrl) Kr.save(rr, Lr);
      else
        for (const [tr, sr] of Lr) pr.gameBridge.send("updateMyCosmetic", {
          XK: tr,
          MK: sr
        })
    }
  },
  36042: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      c: () => Br,
      g: () => Rr,
      i: () => Zr,
      k: () => Sr,
      m: () => Nr,
      n: () => ar,
      r: () => qr
    });
    var pr = tr(3293),
      sr = tr(1773),
      Kr = tr(3299),
      Cr = tr(1781),
      br = tr(36044),
      kr = tr(1378);

    function Sr(rr, Lr, tr) {
      return !(0, pr.s)(rr, Lr) && !(0, pr.y)(rr, Lr, tr)
    }

    function Rr(rr, Lr, tr, pr) {
      return Object.entries(rr).filter((rr => {
        let [sr, Kr] = rr;
        return Lr[sr] !== Kr && !Sr(sr, Kr, tr) && !pr(sr, Kr)
      }))
    }

    function Nr(rr, Lr) {
      return !(0, pr.v)(rr, Lr)
    }

    function yr(rr) {
      return Object.entries(rr).filter((rr => {
        let [Lr, tr] = rr;
        return !(0, pr.s)(Lr, tr)
      }))
    }

    function qr(rr, Lr) {
      return Nr(rr, Lr) && yr(rr).some((rr => {
        let [tr, sr] = rr;
        return (0, pr.y)(tr, sr, Lr)
      }))
    }

    function Br(rr) {
      return sr.j.find((Lr => (0, sr.c)(Lr) === rr))
    }

    function ar(rr, Lr) {
      return sr.o.includes(rr) && null === (0, pr.o)(rr, Lr)
    }

    function er(rr, Lr, tr) {
      var sr;
      if (!Sr(rr, Lr, tr)) return null;
      const Cr = (0, Kr.j)(rr, Lr).cosmeticPack;
      return ar(Cr, tr) ? Cr : null !== (sr = (0, pr.i)(rr, Lr).find((rr => ar(rr, tr)))) && void 0 !== sr ? sr : null
    }

    function Zr(rr, Lr, tr) {
      const Kr = function(rr, Lr) {
          for (const [sr, Kr] of Object.entries(Cr.b)) {
            var tr;
            if (!(0, br.e)(Kr.cosmetics, rr) || !Nr(Kr.cosmetics, Lr)) continue;
            const Cr = null !== (tr = Br(sr)) && void 0 !== tr ? tr : Kr.cosmeticPack;
            if (Object.entries(Kr.cosmetics).every((rr => {
                let [tr, sr] = rr;
                return !Sr(tr, sr, Lr) || (0, pr.e)(Cr, tr, sr)
              })) && ar(Cr, Lr)) return Cr
          }
          return null
        }(Lr, tr),
        Rr = null === Kr ? [] : [{
          kind: "characters",
          pack: Kr
        }],
        yr = "characters" === rr ? kr.t : [rr, ...kr.t.filter((Lr => Lr !== rr))];
      for (const Cr of yr) {
        const rr = Lr[Cr];
        if (void 0 === rr || null !== Kr && (0, pr.e)(Kr, Cr, rr)) continue;
        const br = er(Cr, rr, tr);
        if (null === br) continue;
        const kr = void 0 === (0, sr.c)(br) ? -1 : Rr.findIndex((rr => rr.pack === br)); - 1 === kr ? Rr.push({
          kind: Cr,
          pack: br
        }) : Rr[kr] = {
          kind: "characters",
          pack: br
        }
      }
      return Rr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);