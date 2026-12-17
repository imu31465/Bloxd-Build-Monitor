export const id = 151;
export const ids = [151];
export const modules = {
  9858: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => JO
    });
    var TO = MO(63),
      SO = MO(2685),
      HO = MO(9867),
      IO = MO(9873),
      uO = MO(9876),
      kO = MO(9883),
      aO = MO(9827),
      QO = MO(1489),
      LO = MO(1844),
      gO = MO(1951),
      zO = MO(9899),
      EO = MO(1940),
      PO = MO(9835),
      xO = MO(1410),
      XO = MO(9909),
      pO = MO(4203),
      wO = MO(9918),
      CO = MO(9925),
      ZO = MO(4792),
      KO = MO(1348),
      UO = MO.n(KO),
      sO = MO(2712),
      AO = MO(4937),
      RO = MO(4970),
      jO = MO(5216),
      eO = MO(1386);

    function yO(OO) {
      var DO, MO, SO;
      let {
        plans: HO,
        loadingLevels: IO = sO.j,
        actionLabel: uO,
        busy: kO,
        notice: aO,
        analyticsClick: QO,
        quiet: LO = !1,
        startOnLargest: gO = !1,
        onChoose: zO
      } = OO;
      const PO = LO ? EO.f : EO.m,
        [xO, XO] = (0, TO.useState)(null),
        pO = null !== (DO = null !== (MO = null === HO || void 0 === HO ? void 0 : HO.find((OO => OO.cores === xO))) && void 0 !== MO ? MO : gO ? null === HO || void 0 === HO ? void 0 : HO.at(-1) : null === HO || void 0 === HO ? void 0 : HO[0]) && void 0 !== DO ? DO : null,
        wO = null === pO ? "\u2026" : (0, AO.e)(pO.pkg),
        CO = null !== (SO = null === HO || void 0 === HO ? void 0 : HO.map((OO => ({
          cores: OO.cores,
          price: (0, AO.e)(OO.pkg)
        })))) && void 0 !== SO ? SO : IO.map((OO => ({
          cores: OO,
          price: null
        })));
      return (0, eO.jsxs)(eO.Fragment, {
        children: [(0, eO.jsx)("div", {
          className: "MemberCorePlans",
          children: CO.map((OO => {
            let {
              cores: DO,
              price: MO
            } = OO;
            return (0, eO.jsx)(iO, {
              cores: DO,
              price: MO,
              picked: DO === (null === pO || void 0 === pO ? void 0 : pO.cores),
              disabled: null === HO || kO,
              onPick: XO
            }, DO)
          }))
        }), (0, eO.jsx)(PO, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === pO,
          loading: kO,
          onClick: () => {
            zO(pO)
          },
          analyticsClick: QO,
          children: (0, eO.jsx)(jO.b, {
            label: uO(wO),
            price: wO
          })
        }), (0, eO.jsx)(RO.b, {
          notice: aO,
          className: "SmallTextBold MemberCorePlansNotice"
        })]
      })
    }
    const iO = (0, TO.memo)((function(OO) {
      let {
        cores: DO,
        price: MO,
        picked: TO,
        disabled: SO,
        onPick: HO
      } = OO;
      const {
        t: IO
      } = (0, QO.E)(), uO = null === MO ? null : {
        price: MO,
        label: IO("store:pricePerMonth", {
          price: MO
        })
      };
      return (0, eO.jsxs)("button", {
        type: "button",
        className: UO()("MemberCorePlan", {
          Selected: TO
        }),
        "aria-pressed": TO,
        "aria-label": null === uO ? (0, sO.q)(DO) : `${(0,sO.q)(DO)}, ${uO.label}`,
        disabled: SO,
        onClick: () => {
          HO(DO)
        },
        children: [(0, eO.jsx)(pO.e, {
          amount: DO,
          className: "MemberCorePlanCount"
        }), (0, eO.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === uO && "\u2026", null !== uO && (0, eO.jsx)(jO.b, {
            ...uO
          })]
        })]
      })
    }));

    function YO(OO) {
      let {
        retry: DO
      } = OO;
      return (0, eO.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, eO.jsx)(RO.e, {
          messageKey: "memberCores:plansLoadFailed",
          retry: DO,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }

    function WO(OO) {
      let {
        noneSold: DO
      } = OO;
      const {
        t: MO
      } = (0, QO.E)(), {
        plans: TO,
        loadFailed: SO,
        retry: HO,
        purchaseUnderWay: IO,
        notice: kO,
        subscribePlan: aO
      } = (0, uO.e)(ZO.c);
      return SO ? (0, eO.jsx)(YO, {
        retry: HO
      }) : 0 === (null === TO || void 0 === TO ? void 0 : TO.length) ? DO : (0, eO.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, eO.jsx)("div", {
          className: "MemberCoresNote",
          children: MO("memberCores:getNote")
        }), (0, eO.jsx)(yO, {
          plans: TO,
          actionLabel: OO => MO("payments:subscribe", {
            price: OO
          }),
          busy: IO,
          notice: kO,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          onChoose: OO => {
            aO(OO, "memberCores")
          }
        })]
      })
    }
    var fO = MO(1804),
      NO = MO(2918);
    const lO = {
      year: "numeric",
      month: "short",
      day: "numeric"
    };

    function dO(OO) {
      let {
        management: DO,
        renewalMoves: MO,
        ownedCores: SO,
        delegatedCores: HO
      } = OO;
      const {
        t: kO,
        selectedLanguage: aO
      } = (0, QO.E)(), [LO, gO] = (0, TO.useState)(!1), {
        plans: zO,
        loadFailed: EO,
        retry: PO
      } = (0, uO.e)(ZO.c), {
        subscription: xO,
        levels: XO,
        movingTo: pO
      } = MO, {
        busy: wO,
        change: CO
      } = DO, KO = (0, QO.g)(aO.code, "memberCores:movingTo", xO.info.currentPeriodEnd, lO), UO = null === zO ? null : (0, IO.g)(zO, XO), RO = XO.every((OO => OO < SO));
      return (0, eO.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== pO && (0, eO.jsxs)("div", {
          className: "MemberCoresNote",
          children: [kO("memberCores:movingTo", {
            cores: (0, sO.q)(pO),
            date: KO
          }), xO.actions.cancelChangeAtRenewal && (0, eO.jsxs)(eO.Fragment, {
            children: [" ", (0, eO.jsx)(NO.b, {
              disabled: wO,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                CO({
                  changeAtRenewalTo: null
                })
              },
              children: kO("memberCores:keepPlan", {
                cores: (0, sO.q)(SO)
              })
            })]
          })]
        }), !LO && XO.length > 0 && 0 !== (null === UO || void 0 === UO ? void 0 : UO.length) && (0, eO.jsx)(NO.b, {
          className: "MemberCoresRenewalLink",
          disabled: wO,
          onClick: () => {
            gO(!0)
          },
          children: RO ? kO("memberCores:moveDown") : kO("memberCores:changeAtRenewal", {
            date: KO
          })
        }), LO && EO && (0, eO.jsx)(YO, {
          retry: PO
        }), LO && !EO && (0, eO.jsx)(yO, {
          plans: UO,
          loadingLevels: XO,
          actionLabel: () => kO("memberCores:moveOn", {
            date: KO
          }),
          busy: wO,
          notice: null,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnLargest: !0,
          onChoose: OO => {
            CO({
              changeAtRenewalTo: OO.pkg.productId
            }, (() => async function(OO, DO, MO, TO) {
              const SO = (0, sO.q)(OO.cores),
                HO = (0, sO.q)(DO),
                IO = MO > OO.cores;
              return !0 === await fO.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: IO ? "memberCores:moveEnds" : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: SO,
                    date: TO
                  },
                  subtitle: {
                    owned: HO,
                    cores: SO,
                    price: (0, AO.e)(OO.pkg)
                  },
                  confirmText: {
                    cores: SO
                  },
                  cancelText: {
                    cores: HO
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: IO ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(OO, SO, HO, KO))).then((OO => {
              gO(OO)
            }))
          }
        })]
      })
    }
    var qO = MO(4696);

    function hO(OO) {
      let {
        upgrading: DO
      } = OO;
      const {
        t: MO
      } = (0, QO.E)(), {
        plans: TO,
        loadFailed: SO,
        retry: HO,
        purchaseUnderWay: kO,
        notice: aO,
        changePlan: LO
      } = (0, uO.e)(ZO.c), gO = null === TO ? null : (0, IO.g)(TO, DO.levels);
      return SO ? (0, eO.jsx)(YO, {
        retry: HO
      }) : 0 === (null === gO || void 0 === gO ? void 0 : gO.length) ? null : (0, eO.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, eO.jsx)(yO, {
          plans: gO,
          loadingLevels: DO.levels,
          actionLabel: OO => MO("payments:upgrade", {
            price: OO
          }),
          busy: kO,
          notice: aO,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: OO => {
            LO(DO, OO, "memberCores").then((OO => {
              "failed" === (null === OO || void 0 === OO ? void 0 : OO.kind) && OO.errorKey === qO.n && DO.reload()
            }))
          }
        })
      })
    }
    var rO = MO(5517);

    function cO(OO) {
      var DO;
      let {
        whereToLook: MO
      } = OO;
      const {
        t: TO
      } = (0, QO.E)(), SO = null !== (DO = (0, wO.f)()) && void 0 !== DO ? DO : [];
      return 0 !== SO.length || MO ? (0, eO.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === SO.length && (0, eO.jsx)("div", {
          className: "MemberCoresNote",
          children: TO("memberCores:emptyNote")
        }), SO.length > 0 && (0, eO.jsxs)(eO.Fragment, {
          children: [(0, eO.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: TO("memberCores:storePitch")
          }), (0, eO.jsx)(XO.d, {
            games: SO,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function JO() {
      var OO, DO;
      const {
        t: MO
      } = (0, QO.E)(), {
        isUserContextUpdating: XO
      } = (0, xO.d)(), {
        data: wO,
        failed: ZO
      } = (0, HO.g)(), KO = (0, kO.b)(IO.n, !0), UO = (0, uO.j)(KO), sO = (0, uO.g)(KO), AO = (0, rO.f)(), RO = (0, PO.d)(null !== (OO = null === AO || void 0 === AO ? void 0 : AO.gamePath) && void 0 !== OO ? OO : null), [jO, yO] = (0, TO.useState)(!1), iO = null !== (DO = null === wO || void 0 === wO ? void 0 : wO.active) && void 0 !== DO ? DO : [], YO = KO.loaded && null === KO.subscription, fO = (0, SO.useMemberCorePlansSold)(), NO = (0, HO.f)(wO, KO), lO = null === wO && (!ZO || XO), qO = null !== wO && 0 === wO.ownedCores && 0 === iO.length, JO = null !== AO && null !== wO && wO.freeCores >= AO.cores, BO = (0, eO.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, eO.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: MO("memberCores:noCores")
        })
      });
      return (0, eO.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, eO.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, eO.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${aO})`
            }
          })
        }), (0, eO.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, eO.jsx)(EO.b, {
            onClick: RO,
            children: null === AO ? MO("general:back") : MO("memberCores:backToGame", {
              game: AO.gameName
            })
          })
        }), (0, eO.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, eO.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: MO("memberCores:title")
          }), lO && (0, eO.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, eO.jsx)(gO.c, {})
          }), null === wO && !lO && (0, eO.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, eO.jsx)(LO.b, {
              name: "face-dizzy"
            }), (0, eO.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: MO("memberCores:loadFailed")
            }), (0, eO.jsx)(EO.f, {
              className: "MemberCoresButton",
              loading: jO,
              onClick: () => {
                yO(!0), HO.e.refresh().finally((() => {
                  yO(!1)
                }))
              },
              children: MO("general:tryAgain")
            })]
          }), null !== wO && (0, eO.jsxs)(eO.Fragment, {
            children: [(wO.ownedCores > 0 || null !== KO.subscription || KO.loadFailed) && (0, eO.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [wO.ownedCores > 0 && (0, eO.jsxs)("div", {
                className: "MemberCoresCount",
                children: [(0, eO.jsx)(pO.e, {
                  amount: wO.freeCores,
                  className: "MemberCoresCountFree"
                }), MO(1 === wO.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
                  owned: String(wO.ownedCores)
                })]
              }), (0, eO.jsx)(zO.b, {
                management: KO,
                backsMemberships: iO.length > 0
              })]
            }), JO && (0, eO.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, eO.jsx)(EO.m, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: AO.sku
                },
                onClick: RO,
                children: MO("memberCores:backToGame", {
                  game: AO.gameName
                })
              }), (0, eO.jsx)("div", {
                className: "MemberCoresNote",
                children: MO("memberCores:joinOnReturn", {
                  membership: AO.membership
                })
              })]
            }), null !== UO && (0, eO.jsx)(hO, {
              upgrading: UO
            }), null !== sO && (0, eO.jsx)(dO, {
              management: KO,
              renewalMoves: sO,
              ownedCores: wO.ownedCores,
              delegatedCores: wO.ownedCores - wO.freeCores
            }), YO && (0, eO.jsx)(WO, {
              noneSold: qO ? BO : null
            }), qO && !YO && BO, iO.length > 0 && (0, eO.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, eO.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: MO("memberCores:memberships")
              }), NO && (0, eO.jsx)("div", {
                className: "MemberCoresNote",
                children: MO("memberCores:coresEnded")
              }), (0, eO.jsx)("div", {
                className: "MemberCoresList",
                children: iO.map((OO => (0, eO.jsx)(CO.c, {
                  delegation: OO
                }, OO.delegationId)))
              })]
            }), (YO && fO || wO.freeCores > 0) && !JO && (0, eO.jsx)(cO, {
              whereToLook: wO.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  7848: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1844),
      IO = MO(1951),
      uO = MO(5102),
      kO = MO(761),
      aO = MO(5038),
      QO = MO(6510),
      LO = MO(1386);

    function gO(OO) {
      let {
        game: DO
      } = OO;
      const MO = (0, kO.is99NightsCrazyGamesBundle)() ? "large" : "small",
        TO = (0, aO.f)(DO, MO),
        gO = (0, uO.h)(TO),
        zO = void 0 !== gO.blurhash;
      return (0, LO.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gO.isLoading && !zO && (0, LO.jsx)(IO.c, {
          loaderType: "Secondary"
        }), !gO.failed && (null !== gO.src || zO) && (0, LO.jsx)("div", {
          className: SO()("SchematicImage", QO.i, {
            SchematicImageFadeIn: gO.fadeIn && !zO
          }),
          style: (0, QO.e)(gO),
          children: (0, LO.jsx)(QO.d, {
            image: gO
          })
        }), gO.failed && (0, LO.jsx)("div", {
          className: "SchematicImageError",
          children: (0, LO.jsx)(HO.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  9839: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO
    });
    var TO = MO(63),
      SO = MO(2014),
      HO = MO(2601),
      IO = MO(1357);

    function uO() {
      const OO = (0, SO.s)();
      (0, TO.useEffect)((() => {
        HO.gameBridge.send("leaveGame", {
          reloadPath: null
        }), IO.i.close({
          gameState: "landingPage"
        })
      }), [OO.key])
    }
  },
  9835: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO
    });
    var TO = MO(702),
      SO = MO(2005),
      HO = MO(7008),
      IO = MO(9839),
      uO = MO(1410);

    function kO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const DO = (0, SO.useNavigatePreserveSearch)(),
        {
          userContext: MO
        } = (0, uO.d)();
      (0, IO.e)();
      const kO = () => {
        const HO = (0, SO.getPreviousLocation)();
        null !== OO ? DO(HO === OO ? -1 : OO) : null === HO || HO.startsWith("/play") ? DO((0, TO.l)({
          name: MO.getPlayerName()
        })) : DO(-1)
      };
      return (0, HO.e)(kO), kO
    }
  },
  9876: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => zO,
      g: () => LO,
      j: () => QO
    });
    var TO = MO(63),
      SO = MO(2712),
      HO = MO(2685),
      IO = MO(9873),
      uO = MO(5203);

    function kO(OO) {
      return null !== OO && OO.info.store === (0, HO.getBillingStore)()
    }

    function aO(OO) {
      return (0, TO.useMemo)((() => null === OO ? [] : (0, IO.e)(OO)), [OO])
    }

    function QO(OO) {
      let {
        subscription: DO,
        reload: MO
      } = OO;
      const TO = aO(kO(DO) ? DO.actions.changeTo : null);
      return null === DO || 0 === TO.length ? null : {
        subscription: DO,
        levels: TO,
        reload: MO
      }
    }

    function LO(OO) {
      var DO;
      let {
        subscription: MO
      } = OO;
      const TO = kO(MO),
        HO = aO(TO ? MO.actions.changeAtRenewalTo : null),
        IO = TO ? MO.info.pendingProductId : null,
        uO = null === IO ? null : null !== (DO = (0, SO.r)(IO)) && void 0 !== DO ? DO : null;
      return null === MO || 0 === HO.length && null === uO ? null : {
        subscription: MO,
        levels: HO,
        movingTo: uO
      }
    }
    const gO = {
      placementId: SO.s,
      plan: {
        item: SO.s
      },
      loadPreview: null
    };

    function zO(OO) {
      const DO = (0, HO.useMemberCorePlansSold)(),
        {
          offer: MO,
          purchaseUnderWay: TO,
          notice: SO,
          subscribeHeld: kO,
          mountedRef: aO,
          checkOut: QO,
          retry: LO
        } = (0, uO.h)(gO, OO);
      let zO = null;
      return DO && "unavailable" !== (null === MO || void 0 === MO ? void 0 : MO.kind) ? "loaded" === (null === MO || void 0 === MO ? void 0 : MO.kind) && (zO = (0, IO.j)(MO.packages)) : zO = [], {
        plans: zO,
        loadFailed: DO && "loadFailed" === (null === MO || void 0 === MO ? void 0 : MO.kind),
        retry: LO,
        purchaseUnderWay: TO || kO,
        notice: SO,
        subscribePlan: function(OO, DO) {
          return QO(OO.pkg, DO)
        },
        changePlan: async function(OO, DO, MO) {
          const TO = await QO(DO.pkg, MO, OO.subscription.key);
          return aO.current && "completed" === (null === TO || void 0 === TO ? void 0 : TO.kind) && OO.reload(), TO
        }
      }
    }
  },
  9827: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);