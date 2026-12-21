export const id = 146;
export const ids = [146];
export const modules = {
  9625: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => ek
    });
    jk(7911);
    var rk = jk(76),
      Yk = jk(2044),
      Qk = jk(1528),
      wk = jk(1982),
      Tk = jk(1454),
      ck = jk(9630),
      yk = jk(7901),
      Uk = jk(9635),
      Ak = (jk(9633), jk(9643)),
      Ck = jk(1867),
      Ek = jk(2034),
      Gk = jk(1606),
      Lk = jk(2061),
      Dk = jk(9648),
      bk = jk(9641),
      Bk = jk(9847),
      Ik = jk(1413);
    const dk = Ak.h - 5;

    function lk(kk) {
      let {
        canEdit: Rk
      } = kk;
      const {
        t: jk
      } = (0, Qk.D)();
      return (0, Ik.jsxs)(Gk.b, {
        level: 2,
        surface: "panel",
        className: "StudioMonetiseSection StudioMonetiseNoGames",
        children: [(0, Ik.jsx)(Ck.e, {
          name: "gamepad"
        }), (0, Ik.jsx)("p", {
          children: jk(Rk ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
        }), Rk && (0, Ik.jsxs)(Ek.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
          to: Lk.q.myGames,
          children: [jk("creatorMonetise:noGamesLink"), (0, Ik.jsx)(Ck.e, {
            name: "arrow-right"
          })]
        })]
      })
    }

    function Sk(kk) {
      let {
        game: Rk
      } = kk;
      const {
        t: jk
      } = (0, Qk.D)(), rk = Rk.products.filter((kk => "membership" === kk.kind)).length, Yk = Rk.products.filter(Ak.e).length;
      return (0, Ik.jsx)("li", {
        children: (0, Ik.jsxs)(Ek.LinkPreserveSearch, {
          className: "StudioMonetiseGame",
          to: (0, Bk.f)(Rk.schematicId),
          children: [(0, Ik.jsxs)("span", {
            className: "StudioMonetiseGameText",
            children: [(0, Ik.jsx)("span", {
              className: "StudioMonetiseGameTitle",
              children: Rk.published ? Rk.name : jk("creatorMonetise:gameDraft", {
                name: Rk.name
              })
            }), (0, Ik.jsxs)("span", {
              className: "StudioMonetiseGameCounts",
              children: [jk("creatorMonetise:gameCounts", {
                products: Rk.products.length - rk,
                memberships: rk
              }), Yk > 0 && (0, Ik.jsx)("span", {
                className: "StudioMonetiseGameInReview",
                children: jk("creatorMonetise:gameInReview", {
                  count: Yk
                })
              })]
            })]
          }), (0, Ik.jsx)(Ck.e, {
            name: "arrow-right"
          })]
        })
      })
    }

    function qk(kk) {
      let {
        owner: Rk,
        justAccepted: jk,
        state: rk
      } = kk;
      const {
        t: Yk
      } = (0, Qk.D)(), Tk = null === Rk, ck = "loaded" === rk.status ? rk.data : null, Uk = null === ck ? 0 : (0, bk.c)(ck);
      return (0, Ik.jsxs)(Ik.Fragment, {
        children: [(0, Ik.jsx)("div", {
          className: "StudioPageHeader",
          children: (0, Ik.jsx)("h1", {
            className: "StudioPageTitle",
            children: null === Rk ? Yk("creatorMonetise:tab") : (0, yk.g)(Yk, Rk)
          })
        }), jk && (0, Ik.jsxs)("div", {
          className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
          children: [(0, Ik.jsx)(Ck.e, {
            name: "circle-check"
          }), Yk("creatorMonetise:accepted")]
        }), "monetiseRevoked" === (null === Rk || void 0 === Rk ? void 0 : Rk.tab) && (0, Ik.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, Ik.jsx)(Ck.e, {
            name: "ban"
          }), Yk("creatorMonetise:offForCreator")]
        }), "loading" === rk.status && (0, Ik.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Ik.jsx)(wk.c, {})
        }), "error" === rk.status && (0, Ik.jsx)("div", {
          className: "StudioPageMessage",
          children: Yk("creatorMonetise:productsFailed")
        }), null !== ck && 0 === ck.length && (0, Ik.jsx)(lk, {
          canEdit: Tk
        }), null !== ck && ck.length > 0 && (0, Ik.jsxs)(Gk.b, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseSection",
          children: [(0, Ik.jsxs)("h2", {
            className: "StudioMonetiseSectionTitle",
            children: [(0, Ik.jsx)(Ck.e, {
              name: "gamepad"
            }), Yk(Tk ? "creatorMonetise:gamesTitle" : "creatorMonetise:gamesTitleDev")]
          }), Tk && Uk >= dk && (0, Ik.jsxs)("div", {
            className: "StudioMonetiseNotice",
            children: [(0, Ik.jsx)(Ck.e, {
              name: "hourglass"
            }), Yk("creatorMonetise:reviewCap", {
              ...Dk.h,
              count: Uk
            })]
          }), (0, Ik.jsx)("ul", {
            className: "StudioMonetiseGames",
            children: ck.map((kk => (0, Ik.jsx)(Sk, {
              game: kk
            }, kk.schematicId)))
          })]
        })]
      })
    }
    var nk = jk(1383),
      Kk = jk.n(nk);
    const ak = !1;
    var pk = jk(1386),
      zk = jk(2956),
      Fk = jk(4277),
      Hk = jk(3228),
      Zk = jk(1970),
      tk = jk(1833),
      Xk = jk(7975);

    function xk(kk) {
      let {
        close: Rk,
        onAccepted: jk
      } = kk;
      const {
        t: Yk
      } = (0, Qk.D)(), {
        userContext: ck
      } = (0, Tk.d)(), [Uk, Ak] = (0, rk.useState)(null), [Ck, Ek] = (0, rk.useState)(0), [Gk, Lk] = (0, rk.useState)(null), [Dk, bk] = (0, rk.useState)(!1), [Bk, dk] = (0, rk.useState)(null), lk = "ok" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) ? Uk.agreement.version : null, Sk = null !== lk && lk === Gk, qk = (0, rk.useCallback)((() => {
        Lk(lk)
      }), [lk]), nk = () => {
        Ek((kk => kk + 1))
      }, Kk = "refused" === (null === Bk || void 0 === Bk ? void 0 : Bk.kind) ? "ok" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && (Uk.agreement.version === Bk.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : Bk && "creatorMonetise:acceptFailed";
      (0, rk.useEffect)((() => {
        let kk = !0;
        return Ak(null), yk.e.load(ck).then((Rk => {
          kk && Ak(Rk)
        })).catch((() => {
          kk && Ak({
            outcome: "failed"
          })
        })), () => {
          kk = !1
        }
      }), [ck, Ck]);
      return (0, Ik.jsxs)(tk.h, {
        close: Rk,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        confirm: {
          text: Sk ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !Sk || Dk,
          loading: Dk,
          onClick: () => {
            "ok" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && (bk(!0), dk(null), (0, yk.b)(ck, Uk.agreement.version).then((kk => {
              "accepted" === kk.outcome ? (jk(), Rk()) : "refused" === kk.outcome ? (dk({
                kind: "refused",
                version: Uk.agreement.version
              }), bk(!1), nk()) : (dk({
                kind: "failed"
              }), bk(!1)), "failed" !== kk.outcome && yk.f.answered(ck, kk.status)
            })).catch((kk => {
              console.error("Failed to accept the creator agreement", kk), dk({
                kind: "failed"
              }), bk(!1)
            })))
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: Rk
        },
        footer: Kk && (0, Ik.jsx)("div", {
          className: "CreatorAgreementError",
          children: Yk(Kk)
        }),
        children: ["ok" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && (0, Ik.jsx)(Xk.e, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: qk,
          children: Uk.agreement.sections.map((kk => {
            let {
              title: Rk,
              paragraphs: jk
            } = kk;
            return (0, Ik.jsxs)("section", {
              children: [(0, Ik.jsx)("h3", {
                children: Rk
              }), jk.map(((kk, Rk) => (0, Ik.jsx)("p", {
                children: kk
              }, Rk)))]
            }, Rk)
          }))
        }), "ok" !== (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && (0, Ik.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === Uk && (0, Ik.jsx)(wk.c, {}), "refused" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && Yk("creatorMonetise:acceptRefused"), "failed" === (null === Uk || void 0 === Uk ? void 0 : Uk.outcome) && (0, Ik.jsxs)(Ik.Fragment, {
            children: [Yk("creatorMonetise:agreementFailed"), (0, Ik.jsx)(Zk.d, {
              padDefaultFocus: !0,
              onClick: nk,
              children: Yk("general:tryAgain")
            })]
          })]
        })]
      })
    }
    const Jk = [{
        id: "Products",
        icon: (0, Ik.jsx)("img", {
          src: Hk.b[0],
          alt: "",
          draggable: !1
        }),
        titleKey: "creatorMonetise:productsTitle",
        bodyKey: "creatorMonetise:productsBody"
      }, {
        id: "Memberships",
        icon: (0, Ik.jsx)(Fk.f, {}),
        titleKey: "creatorMonetise:membershipsTitle",
        bodyKey: "creatorMonetise:membershipsBody"
      }],
      Nk = ["accountLogin", "creatorRank"];

    function vk() {
      const {
        t: kk
      } = (0, Qk.D)(), {
        userContext: Rk
      } = (0, Tk.d)(), jk = Rk.isLoggedIn();
      return (0, Ik.jsx)(Zk._, {
        className: "StudioMonetiseFix",
        onClick: () => {
          jk ? pk.g.openAccountSettings() : (0, zk.e)({
            titleKey: "creatorMonetise:logInTitle"
          })
        },
        children: kk(jk ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
      })
    }

    function fk(kk) {
      let {
        status: Rk,
        isOwn: jk
      } = kk;
      const {
        t: rk
      } = (0, Qk.D)();
      return (0, Ik.jsx)("ul", {
        className: "StudioMonetiseRequirementList",
        children: Nk.map((kk => {
          const Yk = Rk.requirements[kk];
          return (0, Ik.jsxs)(Gk.b, {
            level: 2,
            surface: "card",
            as: "li",
            className: Kk()("StudioMonetiseRequirement", {
              StudioMonetiseRequirementMet: Yk
            }),
            children: [(0, Ik.jsx)("span", {
              className: "StudioMonetiseRequirementIcon",
              children: (0, Ik.jsx)(Ck.e, {
                name: Yk ? "check" : "xmark"
              })
            }), (0, Ik.jsxs)("div", {
              className: "StudioMonetiseRequirementText",
              children: [(0, Ik.jsx)("div", {
                className: "StudioMonetiseRequirementTitle",
                children: rk(`creatorMonetise:${kk}`)
              }), !Yk && (0, Ik.jsx)("div", {
                className: "StudioMonetiseRequirementHow",
                children: rk(`creatorMonetise:${kk}How`)
              })]
            }), !Yk && jk && "accountLogin" === kk && (0, Ik.jsx)(vk, {})]
          }, kk)
        }))
      })
    }

    function ik(kk) {
      let {
        status: Rk,
        isOwn: jk,
        onAccepted: Yk
      } = kk;
      const {
        t: wk
      } = (0, Qk.D)(), [ck, Uk] = (0, rk.useState)(!1), [Ak, Ek] = (0, rk.useState)(!1), [Lk, Dk] = (0, rk.useState)(!1), bk = null !== Rk.agreement, Bk = function(kk) {
        return 0 === kk ? null : 1 === kk ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
      }(bk ? 0 : Nk.filter((kk => !Rk.requirements[kk])).length), {
        userContext: dk
      } = (0, Tk.d)(), lk = jk && null === Bk;
      (0, rk.useEffect)((() => {
        if (lk && ak) return yk.e.prefetch(dk)
      }), [lk, dk]);
      return (0, Ik.jsxs)(Ik.Fragment, {
        children: [(0, Ik.jsxs)(Gk.b, {
          level: 2,
          surface: "panel",
          as: "section",
          className: "StudioMonetiseOnboarding",
          children: [(0, Ik.jsx)(Zk.M, {}), (0, Ik.jsxs)("header", {
            className: "StudioMonetiseHero",
            children: [(0, Ik.jsx)("span", {
              className: "StudioMonetiseHeroIcon",
              children: (0, Ik.jsx)(Ck.e, {
                name: "sparkle"
              })
            }), (0, Ik.jsx)("h1", {
              className: "StudioMonetiseHeroTitle",
              children: jk ? wk("creatorMonetise:onboardingTitle") : (0, yk.g)(wk, Rk)
            })]
          }), (0, Ik.jsx)("ul", {
            className: "StudioMonetisePerks",
            children: Jk.map((kk => {
              let {
                id: Rk,
                icon: jk,
                titleKey: rk,
                bodyKey: Yk
              } = kk;
              return (0, Ik.jsxs)(Gk.b, {
                level: 2,
                surface: "card",
                as: "li",
                className: "StudioMonetisePerk",
                children: [(0, Ik.jsx)("span", {
                  className: "StudioMonetisePerkIcon",
                  children: jk
                }), (0, Ik.jsx)("h2", {
                  className: "StudioMonetisePerkTitle",
                  children: wk(rk)
                }), (0, Ik.jsx)("p", {
                  className: "StudioMonetisePerkBody",
                  children: wk(Yk)
                })]
              }, Rk)
            }))
          }), !bk && (0, Ik.jsx)(fk, {
            status: Rk,
            isOwn: jk
          }), jk && (0, Ik.jsxs)("div", {
            className: "StudioMonetiseAcceptRow",
            children: [(0, Ik.jsxs)(Zk.j, {
              className: "StudioMonetiseAccept",
              disabled: !lk,
              loading: Ak,
              onClick: () => {
                ak ? Uk(!0) : (Ek(!0), Dk(!1), (0, yk.b)(dk, void 0).then((kk => {
                  "accepted" === kk.outcome && Yk(), Dk("accepted" !== kk.outcome), Ek(!1), "failed" !== kk.outcome && yk.f.answered(dk, kk.status)
                })).catch((kk => {
                  console.error("Failed to enable creator monetisation", kk), Dk(!0), Ek(!1)
                })))
              },
              children: [(0, Ik.jsx)(Ck.e, {
                name: lk ? ak ? "file-lines" : "sparkle" : "lock"
              }), wk(null !== Bk && void 0 !== Bk ? Bk : ak ? "creatorMonetise:accept" : "creatorMonetise:enableButton")]
            }), Lk && (0, Ik.jsx)("div", {
              className: "StudioMonetiseAcceptError",
              children: wk("creatorMonetise:enableFailed")
            })]
          })]
        }), ck && (0, Ik.jsx)(xk, {
          close: () => {
            Uk(!1)
          },
          onAccepted: Yk
        })]
      })
    }
    var Vk = jk(1828),
      sk = jk(7819),
      uk = jk(9451),
      Pk = jk(9855);

    function mk(kk, Rk) {
      const jk = new Set(kk);
      for (const rk of Rk) jk.add(rk.product.schematicId);
      return [...jk]
    }

    function hk(kk) {
      let {
        game: {
          schematicId: Rk,
          items: jk
        },
        assets: rk,
        onProduct: Yk
      } = kk;
      const {
        t: wk
      } = (0, Qk.D)(), [{
        product: Tk,
        gameName: ck,
        ownerName: yk
      }] = jk;
      return (0, Ik.jsxs)("li", {
        className: "StudioMonetiseQueueGame",
        children: [(0, Ik.jsxs)(Ek.LinkPreserveSearch, {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          to: (0, Bk.f)(Rk),
          children: [wk("creatorMonetise:queueOpen", {
            game: null !== ck && void 0 !== ck ? ck : Rk,
            creator: null !== yk && void 0 !== yk ? yk : Tk.ownerDbId
          }), (0, Ik.jsx)(Ck.e, {
            name: "arrow-right"
          })]
        }), (0, Ik.jsx)("ul", {
          className: "CreatorProductRows",
          children: jk.map((kk => (0, Ik.jsx)(Pk.d, {
            product: kk.product,
            assets: rk,
            isDeveloper: !0,
            onProduct: Yk,
            inReviewQueue: !0
          }, kk.product.sku)))
        })]
      })
    }

    function gk(kk) {
      let {
        load: {
          state: Rk,
          loadingMore: jk,
          loadMore: Yk,
          onProduct: Tk
        }
      } = kk;
      const {
        t: ck
      } = (0, Qk.D)(), yk = (0, sk.d)(), Uk = "loaded" === Rk.status ? Rk.data : null, Ak = (0, rk.useMemo)((() => null === Uk ? [] : function(kk) {
        let {
          items: Rk,
          games: jk
        } = kk;
        return jk.flatMap((kk => {
          const jk = Rk.filter((Rk => Rk.product.schematicId === kk));
          return 0 === jk.length ? [] : [{
            schematicId: kk,
            items: jk
          }]
        }))
      }(Uk)), [Uk]);
      return (0, Ik.jsxs)(Gk.b, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseReviewQueue",
        children: [(0, Ik.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, Ik.jsx)(Ck.e, {
            name: "shield-halved"
          }), ck("creatorMonetise:queueTitle")]
        }), (0, Ik.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: ck("creatorMonetise:devOnly")
        }), "loading" === Rk.status && (0, Ik.jsx)("div", {
          className: "StudioPageLoader",
          children: (0, Ik.jsx)(wk.c, {})
        }), "error" === Rk.status && (0, Ik.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: ck("creatorMonetise:queueFailed")
        }), null !== Uk && 0 === Ak.length && (0, Ik.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: ck("creatorMonetise:queueEmpty")
        }), Ak.length > 0 && (0, Ik.jsx)("ul", {
          className: "StudioMonetiseQueueGames",
          children: Ak.map((kk => (0, Ik.jsx)(hk, {
            game: kk,
            assets: yk,
            onProduct: Tk
          }, kk.schematicId)))
        }), null !== Uk && null !== Uk.cursor && (0, Ik.jsx)(Zk.d, {
          loading: jk,
          onClick: () => {
            null !== Uk.cursor && Yk(Uk.cursor)
          },
          children: ck("creatorMonetise:queueMore")
        })]
      })
    }

    function ek() {
      const {
        t: kk
      } = (0, Qk.D)(), {
        dbId: Rk
      } = (0, Yk.E)(), {
        userContext: jk
      } = (0, Tk.d)(), Ck = (0, yk.h)(Rk, {
        refresh: !0
      }), [Ek, Gk] = (0, rk.useState)(!1), Lk = void 0 === Rk, Dk = "loaded" === Ck.kind && ("monetiseManage" === Ck.status.tab || "monetiseRevoked" === Ck.status.tab && !Lk), bk = (0, Uk.v)(Rk, Dk), Bk = Lk && jk.playerHasRank("developer"), dk = function(kk, Rk) {
        const {
          userContext: jk,
          isUserContextUpdating: Yk
        } = (0, Tk.d)(), [Qk, wk] = (0, uk.g)((async () => {
          const kk = await (0, Uk.e)(jk, null);
          return {
            ...kk,
            games: mk([], kk.items)
          }
        }), [jk], kk && !Yk, "Failed to load the creator product review queue", {
          keepOnReload: () => !0
        }), [ck, yk] = (0, rk.useState)(!1);
        return {
          state: Qk,
          loadingMore: ck,
          loadMore: kk => {
            yk(!0), (0, Uk.e)(jk, kk).then((kk => {
              wk((Rk => ({
                items: [...Rk.items, ...kk.items],
                cursor: kk.cursor,
                games: mk(Rk.games, kk.items)
              })))
            })).catch((kk => {
              console.error("Failed to load more of the creator product review queue", kk), Vk.NotificationProvider.showAlertPopup({
                title: "creatorMonetise:queueFailed"
              })
            })).finally((() => {
              yk(!1)
            }))
          },
          onProduct: (0, rk.useCallback)((kk => {
            wk((Rk => {
              const jk = Rk.items.flatMap((Rk => Rk.product.schematicId !== kk.schematicId || Rk.product.sku !== kk.sku ? [Rk] : (0, Ak.e)(kk) ? [{
                ...Rk,
                product: kk
              }] : []));
              return {
                ...Rk,
                items: jk
              }
            })), Rk(kk)
          }), [wk, Rk])
        }
      }(Bk, bk.onProduct), [lk, Sk] = (0, rk.useState)(!1);
      if (!lk && "loaded" === dk.state.status && dk.state.data.games.length > 0 && Sk(!0), "loading" === Ck.kind || Bk && "loading" === dk.state.status) return (0, Ik.jsx)("div", {
        className: "StudioPage",
        children: (0, Ik.jsx)("div", {
          className: "StudioPageLoader AnimFadeIn",
          children: (0, Ik.jsx)(wk.c, {})
        })
      });
      if ("error" === Ck.kind) return (0, Ik.jsx)("div", {
        className: "StudioPage",
        children: (0, Ik.jsx)("div", {
          className: "StudioPageMessage AnimFadeIn",
          children: kk("creatorMonetise:failedToLoad")
        })
      });
      const {
        status: nk
      } = Ck, Kk = (0, Ik.jsx)(gk, {
        load: dk
      });
      return (0, Ik.jsxs)("div", {
        className: "StudioPage StudioMonetise AnimFadeIn",
        children: [Bk && lk && Kk, "monetiseOnboarding" === nk.tab && (0, Ik.jsx)(ik, {
          status: nk,
          isOwn: Lk,
          onAccepted: () => {
            Gk(!0)
          }
        }), "monetiseRevoked" === nk.tab && Lk && (0, Ik.jsx)(ck.c, {
          status: nk
        }), Dk && (0, Ik.jsx)(qk, {
          owner: Lk ? null : nk,
          justAccepted: Lk && Ek,
          state: bk.state
        }), null === nk.tab && !Bk && (0, Ik.jsx)("div", {
          className: "StudioPageMessage",
          children: kk("creatorMonetise:notOpenYet")
        }), Bk && !lk && Kk]
      })
    }
  },
  7901: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Gk,
      e: () => Ck,
      f: () => yk,
      g: () => Ek,
      h: () => Uk,
      i: () => Ak
    });
    var rk = jk(76),
      Yk = jk(2015),
      Qk = jk(4844),
      wk = jk(1454);
    const Tk = {
        kind: "loading"
      },
      ck = "own";
    const yk = new class {
      constructor() {
        this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
      }
      getState() {
        return this.states
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      load(kk, Rk, jk) {
        kk !== this.userContext && (this.userContext = kk, this.states = new Map, this.fetching.clear(), this.generations.clear());
        const rk = this.states.get(Rk);
        if (this.fetching.has(Rk) || "loaded" === (null === rk || void 0 === rk ? void 0 : rk.kind) && !jk) return;
        this.fetching.add(Rk), "loaded" !== (null === rk || void 0 === rk ? void 0 : rk.kind) && this.set(Rk, Tk);
        const Qk = Rk === ck ? {} : {
            dbId: Rk
          },
          wk = this.generations.get(Rk),
          yk = jk => {
            var rk;
            kk === this.userContext && (this.fetching.delete(Rk), wk === this.generations.get(Rk) && ("loaded" !== jk.kind && "loaded" === (null === (rk = this.states.get(Rk)) || void 0 === rk ? void 0 : rk.kind) || this.set(Rk, jk)))
          };
        Yk.d.makeSocialApiRequest("/social/creator-monetisation/status", kk, Qk, {
          retries: 2
        }).then((kk => {
          yk("ok" === kk.outcome ? {
            kind: "loaded",
            status: kk.status
          } : {
            kind: "error"
          })
        })).catch((kk => {
          console.error("Failed to load creator monetisation status", kk), yk({
            kind: "error"
          })
        }))
      }
      answered(kk, Rk) {
        kk === this.userContext && (this.setAnswer(Rk.dbId, Rk), this.setAnswer(ck, Rk))
      }
      setAnswer(kk, Rk) {
        var jk;
        this.generations.set(kk, (null !== (jk = this.generations.get(kk)) && void 0 !== jk ? jk : 0) + 1), this.set(kk, {
          kind: "loaded",
          status: Rk
        })
      }
      set(kk, Rk) {
        this.states = new Map(this.states).set(kk, Rk);
        for (const jk of this.listeners) jk()
      }
    };

    function Uk(kk) {
      var Rk;
      let {
        refresh: jk = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: Yk,
        isUserContextUpdating: Uk
      } = (0, wk.d)(), Ak = null !== kk && void 0 !== kk ? kk : ck, Ck = (0, Qk.b)(yk);
      return (0, rk.useEffect)((() => {
        Uk || yk.load(Yk, Ak, jk)
      }), [Yk, Uk, Ak, jk]), null !== (Rk = Ck.get(Ak)) && void 0 !== Rk ? Rk : Tk
    }

    function Ak(kk, Rk) {
      const jk = Uk();
      return Rk || !kk ? Rk : "loaded" === jk.kind ? null !== jk.status.tab : null
    }
    const Ck = new class {
      constructor() {
        this.prefetched = null
      }
      prefetch(kk) {
        const Rk = {
          userContext: kk,
          response: this.fetch(kk)
        };
        this.prefetched = Rk;
        const jk = () => {
          this.prefetched === Rk && (this.prefetched = null)
        };
        return Rk.response.then((kk => {
          "ok" !== kk.outcome && jk()
        }), jk), jk
      }
      load(kk) {
        const Rk = this.prefetched;
        return this.prefetched = null, (null === Rk || void 0 === Rk ? void 0 : Rk.userContext) === kk ? Rk.response : this.fetch(kk)
      }
      fetch(kk) {
        const Rk = Yk.d.makeSocialApiRequest("/social/creator-monetisation/agreement", kk, {}, {
          retries: 2
        });
        return Rk.catch((kk => {
          console.error("Failed to load the creator agreement", kk)
        })), Rk
      }
    };

    function Ek(kk, Rk) {
      var jk;
      return kk("creatorMonetise:creatorTitle", {
        name: null !== (jk = Rk.name) && void 0 !== jk ? jk : Rk.dbId
      })
    }
    async function Gk(kk, Rk) {
      return await Yk.d.makeSocialApiRequest("/social/creator-monetisation/accept", kk, {
        agreementVersion: Rk
      }, {
        retries: 1
      })
    }
  },
  9451: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      f: () => Qk,
      g: () => Yk
    });
    var rk = jk(76);

    function Yk(kk, Rk, jk, Yk) {
      let {
        keepOnReload: Qk
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
      const [wk, Tk] = (0, rk.useState)({
        status: "loading"
      });
      (0, rk.useEffect)((() => {
        if (!jk) return;
        let Rk = !1;
        return Tk((kk => "loaded" === kk.status && !0 === (null === Qk || void 0 === Qk ? void 0 : Qk(kk.data)) ? kk : {
          status: "loading"
        })), kk().then((kk => {
          Rk || Tk({
            status: "loaded",
            data: kk
          })
        })).catch((kk => {
          console.error(Yk, kk), Rk || Tk({
            status: "error"
          })
        })), () => {
          Rk = !0
        }
      }), [jk, ...Rk]);
      return [wk, (0, rk.useCallback)((kk => {
        Tk((Rk => "loaded" === Rk.status ? {
          status: "loaded",
          data: kk(Rk.data)
        } : Rk))
      }), [])]
    }

    function Qk(kk, Rk, jk, rk) {
      return Yk(kk, Rk, jk, rk)[0]
    }

    function wk() {
      for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
      return Rk.some((kk => "error" === kk.status)) ? "error" : Rk.some((kk => "loading" === kk.status)) ? "loading" : "ready"
    }
  },
  7975: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(7047),
      Tk = jk(1413);

    function ck(kk) {
      let {
        children: Rk,
        className: jk,
        padDefaultFocus: Yk = !1,
        onScrolledToEnd: ck
      } = kk;
      const yk = (0, rk.useRef)(null),
        {
          after: Uk
        } = (0, wk.g)(yk, "y");
      return (0, rk.useEffect)((() => {
        Uk || null === ck || void 0 === ck || ck()
      }), [Uk, ck]), (0, Tk.jsx)("div", {
        ref: yk,
        className: Qk()("ScrollToEndText", jk, {
          ScrollToEndTextMoreBelow: Uk
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": Yk || void 0,
        children: Rk
      })
    }
  },
  7911: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);