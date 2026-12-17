export const id = 151;
export const ids = [151];
export const modules = {
  10228: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => QU
    });
    var nU = eU(70),
      FU = eU(2776),
      OU = eU(10236),
      pU = eU(10242),
      KU = eU(10247),
      TU = eU(10252),
      wU = eU(10197),
      qU = eU(1527),
      uU = eU(1899),
      AU = eU(1985),
      lU = eU(10259),
      JU = eU(1979),
      WU = eU(10200),
      aU = eU(1468),
      zU = eU(10271),
      fU = eU(4297),
      tU = eU(10278),
      HU = eU(10286),
      DU = eU(4945),
      RU = eU(1406),
      LU = eU.n(RU),
      SU = eU(2807),
      cU = eU(5106),
      NU = eU(5142),
      XU = eU(5374),
      oU = eU(1435);

    function EU(UU) {
      var jU, eU, FU;
      let {
        plans: OU,
        loadingLevels: pU = SU.k,
        actionLabel: KU,
        busy: TU,
        notice: wU,
        analyticsClick: qU,
        quiet: uU = !1,
        startOnLargest: AU = !1,
        onChoose: lU
      } = UU;
      const WU = uU ? JU.f : JU.o,
        [aU, zU] = (0, nU.useState)(null),
        fU = null !== (jU = null !== (eU = null === OU || void 0 === OU ? void 0 : OU.find((UU => UU.cores === aU))) && void 0 !== eU ? eU : AU ? null === OU || void 0 === OU ? void 0 : OU.at(-1) : null === OU || void 0 === OU ? void 0 : OU[0]) && void 0 !== jU ? jU : null,
        tU = null === fU ? "\u2026" : (0, cU.f)(fU.pkg),
        HU = null !== (FU = null === OU || void 0 === OU ? void 0 : OU.map((UU => ({
          cores: UU.cores,
          price: (0, cU.f)(UU.pkg)
        })))) && void 0 !== FU ? FU : pU.map((UU => ({
          cores: UU,
          price: null
        })));
      return (0, oU.jsxs)(oU.Fragment, {
        children: [(0, oU.jsx)("div", {
          className: "MemberCorePlans",
          children: HU.map((UU => {
            let {
              cores: jU,
              price: eU
            } = UU;
            return (0, oU.jsx)(BU, {
              cores: jU,
              price: eU,
              picked: jU === (null === fU || void 0 === fU ? void 0 : fU.cores),
              disabled: null === OU || TU,
              onPick: zU
            }, jU)
          }))
        }), (0, oU.jsx)(WU, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === fU,
          loading: TU,
          onClick: () => {
            lU(fU)
          },
          analyticsClick: qU,
          children: (0, oU.jsx)(XU.d, {
            label: KU(tU),
            price: tU
          })
        }), (0, oU.jsx)(NU.e, {
          notice: wU,
          className: "SmallTextBold MemberCorePlansNotice"
        })]
      })
    }
    const BU = (0, nU.memo)((function(UU) {
      let {
        cores: jU,
        price: eU,
        picked: nU,
        disabled: FU,
        onPick: OU
      } = UU;
      const {
        t: pU
      } = (0, qU.P)(), KU = null === eU ? null : {
        price: eU,
        label: pU("store:pricePerMonth", {
          price: eU
        })
      };
      return (0, oU.jsxs)("button", {
        type: "button",
        className: LU()("MemberCorePlan", {
          Selected: nU
        }),
        "aria-pressed": nU,
        "aria-label": null === KU ? (0, SU.n)(jU) : `${(0,SU.n)(jU)}, ${KU.label}`,
        disabled: FU,
        onClick: () => {
          OU(jU)
        },
        children: [(0, oU.jsx)(fU.b, {
          amount: jU,
          className: "MemberCorePlanCount"
        }), (0, oU.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === KU && "\u2026", null !== KU && (0, oU.jsx)(XU.d, {
            ...KU
          })]
        })]
      })
    }));

    function ZU(UU) {
      let {
        retry: jU
      } = UU;
      return (0, oU.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, oU.jsx)(NU.g, {
          messageKey: "memberCores:plansLoadFailed",
          retry: jU,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }

    function rU(UU) {
      let {
        noneSold: jU
      } = UU;
      const {
        t: eU
      } = (0, qU.P)(), {
        plans: nU,
        loadFailed: FU,
        retry: OU,
        purchaseUnderWay: pU,
        notice: TU,
        subscribePlan: wU
      } = (0, KU.d)(DU.c);
      return FU ? (0, oU.jsx)(ZU, {
        retry: OU
      }) : 0 === (null === nU || void 0 === nU ? void 0 : nU.length) ? jU : (0, oU.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, oU.jsx)("div", {
          className: "MemberCoresNote",
          children: eU("memberCores:getNote")
        }), (0, oU.jsx)(EU, {
          plans: nU,
          actionLabel: UU => eU("payments:subscribe", {
            price: UU
          }),
          busy: pU,
          notice: TU,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          onChoose: UU => {
            wU(UU, "memberCores")
          }
        })]
      })
    }
    var YU = eU(1853),
      IU = eU(3039);
    const GU = {
      year: "numeric",
      month: "short",
      day: "numeric"
    };

    function hU(UU) {
      let {
        management: jU,
        renewalMoves: eU,
        ownedCores: FU,
        delegatedCores: OU
      } = UU;
      const {
        t: TU,
        selectedLanguage: wU
      } = (0, qU.P)(), [uU, AU] = (0, nU.useState)(!1), {
        plans: lU,
        loadFailed: JU,
        retry: WU
      } = (0, KU.d)(DU.c), {
        subscription: aU,
        levels: zU,
        movingTo: fU
      } = eU, {
        busy: tU,
        change: HU
      } = jU, RU = (0, qU.h)(wU.code, "memberCores:movingTo", aU.info.currentPeriodEnd, GU), LU = null === lU ? null : (0, pU.e)(lU, zU), NU = zU.every((UU => UU < FU));
      return (0, oU.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== fU && (0, oU.jsxs)("div", {
          className: "MemberCoresNote",
          children: [TU("memberCores:movingTo", {
            cores: (0, SU.n)(fU),
            date: RU
          }), aU.actions.cancelChangeAtRenewal && (0, oU.jsxs)(oU.Fragment, {
            children: [" ", (0, oU.jsx)(IU.e, {
              disabled: tU,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                HU({
                  changeAtRenewalTo: null
                })
              },
              children: TU("memberCores:keepPlan", {
                cores: (0, SU.n)(FU)
              })
            })]
          })]
        }), !uU && zU.length > 0 && 0 !== (null === LU || void 0 === LU ? void 0 : LU.length) && (0, oU.jsx)(IU.e, {
          className: "MemberCoresRenewalLink",
          disabled: tU,
          onClick: () => {
            AU(!0)
          },
          children: NU ? TU("memberCores:moveDown") : TU("memberCores:changeAtRenewal", {
            date: RU
          })
        }), uU && JU && (0, oU.jsx)(ZU, {
          retry: WU
        }), uU && !JU && (0, oU.jsx)(EU, {
          plans: LU,
          loadingLevels: zU,
          actionLabel: () => TU("memberCores:moveOn", {
            date: RU
          }),
          busy: tU,
          notice: null,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnLargest: !0,
          onChoose: UU => {
            HU({
              changeAtRenewalTo: UU.pkg.productId
            }, (() => async function(UU, jU, eU, nU) {
              const FU = (0, SU.n)(UU.cores),
                OU = (0, SU.n)(jU),
                pU = eU > UU.cores;
              return !0 === await YU.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: pU ? "memberCores:moveEnds" : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: FU,
                    date: nU
                  },
                  subtitle: {
                    owned: OU,
                    cores: FU,
                    price: (0, cU.f)(UU.pkg)
                  },
                  confirmText: {
                    cores: FU
                  },
                  cancelText: {
                    cores: OU
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: pU ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(UU, FU, OU, RU))).then((UU => {
              AU(UU)
            }))
          }
        })]
      })
    }
    var VU = eU(4834);

    function yU(UU) {
      let {
        upgrading: jU
      } = UU;
      const {
        t: eU
      } = (0, qU.P)(), {
        plans: nU,
        loadFailed: FU,
        retry: OU,
        purchaseUnderWay: TU,
        notice: wU,
        changePlan: uU
      } = (0, KU.d)(DU.c), AU = null === nU ? null : (0, pU.e)(nU, jU.levels);
      return FU ? (0, oU.jsx)(ZU, {
        retry: OU
      }) : 0 === (null === AU || void 0 === AU ? void 0 : AU.length) ? null : (0, oU.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, oU.jsx)(EU, {
          plans: AU,
          loadingLevels: jU.levels,
          actionLabel: UU => eU("payments:upgrade", {
            price: UU
          }),
          busy: TU,
          notice: wU,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: UU => {
            uU(jU, UU, "memberCores").then((UU => {
              "failed" === (null === UU || void 0 === UU ? void 0 : UU.kind) && UU.errorKey === VU.q && jU.reload()
            }))
          }
        })
      })
    }
    var iU = eU(5722);

    function gU(UU) {
      var jU;
      let {
        whereToLook: eU
      } = UU;
      const {
        t: nU
      } = (0, qU.P)(), FU = null !== (jU = (0, tU.g)()) && void 0 !== jU ? jU : [];
      return 0 !== FU.length || eU ? (0, oU.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === FU.length && (0, oU.jsx)("div", {
          className: "MemberCoresNote",
          children: nU("memberCores:emptyNote")
        }), FU.length > 0 && (0, oU.jsxs)(oU.Fragment, {
          children: [(0, oU.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: nU("memberCores:storePitch")
          }), (0, oU.jsx)(zU.e, {
            games: FU,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function QU() {
      var UU, jU;
      const {
        t: eU
      } = (0, qU.P)(), {
        isUserContextUpdating: zU
      } = (0, aU.b)(), {
        data: tU,
        failed: DU
      } = (0, OU.e)(), RU = (0, TU.c)(pU.j, !0), LU = (0, KU.h)(RU), SU = (0, KU.e)(RU), cU = (0, iU.g)(), NU = (0, WU.d)(null !== (UU = null === cU || void 0 === cU ? void 0 : cU.gamePath) && void 0 !== UU ? UU : null), [XU, EU] = (0, nU.useState)(!1), BU = null !== (jU = null === tU || void 0 === tU ? void 0 : tU.active) && void 0 !== jU ? jU : [], ZU = RU.loaded && null === RU.subscription, YU = (0, FU.useMemberCorePlansSold)(), IU = (0, OU.d)(tU, RU), GU = null === tU && (!DU || zU), VU = null !== tU && 0 === tU.ownedCores && 0 === BU.length, QU = null !== cU && null !== tU && tU.freeCores >= cU.cores, CU = (0, oU.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, oU.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: eU("memberCores:noCores")
        })
      });
      return (0, oU.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, oU.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, oU.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${wU})`
            }
          })
        }), (0, oU.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, oU.jsx)(JU.c, {
            onClick: NU,
            children: null === cU ? eU("general:back") : eU("memberCores:backToGame", {
              game: cU.gameName
            })
          })
        }), (0, oU.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, oU.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: eU("memberCores:title")
          }), GU && (0, oU.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, oU.jsx)(AU.e, {})
          }), null === tU && !GU && (0, oU.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, oU.jsx)(uU.c, {
              name: "face-dizzy"
            }), (0, oU.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: eU("memberCores:loadFailed")
            }), (0, oU.jsx)(JU.f, {
              className: "MemberCoresButton",
              loading: XU,
              onClick: () => {
                EU(!0), OU.c.refresh().finally((() => {
                  EU(!1)
                }))
              },
              children: eU("general:tryAgain")
            })]
          }), null !== tU && (0, oU.jsxs)(oU.Fragment, {
            children: [(tU.ownedCores > 0 || null !== RU.subscription || RU.loadFailed) && (0, oU.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [tU.ownedCores > 0 && (0, oU.jsxs)("div", {
                className: "MemberCoresCount",
                children: [(0, oU.jsx)(fU.b, {
                  amount: tU.freeCores,
                  className: "MemberCoresCountFree"
                }), eU(1 === tU.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
                  owned: String(tU.ownedCores)
                })]
              }), (0, oU.jsx)(lU.e, {
                management: RU,
                backsMemberships: BU.length > 0
              })]
            }), QU && (0, oU.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, oU.jsx)(JU.o, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: cU.sku
                },
                onClick: NU,
                children: eU("memberCores:backToGame", {
                  game: cU.gameName
                })
              }), (0, oU.jsx)("div", {
                className: "MemberCoresNote",
                children: eU("memberCores:joinOnReturn", {
                  membership: cU.membership
                })
              })]
            }), null !== LU && (0, oU.jsx)(yU, {
              upgrading: LU
            }), null !== SU && (0, oU.jsx)(hU, {
              management: RU,
              renewalMoves: SU,
              ownedCores: tU.ownedCores,
              delegatedCores: tU.ownedCores - tU.freeCores
            }), ZU && (0, oU.jsx)(rU, {
              noneSold: VU ? CU : null
            }), VU && !ZU && CU, BU.length > 0 && (0, oU.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, oU.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: eU("memberCores:memberships")
              }), IU && (0, oU.jsx)("div", {
                className: "MemberCoresNote",
                children: eU("memberCores:coresEnded")
              }), (0, oU.jsx)("div", {
                className: "MemberCoresList",
                children: BU.map((UU => (0, oU.jsx)(HU.d, {
                  delegation: UU
                }, UU.delegationId)))
              })]
            }), (ZU && YU || tU.freeCores > 0) && !QU && (0, oU.jsx)(gU, {
              whereToLook: tU.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  8109: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1899),
      pU = eU(1985),
      KU = eU(5281),
      TU = eU(858),
      wU = eU(5236),
      qU = eU(6697),
      uU = eU(1435);

    function AU(UU) {
      let {
        game: jU
      } = UU;
      const eU = (0, TU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nU = (0, wU.e)(jU, eU),
        AU = (0, KU.i)(nU),
        lU = void 0 !== AU.blurhash;
      return (0, uU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AU.isLoading && !lU && (0, uU.jsx)(pU.e, {
          loaderType: "Secondary"
        }), !AU.failed && (null !== AU.src || lU) && (0, uU.jsx)("div", {
          className: FU()("SchematicImage", qU.i, {
            SchematicImageFadeIn: AU.fadeIn && !lU
          }),
          style: (0, qU.f)(AU),
          children: (0, uU.jsx)(qU.c, {
            image: AU
          })
        }), AU.failed && (0, uU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uU.jsx)(OU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10208: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU
    });
    var nU = eU(70),
      FU = eU(2051),
      OU = eU(2690),
      pU = eU(1414);

    function KU() {
      const UU = (0, FU.u)();
      (0, nU.useEffect)((() => {
        OU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), pU.d.close({
          gameState: "landingPage"
        })
      }), [UU.key])
    }
  },
  10200: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU
    });
    var nU = eU(803),
      FU = eU(2037),
      OU = eU(7170),
      pU = eU(10208),
      KU = eU(1468);

    function TU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const jU = (0, FU.useNavigatePreserveSearch)(),
        {
          userContext: eU
        } = (0, KU.b)();
      (0, pU.b)();
      const TU = () => {
        const OU = (0, FU.getPreviousLocation)();
        null !== UU ? jU(OU === UU ? -1 : UU) : null === OU || OU.startsWith("/play") ? jU((0, nU.d)({
          name: eU.getPlayerName()
        })) : jU(-1)
      };
      return (0, OU.c)(TU), TU
    }
  },
  10247: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => lU,
      e: () => uU,
      h: () => qU
    });
    var nU = eU(70),
      FU = eU(2807),
      OU = eU(2776),
      pU = eU(10242),
      KU = eU(5370);

    function TU(UU) {
      return null !== UU && UU.info.store === (0, OU.getBillingStore)()
    }

    function wU(UU) {
      return (0, nU.useMemo)((() => null === UU ? [] : (0, pU.b)(UU)), [UU])
    }

    function qU(UU) {
      let {
        subscription: jU,
        reload: eU
      } = UU;
      const nU = wU(TU(jU) ? jU.actions.changeTo : null);
      return null === jU || 0 === nU.length ? null : {
        subscription: jU,
        levels: nU,
        reload: eU
      }
    }

    function uU(UU) {
      var jU;
      let {
        subscription: eU
      } = UU;
      const nU = TU(eU),
        OU = wU(nU ? eU.actions.changeAtRenewalTo : null),
        pU = nU ? eU.info.pendingProductId : null,
        KU = null === pU ? null : null !== (jU = (0, FU.o)(pU)) && void 0 !== jU ? jU : null;
      return null === eU || 0 === OU.length && null === KU ? null : {
        subscription: eU,
        levels: OU,
        movingTo: KU
      }
    }
    const AU = {
      placementId: FU.p,
      plan: {
        item: FU.p
      },
      loadPreview: null
    };

    function lU(UU) {
      const jU = (0, OU.useMemberCorePlansSold)(),
        {
          offer: eU,
          purchaseUnderWay: nU,
          notice: FU,
          subscribeHeld: TU,
          mountedRef: wU,
          checkOut: qU,
          retry: uU
        } = (0, KU.f)(AU, UU);
      let lU = null;
      return jU && "unavailable" !== (null === eU || void 0 === eU ? void 0 : eU.kind) ? "loaded" === (null === eU || void 0 === eU ? void 0 : eU.kind) && (lU = (0, pU.h)(eU.packages)) : lU = [], {
        plans: lU,
        loadFailed: jU && "loadFailed" === (null === eU || void 0 === eU ? void 0 : eU.kind),
        retry: uU,
        purchaseUnderWay: nU || TU,
        notice: FU,
        subscribePlan: function(UU, jU) {
          return qU(UU.pkg, jU)
        },
        changePlan: async function(UU, jU, eU) {
          const nU = await qU(jU.pkg, eU, UU.subscription.key);
          return wU.current && "completed" === (null === nU || void 0 === nU ? void 0 : nU.kind) && UU.reload(), nU
        }
      }
    }
  },
  10197: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);