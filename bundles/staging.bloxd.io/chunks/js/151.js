export const id = 151;
export const ids = [151];
export const modules = {
  9932: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => sk
    });
    var rk = jk(76),
      Yk = jk(2691),
      Qk = jk(9938),
      wk = jk(9945),
      Tk = jk(9952),
      ck = jk(9954),
      yk = jk(9901),
      Uk = jk(1528),
      Ak = jk(1867),
      Ck = jk(1982),
      Ek = jk(9969),
      Gk = jk(1970),
      Lk = jk(9907),
      Dk = jk(1454),
      bk = jk(9980),
      Bk = jk(4277),
      Ik = jk(9987),
      dk = jk(9989),
      lk = jk(4886),
      Sk = jk(1383),
      qk = jk.n(Sk),
      nk = jk(2725),
      Kk = jk(5021),
      ak = jk(5043),
      pk = jk(5293),
      zk = jk(1413);

    function Fk(kk) {
      var Rk, jk, Yk;
      let {
        plans: Qk,
        loadingLevels: wk = nk.h,
        actionLabel: Tk,
        busy: ck,
        notice: yk,
        analyticsClick: Uk,
        quiet: Ak = !1,
        startOnLargest: Ck = !1,
        onChoose: Ek
      } = kk;
      const Lk = Ak ? Gk.d : Gk.j,
        [Dk, bk] = (0, rk.useState)(null),
        Bk = null !== (Rk = null !== (jk = null === Qk || void 0 === Qk ? void 0 : Qk.find((kk => kk.cores === Dk))) && void 0 !== jk ? jk : Ck ? null === Qk || void 0 === Qk ? void 0 : Qk.at(-1) : null === Qk || void 0 === Qk ? void 0 : Qk[0]) && void 0 !== Rk ? Rk : null,
        Ik = null === Bk ? "\u2026" : (0, Kk.f)(Bk.pkg),
        dk = null !== (Yk = null === Qk || void 0 === Qk ? void 0 : Qk.map((kk => ({
          cores: kk.cores,
          price: (0, Kk.f)(kk.pkg)
        })))) && void 0 !== Yk ? Yk : wk.map((kk => ({
          cores: kk,
          price: null
        })));
      return (0, zk.jsxs)(zk.Fragment, {
        children: [(0, zk.jsx)("div", {
          className: "MemberCorePlans",
          children: dk.map((kk => {
            let {
              cores: Rk,
              price: jk
            } = kk;
            return (0, zk.jsx)(Hk, {
              cores: Rk,
              price: jk,
              picked: Rk === (null === Bk || void 0 === Bk ? void 0 : Bk.cores),
              disabled: null === Qk || ck,
              onPick: bk
            }, Rk)
          }))
        }), (0, zk.jsx)(Lk, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === Bk,
          loading: ck,
          onClick: () => {
            Ek(Bk)
          },
          analyticsClick: Uk,
          children: (0, zk.jsx)(pk.c, {
            label: Tk(Ik),
            price: Ik
          })
        }), (0, zk.jsx)(ak.e, {
          notice: yk,
          className: "SmallTextBold MemberCorePlansNotice"
        })]
      })
    }
    const Hk = (0, rk.memo)((function(kk) {
      let {
        cores: Rk,
        price: jk,
        picked: rk,
        disabled: Yk,
        onPick: Qk
      } = kk;
      const {
        t: wk
      } = (0, Uk.D)(), Tk = null === jk ? null : {
        price: jk,
        label: wk("store:pricePerMonth", {
          price: jk
        })
      };
      return (0, zk.jsxs)("button", {
        type: "button",
        className: qk()("MemberCorePlan", {
          Selected: rk
        }),
        "aria-pressed": rk,
        "aria-label": null === Tk ? (0, nk.m)(Rk) : `${(0,nk.m)(Rk)}, ${Tk.label}`,
        disabled: Yk,
        onClick: () => {
          Qk(Rk)
        },
        children: [(0, zk.jsx)(Bk.b, {
          amount: Rk,
          className: "MemberCorePlanCount"
        }), (0, zk.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === Tk && "\u2026", null !== Tk && (0, zk.jsx)(pk.c, {
            ...Tk
          })]
        })]
      })
    }));

    function Zk(kk) {
      let {
        retry: Rk
      } = kk;
      return (0, zk.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, zk.jsx)(ak.i, {
          messageKey: "memberCores:plansLoadFailed",
          retry: Rk,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }

    function tk(kk) {
      let {
        noneSold: Rk
      } = kk;
      const {
        t: jk
      } = (0, Uk.D)(), {
        plans: rk,
        loadFailed: Yk,
        retry: Qk,
        purchaseUnderWay: wk,
        notice: ck,
        subscribePlan: yk
      } = (0, Tk.e)(lk.b);
      return Yk ? (0, zk.jsx)(Zk, {
        retry: Qk
      }) : 0 === (null === rk || void 0 === rk ? void 0 : rk.length) ? Rk : (0, zk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, zk.jsx)("div", {
          className: "MemberCoresNote",
          children: jk("memberCores:getNote")
        }), (0, zk.jsx)(Fk, {
          plans: rk,
          actionLabel: kk => jk("payments:subscribe", {
            price: kk
          }),
          busy: wk,
          notice: ck,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          onChoose: kk => {
            yk(kk, "memberCores")
          }
        })]
      })
    }
    var Xk = jk(1828),
      xk = jk(2978);
    const Jk = {
      year: "numeric",
      month: "short",
      day: "numeric"
    };

    function Nk(kk) {
      let {
        management: Rk,
        renewalMoves: jk,
        ownedCores: Yk,
        delegatedCores: Qk
      } = kk;
      const {
        t: ck,
        selectedLanguage: yk
      } = (0, Uk.D)(), [Ak, Ck] = (0, rk.useState)(!1), {
        plans: Ek,
        loadFailed: Gk,
        retry: Lk
      } = (0, Tk.e)(lk.b), {
        subscription: Dk,
        levels: bk,
        movingTo: Bk
      } = jk, {
        busy: Ik,
        change: dk
      } = Rk, Sk = (0, Uk.e)(yk.code, "memberCores:movingTo", Dk.info.currentPeriodEnd, Jk), qk = null === Ek ? null : (0, wk.e)(Ek, bk), ak = bk.every((kk => kk < Yk));
      return (0, zk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== Bk && (0, zk.jsxs)("div", {
          className: "MemberCoresNote",
          children: [ck("memberCores:movingTo", {
            cores: (0, nk.m)(Bk),
            date: Sk
          }), Dk.actions.cancelChangeAtRenewal && (0, zk.jsxs)(zk.Fragment, {
            children: [" ", (0, zk.jsx)(xk.e, {
              disabled: Ik,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                dk({
                  changeAtRenewalTo: null
                })
              },
              children: ck("memberCores:keepPlan", {
                cores: (0, nk.m)(Yk)
              })
            })]
          })]
        }), !Ak && bk.length > 0 && 0 !== (null === qk || void 0 === qk ? void 0 : qk.length) && (0, zk.jsx)(xk.e, {
          className: "MemberCoresRenewalLink",
          disabled: Ik,
          onClick: () => {
            Ck(!0)
          },
          children: ak ? ck("memberCores:moveDown") : ck("memberCores:changeAtRenewal", {
            date: Sk
          })
        }), Ak && Gk && (0, zk.jsx)(Zk, {
          retry: Lk
        }), Ak && !Gk && (0, zk.jsx)(Fk, {
          plans: qk,
          loadingLevels: bk,
          actionLabel: () => ck("memberCores:moveOn", {
            date: Sk
          }),
          busy: Ik,
          notice: null,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnLargest: !0,
          onChoose: kk => {
            dk({
              changeAtRenewalTo: kk.pkg.productId
            }, (() => async function(kk, Rk, jk, rk) {
              const Yk = (0, nk.m)(kk.cores),
                Qk = (0, nk.m)(Rk),
                wk = jk > kk.cores;
              return !0 === await Xk.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: wk ? "memberCores:moveEnds" : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: Yk,
                    date: rk
                  },
                  subtitle: {
                    owned: Qk,
                    cores: Yk,
                    price: (0, Kk.f)(kk.pkg)
                  },
                  confirmText: {
                    cores: Yk
                  },
                  cancelText: {
                    cores: Qk
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: wk ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(kk, Yk, Qk, Sk))).then((kk => {
              Ck(kk)
            }))
          }
        })]
      })
    }
    var vk = jk(4783);

    function fk(kk) {
      let {
        upgrading: Rk
      } = kk;
      const {
        t: jk
      } = (0, Uk.D)(), {
        plans: rk,
        loadFailed: Yk,
        retry: Qk,
        purchaseUnderWay: ck,
        notice: yk,
        changePlan: Ak
      } = (0, Tk.e)(lk.b), Ck = null === rk ? null : (0, wk.e)(rk, Rk.levels);
      return Yk ? (0, zk.jsx)(Zk, {
        retry: Qk
      }) : 0 === (null === Ck || void 0 === Ck ? void 0 : Ck.length) ? null : (0, zk.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, zk.jsx)(Fk, {
          plans: Ck,
          loadingLevels: Rk.levels,
          actionLabel: kk => jk("payments:upgrade", {
            price: kk
          }),
          busy: ck,
          notice: yk,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: kk => {
            Ak(Rk, kk, "memberCores").then((kk => {
              "failed" === (null === kk || void 0 === kk ? void 0 : kk.kind) && kk.errorKey === vk.r && Rk.reload()
            }))
          }
        })
      })
    }
    var ik = jk(5582);

    function Vk(kk) {
      var Rk;
      let {
        whereToLook: jk
      } = kk;
      const {
        t: rk
      } = (0, Uk.D)(), Yk = null !== (Rk = (0, Ik.h)()) && void 0 !== Rk ? Rk : [];
      return 0 !== Yk.length || jk ? (0, zk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === Yk.length && (0, zk.jsx)("div", {
          className: "MemberCoresNote",
          children: rk("memberCores:emptyNote")
        }), Yk.length > 0 && (0, zk.jsxs)(zk.Fragment, {
          children: [(0, zk.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: rk("memberCores:storePitch")
          }), (0, zk.jsx)(bk.e, {
            games: Yk,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function sk() {
      var kk, Rk;
      const {
        t: jk
      } = (0, Uk.D)(), {
        isUserContextUpdating: bk
      } = (0, Dk.d)(), {
        data: Ik,
        failed: lk
      } = (0, Qk.i)(), Sk = (0, ck.b)(wk.i, !0), qk = (0, Tk.j)(Sk), nk = (0, Tk.g)(Sk), Kk = (0, ik.f)(), ak = (0, Lk.d)(null !== (kk = null === Kk || void 0 === Kk ? void 0 : Kk.gamePath) && void 0 !== kk ? kk : null), [pk, Fk] = (0, rk.useState)(!1), Hk = null !== (Rk = null === Ik || void 0 === Ik ? void 0 : Ik.active) && void 0 !== Rk ? Rk : [], Zk = Sk.loaded && null === Sk.subscription, Xk = (0, Yk.useMemberCorePlansSold)(), xk = (0, Qk.h)(Ik, Sk), Jk = null === Ik && (!lk || bk), vk = null !== Ik && 0 === Ik.ownedCores && 0 === Hk.length, sk = null !== Kk && null !== Ik && Ik.freeCores >= Kk.cores, uk = (0, zk.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, zk.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: jk("memberCores:noCores")
        })
      });
      return (0, zk.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, zk.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, zk.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${yk})`
            }
          })
        }), (0, zk.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, zk.jsx)(Gk.c, {
            onClick: ak,
            children: null === Kk ? jk("general:back") : jk("memberCores:backToGame", {
              game: Kk.gameName
            })
          })
        }), (0, zk.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, zk.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: jk("memberCores:title")
          }), Jk && (0, zk.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, zk.jsx)(Ck.c, {})
          }), null === Ik && !Jk && (0, zk.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, zk.jsx)(Ak.e, {
              name: "face-dizzy"
            }), (0, zk.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: jk("memberCores:loadFailed")
            }), (0, zk.jsx)(Gk.d, {
              className: "MemberCoresButton",
              loading: pk,
              onClick: () => {
                Fk(!0), Qk.e.refresh().finally((() => {
                  Fk(!1)
                }))
              },
              children: jk("general:tryAgain")
            })]
          }), null !== Ik && (0, zk.jsxs)(zk.Fragment, {
            children: [(Ik.ownedCores > 0 || null !== Sk.subscription || Sk.loadFailed) && (0, zk.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [Ik.ownedCores > 0 && (0, zk.jsxs)("div", {
                className: "MemberCoresCount",
                children: [(0, zk.jsx)(Bk.b, {
                  amount: Ik.freeCores,
                  className: "MemberCoresCountFree"
                }), jk(1 === Ik.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
                  owned: String(Ik.ownedCores)
                })]
              }), (0, zk.jsx)(Ek.d, {
                management: Sk,
                backsMemberships: Hk.length > 0
              })]
            }), sk && (0, zk.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, zk.jsx)(Gk.j, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: Kk.sku
                },
                onClick: ak,
                children: jk("memberCores:backToGame", {
                  game: Kk.gameName
                })
              }), (0, zk.jsx)("div", {
                className: "MemberCoresNote",
                children: jk("memberCores:joinOnReturn", {
                  membership: Kk.membership
                })
              })]
            }), null !== qk && (0, zk.jsx)(fk, {
              upgrading: qk
            }), null !== nk && (0, zk.jsx)(Nk, {
              management: Sk,
              renewalMoves: nk,
              ownedCores: Ik.ownedCores,
              delegatedCores: Ik.ownedCores - Ik.freeCores
            }), Zk && (0, zk.jsx)(tk, {
              noneSold: vk ? uk : null
            }), vk && !Zk && uk, Hk.length > 0 && (0, zk.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, zk.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: jk("memberCores:memberships")
              }), xk && (0, zk.jsx)("div", {
                className: "MemberCoresNote",
                children: jk("memberCores:coresEnded")
              }), (0, zk.jsx)("div", {
                className: "MemberCoresList",
                children: Hk.map((kk => (0, zk.jsx)(dk.b, {
                  delegation: kk
                }, kk.delegationId)))
              })]
            }), (Zk && Xk || Ik.freeCores > 0) && !sk && (0, zk.jsx)(Vk, {
              whereToLook: Ik.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  7920: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ck
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1867),
      wk = jk(1982),
      Tk = jk(5161),
      ck = jk(835),
      yk = jk(5114),
      Uk = jk(6556),
      Ak = jk(1413);

    function Ck(kk) {
      let {
        game: Rk
      } = kk;
      const jk = (0, ck.is99NightsCrazyGamesBundle)() ? "large" : "small",
        rk = (0, yk.g)(Rk, jk),
        Ck = (0, Tk.f)(rk),
        Ek = void 0 !== Ck.blurhash;
      return (0, Ak.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ck.isLoading && !Ek && (0, Ak.jsx)(wk.c, {
          loaderType: "Secondary"
        }), !Ck.failed && (null !== Ck.src || Ek) && (0, Ak.jsx)("div", {
          className: Yk()("SchematicImage", Uk.g, {
            SchematicImageFadeIn: Ck.fadeIn && !Ek
          }),
          style: (0, Uk.f)(Ck),
          children: (0, Ak.jsx)(Uk.b, {
            image: Ck
          })
        }), Ck.failed && (0, Ak.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ak.jsx)(Qk.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9916: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk
    });
    var rk = jk(76),
      Yk = jk(2044),
      Qk = jk(2604),
      wk = jk(1386);

    function Tk() {
      const kk = (0, Yk.v)();
      (0, rk.useEffect)((() => {
        Qk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), wk.g.close({
          gameState: "landingPage"
        })
      }), [kk.key])
    }
  },
  9907: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck
    });
    var rk = jk(787),
      Yk = jk(2034),
      Qk = jk(7022),
      wk = jk(9916),
      Tk = jk(1454);

    function ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Rk = (0, Yk.useNavigatePreserveSearch)(),
        {
          userContext: jk
        } = (0, Tk.d)();
      (0, wk.e)();
      const ck = () => {
        const Qk = (0, Yk.getPreviousLocation)();
        null !== kk ? Rk(Qk === kk ? -1 : kk) : null === Qk || Qk.startsWith("/play") ? Rk((0, rk.m)({
          name: jk.getPlayerName()
        })) : Rk(-1)
      };
      return (0, Qk.e)(ck), ck
    }
  },
  9952: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ek,
      g: () => Ak,
      j: () => Uk
    });
    var rk = jk(76),
      Yk = jk(2725),
      Qk = jk(2691),
      wk = jk(9945),
      Tk = jk(5277);

    function ck(kk) {
      return null !== kk && kk.info.store === (0, Qk.getBillingStore)()
    }

    function yk(kk) {
      return (0, rk.useMemo)((() => null === kk ? [] : (0, wk.b)(kk)), [kk])
    }

    function Uk(kk) {
      let {
        subscription: Rk,
        reload: jk
      } = kk;
      const rk = yk(ck(Rk) ? Rk.actions.changeTo : null);
      return null === Rk || 0 === rk.length ? null : {
        subscription: Rk,
        levels: rk,
        reload: jk
      }
    }

    function Ak(kk) {
      var Rk;
      let {
        subscription: jk
      } = kk;
      const rk = ck(jk),
        Qk = yk(rk ? jk.actions.changeAtRenewalTo : null),
        wk = rk ? jk.info.pendingProductId : null,
        Tk = null === wk ? null : null !== (Rk = (0, Yk.n)(wk)) && void 0 !== Rk ? Rk : null;
      return null === jk || 0 === Qk.length && null === Tk ? null : {
        subscription: jk,
        levels: Qk,
        movingTo: Tk
      }
    }
    const Ck = {
      placementId: Yk.r,
      plan: {
        item: Yk.r
      },
      loadPreview: null
    };

    function Ek(kk) {
      const Rk = (0, Qk.useMemberCorePlansSold)(),
        {
          offer: jk,
          purchaseUnderWay: rk,
          notice: Yk,
          subscribeHeld: ck,
          mountedRef: yk,
          checkOut: Uk,
          retry: Ak
        } = (0, Tk.g)(Ck, kk);
      let Ek = null;
      return Rk && "unavailable" !== (null === jk || void 0 === jk ? void 0 : jk.kind) ? "loaded" === (null === jk || void 0 === jk ? void 0 : jk.kind) && (Ek = (0, wk.f)(jk.packages)) : Ek = [], {
        plans: Ek,
        loadFailed: Rk && "loadFailed" === (null === jk || void 0 === jk ? void 0 : jk.kind),
        retry: Ak,
        purchaseUnderWay: rk || ck,
        notice: Yk,
        subscribePlan: function(kk, Rk) {
          return Uk(kk.pkg, Rk)
        },
        changePlan: async function(kk, Rk, jk) {
          const rk = await Uk(Rk.pkg, jk, kk.subscription.key);
          return yk.current && "completed" === (null === rk || void 0 === rk ? void 0 : rk.kind) && kk.reload(), rk
        }
      }
    }
  },
  9901: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);