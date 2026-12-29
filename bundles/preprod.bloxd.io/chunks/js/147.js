export const id = 147;
export const ids = [147];
export const modules = {
  10842: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return kk.active.reduce(((kk, ek) => kk + ek.cores), ek)
    }

    function Sk(kk, ek, Ck) {
      const Sk = ek - kk.freeCores;
      if (Sk <= 0) return null;
      const Tk = Xk(kk, ek);
      if (kk.ownedCores < ek) return {
        shortBy: Sk,
        kind: "ownTooFew",
        owned: kk.ownedCores,
        delegated: Tk - ek,
        upgradeTo: Tk
      };
      const wk = Tk - kk.ownedCores;
      let ik = 0;
      const Gk = [],
        Vk = [];
      for (const Xk of kk.active) Xk.unlocked || Xk.lockedUntil <= Ck ? (ik += Xk.cores, Gk.push(Xk)) : Vk.push(Xk);
      if (ik >= wk) return {
        shortBy: Sk,
        kind: "freeable",
        upgradeTo: Tk
      };
      Vk.sort(((kk, ek) => kk.lockedUntil - ek.lockedUntil));
      let Yk = Ck;
      for (const Xk of Vk) {
        if (ik >= wk && Xk.lockedUntil > Yk) break;
        Yk = Xk.lockedUntil, Gk.push(Xk), ik += Xk.cores
      }
      Gk.sort(((kk, ek) => ek.cores - kk.cores));
      const dk = [];
      let uk = 0,
        Kk = 0;
      for (const [Xk, Pk] of Gk.entries()) {
        if (uk >= wk) break;
        dk.push(Pk), uk += Pk.cores, Kk = Xk
      }
      const Qk = dk[dk.length - 1],
        Jk = Gk.findLast(((kk, ek) => ek > Kk && uk - Qk.cores + kk.cores >= wk));
      return void 0 !== Jk && (dk[dk.length - 1] = Jk), {
        shortBy: Sk,
        kind: "locked",
        until: Yk,
        toEnd: dk,
        upgradeTo: Tk
      }
    }

    function Tk(kk, ek) {
      return ek && "ownTooFew" === (null === kk || void 0 === kk ? void 0 : kk.kind) && 0 === kk.owned && 0 === kk.delegated
    }

    function wk(kk) {
      return "ownTooFew" === kk.kind && 0 === kk.owned && kk.delegated > 0
    }
    Ck.d(ek, {
      c: () => Sk,
      d: () => wk,
      f: () => Xk,
      j: () => Tk
    })
  },
  10802: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Ik
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(7963),
      wk = Ck(62),
      ik = Ck(10804),
      Gk = Ck(10813),
      Vk = Ck(10820),
      Yk = Ck(10826),
      dk = Ck(7969),
      uk = Ck(1510),
      Kk = Ck(1917),
      Qk = Ck(2019),
      Jk = Ck(10832),
      Pk = Ck(2007),
      xk = Ck(8035),
      ck = Ck(1414),
      Ak = Ck(5429),
      yk = Ck(10838),
      Uk = Ck(10842),
      Rk = Ck(10847),
      lk = Ck(10852),
      pk = Ck(10863),
      nk = Ck(5522),
      fk = Ck(10866),
      Zk = Ck(1402);

    function ak(kk) {
      let {
        noneSold: ek,
        startOnCores: Ck,
        loadingLevels: Xk
      } = kk;
      const {
        t: Sk
      } = (0, uk.D)(), {
        plans: Tk,
        loadFailed: wk,
        retry: ik,
        purchaseUnderWay: Gk,
        subscribeHeld: Yk,
        notice: dk,
        subscribePlan: Kk
      } = (0, Vk.c)(nk.d);
      return wk ? (0, Zk.jsx)(fk.g, {
        retry: ik
      }) : 0 === (null === Tk || void 0 === Tk ? void 0 : Tk.length) ? ek : null === Tk && 0 === Xk.length ? null === ek ? null : (0, Zk.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, Zk.jsx)(Qk.b, {})
      }) : (0, Zk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, Zk.jsx)("div", {
          className: "MemberCoresNote",
          children: Sk("memberCores:getNote")
        }), (0, Zk.jsx)(fk.d, {
          plans: Tk,
          loadingLevels: Xk,
          actionLabel: kk => Sk("payments:subscribe", {
            price: kk
          }),
          busy: Gk,
          paymentPending: Yk,
          notice: dk,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          startOnCores: Ck,
          onChoose: kk => {
            Kk(kk, "memberCores")
          }
        })]
      })
    }
    var qk = Ck(2886),
      bk = Ck(10815),
      rk = Ck(5707),
      Mk = Ck(1874),
      jk = Ck(3129),
      Lk = Ck(10860),
      zk = Ck(10873);

    function hk(kk) {
      let {
        management: ek,
        renewalMoves: Ck,
        ownedCores: Xk,
        delegations: Sk
      } = kk;
      const {
        t: Tk,
        selectedLanguage: ik
      } = (0, uk.D)(), [Yk, dk] = (0, wk.useState)(!1), {
        plans: Kk,
        loadFailed: Qk,
        retry: Jk
      } = (0, Vk.c)(nk.d), {
        subscription: Pk,
        levels: xk,
        movingTo: ck
      } = Ck, {
        busy: Ak,
        change: yk
      } = ek, Uk = kk => (0, Lk.c)(ik.code, kk, Pk.info.currentPeriodEnd), Rk = null === Kk ? null : (0, Gk.f)(Kk, xk), lk = xk.every((kk => kk < Xk)), pk = Pk.actions.planChangedToday;
      return (0, Zk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== ck && (0, Zk.jsxs)("div", {
          className: "MemberCoresNote",
          children: [Tk("memberCores:movingTo", {
            cores: (0, qk.I)(ck),
            date: Uk("memberCores:movingTo")
          }), Pk.actions.cancelChangeAtRenewal && (0, Zk.jsxs)(Zk.Fragment, {
            children: [" ", (0, Zk.jsx)(jk.d, {
              disabled: Ak,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                yk({
                  changeAtRenewalTo: null
                })
              },
              children: Tk("memberCores:keepPlan", {
                cores: (0, qk.I)(Xk)
              })
            })]
          })]
        }), !Yk && xk.length > 0 && 0 !== (null === Rk || void 0 === Rk ? void 0 : Rk.length) && (0, Zk.jsx)(jk.d, {
          className: "MemberCoresRenewalLink",
          disabled: Ak || pk,
          onClick: () => {
            dk(!0)
          },
          children: lk ? Tk("memberCores:moveDown") : Tk("memberCores:changeAtRenewal", {
            date: Uk("memberCores:changeAtRenewal")
          })
        }), Yk && Qk && (0, Zk.jsx)(fk.g, {
          retry: Jk
        }), Yk && !Qk && (0, Zk.jsx)(fk.d, {
          plans: Rk,
          loadingLevels: xk,
          actionLabel: () => Tk("memberCores:moveOn", {
            date: Uk("memberCores:moveOn")
          }),
          busy: Ak,
          notice: null,
          closed: pk,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnCores: Math.max(...xk),
          onChoose: kk => {
            yk({
              changeAtRenewalTo: kk.pkg.productId
            }, (() => async function(kk, ek, Ck, Xk, Sk) {
              const Tk = (0, qk.I)(kk.cores),
                wk = (0, qk.I)(ek),
                ik = Ck.length > 0,
                Gk = 1 === Ck.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
                Vk = (0, rk.f)(((kk, ek) => (0, uk.x)(Xk, kk, ek)), kk.pkg, "long");
              return !0 === await Mk.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: ik ? Gk : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: Tk,
                    date: (0, Lk.c)(Xk, "memberCores:moveTitle", Sk)
                  },
                  subtitle: ik ? {
                    owned: wk,
                    cores: Tk,
                    price: Vk,
                    memberships: (0, zk.c)(Xk, Gk, Ck)
                  } : {
                    owned: wk,
                    cores: Tk,
                    price: Vk
                  },
                  confirmText: {
                    cores: Tk
                  },
                  cancelText: {
                    cores: wk
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: ik ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(kk, Xk, (0, bk.e)(Sk, kk.cores), ik.code, Pk.info.currentPeriodEnd))).then((kk => {
              dk(kk)
            }))
          }
        })]
      })
    }
    var Dk = Ck(10881),
      Ek = Ck(6288);

    function sk(kk) {
      var ek;
      let {
        whereToLook: Ck
      } = kk;
      const {
        t: Xk
      } = (0, uk.D)(), Sk = null !== (ek = (0, Rk.e)()) && void 0 !== ek ? ek : [];
      return 0 !== Sk.length || Ck ? (0, Zk.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === Sk.length && (0, Zk.jsx)("div", {
          className: "MemberCoresNote",
          children: Xk("memberCores:emptyNote")
        }), Sk.length > 0 && (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: Xk("memberCores:storePitch")
          }), (0, Zk.jsx)(yk.d, {
            games: Sk,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function Ik() {
      var kk, ek, Ck, Xk, yk;
      const {
        t: nk
      } = (0, uk.D)(), {
        isUserContextUpdating: fk
      } = (0, ck.b)(), {
        data: qk,
        failed: bk
      } = (0, ik.g)(), rk = (0, Yk.f)(Gk.m, !0), Mk = (0, Vk.f)(rk), jk = (0, Vk.e)(rk), Lk = (0, Ek.f)(), zk = (0, xk.e)(null !== (kk = null === Lk || void 0 === Lk ? void 0 : Lk.gamePath) && void 0 !== kk ? kk : null), [Ik, tk] = (0, wk.useState)(!1), Wk = null !== (ek = null === qk || void 0 === qk ? void 0 : qk.active) && void 0 !== ek ? ek : [], Hk = (0, Gk.l)(rk.subscription, null !== (Ck = null === jk || void 0 === jk ? void 0 : jk.movingTo) && void 0 !== Ck ? Ck : null, Wk), vk = rk.loaded && null === rk.subscription, mk = (0, Rk.i)(vk), Ok = (0, ik.f)(qk, rk), gk = null === qk && (!bk || fk), Nk = null !== qk && 0 === qk.ownedCores && 0 === Wk.length, Bk = null !== Lk && null !== qk && qk.freeCores >= Lk.cores, Fk = null === Lk || null === qk ? 0 : (0, Uk.f)(qk, Lk.cores), ke = (0, Zk.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, Zk.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: nk("memberCores:noCores")
        })
      });
      return (0, Zk.jsxs)("div", {
        className: Sk()("MemberCoresPage", (0, Tk.o)()),
        children: [(0, Zk.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, Zk.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${dk})`
            }
          })
        }), (0, Zk.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, Zk.jsx)(Pk.b, {
            onClick: zk,
            children: (0, Ek.e)()
          })
        }), (0, Zk.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, Zk.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: nk("memberCores:title")
          }), gk && (0, Zk.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, Zk.jsx)(Qk.b, {})
          }), null === qk && !gk && (0, Zk.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, Zk.jsx)(Kk.c, {
              name: "face-dizzy"
            }), (0, Zk.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: nk("memberCores:loadFailed")
            }), (0, Zk.jsx)(Pk.d, {
              className: "MemberCoresButton",
              loading: Ik,
              onClick: () => {
                tk(!0), ik.e.refresh().finally((() => {
                  tk(!1)
                }))
              },
              children: nk("general:tryAgain")
            })]
          }), null !== qk && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(qk.ownedCores > 0 || null !== rk.subscription || rk.loadFailed) && (0, Zk.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [qk.ownedCores > 0 && (0, Zk.jsx)("div", {
                className: "MemberCoresCount",
                children: (0, Zk.jsx)(pk.c, {
                  mine: qk,
                  amountClassName: "MemberCoresCountFree"
                })
              }), (0, Zk.jsx)(Jk.d, {
                management: rk,
                backsMemberships: Wk.length > 0
              }), (null === (Xk = null !== jk && void 0 !== jk ? jk : Mk) || void 0 === Xk ? void 0 : Xk.subscription.actions.planChangedToday) && (0, Zk.jsx)("div", {
                className: "MemberCoresNote",
                children: nk(Ak.h)
              })]
            }), Bk && (0, Zk.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, Zk.jsx)(Pk.i, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: Lk.sku
                },
                onClick: zk,
                children: nk("memberCores:backToGame", {
                  game: Lk.gameName
                })
              }), (0, Zk.jsx)("div", {
                className: "MemberCoresNote",
                children: nk("memberCores:joinOnReturn", {
                  membership: Lk.membership
                })
              })]
            }), null !== jk && (0, Zk.jsx)(hk, {
              management: rk,
              renewalMoves: jk,
              ownedCores: qk.ownedCores,
              delegations: Wk
            }), Wk.length > 0 && (0, Zk.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, Zk.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: nk("memberCores:memberships")
              }), Ok && (0, Zk.jsx)("div", {
                className: "MemberCoresNote",
                children: nk("memberCores:coresEnded")
              }), (0, Zk.jsx)("div", {
                className: "MemberCoresList",
                children: Wk.map((kk => {
                  var ek;
                  return (0, Zk.jsx)(lk.c, {
                    delegation: kk,
                    endsAt: null !== (ek = Hk.get(kk.delegationId)) && void 0 !== ek ? ek : null
                  }, kk.delegationId)
                }))
              })]
            }), null !== Mk && (0, Zk.jsx)(Dk.c, {
              upgrading: Mk,
              startOnCores: Fk,
              saysWhyClosed: !1
            }), vk && (0, Zk.jsx)(ak, {
              noneSold: Nk ? ke : null,
              startOnCores: Fk,
              loadingLevels: null !== (yk = null === mk || void 0 === mk ? void 0 : mk.levels) && void 0 !== yk ? yk : []
            }), Nk && !vk && ke, (mk || qk.freeCores > 0) && !Bk && (0, Zk.jsx)(sk, {
              whereToLook: qk.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  10873: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(1510);

    function Sk(kk, ek, Ck) {
      const Sk = (0, Xk.r)(kk, ek),
        Tk = Ck.map((kk => {
          let {
            membershipName: ek,
            game: Ck
          } = kk;
          return null === Ck ? ek : (0, Xk.x)(Sk, "memberCores:membershipInGame", {
            membership: ek,
            game: Ck.name
          })
        }));
      return new Intl.ListFormat(Sk, {
        type: "conjunction"
      }).format(Tk)
    }
  },
  8708: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1917),
      wk = Ck(2019),
      ik = Ck(5812),
      Gk = Ck(814),
      Vk = Ck(5784),
      Yk = Ck(7178),
      dk = Ck(1402);

    function uk(kk) {
      let {
        game: ek,
        defer: Ck = !1
      } = kk;
      const Xk = (0, Gk.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uk = (0, Vk.g)(ek, Xk),
        Kk = (0, ik.e)(uk, {
          defer: Ck
        }),
        Qk = void 0 !== Kk.blurhash;
      return (0, dk.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Kk.isLoading && !Qk && (0, dk.jsx)(wk.b, {
          loaderType: "Secondary"
        }), !Kk.failed && (null !== Kk.src || Qk) && (0, dk.jsx)("div", {
          className: Sk()("SchematicImage", Yk.j, {
            SchematicImageFadeIn: Kk.fadeIn && !Qk
          }),
          style: (0, Yk.h)(Kk),
          children: (0, dk.jsx)(Yk.d, {
            image: Kk
          })
        }), Kk.failed && (0, dk.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dk.jsx)(Tk.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);