export const id = 302;
export const ids = [302];
export const modules = {
  38972: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => sw,
      f: () => aw,
      j: () => nw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(2078),
      jw = Uw(756),
      pw = Uw(4236),
      ow = Uw(1527),
      Lw = Uw(2725),
      Kw = Uw(1943),
      tw = Uw(2808),
      ew = Uw(3239),
      Qw = Uw(3331),
      hw = Uw(4697),
      Ew = Uw(4047),
      Zw = Uw(4881),
      gw = Uw(5286),
      Ww = Uw(1428);

    function nw(ww, Pw) {
      (0, Lw.usePurchasesAllowed)(), (0, Zw.h)();
      const Uw = Pw && (0, uw.f)(jw.e.id, Date.now());
      return (0, Ew.j)() && (!ww || Uw)
    }

    function sw(ww) {
      let {
        waitingCount: Pw,
        hasHyperRank: Uw,
        accruing: Fw
      } = ww;
      const {
        t: Lw
      } = (0, ow.F)(), ew = nw(Uw, Fw), Ew = Fw && (0, uw.f)(jw.e.id, Date.now()), Zw = (0, gw.f)(ew && Ew);
      if (!ew) return null;
      const sw = () => {
          (0, hw.d)({
            productId: pw.o.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Aw = Dw()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: Zw
        });
      return Uw ? (0, Ww.jsxs)("div", {
        className: Aw,
        children: [(0, Ww.jsxs)(Kw.u, {
          className: "SeasonPassHyperUpsellButton",
          onClick: sw,
          children: [Qw.c, " ", Lw("homePage:giftHyperRank")]
        }), Zw && (0, Ww.jsx)(gw.b, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Ww.jsxs)("div", {
        className: Aw,
        children: [Pw > 0 && (0, Ww.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Pw ? Lw("seasonPass:hyperRewardWaiting") : Lw("seasonPass:hyperRewardsWaiting", {
            count: Pw
          })
        }), (0, Ww.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Ww.jsxs)(Kw.u, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              aw("seasonPass")
            },
            children: [(0, Ww.jsx)(tw.e, {}), " ", Lw("homePage:getHyperRank")]
          }), Pw > 0 && (0, Ww.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Pw
          })]
        }), Ew && (0, Ww.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Ww.jsxs)(Kw.W, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: Lw("homePage:giftHyperRank"),
            onClick: sw,
            children: [Qw.c, Zw ? (0, Ww.jsxs)(Ww.Fragment, {
              children: [(0, Ww.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", Lw("homePage:giftHyperRank")]
              }), (0, Ww.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", Lw("general:gift")]
              })]
            }) : (0, Ww.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", Lw("general:gift")]
            })]
          }), Zw && (0, Ww.jsx)(gw.b, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function aw(ww) {
      (0, uw.f)(jw.e.id, Date.now()) ? (0, hw.d)({
        productId: pw.o.id,
        start: "me",
        source: ww
      }) : (0, ew.t)({
        mode: "self",
        source: ww,
        openItem: "superRank"
      })
    }
  },
  38953: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Nw,
      e: () => Jw,
      g: () => Tw,
      h: () => Ow
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(5164),
      pw = Uw(4905),
      ow = Uw(769);
    var Lw = Uw(1527),
      Kw = Uw(1813),
      tw = Uw(5124),
      ew = Uw(5299),
      Qw = Uw(5321),
      hw = Uw(5190),
      Ew = Uw(1853),
      Zw = Uw(1629),
      gw = Uw(4891),
      Ww = Uw(4942),
      nw = Uw(1455),
      sw = Uw(4994),
      aw = Uw(2808),
      Aw = Uw(5183),
      lw = Uw(2725),
      dw = Uw(2191),
      Hw = Uw(4297),
      qw = Uw(1943),
      Mw = Uw(2960),
      mw = Uw(6628),
      fw = Uw(38956),
      Bw = Uw(4589),
      zw = Uw(4594),
      Yw = Uw(4044),
      Sw = Uw(1428);

    function iw(ww) {
      let {
        reward: Pw
      } = ww;
      const {
        t: Uw
      } = (0, Lw.F)(), {
        userContext: Fw
      } = (0, nw.b)(), Dw = (0, Yw.e)(), uw = Fw.getOwnedCosmeticPacks(), jw = (0, tw.t)(Pw);
      if ("cosmetic" !== Pw.kind || null === Pw.pack || !uw.includes(Pw.pack) || null === jw) return null;
      const pw = function(ww, Pw, Uw) {
        if (0 === Object.keys(Uw.cosmetics).length) return null === Uw.emote ? null : (0, Bw.q)(ww).includes(Uw.emote) ? [] : [
          ["emote", (0, Bw.g)(ww, Uw.emote)]
        ];
        const Fw = (0, zw.d)(ww.dailyDrop, Pw);
        return (0, Bw.j)(Uw.cosmetics, ww.getPlayerCosmetics(), Pw, ((ww, Pw) => (0, zw.h)(Fw, ww, Pw)))
      }(Fw, uw, jw);
      if (null === pw) return null;
      const ow = 0 === pw.length;
      return (0, Sw.jsxs)(qw.g, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: ow,
        onClick: () => {
          (0, fw.d)(Fw, pw), Dw()
        },
        children: [ow && (0, Sw.jsx)(Ew.b, {
          name: "check"
        }), Uw(ow ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var kw = Uw(38965),
      xw = Uw(38972),
      Gw = Uw(5187);

    function vw(ww) {
      let {
        reward: Pw,
        rewardKey: Uw,
        tileState: Dw,
        claiming: uw,
        hasHyperRank: jw,
        skipPrice: pw,
        confirmedSkipPrice: ow,
        boostChoice: Kw,
        onClaim: tw,
        closePreview: ew,
        reopenPreview: Qw
      } = ww;
      const {
        t: hw,
        selectedLanguage: Zw
      } = (0, Lw.F)(), gw = (0, lw.usePurchasesAllowed)(), [Ww, nw] = (0, Fw.useState)(!1), [sw, Aw] = (0, Fw.useState)(null), fw = (0, Fw.useRef)(!1), Bw = (0, Fw.useRef)(!0), zw = (0, Fw.useRef)(Uw);
      zw.current = Uw;
      const {
        tier: Yw
      } = Uw, vw = (0, Gw.d)(Pw);
      (0, Fw.useEffect)((() => (Bw.current = !0, () => {
        Bw.current = !1
      })), []), (0, Fw.useEffect)((() => {
        null === ow || fw.current || (fw.current = !0, nw(!0), (0, kw.g)(Yw, ow).then((ww => {
          Bw.current ? (nw(!1), Aw(ww)) : null !== ww && dw.d.showMessage({
            translationKey: ww
          })
        })))
      }), [ow, Yw]);
      return (0, Sw.jsxs)(Sw.Fragment, {
        children: [(0, Sw.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Dw && (0, Sw.jsx)(iw, {
            reward: Pw
          }), "claimable" === Dw && (0, Sw.jsx)(qw.n, {
            loading: uw,
            padDefaultFocus: !0,
            onClick: () => {
              tw(Kw ? "use" : void 0)
            },
            children: hw(Kw ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== pw || Ww) && (0, Sw.jsx)(qw.n, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Ww,
            padDefaultFocus: !0,
            onClick: () => {
              null !== pw && (async ww => {
                ew();
                const Uw = await (0, kw.e)(hw, Zw.code, Pw, Yw, ww);
                Qw(Uw ? ww : null)
              })(pw)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Yw}:${pw}`
            },
            children: (0, Sw.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [hw("seasonPass:skipToTier", {
                tier: Yw
              }), (0, Sw.jsx)("span", {
                children: "\xb7"
              }), (0, Sw.jsx)(Hw.e, {
                amount: null !== pw && void 0 !== pw ? pw : ow
              })]
            })
          }), !jw && gw && (0, Sw.jsxs)(qw.u, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              ew(), (0, xw.f)(`seasonPassLocked:${vw}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: vw
            },
            children: [(0, Sw.jsx)(aw.e, {}), " ", hw("homePage:getHyperRank")]
          })]
        }), "claimable" === Dw && Kw && (0, Sw.jsxs)(Mw.c, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: uw,
          onClick: () => {
            const ww = Uw;
            tw("save").then((Pw => {
              const Uw = zw.current;
              Pw && Bw.current && Uw.tier === ww.tier && Uw.track === ww.track && ew()
            }))
          },
          children: [(0, Sw.jsx)(mw.d, {}), hw("seasonPass:saveForLater")]
        }), null !== sw && (0, Sw.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, Sw.jsx)(Ew.b, {
            name: "triangle-exclamation"
          }), " ", hw(sw)]
        })]
      })
    }
    var Cw = Uw(5315),
      yw = Uw(4855);
    let Rw = null;

    function Ow(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Tw((0, Sw.jsx)(rw, {
        reward: ww,
        rewardKey: Pw,
        confirmedSkipPrice: Uw
      }))
    }

    function Tw(ww) {
      const Pw = Kw.NotificationProvider.showCustomPopup({
        body: ww
      });
      Rw = Pw, Pw.getResult().finally((() => {
        Rw === Pw && (Rw = null)
      }))
    }

    function Jw() {
      var ww;
      null === (ww = Rw) || void 0 === ww || ww.tearDownNotification()
    }
    const Vw = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function rw(ww) {
      var Pw;
      let {
        reward: Uw,
        rewardKey: Dw,
        confirmedSkipPrice: pw
      } = ww;
      const {
        t: ow,
        selectedLanguage: Kw
      } = (0, Lw.F)(), {
        userContext: gw
      } = (0, nw.b)(), sw = (0, Qw.f)("listen"), lw = "loaded" === sw.status ? sw.view : null, dw = (0, tw.A)(Uw), Hw = (0, Fw.useMemo)((() => null === dw ? (0, tw.t)(Uw) : null), [Uw, dw]), {
        tier: qw,
        track: Mw
      } = Dw, mw = null !== lw && qw === lw.config.tierCount, fw = null !== (Pw = null === lw || void 0 === lw ? void 0 : lw.tileState(Dw)) && void 0 !== Pw ? Pw : null, Bw = (0, hw.h)((0, tw.o)(Uw)), zw = (0, Cw.y)(), Yw = "superGemBonus" === Uw.kind && "claimed" === fw ? Uw.bundleSku : null, {
        bonuses: iw,
        loading: kw
      } = (0, yw.c)(null !== Yw), xw = null === Yw ? void 0 : iw.get(Yw), Gw = (null === xw || void 0 === xw ? void 0 : xw.track) === Mw ? "held" : fw;
      return (0, Sw.jsxs)("div", {
        className: uw()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Mw}`, {
          SeasonPassRewardPreviewFinal: mw
        }),
        children: [(0, Sw.jsx)(Zw.c, {
          children: (0, tw.l)(Uw, ow, Kw.code)
        }), (0, Sw.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Sw.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: ow("seasonPass:previewTier", {
              tier: qw
            })
          }), (0, Sw.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === Mw ? (0, Sw.jsx)(aw.e, {}) : (0, Sw.jsx)(Ew.b, {
              name: "star"
            }), ow("hyper" === Mw ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), mw && (0, Sw.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: ow("seasonPass:finalReward")
          })]
        }), (0, Sw.jsxs)("div", {
          className: uw()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Bw.src
          }),
          style: null !== Bw.src ? {
            "--previewGameArt": `url("${Bw.src}")`
          } : void 0,
          children: [null !== dw && (0, Sw.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, Sw.jsx)(Ww.b, {
              profileEffect: dw,
              name: gw.getPlayerName(),
              cosmetics: gw.getPlayerCosmetics()
            })
          }), null !== Hw && (0, Sw.jsx)(Nw, {
            outfit: Hw
          }), null === dw && null === Hw && (0, Sw.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Sw.jsx)(Aw.e, {
              reward: Uw
            })
          })]
        }), null !== lw && null !== fw && "empty" !== fw && (0, Sw.jsxs)(Sw.Fragment, {
          children: [!kw && null !== Gw && "empty" !== Gw && (0, Sw.jsxs)("div", {
            className: uw()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Gw}`),
            children: [(0, Sw.jsx)(Ew.b, {
              name: Vw[Gw]
            }), Iw(ow, lw, Dw, Gw, Uw)]
          }), (0, Sw.jsx)(vw, {
            reward: Uw,
            rewardKey: Dw,
            tileState: fw,
            claiming: "loaded" === sw.status && sw.claimingKeys.has((0, ew.z)(Dw)),
            hasHyperRank: lw.state.hasHyperRank,
            skipPrice: (0, ew.u)(lw) && ("free" === Mw || lw.state.hasHyperRank) ? (0, jw.h)(lw.config, lw.state.xp, qw) : null,
            confirmedSkipPrice: pw,
            boostChoice: (0, ew.v)(Uw, lw, zw),
            onClaim: ww => Qw.d.claim(Dw, ww),
            closePreview: Jw,
            reopenPreview: ww => {
              Ow(Uw, Dw, ww)
            }
          })]
        })]
      })
    }

    function Iw(ww, Pw, Uw, Fw, Dw) {
      let {
        tier: uw,
        track: jw
      } = Uw;
      const pw = "hyper" === jw && !Pw.state.hasHyperRank;
      switch (Fw) {
        case "held":
          return "superGemBonus" === Dw.kind ? ww("superGemBonuses:previewHeld", {
            bonus: Dw.bonusGems.toLocaleString()
          }) : ww("seasonPass:claimed");
        case "claimed":
          return ww("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === Dw.kind ? ww("superGemBonuses:previewClaimable") : ww("seasonPass:previewClaimable");
        case "needsHyper":
          return ww("seasonPass:previewNeedsHyper");
        default:
          return (0, ew.u)(Pw) ? ww(pw ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: uw
          }) : ww("seasonPass:seasonOver")
      }
    }

    function Xw(ww) {
      return void 0 !== ww && !((Pw = ww).endsWith("_none") || Pw === ow.e);
      var Pw
    }

    function Nw(ww) {
      let {
        outfit: Pw,
        fallback: Uw
      } = ww;
      const {
        userContext: Dw
      } = (0, nw.b)(), uw = (0, Fw.useRef)(null), {
        previewEmote: jw,
        playEmote: ow
      } = (0, sw.g)(), [Lw, Kw] = (0, Fw.useState)(!1), tw = Pw.emote, ew = Xw(Pw.cosmetics.cape) || Xw(Pw.cosmetics.back) ? pw.c.showcase.yaw : null;
      return Lw && void 0 !== Uw ? Uw : (0, Sw.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Sw.jsx)(gw.c, {
          ref: uw,
          framing: "showcase",
          forcedCosmetics: Pw.cosmetics,
          turntableFromYaw: ew,
          Sp: jw.id,
          emotePlaySeq: jw.seq,
          onReady: () => {
            var ww, Pw;
            null === (ww = uw.current) || void 0 === ww || ww.resetCamera(), null === (Pw = uw.current) || void 0 === Pw || Pw.setAllCosmetics(Dw.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== tw && ow(tw)
          },
          onSetupFailed: () => {
            Kw(!0)
          }
        })
      })
    }
  },
  38965: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      g: () => tw
    });
    Uw(5295);
    var Fw = Uw(1972),
      Dw = Uw(4670),
      uw = Uw(5124),
      jw = Uw(5321),
      pw = Uw(4742),
      ow = Uw(5183),
      Lw = Uw(1428);

    function Kw(ww, Pw, Uw, Fw, Dw) {
      const jw = (0, Lw.jsxs)(Lw.Fragment, {
        children: [(0, Lw.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, Lw.jsx)(ow.e, {
            reward: Uw
          })
        }), (0, Lw.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Lw.jsx)("b", {
            children: ww("seasonPass:skipCardTitle", {
              tier: Fw
            })
          }), (0, Lw.jsx)("span", {
            children: ww("seasonPass:skipCardDetail", {
              reward: (0, uw.l)(Uw, ww, Pw)
            })
          })]
        })]
      });
      return (0, pw.j)(ww("seasonPass:skipTitle"), jw, Dw, "seasonPassSkip")
    }
    async function tw(ww, Pw) {
      const Uw = await jw.d.skipToTier(ww, Pw);
      return Dw.premiumCurrencyWalletStore.refresh(), null === Uw && (0, Fw.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${ww}:${Pw}`
      }), Uw
    }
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
  38995: () => {},
  39004: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);