export const id = 146;
export const ids = [146];
export const modules = {
  9884: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => MU
    });
    eU(8101);
    var nU = eU(70),
      FU = eU(2051),
      OU = eU(1527),
      pU = eU(1985),
      KU = eU(1468),
      TU = eU(9891),
      wU = eU(8093),
      qU = eU(9899),
      uU = (eU(9894), eU(9913)),
      AU = eU(1899),
      lU = eU(2037),
      JU = eU(1621),
      WU = eU(2069),
      aU = eU(9919),
      zU = eU(9904),
      fU = eU(10146),
      tU = eU(1435);
    const HU = uU.g - 5;

    function DU(UU) {
      let {
        canEdit: jU
      } = UU;
      const {
        t: eU
      } = (0, OU.P)();
      return (0, tU.jsxs)(JU.c, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, tU.jsx)(AU.c, {
          name: "gamepad"
        }), (0, tU.jsx)("p", {
          children: eU(jU ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), jU && (0, tU.jsxs)(lU.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: WU.v.myGames,
          children: [eU("creatorMonetise:noGamesLink"), (0, tU.jsx)(AU.c, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function RU(UU) {
      let {
        game: jU
      } = UU;
      const {
        t: eU
      } = (0, OU.P)(), nU = jU.products.filter((UU => "membership" === UU.kind)).length, FU = jU.products.filter(uU.d).length;
      return (0, tU.jsx)("li", {
        children: (0, tU.jsxs)(lU.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, fU.h)(jU.schematicId),
          children: [(0, tU.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, tU.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: jU.published ? jU.name : eU("creatorMonetise:gameDraft", {
                name: jU.name
              })
            }), (0, tU.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [eU("creatorMonetise:gameCounts", {
                products: jU.products.length - nU,
                memberships: nU
              }), FU > 0 && (0, tU.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: eU("creatorMonetise:gameInReview", {
                  count: FU
                })
              })]
            })]
          }), (0, tU.jsx)(AU.c, {
            name: "arrow-right"
          })]
        })
      })
    }

    function LU(UU) {
      let {
        owner: jU,
        justAccepted: eU,
        state: nU
      } = UU;
      const {
        t: FU
      } = (0, OU.P)(), KU = null === jU, TU = "loaded" === nU.status ? nU.data : null, qU = null === TU ? 0 : (0, zU.d)(TU);
      return (0, tU.jsxs)(tU.Fragment, {
        children: [(0, tU.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, tU.jsx)("h1", {
            className: "StudioPageTitle",
            children: null === jU ? FU("creatorMonetise:tab") : (0, wU.g)(FU, jU)
          })
        }), eU && (0, tU.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, tU.jsx)(AU.c, {
            name: "circle-check"
          }), FU("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === jU || void 0 === jU ? void 0 : jU.tab) && (0, tU.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, tU.jsx)(AU.c, {
            name: "ban"
          }), FU("creatorMonetise:offForCreator")]
        }), "loading" === nU.status && (0, tU.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, tU.jsx)(pU.e, {})
        }), "error" === nU.status && (0, tU.jsx)("div", {
          className: "StudioPageMessage",
          children: FU("creatorMonetise:productsFailed")
        }), null !== TU && 0 === TU.length && (0, tU.jsx)(DU, {
          canEdit: KU
        }), null !== TU && TU.length > 0 && (0, tU.jsxs)(JU.c, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, tU.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, tU.jsx)(AU.c, {
              name: "gamepad"
            }), FU(KU ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), KU && qU >= HU && (0, tU.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, tU.jsx)(AU.c, {
              name: "hourglass"
            }), FU("creatorMonetise:reviewCap", {
              ...aU.h,
              count: qU
            })]
          }), (0, tU.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: TU.map((UU => (0, tU.jsx)(RU, {
              game: UU
            }, UU.schematicId)))
          })]
        })]
      })
    }
    var SU = eU(1406),
      cU = eU.n(SU);
    const NU = !1;
    var XU = eU(1414),
      oU = eU(3025),
      EU = eU(4297),
      BU = eU(3321),
      ZU = eU(1979),
      rU = eU(1858),
      YU = eU(8157);

    function IU(UU) {
      let {
        close: jU,
        onAccepted: eU
      } = UU;
      const {
        t: FU
      } = (0, OU.P)(), {
        userContext: TU
      } = (0, KU.b)(), [qU, uU] = (0, nU.useState)(null), [AU, lU] = (0, nU.useState)(0), [JU, WU] = (0, nU.useState)(null), [aU, zU] = (0, nU.useState)(!1), [fU, HU] = (0, nU.useState)(null), DU = "ok" === (null === qU || void 0 === qU ? void 0 : qU.outcome) ? qU.agreement.version : null, RU = null !== DU && DU === JU, LU = (0, nU.useCallback)((() => {
        WU(DU)
      }), [DU]), SU = () => {
        lU((UU => UU + 1))
      }, cU = "refused" === (null === fU || void 0 === fU ? void 0 : fU.kind) ? "ok" === (null === qU || void 0 === qU ? void 0 : qU.outcome) && (qU.agreement.version === fU.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : fU && "creatorMonetise:acceptFailed";
      (0, nU.useEffect)((() => {
        let UU = !0;
        return uU(null), wU.e.load(TU).then((jU => {
          UU && uU(jU)
        })).catch((() => {
          UU && uU({
            outcome: "failed"
          })
        })), () => {
          UU = !1
        }
      }), [TU, AU]);
      return (0, tU.jsxs)(rU.j, {
        close: jU,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        confirm: {
          text: RU ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !RU || aU,
          loading: aU,
          onClick: () => {
            "ok" === (null === qU || void 0 === qU ? void 0 : qU.outcome) && (zU(!0), HU(null), (0, wU.b)(TU, qU.agreement.version).then((UU => {
              "accepted" === UU.outcome ? (eU(), jU()) : "refused" === UU.outcome ? (HU({
                kind: "refused",
                version: qU.agreement.version
              }), zU(!1), SU()) : (HU({
                kind: "failed"
              }), zU(!1)), "failed" !== UU.outcome && wU.f.answered(TU, UU.status)
            })).catch((UU => {
              console.error("Failed to accept the creator agreement", UU), HU({
                kind: "failed"
              }), zU(!1)
            })))
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: jU
        },
        footer: cU && (0, tU.jsx)("div", {
          className: "CreatorAgreementError",
          children: FU(cU)
        }),
        children: ["ok" === (null === qU || void 0 === qU ? void 0 : qU.outcome) && (0, tU.jsx)(YU.b, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: LU,
          children: qU.agreement.sections.map((UU => {
            let {
              title: jU,
              paragraphs: eU
            } = UU;
            return (0, tU.jsxs)("section", {
              children: [(0, tU.jsx)("h3", {
                children: jU
              }), eU.map(((UU, jU) => (0, tU.jsx)("p", {
                children: UU
              }, jU)))]
            }, jU)
          }))
        }), "ok" !== (null === qU || void 0 === qU ? void 0 : qU.outcome) && (0, tU.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === qU && (0, tU.jsx)(pU.e, {}), "refused" === (null === qU || void 0 === qU ? void 0 : qU.outcome) && FU("creatorMonetise:acceptRefused"), "failed" === (null === qU || void 0 === qU ? void 0 : qU.outcome) && (0, tU.jsxs)(tU.Fragment, {
            children: [FU("creatorMonetise:agreementFailed"), (0, tU.jsx)(ZU.f, {
              padDefaultFocus: !0,
              onClick: SU,
              children: FU("general:tryAgain")
            })]
          })]
        })]
      })
    }
    const GU = [{
        id: "Products",
        icon: (0, tU.jsx)("img", {
          src: BU.e[0],
          alt: "",
          draggable: !1
        }),
        titleKey: "creatorMonetise:productsTitle",
        bodyKey: "creatorMonetise:productsBody"
      }, {
        id: "Memberships",
        icon: (0, tU.jsx)(EU.d, {}),
        titleKey: "creatorMonetise:membershipsTitle",
        bodyKey: "creatorMonetise:membershipsBody"
      }],
      hU = ["accountLogin", "creatorRank"];

    function VU() {
      const {
        t: UU
      } = (0, OU.P)(), {
        userContext: jU
      } = (0, KU.b)(), eU = jU.isLoggedIn();
      return (0, tU.jsx)(ZU.Z, {
        className: "StudioMonetiseFix",
        onClick: () => {
          eU ? XU.d.openAccountSettings() : (0, oU.h)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: UU(eU ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function yU(UU) {
      let {
        status: jU,
        isOwn: eU
      } = UU;
      const {
        t: nU
      } = (0, OU.P)();
      return (0, tU.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: hU.map((UU => {
          const FU = jU.requirements[UU];
          return (0, tU.jsxs)(JU.c, {
            level: 2,
            surface: "card",
            as: "li",
            className: cU()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: FU
            }),
            children: [(0, tU.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, tU.jsx)(AU.c, {
                name: FU ? "check" : "xmark"
              })
            }), (0, tU.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, tU.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: nU(`creatorMonetise:${UU}`)
              }), !FU && (0, tU.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: nU(`creatorMonetise:${UU}How`)
              })]
            }), !FU && eU && "accountLogin" === UU && (0, tU.jsx)(VU, {})]
          }, UU)
        }))
      })
    }

    function iU(UU) {
      let {
        status: jU,
        isOwn: eU,
        onAccepted: FU
      } = UU;
      const {
        t: pU
      } = (0, OU.P)(), [TU, qU] = (0, nU.useState)(!1), [uU, lU] = (0, nU.useState)(!1), [WU, aU] = (0, nU.useState)(!1), zU = null !== jU.agreement, fU = function(UU) {
        return 0 === UU ? null : 1 === UU ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(zU ? 0 : hU.filter((UU => !jU.requirements[UU])).length), {
        userContext: HU
      } = (0, KU.b)(), DU = eU && null === fU;
      (0, nU.useEffect)((() => {
        if (DU && NU) return wU.e.prefetch(HU)
      }), [DU, HU]);
      return (0, tU.jsxs)(tU.Fragment, {
        children: [(0, tU.jsxs)(JU.c, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, tU.jsx)(ZU.P, {}), (0, tU.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, tU.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, tU.jsx)(AU.c, {
                name: "sparkle"
              })
            }), (0, tU.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: eU ? pU("creatorMonetise:onboardingTitle") : (0, wU.g)(pU, jU)
            })]
          }), (0, tU.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: GU.map((UU => {
              let {
                id: jU,
                icon: eU,
                titleKey: nU,
                bodyKey: FU
              } = UU;
              return (0, tU.jsxs)(JU.c, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, tU.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: eU
                }), (0, tU.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: pU(nU)
                }), (0, tU.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: pU(FU)
                })]
              }, jU)
            }))
          }), !zU && (0, tU.jsx)(yU, {
            status: jU,
            isOwn: eU
          }), eU && (0, tU.jsxs)("div", {
            className: "StudioMonetiseAcceptRow",
            children: [(0, tU.jsxs)(ZU.o, {
              className: "StudioMonetiseAccept",
              disabled: !DU,
              loading: uU,
              onClick: () => {
                NU ? qU(!0) : (lU(!0), aU(!1), (0, wU.b)(HU, void 0).then((UU => {
                  "accepted" === UU.outcome && FU(), aU("accepted" !== UU.outcome), lU(!1), "failed" !== UU.outcome && wU.f.answered(HU, UU.status)
                })).catch((UU => {
                  console.error("Failed to enable creator monetisation", UU), aU(!0), lU(!1)
                })))
              },
              children: [(0, tU.jsx)(AU.c, {
                name: DU ? NU ? "file-lines" : "sparkle" : "lock"
              }), pU(null !== fU && void 0 !== fU ? fU : NU ? "creatorMonetise:accept" : "creatorMonetise:enableButton")]
            }), WU && (0, tU.jsx)("div", {
              className: "StudioMonetiseAcceptError",
              children: pU("creatorMonetise:enableFailed")
            })]
          })]
        }), TU && (0, tU.jsx)(IU, {
          close: () => {
            qU(!1)
          },
          onAccepted: FU
        })]
      })
    }
    var gU = eU(1853),
      QU = eU(7990),
      CU = eU(9728),
      mU = eU(10149);

    function kU(UU, jU) {
      const eU = new Set(UU);
      for (const nU of jU) eU.add(nU.product.schematicId);
      return [...eU]
    }

    function sU(UU) {
      let {
        game: {
          schematicId: jU,
          items: eU
        },
        assets: nU,
        onProduct: FU
      } = UU;
      const {
        t: pU
      } = (0, OU.P)(), [{
        product: KU,
        gameName: TU,
        ownerName: wU
      }] = eU;
      return (0, tU.jsxs)("li", {
        className: "StudioMonetiseQueueGame",
        children: [(0, tU.jsxs)(lU.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, fU.h)(jU),
          children: [pU("creatorMonetise:queueOpen", {
            game: null !== TU && void 0 !== TU ? TU : jU,
            creator: null !== wU && void 0 !== wU ? wU : KU.ownerDbId
          }), (0, tU.jsx)(AU.c, {
            name: "arrow-right"
          })]
        }), (0, tU.jsx)("ul", {
          className: "CreatorProductRows",
          children: eU.map((UU => (0, tU.jsx)(mU.e, {
            product: UU.product,
            assets: nU,
            isDeveloper: !0,
            onProduct: FU,
            inReviewQueue: !0
          }, UU.product.sku)))
        })]
      })
    }

    function bU(UU) {
      let {
        load: {
          state: jU,
          loadingMore: eU,
          loadMore: FU,
          onProduct: KU
        }
      } = UU;
      const {
        t: TU
      } = (0, OU.P)(), wU = (0, QU.d)(), qU = "loaded" === jU.status ? jU.data : null, uU = (0, nU.useMemo)((() => null === qU ? [] : function(UU) {
        let {
          items: jU,
          games: eU
        } = UU;
        return eU.flatMap((UU => {
          const eU = jU.filter((jU => jU.product.schematicId === UU));
          return 0 === eU.length ? [] : [{
            schematicId: UU,
            items: eU
          }]
        }))
      }(qU)), [qU]);
      return (0, tU.jsxs)(JU.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseReviewQueue",
        children: [(0, tU.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, tU.jsx)(AU.c, {
            name: "shield-halved"
          }), TU("creatorMonetise:queueTitle")]
        }), (0, tU.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: TU("creatorMonetise:devOnly")
        }), "loading" === jU.status && (0, tU.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, tU.jsx)(pU.e, {})
        }), "error" === jU.status && (0, tU.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: TU("creatorMonetise:queueFailed")
        }), null !== qU && 0 === uU.length && (0, tU.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: TU("creatorMonetise:queueEmpty")
        }), uU.length > 0 && (0, tU.jsx)("ul", {
          className: "StudioMonetiseQueueGames",
          children: uU.map((UU => (0, tU.jsx)(sU, {
            game: UU,
            assets: wU,
            onProduct: KU
          }, UU.schematicId)))
        }), null !== qU && null !== qU.cursor && (0, tU.jsx)(ZU.f, {
          loading: eU,
          onClick: () => {
            null !== qU.cursor && FU(qU.cursor)
          },
          children: TU("creatorMonetise:queueMore")
        })]
      })
    }

    function MU() {
      const {
        t: UU
      } = (0, OU.P)(), {
        dbId: jU
      } = (0, FU.A)(), {
        userContext: eU
      } = (0, KU.b)(), AU = (0, wU.h)(jU, {
        refresh: !0
      }), [lU, JU] = (0, nU.useState)(!1), WU = void 0 === jU, aU = "loaded" === AU.kind && ("monetiseManage" === AU.status.tab || "monetiseRevoked" === AU.status.tab && !WU), zU = (0, qU.p)(jU, aU), fU = WU && eU.playerHasRank("developer"), HU = function(UU, jU) {
        const {
          userContext: eU,
          isUserContextUpdating: FU
        } = (0, KU.b)(), [OU, pU] = (0, CU.h)((async () => {
          const UU = await (0, qU.e)(eU, null);
          return {
            ...UU,
            games: kU([], UU.items)
          }
        }), [eU], UU && !FU, "Failed to load the creator product review queue", {
          keepOnReload: () => !0
        }), [TU, wU] = (0, nU.useState)(!1);
        return {
          state: OU,
          loadingMore: TU,
          loadMore: UU => {
            wU(!0), (0, qU.e)(eU, UU).then((UU => {
              pU((jU => ({
                items: [...jU.items, ...UU.items],
                cursor: UU.cursor,
                games: kU(jU.games, UU.items)
              })))
            })).catch((UU => {
              console.error("Failed to load more of the creator product review queue", UU), gU.NotificationProvider.showAlertPopup({
                title: "creatorMonetise:queueFailed"
              })
            })).finally((() => {
              wU(!1)
            }))
          },
          onProduct: (0, nU.useCallback)((UU => {
            pU((jU => {
              const eU = jU.items.flatMap((jU => jU.product.schematicId !== UU.schematicId || jU.product.sku !== UU.sku ? [jU] : (0, uU.d)(UU) ? [{
                ...jU,
                product: UU
              }] : []));
              return {
                ...jU,
                items: eU
              }
            })), jU(UU)
          }), [pU, jU])
        }
      }(fU, zU.onProduct), [DU, RU] = (0, nU.useState)(!1);
      if (!DU && "loaded" === HU.state.status && HU.state.data.games.length > 0 && RU(!0), "loading" === AU.kind || fU && "loading" === HU.state.status) return (0, tU.jsx)("div", {
        className: "StudioPage",
        children: (0, tU.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, tU.jsx)(pU.e, {})
        })
      });
      if ("error" === AU.kind) return (0, tU.jsx)("div", {
        className: "StudioPage",
        children: (0, tU.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: UU("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: SU
      } = AU, cU = (0, tU.jsx)(bU, {
        load: HU
      });
      return (0, tU.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [fU && DU && cU, "monetiseOnboarding" === SU.tab && (0, tU.jsx)(iU, {
          status: SU,
          isOwn: WU,
          onAccepted: () => {
            JU(!0)
          }
        }), "monetiseRevoked" === SU.tab && WU && (0, tU.jsx)(TU.c, {
          status: SU
        }), aU && (0, tU.jsx)(LU, {
          owner: WU ? null : SU,
          justAccepted: WU && lU,
          state: zU.state
        }), null === SU.tab && !fU && (0, tU.jsx)("div", {
          className: "StudioPageMessage",
          children: UU("creatorMonetise:notOpenYet")
        }), fU && !DU && cU]
      })
    }
  },
  8093: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => JU,
      e: () => AU,
      f: () => wU,
      g: () => lU,
      h: () => qU,
      l: () => uU
    });
    var nU = eU(70),
      FU = eU(2020),
      OU = eU(4899),
      pU = eU(1468);
    const KU = {
        kind: "loading"
      },
      TU = "own";
    const wU = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      load(UU, jU, eU) {
        UU !== this.userContext && (this.userContext = UU, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const nU = this.states.get(jU);
        if (this.fetching.has(jU) || "loaded" === (null === nU || void 0 === nU ? void 0 : nU.kind) && !eU) return;
        this.fetching.add(jU), "loaded" !== (null === nU || void 0 === nU ? void 0 : nU.kind) && this.set(jU, KU);
        const OU = jU === TU ? {} : {
            dbId: jU
          },
          pU = this.generations.get(jU),
          wU = eU => {
            var nU;
            UU === this.userContext && (this.fetching.delete(jU), pU === this.generations.get(jU) && ("loaded" !== eU.kind && "loaded" === (null === (nU = this.states.get(jU)) || void 0 === nU ? void 0 : nU.kind) || this.set(jU, eU)))
          };
        FU.e.makeSocialApiRequest("/social/creator-monetisation/status", UU, OU, {
          retries: 2
        }).then((UU => {
          wU("ok" === UU.outcome ? {
            kind: "loaded",
            status: UU.status
          } : {
            kind: "error"
          })
        })).catch((UU => {
          console.error("Failed to load creator monetisation status", UU), wU({
            kind: "error"
          })
        }))
      }
      answered(UU, jU) {
        UU === this.userContext && (this.setAnswer(jU.dbId, jU), this.setAnswer(TU, jU))
      }
      setAnswer(UU, jU) {
        var eU;
        this.generations.set(UU, (null !== (eU = this.generations.get(UU)) && void 0 !== eU ? eU : 0) + 1), this.set(UU, {
          kind: "loaded",
          status: jU
        })
      }
      set(UU, jU) {
        this.states = new Map(this.states).set(UU, jU);
        for (const eU of this.listeners) eU()
      }
    };

    function qU(UU) {
      var jU;
      let {
        refresh: eU = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: FU,
        isUserContextUpdating: qU
      } = (0, pU.b)(), uU = null !== UU && void 0 !== UU ? UU : TU, AU = (0, OU.b)(wU);
      return (0, nU.useEffect)((() => {
        qU || wU.load(FU, uU, eU)
      }), [FU, qU, uU, eU]), null !== (jU = AU.get(uU)) && void 0 !== jU ? jU : KU
    }

    function uU(UU, jU) {
      const eU = qU();
      return jU || !UU ? jU : "loaded" === eU.kind ? null !== eU.status.tab : null
    }
    const AU = new class {
      constructor() {
        this.prefetched = null
      }
      prefetch(UU) {
        const jU = {
          userContext: UU,
          response: this.fetch(UU)
        };
        this.prefetched = jU;
        const eU = () => {
          this.prefetched === jU && (this.prefetched = null)
        };
        return jU.response.then((UU => {
          "ok" !== UU.outcome && eU()
        }), eU), eU
      }
      load(UU) {
        const jU = this.prefetched;
        return this.prefetched = null, (null === jU || void 0 === jU ? void 0 : jU.userContext) === UU ? jU.response : this.fetch(UU)
      }
      fetch(UU) {
        const jU = FU.e.makeSocialApiRequest("/social/creator-monetisation/agreement", UU, {}, {
          retries: 2
        });
        return jU.catch((UU => {
          console.error("Failed to load the creator agreement", UU)
        })), jU
      }
    };

    function lU(UU, jU) {
      var eU;
      return UU("creatorMonetise:creatorTitle", {
        name: null !== (eU = jU.name) && void 0 !== eU ? eU : jU.dbId
      })
    }
    async function JU(UU, jU) {
      return await FU.e.makeSocialApiRequest("/social/creator-monetisation/accept", UU, {
        agreementVersion: jU
      }, {
        retries: 1
      })
    }
  },
  9728: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => OU,
      h: () => FU
    });
    var nU = eU(70);

    function FU(UU, jU, eU, FU) {
      let {
        keepOnReload: OU
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [pU, KU] = (0, nU.useState)({
        status: "loading"
      });
      (0, nU.useEffect)((() => {
        if (!eU) return;
        let jU = !1;
        return KU((UU => "loaded" === UU.status && !0 === (null === OU || void 0 === OU ? void 0 : OU(UU.data)) ? UU : {
          status: "loading"
        })), UU().then((UU => {
          jU || KU({
            status: "loaded",
            data: UU
          })
        })).catch((UU => {
          console.error(FU, UU), jU || KU({
            status: "error"
          })
        })), () => {
          jU = !0
        }
      }), [eU, ...jU]);
      return [pU, (0, nU.useCallback)((UU => {
        KU((jU => "loaded" === jU.status ? {
          status: "loaded",
          data: UU(jU.data)
        } : jU))
      }), [])]
    }

    function OU(UU, jU, eU, nU) {
      return FU(UU, jU, eU, nU)[0]
    }

    function pU() {
      for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
      return jU.some((UU => "error" === UU.status)) ? "error" : jU.some((UU => "loading" === UU.status)) ? "loading" : "ready"
    }
  },
  8157: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(7195),
      KU = eU(1435);

    function TU(UU) {
      let {
        children: jU,
        className: eU,
        padDefaultFocus: FU = !1,
        onScrolledToEnd: TU
      } = UU;
      const wU = (0, nU.useRef)(null),
        {
          after: qU
        } = (0, pU.f)(wU, "y");
      return (0, nU.useEffect)((() => {
        qU || null === TU || void 0 === TU || TU()
      }), [qU, TU]), (0, KU.jsx)("div", {
        ref: wU,
        className: OU()("ScrollToEndText", eU, {
          ScrollToEndTextMoreBelow: qU
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": FU || void 0,
        children: jU
      })
    }
  },
  8101: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);