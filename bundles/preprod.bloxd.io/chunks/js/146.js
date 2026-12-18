export const id = 146;
export const ids = [146];
export const modules = {
  9667: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => ie
    });
    Ne(7968);
    var Me = Ne(64),
      qe = Ne(2034),
      ye = Ne(1535),
      Ye = Ne(1982),
      te = Ne(1458),
      le = Ne(9672),
      se = Ne(7958),
      Qe = Ne(9679),
      xe = (Ne(9676), Ne(9692)),
      Re = Ne(1874),
      Le = Ne(2028),
      me = Ne(1623),
      he = Ne(2058),
      ue = Ne(9700),
      He = Ne(9687),
      Xe = Ne(9945),
      de = Ne(1411);
    const Ve = xe.g - 5;

    function Fe(ee) {
      let {
        canEdit: Pe
      } = ee;
      const {
        t: Ne
      } = (0, ye.D)();
      return (0, de.jsxs)(me.e, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, de.jsx)(Re.b, {
          name: "gamepad"
        }), (0, de.jsx)("p", {
          children: Ne(Pe ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), Pe && (0, de.jsxs)(Le.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: he.w.myGames,
          children: [Ne("creatorMonetise:noGamesLink"), (0, de.jsx)(Re.b, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function Se(ee) {
      let {
        game: Pe
      } = ee;
      const {
        t: Ne
      } = (0, ye.D)(), Me = Pe.products.filter((ee => "membership" === ee.kind)).length, qe = Pe.products.filter(xe.d).length;
      return (0, de.jsx)("li", {
        children: (0, de.jsxs)(Le.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, Xe.f)(Pe.schematicId),
          children: [(0, de.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, de.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: Pe.published ? Pe.name : Ne("creatorMonetise:gameDraft", {
                name: Pe.name
              })
            }), (0, de.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [Ne("creatorMonetise:gameCounts", {
                products: Pe.products.length - Me,
                memberships: Me
              }), qe > 0 && (0, de.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: Ne("creatorMonetise:gameInReview", {
                  count: qe
                })
              })]
            })]
          }), (0, de.jsx)(Re.b, {
            name: "arrow-right"
          })]
        })
      })
    }

    function Ze(ee) {
      let {
        owner: Pe,
        justAccepted: Ne,
        state: Me
      } = ee;
      const {
        t: qe
      } = (0, ye.D)(), te = null === Pe, le = "loaded" === Me.status ? Me.data : null, Qe = null === le ? 0 : (0, He.c)(le);
      return (0, de.jsxs)(de.Fragment, {
        children: [(0, de.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, de.jsx)("h1", {
            className: "StudioPageTitle",
            children: null === Pe ? qe("creatorMonetise:tab") : (0, se.m)(qe, Pe)
          })
        }), Ne && (0, de.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, de.jsx)(Re.b, {
            name: "circle-check"
          }), qe("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === Pe || void 0 === Pe ? void 0 : Pe.tab) && (0, de.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, de.jsx)(Re.b, {
            name: "ban"
          }), qe("creatorMonetise:offForCreator")]
        }), "loading" === Me.status && (0, de.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, de.jsx)(Ye.b, {})
        }), "error" === Me.status && (0, de.jsx)("div", {
          className: "StudioPageMessage",
          children: qe("creatorMonetise:productsFailed")
        }), null !== le && 0 === le.length && (0, de.jsx)(Fe, {
          canEdit: te
        }), null !== le && le.length > 0 && (0, de.jsxs)(me.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, de.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, de.jsx)(Re.b, {
              name: "gamepad"
            }), qe(te ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), te && Qe >= Ve && (0, de.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, de.jsx)(Re.b, {
              name: "hourglass"
            }), qe("creatorMonetise:reviewCap", {
              ...ue.f,
              count: Qe
            })]
          }), (0, de.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: le.map((ee => (0, de.jsx)(Se, {
              game: ee
            }, ee.schematicId)))
          })]
        })]
      })
    }
    var je = Ne(1373),
      Ke = Ne.n(je);
    const ze = !1;
    var We = Ne(1381),
      ke = Ne(2991),
      De = Ne(4217),
      Je = Ne(3237),
      ve = Ne(1974),
      pe = Ne(1838),
      Ae = Ne(8050);

    function ne(ee) {
      let {
        close: Pe,
        onAccepted: Ne
      } = ee;
      const {
        t: qe
      } = (0, ye.D)(), {
        userContext: le
      } = (0, te.d)(), [Qe, xe] = (0, Me.useState)(null), [Re, Le] = (0, Me.useState)(0), [me, he] = (0, Me.useState)(null), [ue, He] = (0, Me.useState)(!1), [Xe, Ve] = (0, Me.useState)(null), Fe = "ok" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) ? Qe.agreement.version : null, Se = null !== Fe && Fe === me, Ze = (0, Me.useCallback)((() => {
        he(Fe)
      }), [Fe]), je = () => {
        Le((ee => ee + 1))
      }, Ke = "refused" === (null === Xe || void 0 === Xe ? void 0 : Xe.kind) ? "ok" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && (Qe.agreement.version === Xe.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : Xe && "creatorMonetise:acceptFailed";
      (0, Me.useEffect)((() => {
        let ee = !0;
        return xe(null), se.h.load(le).then((Pe => {
          ee && xe(Pe)
        })).catch((() => {
          ee && xe({
            outcome: "failed"
          })
        })), () => {
          ee = !1
        }
      }), [le, Re]);
      return (0, de.jsxs)(pe.j, {
        close: Pe,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        confirm: {
          text: Se ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !Se || ue,
          loading: ue,
          onClick: () => {
            "ok" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && (He(!0), Ve(null), (0, se.e)(le, Qe.agreement.version).then((ee => {
              "accepted" === ee.outcome ? (Ne(), Pe()) : "refused" === ee.outcome ? (Ve({
                kind: "refused",
                version: Qe.agreement.version
              }), He(!1), je()) : (Ve({
                kind: "failed"
              }), He(!1)), "failed" !== ee.outcome && se.l.answered(le, ee.status)
            })).catch((ee => {
              console.error("Failed to accept the creator agreement", ee), Ve({
                kind: "failed"
              }), He(!1)
            })))
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: Pe
        },
        footer: Ke && (0, de.jsx)("div", {
          className: "CreatorAgreementError",
          children: qe(Ke)
        }),
        children: ["ok" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && (0, de.jsx)(Ae.d, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: Ze,
          children: Qe.agreement.sections.map((ee => {
            let {
              title: Pe,
              paragraphs: Ne
            } = ee;
            return (0, de.jsxs)("section", {
              children: [(0, de.jsx)("h3", {
                children: Pe
              }), Ne.map(((ee, Pe) => (0, de.jsx)("p", {
                children: ee
              }, Pe)))]
            }, Pe)
          }))
        }), "ok" !== (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && (0, de.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === Qe && (0, de.jsx)(Ye.b, {}), "refused" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && qe("creatorMonetise:acceptRefused"), "failed" === (null === Qe || void 0 === Qe ? void 0 : Qe.outcome) && (0, de.jsxs)(de.Fragment, {
            children: [qe("creatorMonetise:agreementFailed"), (0, de.jsx)(ve.e, {
              padDefaultFocus: !0,
              onClick: je,
              children: qe("general:tryAgain")
            })]
          })]
        })]
      })
    }
    const Ue = [{
        id: "Products",
        icon: (0, de.jsx)("img", {
          src: Je.b[0],
          alt: "",
          draggable: !1
        }),
        titleKey: "creatorMonetise:productsTitle",
        bodyKey: "creatorMonetise:productsBody"
      }, {
        id: "Memberships",
        icon: (0, de.jsx)(De.c, {}),
        titleKey: "creatorMonetise:membershipsTitle",
        bodyKey: "creatorMonetise:membershipsBody"
      }],
      we = ["accountLogin", "creatorRank"];

    function Ee() {
      const {
        t: ee
      } = (0, ye.D)(), {
        userContext: Pe
      } = (0, te.d)(), Ne = Pe.isLoggedIn();
      return (0, de.jsx)(ve.Z, {
        className: "StudioMonetiseFix",
        onClick: () => {
          Ne ? We.h.openAccountSettings() : (0, ke.h)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: ee(Ne ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function Te(ee) {
      let {
        status: Pe,
        isOwn: Ne
      } = ee;
      const {
        t: Me
      } = (0, ye.D)();
      return (0, de.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: we.map((ee => {
          const qe = Pe.requirements[ee];
          return (0, de.jsxs)(me.e, {
            level: 2,
            surface: "card",
            as: "li",
            className: Ke()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: qe
            }),
            children: [(0, de.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, de.jsx)(Re.b, {
                name: qe ? "check" : "xmark"
              })
            }), (0, de.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, de.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: Me(`creatorMonetise:${ee}`)
              }), !qe && (0, de.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: Me(`creatorMonetise:${ee}How`)
              })]
            }), !qe && Ne && "accountLogin" === ee && (0, de.jsx)(Ee, {})]
          }, ee)
        }))
      })
    }

    function oe(ee) {
      let {
        status: Pe,
        isOwn: Ne,
        onAccepted: qe
      } = ee;
      const {
        t: Ye
      } = (0, ye.D)(), [le, Qe] = (0, Me.useState)(!1), [xe, Le] = (0, Me.useState)(!1), [he, ue] = (0, Me.useState)(!1), He = null !== Pe.agreement, Xe = function(ee) {
        return 0 === ee ? null : 1 === ee ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(He ? 0 : we.filter((ee => !Pe.requirements[ee])).length), {
        userContext: Ve
      } = (0, te.d)(), Fe = Ne && null === Xe;
      (0, Me.useEffect)((() => {
        if (Fe && ze) return se.h.prefetch(Ve)
      }), [Fe, Ve]);
      return (0, de.jsxs)(de.Fragment, {
        children: [(0, de.jsxs)(me.e, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, de.jsx)(ve.M, {}), (0, de.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, de.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, de.jsx)(Re.b, {
                name: "sparkle"
              })
            }), (0, de.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: Ne ? Ye("creatorMonetise:onboardingTitle") : (0, se.m)(Ye, Pe)
            })]
          }), (0, de.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: Ue.map((ee => {
              let {
                id: Pe,
                icon: Ne,
                titleKey: Me,
                bodyKey: qe
              } = ee;
              return (0, de.jsxs)(me.e, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, de.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: Ne
                }), (0, de.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: Ye(Me)
                }), (0, de.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: Ye(qe)
                })]
              }, Pe)
            }))
          }), !He && (0, de.jsx)(Te, {
            status: Pe,
            isOwn: Ne
          }), Ne && (0, de.jsxs)("div", {
            className: "StudioMonetiseAcceptRow",
            children: [(0, de.jsxs)(ve.m, {
              className: "StudioMonetiseAccept",
              disabled: !Fe,
              loading: xe,
              onClick: () => {
                ze ? Qe(!0) : (Le(!0), ue(!1), (0, se.e)(Ve, void 0).then((ee => {
                  "accepted" === ee.outcome && qe(), ue("accepted" !== ee.outcome), Le(!1), "failed" !== ee.outcome && se.l.answered(Ve, ee.status)
                })).catch((ee => {
                  console.error("Failed to enable creator monetisation", ee), ue(!0), Le(!1)
                })))
              },
              children: [(0, de.jsx)(Re.b, {
                name: Fe ? ze ? "file-lines" : "sparkle" : "lock"
              }), Ye(null !== Xe && void 0 !== Xe ? Xe : ze ? "creatorMonetise:accept" : "creatorMonetise:enableButton")]
            }), he && (0, de.jsx)("div", {
              className: "StudioMonetiseAcceptError",
              children: Ye("creatorMonetise:enableFailed")
            })]
          })]
        }), le && (0, de.jsx)(ne, {
          close: () => {
            Qe(!1)
          },
          onAccepted: qe
        })]
      })
    }
    var ge = Ne(1834),
      Ge = Ne(7868),
      re = Ne(9524),
      Be = Ne(9953);

    function Ce(ee, Pe) {
      const Ne = new Set(ee);
      for (const Me of Pe) Ne.add(Me.product.schematicId);
      return [...Ne]
    }

    function fe(ee) {
      let {
        game: {
          schematicId: Pe,
          items: Ne
        },
        assets: Me,
        onProduct: qe
      } = ee;
      const {
        t: Ye
      } = (0, ye.D)(), [{
        product: te,
        gameName: le,
        ownerName: se
      }] = Ne;
      return (0, de.jsxs)("li", {
        className: "StudioMonetiseQueueGame",
        children: [(0, de.jsxs)(Le.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, Xe.f)(Pe),
          children: [Ye("creatorMonetise:queueOpen", {
            game: null !== le && void 0 !== le ? le : Pe,
            creator: null !== se && void 0 !== se ? se : te.ownerDbId
          }), (0, de.jsx)(Re.b, {
            name: "arrow-right"
          })]
        }), (0, de.jsx)("ul", {
          className: "CreatorProductRows",
          children: Ne.map((ee => (0, de.jsx)(Be.e, {
            product: ee.product,
            assets: Me,
            isDeveloper: !0,
            onProduct: qe,
            inReviewQueue: !0
          }, ee.product.sku)))
        })]
      })
    }

    function Ie(ee) {
      let {
        load: {
          state: Pe,
          loadingMore: Ne,
          loadMore: qe,
          onProduct: te
        }
      } = ee;
      const {
        t: le
      } = (0, ye.D)(), se = (0, Ge.d)(), Qe = "loaded" === Pe.status ? Pe.data : null, xe = (0, Me.useMemo)((() => null === Qe ? [] : function(ee) {
        let {
          items: Pe,
          games: Ne
        } = ee;
        return Ne.flatMap((ee => {
          const Ne = Pe.filter((Pe => Pe.product.schematicId === ee));
          return 0 === Ne.length ? [] : [{
            schematicId: ee,
            items: Ne
          }]
        }))
      }(Qe)), [Qe]);
      return (0, de.jsxs)(me.e, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseReviewQueue",
        children: [(0, de.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, de.jsx)(Re.b, {
            name: "shield-halved"
          }), le("creatorMonetise:queueTitle")]
        }), (0, de.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: le("creatorMonetise:devOnly")
        }), "loading" === Pe.status && (0, de.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, de.jsx)(Ye.b, {})
        }), "error" === Pe.status && (0, de.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: le("creatorMonetise:queueFailed")
        }), null !== Qe && 0 === xe.length && (0, de.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: le("creatorMonetise:queueEmpty")
        }), xe.length > 0 && (0, de.jsx)("ul", {
          className: "StudioMonetiseQueueGames",
          children: xe.map((ee => (0, de.jsx)(fe, {
            game: ee,
            assets: se,
            onProduct: te
          }, ee.schematicId)))
        }), null !== Qe && null !== Qe.cursor && (0, de.jsx)(ve.e, {
          loading: Ne,
          onClick: () => {
            null !== Qe.cursor && qe(Qe.cursor)
          },
          children: le("creatorMonetise:queueMore")
        })]
      })
    }

    function ie() {
      const {
        t: ee
      } = (0, ye.D)(), {
        dbId: Pe
      } = (0, qe.C)(), {
        userContext: Ne
      } = (0, te.d)(), Re = (0, se.p)(Pe, {
        refresh: !0
      }), [Le, me] = (0, Me.useState)(!1), he = void 0 === Pe, ue = "loaded" === Re.kind && ("monetiseManage" === Re.status.tab || "monetiseRevoked" === Re.status.tab && !he), He = (0, Qe.r)(Pe, ue), Xe = he && Ne.playerHasRank("developer"), Ve = function(ee, Pe) {
        const {
          userContext: Ne,
          isUserContextUpdating: qe
        } = (0, te.d)(), [ye, Ye] = (0, re.i)((async () => {
          const ee = await (0, Qe.d)(Ne, null);
          return {
            ...ee,
            games: Ce([], ee.items)
          }
        }), [Ne], ee && !qe, "Failed to load the creator product review queue", {
          keepOnReload: () => !0
        }), [le, se] = (0, Me.useState)(!1);
        return {
          state: ye,
          loadingMore: le,
          loadMore: ee => {
            se(!0), (0, Qe.d)(Ne, ee).then((ee => {
              Ye((Pe => ({
                items: [...Pe.items, ...ee.items],
                cursor: ee.cursor,
                games: Ce(Pe.games, ee.items)
              })))
            })).catch((ee => {
              console.error("Failed to load more of the creator product review queue", ee), ge.NotificationProvider.showAlertPopup({
                title: "creatorMonetise:queueFailed"
              })
            })).finally((() => {
              se(!1)
            }))
          },
          onProduct: (0, Me.useCallback)((ee => {
            Ye((Pe => {
              const Ne = Pe.items.flatMap((Pe => Pe.product.schematicId !== ee.schematicId || Pe.product.sku !== ee.sku ? [Pe] : (0, xe.d)(ee) ? [{
                ...Pe,
                product: ee
              }] : []));
              return {
                ...Pe,
                items: Ne
              }
            })), Pe(ee)
          }), [Ye, Pe])
        }
      }(Xe, He.onProduct), [Fe, Se] = (0, Me.useState)(!1);
      if (!Fe && "loaded" === Ve.state.status && Ve.state.data.games.length > 0 && Se(!0), "loading" === Re.kind || Xe && "loading" === Ve.state.status) return (0, de.jsx)("div", {
        className: "StudioPage",
        children: (0, de.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, de.jsx)(Ye.b, {})
        })
      });
      if ("error" === Re.kind) return (0, de.jsx)("div", {
        className: "StudioPage",
        children: (0, de.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: ee("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: je
      } = Re, Ke = (0, de.jsx)(Ie, {
        load: Ve
      });
      return (0, de.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [Xe && Fe && Ke, "monetiseOnboarding" === je.tab && (0, de.jsx)(oe, {
          status: je,
          isOwn: he,
          onAccepted: () => {
            me(!0)
          }
        }), "monetiseRevoked" === je.tab && he && (0, de.jsx)(le.d, {
          status: je
        }), ue && (0, de.jsx)(Ze, {
          owner: he ? null : je,
          justAccepted: he && Le,
          state: He.state
        }), null === je.tab && !Xe && (0, de.jsx)("div", {
          className: "StudioPageMessage",
          children: ee("creatorMonetise:notOpenYet")
        }), Xe && !Fe && Ke]
      })
    }
  },
  7958: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => me,
      h: () => Re,
      l: () => se,
      m: () => Le,
      p: () => Qe,
      t: () => xe
    });
    var Me = Ne(64),
      qe = Ne(2006),
      ye = Ne(4825),
      Ye = Ne(1458);
    const te = {
        kind: "loading"
      },
      le = "own";
    const se = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      load(ee, Pe, Ne) {
        ee !== this.userContext && (this.userContext = ee, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const Me = this.states.get(Pe);
        if (this.fetching.has(Pe) || "loaded" === (null === Me || void 0 === Me ? void 0 : Me.kind) && !Ne) return;
        this.fetching.add(Pe), "loaded" !== (null === Me || void 0 === Me ? void 0 : Me.kind) && this.set(Pe, te);
        const ye = Pe === le ? {} : {
            dbId: Pe
          },
          Ye = this.generations.get(Pe),
          se = Ne => {
            var Me;
            ee === this.userContext && (this.fetching.delete(Pe), Ye === this.generations.get(Pe) && ("loaded" !== Ne.kind && "loaded" === (null === (Me = this.states.get(Pe)) || void 0 === Me ? void 0 : Me.kind) || this.set(Pe, Ne)))
          };
        qe.c.makeSocialApiRequest("/social/creator-monetisation/status", ee, ye, {
          retries: 2
        }).then((ee => {
          se("ok" === ee.outcome ? {
            kind: "loaded",
            status: ee.status
          } : {
            kind: "error"
          })
        })).catch((ee => {
          console.error("Failed to load creator monetisation status", ee), se({
            kind: "error"
          })
        }))
      }
      answered(ee, Pe) {
        ee === this.userContext && (this.setAnswer(Pe.dbId, Pe), this.setAnswer(le, Pe))
      }
      setAnswer(ee, Pe) {
        var Ne;
        this.generations.set(ee, (null !== (Ne = this.generations.get(ee)) && void 0 !== Ne ? Ne : 0) + 1), this.set(ee, {
          kind: "loaded",
          status: Pe
        })
      }
      set(ee, Pe) {
        this.states = new Map(this.states).set(ee, Pe);
        for (const Ne of this.listeners) Ne()
      }
    };

    function Qe(ee) {
      var Pe;
      let {
        refresh: Ne = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: qe,
        isUserContextUpdating: Qe
      } = (0, Ye.d)(), xe = null !== ee && void 0 !== ee ? ee : le, Re = (0, ye.e)(se);
      return (0, Me.useEffect)((() => {
        Qe || se.load(qe, xe, Ne)
      }), [qe, Qe, xe, Ne]), null !== (Pe = Re.get(xe)) && void 0 !== Pe ? Pe : te
    }

    function xe(ee, Pe) {
      const Ne = Qe();
      return Pe || !ee ? Pe : "loaded" === Ne.kind ? null !== Ne.status.tab : null
    }
    const Re = new class {
      constructor() {
        this.prefetched = null
      }
      prefetch(ee) {
        const Pe = {
          userContext: ee,
          response: this.fetch(ee)
        };
        this.prefetched = Pe;
        const Ne = () => {
          this.prefetched === Pe && (this.prefetched = null)
        };
        return Pe.response.then((ee => {
          "ok" !== ee.outcome && Ne()
        }), Ne), Ne
      }
      load(ee) {
        const Pe = this.prefetched;
        return this.prefetched = null, (null === Pe || void 0 === Pe ? void 0 : Pe.userContext) === ee ? Pe.response : this.fetch(ee)
      }
      fetch(ee) {
        const Pe = qe.c.makeSocialApiRequest("/social/creator-monetisation/agreement", ee, {}, {
          retries: 2
        });
        return Pe.catch((ee => {
          console.error("Failed to load the creator agreement", ee)
        })), Pe
      }
    };

    function Le(ee, Pe) {
      var Ne;
      return ee("creatorMonetise:creatorTitle", {
        name: null !== (Ne = Pe.name) && void 0 !== Ne ? Ne : Pe.dbId
      })
    }
    async function me(ee, Pe) {
      return await qe.c.makeSocialApiRequest("/social/creator-monetisation/accept", ee, {
        agreementVersion: Pe
      }, {
        retries: 1
      })
    }
  },
  9524: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      f: () => ye,
      i: () => qe
    });
    var Me = Ne(64);

    function qe(ee, Pe, Ne, qe) {
      let {
        keepOnReload: ye
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [Ye, te] = (0, Me.useState)({
        status: "loading"
      });
      (0, Me.useEffect)((() => {
        if (!Ne) return;
        let Pe = !1;
        return te((ee => "loaded" === ee.status && !0 === (null === ye || void 0 === ye ? void 0 : ye(ee.data)) ? ee : {
          status: "loading"
        })), ee().then((ee => {
          Pe || te({
            status: "loaded",
            data: ee
          })
        })).catch((ee => {
          console.error(qe, ee), Pe || te({
            status: "error"
          })
        })), () => {
          Pe = !0
        }
      }), [Ne, ...Pe]);
      return [Ye, (0, Me.useCallback)((ee => {
        te((Pe => "loaded" === Pe.status ? {
          status: "loaded",
          data: ee(Pe.data)
        } : Pe))
      }), [])]
    }

    function ye(ee, Pe, Ne, Me) {
      return qe(ee, Pe, Ne, Me)[0]
    }

    function Ye() {
      for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
      return Pe.some((ee => "error" === ee.status)) ? "error" : Pe.some((ee => "loading" === ee.status)) ? "loading" : "ready"
    }
  },
  8050: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(7086),
      te = Ne(1411);

    function le(ee) {
      let {
        children: Pe,
        className: Ne,
        padDefaultFocus: qe = !1,
        onScrolledToEnd: le
      } = ee;
      const se = (0, Me.useRef)(null),
        {
          after: Qe
        } = (0, Ye.e)(se, "y");
      return (0, Me.useEffect)((() => {
        Qe || null === le || void 0 === le || le()
      }), [Qe, le]), (0, te.jsx)("div", {
        ref: se,
        className: ye()("ScrollToEndText", Ne, {
          ScrollToEndTextMoreBelow: Qe
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": qe || void 0,
        children: Pe
      })
    }
  },
  7968: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);