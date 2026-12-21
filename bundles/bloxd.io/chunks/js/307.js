export const id = 307;
export const ids = [307];
export const modules = {
  39255: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => dk,
      h: () => lk,
      j: () => Ik
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(2089),
      wk = jk(745),
      Tk = jk(4211),
      ck = jk(1528),
      yk = jk(2691),
      Uk = jk(1970),
      Ak = jk(2782),
      Ck = jk(3224),
      Ek = jk(3303),
      Gk = jk(4688),
      Lk = jk(4018),
      Dk = jk(4871),
      bk = jk(5299),
      Bk = jk(1413);

    function Ik(kk, Rk) {
      (0, yk.usePurchasesAllowed)(), (0, Dk.i)();
      const jk = Rk && (0, Qk.d)(wk.g.id, Date.now());
      return (0, Lk.i)() && (!kk || jk)
    }

    function dk(kk) {
      let {
        waitingCount: Rk,
        hasHyperRank: jk,
        accruing: rk
      } = kk;
      const {
        t: yk
      } = (0, ck.D)(), Ck = Ik(jk, rk), Lk = rk && (0, Qk.d)(wk.g.id, Date.now()), Dk = (0, bk.e)(Ck && Lk);
      if (!Ck) return null;
      const dk = () => {
          (0, Gk.b)({
            productId: Tk.q.id,
            start: "ask",
            source: "seasonPassGift"
          })
        },
        Sk = Yk()("SeasonPassHyperUpsell", {
          SeasonPassHyperUpsellWithTierGift: Dk
        });
      return jk ? (0, Bk.jsxs)("div", {
        className: Sk,
        children: [(0, Bk.jsxs)(Uk.t, {
          className: "SeasonPassHyperUpsellButton",
          onClick: dk,
          children: [Ek.e, " ", yk("homePage:giftHyperRank")]
        }), Dk && (0, Bk.jsx)(bk.b, {
          className: "SeasonPassHyperUpsellButtonTierGift",
          source: "seasonPassTierGift"
        })]
      }) : (0, Bk.jsxs)("div", {
        className: Sk,
        children: [Rk > 0 && (0, Bk.jsx)("span", {
          className: "SeasonPassHyperUpsellText",
          children: 1 === Rk ? yk("seasonPass:hyperRewardWaiting") : yk("seasonPass:hyperRewardsWaiting", {
            count: Rk
          })
        }), (0, Bk.jsxs)("span", {
          className: "SeasonPassHyperUpsellButtonWrapper",
          children: [(0, Bk.jsxs)(Uk.t, {
            className: "SeasonPassHyperUpsellButton",
            onClick: () => {
              lk("seasonPass")
            },
            children: [(0, Bk.jsx)(Ak.e, {}), " ", yk("homePage:getHyperRank")]
          }), Rk > 0 && (0, Bk.jsx)("span", {
            className: "SeasonPassHyperUpsellCount",
            children: Rk
          })]
        }), Lk && (0, Bk.jsxs)("span", {
          className: "SeasonPassHyperUpsellGifts",
          children: [(0, Bk.jsxs)(Uk._, {
            className: "SeasonPassHyperUpsellGift",
            ariaLabel: yk("homePage:giftHyperRank"),
            onClick: dk,
            children: [Ek.e, Dk ? (0, Bk.jsxs)(Bk.Fragment, {
              children: [(0, Bk.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextFull",
                children: [" ", yk("homePage:giftHyperRank")]
              }), (0, Bk.jsxs)("span", {
                className: "SeasonPassHyperUpsellGiftText SeasonPassHyperUpsellGiftTextShort",
                children: [" ", yk("general:gift")]
              })]
            }) : (0, Bk.jsxs)("span", {
              className: "SeasonPassHyperUpsellGiftText",
              children: [" ", yk("general:gift")]
            })]
          }), Dk && (0, Bk.jsx)(bk.b, {
            className: "SeasonPassHyperUpsellTierGift",
            source: "seasonPassTierGift"
          })]
        })]
      })
    }

    function lk(kk) {
      (0, Qk.d)(wk.g.id, Date.now()) ? (0, Gk.b)({
        productId: Tk.q.id,
        start: "me",
        source: kk
      }) : (0, Ck.u)({
        mode: "self",
        source: kk,
        openItem: "superRank"
      })
    }
  },
  39244: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ok,
      g: () => mk,
      i: () => Pk,
      l: () => uk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(5128),
      Tk = jk(4904),
      ck = jk(757);
    var yk = jk(1528),
      Uk = jk(1828),
      Ak = jk(5105),
      Ck = jk(5307),
      Ek = jk(5323),
      Gk = jk(5161),
      Lk = jk(1867),
      Dk = jk(1642),
      bk = jk(4895),
      Bk = jk(4937),
      Ik = jk(1454),
      dk = jk(4977),
      lk = jk(2782),
      Sk = jk(5147),
      qk = jk(2691),
      nk = jk(2220),
      Kk = jk(4277),
      ak = jk(1970),
      pk = jk(2978),
      zk = jk(6674),
      Fk = jk(39248),
      Hk = jk(4580),
      Zk = jk(4587),
      tk = jk(4009),
      Xk = jk(1413);

    function xk(kk) {
      let {
        reward: Rk
      } = kk;
      const {
        t: jk
      } = (0, yk.D)(), {
        userContext: rk
      } = (0, Ik.d)(), Yk = (0, tk.b)(), Qk = rk.getOwnedCosmeticPacks(), wk = (0, Ak.y)(Rk);
      if ("cosmetic" !== Rk.kind || null === Rk.pack || !Qk.includes(Rk.pack) || null === wk) return null;
      const Tk = function(kk, Rk, jk) {
        if (0 === Object.keys(jk.cosmetics).length) return null === jk.emote ? null : (0, Hk.q)(kk).includes(jk.emote) ? [] : [
          ["emote", (0, Hk.i)(kk, jk.emote)]
        ];
        const rk = (0, Zk.d)(kk.dailyDrop, Rk);
        return (0, Hk.j)(jk.cosmetics, kk.getPlayerCosmetics(), Rk, ((kk, Rk) => (0, Zk.g)(rk, kk, Rk)))
      }(rk, Qk, wk);
      if (null === Tk) return null;
      const ck = 0 === Tk.length;
      return (0, Xk.jsxs)(ak.d, {
        className: "SeasonPassRewardPreviewEquip",
        disabled: ck,
        onClick: () => {
          (0, Fk.c)(rk, Tk), Yk()
        },
        children: [ck && (0, Xk.jsx)(Lk.e, {
          name: "check"
        }), jk(ck ? "seasonPass:equipped" : "seasonPass:equip")]
      })
    }
    var Jk = jk(39253),
      Nk = jk(39255),
      vk = jk(5154);

    function fk(kk) {
      let {
        reward: Rk,
        rewardKey: jk,
        tileState: Yk,
        claiming: Qk,
        hasHyperRank: wk,
        skipPrice: Tk,
        confirmedSkipPrice: ck,
        boostChoice: Uk,
        onClaim: Ak,
        closePreview: Ck,
        reopenPreview: Ek
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Dk
      } = (0, yk.D)(), bk = (0, qk.usePurchasesAllowed)(), [Bk, Ik] = (0, rk.useState)(!1), [dk, Sk] = (0, rk.useState)(null), Fk = (0, rk.useRef)(!1), Hk = (0, rk.useRef)(!0), Zk = (0, rk.useRef)(jk);
      Zk.current = jk;
      const {
        tier: tk
      } = jk, fk = (0, vk.c)(Rk);
      (0, rk.useEffect)((() => (Hk.current = !0, () => {
        Hk.current = !1
      })), []), (0, rk.useEffect)((() => {
        null === ck || Fk.current || (Fk.current = !0, Ik(!0), (0, Jk.f)(tk, ck).then((kk => {
          Hk.current ? (Ik(!1), Sk(kk)) : null !== kk && nk.e.showMessage({
            translationKey: kk
          })
        })))
      }), [ck, tk]);
      return (0, Xk.jsxs)(Xk.Fragment, {
        children: [(0, Xk.jsxs)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: ["claimed" === Yk && (0, Xk.jsx)(xk, {
            reward: Rk
          }), "claimable" === Yk && (0, Xk.jsx)(ak.j, {
            loading: Qk,
            padDefaultFocus: !0,
            onClick: () => {
              Ak(Uk ? "use" : void 0)
            },
            children: Gk(Uk ? "seasonPass:useNow" : "seasonPass:claimShort")
          }), (null !== Tk || Bk) && (0, Xk.jsx)(ak.j, {
            className: "SeasonPassRewardPreviewSkip",
            loading: Bk,
            padDefaultFocus: !0,
            onClick: () => {
              null !== Tk && (async kk => {
                Ck();
                const jk = await (0, Jk.c)(Gk, Dk.code, Rk, tk, kk);
                Ek(jk ? kk : null)
              })(Tk)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${tk}:${Tk}`
            },
            children: (0, Xk.jsxs)("span", {
              className: "SeasonPassRewardPreviewSkipLabel",
              children: [Gk("seasonPass:skipToTier", {
                tier: tk
              }), (0, Xk.jsx)("span", {
                children: "\xb7"
              }), (0, Xk.jsx)(Kk.g, {
                amount: null !== Tk && void 0 !== Tk ? Tk : ck
              })]
            })
          }), !wk && bk && (0, Xk.jsxs)(ak.t, {
            className: "SeasonPassRewardPreviewHyper",
            onClick: () => {
              Ck(), (0, Nk.h)(`seasonPassLocked:${fk}`)
            },
            analyticsClick: {
              id: "season_pass.get_hyper",
              value: fk
            },
            children: [(0, Xk.jsx)(lk.e, {}), " ", Gk("homePage:getHyperRank")]
          })]
        }), "claimable" === Yk && Uk && (0, Xk.jsxs)(pk.e, {
          className: "SeasonPassRewardPreviewSaveForLater",
          disabled: Qk,
          onClick: () => {
            const kk = jk;
            Ak("save").then((Rk => {
              const jk = Zk.current;
              Rk && Hk.current && jk.tier === kk.tier && jk.track === kk.track && Ck()
            }))
          },
          children: [(0, Xk.jsx)(zk.c, {}), Gk("seasonPass:saveForLater")]
        }), null !== dk && (0, Xk.jsxs)("div", {
          className: "SeasonPassRewardPreviewError SmallTextBold",
          children: [(0, Xk.jsx)(Lk.e, {
            name: "triangle-exclamation"
          }), " ", Gk(dk)]
        })]
      })
    }
    var ik = jk(5320),
      Vk = jk(4854);
    let sk = null;

    function uk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      Pk((0, Xk.jsx)(gk, {
        reward: kk,
        rewardKey: Rk,
        confirmedSkipPrice: jk
      }))
    }

    function Pk(kk) {
      const Rk = Uk.NotificationProvider.showCustomPopup({
        body: kk
      });
      sk = Rk, Rk.getResult().finally((() => {
        sk === Rk && (sk = null)
      }))
    }

    function mk() {
      var kk;
      null === (kk = sk) || void 0 === kk || kk.tearDownNotification()
    }
    const hk = {
      held: "gift",
      claimed: "check",
      claimable: "gift",
      needsHyper: "lock",
      locked: "lock"
    };

    function gk(kk) {
      var Rk;
      let {
        reward: jk,
        rewardKey: Yk,
        confirmedSkipPrice: Tk
      } = kk;
      const {
        t: ck,
        selectedLanguage: Uk
      } = (0, yk.D)(), {
        userContext: bk
      } = (0, Ik.d)(), dk = (0, Ek.i)("listen"), qk = "loaded" === dk.status ? dk.view : null, nk = (0, Ak.B)(jk), Kk = (0, rk.useMemo)((() => null === nk ? (0, Ak.y)(jk) : null), [jk, nk]), {
        tier: ak,
        track: pk
      } = Yk, zk = null !== qk && ak === qk.config.tierCount, Fk = null !== (Rk = null === qk || void 0 === qk ? void 0 : qk.tileState(Yk)) && void 0 !== Rk ? Rk : null, Hk = (0, Gk.f)((0, Ak.q)(jk)), Zk = (0, ik.y)(), tk = "superGemBonus" === jk.kind && "claimed" === Fk ? jk.bundleSku : null, {
        bonuses: xk,
        loading: Jk
      } = (0, Vk.d)(null !== tk), Nk = null === tk ? void 0 : xk.get(tk), vk = (null === Nk || void 0 === Nk ? void 0 : Nk.track) === pk ? "held" : Fk;
      return (0, Xk.jsxs)("div", {
        className: Qk()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${pk}`, {
          SeasonPassRewardPreviewFinal: zk
        }),
        children: [(0, Xk.jsx)(Dk.c, {
          children: (0, Ak.p)(jk, ck, Uk.code)
        }), (0, Xk.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Xk.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: ck("seasonPass:previewTier", {
              tier: ak
            })
          }), (0, Xk.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: ["hyper" === pk ? (0, Xk.jsx)(lk.e, {}) : (0, Xk.jsx)(Lk.e, {
              name: "star"
            }), ck("hyper" === pk ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
          }), zk && (0, Xk.jsx)("span", {
            className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
            children: ck("seasonPass:finalReward")
          })]
        }), (0, Xk.jsxs)("div", {
          className: Qk()("SeasonPassRewardPreviewStage", {
            SeasonPassRewardPreviewStageGameArt: null !== Hk.src
          }),
          style: null !== Hk.src ? {
            "--previewGameArt": `url("${Hk.src}")`
          } : void 0,
          children: [null !== nk && (0, Xk.jsx)("div", {
            className: "SeasonPassRewardPreviewProfileEffect",
            children: (0, Xk.jsx)(Bk.b, {
              profileEffect: nk,
              name: bk.getPlayerName(),
              cosmetics: bk.getPlayerCosmetics()
            })
          }), null !== Kk && (0, Xk.jsx)(Ok, {
            outfit: Kk
          }), null === nk && null === Kk && (0, Xk.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Xk.jsx)(Sk.b, {
              reward: jk
            })
          })]
        }), null !== qk && null !== Fk && "empty" !== Fk && (0, Xk.jsxs)(Xk.Fragment, {
          children: [!Jk && null !== vk && "empty" !== vk && (0, Xk.jsxs)("div", {
            className: Qk()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${vk}`),
            children: [(0, Xk.jsx)(Lk.e, {
              name: hk[vk]
            }), ek(ck, qk, Yk, vk, jk)]
          }), (0, Xk.jsx)(fk, {
            reward: jk,
            rewardKey: Yk,
            tileState: Fk,
            claiming: "loaded" === dk.status && dk.claimingKeys.has((0, Ck.r)(Yk)),
            hasHyperRank: qk.state.hasHyperRank,
            skipPrice: (0, Ck.n)(qk) && ("free" === pk || qk.state.hasHyperRank) ? (0, wk.g)(qk.config, qk.state.xp, ak) : null,
            confirmedSkipPrice: Tk,
            boostChoice: (0, Ck.o)(jk, qk, Zk),
            onClaim: kk => Ek.e.claim(Yk, kk),
            closePreview: mk,
            reopenPreview: kk => {
              uk(jk, Yk, kk)
            }
          })]
        })]
      })
    }

    function ek(kk, Rk, jk, rk, Yk) {
      let {
        tier: Qk,
        track: wk
      } = jk;
      const Tk = "hyper" === wk && !Rk.state.hasHyperRank;
      switch (rk) {
        case "held":
          return "superGemBonus" === Yk.kind ? kk("superGemBonuses:previewHeld", {
            bonus: Yk.bonusGems.toLocaleString()
          }) : kk("seasonPass:claimed");
        case "claimed":
          return kk("seasonPass:claimed");
        case "claimable":
          return "superGemBonus" === Yk.kind ? kk("superGemBonuses:previewClaimable") : kk("seasonPass:previewClaimable");
        case "needsHyper":
          return kk("seasonPass:previewNeedsHyper");
        default:
          return (0, Ck.n)(Rk) ? kk(Tk ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
            tier: Qk
          }) : kk("seasonPass:seasonOver")
      }
    }

    function Wk(kk) {
      return void 0 !== kk && !((Rk = kk).endsWith("_none") || Rk === ck.i);
      var Rk
    }

    function Ok(kk) {
      let {
        outfit: Rk,
        fallback: jk
      } = kk;
      const {
        userContext: Yk
      } = (0, Ik.d)(), Qk = (0, rk.useRef)(null), {
        previewEmote: wk,
        playEmote: ck
      } = (0, dk.g)(), [yk, Uk] = (0, rk.useState)(!1), Ak = Rk.emote, Ck = Wk(Rk.cosmetics.cape) || Wk(Rk.cosmetics.back) ? Tk.e.showcase.yaw : null;
      return yk && void 0 !== jk ? jk : (0, Xk.jsx)("div", {
        className: "SeasonPassRewardPreviewCharacter",
        children: (0, Xk.jsx)(bk.d, {
          ref: Qk,
          framing: "showcase",
          forcedCosmetics: Rk.cosmetics,
          turntableFromYaw: Ck,
          UA: wk.id,
          emotePlaySeq: wk.seq,
          onReady: () => {
            var kk, Rk;
            null === (kk = Qk.current) || void 0 === kk || kk.resetCamera(), null === (Rk = Qk.current) || void 0 === Rk || Rk.setAllCosmetics(Yk.getPlayerCosmetics())
          },
          onDrawn: () => {
            null !== Ak && ck(Ak)
          },
          onSetupFailed: () => {
            Uk(!0)
          }
        })
      })
    }
  },
  39253: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      f: () => Ak
    });
    jk(5301);
    var rk = jk(1995),
      Yk = jk(4655),
      Qk = jk(5105),
      wk = jk(5323),
      Tk = jk(4721),
      ck = jk(5147),
      yk = jk(1413);

    function Uk(kk, Rk, jk, rk, Yk) {
      const wk = (0, yk.jsxs)(yk.Fragment, {
        children: [(0, yk.jsx)("div", {
          className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
          children: (0, yk.jsx)(ck.b, {
            reward: jk
          })
        }), (0, yk.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, yk.jsx)("b", {
            children: kk("seasonPass:skipCardTitle", {
              tier: rk
            })
          }), (0, yk.jsx)("span", {
            children: kk("seasonPass:skipCardDetail", {
              reward: (0, Qk.p)(jk, kk, Rk)
            })
          })]
        })]
      });
      return (0, Tk.m)(kk("seasonPass:skipTitle"), wk, Yk, "seasonPassSkip")
    }
    async function Ak(kk, Rk) {
      const jk = await wk.e.skipToTier(kk, Rk);
      return Yk.premiumCurrencyWalletStore.refresh(), null === jk && (0, rk.reportAnalyticsClick)({
        id: "season_pass.skip_done",
        value: `${kk}:${Rk}`
      }), jk
    }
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
  39262: () => {},
  39268: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);