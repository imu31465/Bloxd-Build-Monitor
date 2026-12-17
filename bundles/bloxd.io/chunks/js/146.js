export const id = 146;
export const ids = [146];
export const modules = {
  9520: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => vO
    });
    MO(7846);
    var TO = MO(63),
      SO = MO(2014),
      HO = MO(1489),
      IO = MO(1951),
      uO = MO(1410),
      kO = MO(9523),
      aO = MO(7836),
      QO = MO(9533),
      LO = (MO(9531), MO(9543)),
      gO = MO(1844),
      zO = MO(2005),
      EO = MO(1564),
      PO = MO(2028),
      xO = MO(9545),
      XO = MO(9539),
      pO = MO(9770),
      wO = MO(1386);
    const CO = LO.g - 5;

    function ZO(OO) {
      let {
        canEdit: DO
      } = OO;
      const {
        t: MO
      } = (0, HO.E)();
      return (0, wO.jsxs)(EO.b, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, wO.jsx)(gO.b, {
          name: "gamepad"
        }), (0, wO.jsx)("p", {
          children: MO(DO ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), DO && (0, wO.jsxs)(zO.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: PO.v.myGames,
          children: [MO("creatorMonetise:noGamesLink"), (0, wO.jsx)(gO.b, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function KO(OO) {
      let {
        game: DO
      } = OO;
      const {
        t: MO
      } = (0, HO.E)(), TO = DO.products.filter((OO => "membership" === OO.kind)).length, SO = DO.products.filter(LO.c).length;
      return (0, wO.jsx)("li", {
        children: (0, wO.jsxs)(zO.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, pO.d)(DO.schematicId),
          children: [(0, wO.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, wO.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: DO.published ? DO.name : MO("creatorMonetise:gameDraft", {
                name: DO.name
              })
            }), (0, wO.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [MO("creatorMonetise:gameCounts", {
                products: DO.products.length - TO,
                memberships: TO
              }), SO > 0 && (0, wO.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: MO("creatorMonetise:gameInReview", {
                  count: SO
                })
              })]
            })]
          }), (0, wO.jsx)(gO.b, {
            name: "arrow-right"
          })]
        })
      })
    }

    function UO(OO) {
      let {
        owner: DO,
        justAccepted: MO,
        state: TO
      } = OO;
      const {
        t: SO
      } = (0, HO.E)(), uO = null === DO, kO = "loaded" === TO.status ? TO.data : null, QO = null === kO ? 0 : (0, XO.e)(kO);
      return (0, wO.jsxs)(wO.Fragment, {
        children: [(0, wO.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, wO.jsx)("h1", {
            className: "StudioPageTitle",
            children: null === DO ? SO("creatorMonetise:tab") : (0, aO.i)(SO, DO)
          })
        }), MO && (0, wO.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, wO.jsx)(gO.b, {
            name: "circle-check"
          }), SO("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === DO || void 0 === DO ? void 0 : DO.tab) && (0, wO.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, wO.jsx)(gO.b, {
            name: "ban"
          }), SO("creatorMonetise:offForCreator")]
        }), "loading" === TO.status && (0, wO.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, wO.jsx)(IO.c, {})
        }), "error" === TO.status && (0, wO.jsx)("div", {
          className: "StudioPageMessage",
          children: SO("creatorMonetise:productsFailed")
        }), null !== kO && 0 === kO.length && (0, wO.jsx)(ZO, {
          canEdit: uO
        }), null !== kO && kO.length > 0 && (0, wO.jsxs)(EO.b, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, wO.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, wO.jsx)(gO.b, {
              name: "gamepad"
            }), SO(uO ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), uO && QO >= CO && (0, wO.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, wO.jsx)(gO.b, {
              name: "hourglass"
            }), SO("creatorMonetise:reviewCap", {
              ...xO.e,
              count: QO
            })]
          }), (0, wO.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: kO.map((OO => (0, wO.jsx)(KO, {
              game: OO
            }, OO.schematicId)))
          })]
        })]
      })
    }
    var sO = MO(1348),
      AO = MO.n(sO);
    const RO = !1;
    var jO = MO(1357),
      eO = MO(2895),
      yO = MO(4203),
      iO = MO(3208),
      YO = MO(1940),
      WO = MO(1809),
      fO = MO(7884);

    function NO(OO) {
      let {
        close: DO,
        onAccepted: MO
      } = OO;
      const {
        t: SO
      } = (0, HO.E)(), {
        userContext: kO
      } = (0, uO.d)(), [QO, LO] = (0, TO.useState)(null), [gO, zO] = (0, TO.useState)(0), [EO, PO] = (0, TO.useState)(null), [xO, XO] = (0, TO.useState)(!1), [pO, CO] = (0, TO.useState)(null), ZO = "ok" === (null === QO || void 0 === QO ? void 0 : QO.outcome) ? QO.agreement.version : null, KO = null !== ZO && ZO === EO, UO = (0, TO.useCallback)((() => {
        PO(ZO)
      }), [ZO]), sO = () => {
        zO((OO => OO + 1))
      }, AO = "refused" === (null === pO || void 0 === pO ? void 0 : pO.kind) ? "ok" === (null === QO || void 0 === QO ? void 0 : QO.outcome) && (QO.agreement.version === pO.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : pO && "creatorMonetise:acceptFailed";
      (0, TO.useEffect)((() => {
        let OO = !0;
        return LO(null), aO.f.load(kO).then((DO => {
          OO && LO(DO)
        })).catch((() => {
          OO && LO({
            outcome: "failed"
          })
        })), () => {
          OO = !1
        }
      }), [kO, gO]);
      return (0, wO.jsxs)(WO.g, {
        close: DO,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        confirm: {
          text: KO ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !KO || xO,
          loading: xO,
          onClick: () => {
            "ok" === (null === QO || void 0 === QO ? void 0 : QO.outcome) && (XO(!0), CO(null), (0, aO.d)(kO, QO.agreement.version).then((OO => {
              "accepted" === OO.outcome ? (MO(), DO()) : "refused" === OO.outcome ? (CO({
                kind: "refused",
                version: QO.agreement.version
              }), XO(!1), sO()) : (CO({
                kind: "failed"
              }), XO(!1)), "failed" !== OO.outcome && aO.h.answered(kO, OO.status)
            })).catch((OO => {
              console.error("Failed to accept the creator agreement", OO), CO({
                kind: "failed"
              }), XO(!1)
            })))
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: DO
        },
        footer: AO && (0, wO.jsx)("div", {
          className: "CreatorAgreementError",
          children: SO(AO)
        }),
        children: ["ok" === (null === QO || void 0 === QO ? void 0 : QO.outcome) && (0, wO.jsx)(fO.d, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: UO,
          children: QO.agreement.sections.map((OO => {
            let {
              title: DO,
              paragraphs: MO
            } = OO;
            return (0, wO.jsxs)("section", {
              children: [(0, wO.jsx)("h3", {
                children: DO
              }), MO.map(((OO, DO) => (0, wO.jsx)("p", {
                children: OO
              }, DO)))]
            }, DO)
          }))
        }), "ok" !== (null === QO || void 0 === QO ? void 0 : QO.outcome) && (0, wO.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === QO && (0, wO.jsx)(IO.c, {}), "refused" === (null === QO || void 0 === QO ? void 0 : QO.outcome) && SO("creatorMonetise:acceptRefused"), "failed" === (null === QO || void 0 === QO ? void 0 : QO.outcome) && (0, wO.jsxs)(wO.Fragment, {
            children: [SO("creatorMonetise:agreementFailed"), (0, wO.jsx)(YO.f, {
              padDefaultFocus: !0,
              onClick: sO,
              children: SO("general:tryAgain")
            })]
          })]
        })]
      })
    }
    const lO = [{
        id: "Products",
        icon: (0, wO.jsx)("img", {
          src: iO.b[0],
          alt: "",
          draggable: !1
        }),
        titleKey: "creatorMonetise:productsTitle",
        bodyKey: "creatorMonetise:productsBody"
      }, {
        id: "Memberships",
        icon: (0, wO.jsx)(yO.f, {}),
        titleKey: "creatorMonetise:membershipsTitle",
        bodyKey: "creatorMonetise:membershipsBody"
      }],
      dO = ["accountLogin", "creatorRank"];

    function qO() {
      const {
        t: OO
      } = (0, HO.E)(), {
        userContext: DO
      } = (0, uO.d)(), MO = DO.isLoggedIn();
      return (0, wO.jsx)(YO.X, {
        className: "StudioMonetiseFix",
        onClick: () => {
          MO ? jO.i.openAccountSettings() : (0, eO.f)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: OO(MO ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function hO(OO) {
      let {
        status: DO,
        isOwn: MO
      } = OO;
      const {
        t: TO
      } = (0, HO.E)();
      return (0, wO.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: dO.map((OO => {
          const SO = DO.requirements[OO];
          return (0, wO.jsxs)(EO.b, {
            level: 2,
            surface: "card",
            as: "li",
            className: AO()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: SO
            }),
            children: [(0, wO.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, wO.jsx)(gO.b, {
                name: SO ? "check" : "xmark"
              })
            }), (0, wO.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, wO.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: TO(`creatorMonetise:${OO}`)
              }), !SO && (0, wO.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: TO(`creatorMonetise:${OO}How`)
              })]
            }), !SO && MO && "accountLogin" === OO && (0, wO.jsx)(qO, {})]
          }, OO)
        }))
      })
    }

    function rO(OO) {
      let {
        status: DO,
        isOwn: MO,
        onAccepted: SO
      } = OO;
      const {
        t: IO
      } = (0, HO.E)(), [kO, QO] = (0, TO.useState)(!1), [LO, zO] = (0, TO.useState)(!1), [PO, xO] = (0, TO.useState)(!1), XO = null !== DO.agreement, pO = function(OO) {
        return 0 === OO ? null : 1 === OO ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(XO ? 0 : dO.filter((OO => !DO.requirements[OO])).length), {
        userContext: CO
      } = (0, uO.d)(), ZO = MO && null === pO;
      (0, TO.useEffect)((() => {
        if (ZO && RO) return aO.f.prefetch(CO)
      }), [ZO, CO]);
      return (0, wO.jsxs)(wO.Fragment, {
        children: [(0, wO.jsxs)(EO.b, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, wO.jsx)(YO.J, {}), (0, wO.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, wO.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, wO.jsx)(gO.b, {
                name: "sparkle"
              })
            }), (0, wO.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: MO ? IO("creatorMonetise:onboardingTitle") : (0, aO.i)(IO, DO)
            })]
          }), (0, wO.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: lO.map((OO => {
              let {
                id: DO,
                icon: MO,
                titleKey: TO,
                bodyKey: SO
              } = OO;
              return (0, wO.jsxs)(EO.b, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, wO.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: MO
                }), (0, wO.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: IO(TO)
                }), (0, wO.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: IO(SO)
                })]
              }, DO)
            }))
          }), !XO && (0, wO.jsx)(hO, {
            status: DO,
            isOwn: MO
          }), MO && (0, wO.jsxs)("div", {
            className: "StudioMonetiseAcceptRow",
            children: [(0, wO.jsxs)(YO.m, {
              className: "StudioMonetiseAccept",
              disabled: !ZO,
              loading: LO,
              onClick: () => {
                RO ? QO(!0) : (zO(!0), xO(!1), (0, aO.d)(CO, void 0).then((OO => {
                  "accepted" === OO.outcome && SO(), xO("accepted" !== OO.outcome), zO(!1), "failed" !== OO.outcome && aO.h.answered(CO, OO.status)
                })).catch((OO => {
                  console.error("Failed to enable creator monetisation", OO), xO(!0), zO(!1)
                })))
              },
              children: [(0, wO.jsx)(gO.b, {
                name: ZO ? RO ? "file-lines" : "sparkle" : "lock"
              }), IO(null !== pO && void 0 !== pO ? pO : RO ? "creatorMonetise:accept" : "creatorMonetise:enableButton")]
            }), PO && (0, wO.jsx)("div", {
              className: "StudioMonetiseAcceptError",
              children: IO("creatorMonetise:enableFailed")
            })]
          })]
        }), kO && (0, wO.jsx)(NO, {
          close: () => {
            QO(!1)
          },
          onAccepted: SO
        })]
      })
    }
    var cO = MO(1804),
      JO = MO(7753),
      BO = MO(9398),
      mO = MO(9777);

    function FO(OO, DO) {
      const MO = new Set(OO);
      for (const TO of DO) MO.add(TO.product.schematicId);
      return [...MO]
    }

    function tO(OO) {
      let {
        game: {
          schematicId: DO,
          items: MO
        },
        assets: TO,
        onProduct: SO
      } = OO;
      const {
        t: IO
      } = (0, HO.E)(), [{
        product: uO,
        gameName: kO,
        ownerName: aO
      }] = MO;
      return (0, wO.jsxs)("li", {
        className: "StudioMonetiseQueueGame",
        children: [(0, wO.jsxs)(zO.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, pO.d)(DO),
          children: [IO("creatorMonetise:queueOpen", {
            game: null !== kO && void 0 !== kO ? kO : DO,
            creator: null !== aO && void 0 !== aO ? aO : uO.ownerDbId
          }), (0, wO.jsx)(gO.b, {
            name: "arrow-right"
          })]
        }), (0, wO.jsx)("ul", {
          className: "CreatorProductRows",
          children: MO.map((OO => (0, wO.jsx)(mO.e, {
            product: OO.product,
            assets: TO,
            isDeveloper: !0,
            onProduct: SO,
            inReviewQueue: !0
          }, OO.product.sku)))
        })]
      })
    }

    function oO(OO) {
      let {
        load: {
          state: DO,
          loadingMore: MO,
          loadMore: SO,
          onProduct: uO
        }
      } = OO;
      const {
        t: kO
      } = (0, HO.E)(), aO = (0, JO.b)(), QO = "loaded" === DO.status ? DO.data : null, LO = (0, TO.useMemo)((() => null === QO ? [] : function(OO) {
        let {
          items: DO,
          games: MO
        } = OO;
        return MO.flatMap((OO => {
          const MO = DO.filter((DO => DO.product.schematicId === OO));
          return 0 === MO.length ? [] : [{
            schematicId: OO,
            items: MO
          }]
        }))
      }(QO)), [QO]);
      return (0, wO.jsxs)(EO.b, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseReviewQueue",
        children: [(0, wO.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, wO.jsx)(gO.b, {
            name: "shield-halved"
          }), kO("creatorMonetise:queueTitle")]
        }), (0, wO.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: kO("creatorMonetise:devOnly")
        }), "loading" === DO.status && (0, wO.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, wO.jsx)(IO.c, {})
        }), "error" === DO.status && (0, wO.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: kO("creatorMonetise:queueFailed")
        }), null !== QO && 0 === LO.length && (0, wO.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: kO("creatorMonetise:queueEmpty")
        }), LO.length > 0 && (0, wO.jsx)("ul", {
          className: "StudioMonetiseQueueGames",
          children: LO.map((OO => (0, wO.jsx)(tO, {
            game: OO,
            assets: aO,
            onProduct: uO
          }, OO.schematicId)))
        }), null !== QO && null !== QO.cursor && (0, wO.jsx)(YO.f, {
          loading: MO,
          onClick: () => {
            null !== QO.cursor && SO(QO.cursor)
          },
          children: kO("creatorMonetise:queueMore")
        })]
      })
    }

    function vO() {
      const {
        t: OO
      } = (0, HO.E)(), {
        dbId: DO
      } = (0, SO.z)(), {
        userContext: MO
      } = (0, uO.d)(), gO = (0, aO.l)(DO, {
        refresh: !0
      }), [zO, EO] = (0, TO.useState)(!1), PO = void 0 === DO, xO = "loaded" === gO.kind && ("monetiseManage" === gO.status.tab || "monetiseRevoked" === gO.status.tab && !PO), XO = (0, QO.q)(DO, xO), pO = PO && MO.playerHasRank("developer"), CO = function(OO, DO) {
        const {
          userContext: MO,
          isUserContextUpdating: SO
        } = (0, uO.d)(), [HO, IO] = (0, BO.h)((async () => {
          const OO = await (0, QO.c)(MO, null);
          return {
            ...OO,
            games: FO([], OO.items)
          }
        }), [MO], OO && !SO, "Failed to load the creator product review queue", {
          keepOnReload: () => !0
        }), [kO, aO] = (0, TO.useState)(!1);
        return {
          state: HO,
          loadingMore: kO,
          loadMore: OO => {
            aO(!0), (0, QO.c)(MO, OO).then((OO => {
              IO((DO => ({
                items: [...DO.items, ...OO.items],
                cursor: OO.cursor,
                games: FO(DO.games, OO.items)
              })))
            })).catch((OO => {
              console.error("Failed to load more of the creator product review queue", OO), cO.NotificationProvider.showAlertPopup({
                title: "creatorMonetise:queueFailed"
              })
            })).finally((() => {
              aO(!1)
            }))
          },
          onProduct: (0, TO.useCallback)((OO => {
            IO((DO => {
              const MO = DO.items.flatMap((DO => DO.product.schematicId !== OO.schematicId || DO.product.sku !== OO.sku ? [DO] : (0, LO.c)(OO) ? [{
                ...DO,
                product: OO
              }] : []));
              return {
                ...DO,
                items: MO
              }
            })), DO(OO)
          }), [IO, DO])
        }
      }(pO, XO.onProduct), [ZO, KO] = (0, TO.useState)(!1);
      if (!ZO && "loaded" === CO.state.status && CO.state.data.games.length > 0 && KO(!0), "loading" === gO.kind || pO && "loading" === CO.state.status) return (0, wO.jsx)("div", {
        className: "StudioPage",
        children: (0, wO.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, wO.jsx)(IO.c, {})
        })
      });
      if ("error" === gO.kind) return (0, wO.jsx)("div", {
        className: "StudioPage",
        children: (0, wO.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: OO("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: sO
      } = gO, AO = (0, wO.jsx)(oO, {
        load: CO
      });
      return (0, wO.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [pO && ZO && AO, "monetiseOnboarding" === sO.tab && (0, wO.jsx)(rO, {
          status: sO,
          isOwn: PO,
          onAccepted: () => {
            EO(!0)
          }
        }), "monetiseRevoked" === sO.tab && PO && (0, wO.jsx)(kO.b, {
          status: sO
        }), xO && (0, wO.jsx)(UO, {
          owner: PO ? null : sO,
          justAccepted: PO && zO,
          state: XO.state
        }), null === sO.tab && !pO && (0, wO.jsx)("div", {
          className: "StudioPageMessage",
          children: OO("creatorMonetise:notOpenYet")
        }), pO && !ZO && AO]
      })
    }
  },
  7836: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => EO,
      f: () => gO,
      h: () => aO,
      i: () => zO,
      l: () => QO,
      p: () => LO
    });
    var TO = MO(63),
      SO = MO(1989),
      HO = MO(4750),
      IO = MO(1410);
    const uO = {
        kind: "loading"
      },
      kO = "own";
    const aO = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      load(OO, DO, MO) {
        OO !== this.userContext && (this.userContext = OO, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const TO = this.states.get(DO);
        if (this.fetching.has(DO) || "loaded" === (null === TO || void 0 === TO ? void 0 : TO.kind) && !MO) return;
        this.fetching.add(DO), "loaded" !== (null === TO || void 0 === TO ? void 0 : TO.kind) && this.set(DO, uO);
        const HO = DO === kO ? {} : {
            dbId: DO
          },
          IO = this.generations.get(DO),
          aO = MO => {
            var TO;
            OO === this.userContext && (this.fetching.delete(DO), IO === this.generations.get(DO) && ("loaded" !== MO.kind && "loaded" === (null === (TO = this.states.get(DO)) || void 0 === TO ? void 0 : TO.kind) || this.set(DO, MO)))
          };
        SO.d.makeSocialApiRequest("/social/creator-monetisation/status", OO, HO, {
          retries: 2
        }).then((OO => {
          aO("ok" === OO.outcome ? {
            kind: "loaded",
            status: OO.status
          } : {
            kind: "error"
          })
        })).catch((OO => {
          console.error("Failed to load creator monetisation status", OO), aO({
            kind: "error"
          })
        }))
      }
      answered(OO, DO) {
        OO === this.userContext && (this.setAnswer(DO.dbId, DO), this.setAnswer(kO, DO))
      }
      setAnswer(OO, DO) {
        var MO;
        this.generations.set(OO, (null !== (MO = this.generations.get(OO)) && void 0 !== MO ? MO : 0) + 1), this.set(OO, {
          kind: "loaded",
          status: DO
        })
      }
      set(OO, DO) {
        this.states = new Map(this.states).set(OO, DO);
        for (const MO of this.listeners) MO()
      }
    };

    function QO(OO) {
      var DO;
      let {
        refresh: MO = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: SO,
        isUserContextUpdating: QO
      } = (0, IO.d)(), LO = null !== OO && void 0 !== OO ? OO : kO, gO = (0, HO.b)(aO);
      return (0, TO.useEffect)((() => {
        QO || aO.load(SO, LO, MO)
      }), [SO, QO, LO, MO]), null !== (DO = gO.get(LO)) && void 0 !== DO ? DO : uO
    }

    function LO(OO, DO) {
      const MO = QO();
      return DO || !OO ? DO : "loaded" === MO.kind ? null !== MO.status.tab : null
    }
    const gO = new class {
      constructor() {
        this.prefetched = null
      }
      prefetch(OO) {
        const DO = {
          userContext: OO,
          response: this.fetch(OO)
        };
        this.prefetched = DO;
        const MO = () => {
          this.prefetched === DO && (this.prefetched = null)
        };
        return DO.response.then((OO => {
          "ok" !== OO.outcome && MO()
        }), MO), MO
      }
      load(OO) {
        const DO = this.prefetched;
        return this.prefetched = null, (null === DO || void 0 === DO ? void 0 : DO.userContext) === OO ? DO.response : this.fetch(OO)
      }
      fetch(OO) {
        const DO = SO.d.makeSocialApiRequest("/social/creator-monetisation/agreement", OO, {}, {
          retries: 2
        });
        return DO.catch((OO => {
          console.error("Failed to load the creator agreement", OO)
        })), DO
      }
    };

    function zO(OO, DO) {
      var MO;
      return OO("creatorMonetise:creatorTitle", {
        name: null !== (MO = DO.name) && void 0 !== MO ? MO : DO.dbId
      })
    }
    async function EO(OO, DO) {
      return await SO.d.makeSocialApiRequest("/social/creator-monetisation/accept", OO, {
        agreementVersion: DO
      }, {
        retries: 1
      })
    }
  },
  9398: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      f: () => HO,
      h: () => SO
    });
    var TO = MO(63);

    function SO(OO, DO, MO, SO) {
      let {
        keepOnReload: HO
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [IO, uO] = (0, TO.useState)({
        status: "loading"
      });
      (0, TO.useEffect)((() => {
        if (!MO) return;
        let DO = !1;
        return uO((OO => "loaded" === OO.status && !0 === (null === HO || void 0 === HO ? void 0 : HO(OO.data)) ? OO : {
          status: "loading"
        })), OO().then((OO => {
          DO || uO({
            status: "loaded",
            data: OO
          })
        })).catch((OO => {
          console.error(SO, OO), DO || uO({
            status: "error"
          })
        })), () => {
          DO = !0
        }
      }), [MO, ...DO]);
      return [IO, (0, TO.useCallback)((OO => {
        uO((DO => "loaded" === DO.status ? {
          status: "loaded",
          data: OO(DO.data)
        } : DO))
      }), [])]
    }

    function HO(OO, DO, MO, TO) {
      return SO(OO, DO, MO, TO)[0]
    }

    function IO() {
      for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
      return DO.some((OO => "error" === OO.status)) ? "error" : DO.some((OO => "loading" === OO.status)) ? "loading" : "ready"
    }
  },
  7884: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(7035),
      uO = MO(1386);

    function kO(OO) {
      let {
        children: DO,
        className: MO,
        padDefaultFocus: SO = !1,
        onScrolledToEnd: kO
      } = OO;
      const aO = (0, TO.useRef)(null),
        {
          after: QO
        } = (0, IO.e)(aO, "y");
      return (0, TO.useEffect)((() => {
        QO || null === kO || void 0 === kO || kO()
      }), [QO, kO]), (0, uO.jsx)("div", {
        ref: aO,
        className: HO()("ScrollToEndText", MO, {
          ScrollToEndTextMoreBelow: QO
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": SO || void 0,
        children: DO
      })
    }
  },
  7846: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);