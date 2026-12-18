export const id = 151;
export const ids = [151];
export const modules = {
  10031: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Ge
    });
    var Me = Ne(64),
      qe = Ne(2742),
      ye = Ne(10040),
      Ye = Ne(10047),
      te = Ne(10053),
      le = Ne(10058),
      se = Ne(9998),
      Qe = Ne(1535),
      xe = Ne(1874),
      Re = Ne(1982),
      Le = Ne(10077),
      me = Ne(1974),
      he = Ne(10005),
      ue = Ne(1458),
      He = Ne(10085),
      Xe = Ne(4217),
      de = Ne(10087),
      Ve = Ne(10095),
      Fe = Ne(4866),
      Se = Ne(1373),
      Ze = Ne.n(Se),
      je = Ne(2775),
      Ke = Ne(5013),
      ze = Ne(5044),
      We = Ne(5298),
      ke = Ne(1411);

    function De(ee) {
      var Pe, Ne, qe;
      let {
        plans: ye,
        loadingLevels: Ye = je.l,
        actionLabel: te,
        busy: le,
        notice: se,
        analyticsClick: Qe,
        quiet: xe = !1,
        startOnLargest: Re = !1,
        onChoose: Le
      } = ee;
      const he = xe ? me.e : me.m,
        [ue, He] = (0, Me.useState)(null),
        Xe = null !== (Pe = null !== (Ne = null === ye || void 0 === ye ? void 0 : ye.find((ee => ee.cores === ue))) && void 0 !== Ne ? Ne : Re ? null === ye || void 0 === ye ? void 0 : ye.at(-1) : null === ye || void 0 === ye ? void 0 : ye[0]) && void 0 !== Pe ? Pe : null,
        de = null === Xe ? "\u2026" : (0, Ke.g)(Xe.pkg),
        Ve = null !== (qe = null === ye || void 0 === ye ? void 0 : ye.map((ee => ({
          cores: ee.cores,
          price: (0, Ke.g)(ee.pkg)
        })))) && void 0 !== qe ? qe : Ye.map((ee => ({
          cores: ee,
          price: null
        })));
      return (0, ke.jsxs)(ke.Fragment, {
        children: [(0, ke.jsx)("div", {
          className: "MemberCorePlans",
          children: Ve.map((ee => {
            let {
              cores: Pe,
              price: Ne
            } = ee;
            return (0, ke.jsx)(Je, {
              cores: Pe,
              price: Ne,
              picked: Pe === (null === Xe || void 0 === Xe ? void 0 : Xe.cores),
              disabled: null === ye || le,
              onPick: He
            }, Pe)
          }))
        }), (0, ke.jsx)(he, {
          className: "MemberCoresButton MemberCorePlanAction",
          disabled: null === Xe,
          loading: le,
          onClick: () => {
            Le(Xe)
          },
          analyticsClick: Qe,
          children: (0, ke.jsx)(We.b, {
            label: te(de),
            price: de
          })
        }), (0, ke.jsx)(ze.c, {
          notice: se,
          className: "SmallTextBold MemberCorePlansNotice"
        })]
      })
    }
    const Je = (0, Me.memo)((function(ee) {
      let {
        cores: Pe,
        price: Ne,
        picked: Me,
        disabled: qe,
        onPick: ye
      } = ee;
      const {
        t: Ye
      } = (0, Qe.D)(), te = null === Ne ? null : {
        price: Ne,
        label: Ye("store:pricePerMonth", {
          price: Ne
        })
      };
      return (0, ke.jsxs)("button", {
        type: "button",
        className: Ze()("MemberCorePlan", {
          Selected: Me
        }),
        "aria-pressed": Me,
        "aria-label": null === te ? (0, je.r)(Pe) : `${(0,je.r)(Pe)}, ${te.label}`,
        disabled: qe,
        onClick: () => {
          ye(Pe)
        },
        children: [(0, ke.jsx)(Xe.b, {
          amount: Pe,
          className: "MemberCorePlanCount"
        }), (0, ke.jsxs)("span", {
          className: "MemberCorePlanPrice",
          children: [null === te && "\u2026", null !== te && (0, ke.jsx)(We.b, {
            ...te
          })]
        })]
      })
    }));

    function ve(ee) {
      let {
        retry: Pe
      } = ee;
      return (0, ke.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, ke.jsx)(ze.f, {
          messageKey: "memberCores:plansLoadFailed",
          retry: Pe,
          unwrapped: !0,
          noticeClassName: "MemberCoresError",
          buttonClassName: "MemberCoresButton MemberCorePlansRetry"
        })
      })
    }

    function pe(ee) {
      let {
        noneSold: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qe.D)(), {
        plans: Me,
        loadFailed: qe,
        retry: ye,
        purchaseUnderWay: Ye,
        notice: le,
        subscribePlan: se
      } = (0, te.d)(Fe.c);
      return qe ? (0, ke.jsx)(ve, {
        retry: ye
      }) : 0 === (null === Me || void 0 === Me ? void 0 : Me.length) ? Pe : (0, ke.jsxs)("section", {
        className: "MemberCoresSection",
        children: [(0, ke.jsx)("div", {
          className: "MemberCoresNote",
          children: Ne("memberCores:getNote")
        }), (0, ke.jsx)(De, {
          plans: Me,
          actionLabel: ee => Ne("payments:subscribe", {
            price: ee
          }),
          busy: Ye,
          notice: le,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores"
          },
          onChoose: ee => {
            se(ee, "memberCores")
          }
        })]
      })
    }
    var Ae = Ne(1834),
      ne = Ne(3005);
    const Ue = {
      year: "numeric",
      month: "short",
      day: "numeric"
    };

    function we(ee) {
      let {
        management: Pe,
        renewalMoves: Ne,
        ownedCores: qe,
        delegatedCores: ye
      } = ee;
      const {
        t: le,
        selectedLanguage: se
      } = (0, Qe.D)(), [xe, Re] = (0, Me.useState)(!1), {
        plans: Le,
        loadFailed: me,
        retry: he
      } = (0, te.d)(Fe.c), {
        subscription: ue,
        levels: He,
        movingTo: Xe
      } = Ne, {
        busy: de,
        change: Ve
      } = Pe, Se = (0, Qe.g)(se.code, "memberCores:movingTo", ue.info.currentPeriodEnd, Ue), Ze = null === Le ? null : (0, Ye.d)(Le, He), ze = He.every((ee => ee < qe));
      return (0, ke.jsxs)("section", {
        className: "MemberCoresSection",
        children: [null !== Xe && (0, ke.jsxs)("div", {
          className: "MemberCoresNote",
          children: [le("memberCores:movingTo", {
            cores: (0, je.r)(Xe),
            date: Se
          }), ue.actions.cancelChangeAtRenewal && (0, ke.jsxs)(ke.Fragment, {
            children: [" ", (0, ke.jsx)(ne.d, {
              disabled: de,
              analyticsClick: {
                id: "store.member_cores_renewal",
                value: "keep"
              },
              onClick: () => {
                Ve({
                  changeAtRenewalTo: null
                })
              },
              children: le("memberCores:keepPlan", {
                cores: (0, je.r)(qe)
              })
            })]
          })]
        }), !xe && He.length > 0 && 0 !== (null === Ze || void 0 === Ze ? void 0 : Ze.length) && (0, ke.jsx)(ne.d, {
          className: "MemberCoresRenewalLink",
          disabled: de,
          onClick: () => {
            Re(!0)
          },
          children: ze ? le("memberCores:moveDown") : le("memberCores:changeAtRenewal", {
            date: Se
          })
        }), xe && me && (0, ke.jsx)(ve, {
          retry: he
        }), xe && !me && (0, ke.jsx)(De, {
          plans: Ze,
          loadingLevels: He,
          actionLabel: () => le("memberCores:moveOn", {
            date: Se
          }),
          busy: de,
          notice: null,
          analyticsClick: {
            id: "store.member_cores_renewal",
            value: "move"
          },
          quiet: !0,
          startOnLargest: !0,
          onChoose: ee => {
            Ve({
              changeAtRenewalTo: ee.pkg.productId
            }, (() => async function(ee, Pe, Ne, Me) {
              const qe = (0, je.r)(ee.cores),
                ye = (0, je.r)(Pe),
                Ye = Ne > ee.cores;
              return !0 === await Ae.NotificationProvider.showPromptPopup({
                title: "memberCores:moveTitle",
                subtitle: Ye ? "memberCores:moveEnds" : "memberCores:moveKeeps",
                textOpts: {
                  title: {
                    cores: qe,
                    date: Me
                  },
                  subtitle: {
                    owned: ye,
                    cores: qe,
                    price: (0, Ke.g)(ee.pkg)
                  },
                  confirmText: {
                    cores: qe
                  },
                  cancelText: {
                    cores: ye
                  }
                },
                confirmText: "memberCores:moveConfirm",
                confirmTooltip: "",
                cancelText: "memberCores:keepPlan",
                cancelTooltip: "",
                tone: Ye ? "destructive" : "neutral",
                unlockPointerKey: "memberCoresRenewalMove"
              }).getResult()
            }(ee, qe, ye, Se))).then((ee => {
              Re(ee)
            }))
          }
        })]
      })
    }
    var Ee = Ne(4765);

    function Te(ee) {
      let {
        upgrading: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Qe.D)(), {
        plans: Me,
        loadFailed: qe,
        retry: ye,
        purchaseUnderWay: le,
        notice: se,
        changePlan: xe
      } = (0, te.d)(Fe.c), Re = null === Me ? null : (0, Ye.d)(Me, Pe.levels);
      return qe ? (0, ke.jsx)(ve, {
        retry: ye
      }) : 0 === (null === Re || void 0 === Re ? void 0 : Re.length) ? null : (0, ke.jsx)("section", {
        className: "MemberCoresSection",
        children: (0, ke.jsx)(De, {
          plans: Re,
          loadingLevels: Pe.levels,
          actionLabel: ee => Ne("payments:upgrade", {
            price: ee
          }),
          busy: le,
          notice: se,
          analyticsClick: {
            id: "store.buy",
            value: "memberCores_upgrade"
          },
          onChoose: ee => {
            xe(Pe, ee, "memberCores").then((ee => {
              "failed" === (null === ee || void 0 === ee ? void 0 : ee.kind) && ee.errorKey === Ee.s && Pe.reload()
            }))
          }
        })
      })
    }
    var oe = Ne(5648);

    function ge(ee) {
      var Pe;
      let {
        whereToLook: Ne
      } = ee;
      const {
        t: Me
      } = (0, Qe.D)(), qe = null !== (Pe = (0, de.f)()) && void 0 !== Pe ? Pe : [];
      return 0 !== qe.length || Ne ? (0, ke.jsxs)("section", {
        className: "MemberCoresSection",
        children: [0 === qe.length && (0, ke.jsx)("div", {
          className: "MemberCoresNote",
          children: Me("memberCores:emptyNote")
        }), qe.length > 0 && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)("h2", {
            className: "MemberCoresSectionTitle",
            children: Me("memberCores:storePitch")
          }), (0, ke.jsx)(He.c, {
            games: qe,
            layout: "page",
            analyticsValue: "page_game"
          })]
        })]
      }) : null
    }

    function Ge() {
      var ee, Pe;
      const {
        t: Ne
      } = (0, Qe.D)(), {
        isUserContextUpdating: He
      } = (0, ue.d)(), {
        data: de,
        failed: Fe
      } = (0, ye.h)(), Se = (0, le.e)(Ye.h, !0), Ze = (0, te.j)(Se), je = (0, te.h)(Se), Ke = (0, oe.h)(), ze = (0, he.b)(null !== (ee = null === Ke || void 0 === Ke ? void 0 : Ke.gamePath) && void 0 !== ee ? ee : null), [We, De] = (0, Me.useState)(!1), Je = null !== (Pe = null === de || void 0 === de ? void 0 : de.active) && void 0 !== Pe ? Pe : [], ve = Se.loaded && null === Se.subscription, Ae = (0, qe.useMemberCorePlansSold)(), ne = (0, ye.f)(de, Se), Ue = null === de && (!Fe || He), Ee = null !== de && 0 === de.ownedCores && 0 === Je.length, Ge = null !== Ke && null !== de && de.freeCores >= Ke.cores, re = (0, ke.jsx)("div", {
        className: "MemberCoresPageMessage",
        children: (0, ke.jsx)("div", {
          className: "MemberCoresPageMessageText",
          children: Ne("memberCores:noCores")
        })
      });
      return (0, ke.jsxs)("div", {
        className: "MemberCoresPage",
        children: [(0, ke.jsx)("div", {
          className: "MemberCoresPageBackground",
          children: (0, ke.jsx)("div", {
            className: "MemberCoresPageBackgroundTexture",
            style: {
              backgroundImage: `url(${se})`
            }
          })
        }), (0, ke.jsx)("div", {
          className: "MemberCoresPageHeader",
          children: (0, ke.jsx)(me.d, {
            onClick: ze,
            children: null === Ke ? Ne("general:back") : Ne("memberCores:backToGame", {
              game: Ke.gameName
            })
          })
        }), (0, ke.jsxs)("div", {
          className: "MemberCoresPageBody",
          children: [(0, ke.jsx)("h1", {
            className: "MemberCoresPageTitle FullyFancyText",
            children: Ne("memberCores:title")
          }), Ue && (0, ke.jsx)("div", {
            className: "MemberCoresPageMessage",
            children: (0, ke.jsx)(Re.b, {})
          }), null === de && !Ue && (0, ke.jsxs)("div", {
            className: "MemberCoresPageMessage",
            children: [(0, ke.jsx)(xe.b, {
              name: "face-dizzy"
            }), (0, ke.jsx)("div", {
              className: "MemberCoresPageMessageText",
              children: Ne("memberCores:loadFailed")
            }), (0, ke.jsx)(me.e, {
              className: "MemberCoresButton",
              loading: We,
              onClick: () => {
                De(!0), ye.e.refresh().finally((() => {
                  De(!1)
                }))
              },
              children: Ne("general:tryAgain")
            })]
          }), null !== de && (0, ke.jsxs)(ke.Fragment, {
            children: [(de.ownedCores > 0 || null !== Se.subscription || Se.loadFailed) && (0, ke.jsxs)("section", {
              className: "MemberCoresSummary",
              children: [de.ownedCores > 0 && (0, ke.jsxs)("div", {
                className: "MemberCoresCount",
                children: [(0, ke.jsx)(Xe.b, {
                  amount: de.freeCores,
                  className: "MemberCoresCountFree"
                }), Ne(1 === de.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
                  owned: String(de.ownedCores)
                })]
              }), (0, ke.jsx)(Le.b, {
                management: Se,
                backsMemberships: Je.length > 0
              })]
            }), Ge && (0, ke.jsxs)("div", {
              className: "MemberCoresReturn",
              children: [(0, ke.jsx)(me.m, {
                className: "MemberCoresButton MemberCoresReturnToJoin",
                analyticsClick: {
                  id: "creator_purchase.back_to_join",
                  value: Ke.sku
                },
                onClick: ze,
                children: Ne("memberCores:backToGame", {
                  game: Ke.gameName
                })
              }), (0, ke.jsx)("div", {
                className: "MemberCoresNote",
                children: Ne("memberCores:joinOnReturn", {
                  membership: Ke.membership
                })
              })]
            }), null !== Ze && (0, ke.jsx)(Te, {
              upgrading: Ze
            }), null !== je && (0, ke.jsx)(we, {
              management: Se,
              renewalMoves: je,
              ownedCores: de.ownedCores,
              delegatedCores: de.ownedCores - de.freeCores
            }), ve && (0, ke.jsx)(pe, {
              noneSold: Ee ? re : null
            }), Ee && !ve && re, Je.length > 0 && (0, ke.jsxs)("section", {
              className: "MemberCoresSection",
              children: [(0, ke.jsx)("h2", {
                className: "MemberCoresSectionTitle",
                children: Ne("memberCores:memberships")
              }), ne && (0, ke.jsx)("div", {
                className: "MemberCoresNote",
                children: Ne("memberCores:coresEnded")
              }), (0, ke.jsx)("div", {
                className: "MemberCoresList",
                children: Je.map((ee => (0, ke.jsx)(Ve.e, {
                  delegation: ee
                }, ee.delegationId)))
              })]
            }), (ve && Ae || de.freeCores > 0) && !Ge && (0, ke.jsx)(ge, {
              whereToLook: de.freeCores > 0
            })]
          })]
        })]
      })
    }
  },
  7976: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Re
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1874),
      Ye = Ne(1982),
      te = Ne(5186),
      le = Ne(846),
      se = Ne(5119),
      Qe = Ne(6578),
      xe = Ne(1411);

    function Re(ee) {
      let {
        game: Pe
      } = ee;
      const Ne = (0, le.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Me = (0, se.g)(Pe, Ne),
        Re = (0, te.f)(Me),
        Le = void 0 !== Re.blurhash;
      return (0, xe.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Re.isLoading && !Le && (0, xe.jsx)(Ye.b, {
          loaderType: "Secondary"
        }), !Re.failed && (null !== Re.src || Le) && (0, xe.jsx)("div", {
          className: qe()("SchematicImage", Qe.e, {
            SchematicImageFadeIn: Re.fadeIn && !Le
          }),
          style: (0, Qe.c)(Re),
          children: (0, xe.jsx)(Qe.b, {
            image: Re
          })
        }), Re.failed && (0, xe.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xe.jsx)(ye.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  10010: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te
    });
    var Me = Ne(64),
      qe = Ne(2034),
      ye = Ne(2640),
      Ye = Ne(1381);

    function te() {
      const ee = (0, qe.s)();
      (0, Me.useEffect)((() => {
        ye.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Ye.h.close({
          gameState: "landingPage"
        })
      }), [ee.key])
    }
  },
  10005: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le
    });
    var Me = Ne(783),
      qe = Ne(2028),
      ye = Ne(7061),
      Ye = Ne(10010),
      te = Ne(1458);

    function le() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const Pe = (0, qe.useNavigatePreserveSearch)(),
        {
          userContext: Ne
        } = (0, te.d)();
      (0, Ye.e)();
      const le = () => {
        const ye = (0, qe.getPreviousLocation)();
        null !== ee ? Pe(ye === ee ? -1 : ee) : null === ye || ye.startsWith("/play") ? Pe((0, Me.j)({
          name: Ne.getPlayerName()
        })) : Pe(-1)
      };
      return (0, ye.c)(le), le
    }
  },
  10053: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Le,
      h: () => xe,
      j: () => Qe
    });
    var Me = Ne(64),
      qe = Ne(2775),
      ye = Ne(2742),
      Ye = Ne(10047),
      te = Ne(5281);

    function le(ee) {
      return null !== ee && ee.info.store === (0, ye.getBillingStore)()
    }

    function se(ee) {
      return (0, Me.useMemo)((() => null === ee ? [] : (0, Ye.c)(ee)), [ee])
    }

    function Qe(ee) {
      let {
        subscription: Pe,
        reload: Ne
      } = ee;
      const Me = se(le(Pe) ? Pe.actions.changeTo : null);
      return null === Pe || 0 === Me.length ? null : {
        subscription: Pe,
        levels: Me,
        reload: Ne
      }
    }

    function xe(ee) {
      var Pe;
      let {
        subscription: Ne
      } = ee;
      const Me = le(Ne),
        ye = se(Me ? Ne.actions.changeAtRenewalTo : null),
        Ye = Me ? Ne.info.pendingProductId : null,
        te = null === Ye ? null : null !== (Pe = (0, qe.t)(Ye)) && void 0 !== Pe ? Pe : null;
      return null === Ne || 0 === ye.length && null === te ? null : {
        subscription: Ne,
        levels: ye,
        movingTo: te
      }
    }
    const Re = {
      placementId: qe.x,
      plan: {
        item: qe.x
      },
      loadPreview: null
    };

    function Le(ee) {
      const Pe = (0, ye.useMemberCorePlansSold)(),
        {
          offer: Ne,
          purchaseUnderWay: Me,
          notice: qe,
          subscribeHeld: le,
          mountedRef: se,
          checkOut: Qe,
          retry: xe
        } = (0, te.j)(Re, ee);
      let Le = null;
      return Pe && "unavailable" !== (null === Ne || void 0 === Ne ? void 0 : Ne.kind) ? "loaded" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) && (Le = (0, Ye.g)(Ne.packages)) : Le = [], {
        plans: Le,
        loadFailed: Pe && "loadFailed" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind),
        retry: xe,
        purchaseUnderWay: Me || le,
        notice: qe,
        subscribePlan: function(ee, Pe) {
          return Qe(ee.pkg, Pe)
        },
        changePlan: async function(ee, Pe, Ne) {
          const Me = await Qe(Pe.pkg, Ne, ee.subscription.key);
          return se.current && "completed" === (null === Me || void 0 === Me ? void 0 : Me.kind) && ee.reload(), Me
        }
      }
    }
  },
  9998: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);