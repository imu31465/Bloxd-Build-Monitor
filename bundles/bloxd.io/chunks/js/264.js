export const id = 264;
export const ids = [264];
export const modules = {
  53187: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      CharacterCustomisationUI: () => zW
    });
    var mr = or(68),
      xr = or(3695),
      Vr = or(5819),
      Zr = or(5798),
      dr = or(1267),
      Rr = or(1270),
      gr = or(1247),
      Xr = or.n(gr),
      nr = or(727),
      Sr = or(682),
      Er = or(675),
      Br = or(412),
      Nr = or(1329),
      Ur = or(2950),
      zr = or(1856),
      Dr = or(4217),
      pr = or(6422),
      Kr = or(4528),
      Lr = or(2376),
      lr = or(1733),
      Qr = or(3855),
      Fr = or(20),
      ar = or(53194),
      Cr = or(1854),
      Ar = or(2944),
      fr = or(4489),
      wr = or(2873),
      Or = or(1644);
    or(37486), or(37476), or(4537);
    Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
    or(4726);
    var kr = or(2406),
      hr = or(4565),
      cr = or(3880),
      br = or(4282),
      Gr = or(1793),
      tr = or(1933);
    class er {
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
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
        return rr.map(((rr, or) => {
          var mr, xr;
          return null !== (mr = null !== (xr = this.slots.get(or)) && void 0 !== xr ? xr : Wr.get(or)) && void 0 !== mr ? mr : rr
        }))
      }
    }
    class Ir extends br.d {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new er;
        super("saved outfits", (async Wr => {
          const or = rr.isFor(Wr.whamm),
            mr = new Map(rr.slots),
            xr = await Gr.e.getSavedOutfits(Wr);
          return or ? rr.overlay(xr, mr) : xr
        })), this.unsaved = rr, this.started = !1, this.sending = !1
      }
      ensureLoaded() {
        if (this.started) {
          if (!this.getState().failed) return
        } else this.started = !0, this.watchAccount();
        this.refresh()
      }
      save(rr, Wr) {
        var or, mr;
        (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(rr)) || this.unsaved.before.set(rr, null !== (or = null === (mr = this.getState().data) || void 0 === mr ? void 0 : mr[rr]) && void 0 !== or ? or : {});
        this.unsaved.slots.set(rr, Wr), this.update((or => or.map(((or, mr) => mr === rr ? Wr : or)))), this.sending || this.sendUnsaved()
      }
      clear(rr) {
        this.save(rr, {})
      }
      async sendUnsaved() {
        this.sending = !0;
        let rr = !1;
        for (; this.unsaved.slots.size > 0;) {
          const or = new Map(this.unsaved.slots);
          let mr = this.getState().accountId;
          try {
            const rr = await Rr.userContextManager.getCurrentUserContext();
            if (mr = rr.whamm, this.unsaved.moveTo(rr.whamm), 0 === this.unsaved.slots.size) {
              this.refresh();
              break
            }
            const {
              accountId: Wr,
              data: xr
            } = this.getState();
            let Vr = xr;
            Wr === rr.whamm && null !== Vr || (Vr = this.unsaved.overlay(await Gr.e.getSavedOutfits(rr)), this.refresh()), await Gr.e.setSavedOutfits(rr, Vr), this.unsaved.isFor(rr.whamm) && Vr.forEach(((rr, Wr) => {
              const mr = this.unsaved.slots.get(Wr);
              void 0 === mr || mr === or.get(Wr) ? this.unsaved.before.delete(Wr) : this.unsaved.before.set(Wr, rr)
            }))
          } catch (Wr) {
            if (console.error("Failed to save outfits", Wr), this.getState().accountId === mr && [...this.unsaved.slots].every((rr => {
                let [Wr, mr] = rr;
                return or.get(Wr) === mr
              }))) {
              const Wr = [...or.values()].every(pr.i);
              tr.i.showMessage({
                translationKey: Wr ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
              });
              const mr = new Map(this.unsaved.before);
              this.unsaved.before.clear(), this.update((rr => rr.map(((rr, Wr) => {
                var or;
                return null !== (or = mr.get(Wr)) && void 0 !== or ? or : rr
              })))), rr = !0
            }
          }
          for (const [rr, Wr] of or) this.unsaved.slots.get(rr) === Wr && this.unsaved.slots.delete(rr)
        }
        this.sending = !1, rr && this.refresh()
      }
    }
    const vr = new Ir;
    var Mr = or(1604),
      Jr = or(1425);

    function qr(rr) {
      let {
        wornOutfit: Wr,
        onApply: or
      } = rr;
      const {
        t: xr
      } = (0, Nr.v)(), {
        accountId: Vr,
        data: Zr
      } = (0, br.h)(vr, !1), {
        userContext: Rr
      } = (0, dr.d)();

      function gr(rr) {
        var or;
        (0, pr.c)(null !== (or = vr.getState().data) && void 0 !== or ? or : [], Wr, rr) ? tr.i.showMessage({
          translationKey: "homePage:outfitAlreadySaved"
        }): vr.save(rr, Wr)
      }
      return (0, mr.useEffect)((() => {
        vr.ensureLoaded()
      }), []), null === Zr || Vr !== Rr.whamm ? null : (0, Jr.jsxs)("div", {
        className: "CharCustomisationGroup SavedOutfits",
        children: [(0, Jr.jsx)("div", {
          className: "CharCustomisationGroupLabel",
          children: xr("homePage:myOutfits")
        }), (0, Jr.jsx)("div", {
          className: "CharacterPresetsGrid SavedOutfitsGrid",
          children: Zr.map(((rr, mr) => {
            const Zr = (0, pr.i)(rr);
            return (0, Jr.jsxs)("div", {
              className: Xr()("SavedOutfitSlot", {
                SavedOutfitSlotFilled: !Zr
              }),
              children: [(0, Jr.jsxs)("div", {
                ...(0, lr.lb)(),
                role: Zr ? "button" : "link",
                "data-pad-focusable": !0,
                className: Xr()("CharacterPresetCard SavedOutfitCard", {
                  SavedOutfitCardEmpty: Zr,
                  CharacterPresetCardActive: !Zr && (0, pr.d)(rr, Wr)
                }),
                onClick: () => {
                  Zr ? gr(mr) : or(rr)
                },
                children: [Zr && (0, Jr.jsxs)(Jr.Fragment, {
                  children: [(0, Jr.jsx)(Or.e, {
                    name: "plus"
                  }), xr("homePage:saveOutfit")]
                }), !Zr && (0, Jr.jsxs)(Jr.Fragment, {
                  children: [(0, Jr.jsx)("div", {
                    className: "SavedOutfitCardPicture",
                    children: (0, Jr.jsx)(cr.e, {
                      cosmetics: rr
                    })
                  }), (0, Jr.jsx)(lr.cb, {
                    padSecondaryLabelKey: "homePage:saveOutfit",
                    stopPropagation: !0,
                    onClick: () => {
                      (0, pr.d)(Wr, rr) || gr(mr)
                    },
                    children: xr("general:save")
                  })]
                })]
              }), !Zr && (0, Jr.jsx)("button", {
                type: "button",
                className: "SavedOutfitDeleteButton",
                "data-pad-destructive": !0,
                "aria-label": xr("general:delete"),
                title: xr("general:delete"),
                onClick: () => {
                  !async function(rr, Wr) {
                    const or = await Mr.NotificationProvider.showPromptPopup({
                        title: "homePage:deleteOutfitConfirm",
                        confirmText: "general:delete",
                        cancelText: "general:cancel",
                        destructive: !0
                      }).getResult(),
                      {
                        accountId: mr,
                        data: xr
                      } = vr.getState();
                    !0 === or && mr === Vr && null !== xr && (0, pr.g)(xr[rr], Wr) && vr.clear(rr)
                  }(mr, rr)
                },
                children: (0, Jr.jsx)(Or.e, {
                  name: "trash-can"
                })
              })]
            }, mr)
          }))
        })]
      })
    }
    var Hr = or(423),
      ur = or(1613),
      Tr = or(2865);

    function Yr() {
      (0, Tr.n)({
        mode: "self",
        source: "characterCustomisation",
        openItem: "superRank"
      })
    }

    function sr(rr) {
      let {
        OV: Wr,
        kV: or,
        missingRanks: mr,
        playerRanks: xr,
        canBuy: Vr,
        closePopup: Zr
      } = rr;
      const {
        t: dr
      } = (0, Nr.v)(), Rr = (0, Qr.w)(Date.now()), gr = Er.s.find((rr => xr.includes(rr.rank))), Xr = dr((void 0 === gr ? Rr : (0, Qr.q)(gr.id)).nameKey), {
        title: nr,
        subtitle: Br,
        textOpts: Ur,
        soldRankUnlocks: zr
      } = function(rr, Wr, or, mr) {
        const xr = rr.find((rr => !(0, Er.j)(Er.s, rr)));
        if (void 0 === xr) return {
          title: or.unlockWithKey,
          soldRankUnlocks: !0
        };
        if ("youtuber" === xr) return {
          title: "homePage:youtuberCape",
          subtitle: "homePage:youtuberCapeHow",
          textOpts: {
            subtitle: {
              tierRank: mr
            }
          },
          soldRankUnlocks: !1
        };
        const Vr = {
          rank: Sr.k[xr].chatTag[0].str
        };
        return {
          title: "homePage:creatorCape",
          subtitle: Wr.some(Sr.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
          textOpts: {
            title: Vr,
            subtitle: {
              ...Vr,
              tierRank: mr
            }
          },
          soldRankUnlocks: !1
        }
      }(mr, xr, Rr, Xr), Dr = Vr && zr;
      return (0, Jr.jsx)(ur.j, {
        className: "RankLockedCosmeticPopup",
        title: nr,
        subtitle: Br,
        textOpts: Ur,
        confirm: Dr ? {
          text: "general:getItNow",
          onClick: () => {
            Zr(), Yr()
          }
        } : {
          text: "general:ok",
          onClick: Zr
        },
        cancel: Dr ? {
          text: "general:cancel",
          onClick: Zr
        } : void 0,
        children: (0, Jr.jsx)("div", {
          className: "RankLockedCosmeticPicture",
          children: (0, Jr.jsx)(hr.e, {
            OV: Wr,
            kV: or
          })
        })
      })
    }
    var yr = or(37520),
      ir = or(4193);

    function Pr(rr, Wr) {
      const or = (0, Ur.m)(rr, Wr);
      return void 0 === (null === or || void 0 === or ? void 0 : or.colourGroup) ? null : `${or.cosmeticPack}_${rr}_${or.colourGroup}`
    }

    function jr(rr, Wr) {
      const or = new Set,
        mr = new Set;
      for (const xr of Object.keys(Ur.g[rr])) {
        const Vr = Pr(rr, xr);
        null !== Vr && ((0, ir.x)(rr, xr, Wr) ? mr : or).add(Vr)
      }
      return new Set([...or].filter((rr => mr.has(rr))))
    }

    function rW(rr, Wr, or) {
      var mr;
      const xr = (0, Ur.m)(rr, Wr);
      if (void 0 === (null === xr || void 0 === xr ? void 0 : xr.colourGroup)) return null;
      const Vr = null === (mr = Cr.d[xr.cosmeticPack].colourGroups) || void 0 === mr ? void 0 : mr[xr.colourGroup];
      return !0 !== (null === Vr || void 0 === Vr ? void 0 : Vr.showSwatchSelector) || or.has(Pr(rr, Wr)) ? null : Vr
    }

    function WW(rr, Wr, or, mr) {
      const xr = (0, Ur.q)(rr, Wr),
        Vr = (0, Ar.F)(rr, Wr, or);
      return !(xr.purchasable && !Vr && !mr) && (xr.clientSelectable || Vr)
    }

    function oW(rr, Wr, or, mr) {
      const xr = jr(rr, Wr),
        Vr = [],
        Zr = Object.keys(Ur.g[rr]).sort(((Wr, or) => {
          var mr, xr, Vr, Zr;
          return (null !== (mr = null === (xr = (0, Ur.m)(rr, Wr)) || void 0 === xr ? void 0 : xr.clientIdx) && void 0 !== mr ? mr : 0) - (null !== (Vr = null === (Zr = (0, Ur.m)(rr, or)) || void 0 === Zr ? void 0 : Zr.clientIdx) && void 0 !== Vr ? Vr : 0)
        }));
      for (const Rr of Zr) {
        var dr;
        if (!WW(rr, Rr, Wr, or)) continue;
        const Zr = rW(rr, Rr, xr),
          gr = (0, Ur.i)(Rr);
        if (null === Zr || !gr) {
          Vr.push({
            kV: Rr,
            hasColours: !1
          });
          continue
        }
        const Xr = (0, Cr.j)(Zr.colours),
          nr = null !== (dr = mr[Pr(rr, Rr)]) && void 0 !== dr ? dr : Xr;
        (null === (0, Ur.m)(rr, `${rr}_${gr[0]}_${nr}`) ? Xr : nr).toString() === gr[1].toString() && Vr.push({
          kV: Rr,
          hasColours: !0
        })
      }
      return Vr
    }
    const mW = CSS.supports("content-visibility", "auto");

    function xW(rr, Wr, or) {
      const xr = (0, mr.useRef)(null),
        Vr = (0, mr.useRef)(new Map),
        Zr = (0, mr.useRef)(null),
        dr = (0, mr.useRef)(null),
        [Rr, gr] = (0, mr.useState)(new Set);

      function Xr() {
        null !== dr.current && (cancelAnimationFrame(dr.current), dr.current = null)
      }

      function nr(rr, Wr, or) {
        if (0 === or) return void(dr.current = null);
        const mr = xr.current,
          Vr = mr.scrollTop;
        mr.scrollTop += rr.getBoundingClientRect().top - mr.getBoundingClientRect().top;
        const Zr = mr.scrollTop === Vr ? Wr + 1 : 0;
        dr.current = Zr > 2 ? null : requestAnimationFrame((() => {
          nr(rr, Zr, or - 1)
        }))
      }
      return (0, mr.useEffect)((() => {
        if (mW) return;
        const rr = new Map;
        for (const [or, mr] of Vr.current) rr.set(mr, or);
        const Wr = new IntersectionObserver((Wr => {
          const or = Wr.filter((rr => rr.isIntersecting));
          or.length > 0 && gr((Wr => {
            const mr = new Set(Wr);
            for (const xr of or) mr.add(rr.get(xr.target));
            return mr
          }))
        }), {
          root: xr.current,
          rootMargin: "100% 0px"
        });
        for (const or of rr.keys()) Wr.observe(or);
        return () => {
          Wr.disconnect()
        }
      }), [rr]), (0, mr.useLayoutEffect)((() => {
        var mr;
        const xr = 0 === Wr.seq ? rr[0] : rr.includes(Wr.tab) ? Wr.tab : null !== (mr = Zr.current) && void 0 !== mr ? mr : rr[0];
        Zr.current = xr, or(xr);
        const dr = Vr.current.get(Wr.tab);
        return 0 !== Wr.seq && dr && nr(dr, 0, 30), Xr
      }), [Wr]), {
        listRef: xr,
        listProps: {
          onScroll: function() {
            if (null !== dr.current) return;
            const Wr = xr.current,
              mr = Wr.getBoundingClientRect().top,
              Rr = Wr.scrollTop + Wr.clientHeight >= Wr.scrollHeight - 2;
            let gr = rr[0];
            for (const or of rr) {
              const rr = Vr.current.get(or);
              rr && (Rr || rr.getBoundingClientRect().top <= mr + 48) && (gr = or)
            }
            gr !== Zr.current && (Zr.current = gr, or(gr))
          },
          onWheel: Xr,
          onTouchStart: Xr,
          onPointerDown: Xr,
          onKeyDown: Xr
        },
        isSectionDrawn: rr => mW || Rr.has(rr),
        sectionRef: rr => Wr => {
          Wr ? Vr.current.set(rr, Wr) : Vr.current.delete(rr)
        }
      }
    }
    var VW = or(2957),
      ZW = or(4561),
      dW = or(1618);

    function RW(rr) {
      let {
        emotes: Wr,
        equippedEmoteIds: or,
        ownedPacks: mr,
        onUpdateLoadout: xr,
        onEmoteSelected: Vr,
        onEquipPreviewSkin: Zr
      } = rr;
      const {
        t: dr
      } = (0, Nr.v)(), Rr = new Set(or), gr = or.length >= nr.l;
      return (0, Jr.jsxs)(Jr.Fragment, {
        children: [!1, (0, Jr.jsxs)("div", {
          className: "EmoteLoadoutSummary",
          children: [(0, Jr.jsx)("span", {
            className: "EmoteLoadoutSummaryText SmallTextBold",
            children: dr("emotes:equippedCount", {
              count: or.length,
              max: nr.l
            })
          }), (0, Jr.jsx)("span", {
            className: "EmoteLoadoutSummaryHint SmallTextLight",
            children: dr("emotes:loadoutHint")
          })]
        }), (0, Jr.jsx)("div", {
          className: "CharCustomisationSectionItems",
          children: Wr.map((rr => {
            var Wr, Zr;
            let {
              kV: nr
            } = rr;
            const Sr = nr,
              Er = or.indexOf(Sr),
              Br = -1 !== Er,
              Nr = (0, ir.x)("emote", Sr, mr),
              Ur = Nr || !Br && gr;
            return (0, Jr.jsxs)("div", {
              className: Xr()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
                SelectedCharCustomPartWrapper: Br
              }),
              onClick: () => {
                Vr(Sr)
              },
              children: [(0, Jr.jsxs)("div", {
                className: "CharCustomPart EmoteCustomPart",
                children: [(0, Jr.jsx)("div", {
                  className: "EmoteCustomPartIcon",
                  style: {
                    backgroundImage: `url(${(0,ZW.f)("emote",Sr)})`
                  },
                  "aria-hidden": !0
                }), (0, Jr.jsx)("span", {
                  className: "EmoteCustomPartLabel SmallTextBold",
                  children: null !== (Wr = null === (Zr = (0, VW.g)(Sr)) || void 0 === Zr ? void 0 : Zr.displayName) && void 0 !== Wr ? Wr : Sr
                })]
              }), (0, Jr.jsxs)("div", {
                className: "EmoteCustomPartToggleContainer",
                children: [Br && (0, Jr.jsx)("span", {
                  className: "EmoteCustomPartSlotBadge",
                  children: Er + 1
                }), Nr && (0, Jr.jsx)(Or.e, {
                  name: "lock",
                  className: "LockedCosmeticIcon"
                }), (0, Jr.jsx)(dW.e, {
                  tooltipInner: (0, Jr.jsx)(Jr.Fragment, {
                    children: dr(Br ? "general:remove" : "general:add")
                  }),
                  delayShow: 0,
                  delayHide: 0,
                  children: (0, Jr.jsx)("div", {
                    className: Xr()("EmoteCustomPartToggle", {
                      EmoteCustomPartToggleDisabled: Ur,
                      EmoteCustomPartToggleEquipped: Br
                    }),
                    onClick: rr => {
                      rr.stopPropagation(), Ur || function(rr) {
                        Rr.has(rr) ? xr(or.filter((Wr => Wr !== rr))) : gr || xr([...or, rr])
                      }(Sr)
                    },
                    children: (0, Jr.jsx)(Or.e, {
                      name: Br ? "minus" : "plus",
                      "aria-hidden": !0
                    })
                  })
                })]
              })]
            }, Sr)
          }))
        })]
      })
    }

    function gW(rr) {
      var Wr;
      let {
        OV: or,
        kV: mr,
        colourGroup: xr,
        onPickColour: Vr
      } = rr;
      const Zr = null === (Wr = (0, Ur.i)(mr)) || void 0 === Wr ? void 0 : Wr[1].toString(),
        dr = xr.colours.map(((rr, Wr) => ({
          colour: rr,
          index: Wr
        }))).sort(((rr, Wr) => rr.colour.order - Wr.colour.order));
      return (0, Jr.jsxs)("div", {
        className: "CharCustomisationPiecePanel",
        children: [(0, Jr.jsx)(Or.e, {
          className: "CharCustomisationPiecePanelIcon",
          name: Br.B[or]
        }), (0, Jr.jsx)("div", {
          className: "CharCustomisationPiecePanelColours",
          children: dr.map((rr => {
            let {
              colour: Wr,
              index: or
            } = rr;
            return (0, Jr.jsx)("button", {
              type: "button",
              "data-pad-focusable": !0,
              "aria-label": `${or+1}`,
              className: Xr()("CosmeticColorOption", {
                CosmeticColorOptionSelected: Zr === or.toString()
              }),
              style: {
                backgroundColor: `rgb(${Wr.rbg.join(",")})`
              },
              onClick: () => {
                Vr(or)
              }
            }, Wr.rbg.join())
          }))
        })]
      })
    }
    var XW = or(4447),
      nW = or(3746);
    const SW = {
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

    function EW(rr) {
      let {
        get: {
          kind: Wr,
          pack: or
        }
      } = rr;
      const {
        t: mr
      } = (0, Nr.v)();
      return (0, Jr.jsxs)(lr.Q, {
        className: "CharCustomisationGet",
        onClick: () => {
          (0, XW.h)(or, "triedOnGet")
        },
        children: [(0, Jr.jsx)(Or.e, {
          name: "store"
        }), "characters" === Wr ? mr("homePage:getPack", {
          name: (0, nW.j)(or)
        }) : mr(SW[Wr])]
      })
    }
    var BW = or(4202);

    function NW(rr) {
      let {
        locked: Wr,
        children: or
      } = rr;
      return Wr ? (0, Jr.jsx)(UW, {
        children: or
      }) : or
    }

    function UW(rr) {
      var Wr;
      let {
        children: or
      } = rr;
      const {
        t: mr
      } = (0, Nr.v)(), {
        userContext: xr
      } = (0, dr.d)(), Vr = null !== (Wr = xr.dailyDrop) && void 0 !== Wr && Wr.hidden ? mr("dailyDrop:lockedFromHidden") : mr("dailyDrop:lockedFrom");
      return (0, Jr.jsx)(dW.e, {
        tooltipInner: (0, Jr.jsx)(Jr.Fragment, {
          children: Vr
        }),
        children: or
      })
    }
    const zW = (0, mr.memo)((function(rr) {
      var Wr, or;
      let {
        sections: gr,
        jump: br,
        onSectionShown: Gr
      } = rr;
      const {
        t: tr
      } = (0, Nr.v)(), {
        userContext: er,
        isUserContextUpdating: Ir
      } = (0, dr.d)(), vr = (0, xr.d)(), {
        gameState: ur
      } = (0, Fr.s)(["gameState"]), [Tr, WW] = (0, mr.useState)({}), mW = (0, mr.useRef)(Tr);
      mW.current = Tr;
      const [VW, ZW] = (0, mr.useState)({}), [dW, XW] = (0, mr.useState)(null), {
        previewEmote: nW,
        triggerEmote: SW
      } = (0, Kr.b)(), UW = (0, mr.useRef)(nr.p.reduce(((rr, Wr) => (rr[Wr] = (0, Dr.b)(Wr), rr)), {})), zW = (0, mr.useRef)(!1), DW = (0, mr.useRef)(null), {
        listRef: pW,
        listProps: KW,
        isSectionDrawn: LW,
        sectionRef: lW
      } = xW(gr, br, Gr), [QW, FW] = (0, mr.useState)(!1), aW = (0, mr.useRef)(nW);
      aW.current = nW;
      const CW = (0, mr.useRef)(null),
        AW = (0, mr.useRef)(null);

      function fW() {
        null !== CW.current && (clearTimeout(CW.current), CW.current = null);
        const rr = AW.current;
        null !== rr && (AW.current = null, (0, yr.d)(er, [
          ["emote", rr]
        ]))
      }

      function wW(rr, Wr, or) {
        var mr;
        UW.current = {
          ...UW.current,
          [rr]: Wr
        }, vr(), or && (0, yr.d)(er, [
          [rr, Wr]
        ]);
        const xr = (0, Ur.i)(Wr),
          Vr = Pr(rr, Wr);
        xr && null !== Vr && ZW((rr => ({
          ...rr,
          [Vr]: parseInt(xr[1])
        }))), null !== (mr = DW.current) && void 0 !== mr && mr.isReady() && DW.current.updateCosmetic(rr, Wr)
      }

      function OW(rr) {
        WW((Wr => {
          const or = {
            ...Wr
          };
          return delete or[rr], or
        }))
      }

      function kW(rr) {
        Object.keys(Tr).length > 0 && WW({});
        const Wr = (0, ir.r)(rr, UW.current, hW, bW);
        for (const [or, mr] of Wr) wW(or, mr, !1);
        Wr.length > 0 && (0, yr.d)(er, Wr)
      }(0, Lr.c)("cosmeticsUpdated", (rr => {
        let Wr = !1;
        for (const {
            local: or,
            OV: mr,
            kV: xr
          }
          of rr) {
          if (!or) return;
          Wr = !0, zW.current || wW(mr, xr, !1), vr()
        }
        Wr && (zW.current = !0)
      })), (0, mr.useEffect)((() => {
        if (!Ir) {
          for (const [rr, Wr] of Object.entries(er.getPlayerCosmetics())) wW(rr, Wr, !1);
          vr()
        }
      }), [Ir]), (0, mr.useEffect)((() => () => {
        fW()
      }), []);
      const hW = er.getOwnedCosmeticPacks(),
        cW = (0, BW.e)(er.dailyDrop, hW),
        bW = (rr, Wr) => (0, BW.f)(cW, rr, Wr),
        GW = (0, kr.usePurchasesAllowed)(),
        tW = (0, mr.useMemo)((() => {
          const rr = new Map;
          for (const Wr of gr) "characters" !== Wr && rr.set(Wr, oW(Wr, hW, GW, VW));
          return rr
        }), [gr, hW, GW, VW]),
        eW = er.getPlayerRanks(),
        IW = er === Rr.NULL_USER_CONTEXT ? "" : er.getPlayerName(),
        vW = null !== (Wr = null !== (or = Tr.nameColour) && void 0 !== or ? or : er.getPlayerCosmetics().nameColour) && void 0 !== Wr ? Wr : Sr.e,
        MW = (0, mr.useMemo)((() => ({
          name: IW,
          ranks: eW,
          nameColour: vW
        })), [IW, eW, vW]),
        JW = Object.entries(zr.b).filter((rr => {
          let [Wr, or] = rr;
          const mr = Cr.d[or.cosmeticPack],
            xr = (0, Ar.C)(or.cosmetics, hW) || (0, ir.D)(or.cosmetics, hW),
            Vr = void 0 !== (0, ir.h)(Wr);
          return !!(mr.clientSelectable || Vr || xr) && !((mr.purchasable || Vr) && !xr && !GW)
        })),
        qW = "piece" === (null === dW || void 0 === dW ? void 0 : dW.kind) ? dW : null,
        HW = null !== qW && Tr[qW.OV] === qW.kV,
        uW = null !== qW && !HW && UW.current[qW.OV] === qW.kV,
        TW = null === qW ? null : function(rr, Wr, or) {
          return rW(rr, Wr, jr(rr, or))
        }(qW.OV, qW.kV, hW),
        YW = (HW || uW) && null !== TW ? qW : null,
        sW = GW && null !== dW ? (0, ir.l)(dW, hW) : null;

      function yW(rr, Wr) {
        let {
          OV: or,
          kV: mr
        } = rr;
        const xr = `${or}_${(0,Ur.i)(mr)[0]}_${Wr}`;
        ZW((rr => ({
          ...rr,
          [Pr(or, mr)]: Wr
        }))), XW({
          kind: "piece",
          OV: or,
          kV: xr
        }), ((rr, Wr) => (0, ir.x)(rr, Wr, hW) || bW(rr, Wr))(or, xr) ? WW((rr => ({
          ...rr,
          [or]: xr
        }))) : (Tr[or] && OW(or), wW(or, xr, !0))
      }

      function iW(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const mr = Wr === UW.current[rr],
          xr = Tr[rr] === Wr,
          Vr = (0, ir.x)(rr, Wr, hW),
          Zr = !Vr && (0, BW.f)(cW, rr, Wr),
          dr = Vr || Zr,
          Rr = dr || mr ? [] : function(rr, Wr, or) {
            if ("cape" === rr) {
              const {
                needsSuperRankPerks: rr,
                rank: mr
              } = Sr.j[Wr];
              return [...rr && !(0, Er.c)(or) ? [Er.v.rank] : [], ...void 0 === mr || or.includes(mr) ? [] : [mr]]
            }
            return "nameColour" !== rr || (0, Hr.qd)(or, Wr) ? [] : [Er.v.rank]
          }(rr, Wr, eW),
          gr = 0 === Rr.length;
        return (0, Jr.jsx)(NW, {
          locked: Zr,
          children: (0, Jr.jsxs)("div", {
            "data-pad-focusable": !0,
            className: Xr()("CharCustomPartWrapper", {
              SelectedCharCustomPartWrapper: mr && !xr,
              TryingOnCharCustomPartWrapper: xr,
              DisabledCharCustomPartWrapper: !gr,
              CharCustomPartWrapperProfileEffect: "profileEffect" === rr
            }),
            onClick: () => {
              if (!gr) return or = {
                OV: rr,
                kV: Wr,
                missingRanks: Rr,
                playerRanks: eW,
                canBuy: GW
              }, void Mr.NotificationProvider.showCustomPopup({
                body: rr => (0, Jr.jsx)(sr, {
                  ...or,
                  closePopup: rr
                }),
                disableExitButton: !0
              });
              var or;
              if (XW({
                  kind: "piece",
                  OV: rr,
                  kV: Wr
                }), dr) WW((or => {
                if (or[rr] === Wr) {
                  const Wr = {
                    ...or
                  };
                  return delete Wr[rr], Wr
                }
                return {
                  ...or,
                  [rr]: Wr
                }
              }));
              else {
                var mr;
                if (Tr[rr] && OW(rr), Wr === UW.current[rr]) return;
                (QW || null !== (mr = DW.current) && void 0 !== mr && mr.isReady()) && wW(rr, Wr, !0)
              }
            },
            children: ["profileEffect" === rr && (0, Jr.jsx)(fr.e, {
              profileEffect: Wr,
              name: er.getPlayerName(),
              cosmetics: er.getPlayerCosmetics()
            }), "profileEffect" !== rr && (0, Jr.jsx)(hr.e, {
              OV: rr,
              kV: Wr
            }), dr && (0, Jr.jsx)(Or.e, {
              name: "lock",
              className: "LockedCosmeticIcon"
            }), or && (0, Jr.jsx)(Or.e, {
              name: "palette",
              className: "CharCustomPartColoursIcon"
            })]
          })
        }, Wr)
      }

      function PW() {
        return (0, Jr.jsxs)(Jr.Fragment, {
          children: [!1, (0, Jr.jsx)(qr, {
            wornOutfit: (0, pr.j)(UW.current),
            onApply: rr => {
              kW(rr)
            }
          }), (0, Jr.jsx)("div", {
            className: "CharacterPresetsGrid",
            children: JW.map((rr => {
              let [Wr, or] = rr;
              const {
                cosmetics: mr
              } = or, xr = (0, zr.c)(or), Vr = (0, ir.A)(mr, hW), Zr = !Vr && function(rr, Wr) {
                return Object.entries(Wr).some((Wr => {
                  let [or, mr] = Wr;
                  return (0, BW.f)(rr, or, mr)
                }))
              }(cW, mr), dr = Vr || Zr, Rr = (0, pr.d)(xr, Tr), gr = !Rr && (0, pr.d)(mr, UW.current);
              return (0, Jr.jsx)(NW, {
                locked: Zr,
                children: (0, Jr.jsxs)("div", {
                  "data-pad-focusable": !0,
                  className: Xr()("CharacterPresetCard", {
                    CharacterPresetCardActive: gr,
                    CharacterPresetCardTryingOn: Rr
                  }),
                  onClick: () => {
                    XW({
                      kind: "characters",
                      setName: Wr
                    }), dr && !(0, ir.D)(mr, hW) ? function(rr) {
                      (0, pr.d)(rr, Tr) ? WW({}): WW({
                        ...rr
                      })
                    }(xr) : kW(xr)
                  },
                  children: [(0, Jr.jsx)("div", {
                    className: "CharacterPresetCardPreview",
                    style: {
                      backgroundImage: `url(${(0,wr.i)(Wr)})`
                    }
                  }), dr && (0, Jr.jsx)(Or.e, {
                    name: "lock",
                    className: "LockedCosmeticIcon"
                  })]
                })
              }, Wr)
            }))
          }), JW.map((rr => {
            let [Wr, {
              cosmetics: or
            }] = rr;
            return (0, ir.D)(or, hW) && (0, Jr.jsx)("div", {
              className: "CharCustomisationSectionItems",
              children: (0, ir.e)(or).map((rr => {
                let [Wr, or] = rr;
                return iW(Wr, or)
              }))
            }, Wr)
          }))]
        })
      }

      function jW(rr) {
        return (0, Jr.jsxs)(Jr.Fragment, {
          children: [("cape" === rr || "nameColour" === rr) && !(0, Er.c)(eW) && (0, Jr.jsxs)("div", {
            className: "CharCustomisationBodyHeader",
            children: [(0, Jr.jsx)(Qr.k, {}), tr((0, Qr.w)(Date.now()).unlockWithKey), GW && (0, Jr.jsx)(lr.n, {
              onClick: () => {
                Yr()
              },
              children: tr("general:getItNow")
            })]
          }), "characters" === rr && PW(), "emote" === rr && (0, Jr.jsx)(RW, {
            emotes: tW.get("emote"),
            equippedEmoteIds: (0, ir.t)(UW.current.emote, hW, bW),
            ownedPacks: hW,
            onUpdateLoadout: rr => {
              const Wr = (0, Dr.l)(rr);
              var or;
              UW.current = {
                ...UW.current,
                emote: Wr
              }, er.setPlayerCosmetics("emote", Wr), vr(), or = Wr, AW.current = or, null !== CW.current && clearTimeout(CW.current), CW.current = setTimeout(fW, 350)
            },
            onEmoteSelected: rr => {
              SW(rr), XW({
                kind: "piece",
                OV: "emote",
                kV: rr
              })
            },
            onEquipPreviewSkin: () => {
              ! function(rr, Wr) {
                for (const or of nr.p)(0, zr.d)(or) && rr(or, "skin" === or ? "skin_preview" : `${or}_none`, !1);
                Wr()
              }(wW, vr)
            }
          }), "characters" !== rr && "emote" !== rr && (Wr = rr, (0, Jr.jsxs)(Jr.Fragment, {
            children: [!1, (0, Jr.jsx)("div", {
              className: Xr()("CharCustomisationSectionItems", {
                CharCustomisationSectionItemsWide: "profileEffect" === Wr
              }),
              children: tW.get(Wr).map((rr => {
                let {
                  kV: or,
                  hasColours: mr
                } = rr;
                return iW(Wr, or, mr)
              }))
            })]
          }))]
        });
        var Wr
      }
      return (0, Jr.jsx)("div", {
        className: "CharCustomisationBody",
        children: (0, Jr.jsxs)("div", {
          className: "CharCustomisationBodyInner",
          children: [(0, Jr.jsx)("div", {
            ref: pW,
            className: "CharCustomisPartSelectorWrapper",
            ...KW,
            children: gr.map((rr => (0, Jr.jsxs)("section", {
              ref: lW(rr),
              className: Xr()("CharCustomisationSection", {
                CharCustomisationSectionPending: !LW(rr)
              }),
              children: [(0, Jr.jsxs)("h3", {
                className: "CharCustomisationSectionHeading SmallTextBold",
                children: [(0, Jr.jsx)(Or.e, {
                  name: Br.B[rr]
                }), tr(Br.C[rr])]
              }), LW(rr) && jW(rr)]
            }, rr)))
          }), (0, Jr.jsxs)("div", {
            className: "CharCustomisationPreviewColumn",
            children: [QW && (0, Jr.jsx)("div", {
              className: "CharCustomisationPreview CharCustomisationPreviewFallback",
              children: (0, Jr.jsx)(cr.e, {
                cosmetics: {
                  ...UW.current,
                  ...Tr
                }
              })
            }), !QW && (0, Jr.jsx)(ar.CharacterPreview, {
              ref: DW,
              forcedCosmetics: Tr,
              BX: nW.id,
              emotePlaySeq: nW.seq,
              nametag: MW,
              onReady: () => {
                for (const rr of nr.p) wW(rr, UW.current[rr], !1)
              },
              onDrawn: rr => {
                var Wr, or;
                const mr = null === (Wr = DW.current) || void 0 === Wr || null === (or = Wr.getDevTools()) || void 0 === or ? void 0 : or.canvas(),
                  xr = (rr, Wr) => 0 === Object.keys(mW.current).length && JSON.stringify(er.getPlayerCosmetics()) === rr && aW.current.seq === Wr.seq && null === aW.current.id,
                  dr = JSON.stringify(er.getPlayerCosmetics()),
                  Rr = aW.current;
                if (!Vr.m || !rr || void 0 === mr || !xr(dr, Rr)) return;
                const gr = (0, Zr.d)(er),
                  Xr = DW.current.hideNametag();
                (0, Zr.b)(mr, gr, (() => xr(dr, Rr))).catch((rr => {
                  console.warn("[loading-character] couldn't keep your picture from Customise", rr)
                })).finally(Xr)
              },
              onSetupFailed: () => {
                FW(!0)
              }
            }), null !== YW && (0, Jr.jsx)(gW, {
              OV: YW.OV,
              kV: YW.kV,
              colourGroup: TW,
              onPickColour: rr => {
                yW(YW, rr)
              }
            }), null !== sW && (0, Jr.jsx)("div", {
              className: "CharCustomisationPreviewActions",
              children: (0, Jr.jsx)(EW, {
                get: sW
              })
            })]
          })]
        })
      })
    }))
  },
  37520: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr
    });
    var mr = or(2321),
      xr = or(1793);
    const Vr = new class {
      constructor() {
        this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
      }
      save(rr, Wr) {
        rr !== this.userContext && this.sendHeld(), this.userContext = rr;
        for (const [mr, xr] of Wr) this.pending.set(mr, xr);
        if (null !== this.timer) return;
        const or = this.lastSentAt + 1100 - Date.now();
        or <= 0 ? this.send(rr) : (this.timer = setTimeout((() => {
          this.sendHeld()
        }), or), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.sendHeld()
        }))))
      }
      sendHeld() {
        null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
      }
      send(rr) {
        const Wr = Array.from(this.pending, (rr => {
          let [Wr, or] = rr;
          return {
            OV: Wr,
            kV: or
          }
        }));
        this.pending.clear(), this.lastSentAt = Date.now(), xr.e.updateCosmetics(rr, Wr).catch((rr => {
          console.error("Failed to update cosmetics", rr)
        }))
      }
    };

    function Zr(rr, Wr) {
      for (const [or, mr] of Wr) rr.setPlayerCosmetics(or, mr);
      if (null === mr.gameBridge.latest("connectedGame").websocketUrl) Vr.save(rr, Wr);
      else
        for (const [or, xr] of Wr) mr.gameBridge.send("updateMyCosmetic", {
          OV: or,
          kV: xr
        })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);