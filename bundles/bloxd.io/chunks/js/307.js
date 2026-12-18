export const id = 307;
export const ids = [307];
export const modules = {
  39073: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ve,
      i: () => Fe,
      l: () => de
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(2086),
      Ye = Ne(722),
      te = Ne(4157),
      le = Ne(1535),
      se = Ne(2742),
      Qe = Ne(1974),
      xe = Ne(2842),
      Re = Ne(3235),
      Le = Ne(3326),
      me = Ne(4657),
      he = Ne(3988),
      ue = Ne(4857),
      He = Ne(5307),
      Xe = Ne(1411);

    function de(ee, Pe) {
      (0, se.usePurchasesAllowed)(), (0, ue.h)();
      const Ne = Pe && (0, ye.g)(Ye.g.id, Date.now());
      return (0, he.j)() && (!ee || Ne)
    }

    function Ve(ee) {
      let {
        waitingCount: Pe,
        hasHyperRank: Ne,
        accruing: Me
      } = ee;
      const {
        t: se
      } = (0, le.D)(), Re = de(Ne, Me), he = Me && (0, ye.g)(Ye.g.id, Date.now()), ue = (0, He.f)(Re && he);
      if (!Re) return null;
      const Ve = () => {
          (0, me.d)({
            productId: te.m.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Se = qe()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: ue
        });
      return Ne ? (0, Xe.jsxs)("div", {
        className: Se,
        children: [(0, Xe.jsxs)(Qe.v, {
          className: "SeasonPassHyperUpsellButton",
          onClick: Ve,
          children: [Le.d, " ", se("homePage:giftHyperRank")]
        }), ue && (0, Xe.jsx)(He.e, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Xe.jsxs)("div", {
        className: Se,
        children: [Pe > 0 && (0, Xe.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Pe ? se("seasonPass:hyperRewardWaiting") : se("seasonPass:hyperRewardsWaiting", {
            count: Pe
          })
        }), (0, Xe.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Xe.jsxs)(Qe.v, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              Fe("seasonPass")
            },
            children: [(0, Xe.jsx)(xe.b, {}), " ", se("homePage:getHyperRank")]
          }), Pe > 0 && (0, Xe.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Pe
          })]
        }), he && (0, Xe.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Xe.jsxs)(Qe.Z, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: se("homePage:giftHyperRank"),
            onClick: Ve,
            children: [Le.d, ue ? (0, Xe.jsxs)(Xe.Fragment, {
              children: [(0, Xe.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", se("homePage:giftHyperRank")]
              }), (0, Xe.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", se("general:gift")]
              })]
            }) : (0, Xe.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", se("general:gift")]
            })]
          }), ue && (0, Xe.jsx)(He.e, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function Fe(ee) {
      (0, ye.g)(Ye.g.id, Date.now()) ? (0, me.d)({
        productId: te.m.id,
        start: "me",
        source: ee
      }) : (0, Re.o)({
        mode: "self",
        source: ee,
        openItem: "superRank"
      })
    }
  },
  39058: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ce,
      e: () => Ce,
      h: () => Be,
      k: () => re
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(5154),
      te = Ne(4885),
      le = Ne(738);
    var se = Ne(1535),
      Qe = Ne(1834),
      xe = Ne(5111),
      Re = Ne(5318),
      Le = Ne(5338),
      me = Ne(5186),
      he = Ne(1874),
      ue = Ne(1658),
      He = Ne(4875),
      Xe = Ne(4924),
      de = Ne(1458),
      Ve = Ne(4964),
      Fe = Ne(2842),
      Se = Ne(5174),
      Ze = Ne(2742),
      je = Ne(2225),
      Ke = Ne(4217),
      ze = Ne(1974),
      We = Ne(3005),
      ke = Ne(6709),
      De = Ne(39067),
      Je = Ne(4552),
      ve = Ne(4558),
      pe = Ne(3982),
      Ae = Ne(1411);

    function ne(ee) {
      let {
        reward: Pe
      } = ee;
      const {
        t: Ne
      } = (0, se.D)(), {
        userContext: Me
      } = (0, de.d)(), qe = (0, pe.d)(), ye = Me.getOwnedCosmeticPacks(), Ye = (0, xe.u)(Pe);
      if ("cosmetic" !== Pe.kind || null === Pe.pack || !ye.includes(Pe.pack) || null === Ye) return null;
      const te = function(ee, Pe, Ne) {
        if (0 === Object.keys(Ne.cosmetics).length) return null === Ne.emote ? null : (0, Je.t)(ee).includes(Ne.emote) ? [] : [
          ["emote", (0, Je.k)(ee, Ne.emote)]
        ];
        const Me = (0, ve.d)(ee.dailyDrop, Pe);
        return (0, Je.m)(Ne.cosmetics, ee.getPlayerCosmetics(), Pe, ((ee, Pe) => (0, ve.e)(Me, ee, Pe)))
      }(Me, ye, Ye);
      if (null === te) return null;
      const le = 0 === te.length;
      return (0, Ae.jsxs)(ze.e, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: le,
        onClick: () => {
          (0, De.c)(Me, te), qe()
        },
        children: [le && (0, Ae.jsx)(he.b, {
          name: "check"
        }), Ne(le ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var Ue = Ne(39071),
      we = Ne(39073),
      Ee = Ne(5178);

    function Te(ee) {
      let {
        reward: Pe,
        rewardKey: Ne,
        tileState: qe,
        claiming: ye,
        hasHyperRank: Ye,
        skipPrice: te,
        confirmedSkipPrice: le,
        boostChoice: Qe,
        onClaim: xe,
        closePreview: Re,
        reopenPreview: Le
      } = ee;
      const {
        t: me,
        selectedLanguage: ue
      } = (0, se.D)(), He = (0, Ze.usePurchasesAllowed)(), [Xe, de] = (0, Me.useState)(!1), [Ve, Se] = (0, Me.useState)(null), De = (0, Me.useRef)(!1), Je = (0, Me.useRef)(!0), ve = (0, Me.useRef)(Ne);
      ve.current = Ne;
      const {
        tier: pe
      } = Ne, Te = (0, Ee.c)(Pe);
      (0, Me.useEffect)((() => (Je.current = !0, () => {
        Je.current = !1
      })), []), (0, Me.useEffect)((() => {
        null === le || De.current || (De.current = !0, de(!0), (0, Ue.f)(pe, le).then((ee => {
          Je.current ? (de(!1), Se(ee)) : null !== ee && je.g.showMessage({
            translationKey: ee
          })
        })))
      }), [le, pe]);
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, Ae.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === qe && (0, Ae.jsx)(ne, {
            reward: Pe
          }), "claimable" === qe && (0, Ae.jsx)(ze.m, {
            loading: ye,
            padDefaultFocus: !0,
            onClick: () => {
              xe(Qe ? "use" : void 0)
            },
            children: me(Qe ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== te || Xe) && (0, Ae.jsx)(ze.m, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Xe,
            padDefaultFocus: !0,
            onClick: () => {
              null !== te && (async ee => {
                Re();
                const Ne = await (0, Ue.d)(me, ue.code, Pe, pe, ee);
                Le(Ne ? ee : null)
              })(te)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${pe}:${te}`
            },
            children: (0, Ae.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [me("seasonPass:skipToTier", {
                tier: pe
              }), (0, Ae.jsx)("span", {
                children: "\xb7"
              }), (0, Ae.jsx)(Ke.d, {
                amount: null !== te && void 0 !== te ? te : le
              })]
            })
          }), !Ye && He && (0, Ae.jsxs)(ze.v, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Re(), (0, we.i)(`seasonPassLocked:${Te}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: Te
            },
            children: [(0, Ae.jsx)(Fe.b, {}), " ", me("homePage:getHyperRank")]
          })]
        }), "claimable" === qe && Qe && (0, Ae.jsxs)(We.d, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: ye,
          onClick: () => {
            const ee = Ne;
            xe("save").then((Pe => {
              const Ne = ve.current;
              Pe && Je.current && Ne.tier === ee.tier && Ne.track === ee.track && Re()
            }))
          },
          children: [(0, Ae.jsx)(ke.c, {}), me("seasonPass:saveForLater")]
        }), null !== Ve && (0, Ae.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, Ae.jsx)(he.b, {
            name: "triangle-exclamation"
          }), " ", me(Ve)]
        })]
      })
    }
    var oe = Ne(5334),
      ge = Ne(4835);
    let Ge = null;

    function re(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Be((0, Ae.jsx)(Ie, {
        reward: ee,
        rewardKey: Pe,
        confirmedSkipPrice: Ne
      }))
    }

    function Be(ee) {
      const Pe = Qe.NotificationProvider.showCustomPopup({
        body: ee
      });
      Ge = Pe, Pe.getResult().finally((() => {
        Ge === Pe && (Ge = null)
      }))
    }

    function Ce() {
      var ee;
      null === (ee = Ge) || void 0 === ee || ee.tearDownNotification()
    }
    const fe = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function Ie(ee) {
      var Pe;
      let {
        reward: Ne,
        rewardKey: qe,
        confirmedSkipPrice: te
      } = ee;
      const {
        t: le,
        selectedLanguage: Qe
      } = (0, se.D)(), {
        userContext: He
      } = (0, de.d)(), Ve = (0, Le.d)("listen"), Ze = "loaded" === Ve.status ? Ve.view : null, je = (0, xe.x)(Ne), Ke = (0, Me.useMemo)((() => null === je ? (0, xe.u)(Ne) : null), [Ne, je]), {
        tier: ze,
        track: We
      } = qe, ke = null !== Ze && ze === Ze.config.tierCount, De = null !== (Pe = null === Ze || void 0 === Ze ? void 0 : Ze.tileState(qe)) && void 0 !== Pe ? Pe : null, Je = (0, me.f)((0, xe.q)(Ne)), ve = (0, oe.y)(), pe = "superGemBonus" === Ne.kind && "claimed" === De ? Ne.bundleSku : null, {
        bonuses: ne,
        loading: Ue
      } = (0, ge.e)(null !== pe), we = null === pe ? void 0 : ne.get(pe), Ee = (null === we || void 0 === we ? void 0 : we.track) === We ? "held" : De;
      return (0, Ae.jsxs)("div", {
        className: ye()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${We}`, {
          SeasonPassRewardPreviewFinal: ke
        }),
        children: [(0, Ae.jsx)(ue.b, {
          children: (0, xe.n)(Ne, le, Qe.code)
        }), (0, Ae.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Ae.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: le("seasonPass:previewTier", {
              tier: ze
            })
          }), (0, Ae.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === We ? (0, Ae.jsx)(Fe.b, {}) : (0, Ae.jsx)(he.b, {
              name: "star"
            }), le("hyper" === We ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), ke && (0, Ae.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: le("seasonPass:finalReward")
          })]
        }), (0, Ae.jsxs)("div", {
          className: ye()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Je.src
          }),
          style: null !== Je.src ? {
            "--previewGameArt": `url("${Je.src}")`
          } : void 0,
          children: [null !== je && (0, Ae.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, Ae.jsx)(Xe.d, {
              profileEffect: je,
              name: He.getPlayerName(),
              cosmetics: He.getPlayerCosmetics()
            })
          }), null !== Ke && (0, Ae.jsx)(ce, {
            outfit: Ke
          }), null === je && null === Ke && (0, Ae.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Ae.jsx)(Se.d, {
              reward: Ne
            })
          })]
        }), null !== Ze && null !== De && "empty" !== De && (0, Ae.jsxs)(Ae.Fragment, {
          children: [!Ue && null !== Ee && "empty" !== Ee && (0, Ae.jsxs)("div", {
            className: ye()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Ee}`),
            children: [(0, Ae.jsx)(he.b, {
              name: fe[Ee]
            }), ie(le, Ze, qe, Ee, Ne)]
          }), (0, Ae.jsx)(Te, {
            reward: Ne,
            rewardKey: qe,
            tileState: De,
            claiming: "loaded" === Ve.status && Ve.claimingKeys.has((0, Re.r)(qe)),
            hasHyperRank: Ze.state.hasHyperRank,
            skipPrice: (0, Re.k)(Ze) && ("free" === We || Ze.state.hasHyperRank) ? (0, Ye.j)(Ze.config, Ze.state.xp, ze) : null,
            confirmedSkipPrice: te,
            boostChoice: (0, Re.n)(Ne, Ze, ve),
            onClaim: ee => Le.b.claim(qe, ee),
            closePreview: Ce,
            reopenPreview: ee => {
              re(Ne, qe, ee)
            }
          })]
        })]
      })
    }

    function ie(ee, Pe, Ne, Me, qe) {
      let {
        tier: ye,
        track: Ye
      } = Ne;
      const te = "hyper" === Ye && !Pe.state.hasHyperRank;
      switch (Me) {
        case "held":
          return "superGemBonus" === qe.kind ? ee("superGemBonuses:previewHeld", {
            bonus: qe.bonusGems.toLocaleString()
          }) : ee("seasonPass:claimed");
        case "claimed":
          return ee("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === qe.kind ? ee("superGemBonuses:previewClaimable") : ee("seasonPass:previewClaimable");
        case "needsHyper":
          return ee("seasonPass:previewNeedsHyper");
        default:
          return (0, Re.k)(Pe) ? ee(te ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: ye
          }) : ee("seasonPass:seasonOver")
      }
    }

    function Oe(ee) {
      return void 0 !== ee && !((Pe = ee).endsWith("_none") || Pe === le.d);
      var Pe
    }

    function ce(ee) {
      let {
        outfit: Pe,
        fallback: Ne
      } = ee;
      const {
        userContext: qe
      } = (0, de.d)(), ye = (0, Me.useRef)(null), {
        previewEmote: Ye,
        playEmote: le
      } = (0, Ve.i)(), [se, Qe] = (0, Me.useState)(!1), xe = Pe.emote, Re = Oe(Pe.cosmetics.cape) || Oe(Pe.cosmetics.back) ? te.d.showcase.yaw : null;
      return se && void 0 !== Ne ? Ne : (0, Ae.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Ae.jsx)(He.d, {
          ref: ye,
          framing: "showcase",
          forcedCosmetics: Pe.cosmetics,
          turntableFromYaw: Re,
          zx: Ye.id,
          emotePlaySeq: Ye.seq,
          onReady: () => {
            var ee, Pe;
            null === (ee = ye.current) || void 0 === ee || ee.resetCamera(), null === (Pe = ye.current) || void 0 === Pe || Pe.setAllCosmetics(qe.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== xe && le(xe)
          },
          onSetupFailed: () => {
            Qe(!0)
          }
        })
      })
    }
  },
  39071: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Qe,
      f: () => xe
    });
    Ne(5316);
    var Me = Ne(1993),
      qe = Ne(4620),
      ye = Ne(5111),
      Ye = Ne(5338),
      te = Ne(4706),
      le = Ne(5174),
      se = Ne(1411);

    function Qe(ee, Pe, Ne, Me, qe) {
      const Ye = (0, se.jsxs)(se.Fragment, {
        children: [(0, se.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, se.jsx)(le.d, {
            reward: Ne
          })
        }), (0, se.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, se.jsx)("b", {
            children: ee("seasonPass:skipCardTitle", {
              tier: Me
            })
          }), (0, se.jsx)("span", {
            children: ee("seasonPass:skipCardDetail", {
              reward: (0, ye.n)(Ne, ee, Pe)
            })
          })]
        })]
      });
      return (0, te.k)(ee("seasonPass:skipTitle"), Ye, qe, "seasonPassSkip")
    }
    async function xe(ee, Pe) {
      const Ne = await Ye.b.skipToTier(ee, Pe);
      return qe.premiumCurrencyWalletStore.refresh(), null === Ne && (0, Me.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ee}:${Pe}`
      }), Ne
    }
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
  39082: () => {},
  39089: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);